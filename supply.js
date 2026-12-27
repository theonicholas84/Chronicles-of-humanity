import { send, incoming, available } from "./freight.js";
import {tier} from "./arsenal18.js";import { linked } from "./roads.js";
export const orders = [
  "Cadangkan pangan",
  "Gergaji kayu",
  "Tempa alat",
  "Penuhi kebutuhan lokal",
  "Produksi untuk pasar",
];
export function mill(c, k) {
  const s = c.stock;
  let u = (c.work ??= { boards: 0, tools: 0 });
  const need = Math.max(1, Math.ceil(c.people / 180)),
    risk = s[0] < c.people * 1.15;
  const order = risk
    ? 0
    : u.boards < 4
      ? 1
      : u.tools < need * 2
        ? 2
        : s[5] < c.people / 25
          ? 3
          : 4;
  const capacity = Math.min(
    16,
    Math.ceil(c.people / 105)+(k?tier(k,3):0) + (c.works === 2 ? 2 : 0) + (c.living17?.kind===1 ? 2 : 0),
  );
  const cut = Math.max(
    0,
    Math.min(
      s[1],
      capacity + (order === 1 ? 1 : 0),
      Math.floor((32 - u.boards) / 2),
    ),
  );
  u.boards += cut * 2;
  s[1] -= cut;
  const made = Math.min(
    Math.max(0, u.boards - (order === 1 ? 2 : 0)),
    s[3] + Math.floor(s[2] / 2),
    capacity,
    Math.max(0, 18 - u.tools),
  );
  const iron = Math.min(s[3], made);
  s[3] -= iron;
  s[2] -= 2 * (made - iron);
  u.boards -= made;
  u.tools += made;
  const used = Math.min(need, u.tools);
  u.tools -= used;
  const craft =
    risk || order < 3
      ? 0
      : Math.min(
          capacity,
          Math.max(0, u.boards - 4),
          Math.max(0, s[4] - Math.ceil(c.people / 32)),
          Math.max(0, u.tools - 2),
        );
  u.boards -= craft;
  s[4] -= craft;
  u.tools -= craft;
  s[5] += craft;
  c.output[5] = craft;
  Object.assign(u, {
    order,
    cut,
    made,
    used,
    need,
    craft,
    iron,
    inbound: c.received ?? 0,
    outbound: 0,
  });
  return craft;
}
export function redistribute(w, k, path) {
  k.freight = [];
  const capital = k.cities[0];
  for (const c of k.cities) {
    let budget = Math.floor(
      (c.road?.stone && linked(w,c) ? 64 : linked(w, c) || c === capital ? 48 : 16) *
        (k.government === 2 ? 1.3 : k.government === 4 ? 1.15 : 1),
    );
    for (let j of [0, 1, 2, 3, 4, 6, 7, 5]) {
      const get = (x) =>
        j < 6 ? x.stock[j] : x.work[j === 6 ? "boards" : "tools"];
      const move = (x, n) => {
        if (j < 6) x.stock[j] += n;
        else x.work[j === 6 ? "boards" : "tools"] += n;
      };
      const target = (x) =>
        j === 0
          ? Math.ceil(x.people * 1.12)
          : j === 6
            ? 6
            : j === 7
              ? 4
              : j === 4
                ? Math.ceil(x.people / 32)
                : 8;
      let deficit = target(c) - get(c) - incoming(w, c, j);
      if (deficit <= 0 || !budget) continue;
      const donors = k.cities
        .filter((x) => x !== c && get(x) > target(x))
        .sort((x, y) => get(y) - get(x));
      for (const x of donors) {
        let route = path(w, x.pos, c.pos, false),
          sea = !route.length;
        if (sea) {
          if (!x.ships || !c.ships) continue;
          route = path(w, x.port, c.port, true);
          if (!route.length) continue;
        }
        const road = linked(w, x) || linked(w, c);
        const surplus =
          get(x) -
          (j === 0
            ? Math.ceil(x.people * 1.35)
            : Math.max(target(x), j >= 6 ? 7 : 13));
        const unit = j === 0 ? 5 : 1;
        const n = Math.min(
          deficit,
          surplus,
          budget * unit,
          available(w, x, sea, sea ? 8 * x.ships : road ? 48 : 16) * unit,
        );
        if (n <= 0) continue;
        move(x, -n);
        send(w, x, c, j, n, route, sea, road);
        budget -= Math.ceil(n / unit);
        deficit -= n;
        x.work.outbound += n;

        k.freight.push([x.pos, c.pos, j, n]);
        if (!deficit || !budget) break;
      }
    }
  }
}
export function validSupply(k, int) {
  if (
    k.commerce !== undefined &&
    (!Number.isFinite(k.commerce) || k.commerce < 0 || k.commerce > 1)
  )
    return false;
  if (k.reform !== undefined && !int(k.reform, 1e8)) return false;
  if (
    k.freight !== undefined &&
    (!Array.isArray(k.freight) ||
      k.freight.length > 1056 ||
      !k.freight.every(
        (r) =>
          Array.isArray(r) &&
          r.length === 4 &&
          int(r[0], 9215) &&
          int(r[1], 9215) &&
          int(r[2], 7) &&
          int(r[3], 1000),
      ))
  )
    return false;
  return k.cities.every(
    (c) =>
      c.work === undefined ||
      (c.work &&
        int(c.work.order, 4) &&
        int(c.work.boards, 32) &&
        int(c.work.tools, 18) &&
        [
          "cut",
          "made",
          "used",
          "need",
          "craft",
          "iron",
          "inbound",
          "outbound",
        ].every((f) => int(c.work[f], 1e6)) &&
        c.work.need > 0 &&
        c.work.used <= c.work.need),
  );
}
