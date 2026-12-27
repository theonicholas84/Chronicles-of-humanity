import {pay} from "./timber.js";
import { log } from "./history.js";
export const fields = [
  "🛡 Pertahanan",
  "⚔ Taktik",
  "📦 Pergudangan",
  "⚒ Industri",
];
export const names = [
  [
    "Perisai anyam",
    "Tameng perunggu",
    "Baju zirah",
    "Pasukan pengawal",
    "Benteng bintang",
    "Korps zeni",
  ],
  [
    "Tombak batu",
    "Formasi rapat",
    "Pemanah",
    "Kavaleri",
    "Artileri",
    "Staf umum",
  ],
  [
    "Lumbung bersama",
    "Takaran baku",
    "Gudang batu",
    "Depot wilayah",
    "Inventaris cetak",
    "Silo mekanis",
  ],
  [
    "Perkakas batu",
    "Cetak logam",
    "Pandai senjata",
    "Bengkel serikat",
    "Produksi standar",
    "Pabrik amunisi",
  ],
];
export const buildings18 = [
  [
    "Pos jaga",
    "Menara sinyal",
    "Barak batu",
    "Rumah pengawal",
    "Bastion",
    "Markas zeni",
  ],
  [
    "Lapangan latihan",
    "Balai formasi",
    "Menara pemanah",
    "Istal",
    "Baterai meriam",
    "Akademi militer",
  ],
  [
    "Lumbung suku",
    "Rumah timbang",
    "Gudang batu",
    "Depot kerajaan",
    "Kantor stok",
    "Silo",
  ],
  [
    "Gubuk perajin",
    "Pengecoran",
    "Gudang senjata",
    "Bengkel serikat",
    "Manufaktur",
    "Pabrik amunisi",
  ],
];
export const need18 = (j, n) =>
  [36, 18, 0, 54].map((start, i) => start + 3 * n + [1, 1, 0, 1][i])[j];
export const tier = (k, j) => Math.floor((k.tech18?.[j] ?? 0) / 100);
export function allowed(w, k, j, n) {
  const id = need18(j, n),
    row = Math.floor(id / 18);
  return (
    n < w.cap &&
    tier(k, j) === n &&
    (row < 2 ? w.peoples[k.culture] : k.stateTech).points[row % 2] >=
      n + ((id % 3) + 1) * 0.3
  );
}
export function study(w, k) {
  const v = (k.tech18 ??= [0, 0, 0, 0]);
  const options = [0, 1, 2, 3].filter(
    (j) => tier(k, j) < 6 && allowed(w, k, j, tier(k, j)),
  );
  if (!options.length) return;
  const priority = k.focus18 ?? -1,
    war = w.links.some((l) => l.war && [l.a, l.b].includes(k.id));
  const score = (j) =>
    v[j] -
    (j < 2 && war ? 100 : j === 2 && k.crisis ? 90 : j === k.trait ? 15 : 0);
  const j = options.includes(priority)
      ? priority
      : options.sort((a, b) => score(a) - score(b))[0],
    n = tier(k, j);
  v[j] = Math.min(
    100 * (n + 1),
    v[j] +
      (k.crisis
        ? 2
        : 4 +
          Math.min(4, Math.floor(k.pop / 200)) +
          Number(k.cities.some((c) => c.works === 3))),
  );
  if (tier(k, j) > n) {
    if (pay(k, k.cities[0])) log(w, k, "menerapkan " + names[j][n]);
    else v[j]--;
  }
}
export function storehouse(k) {
  return (k.depot18 ??= {
    goods: Array(6).fill(0),
    flow: Array(6).fill(0),
    mode: 1,
    weapons: 0,
    forged: 0,
  });
}
export const capacity = (k, j) => (j === 0 ? 50 : 10) * (1 + tier(k, 2));
export const modeNames = ["Hemat stok", "Seimbang", "Siaga krisis"];
export function balanceDepot(k) {
  const d = storehouse(k);
  d.flow.fill(0);
  for (let j = 0; j < 6; j++) {
    const cap = capacity(k, j),
      target = Math.floor(cap * [0.25, 0.65, 1][d.mode]);
    const floor = (c) =>
      j === 0
        ? c.people
        : j === 4
          ? Math.ceil(c.people / 32)
          : j === 5
            ? Math.ceil(c.people / 35)
            : 4;
    const cities = k.cities
      .slice()
      .sort((a, b) => a.stock[j] - floor(a) - (b.stock[j] - floor(b)));
    for (const c of cities) {
      const release = Math.min(d.goods[j], Math.max(0, floor(c) - c.stock[j]));
      c.stock[j] += release;
      d.flow[j] -= release;
      d.goods[j] -= release;
    }
    for (const c of cities.reverse()) {
      const surplus =
        c.stock[j] -
        (j === 0 ? Math.ceil(c.people * 1.38) : Math.max(14, floor(c) * 2));
      const add = Math.max(
        0,
        Math.min(target - d.goods[j], surplus, j === 0 ? 25 : 4),
      );
      c.stock[j] -= add;
      d.flow[j] += add;
      d.goods[j] += add;
    }
  }
  d.forged = 0;
  if (tier(k, 3) >= 3)
    for (const c of k.cities) {
      if (
        d.weapons >= Math.min(120, Math.ceil(k.pop / 20)) ||
        !c.work ||
        c.work.tools < 3 ||
        c.work.boards < 3 ||
        c.stock[3] < 1
      )
        continue;
      c.stock[3]--;
      c.work.tools--;
      c.work.boards--;
      d.forged++;
      d.weapons++;
    }
  k.food = k.cities.reduce((a, c) => a + c.stock[0], 0);
}
export function arm(k, active) {
  const d = k.depot18;
  if (!d || active <= 0) return 1;
  const needed = Math.ceil(active / 8),
    use = Math.min(needed, d.weapons);
  d.weapons -= use;
  return 1 + (0.18 * use) / needed;
}
export function validate18(w, int) {
  for (const k of w.ks) {
    const d = k.depot18;
    if (
      k.tech18 !== undefined &&
      (!Array.isArray(k.tech18) ||
        k.tech18.length !== 4 ||
        !k.tech18.every((v) => int(v, 600)))
    )
      throw Error("Teknologi terapan rusak");
    if (k.focus18 !== undefined && ![-1, 0, 1, 2, 3].includes(k.focus18))
      throw Error("Fokus riset rusak");
    if (
      d !== undefined &&
      (!d ||
        !int(d.mode, 2) ||
        !int(d.weapons, 120) ||
        !int(d.forged, 12) ||
        !Array.isArray(d.goods) ||
        !Array.isArray(d.flow) ||
        d.goods.length !== 6 ||
        d.flow.length !== 6 ||
        !d.goods.every((v, j) => int(v, capacity(k, j))) ||
        !d.flow.every((v) => int(Math.abs(v), 350) && Number.isInteger(v)))
    )
      throw Error("Gudang rusak");
  }
}
