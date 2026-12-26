// Terrain is baked once per world. The simulation grid stays unchanged.
const colors = [
  "#174767",
  "#268394",
  "#e2ca86",
  "#94b963",
  "#649557",
  "#808477",
  "#d6ac62",
  "#cde3d9",
];
export function landscape(c, w) {
  let state = w.land.reduce((a, b) => (Math.imul(a, 31) + b) >>> 0, 7);
  const r = () =>
    (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const box = (color, x, y, a, b) => {
    c.fillStyle = color;
    c.fillRect(x | 0, y | 0, a, b);
  };
  const sample = (x, y) =>
    w.land[
      Math.max(0, Math.min(95, Math.floor(y / 10))) * 96 +
        Math.max(0, Math.min(95, Math.floor(x / 10)))
    ];
  const shades = colors.map((hex) =>
    [-10, -4, 0, 5, 9].map((v) =>
      [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) + v),
    ),
  );
  let img = c.createImageData(960, 960),
    d = img.data;
  for (let y = 0; y < 960; y++)
    for (let x = 0; x < 960; x++) {
      let X = x + 1.8 * Math.sin(y * 0.29) + r() * 1.6 - 0.8,
        Y = y + 1.8 * Math.cos(x * 0.32) + r() * 1.6 - 0.8;
      let v = sample(X, Y),
        a = sample(X - 2, Y),
        b = sample(X, Y - 2),
        e = sample(X + 2, Y),
        f = sample(X, Y + 2);
      const tone = Math.min(
        4,
        Math.max(
          0,
          Math.round(
            2 +
              Math.sin(x * 0.052 + y * 0.03) +
              0.7 * Math.cos(y * 0.09 - x * 0.03) +
              r() -
              0.5,
          ),
        ),
      );
      let col = shades[v][tone];
      if (v < 2 && Math.max(a, b, e, f) >= 2) col = [138, 207, 183];
      if (v >= 2 && Math.min(a, b, e, f) < 2) col = [233, 210, 149];
      let j = (y * 960 + x) * 4;
      d[j] = col[0];
      d[j + 1] = col[1];
      d[j + 2] = col[2];
      d[j + 3] = 255;
    }
  c.putImageData(img, 0, 0);
  w.land.forEach((v, i) => {
    let x = (i % 96) * 10 + 2 + Math.floor(r() * 6),
      y = Math.floor(i / 96) * 10 + 3 + Math.floor(r() * 5);
    if (v < 2) {
      if (r() < 0.38) box("#a5e5da55", x, y, 2 + Math.floor(r() * 5), 1);
      return;
    }
    if (v === 5) {
      let h = 7 + Math.floor(r() * 7);
      for (let j = 0; j < h; j++) {
        let a = Math.floor(j * 0.7);
        box(j < h * 0.3 ? "#f3f2d6" : "#c0ae8a", x - a, y - h + j, a + 1, 1);
        box(j < h * 0.34 ? "#bfdbd7" : "#58636a", x + 1, y - h + j, a, 1);
        if (j > h * 0.38)
          box("#858777", x - a + 1, y - h + j, Math.floor(a * 0.5), 1);
      }
    } else if (v === 4 || (v === 3 && r() < 0.13) || (v === 7 && r() < 0.16)) {
      for (let n = 0; n < (v === 4 ? 3 : 1); n++) {
        let u = x - 3 + n * 3,
          t = y + n * 2 - 2,
          h = 4 + Math.floor(r() * 4);
        box("#28473273", u - 1, t, 6, 2);
        box("#63482f", u, t - 2, 1, 3);
        for (let j = 0; j < h; j++) {
          let a = Math.floor(j * 0.38);
          box("#245342", u - a, t - h + j, 2 * a + 1, 1);
          box(
            v === 7 ? "#eaf2d9" : n === 1 ? "#79ab4b" : "#4f893e",
            u - a,
            t - h + j,
            a + 1,
            1,
          );
        }
      }
    } else {
      box(v === 6 ? "#f6d889" : "#fcfab953", x, y, 3, 1);
      box("#28473230", x + 1, y + 1, 3, 1);
      if (v === 3 && r() < 0.3) box("#f5da68", x - 2, y - 1, 1, 2);
    }
  });
}
