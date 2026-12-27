import {tier,arm} from "./arsenal18.js";import { army } from "./living17.js";
import { near, rand, yields } from "./generator.js";
import { log } from "./history.js";
import { provinceIndex } from "./realms.js";
import { crown } from "./dynasty.js";
import { sync } from "./economy.js";
export const forts = [
  "Tanpa benteng",
  "Palisade",
  "Menara kayu",
  "Tembok batu",
  "Benteng berlapis",
  "Bastion",
  "Benteng baja",
];
export const traits = [
  "Ahli siasat · serangan +15%",
  "Penjaga batas · pertahanan +15%",
  "Insinyur · biaya koin benteng −25%",
  "Pendamai · AI menghindari perang sumber daya",
  "Logistik · biaya pangan kampanye −50%",
];
export const talent = (p) =>
  p.talent ?? Math.abs(p.born * 31 + p.house * 17 + p.mind) % 5;
export const unlocked = (k, w) =>
  Math.floor(Math.min(...k.stateTech.points, w.peoples[k.culture].points[1]));
export function quote(k, c) {
  let n = (c.fort || 0) + 1;
  return [
    Math.ceil((15 + 5 * n) * (talent(crown(k)) === 2 ? 0.75 : 1)),
    n <= 2 ? 8 : 4,
    n >= 3 ? 8 : 0,
    n >= 5 ? 4 : 0,
  ];
}
export function buildFort(w, k, c) {
  let [cost, ...materials] = quote(k, c),
    n = (c.fort || 0) + 1;
  if (
    !k.cities.includes(c) ||
    k.end ||
    n > unlocked(k, w) ||
    k.cash < cost ||
    materials.some((m, i) => c.stock[i + 1] < m)
  )
    return false;
  c.fort = n;
  k.cash -= cost;
  k.cost += cost;
  c.expense += cost;
  c.balance -= cost;
  materials.forEach((m, i) => (c.stock[i + 1] -= m));
  log(w, k, forts[n] + " dibangun di " + c.name);
  return true;
}
export const causes = [
  "Rebut kembali wilayah yang hilang",
  "Sengketa lahan subur karena cadangan pangan rendah",
  "Sengketa hutan karena kekurangan kayu",
  "Sengketa tambang karena kekurangan besi",
  "Perebutan perbatasan strategis",
];
export function claim(w, a, b, l) {
  if (
    !w.war ||
    a.end ||
    b.end ||
    a.regent >= 0 ||
    l.pact > w.year ||
    l.nap > w.year ||
    l.peace > w.year ||
    l.war ||
    a.pop < 80 || army(a).active < 2 ||
    a.stability < 40 ||
    a.cash < 12 ||
    a.food < a.pop * 0.08 ||
    w.links.some(
      (x) => x.war && [x.a, x.b].some((i) => i === a.id || i === b.id),
    )
  )
    return null;
  let best = null;
  const timber = a.cities.reduce((s, c) => s + c.stock[1], 0) < 10,
    iron = a.cities.reduce((s, c) => s + c.stock[3], 0) < 6;
  for (let p = 0; p < 9216; p++) {
    if (
      w.owner[p] !== b.id ||
      b.cities.some((c) => c.pos === p) ||
      !near(p).some((q) => w.owner[q] === a.id)
    )
      continue;
    let cause =
      l.loss?.owner === a.id && l.loss.pos === p && w.year - l.loss.year <= 60
        ? 0
        : a.food < a.pop * 0.5 && yields[w.land[p]] >= 12
          ? 1
          : timber && w.land[p] === 4
            ? 2
            : iron && w.land[p] === 5
              ? 3
              : w.aggression23>0&&l.trust<-(w.aggression23===2?10:35)&&a.food>a.pop*.35&&a.stability>=60?4:-1;
    if (cause >= 0 && (!best || cause < best.cause))
      best = { cause, pos: p, attacker: a.id, start: w.year };
  }
  return best;
}
function note(w, a, b, s) {
  log(w, a, "melawan " + b.name + " · " + s);
  w.events[0].push(b.id);
}
export function attackChance(w,x,y){
 const bold=crown(x).mind===2
 if(w.aggression23===undefined)return bold ? .65 : .28
 const advantage=army(x).active>army(y).active
 return Math.max(.02,[.16,.42,.72][w.aggression23]+(bold ? .15 : 0)+(advantage ? .09 : -.06)-(x.crisis ? .24 : 0))
}
export function declare(w, a, b, l) {
  const d = claim(w, a, b, l);
  if (!d) return false;
  l.war = d;
  if (l.accord > w.year) { l.accord = w.year; a.reputation16 = Math.max(0,(a.reputation16 ?? 50)-12); }
  l.trust = Math.max(-100, Math.min(-25, l.trust - 25));
  note(
    w,
    a,
    b,
    "menyatakan perang · " +
      causes[d.cause] +
      " (" +
      (d.pos % 96) +
      ", " +
      Math.floor(d.pos / 96) +
      ")",
  );
  return true;
}
export function campaigns(w) {
  for (const k of w.ks)
    if (!k.end && k.id !== w.ruler && w.year % 5 === 0 && k.cash > 65) {
      for (const c of k.cities) if (k.cash > 65) buildFort(w, k, c);
    }
  for (const l of w.links) {
    let a = w.ks[l.a],
      b = w.ks[l.b];
    if (!l.war) {
      if (!w.war || a.end || b.end || w.year % [8,5,3][w.aggression23??1] || l.trust >= 30) continue;
      if (rand(w) < 0.5) [a, b] = [b, a];
      for (let [x, y] of [
        [a, b],
        [b, a],
      ]) {
        if (
          w.ruler === x.id ||
          x.pop < y.pop * 0.65 ||
          rand(w) > attackChance(w,x,y)
        )
          continue;
        const d = claim(w, x, y, l);
        if (
          d &&
          (d.cause === 0 || talent(crown(x)) !== 3) &&
          x.pop >= y.pop * 0.75 && declare(w, x, y, l)
        )
          break;
      }
      continue;
    }
    const d = l.war;
    if (d.attacker === b.id) [a, b] = [b, a];
    const p = d.pos,
      c = b.cities[provinceIndex(b, p)],
      cost = Math.ceil(Math.max(1,army(a).active) * (talent(crown(a)) === 4 ? 0.015 : 0.03));
    let outcome = "";
    if (
      !w.war ||
      a.end ||
      b.end ||
      w.owner[p] !== b.id ||
      b.cities.some((c) => c.pos === p) ||
      !near(p).some((q) => w.owner[q] === a.id) ||
      l.pact > w.year ||
      l.peace > w.year
    )
      outcome = "perang dihentikan";
    else if (a.cash < 4 || a.food < cost || a.pop < 50 || army(a).active < 2)
      outcome = "mundur karena kehabisan bekal";
    else {
      a.cash -= 4;
      a.cost += 4;
      a.food -= cost;
      a.pop = Math.max(12, a.pop - Math.min(army(a).active,Math.ceil(a.pop * 0.012)));
      a.stability = Math.max(15, a.stability - 2);
      sync(a);
      if (w.year - d.start < 3) continue;
      const allies = w.links.filter(
        (x) => x.pact > w.year && (x.a === b.id || x.b === b.id),
      ).length;
      const off =
        arm(a,army(a).active)*(1+.045*tier(a,1))*Math.max(1,army(a).active) * (talent(crown(a)) === 0 ? 1.15 : 1) * (1 + a.tech * 0.05);
      const def =
        arm(b,army(b).active)*(1+.045*tier(b,0))*Math.max(1,army(b).active) *
        (b.government === 0 ? 1.1 : 1) *
        (talent(crown(b)) === 1 ? 1.15 : 1) *
        (1 + b.tech * 0.05) *
        (1 + 0.18 * (c.fort || 0) + 0.25 * allies);
      if (rand(w) < off / (off + def)) {
        w.owner[p] = a.id;
        crown(a).lands++;
        l.loss = { pos: p, owner: b.id, year: w.year };
        b.stability = Math.max(15, b.stability - 8);
        outcome =
          "merebut petak " +
          (p % 96) +
          ", " +
          Math.floor(p / 96) +
          " dari " +
          c.province;
      } else
        outcome =
          "dipukul mundur di " + c.province + " · " + forts[c.fort || 0];
    }
    delete l.war;
    l.peace = w.year + 12;
    note(w, a, b, outcome + " · " + causes[d.cause] + " · damai 12 tahun");
  }
}
