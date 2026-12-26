"""build_map.py（地図を開いた時に出す年の選び方）のテスト。通信しない。"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import build_map  # noqa: E402


class FirstYearTest(unittest.TestCase):
    def test_previous_year_until_enough(self):
        old = ["2026-05-01"] * 1000 + [""] * 500
        few, enough = ["2027-01-02"] * (build_map.FIRST_MIN - 1), ["2027-01-02"] * build_map.FIRST_MIN
        self.assertEqual(build_map.first_year(old), "2026")
        self.assertEqual(build_map.first_year(old + few), "2026")
        self.assertEqual(build_map.first_year(old + enough), "2027")

    def test_small_or_empty(self):
        self.assertEqual(build_map.first_year(["2025-01-01", "2026-01-01"]), "2026")
        self.assertEqual(build_map.first_year(["", ""]), "")


if __name__ == "__main__":
    unittest.main()
