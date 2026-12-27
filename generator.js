import { initialize } from "./technology.js";
import { found } from "./dynasty.js";
import { upgrade } from "./kingdoms.js";
import { log } from "./history.js";
export const eras = [
  "Zaman Batu",
  "Perunggu",
  "Besi",
  "Klasik",
  "Abad Pertengahan",
  "Renaissance",
  "Industrial",
];
export const maps = [
  "Pangaea",
  "Kepulauan",
  "Dua Benua",
  "Sungai Besar",
  "Acak","Atol","Fjord","Laut Tengah","Tiga Pulau",
];
export const colors = [
  "#ff7868",
  "#66daff",
  "#ffcf51",
  "#ce99ff",
  "#7af4b2",
  "#ff98bc",
];
export const yields = [0, 0, 5, 13, 9, 3, 4, 3];
export function rand(w) {
  w.state = (Math.imul(w.state, 1664525) + 1013904223) >>> 0;
  return w.state / 4294967296;
}
export function near(i) {
  return [i - 96, i + 96, i % 96 ? i - 1 : -1, i % 96 < 95 ? i + 1 : -1].filter(
    (j) => j >= 0 && j < 9216,
  );
}
export function ruler(w, k) {
  k.age = 18 + Math.floor(rand(w) * 25);
  k.since = w.year;
  k.n++;
  k.king =
    ["Ari", "Sena", "Tara", "Ravi", "Mira", "Isar", "Lira", "Oren"][
      Math.floor(rand(w) * 8)
    ] +
    ["na", "dor", "el", "is", "an"][Math.floor(rand(w) * 5)] +
    " " +
    k.n;
}
export function generate(seed = "Aruna", type = 0, count = 5,size=0) {
  if(!size&&count<4)size=96;
  let w = {
    v: 1,
    seed,
    name: "Aruna",
    type,
    state: 17,
    year: 0,
    cap: 4,
    war: true,
    plague: true,
    famine: true,
    land: [],
    owner: Array(9216).fill(-1),
    ks: [],
    events: [],
    favor: -1,
    until: 0,
  };
  if(size){w.size23=size;w.settle23=count===1;w.aggression23=1}
  for (let c of seed)
    w.state = (Math.imul(w.state, 31) + c.charCodeAt(0)) >>> 0;
  let r = () => rand(w),
    m = type === 4 ? Math.floor(r() * 4) : type;
  let a = Array.from({ length: 10000 }, r);
  function noise(x, y, s) {
    x /= s;
    y /= s;
    let i = Math.floor(x) + 100 * Math.floor(y),
      u = x % 1,
      v = y % 1;
    return (
      (a[i] * (1 - u) + a[i + 1] * u) * (1 - v) +
      (a[i + 100] * (1 - u) + a[i + 101] * u) * v
    );
  }
  for (let i = 0; i < 9216; i++) {
    let x = i % 96,
      y = i >> 0;
    y = Math.floor(y / 96);
    let X = Math.abs(x - 48),
      Y = Math.abs(y - 48),
      d = Math.hypot(X / 43, Y / 41);
    const scale=96/(size||96)
    X*=scale;Y*=scale;d*=scale
    let n = noise(x, y, 10) * 0.52 + noise(x, y, 4) * 0.31 + a[i] * 0.17;
    let h =
      m === 1 ? n - 0.46 - Math.max(0, d - 0.86) : 0.44 - 0.56 * d + n - 0.5;
    if (m === 2) h = 0.39 - 0.52 * Math.hypot((X - 22) / 22, Y / 43) + n - 0.5;
    if (m === 3) h = 0.5 - (0.54 * Math.max(X, Y)) / 44 + n - 0.5;
    if (
      (m === 2 && X < 3) ||
      (m === 3 &&
        Math.abs(x - 48 - 7 * Math.sin(y / 9) - 3 * Math.sin(y / 4)) < 2)
    )
      h = -0.08;
    if(m===5)h=.19-Math.abs(d-.65)*.82+(n-.5)*.72
    if(m===6)h=.4-.53*d+(n-.5)*.8+.16*Math.sin(x*.64+y*.24)
    if(m===7)h=Math.min(.91-d,d-.32)+(n-.5)*.85
    if(m===8)h=.36-Math.min(...[[-20,-15],[20,-15],[0,20]].map(([u,v])=>Math.hypot((x-48)*scale-u,(y-48)*scale-v)))/49+(n-.5)*.64
    if(size&&Math.max(X,Y)>=48-scale)h=-1
    w.land.push(
      h < -0.135
        ? 0
        : h < 0
          ? 1
          : h < 0.036
            ? 2
            : Y > 35
              ? 7
              : n > 0.71
                ? 5
                : Y < 12 && noise(x, y, 15) < 0.39
                  ? 6
                  : noise(x, y, 6) > 0.52
                    ? 4
                    : 3,
    );
  }
  let names = ["Veloria", "Namar", "Solenne", "Orvak", "Yara", "Karth"];
  for (let id = 0; id < count; id++) {
    let pos = -1,
      best = -1;
    for (let i = 0; i < 9216; i++)
      if (
        yields[w.land[i]] >= 9 && (!size||w.owner[i]<0&&w.ks.every(k=>Math.hypot(i%96-k.pos%96,Math.floor(i/96)-Math.floor(k.pos/96))>=5)) &&
        near(i).filter((j) => w.land[j] > 1).length >= 3
      ) {
        let score =
          Math.min(
            23,
            ...w.ks.map((k) =>
              Math.hypot(
                (i % 96) - (k.pos % 96),
                Math.floor(i / 96) - Math.floor(k.pos / 96),
              ),
            ),
          ) +
          r() * 9;
        if (
          id === 1 &&
          Math.abs(
            Math.hypot(
              (i % 96) - (w.ks[0].pos % 96),
              Math.floor(i / 96) - Math.floor(w.ks[0].pos / 96),
            ) - 10,
          ) < 1
        )
          score += 40;
        if (score > best) {
          pos = i;
          best = score;
        }
      }
    if (pos < 0) throw Error("Seed terlalu tandus");
    let k = {
      id,
      pos,
      name: names.splice(Math.floor(r() * names.length), 1)[0],
      pop: size?32:74,
      food: size?36:50,
      n: 0,
      tech: 0,
      trait: Math.floor(r() * 4),
      crisis: false,
    };
    w.ks.push(k);
    ruler(w, k);
    for (let j of [pos, ...near(pos), ...near(pos).flatMap(near)])
      if (w.land[j] > 1 && w.owner[j] < 0) w.owner[j] = id;
    log(w, k, "berdiri di bawah " + k.king);
  }
  return initialize(found(upgrade(w)));
}
