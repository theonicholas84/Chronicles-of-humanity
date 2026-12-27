import {loyal, limit as cap24} from "./life.js";
import {pay} from "./timber.js";
import { governorTick } from "./governor16.js";
import { roads } from "./roads.js";
import { economy, active, aggregate, sync } from "./economy.js";
import { identities } from "./identity.js";
import { cityPop, distance } from "./kingdoms.js";
import { log } from "./history.js";
import { generate, yields, near, eras } from "./generator.js";
import { record } from "./technology.js";
export const policies = ["Seimbang", "Lumbung desa", "Akademi", "Pajak ringan"];
export const titles = ["Pusat", "Lumbung", "Niaga", "Perguruan"];
export function dates(t, initial = -1) {
  delete t.marks;
  t.dates = t.points.map((x) =>
    Array.from({ length: 6 }, (_, i) => (x >= i + 1 ? initial : null)),
  );
}
function defaults(w, k) {
  k.regent = -1;
  k.fall = 0;
  k.lost = 0;
  k.inherited = Math.floor(k.tech);
  k.sign = k.id;
  k.policy = 0;
  k.groups = w.ks.map((_, i) => +(i === k.culture));
  for (let c of k.cities) Object.assign(c, { works: 0, loyalty: 80 });
  dates(k.stateTech);
}
export function modernize(w) {
  w.v = 5;
  w.mode = "observer";
  w.ruler = -1;
  w.begin = null;
  for (let k of w.ks) defaults(w, k);
  for (let t of w.peoples) dates(t);
  for (let f of w.frames)
    f.seats = f.data.map((d, i) =>
      w.ks[i].cities.slice(0, d[6]).map((c) => [c.name, c.pos]),
    );
  return identities(w);
}
export function startEra(w, n) {
  if (!Number.isInteger(n) || n < 0 || n > 6 || w.year !== 0)
    throw Error("Era awal tidak valid");
  if (w.events[0]?.[2].startsWith("Awal dunia ·")) w.events.shift();
  w.begin = n;
  w.cap = Math.max(w.cap, n);
  for (let k of w.ks) {
    k.tech = k.inherited = n;
    k.tech18=Array(4).fill(n*100);
    k.government = n === 0 ? 3 : n === 1 ? 4 : 0;
  }
  for (let t of [...w.peoples, ...w.ks.map((k) => k.stateTech)]) {
    t.points = [n, n];
    dates(t, 0);
  }
  w.frames = [];
  record(w);
  log(w, null, "Awal dunia · " + eras[n]);
  return w;
}
export function provinceIndex(k, pos) {
  let best = Infinity,
    index = 0;
  k.cities.forEach((c, i) => {
    let d = distance(pos, c.pos);
    if (d < best) {
      best = d;
      index = i;
    }
  });
  return index;
}
export function provinces(w, k) {
  let data = k.cities.map((c, i) => ({
    city: c,
    pop: cityPop(k, i),
    land: [],
    yield: 0,
  }));
  w.owner.forEach((id, pos) => {
    if (id === k.id) {
      let p = data[provinceIndex(k, pos)];
      p.land.push(pos);
      p.yield += yields[w.land[pos]];
    }
  });
  return data;
}
export function build(w, k, i, type) {
  let c = k.cities[i];
  if (!c || k.cash < 30 || type === c.works || type < 1 || type > 3 || !pay(k, c))
    return false;
  c.works = type;
  c.built = w.year + 4;
  k.cash -= 30;
  k.cost += 30;
  log(w, k, c.province + " membangun " + titles[type] + " · 30 koin");
  return true;
}
export function establish(w, pos, parent = null, index = -1) {
  let id = w.ks.length;
  if (
    id >= 12 ||
    !Number.isInteger(pos) ||
    !(w.land[pos] > 1) ||
    (!parent &&
      (w.owner[pos] !== -1 ||
        near(pos).filter((j) => w.land[j] > 1 && w.owner[j] === -1).length < 2))
  )
    return false;
  let district = parent && provinces(w, parent)[index];
  if (
    parent &&
    (!district || index === 0 || district.city.pos !== pos || district.pop < 12)
  )
    return false;
  let k = generate(w.seed + "-" + w.year + "-" + pos, 0, 6).ks[id % 6];
  k.id = id;
  k.color = [
    "#ff7868",
    "#66daff",
    "#ffcf51",
    "#ce99ff",
    "#7af4b2",
    "#ff98bc",
    "#d5e356",
    "#ba93ff",
    "#ffbc86",
    "#91cce2",
    "#f49873",
    "#b9dbb0",
  ][id];
  k.name = parent
    ? district.city.province
    : id<4?["Aruna","Talora","Iskara","Nerai"][id]: ["Avara", "Tirun", "Maris", "Kelana", "Aluna", "Veyra", "Nusa", "Adara"][
        id - 4
      ];
  k.pos = pos;
  k.since = w.year;
  k.line[0].start = w.year;
  k.line[0].born = w.year - k.age;
  k.cities = [
    {
      pos,
      name: k.name,
      province: district?.city.province || k.name,
      year: w.year,
      loyalty: 80,
      works: district?.city.works || 0,
    },
  ];
  k.influence = Array(id + 1).fill(0);
  let folk = { points: [0, 0], focus: -1 };
  dates(folk);
  for (let a of w.ks) {
    a.influence.push(0);
    if (id < 6) a.groups.push(0);
    w.links.push({
      a: a.id,
      b: id,
      trust: a === parent ? -35 : 10,
      pact: 0,
      peace: a === parent ? w.year + 10 : 0,
      volume: 0,
      last: -1,
      flow: 0,
    });
  }
  w.ks.push(k);
  if (id < 6) w.peoples.push({ ...folk, failures: 0, retry: 0 });
  defaults(w, k);
  k.sign = id % 6;
  k.culture = k.faith = id % 6;
  k.groups = w.peoples.map((_, i) => +(i === k.culture));
  economy(k);
  if (parent) {
    k.cities = [structuredClone(district.city)];
    k.cities[0].loyalty = 75;
    k.pop = district.pop;
    parent.pop -= k.pop;
    for (let key of ["cash"]) {
      k[key] = Math.floor(parent[key] / parent.cities.length);
      parent[key] -= k[key];
      parent.transfer -= k[key];
      k.transfer += k[key];
    }
    parent.lost++;
    parent.cities.splice(index, 1);
    aggregate(parent);
    aggregate(k);
    k.culture = parent.culture;
    k.faith = parent.faith;
    k.groups = parent.groups.slice();
    k.stateTech = structuredClone(parent.stateTech);
    k.stateTech.retry = 0;
    k.stateTech.failures = 0;
    k.tech18=parent.tech18?.slice()??[0,0,0,0];k.tech = parent.tech;
    k.government = parent.government;
    delete k.cities[0].road;
    k.inherited = Math.floor(parent.tech);
    dates(k.stateTech, -2);
    for (let i of district.land) w.owner[i] = id;
    roads(w, false);
    log(w, parent, k.name + " memisahkan diri");
    w.events[0].push(id);
  } else {
    for (let j of [pos, ...near(pos)])
      if (w.owner[j] === -1 && w.land[j] > 1) w.owner[j] = id;
    log(w, k, "berdiri atas kehendak Pencipta");
  }
  if(w.ruins16?.some(r=>r.pos===pos)){
    log(w,k,"Menghuni kembali "+w.ruins16.find(r=>r.pos===pos).name);
    w.ruins16=w.ruins16.filter(r=>r.pos!==pos);
  }
  return true;
}
export function govern(w) {
  for (let k of active(w)) {
    // A prolonged loss of authority makes the realm a tributary until recovery.
    if (k.stability <= 25 && k.cash === 0) k.fall++;
    else k.fall = 0;
    if (k.fall >= 12 && k.regent < 0 && w.war) {
      let protector = active(w)
        .filter(
          (x) =>
            x.id !== k.id &&
            x.regent === -1 &&
            x.stability > 60 &&
            x.pop > k.pop,
        )
        .sort((a, b) => distance(a.pos, k.pos) - distance(b.pos, k.pos))[0];
      if (protector) {
        for (let v of w.ks) if (v.regent === k.id) v.regent = protector.id;
        k.regent = protector.id;
        k.fall = 0;
        log(w, k, "pemerintahan runtuh · menjadi vasal " + protector.name);
      }
    }
    if (k.regent >= 0) {
      if (k.stability >= 75 && k.cash >= 70) {
        log(w, k, "kembali berdaulat");
        k.regent = -1;
      } else {
        let tribute = Math.min(k.cash, Math.ceil(k.tax * 0.2));
        k.cash -= tribute;
        k.cost += tribute;
        let protector = w.ks[k.regent];
        protector.cash += tribute;
        protector.tax += tribute;
        k.stability = Math.min(100, k.stability + 5);
      }
    }
    let ruling = w.mode === "ruler" && w.ruler === k.id;
    for (let [i, c] of k.cities.entries()) {
      governorTick(w,k,c,i);
      c.loyalty = Math.max(
        0,
        Math.min(
          100,
          c.loyalty +
            (c.office === 1 ? 1 : c.office === 2 ? -1 : 0) +
            (k.government === 2 || k.government === 4 ? 1 : 0) +
            (c.shortage ? -8 : k.stability < 45 ? -4 : 2) + loyal(k, i),
        ),
      );
      if (!ruling && !c.works && k.cash > 130 && w.year % 10 === 0)
        build(
          w,
          k,
          i,
          c.shortage || k.food < k.pop * 0.25 ? 1 : c.port >= 0 ? 2 : 3,
        );
      if (i && c.loyalty <= (k.cities.length > cap24(k) ? 35 : 15) && w.war) {
        log(w, k, "pemberontakan di " + c.province);
        if (!establish(w, c.pos, k, i)) {
          c.loyalty = 55;
          k.food = Math.floor(k.food * 0.8);
        }
        break;
      }
    }
    if (w.year % 5 === 0)
      k.groups = k.groups.map(
        (v, i) => v * 0.95 + (k.culture === i ? 0.05 : 0),
      );
  }
  for (let l of w.links) {
    if (!l.flow) continue;
    let a = w.ks[l.a],
      b = w.ks[l.b];
    if (!a.crisis && !b.crisis) continue;
    if (b.crisis) [a, b] = [b, a];
    if (b.crisis || a.pop < 60) continue;
    let n = Math.ceil(a.pop * 0.015);
    a.pop -= n;
    b.pop += n;
    b.groups = b.groups.map(
      (v, i) => (v * (b.pop - n) + n * a.groups[i]) / b.pop,
    );
    log(w, a, n + " jiwa bermigrasi ke " + b.name);
    w.events[0].push(b.id);
  }
}
export function validateRealms(w, int) {
  if (
    !["observer", "creator", "ruler"].includes(w.mode) ||
    !(w.mode === "ruler" ? int(w.ruler, w.ks.length - 1) : w.ruler === -1) ||
    !(w.begin === null || int(w.begin, 6))
  )
    throw Error("Mode tidak valid");
  for (let k of w.ks)
    if (
      !(
        k.regent === -1 ||
        (int(k.regent, w.ks.length - 1) && k.regent !== k.id)
      ) ||
      !int(k.fall, 1e8) ||
      !int(k.lost, 1e8) ||
      !int(k.inherited, 6) ||
      !int(k.sign, 5) ||
      !int(k.policy, 3) ||
      !Array.isArray(k.groups) ||
      k.groups.length !== Math.min(6, w.ks.length) ||
      !k.groups.every((x) => Number.isFinite(x) && x >= 0 && x < 1.001) ||
      Math.abs(k.groups.reduce((a, b) => a + b, 0) - 1) > 0.0001 ||
      !k.cities.every((c) => int(c.works, 3) && int(c.loyalty, 100))
    )
      throw Error("Provinsi tidak valid");
  for (let t of [...w.peoples, ...w.ks.map((k) => k.stateTech)])
    if (
      !Array.isArray(t.dates) ||
      t.dates.length !== 2 ||
      !t.dates.every(
        (row, i) =>
          Array.isArray(row) &&
          row.length === 6 &&
          row.every((y, j) =>
            j < Math.floor(t.points[i])
              ? y === -3 || y === -1 || y === -2 || int(y, w.year)
              : y === null,
          ),
      )
    )
      throw Error("Tanggal riset tidak valid");
  for (let f of w.frames)
    if (
      !Array.isArray(f.seats) ||
      f.seats.length !== f.data.length ||
      !f.seats.every(
        (list, i) =>
          Array.isArray(list) &&
          list.length === f.data[i][6] &&
          list.every(
            (c) =>
              typeof c[0] === "string" &&
              int(c[1], 9215) &&
              (c.length === 2 ||
                ((c.length === 4 ||
                  ((c.length === 5 || (c.length === 6 && int(c[5], 6))) &&
                    (c[4] === null || int(c[4], 1e6)))) &&
                  typeof c[2] === "string" &&
                  int(c[3], 3))),
          ),
      )
    )
      throw Error("Arsip provinsi tidak valid");
}
