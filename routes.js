import { colors } from "./generator.js";
export const layers = [
  "Politik",
  "Bentang alam",
  "Perdagangan",
  "Diplomasi",
  "Budaya",
  "Kepercayaan",
  "Penduduk",
  "Kas kerajaan",
  "Teknologi kerajaan",
  "Pengetahuan bangsa",
  "Provinsi",
];
export function routes(c, w, cam, t, layer) {
  const s = cam.s,
    point = (i) => [
      Math.round(cam.x + ((i % 96) + 0.5) * s),
      Math.round(cam.y + (Math.floor(i / 96) + 0.5) * s),
    ];
  c.save();
  function line(a, b, color, width, dash = []) {
    c.beginPath();
    c.strokeStyle = color;
    c.lineWidth = width;
    c.setLineDash(dash);
    c.moveTo(...a);
    c.lineTo(...b);
    c.stroke();
  }
  for (let k of w.ks) {
    let origin = point(k.pos);
    for (let city of k.cities.slice(1)) {
      let [x, y] = point(city.pos);
      if (s > 5) line(origin, [x, y], "#ffe1a8bb", 2, [3, 2]);
      if (s >= 8) continue;
      c.fillStyle = "#182437";
      c.fillRect(x - 4, y - 3, 9, 8);
      c.fillStyle = colors[k.id];
      c.fillRect(x - 3, y - 2, 7, 5);
      c.fillRect(x - 1, y - 5, 3, 3);
      if (s > 17) {
        c.textAlign = "center";
        c.font = "12px Georgia";
        c.strokeStyle = "#142c37";
        c.lineWidth = 3;
        c.setLineDash([]);
        c.strokeText(city.name, x, y - 9);
        c.fillStyle = "#fff3d5";
        c.fillText(city.name, x, y - 9);
      }
    }
  }
  if (layer === 2 || layer === 3)
    for (let l of w.links) {
      let a = point(w.ks[l.a].pos),
        b = point(w.ks[l.b].pos);
      if (layer === 2) {
        if (l.last < 0 || w.year - l.last > 10) continue;
        line(a, b, "#162537a6", 4);
        line(a, b, l.flow ? "#ffe08b" : "#e6d2a6", 2, l.flow ? [] : [4, 5]);
        if (l.flow) {
          let u = (t % 2200) / 2200;
          if (l.flow < 0) u = 1 - u;
          let x = a[0] + (b[0] - a[0]) * u,
            y = a[1] + (b[1] - a[1]) * u;
          c.fillStyle = "#503827";
          c.fillRect(x - 4, y - 4, 8, 8);
          c.fillStyle = "#ffe895";
          c.fillRect(x - 3, y - 3, 6, 6);
        }
      } else {
        let color =
          l.peace > w.year
            ? "#e9e5dc"
            : l.pact > w.year
              ? "#6effd6"
              : l.trust < 0
                ? "#ff7360"
                : null;
        if (color) {
          line(a, b, "#13243299", 5);
          line(a, b, color, 2, l.peace > w.year ? [5, 4] : []);
        }
      }
    }
  c.restore();
}
