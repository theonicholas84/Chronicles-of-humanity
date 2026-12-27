import { successionClaim } from "./diplomacy16.js";
import { log } from "./history.js";
import { rand } from "./generator.js";
import { pair, report } from "./kingdoms.js";
export const houses = [
  "Aster",
  "Damar",
  "Sevrin",
  "Nara",
  "Lorien",
  "Kirana",
  "Valen",
  "Harsa",
  "Aldor",
  "Serai",
  "Arden",
  "Meru",
];
export const cultures = [
  "Aruna",
  "Nerava",
  "Karsa",
  "Sagara",
  "Elari",
  "Ordan",
];
export const faiths = [
  "Fajar",
  "Pohon Tua",
  "Bintang",
  "Pasang",
  "Api Abadi",
  "Langit",
];
export const minds = ["Pengayom", "Pemikir", "Penakluk", "Diplomat"];
const pick = (w, n) => Math.floor(rand(w) * n);
function person(w, born, house) {
  return {
    name:
      ["Ir", "Sel", "Rav", "Dar", "El", "Az", "Mir", "Sen", "Tor", "Kes"][
        pick(w, 10)
      ] + ["ian", "ara", "en", "iel", "is", "ora", "ya", "on"][pick(w, 8)],
    born,
    house,
    mind: pick(w, 4),
  };
}
export function found(w) {
  w.v = 3;
  w.succession = true;
  for (let k of w.ks) {
    let p = person(w, w.year - k.age, k.id);
    p.name = k.king;
    k.line = [
      {
        ...p,
        start: k.since,
        parent: -1,
        spouse: null,
        heir: null,
        reason: "Awal catatan",
        cities: 0,
        lands: 0,
        eras: 0,
      },
    ];
    k.culture = k.id;
    k.faith = k.id;
    k.influence = Array(w.ks.length).fill(0);
  }
  return w;
}
export const crown = (k) => k.line.at(-1);
export function court(w, k) {
  let p = crown(k);
  k.age = w.year - p.born;
  if (!p.spouse && !p.heir && k.age >= 18 && k.age <= 48) {
    let ally = w.links
      .filter((l) => l.a === k.id || l.b === k.id)
      .sort((a, b) => b.trust - a.trust)
      .find(
        (l) =>
          !w.ks[l.a].end &&
          !w.ks[l.b].end &&
          l.trust >= 20 &&
          crown(w.ks[l.a === k.id ? l.b : l.a]).house !== p.house,
      );
    if (ally) {
      let other = w.ks[ally.a === k.id ? ally.b : ally.a];
      p.spouse = {
        ...person(w, w.year - 18 - pick(w, 16), crown(other).house),
        realm: other.id,
        year: w.year,
      };
      ally.trust = Math.min(100, ally.trust + 12);
      report(
        w,
        ally,
        k.king +
          " menikah dengan " +
          p.spouse.name +
          " dari Wangsa " +
          w.names.houses[p.spouse.house],
      );
    }
  }
  if (
    !p.heir &&
    k.age >= 23 &&
    k.age <= 50 &&
    (!p.spouse || p.spouse.year < w.year) &&
    rand(w) < 0.12
  ) {
    p.heir = person(w, w.year, p.house);
    log(
      w,
      k,
      "lahir pewaris " +
        p.heir.name +
        " dari Wangsa " +
        w.names.houses[p.house],
    );
  }
  if (k.age < 84 && (k.age <= 49 || rand(w) >= (k.age - 49) / 140)) return;
  let age = p.heir ? w.year - p.heir.born : 0;
  let dispute =
    w.succession && (!p.heir || age < 16 || k.stability < 55 || rand(w) < 0.09);
  let overthrown =
    dispute && (!p.heir || rand(w) < (k.stability < 55 ? 0.8 : 0.52));
  let next = overthrown
    ? person(
        w,
        w.year - 23 - pick(w, 20),
        (p.house + 1 + pick(w, houses.length - 1)) % houses.length,
      )
    : p.heir || person(w, w.year - 20 - pick(w, 18), p.house);
  if (k.government !== 0 && k.government !== 3) {
    dispute = false;
    next = person(w, w.year - 28 - pick(w, 15), pick(w, houses.length));
  }
  const claimant = !p.heir && (k.government===0||k.government===3)
    ? w.ks.find(a=>a!==k && !a.end && successionClaim(a,k) && (pair(w,a.id,k.id)?.trust??-100)>=25) : null;
  if(claimant) {
    next=person(w,w.year-25-pick(w,12),crown(claimant).house);
    log(w,k,"Kerabat dari Wangsa "+w.names.houses[next.house]+" mengajukan klaim takhta");
  }
  if (dispute) {
    k.stability = Math.max(15, k.stability - 30);
    log(w, k, "perebutan takhta · stabilitas turun");
  }
  let reason = claimant ? "Klaim dinasti" :
    k.government !== 0 && k.government !== 3
      ? "Pilihan dewan"
      : overthrown
        ? "Wangsa baru"
        : p.heir
          ? "Pewaris langsung"
          : "Kerabat samping";
  k.line.push({
    ...next,
    start: w.year,
    parent: next === p.heir ? k.line.length - 1 : -1,
    heir: null,
    spouse: null,
    reason,
    cities: 0,
    lands: 0,
    eras: 0,
  });
  k.king = next.name;
  k.age = w.year - next.born;
  k.n++;
  k.since = w.year;
  log(
    w,
    k,
    p.name +
      " wafat · " +
      reason +
      " · " +
      k.king +
      " dari Wangsa " +
      w.names.houses[next.house],
  );
}
export function spread(w) {
  for (let l of w.links) {
    if (!l.flow) continue;
    let source = w.ks[l.flow > 0 ? l.a : l.b],
      dest = w.ks[l.flow > 0 ? l.b : l.a];
    dest.influence[source.id] += Math.abs(l.flow);
    if (dest.influence[source.id] < 400) continue;
    dest.influence[source.id] -= 400;
    let key = dest.faith !== source.faith ? "faith" : "culture";
    if (dest[key] === source[key]) continue;
    dest[key] = source[key];
    report(
      w,
      l,
      dest.name +
        " mengadopsi " +
        (key === "faith"
          ? "kepercayaan " + w.names.faiths[dest.faith]
          : "budaya " + w.names.cultures[dest.culture]) +
        " melalui perdagangan",
    );
    l.trust = Math.min(100, l.trust + 5);
  }
}
export function validateCourt(w, int, str) {
  const valid = (p) =>
    p &&
    str(p.name) &&
    Number.isInteger(p.born) &&
    p.born >= -84 &&
    p.born <= w.year &&
    int(p.house, 11) &&
    int(p.mind, 3) &&
    (p.talent === undefined || int(p.talent, 4));
  if (
    typeof w.succession !== "boolean" ||
    !w.ks.every(
      (k) =>
        int(k.culture, 5) &&
        int(k.faith, 5) &&
        Array.isArray(k.influence) &&
        k.influence.length === w.ks.length &&
        k.influence.every((x) => int(x, 399)) &&
        Array.isArray(k.line) &&
        k.line.length &&
        k.line.every(
          (p, i) =>
            valid(p) &&
            int(p.start, w.year) &&
            p.born <= p.start &&
            (!i || p.start > k.line[i - 1].start) &&
            str(p.reason) &&
            (p.parent === -1 || (i > 0 && p.parent === i - 1)) &&
            [p.cities, p.lands, p.eras].every((n) => int(n, 1e8)) &&
            (!p.heir || valid(p.heir)) &&
            (!p.spouse ||
              (valid(p.spouse) &&
                int(p.spouse.realm, w.ks.length - 1) &&
                int(p.spouse.year, w.year))),
        ) &&
        crown(k).name === k.king &&
        (k.end?.year ?? w.year) - crown(k).born === k.age,
    )
  )
    throw Error("Silsilah tidak valid");
}
