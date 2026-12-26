#!/usr/bin/env python3
"""日次実行の警告を、ラベル `source-alert` の issue 1 件にまとめる。

- 警告がある（または run が失敗した）のに開いた issue が無ければ開く。
- 開いている issue があれば本文を最新にする（編集は通知が飛ばない）。コメントは
  警告の顔ぶれ（どの出典が・どの種類で）が変わった時だけ付ける。日数や件数が
  変わっただけでは付けない。
- 年度ごとに公開場所が変わる出典は、期日（sources.json の `rollover`）を過ぎたら知らせる。
- 警告が無く run が成功したら「復旧」とコメントして閉じる。

issue は公開の場所なので、載せるのは出典 id・県・種類・日数・例外の種類名だけにする。
エラー本文やログの中身は載せない（個人情報の検査の詳細などが混ざりうるため）。
失敗の中身は run へのリンク先で見る。

対象は data/ に入る出典（redistribute）だけ。収録していない出典の失敗は data/ を
古くしないので、ここには出さない（validate.py のログには出る）。

ワークフローからは GH_TOKEN・GITHUB_REPOSITORY・RUN_URL・JOB_STATUS を渡して呼ぶ。
この手順が失敗しても run は失敗にしない（collect.yml で continue-on-error）。
"""
from __future__ import annotations

import json
import os
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent
LABEL = "source-alert"
TITLE = "日次収集の警告"
MARK = re.compile(r"<!-- alert-keys: (.*?) -->")

sys.path.insert(0, str(ROOT))
from validate import STALE_DAYS, stale_days  # noqa: E402


def error_kind(entry: dict) -> str:
    """例外の種類名だけを返す（本文は載せない）。"""
    return (entry.get("error") or "").split(":", 1)[0].strip()[:40]


def build_alerts(summary: dict, failed: bool) -> list[dict]:
    """警告の一覧。key は顔ぶれの比較に使い、日数などの変わる値を含めない。"""
    out = []
    if failed:
        out.append({"key": "run-failed",
                    "text": "日次実行が失敗しました。data/ は更新されていない可能性があります（詳細は run のログ）。"})
    for s in summary.get("sources", []):
        if not s.get("redistribute"):
            continue
        sid, pref = s.get("id"), s.get("pref") or ""
        if s.get("frozen"):
            if not s.get("reused_previous"):
                out.append({"key": f"frozen-missing:{sid}",
                            "text": f"`{sid}`（{pref}）: 凍結した出典の行が data/ にありません。"})
            continue
        if not s.get("error"):
            continue
        kind = error_kind(s)
        if s.get("reused_previous"):
            days = stale_days(s, summary.get("generated_at"))
            span = f"{days} 日続いている" if days is not None else "続いている日数は不明"
            last = s.get("last_success_at") or "記録を始める前"
            mark = "（要確認）" if days is not None and days >= STALE_DAYS else ""
            reason = "前回の半分未満しか取れない" if kind == "ShrinkError" else f"取得できない（{kind}）"
            out.append({"key": f"held:{sid}",
                        "text": f"`{sid}`（{pref}）: {reason}ため、前回の {s['reused_previous']} 件を据え置き。"
                                f"{span}{mark}。最後に取れたのは {last}。"})
        elif s.get("never_published"):
            out.append({"key": f"unreached:{sid}",
                        "text": f"`{sid}`（{pref}）: 収録対象だが一度も取れていない（{kind}）。"})
        else:
            out.append({"key": f"failed:{sid}",
                        "text": f"`{sid}`（{pref}）: 取得に失敗（{kind}）。"})
    return out


def rollover_alerts(sources: list[dict], generated_at: str | None) -> list[dict]:
    """年度ごとに公開場所が変わる出典を、期日を過ぎたら知らせる（sources.json の `rollover`）。

    古い年度のファイルは残るので取得は成功し続け、ほかの警告には掛からない。対応したら期日を次の年度に進める。
    """
    today = (generated_at or "")[:10]
    return [{"key": f"rollover:{s['id']}:{s['rollover']['after']}",
             "text": f"`{s['id']}`（{s['pref']}）: 新しい年度の公開場所を確かめる時期です。{s['rollover']['todo']}。"}
            for s in sources if s.get("rollover") and today > s["rollover"]["after"]]


def signature(alerts: list[dict]) -> str:
    return ",".join(sorted(a["key"] for a in alerts))


def render(alerts: list[dict], run_url: str, generated_at: str | None) -> str:
    lines = ["日次収集（collect ワークフロー）の警告です。毎回の実行で本文を最新にします。",
             "警告の顔ぶれが変わった時だけコメントし、警告が無くなったら自動で閉じます。", ""]
    lines += [f"- {a['text']}" for a in alerts]
    lines += ["", f"- 最新の run: {run_url}"]
    if generated_at:
        lines.append(f"- summary の生成日時: {generated_at}")
    lines += ["", "取れない出典は前回のデータを据え置く設計です。外すか待つかは人が決めます。",
              f"<!-- alert-keys: {signature(alerts)} -->"]
    return "\n".join(lines)


def plan(alerts: list[dict], issue: dict | None, run_url: str, generated_at: str | None) -> dict:
    """何をするかを決める（GitHub には触らない）。

    戻り値の action: open / update / comment（本文更新＋コメント）/ close / none
    """
    if not alerts:
        if issue:
            return {"action": "close", "comment": f"警告のない run が成功したので閉じます（復旧）。\n\n{run_url}"}
        return {"action": "none"}
    body = render(alerts, run_url, generated_at)
    if not issue:
        return {"action": "open", "body": body}
    m = MARK.search(issue.get("body") or "")
    if m and m.group(1) == signature(alerts):
        return {"action": "update", "body": body}
    lines = ["警告の顔ぶれが変わりました。", ""] + [f"- {a['text']}" for a in alerts] + ["", run_url]
    return {"action": "comment", "body": body, "comment": "\n".join(lines)}


def gh(*args: str, payload: dict | None = None) -> object:
    cmd = ["gh", "api", *args]
    if payload is not None:
        cmd += ["--input", "-"]
    res = subprocess.run(cmd, input=json.dumps(payload) if payload is not None else None,
                         capture_output=True, text=True, check=True)
    return json.loads(res.stdout) if res.stdout.strip() else None


def main() -> int:
    repo = os.environ["GITHUB_REPOSITORY"]
    run_url = os.environ.get("RUN_URL", "")
    failed = os.environ.get("JOB_STATUS", "success") != "success"
    path = ROOT / "data" / "summary.json"
    summary = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    sources = json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))
    alerts = build_alerts(summary, failed) + rollover_alerts(
        sources["sources"] if isinstance(sources, dict) else sources, summary.get("generated_at"))

    found = gh(f"repos/{repo}/issues?labels={LABEL}&state=open&per_page=10")
    found = [i for i in found if "pull_request" not in i]
    issue = found[0] if found else None
    p = plan(alerts, issue, run_url, summary.get("generated_at"))
    print(f"警告 {len(alerts)} 件 → {p['action']}")

    if p["action"] == "open":
        try:
            gh(f"repos/{repo}/labels", "-X", "POST",
               payload={"name": LABEL, "color": "d93f0b", "description": "日次収集の警告（自動）"})
        except subprocess.CalledProcessError:
            pass  # 既にある
        gh(f"repos/{repo}/issues", "-X", "POST",
           payload={"title": TITLE, "body": p["body"], "labels": [LABEL]})
    elif p["action"] in ("update", "comment"):
        gh(f"repos/{repo}/issues/{issue['number']}", "-X", "PATCH", payload={"body": p["body"]})
        if p["action"] == "comment":
            gh(f"repos/{repo}/issues/{issue['number']}/comments", "-X", "POST",
               payload={"body": p["comment"]})
    elif p["action"] == "close":
        gh(f"repos/{repo}/issues/{issue['number']}/comments", "-X", "POST",
           payload={"body": p["comment"]})
        gh(f"repos/{repo}/issues/{issue['number']}", "-X", "PATCH",
           payload={"state": "closed", "state_reason": "completed"})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
