import { cultures, faiths, houses } from "./dynasty.js";
import { colors } from "./generator.js";
import { log } from "./history.js";
import { record } from "./technology.js";

import { upgrade7, sync } from "./economy.js";
export function stamp(w) {
  return {
    roofs: w.roofs.slice(),
    realms: w.ks.map((k) => [k.name, k.color, k.sign]),
    cultures: w.names.cultures.slice(),
  };
}
export function identities(w) {
  w.v = 6;
  w.roofs = ["#a44834", "#365d79", "#af7037", "#613e60", "#3a7964", "#925342"];
  w.names = {
    cultures: [...cultures],
    faiths: [...faiths],
    houses: [...houses],
  };
  for (let k of w.ks) {
    k.color = colors[k.id];
    for (let city of k.cities) city.province = city.name;
  }
  for (let f of w.frames) f.labels = stamp(w);
  return upgrade7(w);
}
const color = (x) => typeof x === "string" && /^#[0-9a-f]{6}$/i.test(x);
const label = (x) =>
  typeof x === "string" &&
  x.trim().length > 0 &&
  x.length <= 36 &&
  !/[\x00-\x1f]/.test(x);
export function verifyNames(w) {
  for (let [key, n] of [
    ["cultures", 6],
    ["faiths", 6],
    ["houses", 12],
  ]) {
    let arr = w.names?.[key];
    if (!Array.isArray(arr) || arr.length !== n || !arr.every(label))
      throw Error("Nama kelompok tidak valid");
  }
  const validRoof = (r) => Array.isArray(r) && r.length === 6 && r.every(color);
  if (
    !validRoof(w.roofs) ||
    !w.frames.every((f) => validRoof(f.labels?.roofs)) ||
    !w.ks.every(
      (k) =>
        color(k.color) &&
        k.cities.every(
          (c) =>
            typeof c.province === "string" &&
            c.province.trim().length &&
            c.province.length <= 240,
        ),
    ) ||
    !w.frames.every(
      (f) =>
        Array.isArray(f.labels?.realms) &&
        f.labels.realms.length >= f.data.length &&
        f.labels.realms.length <= 12 &&
        f.labels.realms.every(
          (r) =>
            Array.isArray(r) &&
            typeof r[0] === "string" &&
            color(r[1]) &&
            Number.isInteger(r[2]) &&
            r[2] >= 0 &&
            r[2] < 6,
        ) &&
        Array.isArray(f.labels.cultures) &&
        f.labels.cultures.length === 6 &&
        f.labels.cultures.every(label),
    )
  )
    throw Error("Arsip identitas tidak valid");
}
export function applyDraft(w, draft) {
  const d = structuredClone(draft);
  let changed = 0;
  function rename(k, kind, old, next) {
    if (old === next) return;
    if (!label(next)) throw Error("Isi nama sepanjang 1–36 karakter.");
    log(d, k, kind + " · " + old + " → " + next);
    changed++;
  }
  function unique(names, previous) {
    const used = new Set();
    names.forEach((s, i) => {
      let key = s.trim().toLowerCase();
      if (
        used.has(key) &&
        names.some(
          (v, j) => v.trim().toLowerCase() === key && v !== previous[j],
        )
      )
        throw Error("Nama ganda dalam kategori yang sama: " + s);
      used.add(key);
    });
  }
  rename(null, "Dunia", w.name, d.name);
  unique(
    d.ks.map((k) => k.name),
    w.ks.map((k) => k.name),
  );
  for (let [group, kind] of [
    ["cultures", "Etnis"],
    ["faiths", "Kepercayaan"],
    ["houses", "Wangsa"],
  ]) {
    unique(d.names[group], w.names[group]);
    d.names[group].forEach((name, i) =>
      rename(null, kind, w.names[group][i], name),
    );
  }
  for (const k of d.ks) {
    sync(k);
    const old = w.ks[k.id],
      before = changed;
    rename(k, "Kerajaan", old.name, k.name);
    unique(
      k.cities.map((c) => c.name),
      old.cities.map((c) => c.name),
    );
    unique(
      k.cities.map((c) => c.province),
      old.cities.map((c) => c.province),
    );
    k.cities.forEach((c, i) => {
      rename(k, "Kota", old.cities[i].name, c.name);
      rename(k, "Provinsi", old.cities[i].province, c.province);
    });
    k.line.forEach((p, i) => {
      let prev = old.line[i];
      if (p.parent >= 0) k.line[p.parent].heir.name = p.name;
      rename(k, "Penguasa", prev.name, p.name);
      if (p.spouse) rename(k, "Pasangan", prev.spouse.name, p.spouse.name);
      if (p.heir && k.line[i + 1]?.parent !== i)
        rename(k, "Pewaris", prev.heir.name, p.heir.name);
    });
    k.king = k.line.at(-1).name;
    if (k.culture !== old.culture) {
      log(d, k, "Etnis dominan → " + d.names.cultures[k.culture]);
      changed++;
    }
    if (k.faith !== old.faith) {
      log(d, k, "Kepercayaan → " + d.names.faiths[k.faith]);
      changed++;
    }
    if (JSON.stringify(k) !== JSON.stringify(old) && changed === before) {
      log(d, k, "Profil disunting");
      changed++;
    }
  }
  if (JSON.stringify(d.links) !== JSON.stringify(w.links)) {
    log(d, null, "Hubungan diplomatik disunting");
    changed++;
  }
  if (JSON.stringify(d.peoples) !== JSON.stringify(w.peoples)) {
    log(d, null, "Riset etnis disunting");
    changed++;
  }
  if (d.roofs.some((r, i) => r !== w.roofs[i])) {
    log(d, null, "Warna atap budaya disunting");
    changed++;
  }
  if (!changed) throw Error("Belum ada perubahan.");
  if (d.frames.at(-1).year === d.year) d.frames.pop();
  record(d);
  return d;
}
