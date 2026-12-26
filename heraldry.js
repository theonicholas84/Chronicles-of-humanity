import { colors } from "./generator.js";
const motifs = [
  ["00100", "01110", "11111", "00100", "01110"],
  ["10001", "11011", "01110", "00100", "01010"],
  ["10101", "11111", "01110", "11111", "10001"],
  ["00100", "01110", "11011", "01110", "00100"],
  ["00100", "10101", "11111", "01110", "00100"],
  ["01110", "10001", "10101", "01010", "10001"],
];
const cache = new Map();
export function crest(k) {
  let id = k.color + k.id + "-" + k.sign;
  if (cache.has(id)) return cache.get(id);
  let canvas = document.createElement("canvas");
  canvas.width = 18;
  canvas.height = 21;
  let c = canvas.getContext("2d");
  function fill(col, x, y, a, b) {
    c.fillStyle = col;
    c.fillRect(x, y, a, b);
  }
  for (let y = 0; y < 21; y++) {
    let x = Math.max(0, y - 12);
    fill("#10192a", x, y, 18 - 2 * x, 1);
    if (y > 0 && y < 19) fill("#ffe29a", x + 1, y, 16 - 2 * x, 1);
    if (y > 1 && y < 18) {
      fill(k.color, x + 2, y, 14 - 2 * x, 1);
      if (k.sign % 2) fill("#00000032", 9, y, 7 - x, 1);
    }
  }
  motifs[k.sign].forEach((row, j) =>
    [...row].forEach((bit, i) => {
      if (bit === "1") fill("#162538", 4 + i * 2, 4 + j * 2, 2, 2);
    }),
  );
  if (cache.size > 100) cache.clear();
  cache.set(id, canvas);
  return canvas;
}
export function arms(k) {
  return '<img class="arms" alt="Lambang" src="' + crest(k).toDataURL() + '">';
}
