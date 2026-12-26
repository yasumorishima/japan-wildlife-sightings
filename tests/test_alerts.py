"""alerts.py の判定（issue を開く・黙る・コメントする・閉じる）のテスト。通信しない。"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import alerts  # noqa: E402

GEN = "2026-01-20T05:00:00+09:00"


def src(sid, **kw):
    return {"id": sid, "pref": "テスト県", "redistribute": True, **kw}


def held(sid, since="2026-01-01T05:00:00+09:00", n=100, err="ConnectTimeout: 本文"):
    return src(sid, error=err, reused_previous=n, failing_since=since)


class BuildAlertsTest(unittest.TestCase):
    def test_no_alerts_when_all_ok(self):
        s = {"generated_at": GEN, "sources": [src("a"), src("b", frozen={"fetched": "x"}, reused_previous=5)]}
        self.assertEqual(alerts.build_alerts(s, failed=False), [])

    def test_held_has_days_and_hides_error_body(self):
        a = alerts.build_alerts({"generated_at": GEN, "sources": [held("a")]}, False)
        self.assertEqual([x["key"] for x in a], ["held:a"])
        self.assertIn("19 日", a[0]["text"])
        self.assertIn("要確認", a[0]["text"])
        self.assertIn("ConnectTimeout", a[0]["text"])
        self.assertNotIn("本文", a[0]["text"])

    def test_shrink_reason(self):
        a = alerts.build_alerts({"generated_at": GEN, "sources": [held("a", err="ShrinkError: x")]}, False)
        self.assertIn("半分未満", a[0]["text"])

    def test_unpublished_source_failure_is_ignored(self):
        s = {"sources": [{"id": "x", "redistribute": False, "error": "E: y"}]}
        self.assertEqual(alerts.build_alerts(s, False), [])

    def test_never_published_and_frozen_missing_and_run_failed(self):
        s = {"sources": [src("n", error="E: y", never_published=True),
                         src("f", frozen={"fetched": "x"})]}
        keys = [x["key"] for x in alerts.build_alerts(s, failed=True)]
        self.assertEqual(keys, ["run-failed", "unreached:n", "frozen-missing:f"])


class RolloverTest(unittest.TestCase):
    def test_only_after_the_day(self):
        s = [{"id": "a", "pref": "テスト県", "rollover": {"after": "2027-04-30", "todo": "足す"}},
             {"id": "b", "pref": "テスト県"}]
        self.assertEqual(alerts.rollover_alerts(s, "2027-04-30T05:00:00+09:00"), [])
        self.assertEqual(alerts.rollover_alerts(s, None), [])
        a = alerts.rollover_alerts(s, "2027-05-01T05:00:00+09:00")
        self.assertEqual([x["key"] for x in a], ["rollover:a:2027-04-30"])


class PlanTest(unittest.TestCase):
    def setUp(self):
        self.a = alerts.build_alerts({"generated_at": GEN, "sources": [held("a")]}, False)

    def test_open_when_no_issue(self):
        p = alerts.plan(self.a, None, "RUN", GEN)
        self.assertEqual(p["action"], "open")
        self.assertIn("<!-- alert-keys: held:a -->", p["body"])

    def test_quiet_when_same_keys_even_if_numbers_change(self):
        body = alerts.plan(self.a, None, "RUN", GEN)["body"]
        later = alerts.build_alerts({"generated_at": "2026-01-25T05:00:00+09:00",
                                     "sources": [held("a", n=120)]}, False)
        p = alerts.plan(later, {"number": 1, "body": body}, "RUN2", GEN)
        self.assertEqual(p["action"], "update")
        self.assertNotIn("comment", p)

    def test_comment_when_keys_change(self):
        body = alerts.plan(self.a, None, "RUN", GEN)["body"]
        more = alerts.build_alerts({"generated_at": GEN, "sources": [held("a"), held("b")]}, False)
        p = alerts.plan(more, {"number": 1, "body": body}, "RUN2", GEN)
        self.assertEqual(p["action"], "comment")
        self.assertIn("`b`", p["comment"])

    def test_close_when_recovered(self):
        p = alerts.plan([], {"number": 1, "body": "x"}, "RUN", GEN)
        self.assertEqual(p["action"], "close")
        self.assertIn("復旧", p["comment"])

    def test_nothing_when_no_alerts_and_no_issue(self):
        self.assertEqual(alerts.plan([], None, "RUN", GEN)["action"], "none")

    def test_failed_run_keeps_issue_open(self):
        a = alerts.build_alerts({"sources": []}, failed=True)
        p = alerts.plan(a, {"number": 1, "body": "<!-- alert-keys: held:a -->"}, "RUN", GEN)
        self.assertEqual(p["action"], "comment")


if __name__ == "__main__":
    unittest.main()
