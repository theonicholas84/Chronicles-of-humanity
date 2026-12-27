export const categories = ["Penduduk", "Wilayah", "Ekonomi", "Teknologi"];
export function areas(w) {
  const a = w.ks.map(() => 0);
  for (const id of w.owner) if (id >= 0) a[id]++;
  return a;
}
export function ranking(w, m) {
  const a = areas(w);
  return w.ks
    .filter((k) => !k.end)
    .map((k) => ({ k, value: [k.pop, a[k.id], k.tax + k.exports, k.tech][m] }))
    .sort((a, b) => b.value - a.value || a.k.id - b.k.id);
}
export const related = (e, id) => id < 0 || e[1] === id || e[3] === id;
export function series(w, id) {
  const rows = [];
  for (const f of w.frames) {
    let d = f.data[id];
    if (!d || !d[0] || f.year >= w.year) continue;
    let land = 0;
    for (let j = 2; j < f.runs.length; j += 3)
      if (f.runs[j] === id) land += f.runs[j - 1];
    rows.push([f.year, d[0], d[2], land, f.stability?.[id]]);
  }
  const k = w.ks[id];
  if (!k.end) rows.push([w.year, k.pop, k.cash, areas(w)[id], k.stability]);
  return rows;
}
export function plots(w, id, only = null) {
  const rows = series(w, id);
  return ["Penduduk", "Kas negeri", "Wilayah · petak", "Stabilitas · %"]
    .map((name, i) => {
      if(only!==null && only!==i)return "";
      const r = rows.filter((d) => Number.isFinite(d[i + 1])),
        v = r.map((d) => d[i + 1]),
        max = i === 3 ? 100 : Math.max(1, ...v),
        min = Math.min(0, ...v);
      const x = (d) =>
          3 + (294 * (d[0] - r[0][0])) / Math.max(1, r.at(-1)[0] - r[0][0]),
        y = (d) => 53 - (48 * (d[i + 1] - min)) / (max - min);
      const color = ["#7addbd", "#f8c477", "#7fc1ef", "#e8a6bd"][i];
      return `<section class="plot"><b style="color:${color}">${name}</b><strong>${v.at(-1)}</strong><svg viewBox="0 0 300 58" role="img" aria-label="${name}"><path d="M0 5H300M0 29H300M0 53H300" stroke="#ffffff20"/><polyline fill="none" stroke="${color}" stroke-width="2" points="${r.map((d) => x(d) + "," + y(d)).join(" ")}"/>${r.map((d) => `<circle cx="${x(d)}" cy="${y(d)}" fill="${color}" r="2"><title>Tahun ${d[0]} · ${d[i + 1]}</title></circle>`).join("")}</svg><small>${r.length === 1 ? "Menunggu rekaman berikutnya" : r[0][0] + " – " + w.year + " · rentang " + Math.min(...v) + "–" + Math.max(...v)}</small></section>`;
    })
    .join("");
}
