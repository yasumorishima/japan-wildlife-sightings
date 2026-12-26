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
  ["sighting", "目撃・出没"], ["trace", "痕跡"], ["damage", "被害"],
  ["injury", "人身被害"], ["capture", "捕獲"], ["unknown", "不明"],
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

// 全国が画面に入る倍率（狭い画面では引く）
const NATION = { center: [138, 37.6], zoom: innerWidth <= 640 ? 3.9 : 4.6 };

const map = new maplibregl.Map({
  container: "map",
  style: {
    version: 8,
    // クラスタの数字を描くのに字形が要る。外部 CDN に貼らず 1 ファイルだけ同梱している。
    glyphs: "vendor/fonts/{fontstack}/{range}.pbf",
    sources: {},
    layers: [{ id: "bg", type: "background", paint: { "background-color": "#eef2f6" } }],
  },
  ...NATION,
  maxZoom: 17,
  maxPitch: 70,
  hash: true,
  canvasContextAttributes: { antialias: true },
});
map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "top-right");
map.addControl(new maplibregl.ScaleControl({ maxWidth: 120 }), "bottom-right");
map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: false }), "top-right");

function setBase(key) {
  state.base = key;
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
  document.querySelectorAll("#bases button").forEach(el => {
    el.setAttribute("aria-pressed", String(el.dataset.key === key));
  });
  applySpeciesColors();
}

// 一覧に無い獣種は「その他・不明」として絞り込む（チェックを触ると消えて戻らないのを防ぐ）
const KNOWN_SPECIES = new Set(SPECIES.map(s => s[0]));
const speciesKey = s => (KNOWN_SPECIES.has(s) ? s : "unknown");

function filterExpression() {
  const f = ["all",
    ["in", ["get", "s"], ["literal", [...state.species]]],
    ["in", ["get", "c"], ["literal", [...state.category]]],
  ];
  if (state.year) f.push(["==", ["slice", ["get", "d"], 0, 4], state.year]);
  return f;
}

function applyFilter() {
  const src = map.getSource("sightings");
  if (!src || !window.__all) return;
  // 選んだ年のデータがまだ来ていない（1 年分だけのまま絞ると 0 件に見えてしまう）
  if (state.loadedYear && state.year !== state.loadedYear) return;
  const sp = state.species, ca = state.category, yr = state.year;
  const feats = window.__all.features.filter(ft => {
    const p = ft.properties;
    return sp.has(speciesKey(p.s)) && ca.has(p.c) && (!yr || p.d.slice(0, 4) === yr);
  });
  src.setData({ type: "FeatureCollection", features: feats });
  document.getElementById("count").textContent = feats.length.toLocaleString("ja-JP");
  state.feats = feats;
  updateLegend();
  columns.level = null;
  updateColumns();
}

// 今出ている獣種の色。絞り込みのパネルを閉じていても色の意味が分かるように、地図の下に出す
function updateLegend() {
  const shown = new Set((state.feats || []).map(ft => speciesKey(ft.properties.s)));
  // 年の初めは前の年を出すので、いつの出没を見ているのかを必ず書く
  const period = state.year ? `${state.year} 年` : "全期間";
  document.getElementById("period").textContent = period;
  document.getElementById("legend").innerHTML = `<b>${period}</b>` + SPECIES.filter(([k]) => shown.has(k))
    .map(([k, label, c]) => `<span><i class="swatch" style="background:${speciesColor(k, c)}"></i>${label}</span>`).join("");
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
  if (!on) map.setTerrain(null);
  map.setLayoutProperty("hillshade", "visibility", on ? "visible" : "none");
  for (const id of ["clusters", "cluster-count", "points"]) map.setLayoutProperty(id, "visibility", on ? "none" : "visible");
  for (const id of ["columns", "pins"]) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  document.querySelectorAll("#modes button").forEach(el => {
    el.setAttribute("aria-pressed", String(el.dataset.mode === mode));
  });
  document.getElementById("quick3d").textContent = on ? "平面にする" : "立体にする";
  document.getElementById("note3d").hidden = !on;
  const url = new URL(location.href);
  on ? url.searchParams.set("view", "3d") : url.searchParams.delete("view");
  history.replaceState(history.state, "", url);
  columns.level = null;
  updateColumns();
  if (move) map.easeTo({ pitch: on ? 55 : 0, bearing: on ? -15 : 0, duration: 900 });
}

// 狭い画面でのパネルの開け閉め（広い画面では常に出ている）
function openPanel(open) {
  document.getElementById("panel").classList.toggle("open", open);
  const toggle = document.getElementById("toggle");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "閉じて地図を見る" : "設定・絞り込み";
}

// 吹き出しが画面の端・上のボタン・下の凡例に掛かる時は、全体が見える所まで地図を動かす
function showPopup(lngLat, html) {
  const popup = new maplibregl.Popup({ maxWidth: "300px" }).setLngLat(lngLat).setHTML(html).addTo(map);
  const r = popup.getElement().getBoundingClientRect(), box = map.getContainer().getBoundingClientRect();
  const narrow = matchMedia("(max-width:640px),(max-height:480px)").matches;
  const legend = document.getElementById("legend").getBoundingClientRect();
  const left = narrow ? 8 : document.getElementById("panel").getBoundingClientRect().right + 8;
  const right = box.right - 60, top = narrow ? 60 : 8;   // 右は拡大・縮小のボタンの分
  const bottom = (legend.height ? legend.top : box.bottom) - 8;
  const maxRight = r.width > right - left ? box.right - 8 : right;
  const dx = r.left < left ? r.left - left : r.right > maxRight ? r.right - maxRight : 0;
  const dy = r.top < top ? r.top - top : r.bottom > bottom ? r.bottom - bottom : 0;
  if (dx || dy) map.panBy([dx, dy], { duration: 300 });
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
  const spBox = document.getElementById("species");
  for (const [key, label, color] of SPECIES) {
    const l = document.createElement("label");
    l.innerHTML = `<input type="checkbox" checked value="${key}">` +
      `<span class="swatch" data-key="${key}" data-color="${color}" style="background:${color}"></span>${label}`;
    l.querySelector("input").addEventListener("change", e => {
      e.target.checked ? state.species.add(key) : state.species.delete(key);
      applyFilter();
    });
    spBox.appendChild(l);
  }
  const caBox = document.getElementById("category");
  for (const [key, label] of CATEGORY) {
    const l = document.createElement("label");
    l.innerHTML = `<input type="checkbox" checked value="${key}">${label}`;
    l.querySelector("input").addEventListener("change", e => {
      e.target.checked ? state.category.add(key) : state.category.delete(key);
      applyFilter();
    });
    caBox.appendChild(l);
  }
  const sel = document.getElementById("year");
  for (const y of years) {
    const o = document.createElement("option");
    o.value = y; o.textContent = y + " 年";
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

  const jumps = document.getElementById("jumps");
  // 収録している地域だけを回れるようにする（他県はデータが無く、白紙に見えるため）
  for (const [label, center, zoom] of [
    ["秋田県", [140.35, 39.72], 8.2],
    ["京都府", [135.55, 35.30], 8.6],
    ["石川県", [136.75, 36.75], 8.2],
    ["山口県", [131.55, 34.20], 8.4],
    ["山梨県", [138.60, 35.62], 8.8],
    ["北海道", [142.20, 43.30], 6.8],
    ["富士五湖", [138.76, 35.50], 12.4],
    ["全国", NATION.center, NATION.zoom],
  ]) {
    const b = document.createElement("button");
    b.textContent = label;
    b.addEventListener("click", () => {
      openPanel(false);
      map.easeTo({ center, zoom, duration: 900 });
    });
    jumps.appendChild(b);
  }

  document.getElementById("toggle").addEventListener("click", () =>
    openPanel(!document.getElementById("panel").classList.contains("open")));
  document.getElementById("quick3d").addEventListener("click", () => {
    openPanel(false);
    setMode(state.mode === "3d" ? "2d" : "3d");
  });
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
  document.querySelectorAll("#species .swatch").forEach(el => {
    el.style.background = speciesColor(el.dataset.key, el.dataset.color);
  });
  updateLegend();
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

map.on("load", async () => {
  applyTheme();
  setBase(state.base);

  const data = await loading;
  window.__all = data;
  showFreshness();

  map.addSource("sightings", {
    // 中身は applyFilter が入れる。全期間を先に入れると、まとめ直しが 2 回走って遅い
    type: "geojson", data: { type: "FeatureCollection", features: [] }, cluster: true, clusterRadius: 46, clusterMaxZoom: 11,
  });

  map.addLayer({
    id: "clusters", type: "circle", source: "sightings", filter: ["has", "point_count"],
    paint: {
      "circle-color": ["step", ["get", "point_count"], "#d94848", 50, "#c22f2f", 300, "#991b1b"],
      "circle-radius": ["step", ["get", "point_count"], 13, 50, 18, 300, 25],
      "circle-opacity": 0.85,
      "circle-stroke-width": 1.5, "circle-stroke-color": "#ffffff",
    },
  });
  map.addLayer({
    id: "cluster-count", type: "symbol", source: "sightings", filter: ["has", "point_count"],
    layout: { "text-field": ["get", "point_count_abbreviated"], "text-size": 12,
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

  const years = data.years || [...new Set(data.features.map(f => f.properties.d.slice(0, 4)))]
    .filter(Boolean).sort().reverse();
  // 初めは 1 年分だけを出す（年の初めは前の年）。「すべて」に切り替えられる
  state.year = data.year || years[0] || "";
  state.loadedYear = data.year || null;
  buildControls(years);
  applyTheme();
  applyFilter();
  // 立体表示のリンクで開いた時、URL に傾きが入っていればそれを残す
  if (state.mode === "3d") setMode("3d", map.getPitch() === 0);

  const labelOf = (list, key) => (list.find(x => x[0] === key) || [null, key])[1];

  const showPoint = e => {
    const p = e.features[0].properties;
    const rows = [
      ["日付", p.d], ["獣種", labelOf(SPECIES, p.s)], ["区分", labelOf(CATEGORY, p.c)],
      ["場所", [p.p, p.m].filter(Boolean).join(" ")], ["頭数", p.n],
    ].filter(([, v]) => v);
    showPopup(p.lon === undefined ? e.features[0].geometry.coordinates : [p.lon, p.lat],
      `<b>${p.d}</b>` +
        rows.slice(1).map(([k, v]) => `${k}: ${escapeHtml(v)}<br>`).join("") +
        (p.t ? `<div style="margin-top:4px;color:var(--sub)">${escapeHtml(p.t)}</div>` : "") +
        (p.a ? `<div style="margin-top:6px;font-size:11px;color:var(--sub)">出典: ${escapeHtml(p.a)}</div>` : ""));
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
    showPopup([lonOf(c.x), latOf(c.y)],
      `<b>${c.total.toLocaleString("ja-JP")} 件</b>${escapeHtml([...c.prefs].join("・"))}<br>` +
        SPECIES.filter(([k]) => c.species[k])
          .map(([k, label]) => `${label}: ${c.species[k].toLocaleString("ja-JP")}<br>`).join("") +
        `<div style="margin-top:4px;color:var(--sub)">出没日: ${c.from} 〜 ${c.to}</div>`);
  });
  for (const layer of ["points", "clusters", "columns", "pins"]) {
    map.on("mouseenter", layer, () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", layer, () => { map.getCanvas().style.cursor = ""; });
  }

  document.getElementById("credit").innerHTML =
    'データ出典: 秋田県・京都府・石川県・金沢市・山口県・東京都・岐阜県・山梨県・宮城県・札幌市・室蘭市・石狩市・上砂川町・森町・仙台市・柏崎市・長岡市・裾野市・白石市（CC BY ほか）。背景は地理院タイルと NASA EOSDIS GIBS。' +
    '<a href="https://github.com/yasumorishima/japan-wildlife-sightings">リポジトリ</a>・' +
    '<a href="THIRD-PARTY-NOTICES.txt">ライセンス表示</a>';
});

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 出典ごとの鮮度（build_map.py が summary.json から作る meta.json）。読めなくても地図は動かす
async function showFreshness() {
  const box = document.getElementById("fresh");
  try {
    const res = await fetch("data/meta.json");
    if (!res.ok) throw new Error(res.status);
    const meta = await res.json();
    const tag = s => s.status === "frozen" ? `<span class="tag frozen">凍結（${s.since} 時点）</span>`
      : s.status === "stale" ? `<span class="tag stale">取得できず据え置き${s.since ? `（${s.since}〜）` : ""}</span>`
      : `<span class="tag ok">更新済み</span>`;
    const esc = t => String(t).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
    const rows = meta.sources.map(s =>
      `<li><span>${esc(s.label)}<br><small>最新の記録 ${esc(s.latest || "—")}</small></span>${tag(s)}</li>`).join("");
    const stale = meta.sources.filter(s => s.status !== "ok").length;
    box.innerHTML = `データ作成: ${esc(meta.generated_at.replace("T", " "))}` +
      (stale ? `（古いままの出典 ${stale}）` : "") +
      `<details><summary>出典ごとの最新の記録</summary><ul>${rows}</ul></details>`;
  } catch (e) {
    box.textContent = "鮮度の情報を読み込めませんでした";
  }
}
