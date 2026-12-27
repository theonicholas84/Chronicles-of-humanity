import {checkCouncil} from "./council.js";
import {validate18} from "./arsenal18.js";import { verifyCargo } from "./freight.js";
import { identities, verifyNames } from "./identity.js";
import { upgrade7, validateEconomy } from "./economy.js";
import { modernize, validateRealms } from "./realms.js";
import { initialize, validateAtlas } from "./technology.js";
import { found, validateCourt } from "./dynasty.js";
import { upgrade } from "./kingdoms.js";
export function decode(raw) {
  let w = JSON.parse(raw),
    int = (x, m) => Number.isInteger(x) && x >= 0 && x <= m,
    str = (s) => typeof s === "string" && s.length <= 240;
  if (
    ![1, 2, 3, 4, 5, 6, 7].includes(w.v) ||
    !str(w.seed) ||
    !str(w.name) ||
    !int(w.year, 1e8) ||
    !int(w.state, 4294967295) ||
    !int(w.cap, 6) ||
    (w.settle23!==undefined&&typeof w.settle23!=='boolean')||
    (w.urban23!==undefined&&(!w.urban23||typeof w.urban23!=='object'||Array.isArray(w.urban23)||!Object.entries(w.urban23).every(([p,v])=>int(+p,9215)&&v===1)))||
    !int(w.type, 8)|| (w.size23!==undefined&&![48,72,96].includes(w.size23)) || (w.aggression23!==undefined&&!int(w.aggression23,2)) ||
    ![w.war, w.plague, w.famine].every((x) => typeof x === "boolean") ||
    !Array.isArray(w.ks) ||
    w.ks.length < 1 ||
    w.ks.length > (w.v === 7 ? 12 : 6) ||
    !int(w.until, 1e8 + 25) ||
    !(
      w.favor === -1 ||
      (int(w.favor, w.ks.length - 1) &&
        w.until > w.year &&
        w.until <= w.year + 25)
    ) ||
    ![w.land, w.owner].every((a) => Array.isArray(a) && a.length === 9216) ||
    !w.land.every((v) => int(v, 7)) ||
    !w.owner.every(
      (v, i) => v === -1 || (int(v, w.ks.length - 1) && w.land[i] > 1),
    ) ||
    !w.ks.every(
      (k, i) =>
        k.id === i &&
        int(k.pos, 9215) &&
        ((w.v === 7 && k.end) || w.owner[k.pos] === i) &&
        str(k.name) &&
        str(k.king) &&
        int(k.age, 84) &&
        int(k.trait, 3) &&
        int(k.n, 1e8) &&
        int(k.since, w.year) &&
        Number.isFinite(k.tech) &&
        k.tech >= 0 &&
        k.tech <= 6 &&
        int(k.pop, 1e6) &&
        ((w.v === 7 && k.end) || k.pop > 0) &&
        int(k.food, 1e6) &&
        typeof k.crisis === "boolean",
    ) ||
    !Array.isArray(w.events) ||
    w.events.length > 3000 ||
    !w.events.every(
      (e) =>
        Array.isArray(e) &&
        int(e[0], w.year) &&
        (e[1] === -1 || int(e[1], w.ks.length - 1)) &&
        str(e[2]),
    )
  )
    throw Error("Format atau versi save tidak cocok");
  if (w.v === 1) return initialize(found(upgrade(w)));
  validate(w, int, str);
  if (w.v === 2) return initialize(found(w));
  validateCourt(w, int, str);
  if (w.v === 3) return initialize(w);
  validateAtlas(w, int);
  if (w.v === 4) return modernize(w);
  validateRealms(w, int);
  if (w.v === 5) return identities(w);
  verifyNames(w);
  if (w.v === 6) return upgrade7(w);
  validateEconomy(w, int);
  if (
    w.ks.some((k) =>
      k.cities.some((c) => c.fort !== undefined && !int(c.fort, 6)),
    ) ||
    w.links.some(
      (l) =>
        (l.war !== undefined &&
          (!l.war ||
            ![l.a, l.b].includes(l.war.attacker) ||
            !int(l.war.start, w.year) ||
            !int(l.war.cause, 4) ||
            !int(l.war.pos, 9215))) ||
        (l.loss !== undefined &&
          (!l.loss ||
            ![l.a, l.b].includes(l.loss.owner) ||
            !int(l.loss.year, w.year) ||
            !int(l.loss.pos, 9215))),
    )
  )
    throw Error("Data pertahanan rusak");
  for (const t of [...w.peoples, ...w.ks.map((k) => k.stateTech)])
    if (
      t.marks !== undefined &&
      (!t.marks ||
        Array.isArray(t.marks) ||
        typeof t.marks !== "object" ||
        Object.entries(t.marks).some(
          ([i, y]) => !/^([0-9]|1[0-9]|2[0-3])$/.test(i) || !int(y, w.year),
        ))
    )
      throw Error("Tanggal penemuan rusak");
  if (
    w.watch !== undefined &&
    (!Number.isInteger(w.watch) || w.watch < -1 || w.watch >= w.ks.length)
  )
    throw Error("Negeri tidak valid");
  if(w.dipFocus16!==undefined && (!Number.isInteger(w.dipFocus16)||w.dipFocus16 < -1||w.dipFocus16>=w.ks.length))
    throw Error("Fokus diplomasi tidak valid");
  if(w.ruins16!==undefined && (!Array.isArray(w.ruins16)||w.ruins16.length>240||
      w.ruins16.some(r=>!int(r.pos,9215)||!int(r.year,w.year)||!str(r.name)||!int(r.realm,w.ks.length-1))))
    throw Error("Arsip reruntuhan tidak valid");
  verifyCargo(w, int);validate18(w,int);for(const k of w.ks)checkCouncil(k,w,int);
  return w;
}
export function save(w, key) {
  let raw = JSON.stringify(w);
  decode(raw);
  localStorage.setItem(key, raw);
}
export function library() {
  return Object.keys(localStorage)
    .filter((k) => /^coh-\d+$/.test(k))
    .sort()
    .reverse()
    .map((key) => {
      try {
        const raw = localStorage.getItem(key);
        return {
          source: key,
          raw,
          key: JSON.parse(raw).v < 7 ? undefined : key,
          w: decode(raw),
        };
      } catch {
        return { source: key, raw: localStorage.getItem(key), key };
      }
    });
}
function validate(w, int, str) {
  let seen = new Set();
  if (
    typeof w.trade !== "boolean" ||
    !Array.isArray(w.links) ||
    w.links.length !== (w.ks.length * (w.ks.length - 1)) / 2 ||
    !w.links.every((l) => {
      let key = l.a + ":" + l.b;
      if (seen.has(key)) return false;
      seen.add(key);
      return (
        int(l.a, w.ks.length - 1) &&
        int(l.b, w.ks.length - 1) &&
        l.a < l.b &&
        int(l.trust + 100, 200) &&
        int(l.peace, w.year + 12) &&
        int(l.pact, w.year + 30) &&
        (l.nap === undefined || int(l.nap,w.year+20)) &&
        (l.accord === undefined || int(l.accord,w.year+15)) &&
        int(l.volume, 1e12) &&
        int(l.flow + 500, 1000) &&
        int(l.last + 1, w.year + 1)
      );
    }) ||
    !w.ks.every(
      (k) =>
        int(k.stability, 100) &&
        (k.army17===undefined || (int(k.army17.active,1e6) && int(k.army17.cost,1e6))) &&
        (k.reputation16 === undefined || int(k.reputation16,100)) &&
        ["tax", "cost", "cash", "imports", "exports", "harvest"].every((f) =>
          int(k[f], 1e8),
        ) &&
        Array.isArray(k.cities) &&
        k.cities.length >= 1 &&
        k.cities.length <= 12 &&
        k.cities[0].pos === k.pos &&
        new Set(k.cities.map((c) => c.pos)).size === k.cities.length &&
        k.cities.every(
          (c) =>
            str(c.name) &&
            int(c.pos, 9215) &&
            ((w.v === 7 && k.end) || w.owner[c.pos] === k.id) &&
            int(c.year, w.year) &&
            (c.living17===undefined || (int(c.living17.kind,3) && int(c.living17.housing,1e7) && int(c.living17.comfort,100) && str(c.living17.rank))) &&
            (c.gov16===undefined || (c.gov16 && str(c.gov16.name) && str(c.gov16.predecessor) &&
              Number.isInteger(c.gov16.born) && c.gov16.born >= -80 && c.gov16.born<=w.year &&
              int(c.gov16.start,w.year) && int(c.gov16.house,11) && int(c.gov16.ambition,100) &&
              int(c.gov16.wealth,500) && int(c.gov16.generation,1e8) && [1,2].includes(c.gov16.role))),
        ),
    )
  )
    throw Error("Data kerajaan tidak valid");
}
export function erase(slot, storage = localStorage) {
  if (
    !/^coh-\d+$/.test(slot.source) ||
    typeof slot.raw !== "string" ||
    storage.getItem(slot.source) !== slot.raw
  )
    throw Error("Slot sudah berubah. Periksa ulang koleksi.");
  storage.removeItem(slot.source);
}
