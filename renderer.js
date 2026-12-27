import {drama} from "./intrigue.js";
import {scene} from "./town24.js";
import {life} from "./life.js";
import {woods} from "./timber.js";
import {glades} from './nature22.js'
import {bustle} from "./bustle.js"
import {landscape as terrain19} from "./seasons.js"
import {march} from "./parade.js"
import { battle } from "./motions.js";
import { coast } from "./shore.js";
import { crest } from "./heraldry.js";
import { provinceIndex } from "./realms.js";
import { wildlife } from "./pixel.js";
import { towns } from "./towns.js";
import { landscape } from "./landscape.js";
import { routes } from "./routes.js";
import { colors } from "./generator.js";
import {detail,ambient} from "./fx.js";
const rect = (c, color, x, y, w, h) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};
const terrainCache = new WeakMap();
export function atlas(w, political = true, layer = 0, base = w) {
  let tile = document.createElement("canvas");
  tile.width = tile.height = 960;
  let c = tile.getContext("2d");
  if (!terrainCache.has(base)) {
    landscape(c, w);
    detail(c, w);
    terrainCache.set(base, tile);
    tile = document.createElement("canvas");
    tile.width = tile.height = 960;
    c = tile.getContext("2d");
  }
  c.drawImage(terrainCache.get(base), 0, 0);
  const shades = w.ks.map((k) => {
    if (layer === 4) return colors[k.culture];
    if (layer === 5) return colors[k.faith];
    if (layer === 10 || layer < 6) return k.color;
    let value = [
      k.pop / 1800,
      k.cash / 2000,
      k.tech / 6,
      w.peoples[k.culture].points.reduce((a, b) => a + b, 0) / 12,
    ][layer - 6];
    return ["#483477", "#47559a", "#23819b", "#3eb9a5", "#b7d576", "#ffea87"][
      Math.min(5, Math.floor(value * 6))
    ];
  });
  if (political) {
    // The fill always uses the kingdom's palette, including province view.
    // Draw every fill before drawing borders so neighboring cells cannot
    // paint over boundaries, and avoid false adjacency across map edges.
    const provinceLayer = layer === 10;
    const districts = provinceLayer
      ? w.owner.map((id, i) => id < 0 ? -1 : provinceIndex(w.ks[id], i))
      : null;
    w.owner.forEach((id, i) => {
      if (id < 0) return;
      rect(c, shades[id] + (layer >= 4 && !provinceLayer ? "ae" : "36"),
        (i % 96) * 10, Math.floor(i / 96) * 10, 10, 10);
    });
    const edges = (i) => [
      [i >= 96 ? i - 96 : -1, 0, 0, 10, 1],
      [i < 9120 ? i + 96 : -1, 0, 9, 10, 1],
      [i % 96 !== 0 ? i - 1 : -1, 0, 0, 1, 10],
      [i % 96 !== 95 ? i + 1 : -1, 9, 0, 1, 10]
    ];
    // Draw only one side of each internal boundary: a subtle single-pixel
    // dashed line. National borders retain the exact kingdom color.
    w.owner.forEach((id, i) => {
      if (id < 0) return;
      const x = (i % 96) * 10, y = Math.floor(i / 96) * 10;
      for (const [neighbor, dx, dy, width, height] of edges(i)) {
        if (neighbor < 0 || w.owner[neighbor] !== id) {
          rect(c, shades[id], x + dx, y + dy, width, height);
        } else if (provinceLayer && neighbor > i && districts[neighbor] !== districts[i]) {
          for (let p = 0; p < 10; p += 4)
            rect(c, "#fff3d0c0", x + dx + (width > 1 ? p : 0),
              y + dy + (height > 1 ? p : 0), width > 1 ? 2 : 1, height > 1 ? 2 : 1);
        }
      }
    });
  }
  tile.mapMode = layer;
  return tile;
}
export function draw(c, w, tile, cam, time, labels = true, layer = 0) {
  let { width: W, height: H } = c.canvas,
    s = cam.s;
  rect(c, "#174767", 0, 0, W, H);
  if (cam.x > 0 || cam.y > 0 || cam.x + 96 * s < W || cam.y + 96 * s < H) {
    c.save();
    c.beginPath();
    c.rect(0, 0, W, H);
    c.rect(cam.x, cam.y, 96 * s, 96 * s);
    c.clip("evenodd");
    const dx = Math.round(cam.x % 137),
      dy = Math.round(cam.y % 101);
    for (let y = dy - 110; y < H; y += 101)
      for (let x = dx - 140; x < W; x += 137) {
        for (let n = 0; n < 18; n++) {
          let u = x + ((n * 79) % 137),
            v = y + ((n * n * 17) % 101);
          rect(c, n % 3 ? "#a5dadb19" : "#0d384d33", u, v, 2 + (n % 6), 1);
        }
      }
    c.restore();
  }
  const pad=(96-(w.size23??96))/2
  c.save()
  if(pad){c.beginPath();c.rect(cam.x+pad*s,cam.y+pad*s,w.size23*s,w.size23*s);c.clip()}
  try {
  c.imageSmoothingEnabled = false;
  c.drawImage(tile, cam.x, cam.y, 96 * s, 96 * s);
  if(layer===0||layer===1||layer===10)glades(c,w,cam,time);
  routes(c, w, cam, time, layer);
  coast(c, w, cam, time);
  terrain19(c,w,cam,time);
  wildlife(c, w, cam, time);
  if(s>=8) for(const r of w.ruins16??[]) {
    if(r.year>w.year || w.ks.some(k=>!k.end && k.cities.some(city=>city.pos===r.pos)))continue;
    const x=cam.x+(r.pos%96+.5)*s,y=cam.y+(Math.floor(r.pos/96)+.5)*s;
    if(x<-s||y<-s||x>W+s||y>H+s)continue;
    const u=Math.max(1,s/8);
    rect(c,"#595448",x-3*u,y-u,6*u,4*u);
    for(const q of [-3,-1,2]){rect(c,"#89847a",x+q*u,y-2*u,1.5*u,3*u);rect(c,"#b8ac91",x+q*u,y-2*u,u,u);}
    if(labels&&s>=22){c.save();c.font="10px system-ui";c.textAlign="center";c.strokeStyle="#172628";c.lineWidth=3;c.strokeText("Reruntuhan "+r.name,x,y-4*u);c.fillStyle="#d5cbb6";c.fillText("Reruntuhan "+r.name,x,y-4*u);c.restore();}
  }
  towns(c, w, cam, time, labels, layer);
  bustle(c,w,cam,time,layer)
  march(c,w,cam,time);
  woods(c,w,cam,time);
  scene(c,w,cam,time);
  life(c,w,cam,time);
  drama(c,w,cam,time);
  ambient(c,w,cam,time);
  for (let l of w.links) if (l.war) battle(c, w, cam, l, time);
  if (layer === 10 && s < 14) {
    const boxes = [];
    c.save();
    c.textAlign = "center";
    c.lineWidth = 3;
    c.strokeStyle = "#142234";
    c.font = "bold 11px Georgia";
    for (let pass = 0; pass < 2; pass++)
      for (const k of w.ks)
        if (!k.end)
          k.cities.forEach((city, i) => {
            if (Number(i > 0) !== pass) return;
            const x = cam.x + ((city.pos % 96) + 0.5) * s,
              y = cam.y + (Math.floor(city.pos / 96) + 0.5) * s;
            if (!i) {
              c.drawImage(crest(k), x - 9, y - 9);
              // Small crown marker denotes the capital; no separate province color.
              rect(c, "#382d24", x - 5, y - 14, 10, 5);
              rect(c, "#f5cd70", x - 4, y - 13, 8, 3);
              for (let u of [-4, -1, 2]) rect(c, "#ffe6a2", x + u, y - 15, 2, 2);
            }
            else {
              c.fillStyle = "#192735";
              c.fillRect(x - 4, y - 4, 8, 8);
              c.fillStyle = "#ffe2a2";
              c.fillRect(x - 2, y - 2, 4, 4);
            }
            if (!labels) return;
            const text = city.province,
              half = Math.min(45, c.measureText(text).width / 2) + 3;
            const top = y + (i ? 15 : -19);
            if (
              boxes.some(
                ([a, b, h]) =>
                  Math.abs(x - a) < half + h && Math.abs(top - b) < 14,
              )
            )
              return;
            boxes.push([x, top, half]);
            c.strokeText(text, x, top, 88);
            c.fillStyle = i ? "#ffe4af" : "#fff";
            c.fillText(text, x, top, 88);
          });
    c.restore();
    return;
  }
  if (s >= 14) return;
  for (let k of w.ks.filter((k) => !k.end)) {
    let x = cam.x + ((k.pos % 96) + 0.5) * s,
      y = cam.y + (Math.floor(k.pos / 96) + 0.5) * s,
      col = k.color;
    c.drawImage(crest(k), Math.round(x) - 9, Math.round(y) - 9);
    if (labels) {
      c.textAlign = "center";
      c.font = "bold 13px Georgia";
      c.lineWidth = 4;
      c.strokeStyle = "#102331";
      let label = layer === 10 ? k.cities[0].province : k.name;
      c.strokeText(label, x, y - 11, 145);
      c.fillStyle = w.favor === k.id ? "#ffd370" : "#fff7dc";
      c.fillText(label, x, y - 11, 145);
    }
  }
  }finally{c.restore()}
}
