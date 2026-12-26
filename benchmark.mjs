import { generate } from "./generator.js";
import { step } from "./simulation.js";
import { total } from "./history.js";
for (let i = 0; i < 5; i++) {
  let w = generate("Theo" + i, i, 4 + (i % 3));
  w.cap = 6;
  let sea = 0,
    fail = 0;
  for (let j = 1; j <= 1000; j++) {
    step(w);
    sea += w.shipments.filter((s) => s.sea).length;
    if (!Number.isFinite(total(w))) throw Error("nan " + w.year);
    if (j === 300 || j === 1000)
      console.log(
        i,
        j,
        total(w),
        w.ks.map((k) => (k.end ? "X" : k.tech.toFixed(1))).join(),
        sea,
        w.ks.reduce((a, k) => a + k.stateTech.failures, 0),
        w.ks.filter((k) => k.end).map((k) => k.end.reason),
        w.ks.filter((k) => !k.end).reduce((a, k) => a + k.cities.length, 0),
      );
  }
}
