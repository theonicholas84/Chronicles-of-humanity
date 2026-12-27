import {hunting} from "./life.js";
import {logging} from "./timber.js";
import {villageLevel} from './villages23.js'
import {bounds23,clearTown} from "./frontier23.js"
import {portTick,fleet,loads,reach,knots} from "./maritime.js"
import {level20,character} from "./council.js";
import {convoy19,weather,ranks,refine,welfare} from "./seasons.js"
import { army, coinage, tradeReady, price17 } from "./living17.js";
import { fauna, send, incoming, available } from "./freight.js";
import { mill, redistribute, validSupply } from "./supply.js";
import { linked, validRoad } from "./roads.js";
import { bonus } from "./inventions.js";
import { near, rand, yields } from "./generator.js";
import { provinces } from "./realms.js";
import { log } from "./history.js";
export const goods = [
  "Pangan",
  "Kayu",
  "Batu",
  "Besi",
  "Garam",
  "Barang dagang",
];
export const governments = [
  "Monarki",
  "Republik dagang",
  "Dewan provinsi",
  "Suku",
  "Konfederasi suku",
];
export const active = (w) => w.ks.filter((k) => !k.end);
export const room = (w) => w.ks.length < 12;
const zeros = () => Array(6).fill(0);
export function local(c, pop, food) {
  Object.assign(c, {
    people: pop,
    stock: [food, 0, 0, 0, 0, 0],
    output: zeros(),
    port: -1,
    ships: 0,
    income: 0,
    expense: 0,
    balance: 0,
    shortage: 0,
  });
}
export function economy(k) {
  Object.assign(k, {
    transfer: 0,
    government: k.tech >= 2 ? 0 : k.tech >= 1 ? 4 : 3,
    end: null,
    born: k.line[0].start,
    plan: "Menata permukiman",
    distress: 0,
    absorbed: 0,
    prosper: 0,
  });
  let count = k.cities.length,
    p = Math.floor(k.pop / (count + 1)),
    f = Math.floor(k.food / (count + 1));
  k.cities.forEach((c, i) =>
    local(c, i ? p : k.pop - p * (count - 1), i ? f : k.food - f * (count - 1)),
  );
}
export function upgrade7(w) {
  w.v = 7;
  for (let k of w.ks) economy(k);
  w.shipments = [];
  for (let t of [...w.peoples, ...w.ks.map((k) => k.stateTech)]) {
    t.failures = 0;
    t.retry = 0;
  }
  return w;
}
export function sync(k) {
  if (k.end) return;
  for (let food of [false, true]) {
    let delta =
      (food ? k.food : k.pop) -
      k.cities.reduce((a, c) => a + (food ? c.stock[0] : c.people), 0);
    for (let c of k.cities) {
      if (!delta) break;
      let n = Math.max(delta, food ? -c.stock[0] : -c.people);
      if (food) c.stock[0] += n;
      else c.people += n;
      delta -= n;
    }
  }
}
export function aggregate(k) {
  k.pop = k.cities.reduce((a, c) => a + c.people, 0);
  k.food = k.cities.reduce((a, c) => a + c.stock[0], 0);
}
const cache = new WeakMap();
export function path(w, a, b, sea) {
  let table = cache.get(w.land);
  if (!table) {
    table = new Map();
    cache.set(w.land, table);
  }
  let key = a + ":" + b + ":" + sea;
  if (table.has(key)) return table.get(key);
  let queue = [a],
    prev = new Int16Array(9216).fill(-1);
  prev[a] = a;
  for (let j = 0; j < queue.length && prev[b] === -1; j++) {
    for (let v of near(queue[j]))
      if (prev[v] === -1 && bounds23(w,v) && w.land[v] < 2 === sea) {
        prev[v] = queue[j];
        queue.push(v);
      }
  }
  let route = [];
  if (prev[b] !== -1) {
    for (let v = b; v !== a; v = prev[v]) route.push(v);
    route.push(a);
    route.reverse();
  }
  if (table.size >= 2048) table.clear();
  table.set(key, route);
  return route;
}
export function deposits(w, i) {
  let v = w.land[i],
    coast = near(i).find((j) => bounds23(w,j)&&w.land[j] < 2) ?? -1;
  return [
    yields[v],
    v === 4 ? 4 : v === 3 && i % 3 === 0 ? 1 : 0,
    v === 5 ? 5 : v === 7 || i % 7 === 2 ? 1 : 0,
    v === 5 || i % 17 === 3 ? 2 : 0,
    coast >= 0 || v === 6 ? 2 : 0,
    coast,
  ];
}
export function produce(w, k, policy) {
  sync(k);
  k.transfer = 0;
  k.harvest = 0;
  k.exports = k.imports = k.cost = k.tax = 0;
  let drought = w.famine && rand(w) < 0.055;
  for (let p of provinces(w, k)) {
    let c = p.city,
      s = c.stock,
      pop = c.people;
    c.income = c.expense = 0;
    if(w.size23)clearTown(w,k,c);
    let raw = zeros(),
      shore = -1;
    for (let i of p.land) {
      let a = deposits(w, i);
      if(w.urban23?.[i]||w.cut19?.[i]>w.year)a[1]=0;
      for (let j = 0; j < 5; j++) raw[j] += a[j];
      if (a[5] >= 0 && (shore < 0 || i === c.pos)) shore = a[5];
    }
    if (c.port >= 0 && !near(c.port).some((i) => p.land.includes(i))) {
      c.port = -1;
      c.ships = 0;c.dock21=c.fleet21=c.next21=0;
    }
    const town=w.size23?villageLevel(k):0
    let cap = Math.round(
      raw[0] * (town>=2?1.03:1)*
        (1 +
          bonus(w.peoples[k.culture], 0) / 100 +
          (k.government === 3 ? 0.08 : 0) +
          (k.trait === 0 ? 0.13 : 0) +
          (c.works === 1 && !(c.built > w.year) ? 0.18 : 0)),
    );
    let harvest = Math.round(
      Math.min(cap, pop * 1.33 * (1-army(k).active/Math.max(1,k.pop)) * (c.living17?.kind===0 ? 1.08 : 1)) *
        (0.89 + rand(w) * 0.26) *
        (policy === 1 ? 1.12 : 1) *
        (w.favor === k.id ? 1.25 : 1) *
        (drought ? 0.4 : 1)*(town>=7?1.06:town>=1?1.02:1)*[1,1.12,.84][weather(w)]*(1+.015*level20(k,0)+(character(k)===5?.04:0))*(1+.009*ranks(w,k)[0]+(c.tools19 ? .05 : 0)),
    );
    harvest += fauna(
      c,
      p.land.reduce(
        (v, i) => v + (w.urban23?.[i]||w.cut19?.[i]>w.year?0:w.land[i] === 4 ? 5 : w.land[i] === 3 ? 2 : 0),
        0,
      ),
      w.peoples[k.culture].points[0] >= 1.3,
      harvest,
    );
    c.capacity = cap;
    c.output = [
      harvest,
      ...raw
        .slice(1, 5)
        .map((n, i) => Math.min(n, Math.floor(pop / (i === 2 ? 45 : 24)))),
      0,
    ];
    if(town>=3&&raw[1])c.output[1]++
    for (let j = 0; j < 5; j++) s[j] += c.output[j];
    logging(w,k,c,p.land);
    hunting(w,k,c,p.land);
    refine(w,k,c,p.land);
    let craft = mill(c, k);
    function spend(n) {
      k.cash -= n;
      k.cost += n;
      c.expense += n;
    }
    if (
      k.sea21!==2 && shore >= 0 &&
      c.port < 0 &&
      pop >= 45 &&
      s[1] >= 10 &&
      s[2] >= 5 &&
      k.cash >= 22
    ) {
      spend(12);
      s[1] -= 10;
      s[2] -= 5;
      c.port = shore;
      log(w, k, "pelabuhan dibuka di " + c.name);
    }
    if (
      c.port >= 0 &&
      k.sea21!==2 && c.ships < (k.trait === 3 ? 3 : 2) &&
      s[1] >= 8 &&
      k.cash >= 18
    ) {
      spend(6);
      s[1] -= 8;
      c.ships++;
    }
    if (c.ships && w.year % 15 === 0) {
      if (s[1] >= c.ships) s[1] -= c.ships;
      else c.ships--;
    }
    portTick(w,k,c,spend);
    const minted=c.income;
    c.income = Math.min(
      Math.max(0, pop * 2 - k.cash),
      Math.floor(
        ((policy === 3 ? 0.65 : policy === 1 ? 0.8 : 1) *
          (1 + bonus(k.stateTech, 2) / 100)*(1+.03*level20(k,3))*(character(k)===1?.90:1) *
          Math.min(pop, cap) *
          (c.office === 2 ? 1.08 : 1) *
          (linked(w, c) ? 1.1 : 1) *
          k.stability) /
          3700,
      ) + Math.floor(craft / 2),
    );
    k.cash += c.income;
    k.tax += c.income;
    c.income+=minted;
    spend(
      Math.min(
        k.cash,
        Math.ceil(p.land.length / 24) +
          (c.works ? 1 : 0) +
          (policy === 2 && c === k.cities[0] ? 3 : 0),
      ),
    );
    k.harvest += harvest;
  }
  convoy19(w,k);
  redistribute(w, k, path);
  aggregate(k);
}
export function market(w, l) {
  let a = w.ks[l.a],
    b = w.ks[l.b];
  l.flow = 0;
  if (!w.trade || l.trust < 0 || l.peace > w.year || a.end || b.end || !tradeReady(a) || !tradeReady(b)) return;
  let best = null;
  for (let x of a.cities)
    for (let y of b.cities) {
      let land = path(w, x.pos, y.pos, false),
        sea = x.ships && y.ships ? path(w, x.port, y.port, true) : [];
      let maritime =
        sea.length > 0 && (!land.length || sea.length < land.length * 1.6);
      let route = maritime ? sea : land;
      if (
        !route.length ||
        route.length >
          (maritime ? reach[Math.min(fleet(x),fleet(y))] : 40) +
            Math.max(bonus(a.stateTech, 3), bonus(b.stateTech, 3))
      )
        continue;
      for (let j = 0; j < 6; j++) {
        let target = (c) =>
          j === 0
            ? Math.ceil(c.people * 1.32)
            : j === 5
              ? Math.ceil(c.people / 14)
              : j === 4
                ? Math.ceil(c.people / 30) + 3
                : 12;
        let diff = (c) => c.stock[j] - target(c);
        let [from, to, seller, buyer] =
          diff(x) > diff(y) ? [x, y, a, b] : [y, x, b, a];
        let price = coinage(seller)&&coinage(buyer) ? price17(to,j) : [1,1,1,2,1,3][j],
          batch = j ? 1 : 5;
        let max = Math.floor(
          ((maritime ? Math.min(loads[fleet(x)]*x.ships,loads[fleet(y)]*y.ships) : 5)+(w.size23&&villageLevel(seller)>=4?2:0)+level20(seller,4)+(character(seller)===4?2:0)) *
            (seller.government === 1 ? 1.25 : 1) * (from.living17?.kind===2 ? 1.2 : 1) * (l.accord > w.year ? 1.25 : 1),
        );
        let qty = Math.floor(
          Math.min(
            diff(from) / batch,
            (-diff(to) - incoming(w, to, j)) / batch,
            available(w, from, maritime, max),
            (j ? Math.max(0, buyer.cash - 18) : buyer.cash) / price,
          ),
        );
        if (qty <= 0) continue;
        let score =
          (j === 0 && to.stock[0] < to.people ? 100 : 0) +
          (to.work?.used < to.work?.need && [1, 2, 3].includes(j) ? 12 : 0) +
          qty * price +
          (j === 4 ? 3 : 0) -
          route.length * 0.02;
        if (!best || score > best.score)
          best = {
            score,
            from,
            to,
            seller,
            buyer,
            qty: qty * batch,
            cost: qty * price,
            j,
            maritime,
            route,
          };
      }
    }
  if (!best) return;
  let { from, to, seller, buyer, qty, cost, j, maritime, route } = best;
  from.stock[j] -= qty;
  send(
    w,
    from,
    to,
    j,
    qty,
    seller === a ? route : route.slice().reverse(),
    maritime,
    linked(w,from) && linked(w,to),
    knots[Math.min(fleet(from),fleet(to))],
  );
  seller.cash += cost;
  buyer.cash -= cost;
  seller.exports += cost;
  buyer.imports += cost;
  from.income += cost;
  to.expense += cost;
  l.flow = (seller === a ? 1 : -1) * qty;
  l.volume += qty;
  if (l.last < 0 || w.year - l.last > 20)
    log(
      w,
      seller,
      from.name + " mengirim " + qty + " " + goods[j] + " ke " + to.name,
    );
  l.last = w.year;
  l.trust = Math.min(
    100,
    l.trust +
      (seller.government === 1 || seller.line.at(-1).mind === 3 ? 5 : 3),
  );
  w.shipments.push({
    from: from.pos,
    to: to.pos,
    a: seller.id,
    b: buyer.id,
    qty,
    cost,
    j,
    sea: maritime,
    route: seller === a ? route : route.slice().reverse(),
  });
}
export function consume(w, k) {
  let deficit = 0,
    plague = w.plague && rand(w) < 0.018,
    deaths = 0;
  for (let c of k.cities) {
    let p = c.people,
      s = c.stock;
    let need = Math.ceil(p / 32),
      salt = Math.min(need, s[4]),
      lux = Math.min(Math.ceil(p / 35), s[5]);
    s[4] -= salt;
    s[5] -= lux;
    s[1] = Math.max(0, s[1] - Math.floor(p / 85));
    s[2] = Math.max(0, s[2] - Math.floor(p / 85));
    c.shortage = Math.max(0, p - s[0]);
    deficit += c.shortage;
    welfare(w,k,c,salt,lux);
    s[0] = Math.min(Math.max(c.capacity, p), Math.max(0, s[0] - p));
    for (let j = 1; j < 6; j++) s[j] = Math.min(s[j], 40 + Math.floor(p / 3));
    let loss = plague ? Math.floor(p * (1-.08*level20(k,2)) * (salt < need ? 0.18 : 0.13)) : 0;
    deaths += loss;
    let growth =
      p *
        0.05 * (.75+c.sol19/300) *
        (c.work?.used < c.work?.need ? 0.8 : 1) *
        (c.living17 ? .8+.2*c.living17.comfort/100 : 1) *
        (0.5 + k.stability / 180) *
        (1 - p / (1.1 * Math.max(6, c.capacity))) +
      Math.min(p * 0.006, lux * 0.3) -
      c.shortage * 0.24 -
      loss;
    c.people = Math.max(
      6,
      Math.floor(p + Math.max(-p * 0.45, growth) + rand(w)),
    );
    c.balance = c.income - c.expense;
  }
  aggregate(k);
  if (k.pop < 12) {
    k.cities[0].people += 12 - k.pop;
    k.pop = 12;
  }
  if (deaths) log(w, k, "wabah merenggut " + deaths + " jiwa");
  if (deficit && !k.crisis) log(w, k, "kekurangan " + deficit + " pangan");
  k.crisis = deficit > 0;
}
export function validateEconomy(w, int) {
  const list = (x) =>
    Array.isArray(x) && x.length === 6 && x.every((n) => int(n, 1e7));
  if (
    !active(w).length ||
    w.owner.some((id) => id >= 0 && w.ks[id].end) ||
    !w.ks.every(
      (k) =>
        Number.isSafeInteger(k.transfer) &&
        validSupply(k, int) &&
        int(k.government, 4) &&
        k.cities.every((c) => validRoad(w, k, c)) &&
        int(k.distress, 1e8) &&
        int(k.absorbed, 100) &&
        int(k.prosper, 40) &&
        int(k.born, w.year) &&
        typeof k.plan === "string" &&
        (k.end === null
          ? k.pop === k.cities.reduce((s, c) => s + c.people, 0) &&
            k.food === k.cities.reduce((s, c) => s + c.stock[0], 0)
          : k.pop === 0 &&
            int(k.end.year, w.year) &&
            typeof k.end.reason === "string" &&
            int(k.end.pop, 1e6) &&
            int(k.end.cash, 1e8)) &&
        k.cities.every(
          (c) =>
            int(c.people, 1e6) &&
            list(c.stock) &&
            list(c.output) &&
            (c.office === undefined || int(c.office, 2)) &&
            int(c.ships, 3) && (k.sea21===undefined||int(k.sea21,2)) && int(c.dock21??0,3) && int(c.fleet21??0,c.dock21??0) && int(c.next21??0,1e8+4) &&
            (c.port === -1 || (int(c.port, 9215) && w.land[c.port] < 2)) &&
            int(c.income, 1e8) &&
            int(c.expense, 1e8) &&
            Number.isInteger(c.balance) &&
            int(c.shortage, 1e6),
        ),
    ) ||
    !Array.isArray(w.shipments) ||
    w.shipments.length > 66 ||
    !w.shipments.every(
      (s) =>
        int(s.a, w.ks.length - 1) &&
        int(s.b, w.ks.length - 1) &&
        int(s.qty, 500) &&
        int(s.cost, 500) &&
        int(s.from, 9215) &&
        int(s.to, 9215) &&
        int(s.j, 5) &&
        typeof s.sea === "boolean" &&
        Array.isArray(s.route) &&
        s.route.length > 0 &&
        s.route.length <= 180 &&
        s.route.every((p) => int(p, 9215)),
    ) ||
    ![...w.peoples, ...w.ks.map((k) => k.stateTech)].every(
      (t) => int(t.failures, 1e8) && int(t.retry, w.year + 6),
    )
  )
    throw Error("Ekonomi atau arsip tidak valid");
}
