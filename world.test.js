import test from "node:test";
import assert from "node:assert/strict";
import { generate } from "./generator.js";
import { step, favor } from "./simulation.js";
import { decode, save } from "./save.js";
import { total } from "./history.js";
for (let i = 0; i < 5; i++)
  test("300 tahun " + i, () => {
    let w = generate("Theo" + i, i, 4 + (i % 3)),
      b = structuredClone(w);
    assert.deepEqual(generate(w.seed, i, w.ks.length), w);
    w.cap = b.cap = 1;
    if (i === 0)
      w.war = b.war = w.famine = b.famine = w.plague = b.plague = false;
    for (let t = 1; t <= 300; t++) {
      step(w);
      step(b);
      if (t === 147) b = decode(JSON.stringify(b));
      assert.ok(total(w) > 0 && total(w) < 200000);
      for (let k of w.ks) assert.ok(k.pop >= 12 && k.tech <= 1 && k.food >= 0);
    }
    assert.deepEqual(b, w);
    assert.ok(w.ks.every((k) => k.n > 1));
    assert.ok(w.ks.some((k) => k.tech === 1));
    if (!i) assert.ok(!w.events.some((e) => /merebut|wabah/.test(e[2])));
    console.log(
      w.seed,
      total(w),
      w.events.length,
      w.ks.map((k) => k.pop),
      w.events.filter((e) => e[2].includes("merebut")).length,
    );
    w.cap = 4;
    step(w);
    assert.ok(w.ks.some((k) => k.tech > 1));
  });
test("favor dan pencabutan", () => {
  let a = generate(),
    b = generate();
  favor(a, 0);
  step(a);
  step(b);
  assert.ok(a.ks[0].food > b.ks[0].food);
  favor(a, 1);
  assert.equal(a.favor, 1);
  for (let i = 0; i < 25; i++) step(a);
  assert.equal(a.favor, -1);
  favor(a, 2);
  favor(a, -1);
  assert.equal(a.favor, -1);
});
test("save dan validasi", () => {
  let a = generate();
  globalThis.localStorage = new Map();
  localStorage.setItem = localStorage.set;
  save(a, "x");
  assert.deepEqual(decode(localStorage.get("x")), a);
  for (let bad of [
    { v: 2 },
    { owner: [] },
    { state: -1 },
    { cap: 7 },
    { ks: [] },
  ])
    assert.throws(() => decode(JSON.stringify({ ...a, ...bad })));
});
test("seribu tahun, konflik dan batas lahan", () => {
  let a = generate("Theo1", 1, 5);
  a.cap = 1;
  for (let i = 0; i < 1000; i++) {
    step(a);
    assert.ok(total(a) < 200000);
  }
  assert.ok(a.events.some((e) => e[2].includes("merebut")));
  decode(JSON.stringify(a));
});
