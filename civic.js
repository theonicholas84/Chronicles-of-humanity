import { log } from "./history.js";
// [id, cabang, nama, biaya, prasyarat, efek]
export const techs = [
  ["ekspedisi","Wilayah","Ekspedisi provinsi",18,"","Boleh membuka provinsi baru"],
  ["ibukota","Wilayah","Tata ibu kota",24,"ekspedisi","Boleh memindah ibu kota; pajak ibu kota naik"],
  ["barter","Dagang","Barter",12,"","Lapak pasar di kota"],
  ["kafilah","Dagang","Kafilah antarkerajaan",26,"barter","Dagang dengan kerajaan lain; gerobak di peta"],
  ["tembaga","Mata uang","Koin tembaga",16,"barter","Kas +2/tahun"],
  ["perak","Mata uang","Koin perak",40,"tembaga","Kas +4/tahun"],
  ["emas","Mata uang","Koin emas",75,"perak","Kas +7/tahun"],
  ["kertas","Mata uang","Uang kertas",120,"emas","Kas +11/tahun"],
];
const gearNames = [
  ["Cangkul batu","Palu batu","Tombak"],
  ["Bajak perunggu","Pahat perunggu","Pedang perunggu"],
  ["Bajak besi","Perkakas tempa","Pedang besi"],
  ["Bajak berat","Perkakas serikat","Busur silang"],
  ["Mesin tanam","Mesin bubut","Senapan"],
  ["Traktor","Perkakas listrik","Artileri"],
];
export const gearOf = (k) =>
  gearNames[Math.max(0, Math.min(gearNames.length - 1, Math.floor(k.tech)))];
export const has = (k, id) => !!k.civ?.done.includes(id);
const open = (k, t) => !has(k, t[0]) && (!t[4] || has(k, t[4]));
export function civic(w) {
  for (const k of w.ks) {
    if (k.end) continue;
    k.civ ??= { done: k.cities.length > 1 ? ["ekspedisi"] : [], cur: "", pts: 0, gear: [0, 0, 0] };
    if (!k.cities[k.capital ?? 0]) k.capital = 0;
    k.capital ??= 0;
    const v = k.civ;
    let t = techs.find((t) => t[0] === v.cur && open(k, t)) ?? techs.find((t) => open(k, t));
    if (t) {
      v.cur = t[0];
      v.pts += 1 + Math.floor(k.tech) * 0.5;
      if (v.pts >= t[3]) {
        v.done.push(t[0]);
        v.pts = 0;
        v.cur = "";
        log(w, k, "menerapkan " + t[2]);
      }
    }
    let income = [["kertas", 11], ["emas", 7], ["perak", 4], ["tembaga", 2]].find((c) => has(k, c[0]))?.[1] ?? 0;
    if (has(k, "ibukota")) income += Math.floor((k.cities[k.capital].people || 0) / 200);
    // produksi bergilir: alat tani, tukang, senjata
    const j = w.year % 3;
    const c = k.cities.find((c) => c.work?.boards >= 1 && c.stock[3] + c.stock[2] >= 2);
    if (c && v.gear[j] < 30) {
      c.work.boards--;
      if (c.stock[3] >= 1) c.stock[3]--;
      else c.stock[2] -= 2;
      v.gear[j]++;
    }
    for (const c of k.cities) c.stock[0] += Math.floor(v.gear[0] / 6);
    income += Math.floor(v.gear[1] / 6);
    k.cash += income;
    k.tax += income;
  }
}
export function moveCapital(w, k, i) {
  if (!has(k, "ibukota") || !k.cities[i] || i === k.capital || k.cash < 100) return false;
  k.cash -= 100;
  k.cost += 100;
  k.capital = i;
  log(w, k, "memindahkan ibu kota ke " + k.cities[i].name);
  return true;
}

// ---- Visual pixel art: sprite pada grid, gerak per frame ----
const art = (t) => t.split("/");
const crown = art("y.y.y/yyyyy/yoyoy");
const flags = [art("prrrr/prrr./prrrr/p..../p...."), art("prrr./prrrr/prrr./p..../p....")];
const stall = art("rwrwrwr/.b...b./.bgogb./.bbbbb.");
const carts = [art("..ww.../.wwww../bbbbbnn/.k..k.n"), art("..ww.../.wwww../bbbbbnn/k..k..n")];
const coins = [art(".cc./cwcc/cccc/.cc."), art(".c./cwc/ccc/.c."), art("c/w/c/c"), art(".c./ccw/ccc/.c.")];
const builders = [art(".yy.g/.ss.g/.bbbg/.bb../.k.k."), art(".yy../.ss../.bbgg/.bb.g/.k.k.")];
const icons = [art("g../.n./..n"), art("ggg/.n./.n."), art("..g/.g./n..")];
const colors = { y: "#ffd34d", o: "#c8702a", p: "#3a2a1a", w: "#fff1c4", b: "#8a5a2b", n: "#6b4a2a", g: "#cfd6dc", k: "#1b1b1b", s: "#f0c09a" };
function sprite(c, map, x, y, u, tint) {
  map.forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch === ".") return;
    c.fillStyle = tint[ch] ?? colors[ch];
    c.fillRect(x + i * u, y + j * u, u, u);
  }));
}
const seen = new WeakMap();
export function overlay(c, w, cam, time) {
  const s = cam.s, u = Math.max(1, Math.min(4, Math.round(s / 7)));
  const snap = (v) => Math.round(v / u) * u;
  const at = (p) => [snap(cam.x + ((p % 96) + 0.5) * s), snap(cam.y + (Math.floor(p / 96) + 0.5) * s)];
  const box = (col, x, y, a, b) => ((c.fillStyle = col), c.fillRect(x, y, a * u, b * u));
  const tick = Math.floor(time / 220);
  c.save();
  for (const l of w.links) {
    const a = w.ks[l.a], b = w.ks[l.b];
    if (!l.flow || a.end || b.end || !has(a, "kafilah") || !has(b, "kafilah")) continue;
    const [x, y] = at(a.cities[a.capital || 0].pos), [X, Y] = at(b.cities[b.capital || 0].pos);
    for (let i = 1; i < 16; i++)
      box((i + tick) % 3 ? "#ffe29a55" : "#ffe29a", snap(x + ((X - x) * i) / 16), snap(y + ((Y - y) * i) / 16), 1, 1);
    const f = (Math.floor(time / 300 + l.a * 7) % 40) / 40;
    sprite(c, carts[tick % 2], snap(x + (X - x) * f) - 3 * u, snap(y + (Y - y) * f) - 4 * u, u, {});
  }
  for (const k of w.ks) {
    if (k.end || !k.civ) continue;
    k.cities.forEach((city, i) => {
      const [x, y] = at(city.pos), cap = i === (k.capital || 0), tint = { r: k.color };
      const sig = [city.works, city.fort, cap, k.civ.done.length].join();
      let m = seen.get(city);
      if (!m) seen.set(city, (m = { sig, from: w.year > city.year + 1 ? -1e9 : time }));
      else if (m.sig !== sig) Object.assign(m, { sig, from: time });
      if (cap) {
        sprite(c, flags[tick % 2], x + 5 * u, y - 11 * u, u, tint);
        sprite(c, crown, x - 3 * u, y - 11 * u, u, tint);
      }
      if (has(k, "barter")) sprite(c, stall, x - 11 * u, y + 2 * u, u, tint);
      const coin = has(k, "kertas") ? "#9fe0a0" : has(k, "emas") ? "#ffd34d" : has(k, "perak") ? "#e6edf2" : has(k, "tembaga") ? "#d8854f" : "";
      if (cap && coin) sprite(c, coins[tick % 4], x - 2 * u, y - (17 + (tick % 4 < 2)) * u, u, { c: coin });
      k.civ.gear.forEach((n, j) => n >= 5 && sprite(c, icons[j], x + (j * 4 - 3) * u, y + 7 * u, u, {}));
      const t = (time - m.from) / 6000;
      if (time && t >= 0 && t < 1) {
        const h = Math.floor(t * 8) * 2;
        for (let r = 0; r <= h; r += 2) box("#c9a15f", x - 7 * u, y - r * u, 14, 1);
        box("#8a5a2b", x - 7 * u, y - h * u, 1, h + 1);
        box("#8a5a2b", x + 6 * u, y - h * u, 1, h + 1);
        sprite(c, builders[tick % 2], x - 13 * u, y - 4 * u, u, {});
        sprite(c, builders[(tick + 1) % 2], x + 8 * u, y - 4 * u, u, {});
        for (let d = 0; d < 4; d++) box("#e6d7b4", x + (d * 4 - 7) * u, y - ((tick + d * 2) % 6) * u, 1, 1);
        box("#102331", x - 8 * u, y + 12 * u, 16, 2);
        box("#7af4b2", x - 8 * u, y + 12 * u, Math.ceil(t * 16), 2);
      }
    });
  }
  c.restore();
}

// ---- Simpul reformasi di dalam pohon teknologi ----
export function civicNodes(w, k, board, info, store) {
  board.style.height = "780px";
  const esc = (t) => t.replace(/</g, "&lt;");
  techs.forEach((t, n) => {
    const b = document.createElement("button");
    const done = k && has(k, t[0]), now = k?.civ?.cur === t[0];
    const status = !k ? "Pilih negeri" : done ? "Dikuasai" : now ? Math.floor((k.civ.pts / t[3]) * 100) + "%" : k.civ && open(k, t) ? "Tersedia" : "Terkunci";
    b.className = done ? "done8" : k?.civ && open(k, t) ? "open8" : "";
    b.style.cssText = `left:${(n % 3) * 204 + 16}px;top:${500 + Math.floor(n / 3) * 90}px`;
    b.innerHTML = `<span>${t[2]}<small>${t[1]} · ${status}</small></span>`;
    board.append(b);
    b.onclick = () => select();
    function select() {
      info.innerHTML = `<small>${t[1]}</small><h3>${t[2]}</h3><b>${t[5]}</b><p>Prasyarat: ${techs.find((x) => x[0] === t[4])?.[2] ?? "tidak ada"}</p>`;
      if (!k?.civ) return void (info.innerHTML += "<p>Pilih negeri (dan jalankan waktu 1 tahun) untuk meriset.</p>");
      const add = (text, run, off) => {
        const a = document.createElement("button");
        a.textContent = text;
        a.disabled = off;
        a.onclick = (e) => { e.stopPropagation(); run(); store(); select(); };
        info.append(a);
      };
      if (!has(k, t[0])) add(k.civ.cur === t[0] ? "Sedang diriset" : "Riset ini", () => Object.assign(k.civ, { cur: t[0], pts: 0 }), k.civ.cur === t[0] || !open(k, t));
      if (t[0] === "ibukota")
        k.cities.forEach((c, i) => add((i === k.capital ? "♛ " : "Pindah ibu kota (100 koin): ") + c.name, () => moveCapital(w, k, i), i === k.capital || !has(k, "ibukota") || k.cash < 100));
      info.insertAdjacentHTML("beforeend", "<p>Produksi zaman ini</p>" + gearOf(k).map((g, j) => `<div>${esc(g)}: ${k.civ.gear[j]}/30</div>`).join(""));
    }
  });
}
