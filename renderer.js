import { crest } from "./heraldry.js";
import { provinceIndex } from "./realms.js";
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
    if (layer === 10 || layer < 6) return colors[k.id];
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
          ["#131e34", "#fff6da", "#4c3214", "#aadcee"][p] + "9c",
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
  return tile;
}
export function draw(c, w, tile, cam, time, labels = true, layer = 0) {
  let { width: W, height: H } = c.canvas,
    s = cam.s;
  rect(c, "#174767", 0, 0, W, H);
  c.imageSmoothingEnabled = false;
  c.drawImage(tile, cam.x, cam.y, 96 * s, 96 * s);
  routes(c, w, cam, time, layer);
  towns(c, w, cam, time, labels);
  if (s >= 14) return;
  for (let k of w.ks) {
    let x = cam.x + ((k.pos % 96) + 0.5) * s,
      y = cam.y + (Math.floor(k.pos / 96) + 0.5) * s,
      col = colors[k.id];
    c.drawImage(crest(k), Math.round(x) - 9, Math.round(y) - 9);
    if (labels) {
      c.textAlign = "center";
      c.font = "bold 13px Georgia";
      c.lineWidth = 4;
      c.strokeStyle = "#102331";
      c.strokeText(k.name, x, y - 11);
      c.fillStyle = w.favor === k.id ? "#ffd370" : "#fff7dc";
      c.fillText(k.name, x, y - 11);
    }
  }
}
// Original low-resolution landscape
export function dusk(c, t) {
  let W = c.canvas.width,
    H = 240,
    r = (...args) => rect(c, ...args),
    sun = W * 0.62;
  [
    "#232948",
    "#383861",
    "#564973",
    "#895879",
    "#c47279",
    "#eb9477",
    "#ffbc7c",
    "#ffda90",
  ].forEach((v, i) => r(v, 0, i * 20, W, 20));
  for (let i = 0; i < 70; i++)
    r("#ffe9bb", (i * 113) % W, (i * i * 13) % 72, 1, 1);
  for (let j = -27; j <= 27; j++) {
    let a = Math.sqrt(729 - j * j);
    r("#fff2bb", sun - a, 109 + j, 2 * a, 1);
  }
  for (let i = 0; i < 32; i++)
    r(
      "#ffc69288",
      ((i * 73 + (t / 400) * (1 + (i % 3))) % (W + 54)) - 54,
      54 + ((i * 31) % 81),
      12 + (i % 5) * 8,
      1 + (i % 3),
    );
  for (let l = 0; l < 3; l++)
    for (let x = 0; x < W; x++) {
      let h =
        121 +
        l * 16 +
        Math.sin(x * 0.046 + l) * 10 +
        Math.sin(x * 0.12 + l) * 4 +
        Math.sin(x * 1.3) * 2;
      r(["#aa6476", "#704f70", "#393853"][l], x, h, 1, 180 - h);
    }
  let X = W * 0.77;
  for (let i = -3; i <= 3; i++) {
    let x = X + i * 9,
      y = 118 + Math.abs(i) * 7 + (i % 2) * 5;
    r("#292d49", x, y, 10, 56);
    for (let j = 0; j < 8; j++)
      r("#342d48", x + 4 - j, y - 15 + j * 2, j * 2 + 2, 2);
    r("#ffcb80", x + 4, y + 4, 2, 4);
    r("#292d49", x + 4, y - 24, 1, 12);
    r("#d2544d", x + 5, y - 24, 7, 4);
  }
  r("#514863", 0, 173, W, 67);
  for (let y = 173; y < 240; y++) {
    let dx = Math.sin(y * 51 + t / 540) * 3;
    c.drawImage(c.canvas, 0, 345 - y, W, 1, dx, y, W, 1);
    r("#493f68aa", 0, y, W, 1);
    if (y % 3) r("#ffc582", sun + dx * 4 - 10, y, 12 + (y % 13), 1);
  }
  for (let x = 0; x < W; x++) {
    let y =
      230 - 85 * Math.pow(Math.abs(x / W - 0.55) * 2, 3) + 6 * Math.sin(x / 20);
    r("#101e31", x, y, 1, 180);
    if (x % 5 === 0)
      for (let j = 0; j < 9; j++)
        r("#101e31", x - j, y - 28 + 12 * Math.sin(x) + j * 4, j * 2 + 1, 5);
  }
}
