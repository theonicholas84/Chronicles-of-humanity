import { clock } from "./freight.js";
import { drawRoad } from "./roads.js";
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
  for (let k of w.ks.filter((k) => !k.end)) {
    let origin = point(k.pos);
    for (let city of k.cities.slice(1)) {
      let [x, y] = point(city.pos);
      if (city.road) drawRoad(c, city.road, point, s, t, w.year);
      if (s >= 8) continue;
      c.fillStyle = "#182437";
      c.fillRect(x - 4, y - 3, 9, 8);
      c.fillStyle = k.color;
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

  if (layer === 2 || s >= 14)
    for (let { route, sea, depart, due } of w.cargo ?? []) {
      if (layer === 2) {
        c.beginPath();
        c.moveTo(...point(route[0]));
        for (let i of route.slice(1)) c.lineTo(...point(i));
        c.setLineDash([]);
        c.lineWidth = 4;
        c.strokeStyle = "#122b3bbd";
        c.stroke();
        c.lineWidth = 2;
        c.strokeStyle = sea ? "#71edff" : "#ffd47b";
        c.setLineDash(sea ? [] : [5, 3]);
        c.stroke();
      }
      const at = Math.min(
          route.length - 1,
          ((route.length - 1) * (w.year + (clock.get(w) ?? 0) - depart)) /
            (due - depart),
        ),
        i = Math.floor(at),
        [a, b] = point(route[i]),
        [u, v] = point(route[i + 1] ?? route[i]);
      let x = a + (u - a) * (at - i),
        y = b + (v - b) * (at - i);
      if (!sea) {
        c.fillStyle = "#211c25";
        c.fillRect(x - 5, y + 3, 3, 3);
        c.fillRect(x + 2, y + 3, 3, 3);
      }

      c.fillStyle = "#492c23";
      c.fillRect(x - 6, y, 12, 4);
      c.fillStyle = "#ffda7c";
      c.fillRect(x - 4, y - 3, 8, 4);
      if (sea) {
        c.fillStyle = "ivory";
        for (let i = 1; i <= 8; i++) c.fillRect(x - 3, y - 10 + i, i, 1);
      }
    }
  if (layer === 3)
    for (let l of w.links) {
      if (w.ks[l.a].end || w.ks[l.b].end || (w.dipFocus16 >= 0 && ![l.a,l.b].includes(w.dipFocus16))) continue;
      let a = point(w.ks[l.a].pos),
        b = point(w.ks[l.b].pos);
      let color = l.war
        ? "#ff413d"
        : l.peace > w.year
          ? "#e9e5dc"
          : l.pact > w.year
            ? "#6effd6"
            : l.nap > w.year ? "#93c8ff" : l.accord > w.year ? "#ffda78" : l.trust < 0
              ? "#ff7360"
              : null;
      if (color) {
        line(a, b, "#13243299", 5);
        line(a, b, color, 2, l.peace > w.year || l.nap > w.year ? [5, 4] : []);
      }
    }
  c.restore();
}
