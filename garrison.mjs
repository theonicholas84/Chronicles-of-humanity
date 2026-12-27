import { generate } from "./generator.js";
import { step } from "./simulation.js";
import { decode } from "./save.js";
import fs from "node:fs";
outer: for (let i = 0; i < 5; i++) {
  let w = generate("Theo" + i, i, 4 + (i % 3));
  w.cap = 6;
  for (let j = 0; j < 1000; j++) {
    step(w);
    let l = w.links.find((l) => l.war && l.war.start === w.year);
    if (w.year > 200 && !w.ks[0].end && l) {
      console.log(i, w.year, l.a, l.b, w.ks[l.a].name, w.ks[0].name);
      decode(JSON.stringify(w));
      fs.writeFileSync("examples/Garrison.json", JSON.stringify(w));
      break outer;
    }
  }
}
