export const steps = [
  "Pengolahan lahan|Irigasi alur|Peternakan|Mata bajak|Kompos|Ladang bera|Bendung|Sawah lereng|Kebun bibit|Penyerbukan silang|Kimia tanah|Pupuk mineral",
  "Tungku tanah|Cor perunggu|Arang kayu|Tungku besi|Poros roda|Kincir air|Alat tenun|Gelendong|Kertas serat|Tinta minyak|Piston|Ketel tekanan",
  "Token tanah liat|Aksara awal|Segel resmi|Mata uang & peta bidang|Ukuran baku|Peradilan|Pajak lahan|Buku kas|Wesel|Pembukuan ganda|Registrasi sipil|Tabulasi",
  "Jejak kafilah|Gerobak|Pilar batu|Bentang kayu|Survei elevasi|Akuaduk|Drainase|Pengerasan jalan|Pintu air|Galangan kapal|Rel besi|Lokomotif",
].map((s) => s.split("|"));
export const benefits = [
  ["Kapasitas pangan +1%", "Kapasitas pangan +1%", "Kapasitas pangan +2%"],
  [
    "Laju riset kerajaan +2%",
    "Laju riset kerajaan +2%",
    "Laju riset kerajaan +2%",
  ],
  ["Dasar pajak +1%", "Dasar pajak +2%", "Dasar pajak +2%"],
  [
    "Jangkauan dagang +1 petak",
    "Jangkauan dagang +2 petak",
    "Jangkauan dagang +2 petak",
  ],
];
export function bonus(t, j) {
  const v = t.points[j % 2],
    n = Math.floor(v);
  return (
    n * [4, 6, 5, 5][j] +
    (v >= n + 0.3 ? [1, 2, 1, 1][j] : 0) +
    (v >= n + 0.6 ? [1, 2, 2, 2][j] : 0)
  );
}
export function when(t, i, n, m) {
  if (m === 2) return t.dates[i][n];
  if (t.points[i] < n + (m + 1) * 0.3) return null;
  let y = t.marks?.[i * 12 + 2 * n + m];
  return (
    y ?? (t.dates[i][n] !== null && t.dates[i][n] <= 0 ? t.dates[i][n] : -1)
  );
}
