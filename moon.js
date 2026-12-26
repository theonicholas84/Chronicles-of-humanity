// Pixel panorama drawn once per viewport, with animated reflections and birds.
let sky,
  stars = [];
function panorama(W) {
  const el = document.createElement("canvas");
  el.width = W;
  el.height = 300;
  const c = el.getContext("2d"),
    x0 = Math.floor(W * (W < 300 ? 0.65 : 0.73));
  let seed = 723;
  const r = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const b = (col, x, y, w, h) => {
    c.fillStyle = col;
    c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  };
  const disk = (col, x, y, size) => {
    for (let j = -size; j <= size; j++) {
      let a = Math.sqrt(size ** 2 - j ** 2);
      b(col, x - a, y + j, 2 * a, 1);
    }
  };
  const pine = (x, y, h, col) => {
    b(col, x - 1, y - h, 2, h);
    for (let i = 0; i < h * 0.87; i++) {
      let a = ((i / h) * 0.16 + 0.02) * h * (1 - (i % 7) / 18);
      b(col, x - a, y - h + i, 2 * a + 1, 1);
    }
  };
  [
    "#091a30",
    "#102d46",
    "#174760",
    "#23647a",
    "#338495",
    "#61aba8",
    "#9bc6ad",
    "#efcf95",
    "#efa36a",
  ].forEach((col, i) => b(col, 0, i * 19, W, 21));
  stars = [];
  for (let i = 0; i < W * 0.52; i++) {
    let x = r() * W,
      y = r() * 97;
    stars.push([x, y]);
    b("#fff7c899", x, y, 1, 1);
  }
  for (let i = 0; i < 5; i++) disk("#faf6c611", x0, 83, 64 - i * 7);
  disk("#ffedb0", x0, 83, 29);
  disk("#fff5cd", x0, 83, 26);
  for (let i = 0; i < 65; i++) {
    let x = r() * W,
      y = 65 + r() * 82;
    b("#ffdda53d", x, y, 9 + r() * 37, 1 + r() * 2);
  }
  for (let l = 0; l < 3; l++)
    for (let x = 0; x < W; x++) {
      let y =
        134 +
        l * 21 +
        Math.sin(x * 0.042 + l * 3) * 13 +
        Math.sin(x * 0.084 + l) * 7 +
        Math.cos(x * 0.18) * 3 +
        r() * 3;
      b(["#638391", "#345369", "#17394c"][l], x, y, 1, 205 - y);
      if (l === 0 && y < 129) b("#edd7ac", x, y, 1, 2 + r() * 4);
      if (l === 2 && r() < 0.5) pine(x, y + 2, 4 + r() * 13, "#17394c");
    }
  let X = x0 + 5;
  for (let x = -85; x < 85; x++) {
    let y = 145 + Math.abs(x) * 0.72 + r() * 5 + Math.sin(x * 0.2) * 3;
    b("#102837", X + x, y, 1, Math.max(1, 206 - y));
    if (r() < 0.22) b("#244354", X + x, y + 1, 2, 6 + r() * 17);
  }
  function tower(x, y, w, h) {
    b("#102437", x, y, w, h);
    b("#25475a", x, y, w * 0.38, h);
    b("#f2bd71", x, y, 1, h * 0.65);
    b("#0b1a2d", x - 2, y, w + 4, 3);
    for (let j = 0; j < w * 1.6; j++) {
      let a = j * 0.41;
      b("#0e2337", x + w / 2 - a, y - w * 1.6 + j, 2 * a + 1, 1);
      b("#53717a", x + w / 2 - a, y - w * 1.6 + j, 1, 1);
    }
    for (let j = 6; j < h - 3; j += 8)
      for (let i = 2; i < w - 1; i += 4)
        if (r() > 0.32)
          b(r() > 0.5 ? "#ffc267" : "#fff2ae", x + i, y + j, 1, 3);
    let top = y - w * 1.6;
    b("#12253b", x + w / 2, top - 9, 1, 13);
    b("#ce5746", x + w / 2 + 1, top - 8, 7, 3);
    b("#f99c54", x + w / 2 + 6, top - 7, 4, 2);
  }
  tower(X - 9, 104, 15, 56);
  tower(X - 27, 122, 11, 46);
  tower(X + 13, 116, 12, 47);
  tower(X - 14, 134, 26, 28);
  for (let i = -3; i <= 3; i++) {
    let y = 148 + Math.abs(i) * 6;
    tower(X + i * 13 - 4, y, 9, 21);
  }
  for (let i = 0; i < 96; i++) {
    let x = r() * 132 - 66,
      y = 159 + Math.abs(x) * 0.55 + r() * 13;
    b("#132d39", X + x, y, 5, 6);
    b("#091c2c", X + x - 1, y, 7, 2);
    b("#edac5c", X + x + 1, y + 3, 1, 1);
  }
  for (let y = 206; y < 300; y++) {
    c.drawImage(
      el,
      0,
      410 - y,
      W,
      1,
      Math.round(Math.sin(y * 25) * 2),
      y,
      W,
      1,
    );
    b("#11405895", 0, y, W, 1);
    if (r() < 0.6) b("#ffcd7699", X - 22 + r() * 32, y, 3 + r() * 16, 1);
  }
  for (let x = 0; x < W; x++) {
    let y =
      294 -
      90 * Math.pow(Math.abs(x / W - 0.63) * 1.8, 3) +
      Math.sin(x * 0.06) * 6;
    b("#071923", x, y, 1, Math.max(0, 300 - y));
    if (r() < 0.29)
      pine(
        x,
        y + 7,
        (r() * 41 + 7) * (Math.abs(x / W - 0.65) * 3 + 0.24),
        "#071923",
      );
    if (x > W - 30 && r() < 0.28) pine(x, 290, r() * 105 + 50, "#081e28");
  }
  return el;
}
export function moon(c, t) {
  let W = c.canvas.width;
  if (!sky || sky.width !== W) sky = panorama(W);
  c.drawImage(sky, 0, 0);
  c.fillStyle = "#ffedc3";
  stars.forEach(([x, y], i) => {
    if (Math.sin(i + t / 640) > 0.97) c.fillRect(x | 0, y | 0, 2, 1);
  });
  for (let i = 0; i < 32; i++)
    c.fillRect(((i * 37 + t / 200) % W) | 0, 210 + ((i * 17) % 52), 3, 1);
  c.fillStyle = "#142e3e";
  for (let i = 0; i < 5; i++) {
    let x = Math.floor((t / 160 + i * 8 + W * 0.48) % W),
      y = Math.floor(105 + (i % 3) * 4 + Math.sin(i + t / 600) * 2);
    c.fillRect(x, y, 2, 1);
    for (let j of [-2, 2])
      c.fillRect(x + j, y + (Math.sin(t / 170 + i) > 0 ? 1 : -1), 2, 1);
  }
}
