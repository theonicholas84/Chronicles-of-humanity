import { provinceIndex } from "./realms.js";
import { near } from "./generator.js";
export const projects = [
  "Pondok ladang|Pintu irigasi|Kandang ternak|Gudang bajak|Lumbung besi|Bak kompos|Gudang benih|Kebun rotasi|Bendung air|Lumbung teras|Sawah susun|Rumah bibit|Kebun lebah|Rumah kaca|Balai pemuliaan|Lab tanah|Gudang pupuk|Institut tani",
  "Tungku tanah|Rumah cor|Pelebur bijih|Gudang arang|Tungku besi|Bengkel tempa|Bengkel roda|Kincir sungai|Penggilingan|Balai tenun|Rumah benang|Pabrik tekstil|Rumah kertas|Bengkel tinta|Percetakan|Bengkel piston|Rumah ketel|Pabrik uap",
  "Pondok pencatat|Balai suku|Balai sensus|Kantor segel|Kantor ukur|Arsip kota|Balai timbang|Pengadilan|Palais hukum|Kantor pajak|Kantor kas|Perbendaharaan|Rumah wesel|Bank kota|Kantor akuntan|Catatan sipil|Rumah tabulasi|Biro statistik",
  "Pos kafilah|Garasi gerobak|Pos jalan|Bengkel pilar|Gudang balok|Pos jembatan|Menara ukur|Menara air|Rumah pompa|Saluran tertutup|Gudang kerikil|Pos jalan batu|Pintu kanal|Galangan|Kantor kanal|Depo rel|Depo lokomotif|Stasiun pusat",
].flatMap((s) => s.split("|"));
export function skyline(w, k) {
  const list = [];
  for (let i = 0; i < 18; i++)
    for (let j = 0; j < 4; j++) {
      const t = j < 2 ? w.peoples[k.culture] : k.stateTech;
      if (t.points[j % 2] >= Math.floor(i / 3) + [0.3, 0.6, 1][i % 3])
        list.unshift(j * 18 + i);
    }
  return list;
}
export function facade(b, id, t = 0) {
  const row = Math.floor(id / 18),
    n = id % 18,
    h = 4 + Math.floor(n / 3),
    roof = ["#9b672d", "#7a3941", "#395985", "#386b67"][row],
    ink = "#382a31",
    wall = ["#d89a50", "#b4694c", "#eedbbc", "#a5b9c2"][row],
    gold = "#f9cc6a";
  b(ink, -5, -h, 11, h + 3);
  b(wall, -4, -h, 9, h + 2);
  b("#493635", -1, -2, 3, 5);
  for (let y = 0; y < h - 3; y += 3)
    for (let x of [-3, 3]) b(n % 2 ? gold : ink, x, -h + y + 1, 1, 2);
  const r = n % 3;
  for (let i = 0; i < 4; i++) {
    let d = r === 0 ? 1 + i : r === 1 ? 4 : 2 + i;
    b(i === 3 ? ink : roof, -d, -h - 4 + i, d * 2 + 1, 1);
  }
  if (row === 0) {
    b("#668842", -6, 0, 4, 3);
    b(gold, -5, -2, 1, 4);
    b("#a6b741", -6, -1, 3, 1);
  }
  if (row === 1) {
    b("#643931", 2, -h - 6, 2, 6);
    b("#c1baba", 2, -h - 7 - (Math.floor(t / 220) % 3), 2, 1);
  }
  if (row === 2) {
    for (let x of [-4, -2, 2, 4]) b("#fff0c8", x, -h + 1, 1, h + 1);
    b(gold, 0, -h - 6, 1, 4);
    b("#da6244", 1, -h - 6, 3, 2);
  }
  if (row === 3) {
    b(ink, -6, -h - 4, 3, h + 7);
    b("#cfcdba", -5, -h - 3, 1, h + 5);
    b(gold, -6, -h - 5, 3, 2);
  }
  b([gold, "#d8eaf1", "#db784b"][r], -4, -h - 1, 3 + r * 2, 1);
}
export function preview(id) {
  let s = "";
  facade(
    (color, x, y, a, b) =>
      (s +=
        '<rect fill="' +
        color +
        '" x="' +
        (x + 9) +
        '" y="' +
        (y + 19) +
        '" width="' +
        a +
        '" height="' +
        b +
        '"/>'),
    id,
  );
  return (
    '<div class="blue14"><svg viewBox="0 0 18 24" shape-rendering="crispEdges">' +
    s +
    "</svg><span>Visual kota<br><b>" +
    projects[id] +
    "</b></span></div>"
  );
}
export function urbanBuffer(w,k,index,pos){
 if (pos===k.cities[index].pos) return true;
 return near(pos).every(j=>w.owner[j]<0 ||
   (w.owner[j]===k.id && provinceIndex(k,j)===index));
}
const cache = new WeakMap();
export function plan(w, k, index) {
  const city = k.cities[index],
    p = city.pos,
    prior = cache.get(city);
  if (
    prior?.year === w.year &&
    prior.owner === w.owner &&
    prior.pos === p &&
    prior.n === k.cities.length
  )
    return prior;
  const seen = new Set([p]),
    queue = [[p, 0, 0]],
    plots = [[0, 0]],
    roads = [];
  for (const [i, x, y] of queue) {
    if (i !== p) plots.push([x - 6, y], [x + 6, y]);
    if (plots.length >= 48) break;
    const around = near(i).sort(
      (a, b) =>
        Math.hypot(
          (a % 96) - (p % 96),
          Math.floor(a / 96) - Math.floor(p / 96),
        ) -
        Math.hypot(
          (b % 96) - (p % 96),
          Math.floor(b / 96) - Math.floor(p / 96),
        ),
    );
    for (let j of around) {
      if (seen.has(j) || w.owner[j] !== k.id || provinceIndex(k, j) !== index || !urbanBuffer(w,k,index,j))
        continue;
      const u = ((j % 96) - (p % 96)) * 24,
        v = (Math.floor(j / 96) - Math.floor(p / 96)) * 24;
      if (Math.abs(u) > 96 || Math.abs(v) > 96) continue;
      seen.add(j);
      roads.push([x, y, u, v]);
      queue.push([j, u, v]);
    }
  }
  const result = {
    plots,
    roads,
    year: w.year,
    owner: w.owner,
    pos: p,
    n: k.cities.length,
  };
  cache.set(city, result);
  return result;
}
export function street(b, roads, count, t, stone) {
  const n = Math.min(roads.length, Math.ceil((count - 1) / 2));
  for (let i = 0; i < n; i++) {
    const [a, y, x, z] = roads[i];
    const X = Math.min(a, x),
      Y = Math.min(y, z) + 5;
    for (const [width, color] of [
      [5, stone ? "#716766" : "#9b6c40"],
      [3, stone ? "#b5ac93" : "#e2b87a"],
    ])
      b(
        color,
        X - width / 2,
        Y - width / 2,
        Math.abs(x - a) + width,
        Math.abs(z - y) + width,
      );
    b("#d7ae72", x - 7, z + 1, 2, 5);
    b("#d7ae72", x + 5, z + 1, 2, 5);
  }
}
export function people(b, roads, count, t, seed) {
  const n = Math.min(roads.length, Math.ceil((count - 1) / 2));
  for (let j = 0; j < Math.min(16, n * 2); j++) {
    const [x, y, u, v] = roads[(seed + j) % n],
      f = Math.abs(
        ((t / (1700 + 137 * (j % 5)) + j * 0.67 + seed * 0.13) % 2) - 1,
      );
    const a = x + (u - x) * f,
      h = y + 5 + (v - y) * f + (j % 2 ? 1 : -1);
    b("#342533", a, h, 1, 1);
    b("#342533", a + 1, h + (Math.floor(t / 150 + j) % 2), 1, 1);
    b(["#2c527c", "#b44331", "#f3dd98", "#566a37"][j % 4], a, h - 2, 2, 2);
    b("#ffca91", a, h - 4, 2, 2);
    b("#492f29", a, h - 5, 2, 1);
  }
}
export function bazaar(b, t, color) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 4 : -11;
    b("#6d422d", x, -2, 7, 5);
    b("#462f24", x + 1, -5, 1, 6);
    b("#462f24", x + 5, -5, 1, 6);
    for (let j = 0; j < 7; j++)
      b(
        j % 2 ? "#ffeac6" : i ? color : "#d44838",
        x + j,
        -6,
        1,
        3 + Math.round(Math.sin(t / 350 + j)),
      );
    b("#ffbd44", x + 1, -1, 2, 2);
    b("#95ba49", x + 4, -1, 2, 2);
  }
}
