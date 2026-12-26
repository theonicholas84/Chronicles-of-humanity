import { pair } from "./kingdoms.js";
import { near, yields, rand } from "./generator.js";
export const traits = ["Petani", "Penjelajah", "Cendekia", "Saudagar"];
export function survey(w, k) {
  let area = 0,
    base = 0;
  for (let i = 0; i < 9216; i++)
    if (w.owner[i] === k.id) {
      area++;
      base += yields[w.land[i]];
    }
  return {
    area,
    capacity: Math.round(
      base *
        (1 +
          k.cities.filter((c) => c.works === 1).length * 0.04 +
          (k.cities.length - 1) * 0.035 +
          Math.floor(w.peoples[k.culture].points[0]) * 0.04 +
          (k.trait === 0 ? 0.13 : 0)),
    ),
  };
}
export function frontier(w, k) {
  let best = -Infinity,
    target = -1;
  for (let i = 0; i < 9216; i++)
    if (w.owner[i] === k.id)
      for (let j of near(i)) {
        let enemy = w.owner[j];
        if (
          w.land[j] < 2 ||
          enemy === k.id ||
          (enemy >= 0 &&
            (!w.war ||
              w.ks[enemy].cities.some((c) => c.pos === j) ||
              pair(w, k.id, enemy).trust >= 0 ||
              pair(w, k.id, enemy).peace > w.year ||
              pair(w, k.id, enemy).pact > w.year))
        )
          continue;
        let score =
          yields[w.land[j]] +
          rand(w) * 8 -
          (enemy >= 0 ? (rand(w) < 0.08 ? -12 : 9) : 0) +
          near(j).filter((t) => w.owner[t] === k.id).length * 4;
        if (score > best) {
          target = j;
          best = score;
        }
      }
  return target;
}
