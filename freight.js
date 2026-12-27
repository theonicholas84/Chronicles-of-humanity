import { log } from "./history.js";
export const clock = new WeakMap();
export function incoming(w, c, j) {
  let n = 0;
  for (const r of w.cargo ?? []) if (r.to === c.pos && r.j === j) n += r.qty;
  return n;
}
export function available(w, x, sea, cap) {
  for (const r of w.cargo ?? [])
    if (r.from === x.pos && r.sea === sea)
      cap -= Math.ceil(r.qty / (r.j ? 1 : 5));
  return Math.max(0, cap);
}
export function send(w, x, y, j, qty, route, sea, road = false,seaSpeed=24) {
  const speed = sea ? seaSpeed : road ? 18 : 10;
  (w.cargo ??= []).push({
    from: x.pos,
    to: y.pos,
    j,
    qty,
    route,
    sea,
    vessel: sea ? (x.fleet21??0) : 0,
    depart: w.year,
    due: w.year + Math.max(1, Math.ceil((route.length - 1) / speed)),
  });
}
export function arrive(w) {
  const cities = new Map();
  for (const k of w.ks)
    if (!k.end)
      for (const c of k.cities) {
        cities.set(c.pos, [c, k]);
        c.received = 0;
      }
  w.cargo = (w.cargo ?? []).filter((r) => {
    if (r.due > w.year) return true;
    const dest = cities.get(r.to) ?? cities.get(r.from);
    if (!dest) {
      log(w, null, "Muatan hilang karena kedua permukiman telah ditinggalkan");
      return false;
    }
    const [c, k] = dest;
    if (r.j < 6) {
      c.stock[r.j] += r.qty;
      if (!r.j) k.food += r.qty;
    } else {
      const id = r.j === 6 ? "boards" : "tools";
      c.work ??= { boards: 0, tools: 0 };
      c.work[id] += r.qty;
    }
    c.received += r.qty;
    return false;
  });
}
export function fauna(c, habitat, domestic, harvest) {
  const f = (c.fauna ??= { wild: Math.ceil(habitat * 0.7), herd: 0 });
  f.limit = habitat;
  f.wild = Math.min(habitat, f.wild + Math.ceil((habitat - f.wild) * 0.14));
  const shortage = harvest + c.stock[0] < c.people * 1.15;
  const ranch = domestic
    ? Math.min(36, Math.floor(c.people / 18), Math.floor(habitat / 2))
    : 0;
  if (ranch >= 2 && f.herd < 2 && f.wild >= 5) {
    f.wild -= 2;
    f.herd += 2;
  }
  if (f.herd >= 2) f.herd += Math.ceil(f.herd * 0.16);
  const feed = Math.min(f.herd, Math.floor((harvest + c.stock[0]) / 15));
  f.herd = Math.min(f.herd, feed);
  f.meat = Math.max(0, f.herd - ranch);
  f.herd -= f.meat;
  f.hunt = Math.min(
    Math.floor(f.wild * (shortage ? 0.22 : 0.06)),
    Math.ceil(c.people / 70),
  );
  f.wild -= f.hunt;
  f.food = f.hunt * 3 + f.meat * 4 + Math.floor(f.herd / 2);
  return f.food;
}
export function verifyCargo(w, int) {
  if (
    w.cargo !== undefined &&
    (!Array.isArray(w.cargo) ||
      w.cargo.length > 5000 ||
      !w.cargo.every(
        (r) =>
          r &&
          int(r.j, 7) &&
          int(r.qty, 1000) &&
          r.qty > 0 &&
          int(r.from, 9215) &&
          int(r.to, 9215) &&
          typeof r.sea === "boolean" &&
          int(r.depart, w.year) &&
          int(r.due, w.year + 922) &&
          r.due > w.year &&
          int(r.vessel??0,3) && Array.isArray(r.route) &&
          r.route.length &&
          r.route.length <= 9216 &&
          r.route.every((p) => int(p, 9215)),
      ))
  )
    throw Error("Muatan rusak");
  for (const k of w.ks)
    for (const c of k.cities)
      if (
        c.fauna !== undefined &&
        (!c.fauna ||
          !["wild", "herd", "limit", "meat", "hunt", "food"].every((key) =>
            int(c.fauna[key], 1e6),
          ) ||
          c.fauna.wild > c.fauna.limit ||
          c.fauna.herd > 36)
      )
        throw Error("Fauna rusak");
}
