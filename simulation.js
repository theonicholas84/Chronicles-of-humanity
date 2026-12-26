import { ruler, rand, eras } from "./generator.js";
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
  for (let k of w.ks) {
    let { capacity: c, area } = survey(w, k),
      p = k.pop,
      r = () => rand(w);
    let harvest = Math.round(
      Math.min(c, p * 1.32) *
        (0.87 + r() * 0.29) *
        (w.favor === k.id ? 1.25 : 1) *
        (w.famine && r() < 0.055 ? 0.38 : 1),
    );
    let balance = k.food + harvest - p;
    k.food = Math.max(0, Math.min(c, balance));
    if (balance < 0 && !k.crisis)
      log(w, k, "kekurangan " + -balance + " pangan");
    k.crisis = balance < 0;
    let change = p * 0.07 * (1 - p / (c * 1.1)) + Math.min(0, balance) * 0.24;
    if (w.plague && r() < 0.018) {
      let loss = Math.floor(p * 0.16);
      change -= loss;
      log(w, k, "wabah merenggut " + loss + " jiwa");
    }
    k.pop = Math.max(12, Math.floor(p + change + r()));
    if (++k.age >= 84 || (k.age > 49 && r() < (k.age - 49) / 140)) {
      let prev = k.king;
      ruler(w, k);
      log(w, k, k.king + " menggantikan " + prev);
    }
    if (k.tech < w.cap) {
      let old = Math.floor(k.tech);
      k.tech = Math.min(
        w.cap,
        k.tech +
          (0.004 + Math.min(p, 900) / 120000) *
            (k.trait === 2 ? 1.45 : 1) *
            (k.crisis ? 0.3 : 1),
      );
      if (Math.floor(k.tech) > old)
        log(w, k, "memasuki era " + eras[Math.floor(k.tech)]);
    }
    if (
      p > c * 0.65 &&
      k.food > p * 0.12 &&
      r() < (k.trait === 1 ? 0.56 : 0.35) / (1 + area / 130)
    ) {
      let j = frontier(w, k);
      if (j < 0) continue;
      let enemy = w.ks[w.owner[j]];
      k.food = Math.max(0, k.food - Math.ceil(p * 0.09));
      if (enemy) {
        k.pop = Math.max(12, Math.floor(k.pop * 0.97));
        if (r() > p / (p + enemy.pop)) continue;
        log(
          w,
          k,
          "merebut perbatasan " +
            enemy.name +
            " di " +
            (j % 96) +
            ", " +
            Math.floor(j / 96),
        );
      } else if ((area + 1) % 10 === 0)
        log(w, k, "meluas menjadi " + (area + 1) + " petak");
      w.owner[j] = k.id;
    }
  }
  if (w.favor >= 0 && w.year >= w.until) {
    log(w, w.ks[w.favor], "berkah berakhir");
    w.favor = -1;
  }
  if (w.year % 25 === 0)
    log(
      w,
      null,
      total(w) +
        " jiwa · terpadat " +
        w.ks.reduce((a, b) => (a.pop > b.pop ? a : b)).name,
    );
}
