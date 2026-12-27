import { battle } from "./motions.js";
import { coast } from "./shore.js";
import { crest } from "./heraldry.js";
import { provinceIndex } from "./realms.js";
import { wildlife } from "./pixel.js";
import { towns } from "./towns.js";
import { landscape } from "./landscape.js";
import { routes } from "./routes.js";
import { colors, near } from "./generator.js";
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
  if (political)
    w.owner.forEach((id, i) => {
      if (id < 0) return;
      let x = (i % 96) * 10,
        y = Math.floor(i / 96) * 10,
        col = shades[id];
      if (layer === 10) {
        let p = provinceIndex(w.ks[id], i);
        rect(
          c,
          [
            "#131e34",
            "#fff6da",
            "#4c3214",
            "#aadcee",
            "#73815a",
            "#66394f",
            "#2a807c",
            "#d8933f",
          ][p % 8] + "70",
          x,
          y,
          10,
          10,
        );
        for (let d of [-96, 96, -1, 1])
          if (w.owner[i + d] === id && provinceIndex(w.ks[id], i + d) !== p)
            rect(
              c,
              "#fff4c7",
              x + (d === 1 ? 9 : 0),
              y + (d === 96 ? 9 : 0),
              Math.abs(d) === 1 ? 1 : 10,
              Math.abs(d) === 1 ? 10 : 1,
            );
      }

      rect(c, col + (layer >= 4 && layer !== 10 ? "ae" : "36"), x, y, 10, 10);
      for (let d of [-96, 96, -1, 1])
        if (w.owner[i + d] !== id)
          rect(
            c,
            col,
            x + (d === 1 ? 9 : 0),
            y + (d === 96 ? 9 : 0),
            Math.abs(d) == 1 ? 1 : 10,
            Math.abs(d) == 1 ? 10 : 1,
          );
    });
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
  c.imageSmoothingEnabled = false;
  c.drawImage(tile, cam.x, cam.y, 96 * s, 96 * s);
  routes(c, w, cam, time, layer);
  coast(c, w, cam, time);
  wildlife(c, w, cam, time);
  towns(c, w, cam, time, labels, layer);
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
            if (!i) c.drawImage(crest(k), x - 9, y - 9);
            else {
              c.fillStyle = "#192735";
              c.fillRect(x - 4, y - 4, 8, 8);
              c.fillStyle = "#ffe2a2";
              c.fillRect(x - 2, y - 2, 4, 4);
            }
            if (!labels) return;
            const text = city.province,
              half = Math.min(45, c.measureText(text).width / 2) + 3;
            const top = y + (i ? 15 : -11);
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
}
