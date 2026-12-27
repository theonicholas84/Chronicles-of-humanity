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
      for (let k of w.ks)
        assert.ok((k.end || k.pop >= 12) && k.tech <= 1 && k.food >= 0);
    }
    assert.deepEqual(b, w);
    assert.ok(w.ks.every((k) => k.end || w.year - k.born < 80 || k.n > 1));
    while (w.year < 500 && !w.ks.some((k) => k.tech === 1)) {
      step(w);
      step(b);
      assert.ok(w.ks.every((k) => k.tech <= 1));
    }
    assert.deepEqual(w, b);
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
  assert.ok(Math.abs(a.ks[0].harvest - b.ks[0].harvest * 1.25) <= 1);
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
    { v: 8 },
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
  // The capped islands can remain peaceful. Also exercise conquest on contiguous land.
  let land = generate("Theo0", 0, 4);
  land.cap = 6;
  for (
    let i = 0;
    i < 1000 && !land.events.some((e) => e[2].includes("merebut"));
    i++
  )
    step(land);
  assert.ok(land.events.some((e) => e[2].includes("merebut")));
  assert.ok(land.events.some((e) => e[2].includes("menyatakan perang")));
  decode(JSON.stringify(land));
  decode(JSON.stringify(a));
});
import { arrive, fauna } from "./freight.js";
import { sync, market, aggregate } from "./economy.js";
import { cityPop, diplomacy } from "./kingdoms.js";
test("pangan dan koin berpindah secara berimbang", () => {
  const w = generate(),
    [a, b] = w.ks,
    l = w.links[0];
  l.trust = 15;
  a.stateTech.points[1]=b.stateTech.points[1]=.3;
  w.land.fill(0);
  let x = a.cities[0],
    y = b.cities[0];
  x.pos = 100;
  y.pos = 105;
  w.land[100] = w.land[105] = 3;
  x.port = 101;
  y.port = 104;
  a.food = 500;
  b.food = 0;
  w.year = 10;
  sync(a);
  sync(b);
  market(w, l);
  assert.equal(w.shipments.length, 0);
  x.ships = y.ships = 1;
  market(w, l);
  aggregate(a);
  aggregate(b);
  assert.ok(l.flow > 0);
  assert.equal(b.food, 0);
  assert.equal(a.food + w.cargo[0].qty, 500);
  w.year++;
  arrive(w);
  assert.equal(a.food + b.food, 500);
  assert.equal(a.cash + b.cash, 70);
  assert.equal(a.exports, b.imports);
  assert.equal(b.food, b.imports * 5);
  w.trade = false;
  market(w, l);
  aggregate(a);
  aggregate(b);
  assert.equal(l.flow, 0);
});
test("aliansi, masa berlaku dan jeda", () => {
  const w = generate(),
    l = w.links[0];
  w.year = 11;
  l.trust = 80;
  l.last = 10;
  diplomacy(w);
  assert.equal(l.pact, 41);
  w.year = 41;
  l.last = 40;
  diplomacy(w);
  assert.equal(l.pact, 41);
});
test("migrasi dan penolakan save cacat", () => {
  const w = generate();
  w.v = 1;
  delete w.links;
  delete w.trade;
  for (let k of w.ks) delete k.cities;
  let a = decode(JSON.stringify(w));
  assert.equal(a.v, 7);
  step(a);
  decode(JSON.stringify(a));
  a.links[0].trust = 120;
  assert.throws(() => decode(JSON.stringify(a)));
});
test("neraca kas, penduduk kota dan perdagangan 300 tahun", () => {
  const w = generate("Theo1", 1, 5);
  w.cap = 1;
  for (let i = 0; i < 300; i++) {
    const cash = w.ks.map((k) => k.cash);
    step(w);
    for (let k of w.ks) {
      if (k.end) continue;
      if (k.born < w.year)
        assert.equal(
          k.cash,
          cash[k.id] + k.transfer + k.tax + k.exports - k.imports - k.cost,
        );
      assert.equal(
        k.pop,
        k.cities.reduce((n, c, j) => n + cityPop(k, j), 0),
      );
      assert.ok(k.cash >= 0);
    }
    assert.equal(
      w.ks.reduce((n, k) => n + k.exports - k.imports, 0),
      0,
    );
  }
  assert.ok(w.ks.some((k) => k.cities.length > 1));
  assert.ok(w.links.some((l) => l.volume > 0));
  console.log(
    "Theo1",
    w.ks.reduce((n, k) => n + k.cities.length, 0),
    w.links.reduce((n, l) => n + l.volume, 0),
    w.events.filter((e) => e[2].includes("aliansi pertahanan")).length,
  );
});
import { buildings } from "./towns.js";
import { court, crown } from "./dynasty.js";
test("suksesi langsung dan perebutan saat tidak ada ahli waris", () => {
  let w = generate(),
    k = w.ks[0],
    p = crown(k);
  w.year = 84 + p.born;
  w.succession = false;
  p.heir = { born: w.year - 22, name: "Ari", house: p.house, mind: 1 };
  court(w, k);
  assert.equal(k.king, "Ari");
  assert.equal(crown(k).parent, 0);
  w.year += 62;
  w.succession = true;
  court(w, k);
  assert.notEqual(crown(k).house, p.house);
  assert.ok(w.events.some((e) => e[2].includes("perebutan")));
});
test("silsilah dan biografi konsisten dalam 1000 tahun", () => {
  let w = generate("Theo1", 1, 5);
  for (let i = 0; i < 1000; i++) step(w);
  for (let k of w.ks) {
    assert.ok(k.line.length >= 1);
    if ((k.end?.year ?? w.year) - k.born > 800) assert.ok(k.line.length > 8);
    assert.equal(
      k.line.reduce((n, r) => n + r.cities, 0),
      k.cities.length - 1 + k.lost - k.absorbed,
    );
    assert.equal(
      k.line.reduce((n, r) => n + r.eras, 0),
      Math.floor(k.tech) - k.inherited,
    );
    for (let [i, p] of k.line.entries())
      if (p.parent >= 0) assert.equal(k.line[i - 1].heir.name, p.name);
  }
  assert.ok(w.events.some((e) => e[2].includes("menikah")));
  assert.ok(w.events.some((e) => e[2].includes("mengadopsi")));
  assert.deepEqual(decode(JSON.stringify(w)), w);
  w.ks[0].line[0].house = 66;
  assert.throws(() => decode(JSON.stringify(w)));
});
test("jumlah bangunan naik hingga batas grafis", () => {
  assert.deepEqual(
    [12, 74, 140, 280, 450, 720, 10000].map(buildings),
    [1, 4, 7, 13, 21, 32, 32],
  );
});
import {
  historical,
  traditions,
  institutions,
  eligible,
} from "./technology.js";
import { survey } from "./ai.js";
test("warisan bersama, kebijakan negara terpisah, pergantian budaya", () => {
  let w = generate(),
    [a, b] = w.ks;
  b.culture = a.culture;
  let before = w.ks.slice(0, 2).map((k) => survey(w, k).capacity);
  let t = w.peoples[a.culture];
  t.focus = 0;
  for (let i = 0; i < 260; i++) traditions(w);
  assert.equal(t.points[0], 1);
  for (let k of [a, b]) assert.ok(survey(w, k).capacity > before[k.id]);
  a.stateTech.focus = 1;
  institutions(w, a, 2);
  assert.deepEqual(a.stateTech.points, [0, 0.999]);
  t.points[1] = 1;
  institutions(w, a, 2);
  assert.deepEqual(a.stateTech.points, [0, 1]);
  assert.deepEqual(b.stateTech.points, [0, 0]);
  a.culture = 1;
  assert.equal(survey(w, a).capacity, before[0]);
  assert.equal(a.stateTech.points[1], 1);
  assert.ok(!eligible(a.stateTech, 1, 6));
});
test("kedua pohon mengikuti batas, kemajuan tidak terhapus", () => {
  let w = generate();
  w.cap = 1;
  for (let i = 0; i < 550; i++) step(w);
  let tech = () =>
    [...w.peoples, ...w.ks.map((k) => k.stateTech)].flatMap((t) => t.points);
  let before = tech();
  assert.ok(before.every((n) => n <= 1));
  w.cap = 0;
  for (let i = 0; i < 10; i++) step(w);
  assert.deepEqual(tech(), before);
  w.cap = 4;
  step(w);
  assert.ok(tech().some((n) => n > 1));
});
test("rekaman tahun 50 identik setelah 300 tahun dan muat ulang", () => {
  let w = generate("Atlas"),
    past;
  for (let i = 1; i <= 300; i++) {
    step(w);
    if (i === 50) past = structuredClone(w);
  }
  let loaded = decode(JSON.stringify(w)),
    snapshot = historical(loaded, loaded.frames[5]);
  assert.deepEqual(snapshot.owner, past.owner);
  assert.deepEqual(
    snapshot.ks.map((k) => [
      k.tech,
      k.pop,
      k.culture,
      k.cities.map((c) => c.pos),
    ]),
    past.ks.map((k) => [k.tech, k.pop, k.culture, k.cities.map((c) => c.pos)]),
  );
  assert.equal(loaded.year, 300);
  loaded.frames[0].runs[0] = -1;
  assert.throws(() => decode(JSON.stringify(loaded)));
});
import { startEra, provinces, establish, build, govern } from "./realms.js";
import { record } from "./technology.js";
test("tahun nol dan ketujuh era awal", () => {
  for (let i = 0; i <= 6; i++) {
    let w = generate();
    assert.equal(w.begin, 0);
    assert.ok(w.ks.every((k) => k.tech === 0));
    startEra(w, i);
    for (let t of [...w.peoples, ...w.ks.map((k) => k.stateTech)]) {
      assert.deepEqual(t.points, [i, i]);
      assert.equal(t.dates.flat().filter((x) => x === 0).length, i * 2);
    }
    assert.equal(w.frames.length, 1);
    assert.ok(w.frames[0].data.every((d) => d[3] === i));
    assert.ok(w.cap >= i);
    assert.deepEqual(decode(JSON.stringify(w)), w);
  }
});
test("tanggal penemuan dan batas Zaman Batu", () => {
  let w = generate();
  w.cap = 0;
  for (let i = 0; i < 40; i++) step(w);
  assert.ok(w.ks.every((k) => !k.tech));
  w.cap = 1;
  for (let i = 0; i < 300; i++) step(w);
  let dates = w.ks
    .flatMap((k) => k.stateTech.dates.flat())
    .filter((y) => y !== null);
  assert.ok(dates.length && dates.every((y) => y > 40 && y <= 340));
});
test("provinsi, pemisahan dan replay tanpa kehilangan tanah atau penduduk", () => {
  let w = generate("Kota", 0, 4);
  startEra(w, 2);
  for (let i = 0; i < 160; i++) step(w);
  let k = w.ks.find((k) => k.cities.length > 1),
    p = provinces(w, k),
    size = w.ks.length;
  assert.equal(
    p.reduce((s, d) => s + d.land.length, 0),
    survey(w, k).area,
  );
  assert.equal(
    p.reduce((s, d) => s + d.pop, 0),
    k.pop,
  );
  let before = total(w),
    f = w.frames.at(-1),
    old = k.cities.length;
  assert.ok(establish(w, p[1].city.pos, k, 1));
  assert.equal(total(w), before);
  assert.equal(w.ks.length, size + 1);
  assert.ok(w.ks.at(-1).stateTech.dates.flat().includes(-2));
  let replay = historical(w, f);
  assert.equal(replay.ks.length, size);
  assert.equal(replay.ks[k.id].cities.length, old);
  for (let i = 0; i < 50; i++) step(w);
  assert.deepEqual(decode(JSON.stringify(w)), w);
});
test("pencipta, lambang, penguasa dan kas proyek", () => {
  let w = generate("Damar", 0, 5);
  w.mode = "creator";
  assert.ok(w.land.some((v, i) => v === 3 && establish(w, i)));
  let k = w.ks[5];
  k.cities[0].stock.fill(30,1,4);
  k.sign = 4;
  w.mode = "ruler";
  w.ruler = k.id;
  k.policy = 1;
  let cash = k.cash;
  assert.ok(build(w, k, 0, 1));
  assert.equal(k.cash, cash - 30);
  assert.equal(build(w, k, 0, 2), false);
  step(w);
  assert.equal(decode(JSON.stringify(w)).ks[5].sign, 4);
});
test("runtuhnya pemerintahan dan pemulihan", () => {
  let w = generate(),
    k = w.ks[0];
  k.stability = 20;
  k.pop = 15;
  k.cash = 0;
  for (let i = 0; i < 12; i++) govern(w);
  assert.ok(k.regent >= 0);
  k.stability = 90;
  k.cash = 120;
  govern(w);
  assert.equal(k.regent, -1);
});
import { applyDraft } from "./identity.js";
test("identitas per dunia, arsip lama, dan nama kota terpisah", () => {
  let w = generate("Toba");
  for (let i = 0; i < 12; i++) step(w);
  let old = structuredClone(w),
    d = structuredClone(w),
    k = d.ks[0];
  d.name = "Nusantara";
  d.names.cultures[0] = "Batak Toba";
  d.names.faiths[0] = "Sinar Danau";
  d.names.houses[0] = "Silitonga";
  k.name = "Toba Raya";
  k.color = "#ed9540";
  k.cities[0].name = "Balige";
  k.cities[0].province = "Toba";
  let next = applyDraft(w, d);
  assert.deepEqual(w, old);
  assert.notEqual(generate("Toba").names.cultures[0], next.names.cultures[0]);
  let past = historical(next, next.frames[0]);
  assert.equal(past.ks[0].name, w.ks[0].name);
  assert.equal(past.ks[0].color, w.ks[0].color);
  assert.equal(past.names.cultures[0], w.names.cultures[0]);
  assert.equal(next.ks[0].cities[0].province, "Toba");
  assert.equal(next.ks[0].cities[0].name, "Balige");
  assert.ok(next.events.some((e) => e[2].includes("→ Toba Raya")));
  assert.deepEqual(decode(JSON.stringify(next)), next);
});
test("penyuntingan penguasa terhubung dengan pewaris generasi sebelumnya", () => {
  let w = generate("Raja");
  w.succession = false;
  for (let i = 0; i < 200; i++) step(w);
  let d = structuredClone(w),
    line = d.ks[0].line,
    i = line.findIndex((p) => p.parent >= 0);
  assert.ok(i > 0);
  line[i].name = "Raja Satu";
  line.at(-1).name = "Raja Theo";
  let next = applyDraft(w, d);
  assert.equal(next.ks[0].line[i - 1].heir.name, line[i].name);
  assert.equal(next.ks[0].king, "Raja Theo");
  step(next);
  decode(JSON.stringify(next));
});
test("tolak nama ganda, nama kosong dan warna tidak valid", () => {
  let w = generate(),
    d = structuredClone(w);
  d.ks[0].name = d.ks[1].name;
  assert.throws(() => applyDraft(w, d));
  d.ks[0].name = " ";
  assert.throws(() => applyDraft(w, d));
  d.ks[0].color = "invalid";
  assert.throws(() => decode(JSON.stringify(d)));
});

import { retire, politics } from "./politics.js";
test("arsip, transfer kas dan pengungsi", () => {
  const w = generate(),
    [a, b, c] = w.ks,
    p = total(w),
    kas = a.cash + b.cash;
  assert.ok(retire(w, b, a));
  assert.equal(a.cash, kas);
  assert.equal(total(w), p);
  assert.equal(w.owner[b.pos], a.id);
  let old = c.pop;
  c.distress = 13;
  c.stability = 20;
  c.crisis = true;
  c.cash = 0;
  w.year = 0;
  politics(w);
  assert.ok(c.end);
  assert.equal(w.owner[c.pos], -1);
  assert.equal(total(w), p - old + Math.floor(old * 0.4));
  let d = decode(JSON.stringify(w));
  step(d);
  assert.equal(d.ks[1].end.pop, b.end.pop);
});
test("batas 12 identitas negara dan stok lokal", () => {
  const w = generate();
  while (w.ks.length < 12)
    assert.ok(w.land.some((v, i) => v === 3 && establish(w, i)));
  assert.equal(
    w.land.some((v, i) => v === 3 && establish(w, i)),
    false,
  );
  for (let i = 0; i < 25; i++) step(w);
  decode(JSON.stringify(w));
  assert.ok(w.ks.some((k) => k.cities[0].output.slice(1).some((x) => x > 0)));
  w.ks[0].cities[0].stock[1] = -1;
  assert.throws(() => decode(JSON.stringify(w)));
});
test("uji gagal menyimpan 65 persen dan menunda riset enam tahun", () => {
  let w = generate(),
    k = w.ks[0],
    t = k.stateTech;
  w.state = 0;
  k.crisis = true;
  k.stability = 30;
  w.peoples[k.culture].points = [1, 1];
  t.focus = 0;
  t.points[0] = 0.999;
  institutions(w, k, 2);
  assert.equal(t.failures, 1);
  assert.equal(t.points[0], 0.65);
  assert.equal(t.dates[0][0], null);
  w.year = 5;
  institutions(w, k, 2);
  assert.equal(t.points[0], 0.65);
  w.year = 6;
  institutions(w, k, 0.05);
  assert.ok(t.points[0] > 0.65);
});
test("negeri terisolasi di lahan tandus runtuh tanpa intervensi lanjutan", () => {
  const w = generate("Tandus"),
    k = w.ks[0];
  w.trade = false;
  w.war = false;
  w.owner.forEach((id, i) => {
    if (id === 0) {
      w.land[i] = i === k.pos ? 5 : 0;
      w.owner[i] = i === k.pos ? 0 : -1;
    }
  });
  for (let i = 0; i < 60; i++) step(w);
  assert.ok(k.end && k.end.reason.includes("Runtuh"));
  assert.equal(k.pop, 0);
  assert.equal(w.owner[k.pos], -1);
  decode(JSON.stringify(w));
});
import { erase } from "./save.js";
import { bonus, steps, when } from "./inventions.js";
test("hapus hanya slot yang dikonfirmasi dan tolak konflik perubahan", () => {
  let data = new Map([
    ["coh-1", "a"],
    ["coh-2", "b"],
  ]);
  const db = { getItem: (k) => data.get(k), removeItem: (k) => data.delete(k) };
  assert.throws(() => erase({ source: "coh-1", raw: "lama" }, db));
  assert.throws(() => erase({ source: "lain", raw: "a" }, db));
  assert.equal(data.size, 2);
  erase({ source: "coh-1", raw: "a" }, db);
  assert.deepEqual([...data], [["coh-2", "b"]]);
});
test("penemuan antara tercatat, memengaruhi pajak dan tunduk pada batas", () => {
  const w = generate(),
    k = w.ks[0],
    t = k.stateTech;
  t.focus = 0;
  w.cap = 0;
  institutions(w, k, 0.5);
  assert.equal(when(t, 0, 0, 0), null);
  w.cap = 1;
  step(w);
  institutions(w, k, 0.5);
  assert.equal(when(t, 0, 0, 0), 1);
  assert.equal(bonus(t, 2), 1);
  assert.equal(when(t, 0, 0, 1), null);
  const copy = decode(JSON.stringify(w));
  assert.equal(copy.ks[0].stateTech.marks[0], 1);
  t.marks[0] = 999;
  assert.throws(() => decode(JSON.stringify(w)));
  assert.equal(new Set(steps.flat()).size, 48);
});
import { buildFort, claim, declare, campaigns } from "./defense.js";
import { readFileSync } from "node:fs";
test("benteng butuh teknologi dan stok lokal, insinyur menghemat kas", () => {
  const w = generate(),
    k = w.ks[0],
    c = k.cities[0];
  c.stock[1] = 8;
  k.line.at(-1).talent = 2;
  assert.equal(buildFort(w, k, c), false);
  startEra(w, 1);
  assert.ok(buildFort(w, k, c));
  assert.equal(k.cash, 20);
  assert.equal(c.stock[1], 0);
  assert.equal(buildFort(w, k, c), false);
  assert.equal(decode(JSON.stringify(w)).ks[0].cities[0].fort, 1);
});
test("casus belli wajib, aliansi dan damai mencegah serangan", () => {
  let w = generate(),
    [a, b] = w.ks,
    l = w.links[0];
  a.pop = 100;
  a.food = 100;
  sync(a);
  w.owner[500] = a.id;
  w.owner[501] = b.id;
  w.land[500] = w.land[501] = 3;
  a.cities[0].stock[1] = a.cities[0].stock[3] = 20;
  assert.equal(declare(w, a, b, l), false);
  a.food = 40;
  sync(a);
  l.pact = 5;
  assert.equal(claim(w, a, b, l), null);
  l.pact = 0;
  assert.ok(declare(w, a, b, l));
  assert.equal(l.war.cause, 1);
  w.war = false;
  campaigns(w);
  w.war = true;
  assert.equal(l.peace, 12);
  assert.equal(claim(w, a, b, l), null);
});
test("kampanye tersimpan, gencatan berlaku dan hasil konsisten", () => {
  let w = decode(readFileSync("examples/Frontier.json", "utf8")),
    v = structuredClone(w);
  let l = w.links.find((l) => l.war);
  assert.equal(l.war.start, 125);
  for (let i = 0; i < 3; i++) {
    step(w);
    step(v);
    v = decode(JSON.stringify(v));
  }
  assert.equal(l.war, undefined);
  assert.equal(l.peace, 140);
  assert.deepEqual(w, v);
});
test("benteng mengubah hasil pertempuran di provinsi sasaran", () => {
  function duel(fort) {
    const w = generate(),
      [a, b] = w.ks,
      l = w.links[0];
    w.year = 3;
    w.owner[500] = 0;
    w.owner[501] = 1;
    w.land[500] = w.land[501] = 3;
    a.pop = b.pop = 200;
    a.food = 60;
    sync(a);
    sync(b);
    a.line.at(-1).talent = b.line.at(-1).talent = 2;
    b.cities[0].fort = fort;
    l.war = { attacker: 0, cause: 1, pos: 501, start: 0 };
    w.state = 420;
    campaigns(w);
    return w.owner[501];
  }
  assert.equal(duel(0), 0);
  assert.equal(duel(6), 1);
});
import { roadTech, pave, linked, roads, route, price } from "./roads.js";
import { unlocked } from "./defense.js";
import { townSites } from "./village.js";
test("suku tumbuh menjadi konfederasi dan memerlukan dua sumber ilmu untuk berkembang", () => {
  let w = generate(),
    k = w.ks[0];
  assert.ok(w.ks.every((x) => x.government === 3));
  k.pop = 420;
  k.stability = 75;
  sync(k);
  politics(w);
  assert.equal(k.government, 3);
  k.stateTech.points = [0.6, 0];
  politics(w);
  assert.equal(k.government, 4);
  k.stateTech.points = [2, 2];
  politics(w);
  assert.equal(k.government, 4);
  w.peoples[k.culture].points[0] = 1;
  politics(w);
  assert.equal(k.government, 0);
});
test("jalan membutuhkan pengetahuan etnis dan negara, dana dan bahan, lalu terputus saat batas berubah", () => {
  const w = decode(readFileSync("examples/Trails.json", "utf8")),
    k = w.ks[0],
    c = k.cities[1],
    t = w.peoples[k.culture],
    pts = t.points.slice();
  delete c.road;
  k.cash = 200;
  k.cities[0].stock[1] = 20;
  t.points[1] = 0;
  assert.ok(!roadTech(w, k));
  assert.equal(unlocked(k, w), 0);
  assert.equal(pave(w, k, c), false);
  t.points = pts;
  const path = route(w, k, c);
  assert.ok(pave(w, k, c));
  assert.equal(k.cash, 200 - price(path));
  assert.equal(k.cities[0].stock[1], 16);
  assert.equal(pave(w, k, c), false);
  assert.ok(!linked(w, c));
  assert.deepEqual(decode(JSON.stringify(w)), w);
  const broken = structuredClone(w);
  broken.ks[0].cities[1].road.path = [k.pos, c.pos];
  assert.throws(() => decode(JSON.stringify(broken)));
  w.year += 3;
  roads(w, false);
  assert.ok(linked(w, c));
  assert.ok(townSites(w, k, c).includes(6));
  w.owner[path[1]] = -1;
  roads(w, false);
  assert.equal(c.road, undefined);
});
test("bangunan berkembang sesuai riset yang berbeda", () => {
  const w = generate(),
    k = w.ks[0],
    c = k.cities[0];
  c.people = 600;
  assert.ok(townSites(w, k, c).includes(0));
  k.stateTech.points = [2, 2];
  assert.ok(!townSites(w, k, c).includes(7));
  w.peoples[k.culture].points[1] = 2;
  assert.ok(townSites(w, k, c).includes(7));
});
test("rekaman jalan tidak ikut berubah setelah jalan hilang", () => {
  let w = decode(readFileSync("examples/Trails.json", "utf8"));
  record(w);
  let pos = w.ks[0].cities[1].pos,
    road = w.ks[0].cities[1].road;
  delete w.ks[0].cities[1].road;
  let d = decode(JSON.stringify(w)),
    view = historical(d, d.frames.at(-1));
  assert.equal(view.ks[0].cities[1].pos, pos);
  assert.deepEqual(view.ks[0].cities[1].road, road);
});
import { mill, redistribute } from "./supply.js";
import { elect } from "./regimes.js";
test("Pelabuhan saja tidak cukup dan republik bisa berganti", () => {
  const k = generate("Theo").ks[0],
    c = k.cities[0];
  k.stateTech.points = [3, 3];
  Object.assign(k, { government: 4, trait: 3, stability: 90, commerce: 0 });
  c.port = 1;
  c.ships = 1;
  assert.equal(elect(k), 0);
  k.commerce = 0.8;
  assert.equal(elect(k), 1);
  k.government = 1;
  k.commerce = 0;
  assert.equal(elect(k), 0);
  c.loyalty = 50;
  k.cities.push(structuredClone(c), structuredClone(c));
  k.pop = c.people * 3;
  k.trait = 0;
  assert.equal(elect(k), 2);
});
test("Reformasi terpusat menunggu 60 tahun", () => {
  const w = generate("Theo"),
    k = w.ks[0];
  k.stateTech.points = [2, 2];
  Object.assign(k, { government: 1, reform: 60, commerce: 0 });
  w.year = 80;
  politics(w);
  assert.equal(k.government, 1);
  w.year = 120;
  politics(w);
  assert.equal(k.government, 0);
});
test("Neraca bahan dan prioritas pangan", () => {
  const c = generate("Theo").ks[0].cities[0];
  c.people = 210;
  c.stock = [400, 10, 10, 10, 20, 0];
  c.work = { boards: 12, tools: 8 };
  assert.ok(mill(c) > 0);
  let u = c.work;
  assert.equal(u.boards, 12 + 2 * u.cut - u.made - u.craft);
  assert.equal(u.tools, 8 + u.made - u.used - u.craft);
  assert.deepEqual(c.stock, [
    400,
    10 - u.cut,
    10,
    10 - u.made,
    20 - u.craft,
    u.craft,
  ]);
  c.stock[0] = 100;
  assert.equal(mill(c), 0);
});
test("Distribusi memerlukan rute dan mematuhi batas muatan", () => {
  const w = generate("Theo"),
    k = w.ks[0],
    c = k.cities[0];
  k.government = 0;
  c.people = 100;
  c.work = { boards: 0, tools: 0, inbound: 0, outbound: 0 };
  c.stock = Array(6).fill(0);
  const b = structuredClone(c);
  b.pos++;
  k.cities.push(b);
  c.stock[0] = 500;
  redistribute(w, k, () => []);
  assert.equal(b.stock[0], 0);
  redistribute(w, k, () => [1, 2]);
  assert.equal(b.stock[0], 0);
  w.year++;
  arrive(w);
  assert.equal(b.stock[0], 80);
  assert.equal(c.stock[0], 420);
});
test("Simpanan menolak alat negatif", () => {
  const w = generate("Theo");
  step(w);
  decode(JSON.stringify(w));
  w.ks[0].cities[0].work.tools = -1;
  assert.throws(() => decode(JSON.stringify(w)));
});
import { ranking, series, related } from "./watch.js";
import { battle, activity } from "./motions.js";
test("Peringkat memakai negeri aktif dan empat ukuran aktual", () => {
  const w = generate("Realm");
  for (let j = 0; j < 40; j++) step(w);
  for (let m = 0; m < 4; m++) {
    const r = ranking(w, m);
    assert.deepEqual(
      r.map((x) => x.k.id).sort(),
      w.ks
        .filter((x) => !x.end)
        .map((k) => k.id)
        .sort(),
    );
    r.forEach(({ k, value }, i) => {
      assert.equal(
        value,
        [
          k.pop,
          w.owner.filter((v) => v === k.id).length,
          k.tax + k.exports,
          k.tech,
        ][m],
      );
      if (i) assert.ok(value <= r[i - 1].value);
    });
  }
});
test("Pantau menyaring kedua pihak dan disimpan", () => {
  let w = generate("Flags");
  w.watch = 1;
  assert.equal(decode(JSON.stringify(w)).watch, 1);
  assert.ok(
    related([0, 1, "a"], 1) &&
      related([0, 0, "a", 1], 1) &&
      !related([0, 2, "a"], 1),
  );
  w.watch = 1000;
  assert.throws(() => decode(JSON.stringify(w)));
});
test("Grafik dekade tetap benar saat simpanan lama tidak merekam stabilitas", () => {
  let w = generate("Records");
  delete w.frames[0].stability;
  for (let j = 0; j < 10; j++) step(w);
  const k = w.ks[0],
    data = [
      10,
      k.pop,
      k.cash,
      w.owner.filter((x) => x === 0).length,
      k.stability,
    ];
  step(w);
  const r = series(decode(JSON.stringify(w)), 0);
  assert.equal(r[0][4], undefined);
  assert.deepEqual(r[1], data);
  assert.equal(r.at(-1)[0], 11);
  w.frames[1].stability[0] = 120;
  assert.throws(() => decode(JSON.stringify(w)));
});
test("Tujuh era dan pertempuran menghasilkan gerak berbeda", () => {
  const frame = (e, t) => {
    const boxes = [];
    activity((...a) => boxes.push(a), e, t, "red");
    return JSON.stringify(boxes);
  };
  assert.equal(
    new Set(Array.from({ length: 7 }, (_, i) => frame(i, 0))).size,
    7,
  );
  for (let i = 0; i < 7; i++) assert.notEqual(frame(i, 0), frame(i, 375));
  const w = generate("War");
  const render = (t) => {
    let boxes = [];
    battle(
      {
        save() {},
        restore() {},
        translate() {},
        scale() {},
        strokeText() {},
        fillText() {},
        fillRect(...a) {
          boxes.push(a);
        },
      },
      w,
      { s: 20, x: 0, y: 0 },
      { a: 0, b: 1, war: { attacker: 0, pos: 10 } },
      t,
    );
    return boxes;
  };
  assert.notDeepEqual(render(0), render(1100));
});
import { send, available, incoming } from "./freight.js";
import { monuments } from "./motions.js";
test("Kargo darat terkunci selama perjalanan, bertahan saat dimuat dan diterima satu kali", () => {
  let w = generate("Delivery"),
    [a, b] = w.ks.map((k) => k.cities[0]),
    start = b.stock[1];
  send(
    w,
    a,
    b,
    1,
    5,
    Array.from({ length: 24 }, (_, i) => i),
    false,
  );
  assert.equal(available(w, a, false, 5), 0);
  assert.equal(incoming(w, b, 1), 5);
  assert.equal(w.cargo[0].due, 3);
  w = decode(JSON.stringify(w));
  w.year = 2;
  arrive(w);
  assert.equal(w.ks[1].cities[0].stock[1], start);
  w.year = 3;
  arrive(w);
  arrive(w);
  assert.equal(w.ks[1].cities[0].stock[1], start + 5);
  assert.equal(w.cargo.length, 0);
});
test("Laut dan jalan lebih cepat, simpanan menolak jumlah negatif", () => {
  const w = generate(),
    [a, b] = w.ks.map((k) => k.cities[0]),
    route = Array(45).fill(1);
  send(w, a, b, 0, 40, route, true);
  send(w, a, b, 0, 20, route, false, true);
  assert.deepEqual(
    w.cargo.map((r) => r.due),
    [2, 3],
  );
  assert.equal(available(w, a, true, 8), 0);
  w.cargo[0].qty = -1;
  assert.throws(() => decode(JSON.stringify(w)));
});
test("Populasi hewan, tekanan perburuan dan peternakan membutuhkan habitat", () => {
  const c = { people: 200, stock: [0] },
    d = structuredClone(c);
  fauna(c, 60, false, 0);
  fauna(d, 60, false, 300);
  assert.ok(c.fauna.hunt > d.fauna.hunt);
  assert.equal(c.fauna.herd, 0);
  for (let j = 0; j < 60; j++) fauna(c, 60, true, 300);
  assert.ok(c.fauna.herd > 0 && c.fauna.herd <= 11 && c.fauna.food > 0);
  fauna(c, 0, true, 300);
  assert.equal(c.fauna.wild + c.fauna.herd, 0);
});
test("Prasyarat etnis memblokir kedua cabang kerajaan", () => {
  const w = generate(),
    k = w.ks[0];
  w.cap = 6;
  for (let i = 0; i < 15; i++) institutions(w, k, 3);
  assert.ok(k.stateTech.points.every((x) => x < 1));
  assert.ok(k.tech < 1);
  w.peoples[k.culture].points = [1, 1];
  for (let i = 0; i < 20; i++) {
    w.year += 7;
    institutions(w, k, 3);
  }
  assert.ok(k.tech >= 1 && k.tech < 2);
});
test("Monumen terbuka sesuai teknologi dan rumah ibadah memiliki animasi berbeda", () => {
  const render = (points, faith, t) => {
    const ops = [];
    monuments(
      (...a) => ops.push(a),
      { stateTech: { points }, faith },
      { people: 110 },
      t,
    );
    return ops;
  };
  assert.equal(render([0, 0], 0, 0).length, 0);
  assert.ok(render([1.3, 0], 0, 0).length);
  assert.notDeepEqual(render([3, 3], 0, 0), render([3, 3], 1, 0));
  for (const faith of [0, 1])
    assert.notDeepEqual(render([3, 3], faith, 0), render([3, 3], faith, 200));
});
import { site } from "./kingdoms.js";
import { plan, projects, skyline, preview } from "./urban.js";
import { important, provinceMode } from "./province14.js";
import { permitted } from "./regimes.js";
test("Semua 72 teknologi punya visual tersendiri", () => {
  const w = generate(),
    k = w.ks[0];
  assert.equal(skyline(w, k).length, 0);
  k.stateTech.points = [6, 6];
  w.peoples[k.culture].points = [6, 6];
  assert.equal(skyline(w, k).length, 72);
  assert.equal(
    new Set(projects.map((_, i) => preview(i).split("</svg>")[0])).size,
    72,
  );
});
test("Reformasi harus memenuhi riset masing-masing bentuk", () => {
  const k = generate().ks[0];
  assert.equal(elect(k), 3);
  assert.equal(permitted(k, 4), false);
  k.stateTech.points = [0.6, 0];
  assert.equal(permitted(k, 4), true);
  k.stateTech.points = [2, 1];
  assert.deepEqual(
    [0, 1, 2].map((i) => permitted(k, i)),
    [true, false, false],
  );
  k.stateTech.points = [2.3, 2];
  assert.ok([0, 1, 2].every((i) => permitted(k, i)));
});
test("Pusat kota menjaga jarak dan lingkungan tumbuh di darat milik sendiri", () => {
  const w = generate(),
    k = w.ks[0];
  w.owner.fill(-1);
  w.land.fill(3);
  k.cities[0].pos = 4800 + 40;
  for (let i = 40; i <= 46; i++)
    for (let j = 49; j <= 51; j++) w.owner[j * 96 + i] = 0;
  for (let a of w.ks.slice(1)) a.cities[0].pos = 100;
  assert.equal(site(w, k), 4846);
  w.ks[1].cities[0].pos = 4847;
  assert.equal(site(w, k), -1);
  const { plots, roads } = plan(w, k, 0);
  assert.ok(roads.length > 2);
  for (let [x, y] of plots)
    assert.equal(
      w.owner[4840 + Math.round(x / 24) + 96 * Math.round(y / 24)],
      0,
    );
});
test("Notifikasi hanya untuk peristiwa penting dan batas peta sesuai zoom", () => {
  for (const s of [
    "mendirikan Tor",
    "menerapkan Peta bidang",
    "melawan Nara · menyatakan perang",
  ])
    assert.ok(important([1, 0, "A · " + s]));
  for (const s of [
    "mengirim 10 Kayu",
    "meluas menjadi 10 petak",
    "ketertiban pulih",
  ])
    assert.ok(!important([1, 0, "A · " + s]));
  assert.ok(provinceMode(0, 7) && provinceMode(10, 16) && !provinceMode(0, 16));
});
test("Penunjukan pemimpin provinsi disimpan dan divalidasi", () => {
  const w = generate(),
    c = w.ks[0].cities[0];
  c.office = 2;
  assert.equal(decode(JSON.stringify(w)).ks[0].cities[0].office, 2);
  c.office = 3;
  assert.throws(() => decode(JSON.stringify(w)));
});
