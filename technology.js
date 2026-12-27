import { bonus, steps } from "./inventions.js";
import { rand } from "./generator.js";
import { stamp } from "./identity.js";
import { modernize, startEra } from "./realms.js";
import { log } from "./history.js";
import { cultures } from "./dynasty.js";
export const paths = [
  [
    "Budidaya",
    "Seleksi benih",
    "Bajak besi",
    "Rotasi tanaman",
    "Terasering",
    "Pemuliaan",
    "Agronomi",
  ],
  [
    "Kerajinan",
    "Peleburan",
    "Tempa besi",
    "Roda air",
    "Mesin pintal",
    "Cetak huruf",
    "Mesin uap",
  ],
  [
    "Administrasi",
    "Sensus",
    "Arsip wilayah",
    "Kode hukum",
    "Kas negara",
    "Akuntansi",
    "Biro statistik",
  ],
  [
    "Prasarana",
    "Jalan tanah",
    "Jembatan",
    "Saluran air",
    "Jalan batu",
    "Kanal dagang",
    "Rel kereta",
  ],
];
export const effects = [
  "+4% kapasitas pangan",
  "+6% laju riset kerajaan",
  "+5% dasar pajak",
  "+5 petak jangkauan dagang",
];
export const level = (tree, i) => Math.floor(tree.points[i]);
function tree(n = 0) {
  return { points: [n, n], focus: -1 };
}
export function initialize(w) {
  w.v = 4;
  w.peoples = w.ks.map(() => tree());
  for (let k of w.ks) k.stateTech = tree(k.tech);
  w.frames = [];
  record(w);
  modernize(w);
  return w.year === 0 ? startEra(w, 0) : w;
}
export function eligible(t, i, cap) {
  return t.points[i] < cap && level(t, i) <= level(t, 1 - i);
}
function invest(w, t, amount, priority, offset, k, id) {
  const ceiling = (j) =>
    k && Math.min(...w.peoples[k.culture].points) < level(t, j) + 1
      ? level(t, j) + 0.999
      : level(t, j) + 1;
  const ready = (j) => eligible(t, j, w.cap) && t.points[j] < ceiling(j);
  let i = t.focus < 0 ? priority : t.focus;
  if (!ready(i)) i = 1 - i;
  if (!ready(i)) return;
  let n = level(t, i);
  if (t.retry > w.year) return;
  let speed = 0.39 / (1 + n * 0.22);
  let risk =
    0.16 +
    0.04 * n +
    (k?.crisis ? 0.18 : 0) +
    (k && k.stability < 55 ? 0.12 : 0) -
    (k?.cities.some((c) => c.works === 3) ? 0.06 : 0);
  const before = t.points[i];
  t.points[i] = Math.min(ceiling(i), t.points[i] + amount * speed);
  for (let m = 0; m < 2; m++) {
    let threshold = n + 0.3 * (m + 1);
    if (before < threshold && t.points[i] >= threshold) {
      (t.marks ??= {})[i * 12 + n * 2 + m] = w.year;
      log(
        w,
        k,
        (k ? "menerapkan " : w.names.cultures[id] + " menemukan ") +
          steps[offset + i][n * 2 + m],
      );
    }
  }
  if (level(t, i) > n && rand(w) < risk) {
    t.points[i] = n + 0.65;
    t.failures++;
    t.retry = w.year + 6;
    log(
      w,
      k,
      (k ? "" : w.names.cultures[id] + " · ") +
        "uji " +
        paths[offset + i][n + 1] +
        " gagal · coba lagi tahun " +
        t.retry,
    );
    return;
  }
  if (level(t, i) > n) t.dates[i][n] = w.year;
  if (level(t, i) > n)
    log(
      w,
      k,
      (k ? "menerapkan " : w.names.cultures[id] + " menemukan ") +
        paths[offset + i][n + 1],
    );
}
export function traditions(w) {
  w.peoples.forEach((t, id) => {
    let members = w.ks.filter((k) => !k.end && k.culture === id);
    if (!members.length) return;
    let pop = members.reduce((a, k) => a + k.pop, 0),
      contacts = w.links.filter(
        (l) =>
          l.flow && (w.ks[l.a].culture === id) !== (w.ks[l.b].culture === id),
      ).length;
    let priority = members.some((k) => k.crisis || k.trait === 0) ? 0 : 1;
    invest(
      w,
      t,
      0.01 +
        Math.min(1600, pop) / 80000 +
        w.ks.reduce(
          (s, k) => s + (k.end || k.culture === id ? 0 : k.groups[id] * 0.004),
          0,
        ) +
        0.002 * contacts,
      priority,
      0,
      null,
      id,
    );
  });
}
export function institutions(w, k, rate) {
  let t = k.stateTech,
    folk = w.peoples[k.culture];
  let cross = w.links.some(
    (l) =>
      l.flow &&
      (l.a === k.id || l.b === k.id) &&
      w.ks[l.a === k.id ? l.b : l.a].tech > k.tech,
  );
  invest(
    w,
    t,
    rate * 2 * (1 + bonus(folk, 1) / 100 + (cross ? 0.15 : 0)),
    k.ai21===3?0:k.ai21===5||k.trait === 3 || k.trait === 1 ? 1 : 0,
    2,
    k,
  );
  k.tech = (t.points[0] + t.points[1]) / 2;
}
export function record(w) {
  let runs = [];
  for (let i = 0; i < w.owner.length; i++) {
    let id = w.owner[i];
    if (id < 0) continue;
    let start = i;
    while (w.owner[i + 1] === id) i++;
    runs.push(start, i - start + 1, id);
  }
  w.frames.push({
    stability: w.ks.map((k) => k.stability),
    year: w.year,
    runs,
    trails: w.ks.flatMap((k) =>
      k.end
        ? []
        : k.cities
            .filter((c) => c.road)
            .map((c) => [k.id, c.pos, c.road.finish, c.road.path]),
    ),

    labels: w.names ? stamp(w) : undefined,
    seats: w.ks.map((k) =>
      k.cities.map((c) => [
        c.name,
        c.pos,
        c.province ?? c.name,
        c.works ?? 0,
        c.people ?? null,
        c.fort ?? 0,
      ]),
    ),
    data: w.ks.map((k) => [
      k.pop,
      k.food,
      k.cash,
      k.tech,
      k.culture,
      k.faith,
      k.cities.length,
    ]),
  });
  if (w.frames.length > 121) w.frames.splice(1, 1);
}
function oldRoad(f, i, pos) {
  const r = f.trails?.find((a) => a[0] === i && a[1] === pos);
  return r ? { finish: r[2], path: r[3] } : undefined;
}
export function historical(w, f) {
  let owner = Array(9216).fill(-1);
  for (let i = 0; i < f.runs.length; i += 3)
    owner.fill(f.runs[i + 2], f.runs[i], f.runs[i] + f.runs[i + 1]);
  return {
    ...w,
    year: f.year,
    shipments: [],
    links: [],
    roofs: f.labels.roofs,
    names: { ...w.names, cultures: f.labels.cultures },
    owner,
    favor: -1,
    ks: w.ks.slice(0, f.data.length).map((k, i) => {
      let [pop, food, cash, tech, culture, faith, n] = f.data[i];
      return {
        ...k,
        end: pop ? null : k.end,
        name: f.labels.realms[i][0],
        color: f.labels.realms[i][1],
        sign: f.labels.realms[i][2],
        pop,
        food,
        cash,
        tech,
        culture,
        faith,
        cities: f.seats[i].map(
          ([name, pos, province = name, works = 0, people, fort = 0], j) => ({
            ...k.cities[j],
            road: oldRoad(f, i, pos),
            people,
            fort,
            port: -1,
            ships: 0,
            province,
            works,
            name,
            pos,
          }),
        ),
      };
    }),
  };
}
export function validateAtlas(w, int) {
  const tree = (t) =>
    t &&
    [-1, 0, 1].includes(t.focus) &&
    Array.isArray(t.points) &&
    t.points.length === 2 &&
    t.points.every((n) => Number.isFinite(n) && n >= 0 && n <= 6) &&
    Math.abs(t.points[0] - t.points[1]) <= 1;
  if (
    !Array.isArray(w.peoples) ||
    w.peoples.length !== Math.min(w.ks.length, 6) ||
    !w.peoples.every(tree) ||
    !w.ks.every(
      (k) =>
        tree(k.stateTech) &&
        k.culture < w.peoples.length &&
        k.faith < w.peoples.length &&
        k.tech === (k.stateTech.points[0] + k.stateTech.points[1]) / 2,
    ) ||
    !Array.isArray(w.frames) ||
    !w.frames.length ||
    w.frames.length > 121 ||
    !w.frames.every((f, j) => {
      if (
        !int(f.year, w.year) ||
        (j && f.year <= w.frames[j - 1].year) ||
        !Array.isArray(f.data) ||
        (f.stability !== undefined &&
          (!Array.isArray(f.stability) ||
            f.stability.length !== f.data.length ||
            !f.stability.every((x) => int(x, 100)))) ||
        f.data.length < 1 ||
        f.data.length > w.ks.length ||
        (f.trails !== undefined &&
          (!Array.isArray(f.trails) ||
            f.trails.length > 132 ||
            !f.trails.every(
              (r) =>
                Array.isArray(r) &&
                int(r[0], f.data.length - 1) &&
                int(r[1], 9215) &&
                int(r[2], f.year + 3) &&
                Array.isArray(r[3]) &&
                r[3].length >= 2 &&
                r[3].length <= 9216 &&
                r[3].at(-1) === r[1] &&
                r[3].every((x) => int(x, 9215)),
            ))) ||
        !Array.isArray(f.runs) ||
        f.runs.length % 3
      )
        return false;
      let end = 0;
      for (let i = 0; i < f.runs.length; i += 3) {
        let a = f.runs[i],
          b = f.runs[i + 1];
        if (
          !int(a, 9215) ||
          a < end ||
          !int(b, 9216 - a) ||
          !b ||
          !int(f.runs[i + 2], w.ks.length - 1)
        )
          return false;
        end = a + b;
      }
      return f.data.every(
        (d, i) =>
          Array.isArray(d) &&
          d.length === 7 &&
          d.every(Number.isFinite) &&
          int(d[0], 1e6) &&
          int(d[1], 1e6) &&
          int(d[2], 1e8) &&
          d[3] >= 0 &&
          d[3] <= 6 &&
          int(d[4], w.ks.length - 1) &&
          int(d[5], w.ks.length - 1) &&
          d[6] > 0 &&
          int(d[6], 12),
      );
    })
  )
    throw Error("Arsip atau pohon teknologi rusak");
}
