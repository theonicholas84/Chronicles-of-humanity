import { govern } from "./realms.js";
import { record, traditions, institutions } from "./technology.js";
import { court, crown, spread } from "./dynasty.js";
import { bound, settle, diplomacy, pair, report } from "./kingdoms.js";
import { rand, eras } from "./generator.js";
import { survey, frontier } from "./ai.js";
import { log, total } from "./history.js";
export function favor(w, id) {
  w.favor = id;
  w.until = id < 0 ? 0 : w.year + 25;
  log(
    w,
    w.ks[id],
    id < 0 ? "Berkah dicabut" : "Berkah panen hingga tahun " + w.until,
  );
}
export function step(w) {
  w.year++;
  const stats = w.ks.map((k) => survey(w, k));
  for (let k of w.ks) {
    let { capacity: c, area } = stats[k.id],
      p = k.pop,
      r = () => rand(w);
    let policy = w.mode === "ruler" && w.ruler === k.id ? k.policy : 0;
    let harvest = Math.round(
      Math.min(c, p * 1.32) *
        (policy === 1 ? 1.12 : 1) *
        (0.87 + r() * 0.29) *
        (w.favor === k.id ? 1.25 : 1) *
        (w.famine && r() < 0.055 ? 0.38 : 1),
    );
    k.harvest = harvest;
    k.food += harvest - p;
    k.exports = k.imports = 0;
    // Surplus artisans pay a levy. A distributed treasury pays settlement upkeep.
    k.tax = Math.floor(
      ((policy === 3 ? 0.65 : policy === 1 ? 0.8 : 1) *
        (1 + k.cities.filter((c) => c.works === 2).length * 0.08) *
        Math.min(p, c) *
        (1 + Math.floor(k.stateTech.points[0]) * 0.05) *
        k.stability) /
        3800,
    );
    k.tax = Math.min(k.tax, Math.max(0, p * 2 - k.cash));
    k.cash += k.tax;
    k.cost = Math.min(
      k.cash,
      (policy === 2 ? 3 : 0) + Math.ceil(area / 22) + 2 * (k.cities.length - 1),
    );
    k.cash -= k.cost;
  }
  diplomacy(w);
  spread(w);
  traditions(w);
  for (let k of w.ks) {
    let { capacity: c, area } = stats[k.id],
      p = k.pop,
      r = () => rand(w);
    let policy = w.mode === "ruler" && w.ruler === k.id ? k.policy : 0;
    if (policy === 3) k.stability = Math.min(100, k.stability + 4);
    let balance = k.food;
    let oldStability = k.stability;
    k.stability = bound(
      k.stability +
        (crown(k).mind === 0 ? 1 : 0) +
        (balance < 0 ? -12 : k.cash === 0 ? -3 : 2),
      15,
      100,
    );
    if (oldStability >= 45 && k.stability < 45)
      log(
        w,
        k,
        "kerusuhan akibat " +
          (balance < 0 ? "kelangkaan pangan" : "kas kosong"),
      );
    if (oldStability < 45 && k.stability >= 45) log(w, k, "ketertiban pulih");

    k.food = Math.max(0, Math.min(c, balance));
    if (balance < 0 && !k.crisis)
      log(w, k, "kekurangan " + -balance + " pangan");
    k.crisis = balance < 0;
    let change =
      p * 0.07 * (0.5 + k.stability / 180) * (1 - p / (c * 1.1)) +
      Math.min(0, balance) * 0.24;
    if (w.plague && r() < 0.018) {
      let loss = Math.floor(p * 0.16);
      change -= loss;
      log(w, k, "wabah merenggut " + loss + " jiwa");
    }
    k.pop = Math.max(12, Math.floor(p + change + r()));
    court(w, k);
    if (k.tech < w.cap) {
      let old = Math.floor(k.tech);
      institutions(
        w,
        k,
        (policy === 2 ? 1.35 : 1) *
          (1 + k.cities.filter((c) => c.works === 3).length * 0.1) *
          (0.004 + Math.min(p, 900) / 120000) *
          (crown(k).mind === 1 ? 1.2 : 1) *
          (k.trait === 2 ? 1.45 : 1) *
          (k.crisis ? 0.3 : 1),
      );
      if (Math.floor(k.tech) > old) {
        crown(k).eras++;
        log(w, k, "memasuki era " + eras[Math.floor(k.tech)]);
      }
    }
    let before = k.cities.length;
    settle(w, k, area);
    crown(k).cities += k.cities.length - before;
    if (
      k.regent === -1 &&
      k.stability >= 40 &&
      p > c * 0.65 &&
      k.food > p * 0.12 &&
      r() <
        ((crown(k).mind === 2 ? 1.25 : 1) * (k.trait === 1 ? 0.56 : 0.35)) /
          (1 + area / 130)
    ) {
      let j = frontier(w, k);
      if (j < 0) continue;
      let enemy = w.ks[w.owner[j]];
      k.food = Math.max(0, k.food - Math.ceil(p * 0.09));
      if (enemy) {
        k.pop = Math.max(12, Math.floor(k.pop * 0.97));
        let l = pair(w, k.id, enemy.id);
        l.trust = Math.max(-100, l.trust - 20);
        l.peace = w.year + 12;
        let support = w.links.filter(
          (x) => x.pact > w.year && (x.a === enemy.id || x.b === enemy.id),
        ).length;
        k.stability = Math.max(15, k.stability - 8);
        if (r() > p / (p + enemy.pop * (1 + support * 0.25))) {
          report(
            w,
            l,
            "serangan " + k.name + " dipukul mundur · damai 12 tahun",
          );
          continue;
        }
        enemy.stability = Math.max(15, enemy.stability - 10);

        log(
          w,
          k,
          "merebut perbatasan " +
            enemy.name +
            " di " +
            (j % 96) +
            ", " +
            Math.floor(j / 96) +
            " · damai 12 tahun",
        );
        w.events[0].push(enemy.id);
      } else if ((area + 1) % 10 === 0)
        log(w, k, "meluas menjadi " + (area + 1) + " petak");
      w.owner[j] = k.id;
      crown(k).lands++;
    }
  }
  if (w.favor >= 0 && w.year >= w.until) {
    log(w, w.ks[w.favor], "berkah berakhir");
    w.favor = -1;
  }
  govern(w);
  if (w.year % 10 === 0) record(w);
  if (w.year % 25 === 0)
    log(
      w,
      null,
      total(w) +
        " jiwa · terpadat " +
        w.ks.reduce((a, b) => (a.pop > b.pop ? a : b)).name,
    );
}
