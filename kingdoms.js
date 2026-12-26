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
  l.peace > w.year
    ? "Gencatan senjata"
    : l.pact > w.year
      ? "Aliansi"
      : l.trust < 0
        ? "Tegang"
        : l.trust >= 30
          ? "Bersahabat"
          : "Netral";
export const cityPop = (k, i) =>
  i
    ? Math.floor(k.pop / (k.cities.length + 1))
    : k.pop - (k.cities.length - 1) * Math.floor(k.pop / (k.cities.length + 1));
export const rank = (p) => (p < 140 ? "Desa" : p < 450 ? "Kota" : "Metropolis");
export function report(w, l, s) {
  log(w, w.ks[l.a], w.ks[l.b].name + " · " + s);
  w.events[0].push(l.b);
}
export function exchange(w, l) {
  let a = w.ks[l.a],
    b = w.ks[l.b];
  l.flow = 0;
  if (!w.trade || l.trust < 0 || l.peace > w.year) return;
  let [seller, buyer] = a.food / a.pop > b.food / b.pop ? [a, b] : [b, a];
  let d = distance(a.pos, b.pos);
  if (
    d >
    36 +
      Math.floor(Math.max(a.stateTech.points[1], b.stateTech.points[1])) * 5 +
      (a.trait === 3 || b.trait === 3 ? 18 : 0)
  )
    return;
  let reserve = seller.trait === 3 ? 0.3 : 0.48;
  let need = Math.ceil(buyer.pop * 0.35) - buyer.food;
  let units = Math.min(
    Math.floor((seller.food - seller.pop * reserve) / 5),
    Math.ceil(need / 5),
    buyer.cash,
    5 + seller.cities.length * 3 + Math.floor(seller.tech) * 2,
  );
  if (units <= 0) return;
  seller.food -= units * 5;
  buyer.food += units * 5;
  seller.cash += units;
  buyer.cash -= units;
  seller.exports += units;
  buyer.imports += units;
  l.flow = units * 5 * (seller === a ? 1 : -1);
  l.volume += units * 5;
  if (l.last < 0 || w.year - l.last > 20)
    report(
      w,
      l,
      seller.name + " mengirim " + units * 5 + " pangan ke " + buyer.name,
    );
  l.last = w.year;
  l.trust = Math.min(
    100,
    l.trust + (a.line.at(-1).mind === 3 || b.line.at(-1).mind === 3 ? 6 : 4),
  );
}
export function diplomacy(w) {
  for (let l of w.links) {
    let a = w.ks[l.a],
      b = w.ks[l.b];
    if (l.peace === w.year) report(w, l, "gencatan senjata usai");
    if (l.pact === w.year) {
      report(w, l, "aliansi berakhir");
      l.trust -= 24;
    }
    if (w.year % 5 === 0) {
      let pressure = distance(a.pos, b.pos) < 14 && w.war;
      l.trust = bound(
        l.trust +
          (pressure
            ? -3
            : l.last >= 0 && w.year - l.last <= 5
              ? 2
              : l.trust > 20
                ? -2
                : 1),
        -100,
        100,
      );
    }
    exchange(w, l);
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
export function settle(w, k, area) {
  let n = k.cities.length;
  if (
    n >= 4 ||
    k.pop < 240 * n ||
    area < 22 * n ||
    k.cash < 55 ||
    k.food < 80 ||
    k.stability < 55
  )
    return;
  let pos = -1,
    best = 3;
  for (let i = 0; i < 9216; i++)
    if (w.owner[i] === k.id) {
      let score = Math.min(...k.cities.map((c) => distance(i, c.pos)));
      if (score > best) {
        best = score;
        pos = i;
      }
    }
  if (pos < 0) return;
  let name = ["", "Teluk ", "Bukit ", "Sari "][n] + k.name;
  k.cities.push({ pos, name, year: w.year, works: 0, loyalty: 80 });
  k.cash -= 55;
  k.cost += 55;
  k.food -= 80;
  log(w, k, "mendirikan " + name + " · 55 koin dan 80 pangan");
}
