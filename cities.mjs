import { generate } from "./generator.js";
import { startEra } from "./realms.js";
import { step } from "./simulation.js";
import { decode } from "./save.js";
import { writeFileSync } from "node:fs";
const w = generate("Artemis", 2, 6);
w.cap = 6;
startEra(w, 3);
for (let i = 0; i < 260; i++) step(w);
console.log(w.ks.map((k) => [k.name, k.pos, k.cities.map((c) => c.people)]));
writeFileSync(
  "examples/Cities.json",
  JSON.stringify(decode(JSON.stringify(w))),
);
