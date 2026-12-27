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

// ---- Visual ----
const seen = new WeakMap();
export function overlay(c, w, cam, time) {
  const s = cam.s;
  const at = (p) => [cam.x + ((p % 96) + 0.5) * s, cam.y + (Math.floor(p / 96) + 0.5) * s];
  const box = (col, x, y, a, b) => ((c.fillStyle = col), c.fillRect(x, y, a, b));
  const u = Math.max(1, Math.min(3, s / 8));
  c.save();
  for (const l of w.links) {
      const a = w.ks[l.a], b = w.ks[l.b];
      if (!l.flow || a.end || b.end || !has(a, "kafilah") || !has(b, "kafilah")) continue;
      const [x, y] = at(a.cities[a.capital || 0].pos), [X, Y] = at(b.cities[b.capital || 0].pos);
      c.setLineDash([3, 6]);
      c.lineDashOffset = -time / 90;
      c.strokeStyle = "#ffe29a99";
      c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
      const f = (time / 9000 + l.a * 0.17) % 1;
      const px = x + (X - x) * f, py = y + (Y - y) * f;
      box("#8a5a2b", px - 3 * u, py - 2 * u, 6 * u, 3 * u);
      box("#fff1c4", px - 2 * u, py - 4 * u, 4 * u, 2 * u);
      box("#222", px - 2 * u, py + u, u, u); box("#222", px + u, py + u, u, u);
    }
  for (const k of w.ks) {
    if (k.end || !k.civ) continue;
    k.cities.forEach((city, i) => {
      const [x, y] = at(city.pos);
      const cap = i === (k.capital || 0);
      const sig = [city.works, city.fort, cap, k.civ.done.length].join();
      let m = seen.get(city);
      if (!m) seen.set(city, (m = { sig, from: w.year > city.year + 1 ? -1e9 : time }));
      else if (m.sig !== sig) Object.assign(m, { sig, from: time });
      if (cap) {
        const wave = Math.sin(time / 220) * u;
        box("#3a2a1a", x + 6 * u, y - 14 * u, u, 14 * u);
        box(k.color, x + 7 * u, y - 14 * u + wave / 2, 7 * u, 4 * u);
        box("#ffd34d", x - 4 * u, y - 13 * u, 8 * u, 2 * u);
        for (const d of [-4, -1, 2]) box("#ffd34d", x + d * u, y - 15 * u, 2 * u, 2 * u);
      }
      if (has(k, "barter")) {
        box(k.color, x - 11 * u, y + 2 * u, 7 * u, 2 * u);
        box("#6b4a2a", x - 10 * u, y + 4 * u, 5 * u, 3 * u);
      }
      const coin = has(k, "kertas") ? "#9fe0a0" : has(k, "emas") ? "#ffd34d" : has(k, "perak") ? "#e6edf2" : has(k, "tembaga") ? "#d8854f" : "";
      if (cap && coin) {
        const wid = Math.abs(Math.cos(time / 300)) * 4 * u + 1;
        box(coin, x - wid / 2, y - (22 + Math.sin(time / 500) * 2) * u, wid, 4 * u);
      }
      k.civ.gear.forEach((n, j) => n >= 5 && box(["#9bd35a", "#c99a62", "#d6dbe0"][j], x + (j * 3 - 4) * u, y + 8 * u, 2 * u, 2 * u));
      const t = (time - m.from) / 6000;
      if (time && t >= 0 && t < 1) {
        const h = 16 * u * t;
        box("#c9a15f", x - 8 * u, y - h, u, h); box("#c9a15f", x + 7 * u, y - h, u, h);
        for (let r = 4 * u; r < h; r += 4 * u) box("#e0bd7c", x - 8 * u, y - r, 16 * u, u);
        const arm = Math.sin(time / 400) * 8 * u;
        box("#f2c14e", x + 10 * u, y - 22 * u, u, 22 * u);
        box("#f2c14e", x + 10 * u + Math.min(arm, 0), y - 22 * u, Math.abs(arm) + u, u);
        box("#555", x + 10 * u + arm, y - 21 * u, u, 6 * u);
        for (let d = 0; d < 6; d++) {
          const q = (time / 700 + d / 6) % 1;
          box(`rgba(230,215,180,${1 - q})`, x + (d - 3) * 4 * u, y - q * 8 * u, 2 * u, 2 * u);
        }
        box("#102331", x - 9 * u, y + 11 * u, 18 * u, 2 * u);
        box("#7af4b2", x - 9 * u, y + 11 * u, 18 * u * t, 2 * u);
      }
    });
  }
  c.restore();
}

// ---- Panel ----
export function panel(world) {
  const open_ = document.createElement("button"), d = document.createElement("dialog");
  open_.textContent = "Peradaban";
  open_.style.cssText = "position:fixed;right:10px;top:calc(64px + env(safe-area-inset-top));z-index:5;padding:8px 12px;background:#17283a;color:#ffd370;border:2px solid #b8924a;font:bold 13px Georgia";
  d.style.cssText = "width:min(420px,92vw);max-height:80vh;background:#17283a;color:#fff3d6;border:2px solid #b8924a;font:14px Georgia";
  document.body.append(open_, d);
  let id = 0;
  const btn = (attr, text, off) => `<button ${attr} ${off ? "disabled" : ""} style="display:block;width:100%;text-align:left;margin:4px 0;padding:8px">${text}</button>`;
  function show() {
    const w = world(), live = w.ks.filter((k) => !k.end && k.civ);
    const k = live.find((k) => k.id === id) ?? live[0];
    if (!k) d.innerHTML = "<p>Jalankan waktu dulu satu tahun.</p>";
    else {
      id = k.id;
      let branch = "";
      d.innerHTML = `<select style="width:100%;padding:6px">${live.map((x) => `<option value="${x.id}" ${x === k ? "selected" : ""}>${x.name.replace(/</g, "&lt;")}</option>`).join("")}</select>` +
        techs.map((t) => (t[1] !== branch ? `<h3 style="color:${k.color}">${(branch = t[1])}</h3>` : "") +
          btn(`data-t="${t[0]}"`, `${has(k, t[0]) ? "✔ " : k.civ.cur === t[0] ? `⏳ ${Math.floor((k.civ.pts / t[3]) * 100)}% ` : ""}${t[2]}<br><small>${t[5]}</small>`, !open(k, t))).join("") +
        `<h3>Produksi zaman ini</h3>` + gearOf(k).map((n, j) => `<div>${n}: ${k.civ.gear[j]}/30 · ${["menambah pangan", "menambah kas", "menguatkan serangan"][j]}</div>`).join("") +
        `<h3>Ibu kota (pindah: 100 koin)</h3>` + k.cities.map((c, i) => btn(`data-c="${i}"`, (i === k.capital ? "♛ " : "") + c.name.replace(/</g, "&lt;"), i === k.capital || !has(k, "ibukota") || k.cash < 100)).join("");
      d.querySelector("select").onchange = (e) => ((id = +e.target.value), show());
      d.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => { if (k.civ.cur !== b.dataset.t) Object.assign(k.civ, { cur: b.dataset.t, pts: 0 }); show(); }));
      d.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { moveCapital(w, k, +b.dataset.c); show(); }));
    }
    d.insertAdjacentHTML("beforeend", btn("data-x", "Tutup"));
    d.querySelector("[data-x]").onclick = () => d.close();
  }
  open_.onclick = () => { show(); d.showModal(); };
  return () => (open_.hidden = !world());
}
