#!/usr/bin/env python3
"""README に埋め込む立体模型（STL）を作り、README の目印の間を書き換える。

GitHub は README の ```stl の中身を、マウスで回せる 3D モデルとして表示する。
秋田県の地形（地理院の標高タイル）の上に、今年の出没件数を四角い柱で立てる。
STL は色を持てないので獣種は分けない。README が重くなりすぎないよう粗く作る。

使い方: python3 build_stl.py [年]   （Pillow が要る。日次実行では動かさない）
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

import requests
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent
PREF = "秋田県"
WEST, EAST, SOUTH, NORTH = 139.55, 141.15, 38.80, 40.60
COLS, ROWS = 20, 28          # 地形の格子
BIN = 2                      # 柱 1 本が受け持つ格子の数（縦横）
WIDTH = 200                  # 模型の幅（長さの単位は任意）
RELIEF = 26 / 2200           # 標高 1m あたりの高さ
LAND = 3                     # 陸を海より少し上げて海岸線を見せる
TALLEST = 75                 # いちばん高い柱
ZOOM = 8

STEP = WIDTH / COLS


def merc(lon: float, lat: float) -> tuple[float, float]:
    n = 2 ** ZOOM
    return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n


def elevations() -> list[list[float]]:
    """格子点ごとの標高。海と値なしは 0。"""
    tiles: dict = {}
    x0, y0 = merc(WEST, SOUTH)
    x1, y1 = merc(EAST, NORTH)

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

    return [[mean(x0 + (x1 - x0) * c / COLS, y0 + (y1 - y0) * r / ROWS) for c in range(COLS + 1)]
            for r in range(ROWS + 1)]


def counts(year: str) -> collections.Counter:
    x0, y0 = merc(WEST, SOUTH)
    x1, y1 = merc(EAST, NORTH)
    out: collections.Counter = collections.Counter()
    with (ROOT / "data" / "sightings.csv").open(encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            if r["pref"] != PREF or not r["lat"] or not r["occurred_at"].startswith(year):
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


def model(year: str) -> tuple[str, int, int]:
    ele, cnt = elevations(), counts(year)
    z = [[(LAND + e * RELIEF) if e > 1 else 0 for e in row] for row in ele]
    w, h, base = COLS * STEP, ROWS * STEP, -5

    def p(c: int, r: int) -> tuple:   # r は北から数える。模型では北を y の大きい側に置く
        return c * STEP, h - r * STEP, z[r][c]

    out = []
    for r in range(ROWS):
        for c in range(COLS):
            out += quad(p(c, r + 1), p(c + 1, r + 1), p(c + 1, r), p(c, r))
    # 台座（側面と底）
    # 縁を反時計回り（南→東→北→西）にたどって壁を張る
    rim = ([p(c, ROWS) for c in range(COLS)] + [p(COLS, r) for r in range(ROWS, 0, -1)]
           + [p(c, 0) for c in range(COLS, 0, -1)] + [p(0, r) for r in range(ROWS)])
    for a, b in zip(rim, rim[1:] + rim[:1]):
        if max(a[2], b[2]) == 0:
            continue   # 海の縁はまとめて下の 1 枚で張る
        out += quad((*a[:2], base), (*b[:2], base), b, a)
    for a, b in (((0, 0), (w, 0)), ((w, 0), (w, h)), ((w, h), (0, h)), ((0, h), (0, 0))):
        out += quad((*a, base), (*b, base), (*b, 0), (*a, 0))
    out += quad((0, 0, base), (0, h, base), (w, h, base), (w, 0, base))
    top = max(cnt.values())
    for (c, r), n in sorted(cnt.items()):
        mid = BIN / 2
        x, y, s = (c + .5) * BIN * STEP, h - (r + .5) * BIN * STEP, BIN * STEP * .3
        ground = z[int(r * BIN + mid)][int(c * BIN + mid)]
        lo, hi = max(ground - 4, base), ground + 3 + TALLEST * n / top
        k = [(x - s, y - s), (x + s, y - s), (x + s, y + s), (x - s, y + s)]
        for i in range(4):
            a, b = k[i], k[(i + 1) % 4]
            out += quad((*a, lo), (*b, lo), (*b, hi), (*a, hi))
        out += quad(*[(*q, hi) for q in k])
    return "solid akita\n" + "\n".join(out) + "\nendsolid akita", sum(cnt.values()), top


def main() -> int:
    year = sys.argv[1] if len(sys.argv) > 1 else str(dt.date.today().year)
    stl, total, top = model(year)
    path = ROOT / "README.md"
    made = json.loads((ROOT / "data" / "summary.json").read_text(encoding="utf-8"))["generated_at"][:10]
    text = path.read_text(encoding="utf-8")
    block = (f"<!-- stl:start（build_stl.py が書く。手で直さない） -->\n```stl\n{stl}\n```\n\n"
             f"{PREF}の {year} 年の出没 {total:,} 件（座標のある行を 1 件と数える。いちばん高い柱が {top} 件、"
             f"{made} 時点）。山の高さは強調しています。\n<!-- stl:end -->")
    new, n = re.subn(r"<!-- stl:start.*?<!-- stl:end -->", lambda _: block, text, flags=re.S)
    if n != 1:
        raise SystemExit("README に stl:start / stl:end の目印がありません")
    path.write_text(new, encoding="utf-8")
    print(f"三角形 {stl.count('endfacet')} 枚, {len(block) / 1000:.0f}KB, {total} 件, 最大 {top}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
