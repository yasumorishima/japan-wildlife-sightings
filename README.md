# japan-wildlife-sightings

### 全国のクマ・イノシシ・シカなどの出没情報を、1 枚の地図に

<p align="center">
  <a href="https://yasumorishima.github.io/japan-wildlife-sightings/"><img src="assets/demo.gif" width="880" alt="地図ページの操作の様子。全国表示から年を「すべて」に切り替え、秋田県へ移動し、獣種の絞り込みと背景の空中写真への切り替えをして、北海道、全国へ戻る"></a>
</p>

<p align="center">
  <a href="https://yasumorishima.github.io/japan-wildlife-sightings/"><b>▶ 地図をひらく（無料・登録不要・スマホ可）</b></a>
</p>

**↓ 動かせる模型です。** ドラッグで回転、ホイールで拡大できます。秋田県の山の上に、出没の多い所ほど高い柱が立っています。

<!-- stl:start（build_stl.py が書く。手で直さない） -->
```stl
solid akita
facet normal 0 0 1 outer loop vertex 0 270 0 vertex 10 270 0 vertex 10 280 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 270 0 vertex 10 280 0 vertex 0 280 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 270 0 vertex 20 270 0 vertex 20 280 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 270 0 vertex 20 280 0 vertex 10 280 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 20 270 0 vertex 30 270 3.1 vertex 30 280 3.3 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 20 270 0 vertex 30 280 3.3 vertex 20 280 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 270 3.1 vertex 40 270 3.1 vertex 40 280 3.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 270 3.1 vertex 40 280 3.1 vertex 30 280 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 270 3.1 vertex 50 270 3.4 vertex 50 280 3.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 270 3.1 vertex 50 280 3.2 vertex 40 280 3.1 endloop endfacet
facet normal -0.3 0.1 1 outer loop vertex 50 270 3.4 vertex 60 270 6.4 vertex 60 280 5.5 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 50 270 3.4 vertex 60 280 5.5 vertex 50 280 3.2 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 60 270 6.4 vertex 70 270 8.4 vertex 70 280 7.8 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 60 270 6.4 vertex 70 280 7.8 vertex 60 280 5.5 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 70 270 8.4 vertex 80 270 5 vertex 80 280 4.1 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 70 270 8.4 vertex 80 280 4.1 vertex 70 280 7.8 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 80 270 5 vertex 90 270 4.3 vertex 90 280 4.4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 80 270 5 vertex 90 280 4.4 vertex 80 280 4.1 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 270 4.3 vertex 100 270 5.5 vertex 100 280 5.7 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 270 4.3 vertex 100 280 5.7 vertex 90 280 4.4 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 100 270 5.5 vertex 110 270 9.9 vertex 110 280 9.9 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 100 270 5.5 vertex 110 280 9.9 vertex 100 280 5.7 endloop endfacet
facet normal -0.2 0.4 0.9 outer loop vertex 110 270 9.9 vertex 120 270 12.1 vertex 120 280 7.5 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 110 270 9.9 vertex 120 280 7.5 vertex 110 280 9.9 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 120 270 12.1 vertex 130 270 11.3 vertex 130 280 10.6 endloop endfacet
facet normal -0.3 0.4 0.9 outer loop vertex 120 270 12.1 vertex 130 280 10.6 vertex 120 280 7.5 endloop endfacet
facet normal 0.2 0.2 1 outer loop vertex 130 270 11.3 vertex 140 270 9.5 vertex 140 280 7.7 endloop endfacet
facet normal 0.3 0.1 1 outer loop vertex 130 270 11.3 vertex 140 280 7.7 vertex 130 280 10.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 140 270 9.5 vertex 150 270 9.4 vertex 150 280 8.8 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 140 270 9.5 vertex 150 280 8.8 vertex 140 280 7.7 endloop endfacet
facet normal 0.1 0.3 1 outer loop vertex 150 270 9.4 vertex 160 270 8.6 vertex 160 280 5.5 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 150 270 9.4 vertex 160 280 5.5 vertex 150 280 8.8 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 160 270 8.6 vertex 170 270 5.1 vertex 170 280 4.4 endloop endfacet
facet normal 0.1 0.3 1 outer loop vertex 160 270 8.6 vertex 170 280 4.4 vertex 160 280 5.5 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 170 270 5.1 vertex 180 270 4.5 vertex 180 280 3.5 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 170 270 5.1 vertex 180 280 3.5 vertex 170 280 4.4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 180 270 4.5 vertex 190 270 4.3 vertex 190 280 3.3 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 180 270 4.5 vertex 190 280 3.3 vertex 180 280 3.5 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 270 4.3 vertex 200 270 4 vertex 200 280 3.4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 270 4.3 vertex 200 280 3.4 vertex 190 280 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 260 0 vertex 10 260 0 vertex 10 270 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 260 0 vertex 10 270 0 vertex 0 270 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 260 0 vertex 20 260 0 vertex 20 270 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 260 0 vertex 20 270 0 vertex 10 270 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 20 260 0 vertex 30 260 3 vertex 30 270 3.1 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 20 260 0 vertex 30 270 3.1 vertex 20 270 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 260 3 vertex 40 260 3.1 vertex 40 270 3.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 260 3 vertex 40 270 3.1 vertex 30 270 3.1 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 40 260 3.1 vertex 50 260 4.2 vertex 50 270 3.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 260 3.1 vertex 50 270 3.4 vertex 40 270 3.1 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 50 260 4.2 vertex 60 260 5.5 vertex 60 270 6.4 endloop endfacet
facet normal -0.3 0.1 1 outer loop vertex 50 260 4.2 vertex 60 270 6.4 vertex 50 270 3.4 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 60 260 5.5 vertex 70 260 9.4 vertex 70 270 8.4 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 60 260 5.5 vertex 70 270 8.4 vertex 60 270 6.4 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 70 260 9.4 vertex 80 260 5.2 vertex 80 270 5 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 70 260 9.4 vertex 80 270 5 vertex 70 270 8.4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 80 260 5.2 vertex 90 260 5.2 vertex 90 270 4.3 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 80 260 5.2 vertex 90 270 4.3 vertex 80 270 5 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 90 260 5.2 vertex 100 260 6.5 vertex 100 270 5.5 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 90 260 5.2 vertex 100 270 5.5 vertex 90 270 4.3 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 100 260 6.5 vertex 110 260 10.6 vertex 110 270 9.9 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 100 260 6.5 vertex 110 270 9.9 vertex 100 270 5.5 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 110 260 10.6 vertex 120 260 11.5 vertex 120 270 12.1 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 110 260 10.6 vertex 120 270 12.1 vertex 110 270 9.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 120 260 11.5 vertex 130 260 11.8 vertex 130 270 11.3 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 120 260 11.5 vertex 130 270 11.3 vertex 120 270 12.1 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 130 260 11.8 vertex 140 260 10.7 vertex 140 270 9.5 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 130 260 11.8 vertex 140 270 9.5 vertex 130 270 11.3 endloop endfacet
facet normal -0.2 0.3 0.9 outer loop vertex 140 260 10.7 vertex 150 260 13.2 vertex 150 270 9.4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 140 260 10.7 vertex 150 270 9.4 vertex 140 270 9.5 endloop endfacet
facet normal 0.2 0.2 0.9 outer loop vertex 150 260 13.2 vertex 160 260 11.1 vertex 160 270 8.6 endloop endfacet
facet normal 0.1 0.4 0.9 outer loop vertex 150 260 13.2 vertex 160 270 8.6 vertex 150 270 9.4 endloop endfacet
facet normal 0.4 0.2 0.9 outer loop vertex 160 260 11.1 vertex 170 260 7.3 vertex 170 270 5.1 endloop endfacet
facet normal 0.3 0.2 0.9 outer loop vertex 160 260 11.1 vertex 170 270 5.1 vertex 160 270 8.6 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 170 260 7.3 vertex 180 260 5.5 vertex 180 270 4.5 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 170 260 7.3 vertex 180 270 4.5 vertex 170 270 5.1 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 260 5.5 vertex 190 260 4 vertex 190 270 4.3 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 180 260 5.5 vertex 190 270 4.3 vertex 180 270 4.5 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 190 260 4 vertex 200 260 3.5 vertex 200 270 4 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 260 4 vertex 200 270 4 vertex 190 270 4.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 250 0 vertex 10 250 0 vertex 10 260 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 250 0 vertex 10 260 0 vertex 0 260 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 250 0 vertex 20 250 0 vertex 20 260 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 250 0 vertex 20 260 0 vertex 10 260 0 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 20 250 0 vertex 30 250 0 vertex 30 260 3 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 20 250 0 vertex 30 260 3 vertex 20 260 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 30 250 0 vertex 40 250 3.2 vertex 40 260 3.1 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 30 250 0 vertex 40 260 3.1 vertex 30 260 3 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 40 250 3.2 vertex 50 250 4.1 vertex 50 260 4.2 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 40 250 3.2 vertex 50 260 4.2 vertex 40 260 3.1 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 50 250 4.1 vertex 60 250 6.3 vertex 60 260 5.5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 50 250 4.1 vertex 60 260 5.5 vertex 50 260 4.2 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 60 250 6.3 vertex 70 250 9.2 vertex 70 260 9.4 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 60 250 6.3 vertex 70 260 9.4 vertex 60 260 5.5 endloop endfacet
facet normal 0.1 0.3 1 outer loop vertex 70 250 9.2 vertex 80 250 8 vertex 80 260 5.2 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 70 250 9.2 vertex 80 260 5.2 vertex 70 260 9.4 endloop endfacet
facet normal -0.1 0.4 0.9 outer loop vertex 80 250 8 vertex 90 250 9 vertex 90 260 5.2 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 80 250 8 vertex 90 260 5.2 vertex 80 260 5.2 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 90 250 9 vertex 100 250 7.6 vertex 100 260 6.5 endloop endfacet
facet normal -0.1 0.4 0.9 outer loop vertex 90 250 9 vertex 100 260 6.5 vertex 90 260 5.2 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 100 250 7.6 vertex 110 250 9.7 vertex 110 260 10.6 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 100 250 7.6 vertex 110 260 10.6 vertex 100 260 6.5 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 110 250 9.7 vertex 120 250 9.4 vertex 120 260 11.5 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 110 250 9.7 vertex 120 260 11.5 vertex 110 260 10.6 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 120 250 9.4 vertex 130 250 11.8 vertex 130 260 11.8 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 120 250 9.4 vertex 130 260 11.8 vertex 120 260 11.5 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 130 250 11.8 vertex 140 250 9.4 vertex 140 260 10.7 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 130 250 11.8 vertex 140 260 10.7 vertex 130 260 11.8 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 140 250 9.4 vertex 150 250 14 vertex 150 260 13.2 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 140 250 9.4 vertex 150 260 13.2 vertex 140 260 10.7 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 150 250 14 vertex 160 250 11.5 vertex 160 260 11.1 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 150 250 14 vertex 160 260 11.1 vertex 150 260 13.2 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 160 250 11.5 vertex 170 250 7.4 vertex 170 260 7.3 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 160 250 11.5 vertex 170 260 7.3 vertex 160 260 11.1 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 170 250 7.4 vertex 180 250 5.6 vertex 180 260 5.5 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 170 250 7.4 vertex 180 260 5.5 vertex 170 260 7.3 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 250 5.6 vertex 190 250 4.1 vertex 190 260 4 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 250 5.6 vertex 190 260 4 vertex 180 260 5.5 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 250 4.1 vertex 200 250 4.4 vertex 200 260 3.5 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 250 4.1 vertex 200 260 3.5 vertex 190 260 4 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 240 0 vertex 10 240 0 vertex 10 250 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 240 0 vertex 10 250 0 vertex 0 250 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 240 0 vertex 20 240 0 vertex 20 250 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 240 0 vertex 20 250 0 vertex 10 250 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 240 0 vertex 30 240 0 vertex 30 250 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 240 0 vertex 30 250 0 vertex 20 250 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 30 240 0 vertex 40 240 3.2 vertex 40 250 3.2 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 30 240 0 vertex 40 250 3.2 vertex 30 250 0 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 40 240 3.2 vertex 50 240 5.9 vertex 50 250 4.1 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 40 240 3.2 vertex 50 250 4.1 vertex 40 250 3.2 endloop endfacet
facet normal -0.5 0.5 0.7 outer loop vertex 50 240 5.9 vertex 60 240 14.2 vertex 60 250 6.3 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 50 240 5.9 vertex 60 250 6.3 vertex 50 250 4.1 endloop endfacet
facet normal 0.2 0.2 0.9 outer loop vertex 60 240 14.2 vertex 70 240 11.7 vertex 70 250 9.2 endloop endfacet
facet normal -0.2 0.6 0.8 outer loop vertex 60 240 14.2 vertex 70 250 9.2 vertex 60 250 6.3 endloop endfacet
facet normal 0.1 0.3 1 outer loop vertex 70 240 11.7 vertex 80 240 10.9 vertex 80 250 8 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 70 240 11.7 vertex 80 250 8 vertex 70 250 9.2 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 80 240 10.9 vertex 90 240 9 vertex 90 250 9 endloop endfacet
facet normal -0.1 0.3 1 outer loop vertex 80 240 10.9 vertex 90 250 9 vertex 80 250 8 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 90 240 9 vertex 100 240 9.3 vertex 100 250 7.6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 90 240 9 vertex 100 250 7.6 vertex 90 250 9 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 100 240 9.3 vertex 110 240 5.9 vertex 110 250 9.7 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 100 240 9.3 vertex 110 250 9.7 vertex 100 250 7.6 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 110 240 5.9 vertex 120 240 6.3 vertex 120 250 9.4 endloop endfacet
facet normal 0 -0.4 0.9 outer loop vertex 110 240 5.9 vertex 120 250 9.4 vertex 110 250 9.7 endloop endfacet
facet normal 0 -0.4 0.9 outer loop vertex 120 240 6.3 vertex 130 240 6.8 vertex 130 250 11.8 endloop endfacet
facet normal -0.2 -0.3 0.9 outer loop vertex 120 240 6.3 vertex 130 250 11.8 vertex 120 250 9.4 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 130 240 6.8 vertex 140 240 9.2 vertex 140 250 9.4 endloop endfacet
facet normal 0.2 -0.4 0.9 outer loop vertex 130 240 6.8 vertex 140 250 9.4 vertex 130 250 11.8 endloop endfacet
facet normal -0.3 -0.2 0.9 outer loop vertex 140 240 9.2 vertex 150 240 12.2 vertex 150 250 14 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 140 240 9.2 vertex 150 250 14 vertex 140 250 9.4 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 150 240 12.2 vertex 160 240 10.8 vertex 160 250 11.5 endloop endfacet
facet normal 0.2 -0.2 1 outer loop vertex 150 240 12.2 vertex 160 250 11.5 vertex 150 250 14 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 160 240 10.8 vertex 170 240 9.6 vertex 170 250 7.4 endloop endfacet
facet normal 0.4 -0.1 0.9 outer loop vertex 160 240 10.8 vertex 170 250 7.4 vertex 160 250 11.5 endloop endfacet
facet normal 0.3 0.1 1 outer loop vertex 170 240 9.6 vertex 180 240 6.6 vertex 180 250 5.6 endloop endfacet
facet normal 0.2 0.2 1 outer loop vertex 170 240 9.6 vertex 180 250 5.6 vertex 170 250 7.4 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 240 6.6 vertex 190 240 4.4 vertex 190 250 4.1 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 180 240 6.6 vertex 190 250 4.1 vertex 180 250 5.6 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 190 240 4.4 vertex 200 240 3.5 vertex 200 250 4.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 240 4.4 vertex 200 250 4.4 vertex 190 250 4.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 230 0 vertex 10 230 0 vertex 10 240 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 230 0 vertex 10 240 0 vertex 0 240 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 230 0 vertex 20 230 0 vertex 20 240 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 230 0 vertex 20 240 0 vertex 10 240 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 230 0 vertex 30 230 0 vertex 30 240 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 230 0 vertex 30 240 0 vertex 20 240 0 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 30 230 0 vertex 40 230 3.3 vertex 40 240 3.2 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 30 230 0 vertex 40 240 3.2 vertex 30 240 0 endloop endfacet
facet normal -0.5 0.3 0.8 outer loop vertex 40 230 3.3 vertex 50 230 8.9 vertex 50 240 5.9 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 40 230 3.3 vertex 50 240 5.9 vertex 40 240 3.2 endloop endfacet
facet normal -0.7 0.3 0.7 outer loop vertex 50 230 8.9 vertex 60 230 18.2 vertex 60 240 14.2 endloop endfacet
facet normal -0.6 0.2 0.8 outer loop vertex 50 230 8.9 vertex 60 240 14.2 vertex 50 240 5.9 endloop endfacet
facet normal 0.5 0.1 0.9 outer loop vertex 60 230 18.2 vertex 70 230 12.4 vertex 70 240 11.7 endloop endfacet
facet normal 0.2 0.4 0.9 outer loop vertex 60 230 18.2 vertex 70 240 11.7 vertex 60 240 14.2 endloop endfacet
facet normal 0.4 -0.3 0.9 outer loop vertex 70 230 12.4 vertex 80 230 8 vertex 80 240 10.9 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 70 230 12.4 vertex 80 240 10.9 vertex 70 240 11.7 endloop endfacet
facet normal 0.2 -0.2 1 outer loop vertex 80 230 8 vertex 90 230 6.4 vertex 90 240 9 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 80 230 8 vertex 90 240 9 vertex 80 240 10.9 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 90 230 6.4 vertex 100 230 7.4 vertex 100 240 9.3 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 90 230 6.4 vertex 100 240 9.3 vertex 90 240 9 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 100 230 7.4 vertex 110 230 6.9 vertex 110 240 5.9 endloop endfacet
facet normal 0.3 -0.2 0.9 outer loop vertex 100 230 7.4 vertex 110 240 5.9 vertex 100 240 9.3 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 110 230 6.9 vertex 120 230 6.2 vertex 120 240 6.3 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 110 230 6.9 vertex 120 240 6.3 vertex 110 240 5.9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 120 230 6.2 vertex 130 230 6.9 vertex 130 240 6.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 120 230 6.2 vertex 130 240 6.8 vertex 120 240 6.3 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 130 230 6.9 vertex 140 230 8.7 vertex 140 240 9.2 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 130 230 6.9 vertex 140 240 9.2 vertex 130 240 6.8 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 140 230 8.7 vertex 150 230 11 vertex 150 240 12.2 endloop endfacet
facet normal -0.3 -0.1 1 outer loop vertex 140 230 8.7 vertex 150 240 12.2 vertex 140 240 9.2 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 150 230 11 vertex 160 230 12.7 vertex 160 240 10.8 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 150 230 11 vertex 160 240 10.8 vertex 150 240 12.2 endloop endfacet
facet normal 0.4 -0.1 0.9 outer loop vertex 160 230 12.7 vertex 170 230 8.3 vertex 170 240 9.6 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 160 230 12.7 vertex 170 240 9.6 vertex 160 240 10.8 endloop endfacet
facet normal 0.3 -0.1 1 outer loop vertex 170 230 8.3 vertex 180 230 5.5 vertex 180 240 6.6 endloop endfacet
facet normal 0.3 -0.1 1 outer loop vertex 170 230 8.3 vertex 180 240 6.6 vertex 170 240 9.6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 180 230 5.5 vertex 190 230 4.2 vertex 190 240 4.4 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 180 230 5.5 vertex 190 240 4.4 vertex 180 240 6.6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 230 4.2 vertex 200 230 3.6 vertex 200 240 3.5 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 230 4.2 vertex 200 240 3.5 vertex 190 240 4.4 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 0 220 3 vertex 10 220 0 vertex 10 230 0 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 0 220 3 vertex 10 230 0 vertex 0 230 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 220 0 vertex 20 220 0 vertex 20 230 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 220 0 vertex 20 230 0 vertex 10 230 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 220 0 vertex 30 220 0 vertex 30 230 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 220 0 vertex 30 230 0 vertex 20 230 0 endloop endfacet
facet normal 0 -0.3 0.9 outer loop vertex 30 220 0 vertex 40 220 0 vertex 40 230 3.3 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 30 220 0 vertex 40 230 3.3 vertex 30 230 0 endloop endfacet
facet normal -0.4 -0.3 0.8 outer loop vertex 40 220 0 vertex 50 220 4.9 vertex 50 230 8.9 endloop endfacet
facet normal -0.5 -0.3 0.8 outer loop vertex 40 220 0 vertex 50 230 8.9 vertex 40 230 3.3 endloop endfacet
facet normal -0.3 -0.7 0.7 outer loop vertex 50 220 4.9 vertex 60 220 8.7 vertex 60 230 18.2 endloop endfacet
facet normal -0.7 -0.3 0.7 outer loop vertex 50 220 4.9 vertex 60 230 18.2 vertex 50 230 8.9 endloop endfacet
facet normal 0 -0.4 0.9 outer loop vertex 60 220 8.7 vertex 70 220 8.3 vertex 70 230 12.4 endloop endfacet
facet normal 0.4 -0.6 0.7 outer loop vertex 60 220 8.7 vertex 70 230 12.4 vertex 60 230 18.2 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 70 220 8.3 vertex 80 220 5.3 vertex 80 230 8 endloop endfacet
facet normal 0.4 -0.4 0.9 outer loop vertex 70 220 8.3 vertex 80 230 8 vertex 70 230 12.4 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 80 220 5.3 vertex 90 220 6.8 vertex 90 230 6.4 endloop endfacet
facet normal 0.2 -0.3 1 outer loop vertex 80 220 5.3 vertex 90 230 6.4 vertex 80 230 8 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 90 220 6.8 vertex 100 220 6.2 vertex 100 230 7.4 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 220 6.8 vertex 100 230 7.4 vertex 90 230 6.4 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 100 220 6.2 vertex 110 220 3.9 vertex 110 230 6.9 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 100 220 6.2 vertex 110 230 6.9 vertex 100 230 7.4 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 110 220 3.9 vertex 120 220 4.4 vertex 120 230 6.2 endloop endfacet
facet normal 0.1 -0.3 1 outer loop vertex 110 220 3.9 vertex 120 230 6.2 vertex 110 230 6.9 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 120 220 4.4 vertex 130 220 5.6 vertex 130 230 6.9 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 120 220 4.4 vertex 130 230 6.9 vertex 120 230 6.2 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 130 220 5.6 vertex 140 220 7.2 vertex 140 230 8.7 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 130 220 5.6 vertex 140 230 8.7 vertex 130 230 6.9 endloop endfacet
facet normal -0.3 -0.1 1 outer loop vertex 140 220 7.2 vertex 150 220 10.3 vertex 150 230 11 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 140 220 7.2 vertex 150 230 11 vertex 140 230 8.7 endloop endfacet
facet normal -0.5 0.3 0.8 outer loop vertex 150 220 10.3 vertex 160 220 15.8 vertex 160 230 12.7 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 150 220 10.3 vertex 160 230 12.7 vertex 150 230 11 endloop endfacet
facet normal 0.2 0.4 0.9 outer loop vertex 160 220 15.8 vertex 170 220 13.4 vertex 170 230 8.3 endloop endfacet
facet normal 0.4 0.3 0.9 outer loop vertex 160 220 15.8 vertex 170 230 8.3 vertex 160 230 12.7 endloop endfacet
facet normal 0.6 0.1 0.8 outer loop vertex 170 220 13.4 vertex 180 220 6.2 vertex 180 230 5.5 endloop endfacet
facet normal 0.2 0.4 0.9 outer loop vertex 170 220 13.4 vertex 180 230 5.5 vertex 170 230 8.3 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 220 6.2 vertex 190 220 4.1 vertex 190 230 4.2 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 180 220 6.2 vertex 190 230 4.2 vertex 180 230 5.5 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 220 4.1 vertex 200 220 3.6 vertex 200 230 3.6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 220 4.1 vertex 200 230 3.6 vertex 190 230 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 210 0 vertex 10 210 0 vertex 10 220 0 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 0 210 0 vertex 10 220 0 vertex 0 220 3 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 210 0 vertex 20 210 0 vertex 20 220 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 210 0 vertex 20 220 0 vertex 10 220 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 210 0 vertex 30 210 0 vertex 30 220 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 210 0 vertex 30 220 0 vertex 20 220 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 210 0 vertex 40 210 0 vertex 40 220 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 210 0 vertex 40 220 0 vertex 30 220 0 endloop endfacet
facet normal -0.3 -0.1 0.9 outer loop vertex 40 210 0 vertex 50 210 3.4 vertex 50 220 4.9 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 40 210 0 vertex 50 220 4.9 vertex 40 220 0 endloop endfacet
facet normal -0.3 -0.1 0.9 outer loop vertex 50 210 3.4 vertex 60 210 7.2 vertex 60 220 8.7 endloop endfacet
facet normal -0.4 -0.1 0.9 outer loop vertex 50 210 3.4 vertex 60 220 8.7 vertex 50 220 4.9 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 60 210 7.2 vertex 70 210 4.9 vertex 70 220 8.3 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 60 210 7.2 vertex 70 220 8.3 vertex 60 220 8.7 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 70 210 4.9 vertex 80 210 6.3 vertex 80 220 5.3 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 70 210 4.9 vertex 80 220 5.3 vertex 70 220 8.3 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 80 210 6.3 vertex 90 210 5.6 vertex 90 220 6.8 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 80 210 6.3 vertex 90 220 6.8 vertex 80 220 5.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 90 210 5.6 vertex 100 210 5.8 vertex 100 220 6.2 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 90 210 5.6 vertex 100 220 6.2 vertex 90 220 6.8 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 100 210 5.8 vertex 110 210 3.6 vertex 110 220 3.9 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 100 210 5.8 vertex 110 220 3.9 vertex 100 220 6.2 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 110 210 3.6 vertex 120 210 3.8 vertex 120 220 4.4 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 110 210 3.6 vertex 120 220 4.4 vertex 110 220 3.9 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 120 210 3.8 vertex 130 210 5.8 vertex 130 220 5.6 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 120 210 3.8 vertex 130 220 5.6 vertex 120 220 4.4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 130 210 5.8 vertex 140 210 6.1 vertex 140 220 7.2 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 130 210 5.8 vertex 140 220 7.2 vertex 130 220 5.6 endloop endfacet
facet normal -0.2 -0.2 1 outer loop vertex 140 210 6.1 vertex 150 210 8.4 vertex 150 220 10.3 endloop endfacet
facet normal -0.3 -0.1 0.9 outer loop vertex 140 210 6.1 vertex 150 220 10.3 vertex 140 220 7.2 endloop endfacet
facet normal -0.1 -0.5 0.8 outer loop vertex 150 210 8.4 vertex 160 210 9.6 vertex 160 220 15.8 endloop endfacet
facet normal -0.5 -0.2 0.9 outer loop vertex 150 210 8.4 vertex 160 220 15.8 vertex 150 220 10.3 endloop endfacet
facet normal -0.1 -0.3 1 outer loop vertex 160 210 9.6 vertex 170 210 10.6 vertex 170 220 13.4 endloop endfacet
facet normal 0.2 -0.5 0.8 outer loop vertex 160 210 9.6 vertex 170 220 13.4 vertex 160 220 15.8 endloop endfacet
facet normal 0.4 -0.1 0.9 outer loop vertex 170 210 10.6 vertex 180 210 5.6 vertex 180 220 6.2 endloop endfacet
facet normal 0.6 -0.2 0.8 outer loop vertex 170 210 10.6 vertex 180 220 6.2 vertex 170 220 13.4 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 180 210 5.6 vertex 190 210 4.2 vertex 190 220 4.1 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 180 210 5.6 vertex 190 220 4.1 vertex 180 220 6.2 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 210 4.2 vertex 200 210 4.4 vertex 200 220 3.6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 210 4.2 vertex 200 220 3.6 vertex 190 220 4.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 200 0 vertex 10 200 0 vertex 10 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 200 0 vertex 10 210 0 vertex 0 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 200 0 vertex 20 200 0 vertex 20 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 200 0 vertex 20 210 0 vertex 10 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 200 0 vertex 30 200 0 vertex 30 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 200 0 vertex 30 210 0 vertex 20 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 200 0 vertex 40 200 0 vertex 40 210 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 200 0 vertex 40 210 0 vertex 30 210 0 endloop endfacet
facet normal 0 -0.3 0.9 outer loop vertex 40 200 0 vertex 50 200 0 vertex 50 210 3.4 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 40 200 0 vertex 50 210 3.4 vertex 40 210 0 endloop endfacet
facet normal -0.3 -0.3 0.9 outer loop vertex 50 200 0 vertex 60 200 3.8 vertex 60 210 7.2 endloop endfacet
facet normal -0.3 -0.3 0.9 outer loop vertex 50 200 0 vertex 60 210 7.2 vertex 50 210 3.4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 60 200 3.8 vertex 70 200 3.5 vertex 70 210 4.9 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 60 200 3.8 vertex 70 210 4.9 vertex 60 210 7.2 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 70 200 3.5 vertex 80 200 5.1 vertex 80 210 6.3 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 70 200 3.5 vertex 80 210 6.3 vertex 70 210 4.9 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 80 200 5.1 vertex 90 200 4.8 vertex 90 210 5.6 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 80 200 5.1 vertex 90 210 5.6 vertex 80 210 6.3 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 200 4.8 vertex 100 200 5.8 vertex 100 210 5.8 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 90 200 4.8 vertex 100 210 5.8 vertex 90 210 5.6 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 100 200 5.8 vertex 110 200 3.6 vertex 110 210 3.6 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 100 200 5.8 vertex 110 210 3.6 vertex 100 210 5.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 110 200 3.6 vertex 120 200 3.6 vertex 120 210 3.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 110 200 3.6 vertex 120 210 3.8 vertex 110 210 3.6 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 120 200 3.6 vertex 130 200 4.9 vertex 130 210 5.8 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 120 200 3.6 vertex 130 210 5.8 vertex 120 210 3.8 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 130 200 4.9 vertex 140 200 7.1 vertex 140 210 6.1 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 130 200 4.9 vertex 140 210 6.1 vertex 130 210 5.8 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 140 200 7.1 vertex 150 200 6.7 vertex 150 210 8.4 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 140 200 7.1 vertex 150 210 8.4 vertex 140 210 6.1 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 150 200 6.7 vertex 160 200 7.9 vertex 160 210 9.6 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 150 200 6.7 vertex 160 210 9.6 vertex 150 210 8.4 endloop endfacet
facet normal 0.1 -0.3 0.9 outer loop vertex 160 200 7.9 vertex 170 200 7.2 vertex 170 210 10.6 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 160 200 7.9 vertex 170 210 10.6 vertex 160 210 9.6 endloop endfacet
facet normal 0.3 -0.1 1 outer loop vertex 170 200 7.2 vertex 180 200 4.6 vertex 180 210 5.6 endloop endfacet
facet normal 0.4 -0.3 0.9 outer loop vertex 170 200 7.2 vertex 180 210 5.6 vertex 170 210 10.6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 180 200 4.6 vertex 190 200 4 vertex 190 210 4.2 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 180 200 4.6 vertex 190 210 4.2 vertex 180 210 5.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 200 4 vertex 200 200 4.1 vertex 200 210 4.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 200 4 vertex 200 210 4.4 vertex 190 210 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 190 0 vertex 10 190 0 vertex 10 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 190 0 vertex 10 200 0 vertex 0 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 190 0 vertex 20 190 0 vertex 20 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 190 0 vertex 20 200 0 vertex 10 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 190 0 vertex 30 190 0 vertex 30 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 190 0 vertex 30 200 0 vertex 20 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 190 0 vertex 40 190 0 vertex 40 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 190 0 vertex 40 200 0 vertex 30 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 190 0 vertex 50 190 0 vertex 50 200 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 190 0 vertex 50 200 0 vertex 40 200 0 endloop endfacet
facet normal -0.3 -0.1 1 outer loop vertex 50 190 0 vertex 60 190 3.2 vertex 60 200 3.8 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 50 190 0 vertex 60 200 3.8 vertex 50 200 0 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 190 3.2 vertex 70 190 3.9 vertex 70 200 3.5 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 60 190 3.2 vertex 70 200 3.5 vertex 60 200 3.8 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 70 190 3.9 vertex 80 190 7.2 vertex 80 200 5.1 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 70 190 3.9 vertex 80 200 5.1 vertex 70 200 3.5 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 80 190 7.2 vertex 90 190 4.9 vertex 90 200 4.8 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 80 190 7.2 vertex 90 200 4.8 vertex 80 200 5.1 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 90 190 4.9 vertex 100 190 4.9 vertex 100 200 5.8 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 190 4.9 vertex 100 200 5.8 vertex 90 200 4.8 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 100 190 4.9 vertex 110 190 4 vertex 110 200 3.6 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 100 190 4.9 vertex 110 200 3.6 vertex 100 200 5.8 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 110 190 4 vertex 120 190 3.4 vertex 120 200 3.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 110 190 4 vertex 120 200 3.6 vertex 110 200 3.6 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 120 190 3.4 vertex 130 190 5.4 vertex 130 200 4.9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 120 190 3.4 vertex 130 200 4.9 vertex 120 200 3.6 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 130 190 5.4 vertex 140 190 9 vertex 140 200 7.1 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 130 190 5.4 vertex 140 200 7.1 vertex 130 200 4.9 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 140 190 9 vertex 150 190 6.8 vertex 150 200 6.7 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 140 190 9 vertex 150 200 6.7 vertex 140 200 7.1 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 150 190 6.8 vertex 160 190 9.6 vertex 160 200 7.9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 150 190 6.8 vertex 160 200 7.9 vertex 150 200 6.7 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 160 190 9.6 vertex 170 190 9.3 vertex 170 200 7.2 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 160 190 9.6 vertex 170 200 7.2 vertex 160 200 7.9 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 170 190 9.3 vertex 180 190 6 vertex 180 200 4.6 endloop endfacet
facet normal 0.3 0.2 0.9 outer loop vertex 170 190 9.3 vertex 180 200 4.6 vertex 170 200 7.2 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 190 6 vertex 190 190 4.2 vertex 190 200 4 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 180 190 6 vertex 190 200 4 vertex 180 200 4.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 190 4.2 vertex 200 190 4 vertex 200 200 4.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 190 4.2 vertex 200 200 4.1 vertex 190 200 4 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 180 0 vertex 10 180 0 vertex 10 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 180 0 vertex 10 190 0 vertex 0 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 180 0 vertex 20 180 0 vertex 20 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 180 0 vertex 20 190 0 vertex 10 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 180 0 vertex 30 180 0 vertex 30 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 180 0 vertex 30 190 0 vertex 20 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 180 0 vertex 40 180 0 vertex 40 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 180 0 vertex 40 190 0 vertex 30 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 180 0 vertex 50 180 0 vertex 50 190 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 180 0 vertex 50 190 0 vertex 40 190 0 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 50 180 0 vertex 60 180 3.4 vertex 60 190 3.2 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 180 0 vertex 60 190 3.2 vertex 50 190 0 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 180 3.4 vertex 70 180 3.9 vertex 70 190 3.9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 180 3.4 vertex 70 190 3.9 vertex 60 190 3.2 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 70 180 3.9 vertex 80 180 4.2 vertex 80 190 7.2 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 70 180 3.9 vertex 80 190 7.2 vertex 70 190 3.9 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 80 180 4.2 vertex 90 180 4.2 vertex 90 190 4.9 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 80 180 4.2 vertex 90 190 4.9 vertex 80 190 7.2 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 90 180 4.2 vertex 100 180 3.8 vertex 100 190 4.9 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 90 180 4.2 vertex 100 190 4.9 vertex 90 190 4.9 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 100 180 3.8 vertex 110 180 4.5 vertex 110 190 4 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 100 180 3.8 vertex 110 190 4 vertex 100 190 4.9 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 110 180 4.5 vertex 120 180 3.3 vertex 120 190 3.4 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 110 180 4.5 vertex 120 190 3.4 vertex 110 190 4 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 120 180 3.3 vertex 130 180 4.2 vertex 130 190 5.4 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 120 180 3.3 vertex 130 190 5.4 vertex 120 190 3.4 endloop endfacet
facet normal -0.5 0.1 0.9 outer loop vertex 130 180 4.2 vertex 140 180 10 vertex 140 190 9 endloop endfacet
facet normal -0.3 -0.1 0.9 outer loop vertex 130 180 4.2 vertex 140 190 9 vertex 130 190 5.4 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 140 180 10 vertex 150 180 7.8 vertex 150 190 6.8 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 140 180 10 vertex 150 190 6.8 vertex 140 190 9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 150 180 7.8 vertex 160 180 9.2 vertex 160 190 9.6 endloop endfacet
facet normal -0.3 0.1 1 outer loop vertex 150 180 7.8 vertex 160 190 9.6 vertex 150 190 6.8 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 160 180 9.2 vertex 170 180 11.2 vertex 170 190 9.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 160 180 9.2 vertex 170 190 9.3 vertex 160 190 9.6 endloop endfacet
facet normal 0.3 0.2 0.9 outer loop vertex 170 180 11.2 vertex 180 180 7.8 vertex 180 190 6 endloop endfacet
facet normal 0.3 0.2 0.9 outer loop vertex 170 180 11.2 vertex 180 190 6 vertex 170 190 9.3 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 180 180 7.8 vertex 190 180 5.3 vertex 190 190 4.2 endloop endfacet
facet normal 0.2 0.2 1 outer loop vertex 180 180 7.8 vertex 190 190 4.2 vertex 180 190 6 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 180 5.3 vertex 200 180 4 vertex 200 190 4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 180 5.3 vertex 200 190 4 vertex 190 190 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 170 0 vertex 10 170 0 vertex 10 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 170 0 vertex 10 180 0 vertex 0 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 170 0 vertex 20 170 0 vertex 20 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 170 0 vertex 20 180 0 vertex 10 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 170 0 vertex 30 170 0 vertex 30 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 170 0 vertex 30 180 0 vertex 20 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 170 0 vertex 40 170 0 vertex 40 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 170 0 vertex 40 180 0 vertex 30 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 170 0 vertex 50 170 0 vertex 50 180 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 170 0 vertex 50 180 0 vertex 40 180 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 170 0 vertex 60 170 3.1 vertex 60 180 3.4 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 50 170 0 vertex 60 180 3.4 vertex 50 180 0 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 170 3.1 vertex 70 170 4.2 vertex 70 180 3.9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 170 3.1 vertex 70 180 3.9 vertex 60 180 3.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 170 4.2 vertex 80 170 4.6 vertex 80 180 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 170 4.2 vertex 80 180 4.2 vertex 70 180 3.9 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 80 170 4.6 vertex 90 170 3.4 vertex 90 180 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 170 4.6 vertex 90 180 4.2 vertex 80 180 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 90 170 3.4 vertex 100 170 3.5 vertex 100 180 3.8 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 90 170 3.4 vertex 100 180 3.8 vertex 90 180 4.2 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 100 170 3.5 vertex 110 170 3.5 vertex 110 180 4.5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 100 170 3.5 vertex 110 180 4.5 vertex 100 180 3.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 110 170 3.5 vertex 120 170 3.6 vertex 120 180 3.3 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 110 170 3.5 vertex 120 180 3.3 vertex 110 180 4.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 120 170 3.6 vertex 130 170 3.8 vertex 130 180 4.2 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 120 170 3.6 vertex 130 180 4.2 vertex 120 180 3.3 endloop endfacet
facet normal -0.3 -0.2 0.9 outer loop vertex 130 170 3.8 vertex 140 170 7.3 vertex 140 180 10 endloop endfacet
facet normal -0.5 0 0.9 outer loop vertex 130 170 3.8 vertex 140 180 10 vertex 130 180 4.2 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 140 170 7.3 vertex 150 170 10.4 vertex 150 180 7.8 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 140 170 7.3 vertex 150 180 7.8 vertex 140 180 10 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 150 170 10.4 vertex 160 170 8.1 vertex 160 180 9.2 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 150 170 10.4 vertex 160 180 9.2 vertex 150 180 7.8 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 160 170 8.1 vertex 170 170 9.7 vertex 170 180 11.2 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 160 170 8.1 vertex 170 180 11.2 vertex 160 180 9.2 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 170 170 9.7 vertex 180 170 9.2 vertex 180 180 7.8 endloop endfacet
facet normal 0.3 -0.1 0.9 outer loop vertex 170 170 9.7 vertex 180 180 7.8 vertex 170 180 11.2 endloop endfacet
facet normal 0.2 0.2 1 outer loop vertex 180 170 9.2 vertex 190 170 7.5 vertex 190 180 5.3 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 180 170 9.2 vertex 190 180 5.3 vertex 180 180 7.8 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 190 170 7.5 vertex 200 170 4.2 vertex 200 180 4 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 190 170 7.5 vertex 200 180 4 vertex 190 180 5.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 160 0 vertex 10 160 0 vertex 10 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 160 0 vertex 10 170 0 vertex 0 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 160 0 vertex 20 160 0 vertex 20 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 160 0 vertex 20 170 0 vertex 10 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 160 0 vertex 30 160 0 vertex 30 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 160 0 vertex 30 170 0 vertex 20 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 160 0 vertex 40 160 0 vertex 40 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 160 0 vertex 40 170 0 vertex 30 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 160 0 vertex 50 160 0 vertex 50 170 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 160 0 vertex 50 170 0 vertex 40 170 0 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 50 160 0 vertex 60 160 0 vertex 60 170 3.1 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 160 0 vertex 60 170 3.1 vertex 50 170 0 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 60 160 0 vertex 70 160 3.9 vertex 70 170 4.2 endloop endfacet
facet normal -0.1 -0.3 1 outer loop vertex 60 160 0 vertex 70 170 4.2 vertex 60 170 3.1 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 70 160 3.9 vertex 80 160 3.5 vertex 80 170 4.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 160 3.9 vertex 80 170 4.6 vertex 70 170 4.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 160 3.5 vertex 90 160 3.6 vertex 90 170 3.4 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 80 160 3.5 vertex 90 170 3.4 vertex 80 170 4.6 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 90 160 3.6 vertex 100 160 4.1 vertex 100 170 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 90 160 3.6 vertex 100 170 3.5 vertex 90 170 3.4 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 100 160 4.1 vertex 110 160 4.1 vertex 110 170 3.5 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 100 160 4.1 vertex 110 170 3.5 vertex 100 170 3.5 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 110 160 4.1 vertex 120 160 4.4 vertex 120 170 3.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 110 160 4.1 vertex 120 170 3.6 vertex 110 170 3.5 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 120 160 4.4 vertex 130 160 3.8 vertex 130 170 3.8 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 120 160 4.4 vertex 130 170 3.8 vertex 120 170 3.6 endloop endfacet
facet normal -0.5 0.2 0.8 outer loop vertex 130 160 3.8 vertex 140 160 10.3 vertex 140 170 7.3 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 130 160 3.8 vertex 140 170 7.3 vertex 130 170 3.8 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 140 160 10.3 vertex 150 160 14.3 vertex 150 170 10.4 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 140 160 10.3 vertex 150 170 10.4 vertex 140 170 7.3 endloop endfacet
facet normal 0.4 0.1 0.9 outer loop vertex 150 160 14.3 vertex 160 160 9.7 vertex 160 170 8.1 endloop endfacet
facet normal 0.2 0.4 0.9 outer loop vertex 150 160 14.3 vertex 160 170 8.1 vertex 150 170 10.4 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 160 160 9.7 vertex 170 160 8.1 vertex 170 170 9.7 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 160 160 9.7 vertex 170 170 9.7 vertex 160 170 8.1 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 170 160 8.1 vertex 180 160 9.8 vertex 180 170 9.2 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 170 160 8.1 vertex 180 170 9.2 vertex 170 170 9.7 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 180 160 9.8 vertex 190 160 7.3 vertex 190 170 7.5 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 180 160 9.8 vertex 190 170 7.5 vertex 180 170 9.2 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 190 160 7.3 vertex 200 160 4.4 vertex 200 170 4.2 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 190 160 7.3 vertex 200 170 4.2 vertex 190 170 7.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 150 0 vertex 10 150 0 vertex 10 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 150 0 vertex 10 160 0 vertex 0 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 150 0 vertex 20 150 0 vertex 20 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 150 0 vertex 20 160 0 vertex 10 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 150 0 vertex 30 150 0 vertex 30 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 150 0 vertex 30 160 0 vertex 20 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 150 0 vertex 40 150 0 vertex 40 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 150 0 vertex 40 160 0 vertex 30 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 150 0 vertex 50 150 0 vertex 50 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 150 0 vertex 50 160 0 vertex 40 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 50 150 0 vertex 60 150 0 vertex 60 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 50 150 0 vertex 60 160 0 vertex 50 160 0 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 60 150 0 vertex 70 150 3.4 vertex 70 160 3.9 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 60 150 0 vertex 70 160 3.9 vertex 60 160 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 150 3.4 vertex 80 150 3.5 vertex 80 160 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 150 3.4 vertex 80 160 3.5 vertex 70 160 3.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 150 3.5 vertex 90 150 3.9 vertex 90 160 3.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 150 3.5 vertex 90 160 3.6 vertex 80 160 3.5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 150 3.9 vertex 100 150 4.5 vertex 100 160 4.1 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 150 3.9 vertex 100 160 4.1 vertex 90 160 3.6 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 100 150 4.5 vertex 110 150 5.7 vertex 110 160 4.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 100 150 4.5 vertex 110 160 4.1 vertex 100 160 4.1 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 110 150 5.7 vertex 120 150 5.7 vertex 120 160 4.4 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 110 150 5.7 vertex 120 160 4.4 vertex 110 160 4.1 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 120 150 5.7 vertex 130 150 4.1 vertex 130 160 3.8 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 120 150 5.7 vertex 130 160 3.8 vertex 120 160 4.4 endloop endfacet
facet normal -0.2 -0.4 0.9 outer loop vertex 130 150 4.1 vertex 140 150 6 vertex 140 160 10.3 endloop endfacet
facet normal -0.5 0 0.8 outer loop vertex 130 150 4.1 vertex 140 160 10.3 vertex 130 160 3.8 endloop endfacet
facet normal -0.3 -0.4 0.9 outer loop vertex 140 150 6 vertex 150 150 9.5 vertex 150 160 14.3 endloop endfacet
facet normal -0.3 -0.4 0.9 outer loop vertex 140 150 6 vertex 150 160 14.3 vertex 140 160 10.3 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 150 150 9.5 vertex 160 150 10.9 vertex 160 160 9.7 endloop endfacet
facet normal 0.4 -0.4 0.8 outer loop vertex 150 150 9.5 vertex 160 160 9.7 vertex 150 160 14.3 endloop endfacet
facet normal 0.4 -0.1 0.9 outer loop vertex 160 150 10.9 vertex 170 150 7.2 vertex 170 160 8.1 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 160 150 10.9 vertex 170 160 8.1 vertex 160 160 9.7 endloop endfacet
facet normal 0.1 -0.3 0.9 outer loop vertex 170 150 7.2 vertex 180 150 6.1 vertex 180 160 9.8 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 170 150 7.2 vertex 180 160 9.8 vertex 170 160 8.1 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 180 150 6.1 vertex 190 150 7.9 vertex 190 160 7.3 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 180 150 6.1 vertex 190 160 7.3 vertex 180 160 9.8 endloop endfacet
facet normal 0.3 0 0.9 outer loop vertex 190 150 7.9 vertex 200 150 4.4 vertex 200 160 4.4 endloop endfacet
facet normal 0.3 0.1 1 outer loop vertex 190 150 7.9 vertex 200 160 4.4 vertex 190 160 7.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 140 0 vertex 10 140 0 vertex 10 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 140 0 vertex 10 150 0 vertex 0 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 140 0 vertex 20 140 0 vertex 20 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 140 0 vertex 20 150 0 vertex 10 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 140 0 vertex 30 140 0 vertex 30 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 140 0 vertex 30 150 0 vertex 20 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 140 0 vertex 40 140 0 vertex 40 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 140 0 vertex 40 150 0 vertex 30 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 140 0 vertex 50 140 0 vertex 50 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 140 0 vertex 50 150 0 vertex 40 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 50 140 0 vertex 60 140 0 vertex 60 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 50 140 0 vertex 60 150 0 vertex 50 150 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 60 140 0 vertex 70 140 3.1 vertex 70 150 3.4 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 60 140 0 vertex 70 150 3.4 vertex 60 150 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 140 3.1 vertex 80 140 3.5 vertex 80 150 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 140 3.1 vertex 80 150 3.5 vertex 70 150 3.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 140 3.5 vertex 90 140 3.9 vertex 90 150 3.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 140 3.5 vertex 90 150 3.9 vertex 80 150 3.5 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 90 140 3.9 vertex 100 140 5 vertex 100 150 4.5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 140 3.9 vertex 100 150 4.5 vertex 90 150 3.9 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 100 140 5 vertex 110 140 7.3 vertex 110 150 5.7 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 100 140 5 vertex 110 150 5.7 vertex 100 150 4.5 endloop endfacet
facet normal -0.3 0.4 0.9 outer loop vertex 110 140 7.3 vertex 120 140 10.3 vertex 120 150 5.7 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 110 140 7.3 vertex 120 150 5.7 vertex 110 150 5.7 endloop endfacet
facet normal 0.4 0.2 0.9 outer loop vertex 120 140 10.3 vertex 130 140 6.1 vertex 130 150 4.1 endloop endfacet
facet normal 0.1 0.4 0.9 outer loop vertex 120 140 10.3 vertex 130 150 4.1 vertex 120 150 5.7 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 130 140 6.1 vertex 140 140 6.6 vertex 140 150 6 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 130 140 6.1 vertex 140 150 6 vertex 130 150 4.1 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 140 140 6.6 vertex 150 140 8.4 vertex 150 150 9.5 endloop endfacet
facet normal -0.3 0.1 0.9 outer loop vertex 140 140 6.6 vertex 150 150 9.5 vertex 140 150 6 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 150 140 8.4 vertex 160 140 10.6 vertex 160 150 10.9 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 150 140 8.4 vertex 160 150 10.9 vertex 150 150 9.5 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 160 140 10.6 vertex 170 140 6.7 vertex 170 150 7.2 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 160 140 10.6 vertex 170 150 7.2 vertex 160 150 10.9 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 170 140 6.7 vertex 180 140 5.5 vertex 180 150 6.1 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 170 140 6.7 vertex 180 150 6.1 vertex 170 150 7.2 endloop endfacet
facet normal 0.1 -0.3 1 outer loop vertex 180 140 5.5 vertex 190 140 5 vertex 190 150 7.9 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 180 140 5.5 vertex 190 150 7.9 vertex 180 150 6.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 140 5 vertex 200 140 4.6 vertex 200 150 4.4 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 190 140 5 vertex 200 150 4.4 vertex 190 150 7.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 130 0 vertex 10 130 0 vertex 10 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 130 0 vertex 10 140 0 vertex 0 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 130 0 vertex 20 130 0 vertex 20 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 130 0 vertex 20 140 0 vertex 10 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 130 0 vertex 30 130 0 vertex 30 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 130 0 vertex 30 140 0 vertex 20 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 130 0 vertex 40 130 0 vertex 40 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 130 0 vertex 40 140 0 vertex 30 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 130 0 vertex 50 130 0 vertex 50 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 130 0 vertex 50 140 0 vertex 40 140 0 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 50 130 0 vertex 60 130 3 vertex 60 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 50 130 0 vertex 60 140 0 vertex 50 140 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 130 3 vertex 70 130 3.3 vertex 70 140 3.1 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 60 130 3 vertex 70 140 3.1 vertex 60 140 0 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 70 130 3.3 vertex 80 130 4.2 vertex 80 140 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 130 3.3 vertex 80 140 3.5 vertex 70 140 3.1 endloop endfacet
facet normal -0.3 0.4 0.9 outer loop vertex 80 130 4.2 vertex 90 130 8 vertex 90 140 3.9 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 80 130 4.2 vertex 90 140 3.9 vertex 80 140 3.5 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 90 130 8 vertex 100 130 6.7 vertex 100 140 5 endloop endfacet
facet normal -0.1 0.4 0.9 outer loop vertex 90 130 8 vertex 100 140 5 vertex 90 140 3.9 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 100 130 6.7 vertex 110 130 9.5 vertex 110 140 7.3 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 100 130 6.7 vertex 110 140 7.3 vertex 100 140 5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 110 130 9.5 vertex 120 130 10.3 vertex 120 140 10.3 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 110 130 9.5 vertex 120 140 10.3 vertex 110 140 7.3 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 120 130 10.3 vertex 130 130 7.2 vertex 130 140 6.1 endloop endfacet
facet normal 0.4 0 0.9 outer loop vertex 120 130 10.3 vertex 130 140 6.1 vertex 120 140 10.3 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 130 130 7.2 vertex 140 130 7.6 vertex 140 140 6.6 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 130 130 7.2 vertex 140 140 6.6 vertex 130 140 6.1 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 140 130 7.6 vertex 150 130 10 vertex 150 140 8.4 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 140 130 7.6 vertex 150 140 8.4 vertex 140 140 6.6 endloop endfacet
facet normal -0.5 0.5 0.7 outer loop vertex 150 130 10 vertex 160 130 17.3 vertex 160 140 10.6 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 150 130 10 vertex 160 140 10.6 vertex 150 140 8.4 endloop endfacet
facet normal 0.5 0.4 0.8 outer loop vertex 160 130 17.3 vertex 170 130 11.4 vertex 170 140 6.7 endloop endfacet
facet normal 0.3 0.5 0.8 outer loop vertex 160 130 17.3 vertex 170 140 6.7 vertex 160 140 10.6 endloop endfacet
facet normal 0.4 0.1 0.9 outer loop vertex 170 130 11.4 vertex 180 130 7 vertex 180 140 5.5 endloop endfacet
facet normal 0.1 0.4 0.9 outer loop vertex 170 130 11.4 vertex 180 140 5.5 vertex 170 140 6.7 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 180 130 7 vertex 190 130 7 vertex 190 140 5 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 180 130 7 vertex 190 140 5 vertex 180 140 5.5 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 190 130 7 vertex 200 130 5.3 vertex 200 140 4.6 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 190 130 7 vertex 200 140 4.6 vertex 190 140 5 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 120 0 vertex 10 120 0 vertex 10 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 120 0 vertex 10 130 0 vertex 0 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 120 0 vertex 20 120 0 vertex 20 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 120 0 vertex 20 130 0 vertex 10 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 120 0 vertex 30 120 0 vertex 30 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 120 0 vertex 30 130 0 vertex 20 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 120 0 vertex 40 120 0 vertex 40 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 120 0 vertex 40 130 0 vertex 30 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 120 0 vertex 50 120 0 vertex 50 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 120 0 vertex 50 130 0 vertex 40 130 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 120 0 vertex 60 120 3.1 vertex 60 130 3 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 120 0 vertex 60 130 3 vertex 50 130 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 120 3.1 vertex 70 120 3.5 vertex 70 130 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 120 3.1 vertex 70 130 3.3 vertex 60 130 3 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 70 120 3.5 vertex 80 120 7.3 vertex 80 130 4.2 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 70 120 3.5 vertex 80 130 4.2 vertex 70 130 3.3 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 80 120 7.3 vertex 90 120 9.5 vertex 90 130 8 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 80 120 7.3 vertex 90 130 8 vertex 80 130 4.2 endloop endfacet
facet normal -0.1 0.4 0.9 outer loop vertex 90 120 9.5 vertex 100 120 10.8 vertex 100 130 6.7 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 90 120 9.5 vertex 100 130 6.7 vertex 90 130 8 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 100 120 10.8 vertex 110 120 10.5 vertex 110 130 9.5 endloop endfacet
facet normal -0.2 0.4 0.9 outer loop vertex 100 120 10.8 vertex 110 130 9.5 vertex 100 130 6.7 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 110 120 10.5 vertex 120 120 11.2 vertex 120 130 10.3 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 110 120 10.5 vertex 120 130 10.3 vertex 110 130 9.5 endloop endfacet
facet normal 0.3 0 0.9 outer loop vertex 120 120 11.2 vertex 130 120 7.7 vertex 130 130 7.2 endloop endfacet
facet normal 0.3 0.1 1 outer loop vertex 120 120 11.2 vertex 130 130 7.2 vertex 120 130 10.3 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 130 120 7.7 vertex 140 120 9.6 vertex 140 130 7.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 130 120 7.7 vertex 140 130 7.6 vertex 130 130 7.2 endloop endfacet
facet normal -0.4 0.3 0.9 outer loop vertex 140 120 9.6 vertex 150 120 13.6 vertex 150 130 10 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 140 120 9.6 vertex 150 130 10 vertex 140 130 7.6 endloop endfacet
facet normal -0.1 -0.3 1 outer loop vertex 150 120 13.6 vertex 160 120 14.2 vertex 160 130 17.3 endloop endfacet
facet normal -0.6 0.3 0.8 outer loop vertex 150 120 13.6 vertex 160 130 17.3 vertex 150 130 10 endloop endfacet
facet normal -0.1 0.3 0.9 outer loop vertex 160 120 14.2 vertex 170 120 14.8 vertex 170 130 11.4 endloop endfacet
facet normal 0.5 -0.3 0.8 outer loop vertex 160 120 14.2 vertex 170 130 11.4 vertex 160 130 17.3 endloop endfacet
facet normal -0.2 0.7 0.7 outer loop vertex 170 120 14.8 vertex 180 120 17.3 vertex 180 130 7 endloop endfacet
facet normal 0.4 0.3 0.9 outer loop vertex 170 120 14.8 vertex 180 130 7 vertex 170 130 11.4 endloop endfacet
facet normal 0.7 0.1 0.7 outer loop vertex 180 120 17.3 vertex 190 120 8 vertex 190 130 7 endloop endfacet
facet normal 0 0.7 0.7 outer loop vertex 180 120 17.3 vertex 190 130 7 vertex 180 130 7 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 190 120 8 vertex 200 120 5.7 vertex 200 130 5.3 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 190 120 8 vertex 200 130 5.3 vertex 190 130 7 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 110 0 vertex 10 110 0 vertex 10 120 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 110 0 vertex 10 120 0 vertex 0 120 0 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 10 110 0 vertex 20 110 3.2 vertex 20 120 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 110 0 vertex 20 120 0 vertex 10 120 0 endloop endfacet
facet normal -0.2 0.5 0.9 outer loop vertex 20 110 3.2 vertex 30 110 5.3 vertex 30 120 0 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 20 110 3.2 vertex 30 120 0 vertex 20 120 0 endloop endfacet
facet normal 0.2 0.3 0.9 outer loop vertex 30 110 5.3 vertex 40 110 3.2 vertex 40 120 0 endloop endfacet
facet normal 0 0.5 0.9 outer loop vertex 30 110 5.3 vertex 40 120 0 vertex 30 120 0 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 40 110 3.2 vertex 50 110 3 vertex 50 120 0 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 40 110 3.2 vertex 50 120 0 vertex 40 120 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 50 110 3 vertex 60 110 3 vertex 60 120 3.1 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 50 110 3 vertex 60 120 3.1 vertex 50 120 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 110 3 vertex 70 110 3.4 vertex 70 120 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 110 3 vertex 70 120 3.5 vertex 60 120 3.1 endloop endfacet
facet normal -0.2 -0.2 1 outer loop vertex 70 110 3.4 vertex 80 110 5.2 vertex 80 120 7.3 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 70 110 3.4 vertex 80 120 7.3 vertex 70 120 3.5 endloop endfacet
facet normal -0.1 -0.3 0.9 outer loop vertex 80 110 5.2 vertex 90 110 6.2 vertex 90 120 9.5 endloop endfacet
facet normal -0.2 -0.2 1 outer loop vertex 80 110 5.2 vertex 90 120 9.5 vertex 80 120 7.3 endloop endfacet
facet normal -0.3 -0.2 0.9 outer loop vertex 90 110 6.2 vertex 100 110 9 vertex 100 120 10.8 endloop endfacet
facet normal -0.1 -0.3 0.9 outer loop vertex 90 110 6.2 vertex 100 120 10.8 vertex 90 120 9.5 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 100 110 9 vertex 110 110 7.2 vertex 110 120 10.5 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 100 110 9 vertex 110 120 10.5 vertex 100 120 10.8 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 110 110 7.2 vertex 120 110 8.8 vertex 120 120 11.2 endloop endfacet
facet normal -0.1 -0.3 0.9 outer loop vertex 110 110 7.2 vertex 120 120 11.2 vertex 110 120 10.5 endloop endfacet
facet normal -0.1 0.3 1 outer loop vertex 120 110 8.8 vertex 130 110 10.3 vertex 130 120 7.7 endloop endfacet
facet normal 0.3 -0.2 0.9 outer loop vertex 120 110 8.8 vertex 130 120 7.7 vertex 120 120 11.2 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 130 110 10.3 vertex 140 110 10.3 vertex 140 120 9.6 endloop endfacet
facet normal -0.2 0.3 0.9 outer loop vertex 130 110 10.3 vertex 140 120 9.6 vertex 130 120 7.7 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 140 110 10.3 vertex 150 110 12.8 vertex 150 120 13.6 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 140 110 10.3 vertex 150 120 13.6 vertex 140 120 9.6 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 150 110 12.8 vertex 160 110 15.9 vertex 160 120 14.2 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 150 110 12.8 vertex 160 120 14.2 vertex 150 120 13.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 160 110 15.9 vertex 170 110 15.7 vertex 170 120 14.8 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 160 110 15.9 vertex 170 120 14.8 vertex 160 120 14.2 endloop endfacet
facet normal 0.4 -0.6 0.7 outer loop vertex 170 110 15.7 vertex 180 110 9.5 vertex 180 120 17.3 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 170 110 15.7 vertex 180 120 17.3 vertex 170 120 14.8 endloop endfacet
facet normal 0.3 -0.1 1 outer loop vertex 180 110 9.5 vertex 190 110 6.9 vertex 190 120 8 endloop endfacet
facet normal 0.6 -0.5 0.6 outer loop vertex 180 110 9.5 vertex 190 120 8 vertex 180 120 17.3 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 110 6.9 vertex 200 110 5.8 vertex 200 120 5.7 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 190 110 6.9 vertex 200 120 5.7 vertex 190 120 8 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 100 0 vertex 10 100 0 vertex 10 110 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 100 0 vertex 10 110 0 vertex 0 110 0 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 10 100 0 vertex 20 100 3.7 vertex 20 110 3.2 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 10 100 0 vertex 20 110 3.2 vertex 10 110 0 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 20 100 3.7 vertex 30 100 3.3 vertex 30 110 5.3 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 20 100 3.7 vertex 30 110 5.3 vertex 20 110 3.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 100 3.3 vertex 40 100 3.6 vertex 40 110 3.2 endloop endfacet
facet normal 0.2 -0.2 1 outer loop vertex 30 100 3.3 vertex 40 110 3.2 vertex 30 110 5.3 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 40 100 3.6 vertex 50 100 0 vertex 50 110 3 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 100 3.6 vertex 50 110 3 vertex 40 110 3.2 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 50 100 0 vertex 60 100 0 vertex 60 110 3 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 50 100 0 vertex 60 110 3 vertex 50 110 3 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 60 100 0 vertex 70 100 3.8 vertex 70 110 3.4 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 60 100 0 vertex 70 110 3.4 vertex 60 110 3 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 70 100 3.8 vertex 80 100 4 vertex 80 110 5.2 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 70 100 3.8 vertex 80 110 5.2 vertex 70 110 3.4 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 80 100 4 vertex 90 100 6.4 vertex 90 110 6.2 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 80 100 4 vertex 90 110 6.2 vertex 80 110 5.2 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 90 100 6.4 vertex 100 100 7.9 vertex 100 110 9 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 90 100 6.4 vertex 100 110 9 vertex 90 110 6.2 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 100 100 7.9 vertex 110 100 6.7 vertex 110 110 7.2 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 100 100 7.9 vertex 110 110 7.2 vertex 100 110 9 endloop endfacet
facet normal -0.5 0.3 0.8 outer loop vertex 110 100 6.7 vertex 120 100 12.1 vertex 120 110 8.8 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 110 100 6.7 vertex 120 110 8.8 vertex 110 110 7.2 endloop endfacet
facet normal -0.1 0.3 1 outer loop vertex 120 100 12.1 vertex 130 100 13.1 vertex 130 110 10.3 endloop endfacet
facet normal -0.1 0.3 0.9 outer loop vertex 120 100 12.1 vertex 130 110 10.3 vertex 120 110 8.8 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 130 100 13.1 vertex 140 100 11.6 vertex 140 110 10.3 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 130 100 13.1 vertex 140 110 10.3 vertex 130 110 10.3 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 140 100 11.6 vertex 150 100 14.8 vertex 150 110 12.8 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 140 100 11.6 vertex 150 110 12.8 vertex 140 110 10.3 endloop endfacet
facet normal -0.3 0.1 1 outer loop vertex 150 100 14.8 vertex 160 100 17.5 vertex 160 110 15.9 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 150 100 14.8 vertex 160 110 15.9 vertex 150 110 12.8 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 160 100 17.5 vertex 170 100 17.6 vertex 170 110 15.7 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 160 100 17.5 vertex 170 110 15.7 vertex 160 110 15.9 endloop endfacet
facet normal 0.6 0 0.8 outer loop vertex 170 100 17.6 vertex 180 100 10.1 vertex 180 110 9.5 endloop endfacet
facet normal 0.5 0.2 0.8 outer loop vertex 170 100 17.6 vertex 180 110 9.5 vertex 170 110 15.7 endloop endfacet
facet normal 0.3 0 0.9 outer loop vertex 180 100 10.1 vertex 190 100 6.5 vertex 190 110 6.9 endloop endfacet
facet normal 0.3 0.1 1 outer loop vertex 180 100 10.1 vertex 190 110 6.9 vertex 180 110 9.5 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 100 6.5 vertex 200 100 6.5 vertex 200 110 5.8 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 190 100 6.5 vertex 200 110 5.8 vertex 190 110 6.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 90 0 vertex 10 90 0 vertex 10 100 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 90 0 vertex 10 100 0 vertex 0 100 0 endloop endfacet
facet normal 0 -0.3 0.9 outer loop vertex 10 90 0 vertex 20 90 0 vertex 20 100 3.7 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 10 90 0 vertex 20 100 3.7 vertex 10 100 0 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 20 90 0 vertex 30 90 0 vertex 30 100 3.3 endloop endfacet
facet normal 0 -0.3 0.9 outer loop vertex 20 90 0 vertex 30 100 3.3 vertex 20 100 3.7 endloop endfacet
facet normal 0 -0.3 0.9 outer loop vertex 30 90 0 vertex 40 90 0 vertex 40 100 3.6 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 30 90 0 vertex 40 100 3.6 vertex 30 100 3.3 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 40 90 0 vertex 50 90 3 vertex 50 100 0 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 40 90 0 vertex 50 100 0 vertex 40 100 3.6 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 50 90 3 vertex 60 90 0 vertex 60 100 0 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 50 90 3 vertex 60 100 0 vertex 50 100 0 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 60 90 0 vertex 70 90 3.7 vertex 70 100 3.8 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 60 90 0 vertex 70 100 3.8 vertex 60 100 0 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 70 90 3.7 vertex 80 90 4.7 vertex 80 100 4 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 90 3.7 vertex 80 100 4 vertex 70 100 3.8 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 80 90 4.7 vertex 90 90 5 vertex 90 100 6.4 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 80 90 4.7 vertex 90 100 6.4 vertex 80 100 4 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 90 90 5 vertex 100 90 5.8 vertex 100 100 7.9 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 90 90 5 vertex 100 100 7.9 vertex 90 100 6.4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 100 90 5.8 vertex 110 90 5.5 vertex 110 100 6.7 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 100 90 5.8 vertex 110 100 6.7 vertex 100 100 7.9 endloop endfacet
facet normal -0.3 -0.3 0.9 outer loop vertex 110 90 5.5 vertex 120 90 8.6 vertex 120 100 12.1 endloop endfacet
facet normal -0.5 -0.1 0.9 outer loop vertex 110 90 5.5 vertex 120 100 12.1 vertex 110 100 6.7 endloop endfacet
facet normal 0 -0.4 0.9 outer loop vertex 120 90 8.6 vertex 130 90 8.9 vertex 130 100 13.1 endloop endfacet
facet normal -0.1 -0.3 0.9 outer loop vertex 120 90 8.6 vertex 130 100 13.1 vertex 120 100 12.1 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 130 90 8.9 vertex 140 90 9.7 vertex 140 100 11.6 endloop endfacet
facet normal 0.1 -0.4 0.9 outer loop vertex 130 90 8.9 vertex 140 100 11.6 vertex 130 100 13.1 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 140 90 9.7 vertex 150 90 14.4 vertex 150 100 14.8 endloop endfacet
facet normal -0.3 -0.2 0.9 outer loop vertex 140 90 9.7 vertex 150 100 14.8 vertex 140 100 11.6 endloop endfacet
facet normal 0.3 -0.6 0.8 outer loop vertex 150 90 14.4 vertex 160 90 10.2 vertex 160 100 17.5 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 150 90 14.4 vertex 160 100 17.5 vertex 150 100 14.8 endloop endfacet
facet normal -0.2 -0.5 0.9 outer loop vertex 160 90 10.2 vertex 170 90 12.2 vertex 170 100 17.6 endloop endfacet
facet normal 0 -0.6 0.8 outer loop vertex 160 90 10.2 vertex 170 100 17.6 vertex 160 100 17.5 endloop endfacet
facet normal 0.3 -0.1 1 outer loop vertex 170 90 12.2 vertex 180 90 9.2 vertex 180 100 10.1 endloop endfacet
facet normal 0.6 -0.4 0.7 outer loop vertex 170 90 12.2 vertex 180 100 10.1 vertex 170 100 17.6 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 180 90 9.2 vertex 190 90 9.6 vertex 190 100 6.5 endloop endfacet
facet normal 0.3 -0.1 0.9 outer loop vertex 180 90 9.2 vertex 190 100 6.5 vertex 180 100 10.1 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 190 90 9.6 vertex 200 90 8.4 vertex 200 100 6.5 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 190 90 9.6 vertex 200 100 6.5 vertex 190 100 6.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 80 0 vertex 10 80 0 vertex 10 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 80 0 vertex 10 90 0 vertex 0 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 80 0 vertex 20 80 0 vertex 20 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 80 0 vertex 20 90 0 vertex 10 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 80 0 vertex 30 80 0 vertex 30 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 80 0 vertex 30 90 0 vertex 20 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 80 0 vertex 40 80 0 vertex 40 90 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 80 0 vertex 40 90 0 vertex 30 90 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 40 80 0 vertex 50 80 3.1 vertex 50 90 3 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 40 80 0 vertex 50 90 3 vertex 40 90 0 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 50 80 3.1 vertex 60 80 3.1 vertex 60 90 0 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 50 80 3.1 vertex 60 90 0 vertex 50 90 3 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 80 3.1 vertex 70 80 3.5 vertex 70 90 3.7 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 60 80 3.1 vertex 70 90 3.7 vertex 60 90 0 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 70 80 3.5 vertex 80 80 4.6 vertex 80 90 4.7 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 70 80 3.5 vertex 80 90 4.7 vertex 70 90 3.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 80 4.6 vertex 90 80 4.6 vertex 90 90 5 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 80 4.6 vertex 90 90 5 vertex 80 90 4.7 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 90 80 4.6 vertex 100 80 5 vertex 100 90 5.8 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 90 80 4.6 vertex 100 90 5.8 vertex 90 90 5 endloop endfacet
facet normal 0 0 1 outer loop vertex 100 80 5 vertex 110 80 5.3 vertex 110 90 5.5 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 100 80 5 vertex 110 90 5.5 vertex 100 90 5.8 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 110 80 5.3 vertex 120 80 7.1 vertex 120 90 8.6 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 110 80 5.3 vertex 120 90 8.6 vertex 110 90 5.5 endloop endfacet
facet normal -0.3 0.1 0.9 outer loop vertex 120 80 7.1 vertex 130 80 10.3 vertex 130 90 8.9 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 120 80 7.1 vertex 130 90 8.9 vertex 120 90 8.6 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 130 80 10.3 vertex 140 80 8.1 vertex 140 90 9.7 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 130 80 10.3 vertex 140 90 9.7 vertex 130 90 8.9 endloop endfacet
facet normal 0 -0.5 0.9 outer loop vertex 140 80 8.1 vertex 150 80 8.4 vertex 150 90 14.4 endloop endfacet
facet normal -0.4 -0.1 0.9 outer loop vertex 140 80 8.1 vertex 150 90 14.4 vertex 140 90 9.7 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 150 80 8.4 vertex 160 80 10.1 vertex 160 90 10.2 endloop endfacet
facet normal 0.3 -0.5 0.8 outer loop vertex 150 80 8.4 vertex 160 90 10.2 vertex 150 90 14.4 endloop endfacet
facet normal 0.1 -0.3 1 outer loop vertex 160 80 10.1 vertex 170 80 9.6 vertex 170 90 12.2 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 160 80 10.1 vertex 170 90 12.2 vertex 160 90 10.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 170 80 9.6 vertex 180 80 9.1 vertex 180 90 9.2 endloop endfacet
facet normal 0.3 -0.2 0.9 outer loop vertex 170 80 9.6 vertex 180 90 9.2 vertex 170 90 12.2 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 180 80 9.1 vertex 190 80 8 vertex 190 90 9.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 180 80 9.1 vertex 190 90 9.6 vertex 180 90 9.2 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 190 80 8 vertex 200 80 11.9 vertex 200 90 8.4 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 190 80 8 vertex 200 90 8.4 vertex 190 90 9.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 70 0 vertex 10 70 0 vertex 10 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 70 0 vertex 10 80 0 vertex 0 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 70 0 vertex 20 70 0 vertex 20 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 70 0 vertex 20 80 0 vertex 10 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 70 0 vertex 30 70 0 vertex 30 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 70 0 vertex 30 80 0 vertex 20 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 70 0 vertex 40 70 0 vertex 40 80 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 70 0 vertex 40 80 0 vertex 30 80 0 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 40 70 0 vertex 50 70 0 vertex 50 80 3.1 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 40 70 0 vertex 50 80 3.1 vertex 40 80 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 70 0 vertex 60 70 3.3 vertex 60 80 3.1 endloop endfacet
facet normal 0 -0.3 1 outer loop vertex 50 70 0 vertex 60 80 3.1 vertex 50 80 3.1 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 70 3.3 vertex 70 70 3.8 vertex 70 80 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 70 3.3 vertex 70 80 3.5 vertex 60 80 3.1 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 70 70 3.8 vertex 80 70 4.5 vertex 80 80 4.6 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 70 70 3.8 vertex 80 80 4.6 vertex 70 80 3.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 70 4.5 vertex 90 70 5 vertex 90 80 4.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 70 4.5 vertex 90 80 4.6 vertex 80 80 4.6 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 90 70 5 vertex 100 70 3.7 vertex 100 80 5 endloop endfacet
facet normal 0 0 1 outer loop vertex 90 70 5 vertex 100 80 5 vertex 90 80 4.6 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 100 70 3.7 vertex 110 70 4.2 vertex 110 80 5.3 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 100 70 3.7 vertex 110 80 5.3 vertex 100 80 5 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 110 70 4.2 vertex 120 70 5.5 vertex 120 80 7.1 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 110 70 4.2 vertex 120 80 7.1 vertex 110 80 5.3 endloop endfacet
facet normal -0.1 -0.4 0.9 outer loop vertex 120 70 5.5 vertex 130 70 6.1 vertex 130 80 10.3 endloop endfacet
facet normal -0.3 -0.2 0.9 outer loop vertex 120 70 5.5 vertex 130 80 10.3 vertex 120 80 7.1 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 130 70 6.1 vertex 140 70 7.3 vertex 140 80 8.1 endloop endfacet
facet normal 0.2 -0.4 0.9 outer loop vertex 130 70 6.1 vertex 140 80 8.1 vertex 130 80 10.3 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 140 70 7.3 vertex 150 70 7.2 vertex 150 80 8.4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 140 70 7.3 vertex 150 80 8.4 vertex 140 80 8.1 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 150 70 7.2 vertex 160 70 9.1 vertex 160 80 10.1 endloop endfacet
facet normal -0.2 -0.1 1 outer loop vertex 150 70 7.2 vertex 160 80 10.1 vertex 150 80 8.4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 160 70 9.1 vertex 170 70 9 vertex 170 80 9.6 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 160 70 9.1 vertex 170 80 9.6 vertex 160 80 10.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 170 70 9 vertex 180 70 8.8 vertex 180 80 9.1 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 170 70 9 vertex 180 80 9.1 vertex 170 80 9.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 180 70 8.8 vertex 190 70 8.8 vertex 190 80 8 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 180 70 8.8 vertex 190 80 8 vertex 180 80 9.1 endloop endfacet
facet normal 0.2 -0.4 0.9 outer loop vertex 190 70 8.8 vertex 200 70 7.1 vertex 200 80 11.9 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 190 70 8.8 vertex 200 80 11.9 vertex 190 80 8 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 60 0 vertex 10 60 0 vertex 10 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 60 0 vertex 10 70 0 vertex 0 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 60 0 vertex 20 60 0 vertex 20 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 60 0 vertex 20 70 0 vertex 10 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 60 0 vertex 30 60 0 vertex 30 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 60 0 vertex 30 70 0 vertex 20 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 60 0 vertex 40 60 0 vertex 40 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 60 0 vertex 40 70 0 vertex 30 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 60 0 vertex 50 60 0 vertex 50 70 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 60 0 vertex 50 70 0 vertex 40 70 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 60 0 vertex 60 60 3.1 vertex 60 70 3.3 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 60 0 vertex 60 70 3.3 vertex 50 70 0 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 60 60 3.1 vertex 70 60 3.3 vertex 70 70 3.8 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 60 60 3.1 vertex 70 70 3.8 vertex 60 70 3.3 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 70 60 3.3 vertex 80 60 3.6 vertex 80 70 4.5 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 70 60 3.3 vertex 80 70 4.5 vertex 70 70 3.8 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 80 60 3.6 vertex 90 60 4.1 vertex 90 70 5 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 80 60 3.6 vertex 90 70 5 vertex 80 70 4.5 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 90 60 4.1 vertex 100 60 3.5 vertex 100 70 3.7 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 90 60 4.1 vertex 100 70 3.7 vertex 90 70 5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 100 60 3.5 vertex 110 60 4.5 vertex 110 70 4.2 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 100 60 3.5 vertex 110 70 4.2 vertex 100 70 3.7 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 110 60 4.5 vertex 120 60 4.5 vertex 120 70 5.5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 110 60 4.5 vertex 120 70 5.5 vertex 110 70 4.2 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 120 60 4.5 vertex 130 60 4 vertex 130 70 6.1 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 120 60 4.5 vertex 130 70 6.1 vertex 120 70 5.5 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 130 60 4 vertex 140 60 4.9 vertex 140 70 7.3 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 130 60 4 vertex 140 70 7.3 vertex 130 70 6.1 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 140 60 4.9 vertex 150 60 4.9 vertex 150 70 7.2 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 140 60 4.9 vertex 150 70 7.2 vertex 140 70 7.3 endloop endfacet
facet normal -0.2 -0.2 1 outer loop vertex 150 60 4.9 vertex 160 60 6.7 vertex 160 70 9.1 endloop endfacet
facet normal -0.2 -0.2 1 outer loop vertex 150 60 4.9 vertex 160 70 9.1 vertex 150 70 7.2 endloop endfacet
facet normal -0.3 0.1 0.9 outer loop vertex 160 60 6.7 vertex 170 60 10.1 vertex 170 70 9 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 160 60 6.7 vertex 170 70 9 vertex 160 70 9.1 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 170 60 10.1 vertex 180 60 10.6 vertex 180 70 8.8 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 170 60 10.1 vertex 180 70 8.8 vertex 170 70 9 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 180 60 10.6 vertex 190 60 9.7 vertex 190 70 8.8 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 180 60 10.6 vertex 190 70 8.8 vertex 180 70 8.8 endloop endfacet
facet normal 0.3 -0.1 0.9 outer loop vertex 190 60 9.7 vertex 200 60 6.4 vertex 200 70 7.1 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 190 60 9.7 vertex 200 70 7.1 vertex 190 70 8.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 50 0 vertex 10 50 0 vertex 10 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 50 0 vertex 10 60 0 vertex 0 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 50 0 vertex 20 50 0 vertex 20 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 50 0 vertex 20 60 0 vertex 10 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 50 0 vertex 30 50 0 vertex 30 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 50 0 vertex 30 60 0 vertex 20 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 50 0 vertex 40 50 0 vertex 40 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 50 0 vertex 40 60 0 vertex 30 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 50 0 vertex 50 50 0 vertex 50 60 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 50 0 vertex 50 60 0 vertex 40 60 0 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 50 0 vertex 60 50 3.2 vertex 60 60 3.1 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 50 0 vertex 60 60 3.1 vertex 50 60 0 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 60 50 3.2 vertex 70 50 4.1 vertex 70 60 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 60 50 3.2 vertex 70 60 3.3 vertex 60 60 3.1 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 70 50 4.1 vertex 80 50 4.3 vertex 80 60 3.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 70 50 4.1 vertex 80 60 3.6 vertex 70 60 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 80 50 4.3 vertex 90 50 4.1 vertex 90 60 4.1 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 80 50 4.3 vertex 90 60 4.1 vertex 80 60 3.6 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 90 50 4.1 vertex 100 50 4.6 vertex 100 60 3.5 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 90 50 4.1 vertex 100 60 3.5 vertex 90 60 4.1 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 100 50 4.6 vertex 110 50 4 vertex 110 60 4.5 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 100 50 4.6 vertex 110 60 4.5 vertex 100 60 3.5 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 110 50 4 vertex 120 50 3.8 vertex 120 60 4.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 110 50 4 vertex 120 60 4.5 vertex 110 60 4.5 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 120 50 3.8 vertex 130 50 4.4 vertex 130 60 4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 120 50 3.8 vertex 130 60 4 vertex 120 60 4.5 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 130 50 4.4 vertex 140 50 5.8 vertex 140 60 4.9 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 130 50 4.4 vertex 140 60 4.9 vertex 130 60 4 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 140 50 5.8 vertex 150 50 5.1 vertex 150 60 4.9 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 140 50 5.8 vertex 150 60 4.9 vertex 140 60 4.9 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 150 50 5.1 vertex 160 50 5.5 vertex 160 60 6.7 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 150 50 5.1 vertex 160 60 6.7 vertex 150 60 4.9 endloop endfacet
facet normal -0.3 -0.1 0.9 outer loop vertex 160 50 5.5 vertex 170 50 9.2 vertex 170 60 10.1 endloop endfacet
facet normal -0.3 -0.1 0.9 outer loop vertex 160 50 5.5 vertex 170 60 10.1 vertex 160 60 6.7 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 170 50 9.2 vertex 180 50 8.8 vertex 180 60 10.6 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 170 50 9.2 vertex 180 60 10.6 vertex 170 60 10.1 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 180 50 8.8 vertex 190 50 6.3 vertex 190 60 9.7 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 180 50 8.8 vertex 190 60 9.7 vertex 180 60 10.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 190 50 6.3 vertex 200 50 6.6 vertex 200 60 6.4 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 190 50 6.3 vertex 200 60 6.4 vertex 190 60 9.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 40 0 vertex 10 40 0 vertex 10 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 40 0 vertex 10 50 0 vertex 0 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 40 0 vertex 20 40 0 vertex 20 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 40 0 vertex 20 50 0 vertex 10 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 40 0 vertex 30 40 0 vertex 30 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 40 0 vertex 30 50 0 vertex 20 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 40 0 vertex 40 40 0 vertex 40 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 40 0 vertex 40 50 0 vertex 30 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 40 0 vertex 50 40 0 vertex 50 50 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 40 0 vertex 50 50 0 vertex 40 50 0 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 50 40 0 vertex 60 40 3.9 vertex 60 50 3.2 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 50 40 0 vertex 60 50 3.2 vertex 50 50 0 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 60 40 3.9 vertex 70 40 5.9 vertex 70 50 4.1 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 60 40 3.9 vertex 70 50 4.1 vertex 60 50 3.2 endloop endfacet
facet normal -0.2 0.4 0.9 outer loop vertex 70 40 5.9 vertex 80 40 8.2 vertex 80 50 4.3 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 70 40 5.9 vertex 80 50 4.3 vertex 70 50 4.1 endloop endfacet
facet normal 0.2 0.2 1 outer loop vertex 80 40 8.2 vertex 90 40 5.9 vertex 90 50 4.1 endloop endfacet
facet normal 0 0.4 0.9 outer loop vertex 80 40 8.2 vertex 90 50 4.1 vertex 80 50 4.3 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 90 40 5.9 vertex 100 40 6.3 vertex 100 50 4.6 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 90 40 5.9 vertex 100 50 4.6 vertex 90 50 4.1 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 100 40 6.3 vertex 110 40 6 vertex 110 50 4 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 100 40 6.3 vertex 110 50 4 vertex 100 50 4.6 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 110 40 6 vertex 120 40 6.2 vertex 120 50 3.8 endloop endfacet
facet normal 0 0.2 1 outer loop vertex 110 40 6 vertex 120 50 3.8 vertex 110 50 4 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 120 40 6.2 vertex 130 40 4.9 vertex 130 50 4.4 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 120 40 6.2 vertex 130 50 4.4 vertex 120 50 3.8 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 130 40 4.9 vertex 140 40 7 vertex 140 50 5.8 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 130 40 4.9 vertex 140 50 5.8 vertex 130 50 4.4 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 140 40 7 vertex 150 40 6.1 vertex 150 50 5.1 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 140 40 7 vertex 150 50 5.1 vertex 140 50 5.8 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 150 40 6.1 vertex 160 40 7.3 vertex 160 50 5.5 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 150 40 6.1 vertex 160 50 5.5 vertex 150 50 5.1 endloop endfacet
facet normal -0.2 0 1 outer loop vertex 160 40 7.3 vertex 170 40 9.1 vertex 170 50 9.2 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 160 40 7.3 vertex 170 50 9.2 vertex 160 50 5.5 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 170 40 9.1 vertex 180 40 9.6 vertex 180 50 8.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 170 40 9.1 vertex 180 50 8.8 vertex 170 50 9.2 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 180 40 9.6 vertex 190 40 7.6 vertex 190 50 6.3 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 180 40 9.6 vertex 190 50 6.3 vertex 180 50 8.8 endloop endfacet
facet normal 0.3 -0.2 0.9 outer loop vertex 190 40 7.6 vertex 200 40 4.7 vertex 200 50 6.6 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 190 40 7.6 vertex 200 50 6.6 vertex 190 50 6.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 30 0 vertex 10 30 0 vertex 10 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 30 0 vertex 10 40 0 vertex 0 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 30 0 vertex 20 30 0 vertex 20 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 30 0 vertex 20 40 0 vertex 10 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 30 0 vertex 30 30 0 vertex 30 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 30 0 vertex 30 40 0 vertex 20 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 30 0 vertex 40 30 0 vertex 40 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 30 0 vertex 40 40 0 vertex 30 40 0 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 40 30 0 vertex 50 30 3.8 vertex 50 40 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 40 30 0 vertex 50 40 0 vertex 40 40 0 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 50 30 3.8 vertex 60 30 7 vertex 60 40 3.9 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 50 30 3.8 vertex 60 40 3.9 vertex 50 40 0 endloop endfacet
facet normal -0.3 0.4 0.9 outer loop vertex 60 30 7 vertex 70 30 10.1 vertex 70 40 5.9 endloop endfacet
facet normal -0.2 0.3 0.9 outer loop vertex 60 30 7 vertex 70 40 5.9 vertex 60 40 3.9 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 70 30 10.1 vertex 80 30 8.7 vertex 80 40 8.2 endloop endfacet
facet normal -0.2 0.4 0.9 outer loop vertex 70 30 10.1 vertex 80 40 8.2 vertex 70 40 5.9 endloop endfacet
facet normal -0.2 0.4 0.9 outer loop vertex 80 30 8.7 vertex 90 30 10.7 vertex 90 40 5.9 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 80 30 8.7 vertex 90 40 5.9 vertex 80 40 8.2 endloop endfacet
facet normal 0.1 0.3 0.9 outer loop vertex 90 30 10.7 vertex 100 30 9.4 vertex 100 40 6.3 endloop endfacet
facet normal 0 0.4 0.9 outer loop vertex 90 30 10.7 vertex 100 40 6.3 vertex 90 40 5.9 endloop endfacet
facet normal -0.1 0.4 0.9 outer loop vertex 100 30 9.4 vertex 110 30 10.4 vertex 110 40 6 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 100 30 9.4 vertex 110 40 6 vertex 100 40 6.3 endloop endfacet
facet normal 0.2 0.2 1 outer loop vertex 110 30 10.4 vertex 120 30 7.8 vertex 120 40 6.2 endloop endfacet
facet normal 0 0.4 0.9 outer loop vertex 110 30 10.4 vertex 120 40 6.2 vertex 110 40 6 endloop endfacet
facet normal 0 0.3 1 outer loop vertex 120 30 7.8 vertex 130 30 7.7 vertex 130 40 4.9 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 120 30 7.8 vertex 130 40 4.9 vertex 120 40 6.2 endloop endfacet
facet normal 0 0.1 1 outer loop vertex 130 30 7.7 vertex 140 30 8.1 vertex 140 40 7 endloop endfacet
facet normal -0.2 0.3 0.9 outer loop vertex 130 30 7.7 vertex 140 40 7 vertex 130 40 4.9 endloop endfacet
facet normal -0.1 0.3 1 outer loop vertex 140 30 8.1 vertex 150 30 9 vertex 150 40 6.1 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 140 30 8.1 vertex 150 40 6.1 vertex 140 40 7 endloop endfacet
facet normal -0.2 0.3 0.9 outer loop vertex 150 30 9 vertex 160 30 10.9 vertex 160 40 7.3 endloop endfacet
facet normal -0.1 0.3 1 outer loop vertex 150 30 9 vertex 160 40 7.3 vertex 150 40 6.1 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 160 30 10.9 vertex 170 30 9.6 vertex 170 40 9.1 endloop endfacet
facet normal -0.2 0.3 0.9 outer loop vertex 160 30 10.9 vertex 170 40 9.1 vertex 160 40 7.3 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 170 30 9.6 vertex 180 30 10.2 vertex 180 40 9.6 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 170 30 9.6 vertex 180 40 9.6 vertex 170 40 9.1 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 180 30 10.2 vertex 190 30 7.4 vertex 190 40 7.6 endloop endfacet
facet normal 0.2 0.1 1 outer loop vertex 180 30 10.2 vertex 190 40 7.6 vertex 180 40 9.6 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 190 30 7.4 vertex 200 30 6.1 vertex 200 40 4.7 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 190 30 7.4 vertex 200 40 4.7 vertex 190 40 7.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 20 0 vertex 10 20 0 vertex 10 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 20 0 vertex 10 30 0 vertex 0 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 20 0 vertex 20 20 0 vertex 20 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 20 0 vertex 20 30 0 vertex 10 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 20 0 vertex 30 20 0 vertex 30 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 20 0 vertex 30 30 0 vertex 20 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 20 0 vertex 40 20 0 vertex 40 30 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 20 0 vertex 40 30 0 vertex 30 30 0 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 40 20 0 vertex 50 20 4.4 vertex 50 30 3.8 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 40 20 0 vertex 50 30 3.8 vertex 40 30 0 endloop endfacet
facet normal -0.5 0.3 0.8 outer loop vertex 50 20 4.4 vertex 60 20 10.9 vertex 60 30 7 endloop endfacet
facet normal -0.3 0.1 1 outer loop vertex 50 20 4.4 vertex 60 30 7 vertex 50 30 3.8 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 60 20 10.9 vertex 70 20 10.4 vertex 70 30 10.1 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 60 20 10.9 vertex 70 30 10.1 vertex 60 30 7 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 70 20 10.4 vertex 80 20 9.8 vertex 80 30 8.7 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 70 20 10.4 vertex 80 30 8.7 vertex 70 30 10.1 endloop endfacet
facet normal -0.1 0 1 outer loop vertex 80 20 9.8 vertex 90 20 10.6 vertex 90 30 10.7 endloop endfacet
facet normal -0.2 0.1 1 outer loop vertex 80 20 9.8 vertex 90 30 10.7 vertex 80 30 8.7 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 90 20 10.6 vertex 100 20 11.2 vertex 100 30 9.4 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 90 20 10.6 vertex 100 30 9.4 vertex 90 30 10.7 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 100 20 11.2 vertex 110 20 10.6 vertex 110 30 10.4 endloop endfacet
facet normal -0.1 0.2 1 outer loop vertex 100 20 11.2 vertex 110 30 10.4 vertex 100 30 9.4 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 110 20 10.6 vertex 120 20 7.4 vertex 120 30 7.8 endloop endfacet
facet normal 0.3 0 1 outer loop vertex 110 20 10.6 vertex 120 30 7.8 vertex 110 30 10.4 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 120 20 7.4 vertex 130 20 7.1 vertex 130 30 7.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 120 20 7.4 vertex 130 30 7.7 vertex 120 30 7.8 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 130 20 7.1 vertex 140 20 7.3 vertex 140 30 8.1 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 130 20 7.1 vertex 140 30 8.1 vertex 130 30 7.7 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 140 20 7.3 vertex 150 20 10.7 vertex 150 30 9 endloop endfacet
facet normal -0.1 -0.1 1 outer loop vertex 140 20 7.3 vertex 150 30 9 vertex 140 30 8.1 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 150 20 10.7 vertex 160 20 9.5 vertex 160 30 10.9 endloop endfacet
facet normal -0.2 0.2 1 outer loop vertex 150 20 10.7 vertex 160 30 10.9 vertex 150 30 9 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 160 20 9.5 vertex 170 20 8 vertex 170 30 9.6 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 160 20 9.5 vertex 170 30 9.6 vertex 160 30 10.9 endloop endfacet
facet normal -0.3 0.1 0.9 outer loop vertex 170 20 8 vertex 180 20 11.5 vertex 180 30 10.2 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 170 20 8 vertex 180 30 10.2 vertex 170 30 9.6 endloop endfacet
facet normal 0.3 0.1 0.9 outer loop vertex 180 20 11.5 vertex 190 20 8.1 vertex 190 30 7.4 endloop endfacet
facet normal 0.3 0.1 1 outer loop vertex 180 20 11.5 vertex 190 30 7.4 vertex 180 30 10.2 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 190 20 8.1 vertex 200 20 5.6 vertex 200 30 6.1 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 190 20 8.1 vertex 200 30 6.1 vertex 190 30 7.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 10 0 vertex 10 10 0 vertex 10 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 10 0 vertex 10 20 0 vertex 0 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 10 0 vertex 20 10 0 vertex 20 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 10 0 vertex 20 20 0 vertex 10 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 10 0 vertex 30 10 0 vertex 30 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 10 0 vertex 30 20 0 vertex 20 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 10 0 vertex 40 10 0 vertex 40 20 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 10 0 vertex 40 20 0 vertex 30 20 0 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 40 10 0 vertex 50 10 3.9 vertex 50 20 4.4 endloop endfacet
facet normal -0.4 0 0.9 outer loop vertex 40 10 0 vertex 50 20 4.4 vertex 40 20 0 endloop endfacet
facet normal -0.6 0.1 0.8 outer loop vertex 50 10 3.9 vertex 60 10 11.9 vertex 60 20 10.9 endloop endfacet
facet normal -0.5 0 0.8 outer loop vertex 50 10 3.9 vertex 60 20 10.9 vertex 50 20 4.4 endloop endfacet
facet normal 0.3 -0.1 1 outer loop vertex 60 10 11.9 vertex 70 10 9.1 vertex 70 20 10.4 endloop endfacet
facet normal 0.1 0.1 1 outer loop vertex 60 10 11.9 vertex 70 20 10.4 vertex 60 20 10.9 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 70 10 9.1 vertex 80 10 7.6 vertex 80 20 9.8 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 70 10 9.1 vertex 80 20 9.8 vertex 70 20 10.4 endloop endfacet
facet normal 0.1 -0.3 0.9 outer loop vertex 80 10 7.6 vertex 90 10 7 vertex 90 20 10.6 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 80 10 7.6 vertex 90 20 10.6 vertex 80 20 9.8 endloop endfacet
facet normal 0 -0.4 0.9 outer loop vertex 90 10 7 vertex 100 10 6.5 vertex 100 20 11.2 endloop endfacet
facet normal -0.1 -0.3 0.9 outer loop vertex 90 10 7 vertex 100 20 11.2 vertex 90 20 10.6 endloop endfacet
facet normal 0.1 -0.4 0.9 outer loop vertex 100 10 6.5 vertex 110 10 5.8 vertex 110 20 10.6 endloop endfacet
facet normal 0.1 -0.4 0.9 outer loop vertex 100 10 6.5 vertex 110 20 10.6 vertex 100 20 11.2 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 110 10 5.8 vertex 120 10 5.5 vertex 120 20 7.4 endloop endfacet
facet normal 0.3 -0.4 0.9 outer loop vertex 110 10 5.8 vertex 120 20 7.4 vertex 110 20 10.6 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 120 10 5.5 vertex 130 10 4.7 vertex 130 20 7.1 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 120 10 5.5 vertex 130 20 7.1 vertex 120 20 7.4 endloop endfacet
facet normal -0.3 0 1 outer loop vertex 130 10 4.7 vertex 140 10 7.4 vertex 140 20 7.3 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 130 10 4.7 vertex 140 20 7.3 vertex 130 20 7.1 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 140 10 7.4 vertex 150 10 8.9 vertex 150 20 10.7 endloop endfacet
facet normal -0.3 0 0.9 outer loop vertex 140 10 7.4 vertex 150 20 10.7 vertex 140 20 7.3 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 150 10 8.9 vertex 160 10 11.6 vertex 160 20 9.5 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 150 10 8.9 vertex 160 20 9.5 vertex 150 20 10.7 endloop endfacet
facet normal 0.1 0.3 1 outer loop vertex 160 10 11.6 vertex 170 10 10.7 vertex 170 20 8 endloop endfacet
facet normal 0.1 0.2 1 outer loop vertex 160 10 11.6 vertex 170 20 8 vertex 160 20 9.5 endloop endfacet
facet normal 0.2 -0.3 0.9 outer loop vertex 170 10 10.7 vertex 180 10 8.3 vertex 180 20 11.5 endloop endfacet
facet normal -0.3 0.2 0.9 outer loop vertex 170 10 10.7 vertex 180 20 11.5 vertex 170 20 8 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 180 10 8.3 vertex 190 10 6.8 vertex 190 20 8.1 endloop endfacet
facet normal 0.3 -0.3 0.9 outer loop vertex 180 10 8.3 vertex 190 20 8.1 vertex 180 20 11.5 endloop endfacet
facet normal 0.2 0 1 outer loop vertex 190 10 6.8 vertex 200 10 5.1 vertex 200 20 5.6 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 190 10 6.8 vertex 200 20 5.6 vertex 190 20 8.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 0 0 vertex 10 0 0 vertex 10 10 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 0 0 0 vertex 10 10 0 vertex 0 10 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 0 0 vertex 20 0 0 vertex 20 10 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 10 0 0 vertex 20 10 0 vertex 10 10 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 0 0 vertex 30 0 0 vertex 30 10 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 20 0 0 vertex 30 10 0 vertex 20 10 0 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 30 0 0 vertex 40 0 3.6 vertex 40 10 0 endloop endfacet
facet normal 0 0 1 outer loop vertex 30 0 0 vertex 40 10 0 vertex 30 10 0 endloop endfacet
facet normal -0.1 0.1 1 outer loop vertex 40 0 3.6 vertex 50 0 4.6 vertex 50 10 3.9 endloop endfacet
facet normal -0.3 0.3 0.9 outer loop vertex 40 0 3.6 vertex 50 10 3.9 vertex 40 10 0 endloop endfacet
facet normal -0.4 -0.2 0.9 outer loop vertex 50 0 4.6 vertex 60 0 9.7 vertex 60 10 11.9 endloop endfacet
facet normal -0.6 0.1 0.8 outer loop vertex 50 0 4.6 vertex 60 10 11.9 vertex 50 10 3.9 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 60 0 9.7 vertex 70 0 8 vertex 70 10 9.1 endloop endfacet
facet normal 0.3 -0.2 0.9 outer loop vertex 60 0 9.7 vertex 70 10 9.1 vertex 60 10 11.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 70 0 8 vertex 80 0 8 vertex 80 10 7.6 endloop endfacet
facet normal 0.2 -0.1 1 outer loop vertex 70 0 8 vertex 80 10 7.6 vertex 70 10 9.1 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 80 0 8 vertex 90 0 6.8 vertex 90 10 7 endloop endfacet
facet normal 0.1 0 1 outer loop vertex 80 0 8 vertex 90 10 7 vertex 80 10 7.6 endloop endfacet
facet normal 0.2 -0.2 1 outer loop vertex 90 0 6.8 vertex 100 0 4.8 vertex 100 10 6.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 90 0 6.8 vertex 100 10 6.5 vertex 90 10 7 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 100 0 4.8 vertex 110 0 3.6 vertex 110 10 5.8 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 100 0 4.8 vertex 110 10 5.8 vertex 100 10 6.5 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 110 0 3.6 vertex 120 0 3.4 vertex 120 10 5.5 endloop endfacet
facet normal 0 -0.2 1 outer loop vertex 110 0 3.6 vertex 120 10 5.5 vertex 110 10 5.8 endloop endfacet
facet normal 0 -0.1 1 outer loop vertex 120 0 3.4 vertex 130 0 3.7 vertex 130 10 4.7 endloop endfacet
facet normal 0.1 -0.2 1 outer loop vertex 120 0 3.4 vertex 130 10 4.7 vertex 120 10 5.5 endloop endfacet
facet normal -0.2 -0.2 1 outer loop vertex 130 0 3.7 vertex 140 0 5.7 vertex 140 10 7.4 endloop endfacet
facet normal -0.3 -0.1 1 outer loop vertex 130 0 3.7 vertex 140 10 7.4 vertex 130 10 4.7 endloop endfacet
facet normal -0.4 0.1 0.9 outer loop vertex 140 0 5.7 vertex 150 0 9.9 vertex 150 10 8.9 endloop endfacet
facet normal -0.1 -0.2 1 outer loop vertex 140 0 5.7 vertex 150 10 8.9 vertex 140 10 7.4 endloop endfacet
facet normal -0.5 0.4 0.8 outer loop vertex 150 0 9.9 vertex 160 0 16.2 vertex 160 10 11.6 endloop endfacet
facet normal -0.3 0.1 1 outer loop vertex 150 0 9.9 vertex 160 10 11.6 vertex 150 10 8.9 endloop endfacet
facet normal 0.2 0.3 0.9 outer loop vertex 160 0 16.2 vertex 170 0 14.3 vertex 170 10 10.7 endloop endfacet
facet normal 0.1 0.4 0.9 outer loop vertex 160 0 16.2 vertex 170 10 10.7 vertex 160 10 11.6 endloop endfacet
facet normal 0.6 -0.1 0.8 outer loop vertex 170 0 14.3 vertex 180 0 7.6 vertex 180 10 8.3 endloop endfacet
facet normal 0.2 0.3 0.9 outer loop vertex 170 0 14.3 vertex 180 10 8.3 vertex 170 10 10.7 endloop endfacet
facet normal 0.2 -0.2 1 outer loop vertex 180 0 7.6 vertex 190 0 5.1 vertex 190 10 6.8 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 180 0 7.6 vertex 190 10 6.8 vertex 180 10 8.3 endloop endfacet
facet normal 0.1 -0.1 1 outer loop vertex 190 0 5.1 vertex 200 0 4.2 vertex 200 10 5.1 endloop endfacet
facet normal 0.2 -0.2 1 outer loop vertex 190 0 5.1 vertex 200 10 5.1 vertex 190 10 6.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 30 0 -5 vertex 40 0 -5 vertex 40 0 3.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 30 0 -5 vertex 40 0 3.6 vertex 30 0 0 endloop endfacet
facet normal 0 -1 0 outer loop vertex 40 0 -5 vertex 50 0 -5 vertex 50 0 4.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 40 0 -5 vertex 50 0 4.6 vertex 40 0 3.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 50 0 -5 vertex 60 0 -5 vertex 60 0 9.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 50 0 -5 vertex 60 0 9.7 vertex 50 0 4.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 60 0 -5 vertex 70 0 -5 vertex 70 0 8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 60 0 -5 vertex 70 0 8 vertex 60 0 9.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 70 0 -5 vertex 80 0 -5 vertex 80 0 8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 70 0 -5 vertex 80 0 8 vertex 70 0 8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 80 0 -5 vertex 90 0 -5 vertex 90 0 6.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 80 0 -5 vertex 90 0 6.8 vertex 80 0 8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 90 0 -5 vertex 100 0 -5 vertex 100 0 4.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 90 0 -5 vertex 100 0 4.8 vertex 90 0 6.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 100 0 -5 vertex 110 0 -5 vertex 110 0 3.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 100 0 -5 vertex 110 0 3.6 vertex 100 0 4.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 110 0 -5 vertex 120 0 -5 vertex 120 0 3.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 110 0 -5 vertex 120 0 3.4 vertex 110 0 3.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 120 0 -5 vertex 130 0 -5 vertex 130 0 3.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 120 0 -5 vertex 130 0 3.7 vertex 120 0 3.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 130 0 -5 vertex 140 0 -5 vertex 140 0 5.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 130 0 -5 vertex 140 0 5.7 vertex 130 0 3.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 140 0 -5 vertex 150 0 -5 vertex 150 0 9.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 140 0 -5 vertex 150 0 9.9 vertex 140 0 5.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 150 0 -5 vertex 160 0 -5 vertex 160 0 16.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 150 0 -5 vertex 160 0 16.2 vertex 150 0 9.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 160 0 -5 vertex 170 0 -5 vertex 170 0 14.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 160 0 -5 vertex 170 0 14.3 vertex 160 0 16.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 170 0 -5 vertex 180 0 -5 vertex 180 0 7.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 170 0 -5 vertex 180 0 7.6 vertex 170 0 14.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 180 0 -5 vertex 190 0 -5 vertex 190 0 5.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 180 0 -5 vertex 190 0 5.1 vertex 180 0 7.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 190 0 -5 vertex 200 0 -5 vertex 200 0 4.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 190 0 -5 vertex 200 0 4.2 vertex 190 0 5.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 0 -5 vertex 200 10 -5 vertex 200 10 5.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 0 -5 vertex 200 10 5.1 vertex 200 0 4.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 10 -5 vertex 200 20 -5 vertex 200 20 5.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 10 -5 vertex 200 20 5.6 vertex 200 10 5.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 20 -5 vertex 200 30 -5 vertex 200 30 6.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 20 -5 vertex 200 30 6.1 vertex 200 20 5.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 30 -5 vertex 200 40 -5 vertex 200 40 4.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 30 -5 vertex 200 40 4.7 vertex 200 30 6.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 40 -5 vertex 200 50 -5 vertex 200 50 6.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 40 -5 vertex 200 50 6.6 vertex 200 40 4.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 50 -5 vertex 200 60 -5 vertex 200 60 6.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 50 -5 vertex 200 60 6.4 vertex 200 50 6.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 60 -5 vertex 200 70 -5 vertex 200 70 7.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 60 -5 vertex 200 70 7.1 vertex 200 60 6.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 70 -5 vertex 200 80 -5 vertex 200 80 11.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 70 -5 vertex 200 80 11.9 vertex 200 70 7.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 80 -5 vertex 200 90 -5 vertex 200 90 8.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 80 -5 vertex 200 90 8.4 vertex 200 80 11.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 90 -5 vertex 200 100 -5 vertex 200 100 6.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 90 -5 vertex 200 100 6.5 vertex 200 90 8.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 100 -5 vertex 200 110 -5 vertex 200 110 5.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 100 -5 vertex 200 110 5.8 vertex 200 100 6.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 110 -5 vertex 200 120 -5 vertex 200 120 5.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 110 -5 vertex 200 120 5.7 vertex 200 110 5.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 120 -5 vertex 200 130 -5 vertex 200 130 5.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 120 -5 vertex 200 130 5.3 vertex 200 120 5.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 130 -5 vertex 200 140 -5 vertex 200 140 4.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 130 -5 vertex 200 140 4.6 vertex 200 130 5.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 140 -5 vertex 200 150 -5 vertex 200 150 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 140 -5 vertex 200 150 4.4 vertex 200 140 4.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 150 -5 vertex 200 160 -5 vertex 200 160 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 150 -5 vertex 200 160 4.4 vertex 200 150 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 160 -5 vertex 200 170 -5 vertex 200 170 4.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 160 -5 vertex 200 170 4.2 vertex 200 160 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 170 -5 vertex 200 180 -5 vertex 200 180 4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 170 -5 vertex 200 180 4 vertex 200 170 4.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 180 -5 vertex 200 190 -5 vertex 200 190 4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 180 -5 vertex 200 190 4 vertex 200 180 4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 190 -5 vertex 200 200 -5 vertex 200 200 4.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 190 -5 vertex 200 200 4.1 vertex 200 190 4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 200 -5 vertex 200 210 -5 vertex 200 210 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 200 -5 vertex 200 210 4.4 vertex 200 200 4.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 210 -5 vertex 200 220 -5 vertex 200 220 3.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 210 -5 vertex 200 220 3.6 vertex 200 210 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 220 -5 vertex 200 230 -5 vertex 200 230 3.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 220 -5 vertex 200 230 3.6 vertex 200 220 3.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 230 -5 vertex 200 240 -5 vertex 200 240 3.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 230 -5 vertex 200 240 3.5 vertex 200 230 3.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 240 -5 vertex 200 250 -5 vertex 200 250 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 240 -5 vertex 200 250 4.4 vertex 200 240 3.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 250 -5 vertex 200 260 -5 vertex 200 260 3.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 250 -5 vertex 200 260 3.5 vertex 200 250 4.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 260 -5 vertex 200 270 -5 vertex 200 270 4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 260 -5 vertex 200 270 4 vertex 200 260 3.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 270 -5 vertex 200 280 -5 vertex 200 280 3.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 270 -5 vertex 200 280 3.4 vertex 200 270 4 endloop endfacet
facet normal 0 1 0 outer loop vertex 200 280 -5 vertex 190 280 -5 vertex 190 280 3.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 200 280 -5 vertex 190 280 3.3 vertex 200 280 3.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 190 280 -5 vertex 180 280 -5 vertex 180 280 3.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 190 280 -5 vertex 180 280 3.5 vertex 190 280 3.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 180 280 -5 vertex 170 280 -5 vertex 170 280 4.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 180 280 -5 vertex 170 280 4.4 vertex 180 280 3.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 170 280 -5 vertex 160 280 -5 vertex 160 280 5.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 170 280 -5 vertex 160 280 5.5 vertex 170 280 4.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 160 280 -5 vertex 150 280 -5 vertex 150 280 8.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 160 280 -5 vertex 150 280 8.8 vertex 160 280 5.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 150 280 -5 vertex 140 280 -5 vertex 140 280 7.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 150 280 -5 vertex 140 280 7.7 vertex 150 280 8.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 140 280 -5 vertex 130 280 -5 vertex 130 280 10.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 140 280 -5 vertex 130 280 10.6 vertex 140 280 7.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 130 280 -5 vertex 120 280 -5 vertex 120 280 7.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 130 280 -5 vertex 120 280 7.5 vertex 130 280 10.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 120 280 -5 vertex 110 280 -5 vertex 110 280 9.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 120 280 -5 vertex 110 280 9.9 vertex 120 280 7.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 110 280 -5 vertex 100 280 -5 vertex 100 280 5.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 110 280 -5 vertex 100 280 5.7 vertex 110 280 9.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 100 280 -5 vertex 90 280 -5 vertex 90 280 4.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 100 280 -5 vertex 90 280 4.4 vertex 100 280 5.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 90 280 -5 vertex 80 280 -5 vertex 80 280 4.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 90 280 -5 vertex 80 280 4.1 vertex 90 280 4.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 80 280 -5 vertex 70 280 -5 vertex 70 280 7.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 80 280 -5 vertex 70 280 7.8 vertex 80 280 4.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 70 280 -5 vertex 60 280 -5 vertex 60 280 5.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 70 280 -5 vertex 60 280 5.5 vertex 70 280 7.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 60 280 -5 vertex 50 280 -5 vertex 50 280 3.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 60 280 -5 vertex 50 280 3.2 vertex 60 280 5.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 50 280 -5 vertex 40 280 -5 vertex 40 280 3.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 50 280 -5 vertex 40 280 3.1 vertex 50 280 3.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 40 280 -5 vertex 30 280 -5 vertex 30 280 3.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 40 280 -5 vertex 30 280 3.3 vertex 40 280 3.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 30 280 -5 vertex 20 280 -5 vertex 20 280 0 endloop endfacet
facet normal 0 1 0 outer loop vertex 30 280 -5 vertex 20 280 0 vertex 30 280 3.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 0 230 -5 vertex 0 220 -5 vertex 0 220 3 endloop endfacet
facet normal -1 0 0 outer loop vertex 0 230 -5 vertex 0 220 3 vertex 0 230 0 endloop endfacet
facet normal -1 0 0 outer loop vertex 0 220 -5 vertex 0 210 -5 vertex 0 210 0 endloop endfacet
facet normal -1 0 0 outer loop vertex 0 220 -5 vertex 0 210 0 vertex 0 220 3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 0 0 -5 vertex 200 0 -5 vertex 200 0 0 endloop endfacet
facet normal 0 -1 0 outer loop vertex 0 0 -5 vertex 200 0 0 vertex 0 0 0 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 0 -5 vertex 200 280 -5 vertex 200 280 0 endloop endfacet
facet normal 1 0 0 outer loop vertex 200 0 -5 vertex 200 280 0 vertex 200 0 0 endloop endfacet
facet normal 0 1 0 outer loop vertex 200 280 -5 vertex 0 280 -5 vertex 0 280 0 endloop endfacet
facet normal 0 1 0 outer loop vertex 200 280 -5 vertex 0 280 0 vertex 200 280 0 endloop endfacet
facet normal -1 0 0 outer loop vertex 0 280 -5 vertex 0 0 -5 vertex 0 0 0 endloop endfacet
facet normal -1 0 0 outer loop vertex 0 280 -5 vertex 0 0 0 vertex 0 280 0 endloop endfacet
facet normal 0 0 -1 outer loop vertex 0 0 -5 vertex 0 280 -5 vertex 200 280 -5 endloop endfacet
facet normal 0 0 -1 outer loop vertex 0 0 -5 vertex 200 280 -5 vertex 200 0 -5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 4 104 -4 vertex 16 104 -4 vertex 16 104 3.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 4 104 -4 vertex 16 104 3.1 vertex 4 104 3.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 16 104 -4 vertex 16 116 -4 vertex 16 116 3.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 16 104 -4 vertex 16 116 3.1 vertex 16 104 3.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 16 116 -4 vertex 4 116 -4 vertex 4 116 3.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 16 116 -4 vertex 4 116 3.1 vertex 16 116 3.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 4 116 -4 vertex 4 104 -4 vertex 4 104 3.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 4 116 -4 vertex 4 104 3.1 vertex 4 116 3.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 4 104 3.1 vertex 16 104 3.1 vertex 16 116 3.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 4 104 3.1 vertex 16 116 3.1 vertex 4 116 3.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 4 84 -4 vertex 16 84 -4 vertex 16 84 3.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 4 84 -4 vertex 16 84 3.1 vertex 4 84 3.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 16 84 -4 vertex 16 96 -4 vertex 16 96 3.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 16 84 -4 vertex 16 96 3.1 vertex 16 84 3.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 16 96 -4 vertex 4 96 -4 vertex 4 96 3.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 16 96 -4 vertex 4 96 3.1 vertex 16 96 3.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 4 96 -4 vertex 4 84 -4 vertex 4 84 3.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 4 96 -4 vertex 4 84 3.1 vertex 4 96 3.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 4 84 3.1 vertex 16 84 3.1 vertex 16 96 3.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 4 84 3.1 vertex 16 96 3.1 vertex 4 96 3.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 24 104 1.3 vertex 36 104 1.3 vertex 36 104 15.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 24 104 1.3 vertex 36 104 15.5 vertex 24 104 15.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 36 104 1.3 vertex 36 116 1.3 vertex 36 116 15.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 36 104 1.3 vertex 36 116 15.5 vertex 36 104 15.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 36 116 1.3 vertex 24 116 1.3 vertex 24 116 15.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 36 116 1.3 vertex 24 116 15.5 vertex 36 116 15.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 24 116 1.3 vertex 24 104 1.3 vertex 24 104 15.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 24 116 1.3 vertex 24 104 15.5 vertex 24 116 15.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 24 104 15.5 vertex 36 104 15.5 vertex 36 116 15.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 24 104 15.5 vertex 36 116 15.5 vertex 24 116 15.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 24 84 -4 vertex 36 84 -4 vertex 36 84 4.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 24 84 -4 vertex 36 84 4.3 vertex 24 84 4.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 36 84 -4 vertex 36 96 -4 vertex 36 96 4.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 36 84 -4 vertex 36 96 4.3 vertex 36 84 4.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 36 96 -4 vertex 24 96 -4 vertex 24 96 4.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 36 96 -4 vertex 24 96 4.3 vertex 36 96 4.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 24 96 -4 vertex 24 84 -4 vertex 24 84 4.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 24 96 -4 vertex 24 84 4.3 vertex 24 96 4.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 24 84 4.3 vertex 36 84 4.3 vertex 36 96 4.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 24 84 4.3 vertex 36 96 4.3 vertex 24 96 4.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 224 4.9 vertex 56 224 4.9 vertex 56 224 13.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 224 4.9 vertex 56 224 13.7 vertex 44 224 13.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 224 4.9 vertex 56 236 4.9 vertex 56 236 13.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 224 4.9 vertex 56 236 13.7 vertex 56 224 13.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 236 4.9 vertex 44 236 4.9 vertex 44 236 13.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 236 4.9 vertex 44 236 13.7 vertex 56 236 13.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 236 4.9 vertex 44 224 4.9 vertex 44 224 13.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 236 4.9 vertex 44 224 13.7 vertex 44 236 13.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 224 13.7 vertex 56 224 13.7 vertex 56 236 13.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 224 13.7 vertex 56 236 13.7 vertex 44 236 13.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 204 -0.6 vertex 56 204 -0.6 vertex 56 204 19.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 204 -0.6 vertex 56 204 19.5 vertex 44 204 19.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 204 -0.6 vertex 56 216 -0.6 vertex 56 216 19.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 204 -0.6 vertex 56 216 19.5 vertex 56 204 19.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 216 -0.6 vertex 44 216 -0.6 vertex 44 216 19.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 216 -0.6 vertex 44 216 19.5 vertex 56 216 19.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 216 -0.6 vertex 44 204 -0.6 vertex 44 204 19.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 216 -0.6 vertex 44 204 19.5 vertex 44 216 19.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 204 19.5 vertex 56 204 19.5 vertex 56 216 19.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 204 19.5 vertex 56 216 19.5 vertex 44 216 19.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 184 -4 vertex 56 184 -4 vertex 56 184 9.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 184 -4 vertex 56 184 9.6 vertex 44 184 9.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 184 -4 vertex 56 196 -4 vertex 56 196 9.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 184 -4 vertex 56 196 9.6 vertex 56 184 9.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 196 -4 vertex 44 196 -4 vertex 44 196 9.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 196 -4 vertex 44 196 9.6 vertex 56 196 9.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 196 -4 vertex 44 184 -4 vertex 44 184 9.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 196 -4 vertex 44 184 9.6 vertex 44 196 9.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 184 9.6 vertex 56 184 9.6 vertex 56 196 9.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 184 9.6 vertex 56 196 9.6 vertex 44 196 9.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 104 -1 vertex 56 104 -1 vertex 56 104 17.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 104 -1 vertex 56 104 17.1 vertex 44 104 17.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 104 -1 vertex 56 116 -1 vertex 56 116 17.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 104 -1 vertex 56 116 17.1 vertex 56 104 17.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 116 -1 vertex 44 116 -1 vertex 44 116 17.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 116 -1 vertex 44 116 17.1 vertex 56 116 17.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 116 -1 vertex 44 104 -1 vertex 44 104 17.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 116 -1 vertex 44 104 17.1 vertex 44 116 17.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 104 17.1 vertex 56 104 17.1 vertex 56 116 17.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 104 17.1 vertex 56 116 17.1 vertex 44 116 17.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 84 -1 vertex 56 84 -1 vertex 56 84 12.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 84 -1 vertex 56 84 12.1 vertex 44 84 12.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 84 -1 vertex 56 96 -1 vertex 56 96 12.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 84 -1 vertex 56 96 12.1 vertex 56 84 12.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 96 -1 vertex 44 96 -1 vertex 44 96 12.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 96 -1 vertex 44 96 12.1 vertex 56 96 12.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 96 -1 vertex 44 84 -1 vertex 44 84 12.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 96 -1 vertex 44 84 12.1 vertex 44 96 12.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 84 12.1 vertex 56 84 12.1 vertex 56 96 12.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 84 12.1 vertex 56 96 12.1 vertex 44 96 12.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 64 -4 vertex 56 64 -4 vertex 56 64 7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 64 -4 vertex 56 64 7 vertex 44 64 7 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 64 -4 vertex 56 76 -4 vertex 56 76 7 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 64 -4 vertex 56 76 7 vertex 56 64 7 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 76 -4 vertex 44 76 -4 vertex 44 76 7 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 76 -4 vertex 44 76 7 vertex 56 76 7 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 76 -4 vertex 44 64 -4 vertex 44 64 7 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 76 -4 vertex 44 64 7 vertex 44 76 7 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 64 7 vertex 56 64 7 vertex 56 76 7 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 64 7 vertex 56 76 7 vertex 44 76 7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 44 -4 vertex 56 44 -4 vertex 56 44 3.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 44 -4 vertex 56 44 3.3 vertex 44 44 3.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 44 -4 vertex 56 56 -4 vertex 56 56 3.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 44 -4 vertex 56 56 3.3 vertex 56 44 3.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 56 -4 vertex 44 56 -4 vertex 44 56 3.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 56 -4 vertex 44 56 3.3 vertex 56 56 3.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 56 -4 vertex 44 44 -4 vertex 44 44 3.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 56 -4 vertex 44 44 3.3 vertex 44 56 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 44 3.3 vertex 56 44 3.3 vertex 56 56 3.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 44 3.3 vertex 56 56 3.3 vertex 44 56 3.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 24 -0.2 vertex 56 24 -0.2 vertex 56 24 8.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 44 24 -0.2 vertex 56 24 8.8 vertex 44 24 8.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 24 -0.2 vertex 56 36 -0.2 vertex 56 36 8.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 56 24 -0.2 vertex 56 36 8.8 vertex 56 24 8.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 36 -0.2 vertex 44 36 -0.2 vertex 44 36 8.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 56 36 -0.2 vertex 44 36 8.8 vertex 56 36 8.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 36 -0.2 vertex 44 24 -0.2 vertex 44 24 8.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 44 36 -0.2 vertex 44 24 8.8 vertex 44 36 8.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 24 8.8 vertex 56 24 8.8 vertex 56 36 8.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 44 24 8.8 vertex 56 36 8.8 vertex 44 36 8.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 224 8.4 vertex 76 224 8.4 vertex 76 224 16.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 224 8.4 vertex 76 224 16.2 vertex 64 224 16.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 224 8.4 vertex 76 236 8.4 vertex 76 236 16.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 224 8.4 vertex 76 236 16.2 vertex 76 224 16.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 236 8.4 vertex 64 236 8.4 vertex 64 236 16.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 236 8.4 vertex 64 236 16.2 vertex 76 236 16.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 236 8.4 vertex 64 224 8.4 vertex 64 224 16.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 236 8.4 vertex 64 224 16.2 vertex 64 236 16.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 224 16.2 vertex 76 224 16.2 vertex 76 236 16.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 224 16.2 vertex 76 236 16.2 vertex 64 236 16.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 204 0.9 vertex 76 204 0.9 vertex 76 204 10.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 204 0.9 vertex 76 204 10.5 vertex 64 204 10.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 204 0.9 vertex 76 216 0.9 vertex 76 216 10.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 204 0.9 vertex 76 216 10.5 vertex 76 204 10.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 216 0.9 vertex 64 216 0.9 vertex 64 216 10.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 216 0.9 vertex 64 216 10.5 vertex 76 216 10.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 216 0.9 vertex 64 204 0.9 vertex 64 204 10.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 216 0.9 vertex 64 204 10.5 vertex 64 216 10.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 204 10.5 vertex 76 204 10.5 vertex 76 216 10.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 204 10.5 vertex 76 216 10.5 vertex 64 216 10.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 184 -0.1 vertex 76 184 -0.1 vertex 76 184 25.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 184 -0.1 vertex 76 184 25.1 vertex 64 184 25.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 184 -0.1 vertex 76 196 -0.1 vertex 76 196 25.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 184 -0.1 vertex 76 196 25.1 vertex 76 184 25.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 196 -0.1 vertex 64 196 -0.1 vertex 64 196 25.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 196 -0.1 vertex 64 196 25.1 vertex 76 196 25.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 196 -0.1 vertex 64 184 -0.1 vertex 64 184 25.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 196 -0.1 vertex 64 184 25.1 vertex 64 196 25.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 184 25.1 vertex 76 184 25.1 vertex 76 196 25.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 184 25.1 vertex 76 196 25.1 vertex 64 196 25.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 164 0.2 vertex 76 164 0.2 vertex 76 164 15.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 164 0.2 vertex 76 164 15.2 vertex 64 164 15.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 164 0.2 vertex 76 176 0.2 vertex 76 176 15.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 164 0.2 vertex 76 176 15.2 vertex 76 164 15.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 176 0.2 vertex 64 176 0.2 vertex 64 176 15.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 176 0.2 vertex 64 176 15.2 vertex 76 176 15.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 176 0.2 vertex 64 164 0.2 vertex 64 164 15.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 176 0.2 vertex 64 164 15.2 vertex 64 176 15.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 164 15.2 vertex 76 164 15.2 vertex 76 176 15.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 164 15.2 vertex 76 176 15.2 vertex 64 176 15.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 144 -0.6 vertex 76 144 -0.6 vertex 76 144 50.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 144 -0.6 vertex 76 144 50.5 vertex 64 144 50.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 144 -0.6 vertex 76 156 -0.6 vertex 76 156 50.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 144 -0.6 vertex 76 156 50.5 vertex 76 144 50.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 156 -0.6 vertex 64 156 -0.6 vertex 64 156 50.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 156 -0.6 vertex 64 156 50.5 vertex 76 156 50.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 156 -0.6 vertex 64 144 -0.6 vertex 64 144 50.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 156 -0.6 vertex 64 144 50.5 vertex 64 156 50.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 144 50.5 vertex 76 144 50.5 vertex 76 156 50.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 144 50.5 vertex 76 156 50.5 vertex 64 156 50.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 124 -0.7 vertex 76 124 -0.7 vertex 76 124 81.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 124 -0.7 vertex 76 124 81.3 vertex 64 124 81.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 124 -0.7 vertex 76 136 -0.7 vertex 76 136 81.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 124 -0.7 vertex 76 136 81.3 vertex 76 124 81.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 136 -0.7 vertex 64 136 -0.7 vertex 64 136 81.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 136 -0.7 vertex 64 136 81.3 vertex 76 136 81.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 136 -0.7 vertex 64 124 -0.7 vertex 64 124 81.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 136 -0.7 vertex 64 124 81.3 vertex 64 136 81.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 124 81.3 vertex 76 124 81.3 vertex 76 136 81.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 124 81.3 vertex 76 136 81.3 vertex 64 136 81.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 104 -0.6 vertex 76 104 -0.6 vertex 76 104 17 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 104 -0.6 vertex 76 104 17 vertex 64 104 17 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 104 -0.6 vertex 76 116 -0.6 vertex 76 116 17 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 104 -0.6 vertex 76 116 17 vertex 76 104 17 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 116 -0.6 vertex 64 116 -0.6 vertex 64 116 17 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 116 -0.6 vertex 64 116 17 vertex 76 116 17 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 116 -0.6 vertex 64 104 -0.6 vertex 64 104 17 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 116 -0.6 vertex 64 104 17 vertex 64 116 17 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 104 17 vertex 76 104 17 vertex 76 116 17 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 104 17 vertex 76 116 17 vertex 64 116 17 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 84 -0.3 vertex 76 84 -0.3 vertex 76 84 13.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 84 -0.3 vertex 76 84 13.5 vertex 64 84 13.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 84 -0.3 vertex 76 96 -0.3 vertex 76 96 13.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 84 -0.3 vertex 76 96 13.5 vertex 76 84 13.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 96 -0.3 vertex 64 96 -0.3 vertex 64 96 13.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 96 -0.3 vertex 64 96 13.5 vertex 76 96 13.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 96 -0.3 vertex 64 84 -0.3 vertex 64 84 13.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 96 -0.3 vertex 64 84 13.5 vertex 64 96 13.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 84 13.5 vertex 76 84 13.5 vertex 76 96 13.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 84 13.5 vertex 76 96 13.5 vertex 64 96 13.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 64 -0.2 vertex 76 64 -0.2 vertex 76 64 15.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 64 -0.2 vertex 76 64 15.1 vertex 64 64 15.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 64 -0.2 vertex 76 76 -0.2 vertex 76 76 15.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 64 -0.2 vertex 76 76 15.1 vertex 76 64 15.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 76 -0.2 vertex 64 76 -0.2 vertex 64 76 15.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 76 -0.2 vertex 64 76 15.1 vertex 76 76 15.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 76 -0.2 vertex 64 64 -0.2 vertex 64 64 15.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 76 -0.2 vertex 64 64 15.1 vertex 64 76 15.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 64 15.1 vertex 76 64 15.1 vertex 76 76 15.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 64 15.1 vertex 76 76 15.1 vertex 64 76 15.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 44 0.1 vertex 76 44 0.1 vertex 76 44 11.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 64 44 0.1 vertex 76 44 11.9 vertex 64 44 11.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 44 0.1 vertex 76 56 0.1 vertex 76 56 11.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 76 44 0.1 vertex 76 56 11.9 vertex 76 44 11.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 56 0.1 vertex 64 56 0.1 vertex 64 56 11.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 76 56 0.1 vertex 64 56 11.9 vertex 76 56 11.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 56 0.1 vertex 64 44 0.1 vertex 64 44 11.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 64 56 0.1 vertex 64 44 11.9 vertex 64 56 11.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 44 11.9 vertex 76 44 11.9 vertex 76 56 11.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 64 44 11.9 vertex 76 56 11.9 vertex 64 56 11.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 224 2.4 vertex 96 224 2.4 vertex 96 224 12.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 224 2.4 vertex 96 224 12.6 vertex 84 224 12.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 224 2.4 vertex 96 236 2.4 vertex 96 236 12.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 224 2.4 vertex 96 236 12.6 vertex 96 224 12.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 236 2.4 vertex 84 236 2.4 vertex 84 236 12.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 236 2.4 vertex 84 236 12.6 vertex 96 236 12.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 236 2.4 vertex 84 224 2.4 vertex 84 224 12.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 236 2.4 vertex 84 224 12.6 vertex 84 236 12.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 224 12.6 vertex 96 224 12.6 vertex 96 236 12.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 224 12.6 vertex 96 236 12.6 vertex 84 236 12.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 204 1.6 vertex 96 204 1.6 vertex 96 204 12.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 204 1.6 vertex 96 204 12.6 vertex 84 204 12.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 204 1.6 vertex 96 216 1.6 vertex 96 216 12.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 204 1.6 vertex 96 216 12.6 vertex 96 204 12.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 216 1.6 vertex 84 216 1.6 vertex 84 216 12.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 216 1.6 vertex 84 216 12.6 vertex 96 216 12.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 216 1.6 vertex 84 204 1.6 vertex 84 204 12.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 216 1.6 vertex 84 204 12.6 vertex 84 216 12.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 204 12.6 vertex 96 204 12.6 vertex 96 216 12.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 204 12.6 vertex 96 216 12.6 vertex 84 216 12.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 184 0.9 vertex 96 184 0.9 vertex 96 184 10.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 184 0.9 vertex 96 184 10.1 vertex 84 184 10.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 184 0.9 vertex 96 196 0.9 vertex 96 196 10.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 184 0.9 vertex 96 196 10.1 vertex 96 184 10.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 196 0.9 vertex 84 196 0.9 vertex 84 196 10.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 196 0.9 vertex 84 196 10.1 vertex 96 196 10.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 196 0.9 vertex 84 184 0.9 vertex 84 184 10.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 196 0.9 vertex 84 184 10.1 vertex 84 196 10.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 184 10.1 vertex 96 184 10.1 vertex 96 196 10.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 184 10.1 vertex 96 196 10.1 vertex 84 196 10.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 164 -0.6 vertex 96 164 -0.6 vertex 96 164 18.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 164 -0.6 vertex 96 164 18.2 vertex 84 164 18.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 164 -0.6 vertex 96 176 -0.6 vertex 96 176 18.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 164 -0.6 vertex 96 176 18.2 vertex 96 164 18.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 176 -0.6 vertex 84 176 -0.6 vertex 84 176 18.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 176 -0.6 vertex 84 176 18.2 vertex 96 176 18.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 176 -0.6 vertex 84 164 -0.6 vertex 84 164 18.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 176 -0.6 vertex 84 164 18.2 vertex 84 176 18.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 164 18.2 vertex 96 164 18.2 vertex 96 176 18.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 164 18.2 vertex 96 176 18.2 vertex 84 176 18.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 144 -0.1 vertex 96 144 -0.1 vertex 96 144 32.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 144 -0.1 vertex 96 144 32.7 vertex 84 144 32.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 144 -0.1 vertex 96 156 -0.1 vertex 96 156 32.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 144 -0.1 vertex 96 156 32.7 vertex 96 144 32.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 156 -0.1 vertex 84 156 -0.1 vertex 84 156 32.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 156 -0.1 vertex 84 156 32.7 vertex 96 156 32.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 156 -0.1 vertex 84 144 -0.1 vertex 84 144 32.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 156 -0.1 vertex 84 144 32.7 vertex 84 156 32.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 144 32.7 vertex 96 144 32.7 vertex 96 156 32.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 144 32.7 vertex 96 156 32.7 vertex 84 156 32.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 124 4 vertex 96 124 4 vertex 96 124 22.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 124 4 vertex 96 124 22.5 vertex 84 124 22.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 124 4 vertex 96 136 4 vertex 96 136 22.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 124 4 vertex 96 136 22.5 vertex 96 124 22.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 136 4 vertex 84 136 4 vertex 84 136 22.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 136 4 vertex 84 136 22.5 vertex 96 136 22.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 136 4 vertex 84 124 4 vertex 84 124 22.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 136 4 vertex 84 124 22.5 vertex 84 136 22.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 124 22.5 vertex 96 124 22.5 vertex 96 136 22.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 124 22.5 vertex 96 136 22.5 vertex 84 136 22.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 104 2.2 vertex 96 104 2.2 vertex 96 104 9.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 104 2.2 vertex 96 104 9.4 vertex 84 104 9.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 104 2.2 vertex 96 116 2.2 vertex 96 116 9.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 104 2.2 vertex 96 116 9.4 vertex 96 104 9.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 116 2.2 vertex 84 116 2.2 vertex 84 116 9.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 116 2.2 vertex 84 116 9.4 vertex 96 116 9.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 116 2.2 vertex 84 104 2.2 vertex 84 104 9.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 116 2.2 vertex 84 104 9.4 vertex 84 116 9.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 104 9.4 vertex 96 104 9.4 vertex 96 116 9.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 104 9.4 vertex 96 116 9.4 vertex 84 116 9.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 84 1 vertex 96 84 1 vertex 96 84 9.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 84 1 vertex 96 84 9.1 vertex 84 84 9.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 84 1 vertex 96 96 1 vertex 96 96 9.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 84 1 vertex 96 96 9.1 vertex 96 84 9.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 96 1 vertex 84 96 1 vertex 84 96 9.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 96 1 vertex 84 96 9.1 vertex 96 96 9.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 96 1 vertex 84 84 1 vertex 84 84 9.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 96 1 vertex 84 84 9.1 vertex 84 96 9.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 84 9.1 vertex 96 84 9.1 vertex 96 96 9.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 84 9.1 vertex 96 96 9.1 vertex 84 96 9.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 64 1 vertex 96 64 1 vertex 96 64 12.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 64 1 vertex 96 64 12.7 vertex 84 64 12.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 64 1 vertex 96 76 1 vertex 96 76 12.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 64 1 vertex 96 76 12.7 vertex 96 64 12.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 76 1 vertex 84 76 1 vertex 84 76 12.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 76 1 vertex 84 76 12.7 vertex 96 76 12.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 76 1 vertex 84 64 1 vertex 84 64 12.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 76 1 vertex 84 64 12.7 vertex 84 76 12.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 64 12.7 vertex 96 64 12.7 vertex 96 76 12.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 64 12.7 vertex 96 76 12.7 vertex 84 76 12.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 44 0.1 vertex 96 44 0.1 vertex 96 44 11.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 44 0.1 vertex 96 44 11.1 vertex 84 44 11.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 44 0.1 vertex 96 56 0.1 vertex 96 56 11.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 44 0.1 vertex 96 56 11.1 vertex 96 44 11.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 56 0.1 vertex 84 56 0.1 vertex 84 56 11.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 56 0.1 vertex 84 56 11.1 vertex 96 56 11.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 56 0.1 vertex 84 44 0.1 vertex 84 44 11.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 56 0.1 vertex 84 44 11.1 vertex 84 56 11.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 44 11.1 vertex 96 44 11.1 vertex 96 56 11.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 44 11.1 vertex 96 56 11.1 vertex 84 56 11.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 24 6.7 vertex 96 24 6.7 vertex 96 24 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 84 24 6.7 vertex 96 24 13.8 vertex 84 24 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 24 6.7 vertex 96 36 6.7 vertex 96 36 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 96 24 6.7 vertex 96 36 13.8 vertex 96 24 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 36 6.7 vertex 84 36 6.7 vertex 84 36 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 96 36 6.7 vertex 84 36 13.8 vertex 96 36 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 36 6.7 vertex 84 24 6.7 vertex 84 24 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 84 36 6.7 vertex 84 24 13.8 vertex 84 36 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 24 13.8 vertex 96 24 13.8 vertex 96 36 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 84 24 13.8 vertex 96 36 13.8 vertex 84 36 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 244 5.7 vertex 116 244 5.7 vertex 116 244 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 244 5.7 vertex 116 244 13.8 vertex 104 244 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 244 5.7 vertex 116 256 5.7 vertex 116 256 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 244 5.7 vertex 116 256 13.8 vertex 116 244 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 256 5.7 vertex 104 256 5.7 vertex 104 256 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 256 5.7 vertex 104 256 13.8 vertex 116 256 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 256 5.7 vertex 104 244 5.7 vertex 104 244 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 256 5.7 vertex 104 244 13.8 vertex 104 256 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 244 13.8 vertex 116 244 13.8 vertex 116 256 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 244 13.8 vertex 116 256 13.8 vertex 104 256 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 224 2.9 vertex 116 224 2.9 vertex 116 224 20.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 224 2.9 vertex 116 224 20.5 vertex 104 224 20.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 224 2.9 vertex 116 236 2.9 vertex 116 236 20.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 224 2.9 vertex 116 236 20.5 vertex 116 224 20.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 236 2.9 vertex 104 236 2.9 vertex 104 236 20.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 236 2.9 vertex 104 236 20.5 vertex 116 236 20.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 236 2.9 vertex 104 224 2.9 vertex 104 224 20.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 236 2.9 vertex 104 224 20.5 vertex 104 236 20.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 224 20.5 vertex 116 224 20.5 vertex 116 236 20.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 224 20.5 vertex 116 236 20.5 vertex 104 236 20.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 204 -0.4 vertex 116 204 -0.4 vertex 116 204 20.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 204 -0.4 vertex 116 204 20.1 vertex 104 204 20.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 204 -0.4 vertex 116 216 -0.4 vertex 116 216 20.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 204 -0.4 vertex 116 216 20.1 vertex 116 204 20.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 216 -0.4 vertex 104 216 -0.4 vertex 104 216 20.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 216 -0.4 vertex 104 216 20.1 vertex 116 216 20.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 216 -0.4 vertex 104 204 -0.4 vertex 104 204 20.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 216 -0.4 vertex 104 204 20.1 vertex 104 216 20.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 204 20.1 vertex 116 204 20.1 vertex 116 216 20.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 204 20.1 vertex 116 216 20.1 vertex 104 216 20.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 184 0 vertex 116 184 0 vertex 116 184 15.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 184 0 vertex 116 184 15.9 vertex 104 184 15.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 184 0 vertex 116 196 0 vertex 116 196 15.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 184 0 vertex 116 196 15.9 vertex 116 184 15.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 196 0 vertex 104 196 0 vertex 104 196 15.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 196 0 vertex 104 196 15.9 vertex 116 196 15.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 196 0 vertex 104 184 0 vertex 104 184 15.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 196 0 vertex 104 184 15.9 vertex 104 196 15.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 184 15.9 vertex 116 184 15.9 vertex 116 196 15.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 184 15.9 vertex 116 196 15.9 vertex 104 196 15.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 164 -0.5 vertex 116 164 -0.5 vertex 116 164 24.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 164 -0.5 vertex 116 164 24.4 vertex 104 164 24.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 164 -0.5 vertex 116 176 -0.5 vertex 116 176 24.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 164 -0.5 vertex 116 176 24.4 vertex 116 164 24.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 176 -0.5 vertex 104 176 -0.5 vertex 104 176 24.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 176 -0.5 vertex 104 176 24.4 vertex 116 176 24.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 176 -0.5 vertex 104 164 -0.5 vertex 104 164 24.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 176 -0.5 vertex 104 164 24.4 vertex 104 176 24.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 164 24.4 vertex 116 164 24.4 vertex 116 176 24.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 164 24.4 vertex 116 176 24.4 vertex 104 176 24.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 144 1.7 vertex 116 144 1.7 vertex 116 144 15.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 144 1.7 vertex 116 144 15.1 vertex 104 144 15.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 144 1.7 vertex 116 156 1.7 vertex 116 156 15.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 144 1.7 vertex 116 156 15.1 vertex 116 144 15.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 156 1.7 vertex 104 156 1.7 vertex 104 156 15.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 156 1.7 vertex 104 156 15.1 vertex 116 156 15.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 156 1.7 vertex 104 144 1.7 vertex 104 144 15.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 156 1.7 vertex 104 144 15.1 vertex 104 156 15.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 144 15.1 vertex 116 144 15.1 vertex 116 156 15.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 144 15.1 vertex 116 156 15.1 vertex 104 156 15.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 104 3.2 vertex 116 104 3.2 vertex 116 104 10.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 104 3.2 vertex 116 104 10.7 vertex 104 104 10.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 104 3.2 vertex 116 116 3.2 vertex 116 116 10.7 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 104 3.2 vertex 116 116 10.7 vertex 116 104 10.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 116 3.2 vertex 104 116 3.2 vertex 104 116 10.7 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 116 3.2 vertex 104 116 10.7 vertex 116 116 10.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 116 3.2 vertex 104 104 3.2 vertex 104 104 10.7 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 116 3.2 vertex 104 104 10.7 vertex 104 116 10.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 104 10.7 vertex 116 104 10.7 vertex 116 116 10.7 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 104 10.7 vertex 116 116 10.7 vertex 104 116 10.7 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 84 1.5 vertex 116 84 1.5 vertex 116 84 14 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 84 1.5 vertex 116 84 14 vertex 104 84 14 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 84 1.5 vertex 116 96 1.5 vertex 116 96 14 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 84 1.5 vertex 116 96 14 vertex 116 84 14 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 96 1.5 vertex 104 96 1.5 vertex 104 96 14 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 96 1.5 vertex 104 96 14 vertex 116 96 14 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 96 1.5 vertex 104 84 1.5 vertex 104 84 14 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 96 1.5 vertex 104 84 14 vertex 104 96 14 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 84 14 vertex 116 84 14 vertex 116 96 14 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 84 14 vertex 116 96 14 vertex 104 96 14 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 64 0.2 vertex 116 64 0.2 vertex 116 64 13.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 64 0.2 vertex 116 64 13.6 vertex 104 64 13.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 64 0.2 vertex 116 76 0.2 vertex 116 76 13.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 64 0.2 vertex 116 76 13.6 vertex 116 64 13.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 76 0.2 vertex 104 76 0.2 vertex 104 76 13.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 76 0.2 vertex 104 76 13.6 vertex 116 76 13.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 76 0.2 vertex 104 64 0.2 vertex 104 64 13.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 76 0.2 vertex 104 64 13.6 vertex 104 76 13.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 64 13.6 vertex 116 64 13.6 vertex 116 76 13.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 64 13.6 vertex 116 76 13.6 vertex 104 76 13.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 44 0 vertex 116 44 0 vertex 116 44 12 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 44 0 vertex 116 44 12 vertex 104 44 12 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 44 0 vertex 116 56 0 vertex 116 56 12 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 44 0 vertex 116 56 12 vertex 116 44 12 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 56 0 vertex 104 56 0 vertex 104 56 12 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 56 0 vertex 104 56 12 vertex 116 56 12 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 56 0 vertex 104 44 0 vertex 104 44 12 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 56 0 vertex 104 44 12 vertex 104 56 12 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 44 12 vertex 116 44 12 vertex 116 56 12 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 44 12 vertex 116 56 12 vertex 104 56 12 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 24 6.4 vertex 116 24 6.4 vertex 116 24 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 104 24 6.4 vertex 116 24 13.8 vertex 104 24 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 24 6.4 vertex 116 36 6.4 vertex 116 36 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 116 24 6.4 vertex 116 36 13.8 vertex 116 24 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 36 6.4 vertex 104 36 6.4 vertex 104 36 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 116 36 6.4 vertex 104 36 13.8 vertex 116 36 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 36 6.4 vertex 104 24 6.4 vertex 104 24 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 104 36 6.4 vertex 104 24 13.8 vertex 104 36 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 24 13.8 vertex 116 24 13.8 vertex 116 36 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 104 24 13.8 vertex 116 36 13.8 vertex 104 36 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 244 7.8 vertex 136 244 7.8 vertex 136 244 16 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 244 7.8 vertex 136 244 16 vertex 124 244 16 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 244 7.8 vertex 136 256 7.8 vertex 136 256 16 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 244 7.8 vertex 136 256 16 vertex 136 244 16 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 256 7.8 vertex 124 256 7.8 vertex 124 256 16 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 256 7.8 vertex 124 256 16 vertex 136 256 16 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 256 7.8 vertex 124 244 7.8 vertex 124 244 16 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 256 7.8 vertex 124 244 16 vertex 124 256 16 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 244 16 vertex 136 244 16 vertex 136 256 16 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 244 16 vertex 136 256 16 vertex 124 256 16 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 224 2.9 vertex 136 224 2.9 vertex 136 224 15 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 224 2.9 vertex 136 224 15 vertex 124 224 15 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 224 2.9 vertex 136 236 2.9 vertex 136 236 15 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 224 2.9 vertex 136 236 15 vertex 136 224 15 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 236 2.9 vertex 124 236 2.9 vertex 124 236 15 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 236 2.9 vertex 124 236 15 vertex 136 236 15 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 236 2.9 vertex 124 224 2.9 vertex 124 224 15 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 236 2.9 vertex 124 224 15 vertex 124 236 15 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 224 15 vertex 136 224 15 vertex 136 236 15 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 224 15 vertex 136 236 15 vertex 124 236 15 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 204 1.8 vertex 136 204 1.8 vertex 136 204 25 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 204 1.8 vertex 136 204 25 vertex 124 204 25 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 204 1.8 vertex 136 216 1.8 vertex 136 216 25 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 204 1.8 vertex 136 216 25 vertex 136 204 25 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 216 1.8 vertex 124 216 1.8 vertex 124 216 25 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 216 1.8 vertex 124 216 25 vertex 136 216 25 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 216 1.8 vertex 124 204 1.8 vertex 124 204 25 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 216 1.8 vertex 124 204 25 vertex 124 216 25 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 204 25 vertex 136 204 25 vertex 136 216 25 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 204 25 vertex 136 216 25 vertex 124 216 25 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 184 1.4 vertex 136 184 1.4 vertex 136 184 20.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 184 1.4 vertex 136 184 20.1 vertex 124 184 20.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 184 1.4 vertex 136 196 1.4 vertex 136 196 20.1 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 184 1.4 vertex 136 196 20.1 vertex 136 184 20.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 196 1.4 vertex 124 196 1.4 vertex 124 196 20.1 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 196 1.4 vertex 124 196 20.1 vertex 136 196 20.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 196 1.4 vertex 124 184 1.4 vertex 124 184 20.1 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 196 1.4 vertex 124 184 20.1 vertex 124 196 20.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 184 20.1 vertex 136 184 20.1 vertex 136 196 20.1 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 184 20.1 vertex 136 196 20.1 vertex 124 196 20.1 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 164 -0.2 vertex 136 164 -0.2 vertex 136 164 18.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 164 -0.2 vertex 136 164 18.9 vertex 124 164 18.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 164 -0.2 vertex 136 176 -0.2 vertex 136 176 18.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 164 -0.2 vertex 136 176 18.9 vertex 136 164 18.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 176 -0.2 vertex 124 176 -0.2 vertex 124 176 18.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 176 -0.2 vertex 124 176 18.9 vertex 136 176 18.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 176 -0.2 vertex 124 164 -0.2 vertex 124 164 18.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 176 -0.2 vertex 124 164 18.9 vertex 124 176 18.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 164 18.9 vertex 136 164 18.9 vertex 136 176 18.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 164 18.9 vertex 136 176 18.9 vertex 124 176 18.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 144 0.1 vertex 136 144 0.1 vertex 136 144 15.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 144 0.1 vertex 136 144 15.5 vertex 124 144 15.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 144 0.1 vertex 136 156 0.1 vertex 136 156 15.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 144 0.1 vertex 136 156 15.5 vertex 136 144 15.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 156 0.1 vertex 124 156 0.1 vertex 124 156 15.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 156 0.1 vertex 124 156 15.5 vertex 136 156 15.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 156 0.1 vertex 124 144 0.1 vertex 124 144 15.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 156 0.1 vertex 124 144 15.5 vertex 124 156 15.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 144 15.5 vertex 136 144 15.5 vertex 136 156 15.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 144 15.5 vertex 136 156 15.5 vertex 124 156 15.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 124 3.2 vertex 136 124 3.2 vertex 136 124 12.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 124 3.2 vertex 136 124 12.6 vertex 124 124 12.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 124 3.2 vertex 136 136 3.2 vertex 136 136 12.6 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 124 3.2 vertex 136 136 12.6 vertex 136 124 12.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 136 3.2 vertex 124 136 3.2 vertex 124 136 12.6 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 136 3.2 vertex 124 136 12.6 vertex 136 136 12.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 136 3.2 vertex 124 124 3.2 vertex 124 124 12.6 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 136 3.2 vertex 124 124 12.6 vertex 124 136 12.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 124 12.6 vertex 136 124 12.6 vertex 136 136 12.6 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 124 12.6 vertex 136 136 12.6 vertex 124 136 12.6 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 104 6.3 vertex 136 104 6.3 vertex 136 104 13.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 104 6.3 vertex 136 104 13.5 vertex 124 104 13.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 104 6.3 vertex 136 116 6.3 vertex 136 116 13.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 104 6.3 vertex 136 116 13.5 vertex 136 104 13.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 116 6.3 vertex 124 116 6.3 vertex 124 116 13.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 116 6.3 vertex 124 116 13.5 vertex 136 116 13.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 116 6.3 vertex 124 104 6.3 vertex 124 104 13.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 116 6.3 vertex 124 104 13.5 vertex 124 116 13.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 104 13.5 vertex 136 104 13.5 vertex 136 116 13.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 104 13.5 vertex 136 116 13.5 vertex 124 116 13.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 84 4.9 vertex 136 84 4.9 vertex 136 84 12.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 84 4.9 vertex 136 84 12.3 vertex 124 84 12.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 84 4.9 vertex 136 96 4.9 vertex 136 96 12.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 84 4.9 vertex 136 96 12.3 vertex 136 84 12.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 96 4.9 vertex 124 96 4.9 vertex 124 96 12.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 96 4.9 vertex 124 96 12.3 vertex 136 96 12.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 96 4.9 vertex 124 84 4.9 vertex 124 84 12.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 96 4.9 vertex 124 84 12.3 vertex 124 96 12.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 84 12.3 vertex 136 84 12.3 vertex 136 96 12.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 84 12.3 vertex 136 96 12.3 vertex 124 96 12.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 64 2.1 vertex 136 64 2.1 vertex 136 64 19.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 64 2.1 vertex 136 64 19.4 vertex 124 64 19.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 64 2.1 vertex 136 76 2.1 vertex 136 76 19.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 64 2.1 vertex 136 76 19.4 vertex 136 64 19.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 76 2.1 vertex 124 76 2.1 vertex 124 76 19.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 76 2.1 vertex 124 76 19.4 vertex 136 76 19.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 76 2.1 vertex 124 64 2.1 vertex 124 64 19.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 76 2.1 vertex 124 64 19.4 vertex 124 76 19.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 64 19.4 vertex 136 64 19.4 vertex 136 76 19.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 64 19.4 vertex 136 76 19.4 vertex 124 76 19.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 44 0.4 vertex 136 44 0.4 vertex 136 44 32 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 44 0.4 vertex 136 44 32 vertex 124 44 32 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 44 0.4 vertex 136 56 0.4 vertex 136 56 32 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 44 0.4 vertex 136 56 32 vertex 136 44 32 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 56 0.4 vertex 124 56 0.4 vertex 124 56 32 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 56 0.4 vertex 124 56 32 vertex 136 56 32 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 56 0.4 vertex 124 44 0.4 vertex 124 44 32 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 56 0.4 vertex 124 44 32 vertex 124 56 32 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 44 32 vertex 136 44 32 vertex 136 56 32 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 44 32 vertex 136 56 32 vertex 124 56 32 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 24 3.7 vertex 136 24 3.7 vertex 136 24 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 124 24 3.7 vertex 136 24 13.8 vertex 124 24 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 24 3.7 vertex 136 36 3.7 vertex 136 36 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 136 24 3.7 vertex 136 36 13.8 vertex 136 24 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 36 3.7 vertex 124 36 3.7 vertex 124 36 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 136 36 3.7 vertex 124 36 13.8 vertex 136 36 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 36 3.7 vertex 124 24 3.7 vertex 124 24 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 124 36 3.7 vertex 124 24 13.8 vertex 124 36 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 24 13.8 vertex 136 24 13.8 vertex 136 36 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 124 24 13.8 vertex 136 36 13.8 vertex 124 36 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 244 10 vertex 156 244 10 vertex 156 244 17.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 244 10 vertex 156 244 17.9 vertex 144 244 17.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 244 10 vertex 156 256 10 vertex 156 256 17.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 244 10 vertex 156 256 17.9 vertex 156 244 17.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 256 10 vertex 144 256 10 vertex 144 256 17.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 256 10 vertex 144 256 17.9 vertex 156 256 17.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 256 10 vertex 144 244 10 vertex 144 244 17.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 256 10 vertex 144 244 17.9 vertex 144 256 17.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 244 17.9 vertex 156 244 17.9 vertex 156 256 17.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 244 17.9 vertex 156 256 17.9 vertex 144 256 17.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 224 7 vertex 156 224 7 vertex 156 224 15.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 224 7 vertex 156 224 15.8 vertex 144 224 15.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 224 7 vertex 156 236 7 vertex 156 236 15.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 224 7 vertex 156 236 15.8 vertex 156 224 15.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 236 7 vertex 144 236 7 vertex 144 236 15.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 236 7 vertex 144 236 15.8 vertex 156 236 15.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 236 7 vertex 144 224 7 vertex 144 224 15.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 236 7 vertex 144 224 15.8 vertex 144 236 15.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 224 15.8 vertex 156 224 15.8 vertex 156 236 15.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 224 15.8 vertex 156 236 15.8 vertex 144 236 15.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 204 4.4 vertex 156 204 4.4 vertex 156 204 11.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 204 4.4 vertex 156 204 11.9 vertex 144 204 11.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 204 4.4 vertex 156 216 4.4 vertex 156 216 11.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 204 4.4 vertex 156 216 11.9 vertex 156 204 11.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 216 4.4 vertex 144 216 4.4 vertex 144 216 11.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 216 4.4 vertex 144 216 11.9 vertex 156 216 11.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 216 4.4 vertex 144 204 4.4 vertex 144 204 11.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 216 4.4 vertex 144 204 11.9 vertex 144 216 11.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 204 11.9 vertex 156 204 11.9 vertex 156 216 11.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 204 11.9 vertex 156 216 11.9 vertex 144 216 11.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 144 5.5 vertex 156 144 5.5 vertex 156 144 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 144 5.5 vertex 156 144 13.8 vertex 144 144 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 144 5.5 vertex 156 156 5.5 vertex 156 156 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 144 5.5 vertex 156 156 13.8 vertex 156 144 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 156 5.5 vertex 144 156 5.5 vertex 144 156 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 156 5.5 vertex 144 156 13.8 vertex 156 156 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 156 5.5 vertex 144 144 5.5 vertex 144 144 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 156 5.5 vertex 144 144 13.8 vertex 144 156 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 144 13.8 vertex 156 144 13.8 vertex 156 156 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 144 13.8 vertex 156 156 13.8 vertex 144 156 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 124 6 vertex 156 124 6 vertex 156 124 16.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 124 6 vertex 156 124 16.4 vertex 144 124 16.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 124 6 vertex 156 136 6 vertex 156 136 16.4 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 124 6 vertex 156 136 16.4 vertex 156 124 16.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 136 6 vertex 144 136 6 vertex 144 136 16.4 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 136 6 vertex 144 136 16.4 vertex 156 136 16.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 136 6 vertex 144 124 6 vertex 144 124 16.4 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 136 6 vertex 144 124 16.4 vertex 144 136 16.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 124 16.4 vertex 156 124 16.4 vertex 156 136 16.4 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 124 16.4 vertex 156 136 16.4 vertex 144 136 16.4 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 84 10.4 vertex 156 84 10.4 vertex 156 84 19.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 84 10.4 vertex 156 84 19.2 vertex 144 84 19.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 84 10.4 vertex 156 96 10.4 vertex 156 96 19.2 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 84 10.4 vertex 156 96 19.2 vertex 156 84 19.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 96 10.4 vertex 144 96 10.4 vertex 144 96 19.2 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 96 10.4 vertex 144 96 19.2 vertex 156 96 19.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 96 10.4 vertex 144 84 10.4 vertex 144 84 19.2 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 96 10.4 vertex 144 84 19.2 vertex 144 96 19.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 84 19.2 vertex 156 84 19.2 vertex 156 96 19.2 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 84 19.2 vertex 156 96 19.2 vertex 144 96 19.2 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 64 3.2 vertex 156 64 3.2 vertex 156 64 19.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 64 3.2 vertex 156 64 19.9 vertex 144 64 19.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 64 3.2 vertex 156 76 3.2 vertex 156 76 19.9 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 64 3.2 vertex 156 76 19.9 vertex 156 64 19.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 76 3.2 vertex 144 76 3.2 vertex 144 76 19.9 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 76 3.2 vertex 144 76 19.9 vertex 156 76 19.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 76 3.2 vertex 144 64 3.2 vertex 144 64 19.9 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 76 3.2 vertex 144 64 19.9 vertex 144 76 19.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 64 19.9 vertex 156 64 19.9 vertex 156 76 19.9 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 64 19.9 vertex 156 76 19.9 vertex 144 76 19.9 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 44 1.1 vertex 156 44 1.1 vertex 156 44 25.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 44 1.1 vertex 156 44 25.8 vertex 144 44 25.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 44 1.1 vertex 156 56 1.1 vertex 156 56 25.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 44 1.1 vertex 156 56 25.8 vertex 156 44 25.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 56 1.1 vertex 144 56 1.1 vertex 144 56 25.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 56 1.1 vertex 144 56 25.8 vertex 156 56 25.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 56 1.1 vertex 144 44 1.1 vertex 144 44 25.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 56 1.1 vertex 144 44 25.8 vertex 144 56 25.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 44 25.8 vertex 156 44 25.8 vertex 156 56 25.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 44 25.8 vertex 156 56 25.8 vertex 144 56 25.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 24 5 vertex 156 24 5 vertex 156 24 19.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 144 24 5 vertex 156 24 19.5 vertex 144 24 19.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 24 5 vertex 156 36 5 vertex 156 36 19.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 156 24 5 vertex 156 36 19.5 vertex 156 24 19.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 36 5 vertex 144 36 5 vertex 144 36 19.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 156 36 5 vertex 144 36 19.5 vertex 156 36 19.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 36 5 vertex 144 24 5 vertex 144 24 19.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 144 36 5 vertex 144 24 19.5 vertex 144 36 19.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 24 19.5 vertex 156 24 19.5 vertex 156 36 19.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 144 24 19.5 vertex 156 36 19.5 vertex 144 36 19.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 104 11.7 vertex 176 104 11.7 vertex 176 104 18.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 104 11.7 vertex 176 104 18.8 vertex 164 104 18.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 104 11.7 vertex 176 116 11.7 vertex 176 116 18.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 104 11.7 vertex 176 116 18.8 vertex 176 104 18.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 116 11.7 vertex 164 116 11.7 vertex 164 116 18.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 116 11.7 vertex 164 116 18.8 vertex 176 116 18.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 116 11.7 vertex 164 104 11.7 vertex 164 104 18.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 116 11.7 vertex 164 104 18.8 vertex 164 116 18.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 104 18.8 vertex 176 104 18.8 vertex 176 116 18.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 104 18.8 vertex 176 116 18.8 vertex 164 116 18.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 64 5 vertex 176 64 5 vertex 176 64 12.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 64 5 vertex 176 64 12.3 vertex 164 64 12.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 64 5 vertex 176 76 5 vertex 176 76 12.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 64 5 vertex 176 76 12.3 vertex 176 64 12.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 76 5 vertex 164 76 5 vertex 164 76 12.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 76 5 vertex 164 76 12.3 vertex 176 76 12.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 76 5 vertex 164 64 5 vertex 164 64 12.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 76 5 vertex 164 64 12.3 vertex 164 76 12.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 64 12.3 vertex 176 64 12.3 vertex 176 76 12.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 64 12.3 vertex 176 76 12.3 vertex 164 76 12.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 44 5.2 vertex 176 44 5.2 vertex 176 44 14.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 44 5.2 vertex 176 44 14.5 vertex 164 44 14.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 44 5.2 vertex 176 56 5.2 vertex 176 56 14.5 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 44 5.2 vertex 176 56 14.5 vertex 176 44 14.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 56 5.2 vertex 164 56 5.2 vertex 164 56 14.5 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 56 5.2 vertex 164 56 14.5 vertex 176 56 14.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 56 5.2 vertex 164 44 5.2 vertex 164 44 14.5 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 56 5.2 vertex 164 44 14.5 vertex 164 56 14.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 44 14.5 vertex 176 44 14.5 vertex 176 56 14.5 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 44 14.5 vertex 176 56 14.5 vertex 164 56 14.5 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 24 5.6 vertex 176 24 5.6 vertex 176 24 15.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 24 5.6 vertex 176 24 15.3 vertex 164 24 15.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 24 5.6 vertex 176 36 5.6 vertex 176 36 15.3 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 24 5.6 vertex 176 36 15.3 vertex 176 24 15.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 36 5.6 vertex 164 36 5.6 vertex 164 36 15.3 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 36 5.6 vertex 164 36 15.3 vertex 176 36 15.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 36 5.6 vertex 164 24 5.6 vertex 164 24 15.3 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 36 5.6 vertex 164 24 15.3 vertex 164 36 15.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 24 15.3 vertex 176 24 15.3 vertex 176 36 15.3 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 24 15.3 vertex 176 36 15.3 vertex 164 36 15.3 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 4 6.7 vertex 176 4 6.7 vertex 176 4 13.8 endloop endfacet
facet normal 0 -1 0 outer loop vertex 164 4 6.7 vertex 176 4 13.8 vertex 164 4 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 4 6.7 vertex 176 16 6.7 vertex 176 16 13.8 endloop endfacet
facet normal 1 0 0 outer loop vertex 176 4 6.7 vertex 176 16 13.8 vertex 176 4 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 16 6.7 vertex 164 16 6.7 vertex 164 16 13.8 endloop endfacet
facet normal 0 1 0 outer loop vertex 176 16 6.7 vertex 164 16 13.8 vertex 176 16 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 16 6.7 vertex 164 4 6.7 vertex 164 4 13.8 endloop endfacet
facet normal -1 0 0 outer loop vertex 164 16 6.7 vertex 164 4 13.8 vertex 164 16 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 4 13.8 vertex 176 4 13.8 vertex 176 16 13.8 endloop endfacet
facet normal 0 0 1 outer loop vertex 164 4 13.8 vertex 176 16 13.8 vertex 164 16 13.8 endloop endfacet
endsolid akita
```

秋田県の 2026 年の出没 4,057 件（座標のある行を 1 件と数える。いちばん高い柱が 581 件、2026-12-25 時点）。山の高さは強調しています。
<!-- stl:end -->

---

## これは何？

市町村や都道府県は、クマなどの出没情報をホームページで公開しています。
ただ、**公開の仕方は役所ごとにバラバラ**で（Excel、PDF、地図アプリ…）、
隣の県の様子を見比べたり、まとめて調べたりするのは大変です。

このプロジェクトは、それらを**毎日自動で集めて同じ形にそろえ**、
**地図**と**表（CSV）**にして、だれでも無料で使えるようにしています。

<p align="center">
  <img src="assets/how-it-works.svg" width="900" alt="仕組みの図。①自治体の公開ページ（CSV・Excel、PDF の表、地図アプリ、データカタログ など約 40 の公開元）から、②毎日自動で日付・獣種・場所をそろえ、氏名などを伏せ、再配布してよい出典だけを残し、③地図と表（CSV）でだれでも使える">
</p>

## 地図の使い方

<p align="center">
  <img src="assets/map.png" width="880" alt="地図ページの画面。左に件数と絞り込みのパネル、右に日本地図と出没件数の丸印">
</p>

1. **地図をひらく** — 最初は「今年」の出没が出ます。丸の中の数字は、その付近の件数です。
2. **近づく** — 丸をクリックするか拡大すると、1 件ずつの点に分かれます。点の色は獣種です（赤＝ツキノワグマ、青＝ヒグマ、オレンジ＝イノシシ、緑＝ニホンジカ…）。色の意味は地図の下にいつも出ています。
3. **絞り込む** — 左のパネルで「獣種」「区分（目撃・痕跡・被害・捕獲など）」「年」を選べます。「秋田県」「北海道」などのボタンで、その地域へ移動できます。
4. **背景を変える** — 「空中写真」に切り替えると、山・川・集落との位置関係が分かります。
5. **立体（3D）で見る** — 「見せ方」を「立体（3D）」にすると、山や谷が盛り上がった地図の上に、件数が柱の高さで出ます。近づくと、実際の山や谷の地形の上に 1 件ずつピンが立ちます。
6. **明るさを変える** — 「明るさ」で、ライト・ダーク・自動（端末の設定に合わせる）を選べます。選んだ設定は次に開いた時も残ります。
7. **点・柱・ピンをクリック** — 日付・獣種・場所の説明と、元の公開元が出ます（柱は件数と獣種の内訳）。

<table>
  <tr>
    <td align="center" width="50%"><a href="https://yasumorishima.github.io/japan-wildlife-sightings/?view=3d#8.2/39.6/140.35/-15/55"><img src="assets/3d-columns.jpg" alt="立体表示の画面（ダークモード）。秋田県の地図に、件数を高さにした六角形の柱が並び、獣種ごとに色が分かれている"></a><br><sub>引いた時: 柱の高さがその付近の件数（ダークモード）</sub></td>
    <td align="center" width="50%"><a href="https://yasumorishima.github.io/japan-wildlife-sightings/?view=3d#12.6/35.5/138.76/-20/65"><img src="assets/3d-terrain.png" alt="立体表示で拡大した画面。空中写真を貼った山と湖の地形の上に、出没地点を示す赤いピンが立っている"></a><br><sub>近づいた時: 山や谷の上に 1 件ずつのピン（空中写真）</sub></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><a href="https://yasumorishima.github.io/japan-wildlife-sightings/?view=3d#9.6/35.45/138.7/-15/60"><img src="assets/3d-relief.jpg" alt="立体表示の画面（ライト）。富士山と周りの山並みが盛り上がった地図の上に、出没件数の柱が並ぶ"></a><br><sub>地図そのものも立体に（富士山の周辺。山の高さは強調しています）</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="50%"><img src="assets/closeup.png" alt="拡大した地図。山あいに出没地点の赤い点と、件数の丸印が並ぶ"><br><sub>拡大すると 1 件ずつの点に分かれます</sub></td>
    <td align="center" width="25%"><img src="assets/phone-map.jpg" alt="スマートフォンで地図ページを開いた画面。上に「設定・絞り込み」と「立体にする」のボタン、下に色の凡例がある"><br><sub>スマホでも使えます</sub></td>
    <td align="center" width="25%"><img src="assets/phone-3d.jpg" alt="スマートフォンで立体表示にした画面。秋田県の山並みの上に件数の柱が並ぶ"><br><sub>「立体にする」を押した所。傾きと向きは 2 本指で</sub></td>
  </tr>
</table>

## よくある質問

<details>
<summary><b>自分の県が地図に出ません</b></summary>

地図に載せているのは、**公開元の利用規約で再配布が認められている出典だけ**です。
規約が再配布を認めていない県（または許可の確認が取れていない県）は、データを取りに行く仕組みはあっても地図には載せていません。
どの出典を載せているかと、その根拠は [`docs/licenses.md`](docs/licenses.md) にあります。
</details>

<details>
<summary><b>どのくらい新しい情報ですか？</b></summary>

毎朝 5 時ごろ（日本時間）に自動で集め直しています。ただし公開元が更新する頻度は自治体ごとに違います。
地図の左のパネルの「データの鮮度」で、出典ごとの最新の日付を確認できます。
**いま出没している場所をリアルタイムで知らせるものではありません。** 外出の判断には、必ず自治体や警察の最新の発表を確認してください。
</details>

<details>
<summary><b>点が無い場所は安全ですか？</b></summary>

いいえ。点が無いのは「出没が無かった」とは限りません。**公開元が出していない**、**座標が付いていない**、
**規約で載せていない**のいずれかのこともあります。
</details>

<details>
<summary><b>通報した人の名前などは載っていますか？</b></summary>

載せていません。氏名・電話番号・メールアドレスは自動で伏せ、伏せ残しがあると公開前の検査で止まる仕組みにしています。
写真や添付ファイルも取り込みません。
</details>

<details>
<summary><b>データを自分で使いたい</b></summary>

[`data/sightings.csv`](data/sightings.csv) を Excel などで開けます（緯度・経度の列つき）。
使うときは、各出典の利用条件（出典の表記など）に従ってください。条件は [`docs/licenses.md`](docs/licenses.md) にあります。
</details>

---

## ここから先は技術的な詳細

- **地図: https://yasumorishima.github.io/japan-wildlife-sightings/**
  （地理院タイルの淡色地図・空中写真と、NASA GIBS の前日の衛星画像を背景に切り替えられます）
- 収録データ: [`data/sightings.csv`](data/sightings.csv)（緯度・経度の列つき。GeoJSON は 2026-11-11 から置いていません。毎日まるごと履歴に積まれて容量を圧迫するため）
- 取得状況と品質: [`data/summary.json`](data/summary.json)
- 再配布可否の根拠: [`docs/licenses.md`](docs/licenses.md)
- README の画像は 2026-12-03 に公開中の地図から撮ったものです（件数や表示は日々変わります）。

## なぜ作るのか

出没情報は各都道府県が公開していますが、**形式が県ごとに完全に別物**です。
CKAN の CSV、ArcGIS の Survey123、Google マイマップ、Excel、そして PDF。
環境省がまとめている全国値も PDF のみで、**全国の点データはどこにも存在しません**。

集約した商用サービスは複数ありますが、いずれもクローズドです。
研究・自治体・住民・農業関係者が自由に使える**開いた土台**が無いので、それを作ります。

## いま取れているもの

39 の公開元から **約 98,000 件**を取得できています（うち座標つき 約 93,000 件。2026-11-11 時点）。
件数は毎日変わります。最新の数は [`data/summary.json`](data/summary.json) の `records_published`（収録数）と、出典ごとの `records` を見てください。
**石川県はカタログ経由と Google マイマップ経由の 2 本を取得しているので、この数字では同じ出没を二重に数えています**（`data/` に収録するのはカタログ経由だけです）。
このうち **約 56,500 件**を `data/` に収録しています。差は、**公開元の規約で再配布が
許されていない出典を収録していない**ためです（アダプタは同梱しているので手元では取得できます）。

| 出典 | 形式 | 件数 | 収録 |
|---|---|---:|---|
| 秋田県 クマダス | CKAN CSV | 24,757 | ✅ |
| 京都府 クマ目撃情報 | BODIK CSV | 10,225 | ✅ |
| 新潟県（現行フォーム） | ArcGIS Survey123 | 4,228 | — |
| 新潟県（2017〜の過去分） | ArcGIS | 12,656 | — |
| 福島県 クマ目撃マップ | ArcGIS | 4,569 | — |
| 石川県 クマ出没データ | 県の CKAN の CSV | 2,701 | ✅（2026-08-29 時点で凍結） |
| 石川県（別経路） | Google マイマップ | 3,659 | — |
| 石川県 金沢市 ツキノワグマ目撃痕跡（座標なし） | 県の CKAN の CSV | 754 | ✅（2026-08-29 時点で凍結） |
| 石川県 金沢市 イノシシ出没（座標なし） | 県の CKAN の CSV | 69 | ✅（2026-08-29 時点で凍結） |
| 石川県 金沢市 サル出没（座標なし） | 県の CKAN の CSV | 46 | ✅（2026-08-29 時点で凍結） |
| 宮城県 | Google マイマップ | 3,535 | — |
| 群馬県 | ArcGIS Survey123 | 1,851 | — |
| 山形県 | CSV | 943 | — |
| 静岡県（2 地図） | Google マイマップ | 531 | — |
| 埼玉県 | ArcGIS Survey123 | 435 | — |
| 富山県 クマっぷ | ArcGIS Survey123 | 4,654 | — |
| 三重県 | ArcGIS | 145 | — |
| 北海道 札幌市 ヒグマ出没情報 | 市の CKAN の CSV（2017〜） | 1,568 | ✅ |
| 北海道 室蘭市 | ArcGIS Survey123 | 15 | ✅ |
| 北海道 登別市 | ArcGIS | 72 | — |
| 北海道 石狩市 | ArcGIS | 223 | ✅ |
| 北海道 上砂川町 | BODIK（CKAN） | 105 | ✅ |
| 山口県 熊の目撃情報（県警察認知） | 県独自 CKAN の CSV | 1,314 | ✅ |
| 長野県（月別 PDF・座標なし） | PDF | 3,764 | — |
| 山梨県 ツキノワグマ出没・目撃情報（やまなしデータプラットフォーム、令和2〜8年度） | CKAN の CSV | 1,494 | ✅ |
| 山梨県（年度別 PDF・座標なし、平成28〜令和8年度） | PDF（座標つき抽出） | 2,183 | — |
| 長野県 岡谷市（全獣種） | ArcGIS | 270 | — |
| 新潟県 柏崎市 イノシシ目撃情報（2020〜） | ArcGIS（年度別 7 レイヤ） | 795 | ✅ |
| 福岡県 目撃・被害情報 | ArcGIS Survey123 | 1,559 | — |
| 福島県 会津若松市 獣マップ | ArcGIS | 824 | — |
| 山梨県 都留市 クマ目撃情報 | ArcGIS Survey123 | 76 | — |
| 東京都 ツキノワグマ目撃等情報（TOKYOくまっぷ） | 都の CKAN の CSV（市町村名なし） | 996 | ✅ |
| 宮城県 仙台市 クマ出没情報（令和2〜8年度） | G空間情報センターの CSV | 2,604 | ✅ |
| 宮城県 令和8年度クマ目撃等情報（座標なし） | Excel | 1,404 | ✅ |
| 新潟県 長岡市 クマ出没情報（平成26・27年度） | 市のオープンデータ CSV | 166 | ✅ |
| 北海道 森町 ヒグマ出没状況（2018 年） | G空間情報センターの CSV | 53 | ✅ |
| 岐阜県 クママップ（過去、平成26〜令和7年度） | 県の CKAN の Shapefile・CSV | 6,946 | ✅ |
| 静岡県 裾野市 クマ出没情報地図 | kViewer の公開 API（JSON） | 17 | ✅ |
| 宮城県 白石市 ニホンザル出没状況 | 県・市町村共同ポータルの CSV | 117 | ✅ |

## まだ取れていないもの

**クマが生息する 40 都道府県のうち、点データを機械可読で出しているのは 14 です。**
残る府県は PDF か HTML の表だけで公開しています。

PDF は **1 本ずつ中身が違います**。実際に落として測ったところ、岩手・秋田・青森・
茨城・島根・和歌山・兵庫のものは**月別の集計表や注意喚起**で、1 件ずつの記録では
ありませんでした。1 行 1 件の一覧だったのは長野県と山梨県です。

長野県ぶんは `pdf` アダプタで読めます（2026-11-23 取得、表のある 20 本の月別 PDF から 3,764 件）。
**ただし PDF に座標が無いので `lat`/`lon` は空で、市町村名までしか分かりません。**
山梨県はセルが複数行に折り返す様式で、桁揃えのテキストからは読めません。
`pdf_bbox` アダプタが `pdftotext -bbox-layout` の語の座標から行と列を組み直します
（同日取得、11 本の年度別 PDF から 2,183 件、すべて日付つき）。列の位置は 1 ページ目の値の並びから学び、
以降のページでも同じ位置を使います。ページごとに作り直すと値の欠けたページで 1 列ずれ、
見出し行から作ると 1 件目の折り返し本文を巻き込みました（どちらも実際に起きました）。

件数はここでの「1 件」＝PDF の表の 1 行で、前の PDF に同じ記録があるものだけを除いています。
PDF の読みは、読み手とは別の手段で検算しています。

- テキスト層（`pdftotext -layout`）で行の頭に日付がある行を PDF ごとに数え、読めた件数と突き合わせます。
  食い違う PDF は推測で混ぜずに保留し、`summary.json` の `pdf_files` に残します。
- 2026-11-23 の時点で、表のある 31 本はすべて件数が一致しました。
- 山梨県は、表の通し番号（№）に欠けも重なりもないことも確かめました。
  また、同じ内容の CSV 版（やまなしデータプラットフォーム）と年度ごとの件数を比べると、
  令和2〜6年度の 5 年度で一致しました。令和7年度は PDF が 1 件多く（352 件と 351 件。PDF の № は 1〜352 で欠けが無い）、
  令和8年度は版が違うため比べていません（CSV は 2026-10-20 まで、PDF は 2026-11-20 公表）。

この検算で、それまで黙って起きていた取りこぼしが見つかりました。

- 表のある 12 本が 0 件になっていました。長野県の 6 本は、日付が 3 つ目の欄にある様式（令和7年度前半）か、
  日付と市町村が空白 1 つでつながる様式でした。山梨県の 6 本（平成31〜令和6年度）は日付が西暦でした。
- 中央揃えの長い日付が前の欄に入り、何十件もが 1 行に潰れていました。
- 同じ PDF の中の別の記録を重複として畳んでいました。

### 県のページを見るだけでは足りない

富山県は県のページからは PDF しか辿れませんが、**ArcGIS Online を横断検索すると
公開の Survey123 レイヤが見つかり、4,614 件が取れました**。三重県・岡谷市も同じ経路です。
「PDF しか無い」と判定した県も、配信基盤の側から探すと出てくることがあります。
福島県（4,491 件）も同じ経路で見つかり、**県の公式ページのダッシュボードが同じレイヤを
参照していること**を確認して出典を確定しました。

検索するときは **語をひとつだけ**にしてください。`"福島 クマ"` のように県名を足すと
AND で絞られ、実際に存在するレイヤが返ってきません（この掃き方で一度取りこぼしました）。

2026-11-02 の掃き直しでは、**新潟県柏崎市のイノシシ目撃情報**（年度別 7 レイヤ・CC BY と明記）を見つけて収録し、
福岡県・会津若松市・都留市も取得できるようにしました（規約が確認できないので収録はしていません）。
福岡県は `mokugeki`（ローマ字）でしか出てこず、岡谷市は `choujyu` で全獣種の公開ビューが見つかりました。
`クマ` `bear` のような語は 1,000 件の上限で切れるので、ローマ字や「鳥獣」「目撃」も試してください。

2026-12-02 にも、ArcGIS Online（32 語）と CKAN 系のカタログ（BODIK・G空間情報センター・e-Gov データポータル）で掃き直しました。
新しく見つかったものは、収録済みの出典と同じデータ、規約が確認できない出典の別レイヤ、件数の少ない出典不明のレイヤ、
投稿フォームそのもの（報告者の入力欄を含む）のいずれかで、新たに収録できるものはありませんでした。

### 実行元によって届かない公開元がある

同じ URL でも、**どこから取りに行くかで結果が変わります**。

- **石川県のカタログ（`ckan.opendata.pref.ishikawa.lg.jp`）は GitHub のランナーから 403**
  になります。User-Agent を変えてもトップページごと拒否されるので、IP による遮断です
  （応答は `server: awselb/2.0`）。配布元が拒否している取得はしないので、カタログ経由の 4 出典
  （石川県のクマ、金沢市のクマ・イノシシ・サル）は**凍結**しています。2026-08-29 に取得した内容のまま据え置き、
  日次では取りに行きません（`sources.json` の `frozen`、`summary.json` にも出ます）。
- **山梨県のサイト（`www.pref.yamanashi.jp`）は GitHub のランナーから接続タイムアウト**します。収録している CSV は別のドメインのカタログ（`catalog.dataplatform-yamanashi.jp`）から取ります。
- **倉敷市と埼玉県のオープンデータの配布元は、GitHub のランナーからの取得を 403 で拒否**します。
  配布元が拒否している取得はしないので、この 2 つは収録していません（ライセンス上は再配布できます）。
- 山口県のカタログは**旧式の TLS しか持たない**ため、ランナーの既定の暗号方針では
  サーバ側が接続を拒否します（暗号の要求だけを緩めて取得しています。証明書の検証は緩めません）。

そのため、**収録している出典が取得できなかった回は、前回のデータをそのまま残します**。
1 つの公開元が届かないだけで、収録済みの数千件が消えるほうが害が大きいからです。
取得は通っても、前回の半分未満しか取れなかった回（カタログが 0 件を返した、年度別のファイルが 1 本取れなかった等）も、
取得できなかった回と同じに扱って据え置きます。
据え置いたことは `data/summary.json` の `reused_previous` と実行ログに必ず出ます。出典ごとに
最後に取れた日時（`last_success_at`）と、取れなくなった日時（`failing_since`）も記録し、
7 日以上続いた出典は実行ログに「要確認」として一覧にします。

`summary.json` の出典ごとの記録には、取得の条件と取り込まなかった行も載せます。

- `fetched_urls` — その回に実際に取りに行った URL と、公開元が返した更新日時（`last_modified`、返す所だけ）。
  取得日や版の違う件数どうしを比べないための控えです。
- `fetched_rows` — 公開元から読めた行数（空行は含めない）。
- `dropped` — 取り込まなかった行の数と理由。`duplicate`（同じ記録と見なして畳んだ）、
  `missing_<列>`（その列が無い行は記録でないと設定した出典）、`kml_parse_error`（地点が読めない）、
  `hidden_by_config`（設定で除いた行）。
- `unparsed` — 行は残したが値を読めず空にした数。`date`（日付の列に値はあるが解釈できない）、
  `coords_out_of_range`（緯度経度が日本の範囲外）。
- `pdf_files` — PDF から表を読む出典だけ。PDF ごとに、テキスト層（`pdftotext -layout`）で
  行の頭に日付がある行を数えた件数（`expected`）と、表として読めた件数（`rows`）、判定（`status`）。
  `ok` は件数が合った（差が 2 件か 2% 以内）、`no_table` は表の無い PDF（地図など）、
  `held` は食い違ったので読んだ行を使わず保留した（`dropped` の `pdf_file_held` に件数）、
  `not_pdf` / `unreadable` は PDF が取れない・読めない。どの行が正しいか分からない PDF は推測で混ぜない。
  重なって載る月次の PDF は、前の PDF にあった記録だけを `duplicate_across_pdfs` として除く。

読めた行がすべて取り込めなかった回は、列の対応が外れたなど取り込みの側の故障とみなし、
取得できなかった回と同じに扱います（0 件で更新しません）。

### 重複について

新潟県は現行フォーム（2025 年度〜）と過去分（2017 年〜）の 2 レイヤがあり、**期間が重なる
ぶんは同じ出没が二重に入っています**。どちらも収録対象外なので `data/` には影響しませんが、
手元で両方を使うときは突き合わせが要ります。

## 地図

`docs/` に MapLibre GL JS の地図ページを置いています（GitHub Pages で公開）。
背景は**地理院タイル**（淡色地図・地図・シームレス空中写真）と
**NASA EOSDIS GIBS の VIIRS 前日画像**で、どちらも鍵が要りません。
獣種・区分・年で絞り込め、点をクリックすると状況と出典が出ます。

「立体（3D）」（URL に `?view=3d` を付けると最初から立体）では次のように描きます。

- **引いた時（倍率 12 未満）**: 点を六角形のマスに分け、マスごとの件数（`data/sightings.csv` の 1 行 = 1 件。座標の無い行は除く）を柱の高さに比例させます。
  色は獣種の内訳の積み上げです。マスの大きさと高さの基準は倍率ごとに変わるので、**違う倍率どうしで柱の高さは比べられません**。
  出典ごとに記録している期間や獣種も違うため、柱の高低はそのまま地域ごとの出没の多さではありません。
- **近づいた時（倍率 12 以上）**: 地理院の標高タイル（`dem_png`）で地形を起こし、1 件ずつピンを立てます。ピンの高さに意味はありません。

地形はどの倍率でも起こし、斜面に陰影を付けます。高低差は近くで 1.5 倍、引くほど強く（全国表示で約 11 倍）描くので、山の険しさは実際より大きく見えます。
どの柱にも同じ高さの低い台を付けています（件数の少ない柱が斜面に埋もれないように）。件数に比例するのは台から上です。

ダークモードの背景は、地理院タイルの明暗を表示時に反転したものです。

**収録しているのは 21 出典**で、うち**座標を持つ 17 出典が地図に出ます**
（秋田・京都・山口・石川・東京・岐阜・山梨・札幌市・室蘭市・石狩市・上砂川町・森町・仙台市・柏崎市・長岡市・裾野市・白石市。金沢市の 3 出典と宮城県の令和8年度分は町名・地区名までで座標がありません）。
他県はデータを載せていないので、その範囲を拡大しても点は出ません。
ライブラリと字形は同梱してあり（`docs/vendor/`）、外部 CDN には依存しません。
表示すべき出典は [`docs/THIRD-PARTY-NOTICES.txt`](docs/THIRD-PARTY-NOTICES.txt) にまとめています。

```bash
python3 build_map.py            # docs/data/sightings.min.geojson を作り直す
python3 -m http.server -d docs  # 手元で見る
```

## 使い方

```bash
python3 collect.py                    # 全出典を取得して data/ を作り直す
python3 collect.py --only akita-kumadas
python3 collect.py --no-write         # 取得と品質確認だけ
python3 validate.py                   # 生成物の検算
```

依存は `requests` と `openpyxl` だけです。

### 変更前と変更後を同じ入力で比べる（shadow.py）

取得・正規化のコードを変える PR では、ワークフロー `shadow` が変更前（PR の base）と変更後のコードに
同じ取得結果を読ませて比べます。テストが通っても、実データで振る舞いが同じとは限らないためです
（Anthropic が Messages API を Rust に移したときの確かめ方を借りました）。

- 公開元へは 1 回だけ取りに行きます。HTTP の応答を控え、2 回目の実行はその控えを返すので、
  日によって中身が変わる揺れが入らず、公開元にも余計な負担を掛けません。
- 取得行数 → 除外（理由別）→ 読めず（理由別）→ 件数 → id → 列の値、の順に比べ、最初にずれた段を示します。
- 出すのは「どの出典の・どの段が・何件」だけです。列の値は短いハッシュにしてから比べ、地名などの中身は
  ログにも Summary にも出しません。控えた応答は成果物として上げません。
- 違いがあっても失敗にはしません（意図した変更も違いとして出るため）。意図どおりかを PR で確かめます。

```bash
python3 shadow.py run --code . --cache /tmp/c --out new.json --only nagano-bear-pdf
git worktree add /tmp/base origin/main
python3 shadow.py run --code /tmp/base --cache /tmp/c --out old.json --only nagano-bear-pdf
python3 shadow.py compare old.json new.json
```

## Kaggle への公開（保留中）

**オーナーの判断で保留しています。** 仕組みだけ用意してあり、下の変数を設定しない限り動きません。

日次実行（`.github/workflows/collect.yml`）の最後に、`data/` と同じものを Kaggle に上げる仕組みです。
`build_kaggle.py` が `_kaggle/` に一式（`sightings.csv`・`sightings.geojson`・出典ごとの帰属表示
`attribution.csv`・`summary.json`・説明文）を作り、`kaggle_published.py` が Kaggle の最新版と
`data/` の最新 commit を突き合わせて、違っていれば新しい版を出します。
データセットがまだ無ければ公開で新規作成します。

動かすには、リポジトリに次を設定します（未設定なら Kaggle の手順は飛ばされます）。

- Secrets: `KAGGLE_USERNAME`（`yasunorim`）と `KAGGLE_KEY`
- Variables: `KAGGLE_PUBLISH` = `true`

手動実行（Run workflow）で `publish` を付けると、変化が無くても今のデータで版を出します。

## スキーマ

| 列 | 意味 |
|---|---|
| `id` | `<出典 id>:<公開元の ID または行番号>`。年度ごとのファイルに分かれた出典は `<出典 id>:<ファイル・データセット>:<行番号>` で、ほかの年度の行が増えても変わらない |
| `pref_code` / `pref` | 都道府県コード（JIS）/ 名称 |
| `occurred_at` | ISO8601。時刻つきは日本時間の時差つき（`YYYY-MM-DDThh:mm:ss+09:00`）。時刻が公開されていない出典は `YYYY-MM-DD` |
| `species` / `species_label` | `tsukinowaguma` `higuma` `inoshishi` `shika` `saru` `kamoshika` `bear` `unknown` |
| `category` / `category_raw` | `sighting` `trace` `damage` `injury` `capture` `unknown` と、公開元の原文 |
| `count` | 頭数（公開されていれば） |
| `municipality` / `place` | 市町村 / 地名・場所 |
| `lat` / `lon` | WGS84 |
| `note` | 公開元が書いている状況の説明 |
| `source_id` / `source_page` / `license` / `attribution` | 出典の追跡用 |

### 正規化で置いた仮定

黙って推測せず、ここに書き出します。

- **年の無い日付**: 宮城県の地図には「10月18日」のように年が無い点が 2,600 件あります。
  `sources.json` の `fiscal_year` を使い、**4 月以降はその年度、3 月以前は翌暦年**として補完します。
- **米国式の日付**: Google マイマップの書き出しは `10/23/2025` の形になります。
  日本の自治体データに 日/月/年 表記は観測されていないため、**月始まり**で解釈します。
- **獣種が列に無い出典**: 出典が単一の獣種しか扱っていない場合のみ、`species_default` で補います
  （北海道はヒグマ、本州の各県はツキノワグマ）。列がある出典は列を優先します。
  列に「クマ」としか無い出典は、`bear`（クマ・種不明）のまま残します。
- **区分が列に無い出典**: 目撃・出没の一覧として公開されていて区分の列が無い出典は、`category_default` で
  `sighting`（目撃・出没）とします。「糞」「足跡」のように痕跡と読める値は、列から痕跡と判定します。
  獣種名（「ヒグマ」「熊らしき動物」）が入った列しか無い出典（石狩市・室蘭市）もこの扱いです。
- **午前・午後つきの時刻**: 「午後3時30分」は 15:30、「午前12時10分」は 0:10 と読みます。
- **ArcGIS の日付だけの値**: 時刻が別の列にある出典では、日付列の値が日本時間 0:00 か UTC 0:00（日本時間 9:00）なら
  日付だけの値とみなし、別列の時刻と組み合わせます。
- **月・日だけの日付**: 宮城県の令和8年度の表は月・日・時刻が別の列で年がありません。年度（2026）から、4 月以降は 2026 年、3 月以前は 2027 年とします。
- **東京都の区分**: `Witness` は目撃、`Filming`（カメラでの撮影）も目撃、`trace` は痕跡、`capture` は捕獲とします。
- **岐阜県の座標**: 令和2年度以降の Shapefile には座標系の定義（.prj）がありません。値は平面直角座標で、
  岐阜県に割り当てられた第 VII 系として緯度経度に変換しています。変換後の点の市町村ごとの中央値は、
  緯度経度で公開されている令和元年度の点と数 km 以内で一致しました（高山市・飛騨市は 0.6km）。
  年は表に無いので、リソース名の年度から補います。
- **個人の氏名**: 原文を残す列（市町村・場所・状況・区分の原文・獣種の原文）に人名が含まれる場合に備え、
  「○○氏」「○○宅」「○○さん宅」「○○さんが目撃」「「○○」さんという方」の形の氏名は
  `（個人名）` に置き換えて収録します。人に関する列（通報者・入力者など）は取り込みません。
  「農区長○○氏」のような肩書きは残し、氏名だけを伏せます。「目撃者宅」「帰宅」「藩主佐竹氏」のような一般語・歴史上の人物は
  置き換えません。迷う語は伏せる側に倒します。電話番号（全角数字を含む）・メールアドレスも伏せます。形の決まっていない書き方は取りこぼす可能性があります。
  `validate.py` は伏せ残しを検出すると失敗します。
- **単位つきの頭数**: 「2頭」「約3頭」は数として読みます。「2～3頭」「10頭以上」「数頭程度」のような幅のある書き方と「不明」は空にします。
- **判定できなかった値は捨てません**。`category_raw` に原文が残ります。

## ライセンス

- **コード**: MIT
- **データ**: 各出典のデータを**加工して作成**しています（列の統一・日付や区分の正規化・個人名の置き換え）。出典ごとにライセンスが異なります。収録しているのは CC BY（4.0 / 2.1 JP / 版の記載なし）、
  公共データ利用規約（PDL1.0、CC BY 4.0 互換）、宮城県の「出典を明記することを条件に…二次利用が可能」のいずれかで、
  `attribution` 列に表示すべき出典元が入っています。詳細と根拠は [`docs/licenses.md`](docs/licenses.md)。

公開元から「収録しないでほしい」という指摘があれば、**その出典を直ちに外します**。issue でお知らせください。

## 出典を追加するには

1. `sources.json` にエントリを足す（`adapter` は `csv` / `xlsx` / `arcgis` / `kml` /
   `pdf` / `pdf_bbox` / `bodik` / `ckan` / `ckan_shp` / `kviewer`）
2. `python3 collect.py --only <あなたの id> --no-write` で列の当たりを確認
3. 規約ページを実際に読み、`docs/licenses.md` に引用つきで判定を書く
4. `python3 validate.py` が通ることを確認して PR

新しい公開形式に当たったら `collectors/adapters.py` にアダプタを足してください。
