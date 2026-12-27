import { army } from "./living17.js";
import { tier } from "./arsenal18.js";
import { near } from "./generator.js";
import { clock } from "./freight.js";
export function structure(b, j, n, t, col) {
  const ink = "#332837",
    gold = "#ffe298",
    wall = ["#a89b8d", "#d6a266", "#ce8644", "#905c4d"][j],
    roof = ["#546580", "#b33d41", "#ce9638", "#35435a"][j];
  const h = 5 + n;
  b(ink, -6, -h, 13, h + 4);
  b(wall, -5, -h, 11, h + 3);
  b("#745543", -5, 1, 11, 2);
  b(ink, -1, -2, 3, 5);
  if (n >= 2) {
    for (const x of [-8, 6]) {
      b(ink, x, -3, 3, 7);
      b(wall, x + 1, -2, 1, 5);
    }
  }
  if (n >= 4) {
    b(ink, -7, -h + 1, 15, 2);
    b(gold, -6, -h + 1, 13, 1);
  }
  if (!j) {
    for (let i of [-5, 3]) {
      b(ink, i - 1, -h - 4, 5, h + 7);
      b("#bfafa0", i, -h - 3, 3, h + 5);
      b(ink, i + 1, -h, 1, 3);
      b(roof, i - 1, -h - 5, 5, 2);
    }
    b(gold, 0, -h - 4, 1, 4);
    b(col, 1, -h - 4, 4, 2);
  } else {
    for (let i = 0; i < 5; i++) {
      let a = j === 2 ? i + 2 : Math.min(6, i + 3);
      b(i === 4 ? ink : roof, -a, -h - 5 + i, a * 2 + 1, 1);
    }
    if (j === 1) {
      for (let d of [-4, 4]) {
        b(ink, d, -h - 6, 1, h + 6);
        b(gold, d - 1, -h - 7, 3, 2);
        b(col, d, -h - 5, 3, 4);
      }
    }
    if (j === 2) {
      for (let i = -4; i <= 4; i += 2) b("#815226", i, -h, 1, h + 2);
      b(gold, -5, 0, 11, 1);
      b("#533120", -1, -3, 3, 6);
    }
    if (j === 3) {
      b("#432c31", 2, -h - 6, 3, 7);
      b("#d4cbb6", 3, -h - 7 - (Math.floor(t / 230) % 3), 2, 2);
      b("#ff9530", -3, -3, 6, 5);
      b(gold, -2, -2, 4, 3);
    }
  }
  for (let x = 0; x < n; x++) b(gold, -4 + 2 * x, -h + 1, 1, 2);
  if (n >= 1)
    for (let x of [-4, 3]) {
      b(ink, x, -h + 3, 2, 3);
      b(gold, x, -h + 3, 1, 2);
    }
  if (n === 5) {
    b(ink, -8, 3, 17, 2);
    for (const x of [-7, 6]) {
      b(ink, x, -h - 2, 2, h + 6);
      b(gold, x, -h - 3, 2, 2);
    }
  }
}
export function cityProject(k, index, i, box, x, y, t) {
  const slot = [1, 4, 6, 8].indexOf(i);
  if (slot < 0) return false;
  const j = [2, 0, 3, 1][(slot + index) % 4],
    level = tier(k, j);
  if (!level) return false;
  structure(
    (color, u, v, a, h) => box(color, x + u, y + v, a, h),
    j,
    level - 1,
    t,
    k.color,
  );
  return true;
}
const paths = new WeakMap();
export function marchPath(w, k, p) {
  const key = k.pos + "_" + p,
    hit = paths.get(k);
  if (hit?.key === key && hit.year === w.year) return hit.path;
  const q = [k.pos],
    prev = new Map([[k.pos, -1]]);
  for (const u of q) {
    if (u === p) break;
    for (const v of near(u))
      if (!prev.has(v) && (w.owner[v] === k.id || v === p) && w.land[v] > 1) {
        prev.set(v, u);
        q.push(v);
      }
  }
  const path = [];
  if (prev.has(p)) for (let u = p; u !== -1; u = prev.get(u)) path.push(u);
  path.reverse();
  paths.set(k, { key, year: w.year, path });
  return path;
}
export function march(c, w, cam, t) {
  const s = cam.s;
  if (s < 7) return;
  for (const k of w.ks) {
    if (k.end) continue;
    const troops = army(k).active;
    if (!troops) continue;
    const war = w.links.find(
      (l) => l.war && (l.a === k.id || l.b === k.id),
    )?.war;
    const road = k.cities.find((v) => v.road && v.road.finish <= w.year)?.road;
    const path = war
      ? marchPath(w, k, war.pos)
      : (road?.path ?? [
          k.pos,
          ...near(k.pos)
            .filter((p) => w.owner[p] === k.id)
            .slice(0, 1),
        ]);
    if (path.length < 2) continue;
    const count = Math.min(
      troops,
      war ? 12 : 5,
      1 + Math.ceil(Math.sqrt(troops)),
    );
    const length = path.length - 1;
    const front = war
      ? Math.min(1, (w.year - war.start + (clock.get(w) ?? 0)) / 2) * length
      : 0;
    for (let j = 0; j < count; j++) {
      const u = war
        ? Math.max(0, front - Math.floor(j / 2) * 0.39)
        : length * Math.abs(1 - ((t / (500 * length) + j * 0.12) % 2));
      const i = Math.min(length - 1, Math.floor(u)),
        a = path[i],
        b = path[i + 1],
        f = u - i,
        dx = (b % 96) - (a % 96),
        dy = Math.floor(b / 96) - Math.floor(a / 96),
        off = (j % 2 ? 1 : -1) * 0.17;
      const x = cam.x + ((a % 96) + 0.5 + dx * f + dy * off) * s,
        y = cam.y + (Math.floor(a / 96) + 0.5 + dy * f - dx * off) * s;
      if (x < 0 || y < 0 || x > c.canvas?.width || y > c.canvas?.height)
        continue;
      c.save();
      c.translate(Math.round(x), Math.round(y));
      const z = Math.max(0.68, s / 32);
      c.scale(z, z);
      const r = (color, x, y, w, h) => {
          c.fillStyle = color;
          c.fillRect(x, y, w, h);
        },
        boot = (Math.floor(t / 115) + j) % 2;
      r("#262231", -3, -1, 7, 2);
      r("#302333", -2, -3, 2, 3 + boot);
      r("#302333", 1, -3, 2, 4 - boot);
      r("#342639", -3, -7, 7, 5);
      r(k.color, -2, -6, 5, 4);
      r("#ffce97", -2, -9, 5, 2);
      r(tier(k, 0) >= 2 ? "#cfe2ef" : "#976440", -3, -11, 7, 3);
      r(k.color, -1, -12, 3, 1);
      r("#644634", 4, -13, 1, 13);
      r("#fff3d1", 3, -14, 3, 2);
      if (!j) {
        r("#ffdb88", 4, -20, 1, 8);
        r(k.color, 5, -19, 7, 5);
        r("#ffe6b6", 6, -18, 2, 2);
      }
      if (tier(k, 0) > 0) {
        r("#493021", -4, -6, 4, 5);
        r("#f0bd5e", -3, -5, 2, 3);
      }
      c.restore();
    }
  }
}
