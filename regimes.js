export const perks = [
  "Monarki · Pemulihan stabilitas +1 per tahun saat pangan cukup. Pertahanan +10%.",
  "Republik dagang · Kapasitas ekspor +25% sebelum pembulatan. Kepercayaan mitra tumbuh lebih cepat.",
  "Dewan provinsi · Loyalitas +1 per tahun. Kapasitas distribusi antarkota +30%.",
  "Suku · Kapasitas panen lokal +8%. Pewarisan melalui keluarga.",
  "Konfederasi suku · Loyalitas +1 per tahun dan kapasitas distribusi antarkota +15%.",
];
export function scores(k) {
  const n = k.cities.length,
    ports = k.cities.filter((c) => c.port >= 0 && c.ships > 0).length;
  const loyalty = k.cities.reduce((s, c) => s + c.loyalty, 0) / n;
  const capital = k.cities[0].people / Math.max(1, k.pop);
  const trade = k.commerce ?? 0;
  const mon =
    36 +
    (k.trait === 1 ? 22 : 0) +
    (capital > 0.52 ? 14 : 0) +
    (k.stability < 52 ? 30 : 0) +
    (k.line.at(-1).mind === 2 ? 6 : 0);
  const rep =
    ports && trade >= 0.16 && k.stability >= 60
      ? Math.round(
          16 + trade * 38 + (ports / n) * 14 + (k.trait === 3 ? 25 : 0),
        )
      : 0;
  const council =
    n >= 3
      ? Math.round(
          20 +
            Math.min(5, n) * 4 +
            (loyalty < 70 ? 16 : 0) +
            (k.trait === 0 || k.trait === 2 ? 12 : 0) +
            (capital < 0.35 ? 6 : 0),
        )
      : 0;
  return [mon, rep, council].map((v, g) => (permitted(k, g) ? v : 0));
}
export function elect(k) {
  const s = scores(k),
    best = s.indexOf(Math.max(...s));
  if (!s[best]) return k.government;
  return k.government < 3 &&
    s[k.government] > 0 &&
    s[best] < s[k.government] + 8
    ? k.government
    : best;
}
export const charters = [
  "Arsip wilayah",
  "Arsip wilayah + Jembatan",
  "Arsip wilayah + Ukuran baku",
  "Sejak awal",
  "Aksara awal",
];
export function permitted(k, g) {
  const [law, road] = k.stateTech.points;
  return [law >= 2, law >= 2 && road >= 2, law >= 2.3, true, law >= 0.6][g];
}
