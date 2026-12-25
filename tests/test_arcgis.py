"""ArcGIS の取得が、途中で欠けた結果を成功として返さないかのテスト。通信しない。"""
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from collectors import adapters  # noqa: E402

URL = "https://example.com/arcgis/rest/services/S/FeatureServer/0"


class FakeServer:
    def __init__(self, total, cap=1000, fail_at=None, fail_meta=False):
        self.total, self.cap, self.fail_at, self.fail_meta = total, cap, fail_at, fail_meta

    def __call__(self, url, params):
        if not url.endswith("/query"):
            body = {"error": {"code": 500, "message": "x"}} if self.fail_meta else {
                "fields": [{"name": "no", "alias": "番号"}]}
        elif self.fail_at is not None and params["resultOffset"] >= self.fail_at:
            body = {"error": {"code": 400, "message": "x"}}
        else:
            lo = params["resultOffset"]
            hi = min(self.total, lo + min(self.cap, params["resultRecordCount"]))
            body = {"features": [{"attributes": {"no": i}, "geometry": {"x": 1, "y": 2}}
                                 for i in range(lo, hi)]}
            if hi < self.total:
                body["exceededTransferLimit"] = True
        return mock.Mock(json=lambda: body)


class ArcgisTest(unittest.TestCase):
    def fetch(self, server, **kw):
        with mock.patch.object(adapters, "_get", server):
            return adapters.fetch_arcgis(**(kw or {"layer_url": URL}))

    def test_reads_every_page(self):
        rows = self.fetch(FakeServer(2300))
        self.assertEqual([r["番号"] for r in rows], list(range(2300)))

    def test_server_cap_below_page_size(self):
        rows = self.fetch(FakeServer(1500, cap=500))
        self.assertEqual([r["番号"] for r in rows], list(range(1500)))

    def test_exact_multiple_and_empty_layer(self):
        self.assertEqual(len(self.fetch(FakeServer(2000))), 2000)
        self.assertEqual(self.fetch(FakeServer(0)), [])

    def test_error_body_is_a_failure(self):
        for server in (FakeServer(3000, fail_at=1000), FakeServer(10, fail_meta=True)):
            with self.assertRaises(RuntimeError):
                self.fetch(server)

    def test_one_failed_layer_fails_the_source(self):
        def server(url, params):
            return FakeServer(150, fail_meta="bad" in url)(url, params)
        with self.assertRaises(RuntimeError):
            self.fetch(server, layer_urls=[URL, URL.replace("/S/", "/bad/")])


if __name__ == "__main__":
    unittest.main()
