import {limit as cap24} from "./life.js";
import {pay} from "./timber.js";
import { cityRank } from "./living17.js";
import { near, yields } from "./generator.js";
import { market, local, sync } from "./economy.js";
import { log } from "./history.js";
export const distance = (a, b) =>
  Math.hypot((a % 96) - (b % 96), Math.floor(a / 96) - Math.floor(b / 96));
export const bound = (x, min, max) => Math.max(min, Math.min(max, x));
export function upgrade(w) {
  w.v = 2;
  w.trade = true;
  w.links = [];
  for (let k of w.ks) {
    Object.assign(k, {
      cash: 35,
      stability: 70,
      cities: [{ name: k.name, pos: k.pos, year: 0 }],
      tax: 0,
      cost: 0,
      exports: 0,
      imports: 0,
      harvest: 0,
    });
    for (let b of w.ks.slice(k.id + 1)) {
      let d = distance(k.pos, b.pos);
      w.links.push({
        a: k.id,
        b: b.id,
        trust: d < 14 ? -35 : Math.round(42 - d * 0.55),
        pact: 0,
        peace: 0,
        volume: 0,
        last: -1,
        flow: 0,
      });
    }
  }
  return w;
}
export const pair = (w, a, b) =>
  w.links.find((l) => l.a === Math.min(a, b) && l.b === Math.max(a, b));
export const status = (w, l) =>
  l.war
    ? "Perang"
    : l.peace > w.year
      ? "Gencatan senjata"
      : l.pact > w.year
        ? "Aliansi"
        : l.nap > w.year ? "Nonagresi"
        : l.accord > w.year ? "Perjanjian dagang"
        : l.trust < 0
          ? "Tegang"
          : l.trust >= 30
            ? "Bersahabat"
            : "Netral";
export const cityPop = (k, i) =>
  k.cities[i].people ??
  (i
    ? Math.floor(k.pop / (k.cities.length + 1))
    : k.pop -
      (k.cities.length - 1) * Math.floor(k.pop / (k.cities.length + 1)));
export const rank = cityRank;
export function report(w, l, s) {
  log(w, w.ks[l.a], w.ks[l.b].name + " · " + s);
  w.events[0].push(l.b);
}
export function diplomacy(w) {
  for (let l of w.links) {
    let a = w.ks[l.a],
      b = w.ks[l.b];
    if (a.end || b.end || l.war) {
      l.flow = 0;
      continue;
    }
    if (l.peace === w.year) report(w, l, "gencatan senjata usai");
    if (l.pact === w.year) {
      report(w, l, "aliansi berakhir");
      l.trust -= 24;
    }
    if (w.year % 5 === 0) {
      const pressure=w.war && distance(a.pos,b.pos)<(w.aggression23===undefined?14:[10,17,23][w.aggression23]) &&
        (w.aggression23===undefined||l.pact<=w.year&&(l.nap??0)<=w.year&&(l.accord??0)<=w.year);
      l.trust = bound(
        l.trust +
          (pressure
            ? -(w.aggression23===undefined?3:[1,4,7][w.aggression23])
            : l.last >= 0 && w.year - l.last <= 5
              ? 2
              : l.trust > 20
                ? -2
                : 1),
        -100,
        100,
      );
    }
    market(w, l);
    if (
      l.trust >= 55 &&
      (l.pact === 0 || l.pact + 5 <= w.year) &&
      l.last >= w.year - 10 &&
      l.peace <= w.year &&
      a.stability >= 50 &&
      b.stability >= 50
    ) {
      l.pact = w.year + 30;
      report(w, l, "aliansi pertahanan selama 30 tahun");
    }
  }
}
export function site(w, k) {
  const cities = w.ks.filter((a) => !a.end).flatMap((a) => a.cities),
    own = k.cities;
  let best = -Infinity,
    pos = -1;
  for (let i = 0; i < 9216; i++) {
    if (
      w.owner[i] !== k.id ||
      w.land[i] < 2 ||
      cities.some((c) => distance(c.pos, i) < 6)
    )
      continue;
    const around = near(i),
      support = around.filter((j) => w.owner[j] === k.id);
    if (support.length < 2) continue;
    const gap = Math.min(...own.map((c) => distance(i, c.pos)));
    const score =
      yields[w.land[i]] +
      support.reduce((n, j) => n + yields[w.land[j]], 0) * 0.45 +
      (around.some((j) => w.land[j] < 2) ? 6 : 0) -
      Math.abs(gap - 6) * 3 + (w.ruins16?.some(r=>r.pos===i)?8:0);
    if (score > best) {
      best = score;
      pos = i;
    }
  }
  return pos;
}
// Existing administration research unlocks additional provincial seats.
export const provinceLimits = [0, .6, 2, 3, 4, 4, 5, 5, 6, 6, 6, 6];
export const provinceResearch = ["", "Aksara awal", "Arsip wilayah", "Kode hukum",
  "Kas negara", "Kas negara", "Akuntansi", "Akuntansi", "Biro statistik", "Biro statistik", "Biro statistik", "Biro statistik"];
export function provinceCapacity(k) {
  return provinceLimits.filter((threshold) => (k.stateTech?.points?.[0] ?? 0) >= threshold).length;
}
export function provinceRequirement(k) {
  const n = k.cities.length;
  return { capacity: provinceCapacity(k), next: provinceResearch[n] ?? null,
    population: n < 12 ? 300*n + 45*n*n : null,
    area: n < 12 ? 30*n + 2*n*n : null, cooldown:25, cash:80+12*n, stability:65 };
}
export function settle(w, k, area) {
  const n = k.cities.length, req = provinceRequirement(k);
  if (
    n >= req.capacity ||
    k.pop < req.population ||
    area < req.area ||
    k.cash < req.cash ||
    k.food < 80 + Math.ceil(k.pop * 0.12) ||
    k.stability < req.stability ||
    w.year % 4 ||
    k.cities.some((c) => w.year - c.year < req.cooldown) ||
    !k.cities.some((c) => c.work?.boards >= 4 && c.work?.tools >= 2)
  )
    return;
  const pos = site(w, k);
  if (pos < 0 || k.cities.length > cap24(k) || !pay(k, k.cities.reduce((a,b)=>a.people>b.people?a:b), 1.5)) return;
  let name = ["", "Teluk ", "Bukit ", "Sari ", "Lembah ", "Hulu ", "Pesisir ", "Tanjung ", "Rimba ", "Kuala ", "Dataran ", "Bandar "][n] + k.name;
  if(w.ruins16?.some(r=>r.pos===pos)) { log(w,k,"Membangun kembali reruntuhan "+w.ruins16.find(r=>r.pos===pos).name); w.ruins16=w.ruins16.filter(r=>r.pos!==pos); }
  k.cities.push({
    pos,
    name,
    province: name,
    year: w.year,
    works: 0,
    built: w.year + 6,
    loyalty: 80,
  });
  const donor = k.cities
    .slice(0, -1)
    .reduce((a, b) => (a.people > b.people ? a : b));
  const moved = Math.min(95, Math.floor(donor.people * 0.3));
  donor.people -= moved;
  local(k.cities.at(-1), moved, 0);
  const workshop = k.cities.find(
    (c) => c.work?.boards >= 4 && c.work?.tools >= 2,
  ).work;
  workshop.boards -= 4;
  workshop.tools -= 2;
  k.cash -= 55;
  k.cost += 55;
  k.food -= 80;
  sync(k);
  const start = Math.min(30, donor.stock[0]);
  donor.stock[0] -= start;
  k.cities.at(-1).stock[0] += start;
  log(w, k, "mendirikan " + name + " · 55 koin dan 80 pangan");
}
