import { log } from "./history.js";
// 6 sistem game yang belum punya teknologi x 6 era
const branches = [
  ["Wilayah", "ekspedisi:Ekspedisi|ibukota:Tata ibu kota|Gubernur|Pos kurir|Kartografi provinsi|Otonomi daerah", "Buka provinsi, lalu pindah ibu kota; mulai era 3 loyalitas naik"],
  ["Dagang", "barter:Barter|kafilah:Kafilah antarkerajaan|Serikat dagang|Bea cukai|Perusahaan dagang|Pasar bebas", "Lapak, dagang antarkerajaan (era 2), lalu tambahan kas"],
  ["Mata uang", "tembaga:Koin tembaga|perak:Koin perak|emas:Koin emas|Bank kerajaan|kertas:Uang kertas|Bank sentral", "Pendapatan kas tiap tahun naik"],
  ["Militer", "Milisi|Barisan tombak|Kavaleri|Zirah besi|Mesiu|Staf jenderal", "Serangan dan pertahanan +3% per tingkat"],
  ["Pelayaran", "Rakit|Perahu layar|Kemudi buritan|Kompas|Karavel|Kapal uap", "Jangkauan dagang laut +8 per tingkat"],
  ["Wangsa & iman", "Ritus leluhur|Hukum suksesi|Pernikahan dinasti|Majelis iman|Universitas|Lambang bangsa", "Stabilitas pulih lebih cepat"],
];
export const techs = branches.flatMap(([branch, list, effect], b) => {
  let prev = "";
  return list.split("|").map((item, n) => {
    const [id, name] = item.includes(":") ? item.split(":") : ["c" + b + n, item];
    const t = [id, branch, name, Math.round(14 * (n + 1) * (1 + n * 0.3)), prev, effect, n, b];
    prev = id;
    return t;
  });
});
export const rankOf = (k, b) => techs.filter((t) => t[7] === b && has(k, t[0])).length;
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
const open = (k, t) => !has(k, t[0]) && Math.floor(k.tech) >= t[6] && (!t[4] || has(k, t[4]));
export function civic(w) {
  for (const k of w.ks) {
    if (k.end) continue;
    k.civ ??= { done: k.cities.length > 1 ? ["ekspedisi"] : [], cur: "", pts: 0, gear: [0, 0, 0] };
    if (!k.cities[k.capital ?? 0]) k.capital = 0;
    k.capital ??= 0;
    const v = k.civ;
    let t = techs.find((t) => t[0] === v.cur && open(k, t)) ?? techs.filter((t) => open(k, t)).sort((a, b) => a[3] - b[3])[0];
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
    let income = [0, 2, 4, 7, 9, 11, 14][rankOf(k, 2)] + Math.max(0, rankOf(k, 1) - 2);
    const land = rankOf(k, 0), faith = rankOf(k, 5);
    if (land > 2 && w.year % 5 === 0) for (const c of k.cities) c.loyalty = Math.min(100, c.loyalty + land - 2);
    if (faith && w.year % (8 - faith) === 0) k.stability = Math.min(100, k.stability + 1);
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
      if (time && t >= 0 && t < 1.25) build(c, box, x, y, u, t, tick, tint);
      if (rankOf(k, 3) && cap) sprite(c, soldier[tick % 2], x - 14 * u, y - 6 * u, u, tint);
      if (rankOf(k, 4) && city.port >= 0) {
        const [px, py] = at(city.port);
        sprite(c, boat, px - 3 * u, py - (3 + (tick % 4 < 2)) * u, u, tint);
      }
      if (rankOf(k, 5) && cap) sprite(c, shrine, x + 9 * u, y + u, u, tint);
    });
  }
  c.restore();
}
const house = art("....rr..../...rrrr.../..rrrrrr../.rrrrrrrr./rrrrrrrrrr/.wwwwwwww./.wkkwwbbw./.wkkwwbbw./.wwwwwbbw.");
const soldier = [art(".gg.g/.ss.g/rrrrp/.rr.p/.k.k."), art(".gg../.ssg./rrrrg/.rr.p/.k.k.")];
const boat = art("...p.../...prr./...prrr/bbbbbbb/.bbbbb.");
const shrine = art("..y../.rrr./rrrrr/.w.w./.w.w./nnnnn");
// fondasi -> rangka kayu naik per balok -> rumah jadi memantul + debu
function build(c, box, x, y, u, t, tick, tint) {
  const left = x - 5 * u, floor = y + 5 * u;
  if (t < 0.85) {
    box("#7a5a36", left, floor, 10, 1);
    for (const d of [0, 9]) box("#e0bd7c", left + d * u, floor - 2 * u, 1, 2);
    const rows = Math.max(0, Math.floor(((t - 0.15) / 0.7) * 9));
    for (let r = 1; r <= rows; r++) {
      box(r % 3 ? "#c9a15f" : "#8a5a2b", left, floor - r * u, 1, 1);
      box(r % 3 ? "#c9a15f" : "#8a5a2b", left + 9 * u, floor - r * u, 1, 1);
      if (!(r % 3)) box("#e0bd7c", left, floor - r * u, 10, 1);
    }
    const hop = tick % 2;
    sprite(c, builders[hop], left - 6 * u, floor - (4 + hop) * u, u, {});
    sprite(c, builders[1 - hop], left + 11 * u, floor - (5 - hop) * u, u, {});
    if (hop) box("#fff6a8", left - u, floor - (rows + 1) * u, 1, 1);
  } else {
    const squash = t < 0.9 ? 3 : t < 0.95 ? -2 : 0;
    sprite(c, squash > 0 ? house.slice(squash) : house, left, floor - (9 - squash) * u, u, tint);
    if (t < 1.05)
      for (const d of [-4, -2, 11, 13]) box("#e6d7b4", left + d * u, floor - (1 + (tick % 3)) * u, 2, 2);
  }
}

// ---- Simpul reformasi di dalam pohon teknologi ----
export function civicCount(w, k, n) {
  return techs.filter((t) => (n === undefined || t[6] === n) && (k ? has(k, t[0]) : w.ks.some((x) => has(x, t[0])))).length;
}
export function civicNodes(w, k, board, info, store, stage, refresh) {
  board.style.height = "700px";
  const esc = (t) => t.replace(/</g, "&lt;");
  techs.filter((t) => t[6] === stage).forEach((t, n) => {
    const b = document.createElement("button");
    const done = k && has(k, t[0]), now = k?.civ?.cur === t[0];
    const status = !k ? "Pilih negeri" : done ? "Dikuasai" : now ? Math.floor((k.civ.pts / t[3]) * 100) + "%" : k.civ && open(k, t) ? "Tersedia" : "Terkunci";
    b.className = done ? "done8" : k?.civ && open(k, t) ? "open8" : "";
    b.style.cssText = `left:${(n % 3) * 204 + 16}px;top:${500 + Math.floor(n / 3) * 100}px`;
    b.innerHTML = `<span>${t[2]}<small>${t[1]} · ${status}</small></span>`;
    board.append(b);
    b.onclick = () => select();
    function select() {
      info.innerHTML = `<small>${t[1]}</small><h3>${t[2]}</h3><b>${t[5]}</b><p>Prasyarat: era ${t[6] + 1}, ${techs.find((x) => x[0] === t[4])?.[2] ?? "tidak ada"}</p>`;
      if (!k?.civ) return void (info.innerHTML += "<p>Pilih negeri (dan jalankan waktu 1 tahun) untuk meriset.</p>");
      const add = (text, run, off) => {
        const a = document.createElement("button");
        a.textContent = text;
        a.disabled = off;
        a.onclick = (e) => { e.stopPropagation(); run(); store(); refresh(); [...board.querySelectorAll("button")].find((x) => x.textContent.startsWith(t[2]))?.click(); };
        info.append(a);
      };
      if (!has(k, t[0])) add(k.civ.cur === t[0] ? "Sedang diriset" : "Riset ini", () => Object.assign(k.civ, { cur: t[0], pts: 0 }), k.civ.cur === t[0] || !open(k, t));
      if (t[0] === "ibukota")
        k.cities.forEach((c, i) => add((i === k.capital ? "♛ " : "Pindah ibu kota (100 koin): ") + c.name, () => moveCapital(w, k, i), i === k.capital || !has(k, "ibukota") || k.cash < 100));
      info.insertAdjacentHTML("beforeend", "<p>Produksi zaman ini</p>" + gearOf(k).map((g, j) => `<div>${esc(g)}: ${k.civ.gear[j]}/30</div>`).join(""));
    }
  });
}
