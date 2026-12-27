import { generate } from "./generator.js";
import { startEra } from "./realms.js";
import { step } from "./simulation.js";
import { decode } from "./save.js";
import { writeFileSync } from "node:fs";
const w = generate("Artemis", 2, 6);
w.cap = 6;
startEra(w, 3);
for (let i = 0; i < 250; i++) {
  step(w);
  if (
    i > 30 &&
    w.cargo.some((r) => r.sea) &&
    w.cargo.some((r) => !r.sea) &&
    w.ks[0].pop > 110
  )
    break;
}
console.log(
  w.year,
  w.cargo.length,
  w.cargo.filter((r) => r.sea).length,
  w.ks.map((k) => [k.name, k.faith, k.cities[0]?.people]),
);
writeFileSync(
  "examples/Caravans.json",
  JSON.stringify(decode(JSON.stringify(w))),
);
