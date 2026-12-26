import { colors, near } from "./generator.js";
const palette = [
  "#245477",
  "#388799",
  "#dbc688",
  "#90b762",
  "#568955",
  "#888776",
  "#d4ae63",
  "#cededa",
];
const rect = (c, color, x, y, w, h) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};
const terrainCache = new WeakMap();
export function atlas(w, political = true) {
  let tile = document.createElement("canvas");
  tile.width = tile.height = 960;
  let c = tile.getContext("2d");
  if (!terrainCache.has(w)) {
    w.land.forEach((v, i) => {
      let x = (i % 96) * 10,
        y = Math.floor(i / 96) * 10,
        n = Math.abs(Math.sin(i * 9123) * 1234) % 1;
      rect(c, palette[v], x, y, 10, 10);

      for (let a = 0; a < 5; a++)
        rect(
          c,
          a % 2 ? "#ffffff17" : "#10243017",
          x + ((n * 234 * a) % 8),
          y + ((n * 89 * (a + 1)) % 9),
          2,
          1,
        );
      if (v === 1 && near(i).some((j) => w.land[j] > 1))
        rect(c, "#82c8b7", x, y, 8, 1);
      if (v === 4) {
        for (let l of [0, 4]) {
          let b = y + (l ? 3 : 0);
          rect(c, "#284e40", x + l, b + 4, 6, 2);
          rect(c, "#346345", x + l + 1, b + 2, 4, 3);
          rect(c, "#78a951", x + l + 2, b, 2, 4);
        }
      }
      if (v === 5)
        for (let j = 0; j < 5; j++) {
          rect(
            c,
            j < 2 ? "#fff4d4" : "#b8ad90",
            x + 4 - j,
            y + 2 * j,
            j + 1,
            2,
          );
          rect(c, j < 2 ? "#dde1ca" : "#585e60", x + 5, y + 2 * j, j + 1, 2);
        }
    });
    terrainCache.set(w, tile);
    tile = document.createElement("canvas");
    tile.width = tile.height = 960;
    c = tile.getContext("2d");
  }
  c.drawImage(terrainCache.get(w), 0, 0);
  if (political)
    w.owner.forEach((id, i) => {
      if (id < 0) return;
      let x = (i % 96) * 10,
        y = Math.floor(i / 96) * 10,
        col = colors[id];
      rect(c, col + "77", x, y, 10, 10);
      for (let d of [-96, 96, -1, 1])
        if (w.owner[i + d] !== id)
          rect(
            c,
            col,
            x + (d === 1 ? 8 : 0),
            y + (d === 96 ? 8 : 0),
            Math.abs(d) == 1 ? 2 : 10,
            Math.abs(d) == 1 ? 10 : 2,
          );
    });
  return tile;
}
export function draw(c, w, tile, cam, time, labels = true) {
  let { width: W, height: H } = c.canvas,
    s = cam.s;
  rect(c, "#163d58", 0, 0, W, H);
  c.imageSmoothingEnabled = false;
  c.drawImage(tile, cam.x, cam.y, 96 * s, 96 * s);
  for (let k of w.ks) {
    let x = cam.x + ((k.pos % 96) + 0.5) * s,
      y = cam.y + (Math.floor(k.pos / 96) + 0.5) * s,
      col = colors[k.id];
    if (s > 9) {
      c.save();
      c.translate(x, y);
      c.scale(s / 12, s / 12);
      for (let i = 0; i < Math.min(12, 2 + Math.floor(k.pop / 140)); i++) {
        let u = Math.round(Math.cos(i * 2.4) * Math.sqrt(i) * 5),
          v = Math.round(Math.sin(i * 2.4) * Math.sqrt(i) * 5);
        rect(c, "#503c31", u - 3, v - 2, 6, 6);
        rect(c, "#ffe7b4", u - 2, v, 4, 3);
        rect(c, k.tech >= 2 ? "#364b69" : "#ad5035", u - 3, v - 2, 6, 2);
        rect(c, "#ffb968", u - 2, v - 3, 4, 1);
      }
      for (let i = 0; i < 4; i++)
        rect(c, "#fff4ce", Math.sin(time / 800 + i * 5) * 11, i * 3, 1, 2);
      c.restore();
    }
    rect(c, "#0f2231", x - 7, y - 6, 14, 13);
    rect(c, col, x - 5, y - 5, 10, 10);
    rect(c, col, x - 3, y + 5, 6, 2);
    rect(c, "#263341", x - 3, y - 1, 6, 2);
    rect(c, "#263341", x - 1, y - 3, 2, 6);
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
