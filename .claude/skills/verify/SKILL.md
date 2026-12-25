---
name: verify
description: 地図ページ（docs/）を変えた時に、実際に動かして見え方と操作を確かめる手順
---

# 地図ページの確かめ方

1. `python3 -m http.server 8123 -d docs` で配り、Playwright の Chromium で `http://localhost:8123/` を開く。
   - 起動の引数: `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`（無いと WebGL が動かない）
   - クラウドでは `proxy: {server: HTTPS_PROXY, bypass: "localhost,127.0.0.1"}` を渡す（背景と標高のタイルを外から読むため）
2. `#count` が 0 でなくなるまで待ち、さらに `map.once("idle")` を待ってから撮る（`map` はページの変数としてそのまま使える）。
3. 撮る画面（1 枚 1 ブラウザ、3 枚ずつ並行。1 枚 1 分以内）
   - 平面の全国 `/`、立体の全国 `/?view=3d`、県 `/?view=3d#8.2/39.6/140.35/-15/55`、山 `/?view=3d#9.6/35.45/138.7/-15/60`、ピン `/?view=3d#12.6/35.5/138.76/-20/65`
   - `colorScheme` のライトとダーク、幅 390 のスマホ
4. 操作: 平面↔立体の往復、明るさを選んで再読み込み、柱（`columns`）とピン（`pins`）のクリックで吹き出しが 1 つ出ること。
   クリック位置は `queryRenderedFeatures([x, y])` を格子で探す（座標からの計算は地形の高さでずれる）。

合格の条件: ページのエラー（`pageerror`）が無い。`hexCells` のマスの合計が `state.feats.length` と一致する。
海の標高が 0 で、画面の中央に置いた山の `queryTerrainElevation` ÷ 強調の倍率が実際の標高に近い（画面の外は粗い値が返るので使わない）。
標高タイルの 404 は海だけの所で出る。異常ではない。

滑らかさはこの環境（ソフトウェア描画）では測れない。実機で見ていないなら、そう書く。

## スマホ

Playwright の `devices`（`iPhone SE`・`iPhone 14`・`Pixel 7`・`iPhone 14 landscape`）で開き、クリックではなく `tap` で操作する。
全部の画素を描くと 1 機種 1 分を超えるので、`deviceScaleFactor: 1.5` に下げる。

- 指の操作は CDP の `Input.dispatchTouchEvent` で送る。1 本指で移動、2 本指を上下で傾き、ひねって向き、広げて拡大。前後の `map.getPitch()` などが変わること。
- 開いた直後に地図が見える（パネルは閉じている）。パネルを開いて最後まで送ると、いちばん下の行が画面の中に入る。
- 横にはみ出さない。押す所の高さは 36px 以上。
- 柱とピンをタップして、吹き出しの全体が画面の中に入る（横向きだけは凡例の上に重なってよい）。
- 計算の重さは `Emulation.setCPUThrottlingRate`（4 倍）で見る。GPU の速さはここでは分からない。
