import {storehouse} from "./arsenal18.js";
import { elect, permitted } from "./regimes.js";
import { active, aggregate, governments, room, sync } from "./economy.js";
import { establish } from "./realms.js";
import { near, rand } from "./generator.js";
import { log } from "./history.js";
export function policy(w, k) {
  if (w.ruler === k.id) return k.policy;
  if(k.ai21===4&&k.cash>25)return 3;
  if(k.ai21===1)return 1;
  if(k.ai21===3||k.ai21===2)return 0;
  if (k.stability < 47 && k.cash > 25) return 3;
  if (k.crisis || k.food < k.pop * 0.24) return 1;
  if (
    k.tech < w.cap &&
    k.cash > 110 &&
    k.food > k.pop * 0.55 &&
    (k.trait === 2 || k.tech < 2)
  )
    return 2;
  return 0;
}
export function retire(w, k, target = null) {
  if (
    k.end ||
    active(w).length <= 1 ||
    (target &&
      (target.end ||
        target === k ||
        target.cities.length + k.cities.length > 12))
  )
    return false;
  const cause = target
    ? "Bersatu dengan " + target.name
    : "Runtuh karena krisis berkepanjangan";
  k.end = { year: w.year, pop: k.pop, cash: k.cash, reason: cause };
  for (let i = 0; i < 9216; i++)
    if (w.owner[i] === k.id) w.owner[i] = target?.id ?? -1;
  if (target) {
    target.groups = target.groups.map(
      (v, i) => (v * target.pop + k.groups[i] * k.pop) / (target.pop + k.pop),
    );
    target.cities.push(
      ...structuredClone(k.cities).map((c) => {
        delete c.road;
        return c;
      }),
    );
    if(k.depot18){const reserve=storehouse(target);reserve.weapons=Math.min(120,reserve.weapons+k.depot18.weapons);k.depot18.goods.forEach((qty,j)=>target.cities[0].stock[j]+=qty)}
    target.transfer += k.cash;
    target.cash += k.cash;
    target.absorbed += k.cities.length;
    const next = target.government >= 3 ? 4 : 2;
    if (permitted(target, next)) target.government = next;
    target.reform = w.year;
    aggregate(target);
  } else {
    w.ruins16 ??= [];
    for(const c of k.cities) {
      w.ruins16=w.ruins16.filter(r=>r.pos!==c.pos);
      w.ruins16.push({pos:c.pos,year:w.year,name:c.name,realm:k.id});
    }
    if(w.ruins16.length>240) w.ruins16.splice(0,w.ruins16.length-240);
    // Some residents seek refuge. The remaining population leaves the simulated economy.
    let host = active(w).sort((a, b) => b.food - a.food)[0];
    let n = Math.floor(k.pop * 0.4);
    host.cities[0].people += n;
    aggregate(host);
    log(w, host, n + " pengungsi dari " + k.name);
  }
  k.pop = k.cash = k.food = 0;
  k.regent = -1;
  for (let v of w.ks) if (v.regent === k.id) v.regent = -1;
  for (let l of w.links)
    if (l.a === k.id || l.b === k.id) {
      l.flow = 0;
      l.pact = 0;
      l.nap = 0; l.accord=0;
      l.last = -1;
    }
  w.shipments = w.shipments.filter((s) => s.a !== k.id && s.b !== k.id);
  if (w.ruler === k.id) {
    w.ruler = -1;
    w.mode = "observer";
  }
  if (w.favor === k.id) w.favor = -1;
  log(w, k, cause);
  if (target) w.events[0].push(target.id);
  return true;
}
export function politics(w) {
  for (let k of active(w)) {
    sync(k);
    k.distress =
      (k.stability <= 25 && k.crisis && k.cash < 8) || k.pop <= 18
        ? k.distress + 1
        : Math.max(0, k.distress - 2);
    if (k.distress >= 14 && retire(w, k)) continue;
    if (
      k.government === 3 &&
      permitted(k, 4) &&
      (k.cities.length >= 2 || k.pop >= 300) &&
      k.stability >= 45
    ) {
      k.government = 4;
      log(w, k, "para tetua membentuk konfederasi suku");
    } else if (
      k.government === 4 &&
      k.stateTech.points[0] >= 2 &&
      w.peoples[k.culture].points[0] >= 1 &&
      k.stability >= 55 &&
      k.pop >= 400
    ) {
      k.government = elect(k);
      k.reform = w.year;
      log(w, k, "konfederasi menjadi " + governments[k.government]);
    } else if (
      k.government < 3 &&
      w.year % 20 === 0 &&
      w.year - (k.reform ?? 0) >= 60
    ) {
      const g = elect(k);
      if (g !== k.government) {
        k.government = g;
        k.reform = w.year;
        log(w, k, "pemerintahan berubah menjadi " + governments[g]);
      }
    }
    k.commerce = Math.min(
      1,
      (k.commerce ?? 0) * 0.94 +
        (0.06 * k.exports) / Math.max(1, k.exports + k.tax + k.imports),
    );
    k.prosper =
      k.exports + k.imports > 0
        ? Math.min(40, k.prosper + 2)
        : Math.max(0, k.prosper - 1);
  }
  if (!w.year || w.year % 25 !== 0) return;
  for (let l of w.links) {
    let a = w.ks[l.a],
      b = w.ks[l.b];
    if (
      a.end ||
      b.end ||
      l.trust < 80 ||
      l.pact <= w.year ||
      l.volume < 80 ||
      l.last < w.year - 8
    )
      continue;
    if (a.pop > b.pop) [a, b] = [b, a];
    if (
      (a.culture === b.culture || a.regent === b.id) &&
      a.pop < b.pop * 0.55 &&
      rand(w) < 0.18
    )
      retire(w, a, b);
  }
  if (w.size23 || !room(w) || w.year % 100 !== 0) return;
  // A frontier community must be viable and remote from existing towns.
  let start = Math.floor(rand(w) * 9216);
  for (let j = 0; j < 9216; j++) {
    let i = (start + j) % 9216;
    if (
      w.land[i] !== 3 ||
      w.owner[i] !== -1 ||
      near(i).some((v) => w.land[v] < 2 || w.owner[v] >= 0)
    )
      continue;
    if (
      active(w).some((k) =>
        k.cities.some(
          (c) =>
            Math.hypot(
              (c.pos % 96) - (i % 96),
              Math.floor(c.pos / 96) - Math.floor(i / 96),
            ) < 12,
        ),
      )
    )
      continue;
    if (establish(w, i)) {
      let k = w.ks.at(-1);
      w.events.shift();
      log(w, k, "komunitas perbatasan mendirikan negeri merdeka");
      break;
    }
  }
}
