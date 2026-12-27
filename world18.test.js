import test from "node:test";
import assert from "node:assert/strict";
import { generate, near } from "./generator.js";
import {
  names,
  need18,
  tier,
  allowed,
  study,
  storehouse,
  balanceDepot,
  capacity,
  arm,
} from "./arsenal18.js";
import { march, marchPath, cityProject } from "./parade.js";
import { decode } from "./save.js";
import { readFileSync } from "node:fs";
test("24 riset terapan terikat teknologi dasar, era dan urutan", () => {
  const w = generate("Aruna", 1, 5),
    k = w.ks[0];
  assert.equal(new Set(names.flat()).size, 24);
  w.cap = 6;
  k.depot18={goods:[999,999,999,999,0,0],flow:[0,0,0,0,0,0],mode:1,weapons:0,forged:0};
  k.tech18 = [0, 0, 0, 0];
  for (let j = 0; j < 4; j++)
    for (let n = 0; n < 6; n++) {
      let id = need18(j, n),
        row = Math.floor(id / 18),
        p = (row < 2 ? w.peoples[k.culture] : k.stateTech).points;
      p[row % 2] = n;
      assert.equal(allowed(w, k, j, n), false);
      p[row % 2] = n + 0.7;
      w.cap = n;
      assert.equal(allowed(w, k, j, n), false);
      w.cap = 6;
      k.focus18 = j;
      assert(allowed(w, k, j, n));
      assert(!allowed(w, k, j, n + 1));
      for (let i = 0; i < 55 && tier(k, j) === n; i++) study(w, k);
      assert.equal(tier(k, j), n + 1);
    }
});
test("Stok kota dan gudang tetap seimbang, surplus terbatas dan bantuan krisis", () => {
  const k = { cities: [{ people: 50, stock: [300, 300, 300, 300, 300, 300] }] },
    d = storehouse(k),
    s = k.cities[0].stock;
  d.mode = 2;
  for (let i = 0; i < 20; i++) balanceDepot(k);
  d.goods.forEach((v, j) => {
    assert.equal(v, capacity(k, j));
    assert.equal(v + s[j], 300);
  });
  s[0] = 0;
  balanceDepot(k);
  assert.equal(s[0], 50);
  assert.equal(d.goods[0], 0);
});
test("Penempaan, pemakaian senjata dan visual butuh riset", () => {
  const k = {
    pop: 50,
    cities: [
      { stock: [50, 1, 1, 1, 1, 1], people: 50, work: { tools: 3, boards: 3 } },
    ],
  };
  balanceDepot(k);
  assert.equal(k.depot18.weapons, 0);
  assert(!cityProject(k, 0, 6, () => {}, 0, 0, 0));
  k.tech18 = [0, 0, 0, 300];
  assert(cityProject(k, 0, 6, () => {}, 0, 0, 0));
  balanceDepot(k);
  assert.deepEqual(k.cities[0].work, { tools: 2, boards: 2 });
  assert.equal(k.cities[0].stock[3], 0);
  assert.equal(arm(k, 8), 1.18);
  assert.equal(arm(k, 8), 1);
});
test("Rute kedua pasukan ke front terhubung dan save gudang divalidasi", () => {
  const w = decode(readFileSync("examples/Garrison.json", "utf8")),
    l = w.links.find((l) => l.war);
  for (let i of [l.a, l.b]) {
    const path = marchPath(w, w.ks[i], l.war.pos);
    assert.equal(path[0], w.ks[i].pos);
    assert.equal(path.at(-1), l.war.pos);
    path.slice(1).forEach((v, j) => assert([...near(path[j])].includes(v)));
  }
  march(
    { save() {}, restore() {}, translate() {}, scale() {}, fillRect() {} },
    w,
    { x: 0, y: 0, s: 20 },
    500,
  );
  w.ks[0].depot18.goods[0] = 400;
  assert.throws(() => decode(JSON.stringify(w)));
});
