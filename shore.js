// Small coastal landings for settled waterfronts. Boats are decorative.
export function coast(c, w, cam, t) {
  const s = cam.s;
  if (s < 12) return;
  for (const k of w.ks.filter((k) => !k.end))
    for (const city of k.cities) {
      if (!(city.port >= 0)) continue;
      let x = city.port % 96,
        y = Math.floor(city.port / 96),
        X = cam.x + (x + 0.5) * s,
        Y = cam.y + (y + 0.5) * s,
        n = 0;
      let [a, b] = [
        [1, 0],
        [0, 1],
        [-1, 0],
        [0, -1],
      ].find(([u, v]) => w.owner[city.port - u - v * 96] === k.id) ?? [1, 0];
      c.save();
      c.translate(Math.round(X + a * n * s), Math.round(Y + b * n * s));
      c.scale(s / 24, s / 24);
      const box = (color, x, y, w, h) => {
        c.fillStyle = color;
        c.fillRect(Math.round(x), Math.round(y), w, h);
      };
      c.save();
      c.rotate(Math.atan2(b, a));
      box("#143c47", -15, -2, 16, 6);
      for (let i = -15; i <= -2; i += 2) {
        box("#70462c", i, -3, 2, 6);
        box("#cf9756", i, -3, 1, 5);
      }
      for (let i of [-11, -2])
        for (let j of [-3, 2]) box("#553b28", i, j, 2, 2);
      c.restore();
      if (!city.ships || w.cargo?.some((r) => r.sea && r.from === city.pos)) {
        c.restore();
        continue;
      }
      c.translate(a * 5, b * 5 + Math.round(Math.sin(t / 600 + x)));
      box("#9adcd2", -5, 2, 11, 1);
      box("#59352b", -5, 0, 10, 2);
      box("#bd834b", -6, -1, 12, 1);
      if (k.tech >= 1) {
        box("#603d25", -1, -10, 1, 9);
        box(k.color, 0, -10, 4, 2);
        for (let j = 0; j < 6; j++)
          box("#ffe5b3", 0, -8 + j, 1 + Math.floor(j * 0.8), 1);
      }
      c.restore();
    }
}
