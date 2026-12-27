import test from "node:test";
import assert from "node:assert/strict";
import { generate } from "./generator.js";
import { provinceCapacity, provinceRequirement } from "./kingdoms.js";
import { atlas } from "./renderer.js";
test("V15: kapasitas provinsi mengikuti riset dan batas save", () => {
  const w = generate("V15"), k = w.ks[0];
  for (const [point, expected] of [[0,1],[0.3,1],[0.6,2],[1,2],[2,3],[3,4],[4,6],[5,8],[6,12]]) {
    k.stateTech.points[0] = point;
    assert.equal(provinceCapacity(k), expected);
  }
  k.stateTech.points[0] = 0;
  assert.equal(provinceRequirement(k).next, "Aksara awal");
});
test("V15: layer provinsi memakai isian kerajaan; hanya garis internal berbeda", () => {
  const w = generate("V15-MAP"), k = w.ks[0];
  w.owner.fill(-1); w.land.fill(3);
  const a = 96 * 48 + 48, b = a + 1;
  w.owner[a] = w.owner[b] = 0;
  k.cities[0].pos = a;
  k.cities.push({...k.cities[0], pos:b});
  const before = globalThis.document;
  const contexts = [];
  globalThis.document = {createElement() {
    const ctx = { ops:[], createImageData(x,y){return {data:new Uint8ClampedArray(x*y*4)};},
      putImageData(){}, drawImage(){}, fillRect(...r){this.ops.push([this.fillStyle,...r]);} };
    contexts.push(ctx);
    return {getContext(){return ctx;}};
  }};
  try {
    const political = atlas(w, true, 0).getContext("2d").ops;
    const provincial = atlas(w, true, 10).getContext("2d").ops;
    const fills = ops => ops.filter(o=>o[3] === 10 && o[4] === 10);
    assert.deepEqual(fills(provincial), fills(political));
    assert.equal(fills(provincial).length, 2);
    assert.ok(fills(provincial).every(o=>o[0] === k.color+"36"));
    assert.ok(provincial.some(o=>o[0] === "#fff3d0c0"));
    assert.ok(!political.some(o=>o[0] === "#fff3d0c0"));
  } finally { globalThis.document = before; }
});
