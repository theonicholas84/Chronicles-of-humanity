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
  const grid=Float32Array.from({length:128*128},r)
  function field(x,y,scale){
    const u=x/scale,v=y/scale,i=Math.floor(u)+Math.floor(v)*128
    const a=u%1,b=v%1
    return ((1-a)*grid[i]+a*grid[i+1])*(1-b)+((1-a)*grid[i+128]+a*grid[i+129])*b
  }
  let img = c.createImageData(960, 960),
    d = img.data;
  for (let y = 0; y < 960; y++)
    for (let x = 0; x < 960; x++) {
      let X = x + 5*(field(x,y,12)-.5)+2*(field(x,y,42)-.5) + r() * 1.6 - 0.8,
        Y = y + 5*(field(y,x,10)-.5)+2*(field(y,x,39)-.5) + r() * 1.6 - 0.8;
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
              3.2*(field(x,y,49)-.5) +
              2*(field(x,y,14)-.5) +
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
    } else {
      box(v === 6 ? "#f6d889" : "#fcfab953", x, y, 3, 1);
      box("#28473230", x + 1, y + 1, 3, 1);
      if (v === 3 && r() < 0.3) box("#f5da68", x - 2, y - 1, 1, 2);
    }
  });
}
