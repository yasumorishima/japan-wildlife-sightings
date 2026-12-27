/* 全国 鳥獣出没マップ
   背景は地理院タイルと NASA GIBS（どちらも鍵不要）。点は収録対象の出没情報。 */

// 色は、どの 2 つを並べても見分けられる組を計算で選んだもの（OKLab の色差 ×100 が、普通の見え方で 15 以上、
// 赤緑の色覚の違い（1 型・2 型）で 8 以上）。1 つ変えるとほかと近づくことがあるので、変える時は全組み合わせを測り直す
const SPECIES = [
  ["tsukinowaguma", "ツキノワグマ", "#ef4444"],
  ["higuma", "ヒグマ", "#1e40af"],
  ["bear", "クマ（種不明）", "#5e1608"],
  ["inoshishi", "イノシシ", "#f59e0b"],
  ["shika", "ニホンジカ", "#10b981"],
  ["kamoshika", "カモシカ", "#0ea5e9"],
  ["saru", "ニホンザル", "#8b5cf6"],
  ["unknown", "その他・不明", "#64748b"],
];
const CATEGORY = [
  ["sighting", "目撃・出没"], ["trace", "足あと・ふんなどの痕跡"], ["damage", "被害"],
  ["injury", "人がけがをした被害"], ["capture", "捕獲"], ["unknown", "不明"],
];

const getJson = async url => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(url + " " + res.status);
  return res.json();
};
// 全期間のデータは大きい（gzip で約 2MB）ので、年を切り替えた時に初めて読む
let allData = null;
const loadAll = () => allData ??= getJson("data/sightings.min.geojson").catch(e => { allData = null; throw e; });
// 最初に出す 1 年分だけの小さいファイル（build_map.py が年を選んで作る）。背景地図を待たずに読み始める
const loading = getJson("data/first.min.geojson").catch(loadAll);

function showLoading(failed) {
  document.getElementById("count").textContent = failed ? "—" : "…";
  document.getElementById("period").textContent = failed ? "読み込めませんでした。ページを再読み込みしてください" : "読み込み中";
  document.getElementById("latest").textContent = "";
}
loading.catch(() => showLoading(true));

// 昨日の日付（GIBS の日次タイルは当日ぶんが揃っていないことがある）
const gibsDate = new Date(Date.now() - 864e5).toISOString().slice(0, 10);

const GSI = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>';
const NASA = 'NASA EOSDIS GIBS / VIIRS';

const BASES = {
  pale:  { label: "淡色地図", attribution: GSI, maxzoom: 18,
           tiles: ["https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png"] },
  std:   { label: "地図", attribution: GSI, maxzoom: 18,
           tiles: ["https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png"] },
  photo: { label: "空中写真", attribution: GSI, maxzoom: 18,
           tiles: ["https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg"] },
  sat:   { label: "衛星（前日）", attribution: NASA, maxzoom: 9,
           tiles: ["https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/" +
                   "VIIRS_SNPP_CorrectedReflectance_TrueColor/default/" + gibsDate +
                   "/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg"] },
};

const state = {
  base: "pale",
  species: new Set(SPECIES.map(s => s[0])),
  category: new Set(CATEGORY.map(c => c[0])),
  year: "",
  mode: new URLSearchParams(location.search).get("view") === "3d" ? "3d" : "2d",
};

const $ = id => document.getElementById(id);
const phone = matchMedia("(max-width:760px)");
const num = n => n.toLocaleString("ja-JP");

// 全国が画面に入る倍率（狭い画面では引く）
const nation = () => {
  const { clientWidth: w, clientHeight: h } = $("map");
  // 経度 17.5 度・緯度 30.5〜45.8 度（メルカトルの座標で 0.0555）が入る倍率
  const fit = Math.log2(Math.min((w - 40) / (17.5 / 360 * 512), (h - 40) / (0.0555 * 512)));
  return { center: [137.6, 38], zoom: Math.min(4.9, Math.max(3.4, fit || 0)) };
};

// WebGL が使えないブラウザでは地図を作れない。その時も、件数と「載っている地域」は出す
const map = (() => {
  try {
    return new maplibregl.Map({
      container: "map",
      style: {
        version: 8,
        // クラスタの数字を描くのに字形が要る。外部 CDN に貼らず 1 ファイルだけ同梱している。
        glyphs: "vendor/fonts/{fontstack}/{range}.pbf",
        sources: {},
        layers: [{ id: "bg", type: "background", paint: { "background-color": "#eef2f6" } }],
      },
      ...nation(),
      maxZoom: 17,
      maxPitch: 70,
      hash: true,
      canvasContextAttributes: { antialias: true },
    });
  } catch (e) {
    console.warn(e);
    return null;
  }
})();
if (map) {
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120 }), "bottom-right");
  map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: false }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
  // 狭い画面では、地図を回した時だけ方位のボタンを出す（押すと元の向きに戻る）
  const turned = () => document.body.classList.toggle("turned", map.getBearing() !== 0 || map.getPitch() !== 0);
  map.on("rotateend", turned);
  map.on("pitchend", turned);
} else {
  $("nomap").hidden = false;
  document.body.classList.add("no-map");
}

let styled = false;   // 地図の用意ができる前に押されたら、値だけ覚えておく
function setBase(key) {
  state.base = key;
  document.querySelectorAll("#bases button").forEach(el => {
    el.setAttribute("aria-pressed", String(el.dataset.key === key));
  });
  if (!styled) return;
  for (const k of Object.keys(BASES)) {
    if (map.getLayer("base-" + k)) map.removeLayer("base-" + k);
    if (map.getSource("base-" + k)) map.removeSource("base-" + k);
  }
  const b = BASES[key];
  map.addSource("base-" + key, {
    type: "raster", tiles: b.tiles, tileSize: 256, maxzoom: b.maxzoom, attribution: b.attribution,
  });
  const before = ["hillshade", "clusters", "columns"].find(id => map.getLayer(id));
  map.addLayer({ id: "base-" + key, type: "raster", source: "base-" + key, paint: basePaint(key) }, before);
  applySpeciesColors();
}

// 一覧に無い獣種は「その他・不明」として絞り込む（チェックを触ると消えて戻らないのを防ぐ）
const KNOWN_SPECIES = new Set(SPECIES.map(s => s[0]));
const speciesKey = s => (KNOWN_SPECIES.has(s) ? s : "unknown");

function applyFilter() {
  if (!window.__all) return;
  // 選んだ年のデータがまだ来ていない（1 年分だけのまま絞ると 0 件に見えてしまう）
  if (state.loadedYear && state.year !== state.loadedYear) return;
  const sp = state.species, ca = state.category, yr = state.year;
  const ofYear = window.__all.features.filter(ft => !yr || ft.properties.d.slice(0, 4) === yr);
  const feats = ofYear.filter(({ properties: p }) => sp.has(speciesKey(p.s)) && ca.has(p.c));
  state.feats = feats;
  $("count").textContent = $("count2").textContent = num(feats.length);
  // 年の初めは前の年を出すので、いつの記録を見ているのかを必ず書く
  $("period").textContent = `件（${yr ? yr + "年" : "すべての年"}）`;
  const latest = feats.reduce((a, ft) => (ft.properties.d > a ? ft.properties.d : a), "");
  $("latest").textContent = latest ? `最新の記録は${yr ? dayOf(latest) : latest.slice(0, 4) + "年" + dayOf(latest)}` : "";
  updateCounts(ofYear);
  updateJumps(feats);
  if (!map || !map.getSource("sightings")) return;
  closeCard();
  map.getSource("sightings").setData({ type: "FeatureCollection", features: feats });
  columns.level = null;
  updateColumns();
}

const dayOf = d => `${+d.slice(5, 7)}月${+d.slice(8, 10)}日`;

// 動物・記録の種類ごとの件数。その年に 1 件も無いものは行を出さない
function updateCounts(ofYear) {
  const tally = pick => {
    const n = {};
    for (const { properties: p } of ofYear) { const k = pick(p); if (k) n[k] = (n[k] || 0) + 1; }
    return n;
  };
  const all = { species: tally(p => speciesKey(p.s)), category: tally(p => p.c) };
  // 件数は、もう一方の絞り込みに合わせる（被害だけを選ぶと、動物の右は被害の件数になる）
  const now = {
    species: tally(p => state.category.has(p.c) && speciesKey(p.s)),
    category: tally(p => state.species.has(speciesKey(p.s)) && p.c),
  };
  const top = Math.max(1, ...Object.values(now.species));
  for (const kind of ["species", "category"]) {
    const rows = [...document.querySelectorAll(`#${kind} label`)];
    for (const row of rows) {
      const n = now[kind][row.dataset.key] || 0;
      row.hidden = !all[kind][row.dataset.key];
      row.style.display = row.hidden ? "none" : "";
      row.querySelector(".num").textContent = num(n);
      const bar = row.querySelector(".bar i");
      if (bar) { bar.style.width = n / top * 100 + "%"; bar.style.minWidth = n ? "" : "0"; }
    }
    // 件数の多い順に並べる
    if (kind === "species") {
      rows.sort((a, b) => (all.species[b.dataset.key] || 0) - (all.species[a.dataset.key] || 0))
        .forEach(row => row.parentNode.appendChild(row));
    }
  }
  const off = CATEGORY.filter(([k]) => all.category[k] && !state.category.has(k)).length;
  $("category-note").textContent = off ? "一部だけ" : "すべて";
}

// 記録の出どころが市町村ならその名前、県ならその県名（帰属表示が「…、裾野市」のような形のこともある）
const areaOf = p => (/^(?:.*、)?([^、（）]+[市町村])$/.exec(p.a || "") || [null, p.p])[1];

// 記録のある地域だけを、件数の多い順に回れるようにする（ほかの県はデータが無く、白紙に見えるため）
function updateJumps(feats) {
  const prefs = new Map();
  for (const ft of feats) {
    const p = ft.properties;
    let g = prefs.get(p.p);
    if (!g) prefs.set(p.p, g = { n: 0, areas: {}, lon: [], lat: [] });
    g.n++;
    g.areas[areaOf(p)] = (g.areas[areaOf(p)] || 0) + 1;
    g.lon.push(ft.geometry.coordinates[0]);
    g.lat.push(ft.geometry.coordinates[1]);
  }
  const chip = (label, n, go) => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `${escapeHtml(label)} <span class="num">${num(n)}</span>`;
    b.addEventListener("click", go);
    return b;
  };
  const chips = [chip("全国", feats.length, () => {
    closeCard();
    if (map) map.easeTo({ ...nation(), duration: 900 });
  })];
  for (const [pref, g] of [...prefs].sort((a, b) => b[1].n - a[1].n)) {
    const names = Object.entries(g.areas).sort((a, b) => b[1] - a[1]).map(([k]) => k);
    const label = names.includes(pref) ? pref
      : names.length < 3 ? names.join("・") : names[0] + "など";
    // 位置の誤りで 1 件だけ遠くにあることがあるので、端の 1% は範囲に入れない
    const range = v => { v.sort((a, b) => a - b); const k = Math.floor(v.length / 100); return [v[k], v[v.length - 1 - k]]; };
    const [w, e] = range(g.lon), [s, n] = range(g.lat);
    chips.push(chip(label, g.n, () => {
      closeCard();
      if (map) map.fitBounds([[w, s], [e, n]], {
        padding: phone.matches ? { top: 76, bottom: 30, left: 30, right: 30 } : 60,
        maxZoom: 10.5, duration: 900, pitch: map.getPitch(), bearing: map.getBearing(),
      });
    }));
  }
  $("jumps").replaceChildren(...chips);
}

/* ---- 立体表示 ----
   引いた時は、六角形のマスごとの件数を柱の高さにする（色は獣種の内訳を積み上げたもの）。
   COLUMN_MAX_ZOOM より近づいたら柱をやめ、標高を付けた地形の上に 1 件ずつの細いピンを立てる。
   平面の時と同じ丸い点を使わないのは、地形のわずかな凹凸で「隠れている」と判定されて薄くなるため。 */

const COLUMN_MAX_ZOOM = 12;   // 点のまとまり（clusterMaxZoom: 11）がほどける倍率と合わせる
const HEX_PX = 6;             // マスの半径（倍率の整数部での画面上の大きさ）
const COLUMN_PX = 150;        // いちばん高い柱の高さ（同上）
const FOOT_PX = 5;            // 全部の柱に付ける同じ高さの台。少ない所の柱が斜面に埋もれて見えなくなるのを防ぐ
const PIN_PX = [3.5, 34];     // ピンの半径と高さ（同上）
const EARTH_M = 40075016.686;
// 高低差の強調。近くでは 1.5 倍。引くほど山は画面上で小さくなるので、倍率 1 段ごとに強めて起伏が見えるようにする
const terrainScale = level => Math.round(1.5 * 2 ** (0.36 * Math.max(0, 12 - level)) * 10) / 10;
const columns = { level: null, cells: new Map() };

// 地理院の標高タイル。標高 = (R×65536 + G×256 + B) × 0.01m。R が 128 以上は「値なし」か負の標高で、
// そのまま読むと海が 8 万 m の壁になるため 0m に置き換える。海だけの所はタイル自体が無い（404）。
maplibregl.addProtocol("gsidem", async (params, abort) => {
  const res = await fetch(params.url.replace("gsidem://", "https://"), { signal: abort.signal });
  if (!res.ok && res.status !== 404) throw new Error("標高タイル " + res.status);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 256, 256);
  if (res.ok) {
    ctx.drawImage(await createImageBitmap(await res.blob(), { colorSpaceConversion: "none" }), 0, 0);
    const img = ctx.getImageData(0, 0, 256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      if (img.data[i] >= 128) img.data[i] = img.data[i + 1] = img.data[i + 2] = 0;
    }
    ctx.putImageData(img, 0, 0);
  }
  return { data: await createImageBitmap(canvas) };
});

const mercX = lon => (lon + 180) / 360;
const mercY = lat => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2;
const lonOf = x => x * 360 - 180;
const latOf = y => Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180 / Math.PI;

// 点を六角形のマスに分ける。r はマスの半径（メルカトルの 0〜1 の座標）
function hexCells(feats, r) {
  const dx = r * Math.sqrt(3), dy = r * 1.5, cells = new Map();
  for (const ft of feats) {
    const [lon, lat] = ft.geometry.coordinates;
    const x = mercX(lon), y = mercY(lat);
    // 近い 2 段のうち、中心が近いほうのマスに入れる
    let best = null;
    const row0 = Math.floor(y / dy);
    for (const row of [row0, row0 + 1]) {
      const off = row & 1 ? 0.5 : 0;
      const col = Math.round(x / dx - off);
      const cx = (col + off) * dx, cy = row * dy;
      const dist = (x - cx) ** 2 + (y - cy) ** 2;
      if (!best || dist < best.dist) best = { dist, cx, cy, key: row + ":" + col };
    }
    let c = cells.get(best.key);
    if (!c) cells.set(best.key, c = { x: best.cx, y: best.cy, total: 0, species: {}, prefs: new Set(), from: "", to: "" });
    const p = ft.properties, s = speciesKey(p.s);
    c.total++;
    c.species[s] = (c.species[s] || 0) + 1;
    c.prefs.add(p.p);
    if (p.d && (!c.from || p.d < c.from)) c.from = p.d;
    if (p.d > c.to) c.to = p.d;
  }
  return cells;
}

// 中心 (x, y)・半径 r の六角形（メルカトルの 0〜1 の座標）を緯度経度の輪にする
function hexRing(x, y, r) {
  const ring = [];
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI / 3 * (i % 6) + Math.PI / 6;
    ring.push([lonOf(x + r * Math.cos(a)), latOf(y + r * Math.sin(a))]);
  }
  return ring;
}

// その緯度で、画面の 1px が何 m か
const metersPerPx = (lat, world) => EARTH_M * Math.cos(lat * Math.PI / 180) / world;

function updatePins(world) {
  map.getSource("pins").setData({ type: "FeatureCollection", features: state.feats.map(ft => {
    const [lon, lat] = ft.geometry.coordinates;
    return { type: "Feature",
      geometry: { type: "Polygon", coordinates: [hexRing(mercX(lon), mercY(lat), PIN_PX[0] / world)] },
      properties: { ...ft.properties, lon, lat, h: PIN_PX[1] * metersPerPx(lat, world) } };
  }) });
}

function updateColumns() {
  const src = map.getSource("columns");
  if (!src || state.mode !== "3d" || !state.feats) return;
  const level = Math.floor(map.getZoom());
  if (level === columns.level) return;
  columns.level = level;
  const scale = terrainScale(level);
  if ((map.getTerrain() || {}).exaggeration !== scale) map.setTerrain({ source: "dem", exaggeration: scale });
  document.getElementById("relief").textContent = scale;
  const world = 512 * 2 ** level, r = HEX_PX / world;
  document.getElementById("tallest-note").hidden = level >= COLUMN_MAX_ZOOM;
  if (level >= COLUMN_MAX_ZOOM) { updatePins(world); return; }
  const cells = columns.cells = hexCells(state.feats, r);
  let max = 0;
  for (const c of cells.values()) max = Math.max(max, c.total);
  const features = [];
  for (const [key, c] of cells) {
    const ring = hexRing(c.x, c.y, r * 0.88);
    // 高さは台の上から件数に比例させる。同じ件数が緯度によらず同じ画面上の高さになるよう、縮尺を掛ける
    const px = metersPerPx(latOf(c.y), world), unit = COLUMN_PX / max * px, foot = FOOT_PX * px;
    let base = 0;
    for (const [s] of SPECIES) {
      const n = c.species[s];
      if (!n) continue;
      features.push({ type: "Feature", geometry: { type: "Polygon", coordinates: [ring] },
        properties: { s, key, b: base ? foot + base * unit : 0, h: foot + (base + n) * unit } });
      base += n;
    }
  }
  src.setData({ type: "FeatureCollection", features });
  document.getElementById("tallest").textContent = max.toLocaleString("ja-JP");
}

function setMode(mode, move = true) {
  state.mode = mode;
  const on = mode === "3d";
  if (!map || !map.getLayer("pins")) return;
  if (!on) map.setTerrain(null);
  map.setLayoutProperty("hillshade", "visibility", on ? "visible" : "none");
  for (const id of ["clusters", "cluster-count", "points"]) map.setLayoutProperty(id, "visibility", on ? "none" : "visible");
  for (const id of ["columns", "pins"]) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  document.querySelectorAll("#modes button").forEach(el => {
    el.setAttribute("aria-pressed", String(el.dataset.mode === mode));
  });
  $("quick3d").textContent = on ? "平面で見る" : "立体で見る";
  $("note3d").hidden = !on;
  $("hint2d").hidden = on;
  closeCard();
  const url = new URL(location.href);
  on ? url.searchParams.set("view", "3d") : url.searchParams.delete("view");
  history.replaceState(history.state, "", url);
  columns.level = null;
  updateColumns();
  if (move) map.easeTo({ pitch: on ? 55 : 0, bearing: on ? -15 : 0, duration: 900 });
}

// 狭い画面で、絞り込みと「載っている地域」を画面いっぱいに開く（広い画面では左の列に出ている）
let opener = null;
function openSheet(id, from) {
  const sheet = $(id);
  opener = from;
  sheet.querySelectorAll("details").forEach(d => { d.open = true; });
  sheet.classList.add("open");
  sheet.scrollTop = 0;
  sheet.querySelector("[data-close]").focus();
}
function closeSheet() {
  const sheet = document.querySelector(".sheet.open");
  if (!sheet) return;
  sheet.classList.remove("open");
  sheet.querySelectorAll("details").forEach(d => { d.open = false; });
  if (opener) opener.focus();
  opener = null;
}
document.querySelectorAll("[data-open]").forEach(el => el.addEventListener("click", () => openSheet(el.dataset.open, el)));
document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeSheet));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (document.querySelector(".sheet.open")) closeSheet(); else closeCard();
});
phone.addEventListener("change", closeSheet);

/* 押した点・柱の説明。広い画面では地図の左下に、狭い画面では地図の下に出す */
let ring = null;
function closeCard() {
  if ($("card").hidden) return;
  $("card").hidden = true;
  document.body.classList.remove("has-card");
  if (ring) ring.remove();
  ring = null;
}
function showCard(lngLat, title, when, rows, care) {
  closeCard();
  const card = $("card");
  card.innerHTML = `<div class="card-top"><div><h2>${title}</h2><p class="when">${escapeHtml(when)}</p></div>` +
    `<button type="button" class="close" aria-label="閉じる"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>` +
    `<dl>${rows.filter(([, v]) => v).map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join("")}</dl>` +
    `<p class="care">${care}</p>`;
  card.querySelector(".close").addEventListener("click", closeCard);
  card.hidden = false;
  card.scrollTop = 0;
  document.body.classList.add("has-card");
  const el = document.createElement("div");
  el.className = "ring";
  ring = new maplibregl.Marker({ element: el }).setLngLat(lngLat).addTo(map);
  // 狭い画面では地図の大きさが変わる。広い画面では、説明に隠れる所にある時だけ動かす
  map.resize();
  if (phone.matches) { map.easeTo({ center: lngLat, duration: 300 }); return; }
  const at = map.project(lngLat), box = map.getContainer().getBoundingClientRect(), r = card.getBoundingClientRect();
  const x = at.x + box.left, y = at.y + box.top;
  if (x < r.right + 24 && y > r.top - 24) map.panBy([0, y - (r.top - 40)], { duration: 300 });
}

function buildControls(years) {
  const bases = document.getElementById("bases");
  for (const [key, b] of Object.entries(BASES)) {
    const btn = document.createElement("button");
    btn.textContent = b.label;
    btn.dataset.key = key;
    btn.setAttribute("aria-pressed", String(key === state.base));
    btn.addEventListener("click", () => setBase(key));
    bases.appendChild(btn);
  }
  document.querySelectorAll("#modes button").forEach(el => {
    el.addEventListener("click", () => setMode(el.dataset.mode));
  });
  // 動物と記録の種類。件数は updateCounts が入れる
  for (const [kind, list] of [["species", SPECIES], ["category", CATEGORY]]) {
    for (const [key, label, color] of list) {
      const l = document.createElement("label");
      l.dataset.key = key;
      l.innerHTML = `<input type="checkbox" checked value="${key}">` +
        (color ? `<span class="swatch" data-key="${key}" data-color="${color}"></span>` : "") +
        `<span class="name">${label}</span>` +
        (color ? `<span class="bar"><i class="fill" data-key="${key}" data-color="${color}"></i></span>` : "") +
        `<span class="num"></span>`;
      l.querySelector("input").addEventListener("change", e => {
        e.target.checked ? state[kind].add(key) : state[kind].delete(key);
        applyFilter();
      });
      $(kind).appendChild(l);
    }
  }
  const sel = document.getElementById("year");
  for (const y of years) {
    const o = document.createElement("option");
    o.value = y; o.textContent = y + "年";
    sel.appendChild(o);
  }
  sel.value = state.year;
  sel.addEventListener("change", async e => {
    state.year = e.target.value;
    if (state.loadedYear && state.year !== state.loadedYear) {
      showLoading();
      try {
        window.__all = await loadAll();
        state.loadedYear = null;
      } catch (err) { showLoading(true); return; }
    }
    applyFilter();
  });

  $("quick3d").addEventListener("click", () => setMode(state.mode === "3d" ? "2d" : "3d"));
  $("sample3d").addEventListener("click", () => map.easeTo({ center: [138.76, 35.50], zoom: 12.6, pitch: 65, bearing: -20, duration: 900 }));
}

// 暗い背景（ダークモード・空中写真・衛星）で使う色。書いていない獣種は明るい背景と同じ
const DARK_COLORS = { higuma: "#3b5bff", bear: "#fde4c8", kamoshika: "#22d3ee", saru: "#c084fc", unknown: "#7c8797" };
const darkBackdrop = () => isDark() || state.base === "photo" || state.base === "sat";
const speciesColor = (key, color) => (darkBackdrop() && DARK_COLORS[key]) || color;
const colorBySpecies = () => ["match", ["get", "s"],
  ...SPECIES.flatMap(([k, , c]) => [k, speciesColor(k, c)]), speciesColor("unknown", "#64748b")];

/* ---- 明るさ（自動・ライト・ダーク）----
   選んだ値は index.html の先頭のスクリプトが <html data-theme> に入れる（読み込み中に白く光らないように）。 */
const systemDark = matchMedia("(prefers-color-scheme: dark)");
function isDark() {
  const t = document.documentElement.dataset.theme;
  return t === "dark" || (t !== "light" && systemDark.matches);
}

// 地図の画像は明るい版しか無いので、描く時に明暗を反転する（色相も半周させて海を青に保つ）。写真は少し暗くするだけ
function basePaint(key) {
  if (!isDark()) return { "raster-brightness-min": 0, "raster-brightness-max": 1, "raster-hue-rotate": 0, "raster-saturation": 0 };
  return key === "pale" || key === "std"
    ? { "raster-brightness-min": 0.95, "raster-brightness-max": 0.08, "raster-hue-rotate": 180, "raster-saturation": -0.3 }
    : { "raster-brightness-min": 0, "raster-brightness-max": 0.8, "raster-hue-rotate": 0, "raster-saturation": 0 };
}

// 斜面の陰影。引くほど斜面がなだらかに読まれて薄くなるので、強めに掛ける
const hillshadePaint = () => ({
  "hillshade-exaggeration": ["interpolate", ["linear"], ["zoom"], 5, 0.9, 9, 0.6, 13, 0.35],
  "hillshade-shadow-color": isDark() ? "#000000" : "#3f4a3a",
  "hillshade-highlight-color": isDark() ? "#5f6f84" : "#ffffff",
  "hillshade-accent-color": isDark() ? "#0b0f14" : "#5b6b52",
});

// 地図・凡例・絞り込みの色をそろえて塗り直す（明るさか背景を変えた時）
function applySpeciesColors() {
  document.querySelectorAll("#species [data-color]").forEach(el => {
    el.style.background = speciesColor(el.dataset.key, el.dataset.color);
  });
  if (!map) return;
  if (map.getLayer("points")) map.setPaintProperty("points", "circle-color", colorBySpecies());
  for (const id of ["columns", "pins"]) {
    if (map.getLayer(id)) map.setPaintProperty(id, "fill-extrusion-color", colorBySpecies());
  }
}

function applyTheme() {
  const chosen = document.documentElement.dataset.theme || "auto";
  document.querySelectorAll("#themes button").forEach(el => {
    el.setAttribute("aria-pressed", String(el.dataset.theme === chosen));
  });
  if (!map) { applySpeciesColors(); return; }
  if (map.getLayer("bg")) map.setPaintProperty("bg", "background-color", isDark() ? "#141a22" : "#eef2f6");
  if (map.getLayer("base-" + state.base)) {
    for (const [k, v] of Object.entries(basePaint(state.base))) map.setPaintProperty("base-" + state.base, k, v);
  }
  if (map.getLayer("hillshade")) {
    for (const [k, v] of Object.entries(hillshadePaint())) map.setPaintProperty("hillshade", k, v);
  }
  applySpeciesColors();
}
systemDark.addEventListener("change", applyTheme);
document.querySelectorAll("#themes button").forEach(el => el.addEventListener("click", () => {
  const t = el.dataset.theme;
  if (t === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = t;
  try { t === "auto" ? localStorage.removeItem("theme") : localStorage.setItem("theme", t); } catch (e) { /* 保存できなくても切り替えは効く */ }
  applyTheme();
}));

// 件数・絞り込み・載っている地域は、地図を待たずに出す
showSources();
const ready = loading.then(data => {
  window.__all = data;
  const years = data.years || [...new Set(data.features.map(f => f.properties.d.slice(0, 4)))]
    .filter(Boolean).sort().reverse();
  // 初めは 1 年分だけを出す（年の初めは前の年）。「すべての年」に切り替えられる
  state.year = data.year || years[0] || "";
  state.loadedYear = data.year || null;
  buildControls(years);
  applyTheme();
  applyFilter();
});
ready.catch(e => console.error(e));

if (map) map.on("load", async () => {
  applyTheme();
  styled = true;
  setBase(state.base);
  await ready;

  map.addSource("sightings", {
    // 中身は applyFilter が入れる。全期間を先に入れると、まとめ直しが 2 回走って遅い
    type: "geojson", data: { type: "FeatureCollection", features: [] }, cluster: true, clusterRadius: 46, clusterMaxZoom: 11,
  });

  map.addLayer({
    id: "clusters", type: "circle", source: "sightings", filter: ["has", "point_count"],
    paint: {
      "circle-color": "#9f3030",
      "circle-radius": ["step", ["get", "point_count"], 15, 10, 18, 100, 23, 1000, 30],
      "circle-stroke-width": 2, "circle-stroke-color": "#ffffff",
    },
  });
  map.addLayer({
    id: "cluster-count", type: "symbol", source: "sightings", filter: ["has", "point_count"],
    layout: { "text-field": ["number-format", ["get", "point_count"], { locale: "ja-JP" }],
              "text-size": ["step", ["get", "point_count"], 14, 100, 15],
              "text-font": ["Noto Sans Regular"] },
    paint: { "text-color": "#ffffff" },
  });
  map.addLayer({
    id: "points", type: "circle", source: "sightings", filter: ["!", ["has", "point_count"]],
    paint: {
      "circle-color": colorBySpecies(),
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 6, 3.5, 10, 5.5, 14, 8],
      "circle-opacity": 0.9,
      "circle-stroke-width": 1, "circle-stroke-color": "rgba(255,255,255,.9)",
    },
  });

  const dem = {
    type: "raster-dem", tiles: ["gsidem://cyberjapandata.gsi.go.jp/xyz/dem_png/{z}/{x}/{y}.png"],
    tileSize: 256, minzoom: 1, maxzoom: 14, bounds: [122, 20, 154, 46],
    encoding: "custom", redFactor: 655.36, greenFactor: 2.56, blueFactor: 0.01, baseShift: 0,
    attribution: GSI,
  };
  map.addSource("dem", dem);
  // 陰影は地形と別の source にする（同じものを使うと、地形に合わせた粗いタイルで描かれてにじむ）
  map.addSource("dem-shade", dem);
  map.addLayer({ id: "hillshade", type: "hillshade", source: "dem-shade",
                 layout: { visibility: "none" }, paint: hillshadePaint() }, "clusters");
  for (const [id, base, zooms] of [
    ["columns", ["get", "b"], { maxzoom: COLUMN_MAX_ZOOM }],
    ["pins", 0, { minzoom: COLUMN_MAX_ZOOM }],
  ]) {
    map.addSource(id, { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addLayer({
      id, type: "fill-extrusion", source: id, ...zooms, layout: { visibility: "none" },
      paint: {
        "fill-extrusion-color": colorBySpecies(), "fill-extrusion-opacity": 0.92,
        "fill-extrusion-base": base, "fill-extrusion-height": ["get", "h"],
      },
    });
  }
  map.on("zoomend", updateColumns);

  applyFilter();
  // 立体表示のリンクで開いた時、URL に傾きが入っていればそれを残す
  if (state.mode === "3d") setMode("3d", map.getPitch() === 0);

  const labelOf = (list, key) => (list.find(x => x[0] === key) || [null, key])[1];
  const CARE = "公開された過去の記録です。外出の前には、自治体や警察の最新の発表を確かめてください。";
  const swatch = key => `<span class="swatch" style="background:${speciesColor(key, SPECIES.find(s => s[0] === key)[2])}"></span>`;
  const longDate = d => (d ? `${d.slice(0, 4)}年${dayOf(d)}` : "日付の記載なし");

  const showPoint = e => {
    const p = e.features[0].properties, key = speciesKey(p.s);
    showCard(p.lon === undefined ? e.features[0].geometry.coordinates : [p.lon, p.lat],
      swatch(key) + escapeHtml(labelOf(SPECIES, key)),
      `${longDate(p.d)}（${labelOf(CATEGORY, p.c)}）`,
      [["場所", [p.p, p.m].filter(Boolean).join(" ")],
       ["頭数", /^\d+$/.test(p.n) ? p.n + "頭" : p.n],
       ["様子", p.t && p.t.length >= 90 ? p.t + "…" : p.t],   // 地図用のデータは 90 字で切ってある
       ["公開元", p.a]], CARE);
  };
  map.on("click", "points", showPoint);
  map.on("click", "pins", showPoint);
  map.on("click", "clusters", async e => {
    const id = e.features[0].properties.cluster_id;
    const zoom = await map.getSource("sightings").getClusterExpansionZoom(id);
    map.easeTo({ center: e.features[0].geometry.coordinates, zoom });
  });
  map.on("click", "columns", e => {
    const c = columns.cells.get(e.features[0].properties.key);
    if (!c) return;
    showCard([lonOf(c.x), latOf(c.y)], `この付近に ${num(c.total)}件`, `${longDate(c.from)} 〜 ${longDate(c.to)}`,
      [["場所", [...c.prefs].join("・")],
       ...SPECIES.filter(([k]) => c.species[k]).map(([k, label]) => [label, num(c.species[k]) + "件"])], CARE);
  });
  for (const layer of ["points", "clusters", "columns", "pins"]) {
    map.on("mouseenter", layer, () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", layer, () => { map.getCanvas().style.cursor = ""; });
  }
});

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 収録しているが地図に点が出ない出典（場所が町名・地区名までで、座標が無い）
const NO_POINT = /^(宮城県|金沢市)/;

// 「載っている地域」。出典の一覧と最新の記録の日は、build_map.py が summary.json から作る meta.json から出す
async function showSources() {
  $("credit").innerHTML =
    '<span id="places"></span>出典ごとの帰属表示と利用の条件は<a href="https://github.com/yasumorishima/japan-wildlife-sightings/blob/main/docs/licenses.md">データの出典とライセンス</a>にまとめています。' +
    '背景は地理院タイルと NASA EOSDIS GIBS です。<br>' +
    '<a href="https://github.com/yasumorishima/japan-wildlife-sightings">この地図の作り方とデータ（GitHub）</a><br>' +
    '<a href="THIRD-PARTY-NOTICES.txt">使っているソフトのライセンス</a>';
  try {
    const [meta, data] = await Promise.all([getJson("data/meta.json"), loading]);
    const year = data.year || meta.generated_at.slice(0, 4);
    const on = meta.sources.filter(s => !NO_POINT.test(s.label)).sort((a, b) => (b.latest || "").localeCompare(a.latest || ""));
    const now = on.filter(s => (s.latest || "") >= year), old = on.filter(s => (s.latest || "") < year);
    const note = s => s.status === "stale" ? `<small>${s.since ? dayOf(s.since) + "から" : "いま"}、新しい記録を取り込めていません</small>`
      : s.status === "frozen" ? "<small>更新を止めています</small>" : "";
    const when = (s, full) => !s.latest ? "—" : full ? dayOf(s.latest) : `${s.latest.slice(0, 4)}年${+s.latest.slice(5, 7)}月`;
    const list = (rows, full) => `<ul class="list">${rows.map(s =>
      `<li><span>${escapeHtml(s.label)}${note(s)}</span><span class="num">${when(s, full)}</span></li>`).join("")}</ul>`;
    $("areas").innerHTML = `<h3>${year}年の記録がある ${now.length}か所</h3><p>右は、いちばん新しい記録の日です。</p>${list(now, true)}` +
      (old.length ? `<h3 style="margin-top:18px">${year}年の記録がない ${old.length}か所</h3><p>「いつの記録」で前の年を選ぶと出ます。</p>${list(old, false)}` : "");
    const places = [...new Set(meta.sources.map(s => s.label.replace(/（.*/, "")))];
    $("places").textContent = `データの出典は、${places.join("・")}です（CC BY ほか）。`;
    $("area-note").textContent = `${year}年は${now.length}か所`;
    const [d, h] = meta.generated_at.split("T");
    $("made").textContent = `${d.slice(0, 4)}年${dayOf(d)} ${h.replace(/^0/, "")}に集めたデータです。`;
  } catch (e) {
    $("areas").textContent = "一覧を読み込めませんでした";
  }
}
