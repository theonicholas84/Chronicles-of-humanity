import { log } from "./history.js";
const H = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
const names = ["Arya", "Sekar", "Bima", "Laras", "Wira", "Ratih", "Gala", "Sinta", "Raka", "Ayu", "Danu", "Mira"];
const traits = ["Adil", "Ambisius", "Cerdas", "Pemberani", "Saleh", "Dermawan", "Licik", "Tekun"];
const trait = (p) => traits[Math.floor(H(p.name + p.born) * 8)];
const sum = (a, f) => a.reduce((n, p) => n + (f(p) || 0), 0);
// [nama, syarat, penjelasan]
export const bloodlines = [
  ["Darah Penakluk", (r) => sum(r, (p) => p.lands + p.cities * 40) >= 160, "Banyak wilayah direbut atau dibuka"],
  ["Darah Cendekia", (r) => sum(r, (p) => p.plans?.[2]) >= 50 || sum(r, (p) => p.eras) >= 3, "Lama mengutamakan riset atau membuka zaman"],
  ["Darah Lumbung", (r) => sum(r, (p) => p.plans?.[1]) >= 40, "Lama mengutamakan pangan rakyat"],
  ["Darah Pengayom", (r) => sum(r, (p) => p.calm) >= 150, "150 tahun pemerintahan stabil"],
  ["Darah Abadi", (r) => r.length >= 6, "Enam penguasa dari satu wangsa"],
];
const reigns = (w, house) => w.ks.flatMap((k) => k.line.filter((p) => p.house === house));
export function family(w, k, policy) {
  const p = k.line.at(-1), age = w.year - p.born, key = w.seed + k.id + ":" + w.year;
  (p.plans ||= [0, 0, 0, 0])[policy]++;
  if (k.stability >= 70) p.calm = (p.calm || 0) + 1;
  p.kids ||= [];
  if (age >= 19 && age <= 46 && p.kids.length < 4 && H(key) < (p.spouse ? 0.13 : 0.05))
    p.kids.push({ name: names[Math.floor(H(key + "n") * names.length)], born: w.year });
  w.fame ||= {};
  let bonus = 0;
  bloodlines.forEach(([title, earned], i) => {
    const id = p.house + "-" + i;
    if (w.fame[id] === undefined && w.year % 5 === 0 && earned(reigns(w, p.house))) {
      w.fame[id] = w.year;
      log(w, k, "Wangsa " + w.names.houses[p.house] + " termasyhur sebagai " + title);
    }
    if (w.fame[id] !== undefined) bonus = 1;
  });
  if (bonus) k.stability = Math.min(100, k.stability + bonus);
}
export function dynastyView(w, id, btn, esc) {
  const k = w.ks[id];
  const card = (p, house, note, cls = "") =>
    '<div class="soul ' + cls + '"><i style="--h:' + ((house * 47) % 360) + '">' + esc(p.name[0]) + "</i><b>" + esc(p.name) + "</b><small>" + note + "</small></div>";
  const famed = Object.entries(w.fame || {}).map(([key, year]) => {
    const [h, i] = key.split("-").map(Number);
    return "<li><b>" + bloodlines[i][0] + "</b> Wangsa " + esc(w.names.houses[h]) + "<small>" + bloodlines[i][2] + ". Sejak tahun " + year + ".</small></li>";
  });
  const tree = k.line.map((p, i) => {
    const next = k.line[i + 1], end = next?.start ?? k.end?.year ?? w.year;
    const kids = [...(p.kids || [])];
    const heir = next && next.parent === i ? next : p.heir;
    if (heir) kids.unshift({ ...heir, heir: true });
    return '<section class="gen"><h3>' + (next || k.end ? "Tahun " + p.start + "–" + end : "Berkuasa sejak " + p.start) + " · " + esc(p.reason) + "</h3>" +
      '<div class="couple">' + card(p, p.house, "Wangsa " + esc(w.names.houses[p.house]) + "<br>" + trait(p) + ", " + (end - p.born) + " th", "ruler") +
      (p.spouse ? '<span class="wed">♥</span>' + card(p.spouse, p.spouse.house, "Wangsa " + esc(w.names.houses[p.spouse.house])) : "") + "</div>" +
      (kids.length ? '<div class="kids">' + kids.map((c) => card(c, p.house, (c.heir ? "Pewaris" : "Anak") + ", lahir " + c.born, c.heir ? "heir" : "")).join("") + "</div>" : "") +
      "</section>";
  });
  return '<div class="realmpick">' + w.ks.map((x) => btn("kin" + x.id, esc(x.name), x.id === id ? "on" : "")).join("") + "</div>" +
    (famed.length ? '<ul class="famed">' + famed.join("") + "</ul>" : '<p class="famed">Belum ada darah termasyhur. Kebijakan dan prestasi panjang sebuah wangsa akan melahirkannya.</p>') +
    tree.reverse().join("");
}
