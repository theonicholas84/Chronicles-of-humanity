import { generate } from "./generator.js";
import { step } from "./simulation.js";
import { decode } from "./save.js";
import { writeFileSync } from "node:fs";
for (let i = 0; i < 5; i++) {
  const w = generate("Theo" + i, i, 4 + (i % 3));
  w.cap = 6;
  for (let j = 1; j <= 1000; j++) {
    step(w);
    if (j === 300 || j === 1000) {
      decode(JSON.stringify(w));
      let a = w.ks.filter((k) => !k.end);
      console.log(
        i,
        j,
        a.map((k) => k.government).join(""),
        a.reduce((n, k) => n + k.pop, 0),
        w.ks
          .slice(0, 4 + (i % 3))
          .reduce((n, k) => n + k.tech, 0)
          .toFixed(3),
        a.reduce((n, k) => n + k.cities.length, 0),
      );
      if (i === 0 && j === 300 && process.argv[2])
        writeFileSync(process.argv[2], JSON.stringify(w));
    }
  }
}
