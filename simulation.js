import { produce, consume, active, sync } from "./economy.js";
import { politics, policy as choose } from "./politics.js";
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
  for (const k of w.ks) if (k.end) k.exports = k.imports = k.transfer = 0;
  const stats = w.ks.map((k) => survey(w, k));
  w.shipments = [];
  for (let k of active(w)) {
    let policy = choose(w, k);
    k.plan = [
      "Seimbang",
      "Amankan pangan",
      "Percepat riset",
      "Tenangkan warga",
    ][policy];
    produce(w, k, policy);
  }
  diplomacy(w);
  spread(w);
  traditions(w);
  for (let k of active(w)) {
    let { capacity: c, area } = stats[k.id],
      p = k.pop,
      r = () => rand(w);
    let policy = choose(w, k);
    consume(w, k);
    if (policy === 3) k.stability = Math.min(100, k.stability + 4);
    let balance =
      k.cities.reduce((s, c) => s + c.shortage, 0) > k.pop * 0.05 ? -1 : 1;
    let oldStability = k.stability;
    k.stability = bound(
      k.stability +
        (crown(k).mind === 0 ? 1 : 0) +
        (balance < 0 ? -12 : k.cash === 0 ? -1 : 2),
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
      balance >= 0 &&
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
  for (let k of active(w)) sync(k);
  govern(w);
  politics(w);
  if (w.year % 10 === 0) record(w);
  if (w.year % 25 === 0)
    log(
      w,
      null,
      total(w) +
        " jiwa · terpadat " +
        active(w).reduce((a, b) => (a.pop > b.pop ? a : b)).name,
    );
}
