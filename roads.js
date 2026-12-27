import { near } from "./generator.js";
import { log } from "./history.js";
export const roadTech = (w, k) =>
  k.stateTech.points[1] >= 1 && w.peoples[k.culture].points[1] >= 0.6;
export function route(w, k, c) {
  if (c.pos === k.pos || k.end || !k.cities.includes(c)) return [];
  const prev = new Map([[k.pos, -1]]),
    q = [k.pos];
  for (let u of q) {
    if (u === c.pos) break;
    for (let v of near(u))
      if (w.owner[v] === k.id && !prev.has(v)) {
        prev.set(v, u);
        q.push(v);
      }
  }
  const path = [];
  if (prev.has(c.pos))
    for (let v = c.pos; v !== -1; v = prev.get(v)) path.push(v);
  return path.reverse();
}
export const price = (path) => 12 + 2 * (path.length - 1);
export const linked = (w, c) => !!c.road && c.road.finish <= w.year;
export function pave(w, k, c) {
  if (c.road || !roadTech(w, k)) return false;
  const path = route(w, k, c),
    cost = price(path);
  if (!path.length || k.cash < cost || k.cities[0].stock[1] < 4) return false;
  k.cities[0].stock[1] -= 4;
  k.cash -= cost;
  k.cost += cost;
  c.road = { path, finish: w.year + 3 };
  log(w, k, "membangun jalan ke " + c.name + " · " + cost + " koin dan 4 kayu");
  return true;
}
export function roads(w, auto = true) {
  for (let k of w.ks)
    if (!k.end)
      for (let c of k.cities) {
        if (c.road) {
          if (
            c.road.path[0] !== k.pos ||
            c.road.path.some((p) => w.owner[p] !== k.id)
          ) {
            delete c.road;
            log(w, k, "jalur ke " + c.name + " terputus");
          } else if (auto && c.road.finish === w.year)
            log(w, k, "jalan tanah ke " + c.name + " dibuka");
          else if(auto && linked(w,c) && !c.road.stone && k.stateTech.points[1]>=4 && k.cash>80 && k.cities[0].stock[2]>=6) {
            c.road.stone=true; k.cash-=18;k.cost+=18;k.cities[0].stock[2]-=6;
            log(w,k,"jalan batu ke "+c.name+" selesai");
          }
        } else if (auto && w.year % 5 === 0 && k.id !== w.ruler && k.cash > 50)
          pave(w, k, c);
      }
}
export function validRoad(w, k, c) {
  if (c.road === undefined) return true;
  const r = c.road,
    p = r?.path;
  return (
    (r?.stone===undefined || typeof r.stone==="boolean") &&
    Number.isInteger(r?.finish) &&
    r.finish >= 3 &&
    r.finish <= w.year + 3 &&
    Array.isArray(p) &&
    p.length > 1 &&
    p.length <= 9216 &&
    p[0] === k.pos &&
    p.at(-1) === c.pos &&
    new Set(p).size === p.length &&
    p.every(
      (u, i) =>
        Number.isInteger(u) &&
        (k.end || w.owner[u] === k.id) &&
        (!i || near(p[i - 1]).includes(u)),
    )
  );
}
export function drawRoad(g, r, point, s, t, year) {
  const f = Math.min(1, Math.max(0, (year - r.finish + 4) / 4)),
    path = r.path.map(point),
    L = path.length - 1;
  function pos(u) {
    let i = Math.min(L - 1, Math.floor(u)),
      a = path[i],
      b = path[i + 1];
    return a.map((v, j) => Math.round(v + (b[j] - v) * (u - i)));
  }
  g.save();
  g.lineJoin = "round";
  g.lineCap = "round";
  g.setLineDash([]);
  g.beginPath();
  g.moveTo(...path[0]);
  for (let i = 1; i <= L * f; i++) g.lineTo(...path[i]);
  g.lineTo(...pos(L * f));
  for (let [color, width] of [
    [r.stone?"#555660":"#735337", 0.24],
    [r.stone?"#b7b5ac":"#dcac6a", 0.16],
    [r.stone?"#d9d7cc":"#efca88", 0.06],
  ]) {
    g.strokeStyle = color;
    g.lineWidth = Math.max(width * 10, s * width);
    g.stroke();
  }
  if (s >= 9 && f < 1) {
    let [x, y] = pos(
      f < 1 ? L * f : L * (1 - Math.abs(1 - ((t / (400 * L)) % 2))),
    );
    g.translate(x, y);
    let a = Math.max(1, s / 27);
    g.scale(a, a);
    const b = (col, x, y, w, h) => {
      g.fillStyle = col;
      g.fillRect(x, y, w, h);
    };
    if (f < 1) {
      b("#754836", -3, -6, 6, 6);
      b("#ffd460", -4, -7, 8, 2);
      b("#eee2bd", 3, -9 + (Math.floor(t / 220) % 2) * 4, 3, 2);
    } else {
      b("#542f25", -4, -3, 9, 4);
      b("#f8e1b2", -3, -6, 7, 4);
      b("#382c2b", -3, 0, 2, 2);
      b("#382c2b", 2, 0, 2, 2);
      b("#8a392a", 6, -3, 2, 4);
      b("#ffd498", 6, -5, 2, 2);
    }
  }
  g.restore();
}
