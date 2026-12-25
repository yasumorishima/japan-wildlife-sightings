#!/usr/bin/env python3
"""README に埋め込む立体模型（STL）を作り、README の目印の間を書き換える。

GitHub は README の ```stl の中身を、マウスで回せる 3D モデルとして表示する。
秋田県の地形（地理院の標高タイル）の上に、直近 1 年の出没件数を四角い柱で立てる。
（暦年で区切ると、年が明けた時に柱がほとんど無くなる）
STL は色を持てないので獣種は分けない。README が重くなりすぎないよう粗く作る。

使い方:
  python3 build_stl.py             README を書き換える（通信なし。日次実行が毎日動かす）
  python3 build_stl.py --terrain   標高を取り直して TERRAIN に書いてから書き換える（範囲や格子を変えた時だけ。Pillow が要る）
"""
from __future__ import annotations

import collections
import csv
import datetime as dt
import io
import json
import math
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
TERRAIN = ROOT / "assets" / "stl_terrain.json"
DAYS = 365
PREF = "秋田県"
WEST, EAST, SOUTH, NORTH = 139.55, 141.15, 38.80, 40.60
COLS, ROWS = 20, 28          # 地形の格子
BIN = 2                      # 柱 1 本が受け持つ格子の数（縦横）
WIDTH = 200                  # 模型の幅（長さの単位は任意）
RELIEF = 60 / 2200           # 標高 1m あたりの高さ
LAND = 3                     # 陸を海より少し上げて海岸線を見せる
TALLEST = 170                # いちばん高い柱
ZOOM = 8

STEP = WIDTH / COLS


def merc(lon: float, lat: float) -> tuple[float, float]:
    n = 2 ** ZOOM
    return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n


def fetch_elevations() -> list[list[float]]:
    """格子点ごとの標高（m）を標高タイルから読む。海と値なしは 0。"""
    import requests
    from PIL import Image

    tiles: dict = {}
    x0, y0 = merc(WEST, NORTH)   # 北西の角から数える
    x1, y1 = merc(EAST, SOUTH)

    def at(x: float, y: float) -> float:
        key = (int(x), int(y))
        if key not in tiles:
            r = requests.get(f"https://cyberjapandata.gsi.go.jp/xyz/dem_png/{ZOOM}/{key[0]}/{key[1]}.png", timeout=30)
            if r.status_code != 404:
                r.raise_for_status()
            tiles[key] = Image.open(io.BytesIO(r.content)).convert("RGB") if r.ok else None
        if tiles[key] is None:
            return 0
        r, g, b = tiles[key].getpixel((int(x % 1 * 256), int(y % 1 * 256)))
        return 0 if r >= 128 else (r * 65536 + g * 256 + b) / 100

    def mean(x: float, y: float) -> float:
        # 1 点だけ読むと谷や尖った峰に当たるので、周りを平均する
        dx, dy = (x1 - x0) / COLS / 4, (y1 - y0) / ROWS / 4
        return sum(at(x + i * dx, y + j * dy) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9

    return [[round(mean(x0 + (x1 - x0) * c / COLS, y0 + (y1 - y0) * r / ROWS)) for c in range(COLS + 1)]
            for r in range(ROWS + 1)]


def counts(rows: list[dict], since: str, until: str) -> collections.Counter:
    x0, y0 = merc(WEST, NORTH)   # 北西の角から数える
    x1, y1 = merc(EAST, SOUTH)
    out: collections.Counter = collections.Counter()
    for r in rows:
        if r["pref"] != PREF or not r["lat"] or not since < r["occurred_at"][:10] <= until:
            continue
        x, y = merc(float(r["lon"]), float(r["lat"]))
        c, w = (x - x0) / (x1 - x0) * COLS / BIN, (y - y0) / (y1 - y0) * ROWS / BIN
        if 0 <= c < COLS / BIN and 0 <= w < ROWS / BIN:
            out[int(c), int(w)] += 1
    return out


def facet(a, b, c) -> str:
    u, v = [b[i] - a[i] for i in range(3)], [c[i] - a[i] for i in range(3)]
    n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    size = math.hypot(*n) or 1

    def f(p) -> str:
        return " ".join(f"{x + 0:.1f}".removesuffix(".0").replace("-0", "0") if abs(x) < .05
                        else f"{x:.1f}".removesuffix(".0") for x in p)

    return (f"facet normal {f([x / size for x in n])} outer loop "
            f"vertex {f(a)} vertex {f(b)} vertex {f(c)} endloop endfacet")


def quad(a, b, c, d) -> list[str]:
    return [facet(a, b, c), facet(a, c, d)]


def model(ele: list[list[float]], cnt: collections.Counter) -> str:
    z = [[(LAND + e * RELIEF) if e > 1 else 0 for e in row] for row in ele]
    h, base = ROWS * STEP, -8

    def p(c: int, r: int) -> tuple:   # r は北から数える。模型では北を y の大きい側に置く
        return c * STEP, h - r * STEP, z[r][c]

    out = []
    # 海だけのマスは作らず、海岸線の形に切り抜く
    land = {(c, r) for r in range(ROWS) for c in range(COLS)
            if sum(z[y][x] > 0 for y in (r, r + 1) for x in (c, c + 1)) >= 2}
    for c, r in sorted(land):
        nw, ne, se, sw = p(c, r), p(c + 1, r), p(c + 1, r + 1), p(c, r + 1)
        out += quad(sw, se, ne, nw)
        # 隣にマスが無い辺に、台座の壁を張る（外から見て反時計回り）
        for a, b, near in ((sw, se, (c, r + 1)), (se, ne, (c + 1, r)), (ne, nw, (c, r - 1)), (nw, sw, (c - 1, r))):
            if near not in land:
                out += quad((*a[:2], base), (*b[:2], base), b, a)
    top = max(cnt.values(), default=1)
    for (c, r), n in sorted(cnt.items()):
        mid = BIN / 2
        x, y, s = (c + .5) * BIN * STEP, h - (r + .5) * BIN * STEP, BIN * STEP * .22
        ground = z[int(r * BIN + mid)][int(c * BIN + mid)]
        lo, hi = max(ground - 4, base), ground + 3 + TALLEST * n / top
        k = [(x - s, y - s), (x + s, y - s), (x + s, y + s), (x - s, y + s)]
        for i in range(4):
            a, b = k[i], k[(i + 1) % 4]
            out += quad((*a, lo), (*b, lo), (*b, hi), (*a, hi))
        out += quad(*[(*q, hi) for q in k])
    return "solid akita\n" + "\n".join(out) + "\nendsolid akita"


def replace_block(text: str, stl: str, note: str) -> str:
    """README の目印の間を差し替える。模型が前と同じなら、日付だけの差分を作らないよう何も変えない。"""
    found = re.findall(r"<!-- stl:start.*?<!-- stl:end -->", text, flags=re.S)
    if len(found) != 1:
        raise SystemExit("README に stl:start / stl:end の目印が 1 組ありません")
    if f"```stl\n{stl}\n```" in found[0]:
        return text
    return text.replace(found[0], f"<!-- stl:start（build_stl.py が書く。手で直さない） -->\n```stl\n{stl}\n```\n\n"
                                  f"{note}\n<!-- stl:end -->")


def main() -> int:
    if "--terrain" in sys.argv[1:]:
        TERRAIN.write_text(json.dumps(fetch_elevations()) + "\n", encoding="utf-8")
    ele = json.loads(TERRAIN.read_text(encoding="utf-8"))
    if len(ele) != ROWS + 1 or any(len(row) != COLS + 1 for row in ele):
        raise SystemExit("標高の格子の数が合いません。--terrain で取り直してください")
    until = json.loads((ROOT / "data" / "summary.json").read_text(encoding="utf-8"))["generated_at"][:10]
    since = (dt.date.fromisoformat(until) - dt.timedelta(days=DAYS)).isoformat()
    with (ROOT / "data" / "sightings.csv").open(encoding="utf-8") as fh:
        cnt = counts(list(csv.DictReader(fh)), since, until)
    if not cnt:
        raise SystemExit(f"{PREF}の直近 {DAYS} 日の行がありません。模型は前のままにします")
    stl = model(ele, cnt)
    path = ROOT / "README.md"
    text = path.read_text(encoding="utf-8")
    new = replace_block(text, stl, f"{PREF}の直近 1 年の出没 {sum(cnt.values()):,} 件（座標のある行を 1 件と数える。"
                                   f"いちばん高い柱が {max(cnt.values())} 件、{until} 時点）。山の高さは強調しています。")
    if new != text:
        path.write_text(new, encoding="utf-8")
    print(f"模型: {sum(cnt.values())} 件, 三角形 {stl.count('endfacet')} 枚, {'書き換えた' if new != text else '変化なし'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
