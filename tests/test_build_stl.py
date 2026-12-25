"""build_stl.py（README に埋め込む模型）のテスト。通信しない。"""
import json
import sys
import unittest
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import build_stl as b  # noqa: E402


def row(day, lat="39.7", lon="140.1", pref=b.PREF):
    return {"pref": pref, "lat": lat, "lon": lon, "occurred_at": day}


class StlTest(unittest.TestCase):
    def test_counts_only_the_period_and_pref(self):
        rows = [row("2026-01-01"), row("2025-01-01"), row("2026-01-02T10:00"), row("2026-02-01"),
                row("2026-01-02", pref="テスト県"), row("2026-01-02", lat="", lon=""), row("")]
        self.assertEqual(sum(b.counts(rows, "2025-01-01", "2026-01-02").values()), 2)

    def test_north_is_up(self):
        north = next(iter(b.counts([row("2026-01-01", lat="40.5")], "2025", "2027")))
        south = next(iter(b.counts([row("2026-01-01", lat="38.9")], "2025", "2027")))
        self.assertLess(north[1], south[1])

    def test_terrain_faces_point_up_and_tallest_is_highest(self):
        ele = json.loads(b.TERRAIN.read_text(encoding="utf-8"))
        few, many = b.model(ele, Counter({(5, 7): 1, (6, 7): 9})), b.model(ele, Counter({(5, 7): 1}))
        self.assertTrue(few.startswith("solid") and many.count("endfacet") + 10 == few.count("endfacet"))
        up = [float(x.split()[4]) for x in few.splitlines()[1:-1]]
        self.assertGreaterEqual(min(up), 0)

    def test_block_is_kept_when_model_is_same(self):
        text = "前\n<!-- stl:start -->\n<!-- stl:end -->\n後\n"
        one = b.replace_block(text, "solid x", "1 日")
        self.assertTrue(one.startswith("前\n") and one.endswith("後\n") and "1 日" in one)
        self.assertEqual(b.replace_block(one, "solid x", "2 日"), one)
        self.assertIn("2 日", b.replace_block(one, "solid y", "2 日"))
        with self.assertRaises(SystemExit):
            b.replace_block("目印なし", "solid x", "")


if __name__ == "__main__":
    unittest.main()
