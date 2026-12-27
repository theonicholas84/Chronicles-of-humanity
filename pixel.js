import { badge } from "./court13.js";
import { provinceIndex } from "./realms.js";
import { townSites, landmark } from "./village.js";
const ink = "#302839",
  gold = "#ffcf67";
function frame(w, h, draw) {
  let c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  let g = c.getContext("2d");
  draw((col, x, y, a, b) => {
    g.fillStyle = col;
    g.fillRect(Math.round(x), Math.round(y), a, b);
  });
  return c.toDataURL();
}
export function portrait(k, p, age, esc) {
  let seed = Math.abs(p.house * 43 + p.born * 7 + k.id * 113),
    skin = ["#f5c895", "#d59463", "#aa684d", "#e3aa7c"][seed % 4],
    hair = age >= 58 ? "#ddd3bd" : ["#492f2d", "#8e4c31", "#262031"][seed % 3];
  const src = frame(42, 48, (b) => {
    b("#112734", 0, 0, 42, 48);
    for (let i = 0; i < 14; i++)
      b(i % 2 ? "#2a4951" : "#28434d", i + 2, 16 - i, 38 - 2 * i, 25 + i);
    b(ink, 3, 41, 36, 7);
    b(ink, 7, 38, 28, 6);
    b(k.color, 5, 42, 32, 6);
    b(k.color, 9, 39, 24, 6);
    b(ink, 15, 32, 12, 8);
    b(skin, 17, 32, 8, 7);
    for (let i = 0; i < 9; i++) {
      b(gold, 10 + i, 38 + i, 3, 1);
      b(gold, 29 - i, 38 + i, 3, 1);
    }
    b("#ffedb1", 19, 45, 4, 3);
    b(ink, 10, 10, 22, 22);
    b(hair, 11, 11, 20, 21);
    b(skin, 11, 22, 20, 5);
    b("#a9624c", 14, 16, 15, 16);
    b(skin, 14, 16, 12, 15);
    b(skin, 16, 28, 10, 6);
    for (let i of [15, 23]) {
      b(hair, i, 20, 4, 1 + (seed % 2));
      b("#fff0cf", i, 23, 4, 2);
      b(ink, i + 1, 23, 2, 2);
    }
    b("#ab654b", 20, 24, 2, 4);
    b("#874437", 18, 30, 6, 1);
    if (seed % 3) {
      b(hair, 14, 29, 2, 4);
      b(hair, 26, 29, 2, 4);
      b(hair, 16, 32, 10, 3);
      b(hair, 18, 35, 6, (seed % 4) + 1);
    }
    for (let i = 0; i < 5; i++) {
      b(hair, 13 + i, 14, 1, 5 - i);
      b(hair, 28 - i, 14, 1, 5 - i);
    }
    b("#96552d", 11, 12, 20, 4);
    if (k.government >= 3) {
      b(k.color, 11, 11, 20, 3);
      for (let i = 0; i < 5; i++) b("#ffe1ad", 12 + i * 4, 12, 2, 1);
      for (let j = 0; j < (k.government === 4 ? 3 : 1); j++)
        for (let i = 0; i < 7; i++)
          b(
            j === 1 ? gold : "#fff1c4",
            12 + j * 4 - Math.floor(i / 2),
            10 - i,
            i > 4 ? 1 : 3,
            1,
          );
    } else {
      b(gold, 11, 11, 20, 3);
      for (let i = 0; i < 5; i++) {
        let h = 2 + (i === 2 ? 4 : (i + seed) % 3);
        b(gold, 11 + 4 * i, 11 - h, 3, h);
        b("#fff6ac", 12 + 4 * i, 10 - h, 1, 2);
      }
    }
    b(k.color, 19, 10, 4, 4);
    b("white", 20, 11, 1, 1);
  });
  return (
    '<div class="portrait9"><img alt="Potret penguasa" src="' +
    src +
    '"><div><b>' +
    esc(p.name) +
    "</b><br>" +
    age +
    " tahun<br><small>" +
    badge(p) +
    "</small></div></div>"
  );
}
export function fortress(b, x, y, n, col) {
  if (!n) return;
  let stone = n > 2 ? "#ccbda0" : "#b07945",
    shade = n > 2 ? "#796e67" : "#66402d";
  b(ink, x - 11, y - 7, 23, 10);
  b(stone, x - 10, y - 6, 21, 8);
  for (let i = -10; i < 11; i += 3) b(stone, x + i, y - 8, 2, 3);
  if (n === 1) for (let i = -10; i < 11; i += 2) b(shade, x + i, y - 6, 1, 8);
  if (n >= 2)
    for (let i of [-10, 6, ...(n >= 4 ? [-2] : [])]) {
      let h = i === -2 ? 17 : n >= 5 ? 14 : 11;
      b(ink, x + i - 1, y - h - 1, 7, h + 4);
      b(stone, x + i, y - h, 5, h + 2);
      b(shade, x + i + 3, y - h, 2, h + 2);
      b(ink, x + i + 1, y - h + 2, 1, 3);
      for (let j = 0; j < 3; j++) b(stone, x + i + j * 2, y - h - 2, 1, 2);
      if (n >= 5) b("#555365", x + i - 2, y - 5, 9, 7);
      if (n === 6) b("#1f2836", x + i - 2, y - 7, 10, 2);
    }
  b(ink, x - 2, y - 4, 5, 7);
  b("#9f6041", x - 1, y - 3, 3, 6);
  let h = n >= 4 ? 19 : 9;
  b(ink, x, y - h - 7, 1, 8);
  b(col, x + 1, y - h - 7, 6, 4);
  b("white", x + 2, y - h - 6, 2, 1);
}
export function house(b, x, y, e, roof) {
  const h = [3, 5, 6, 7, 8, 10, 11][e];
  b(ink, x - 5, y - h, 11, h + 2);
  b(
    [
      "#b88a56",
      "#be7950",
      "#e4ab6f",
      "#f3dfb6",
      "#baac98",
      "#f1c793",
      "#ac5b42",
    ][e],
    x - 4,
    y - h,
    9,
    h + 1,
  );
  b(ink, x - 1, y - 2, 2, 4);
  if (e === 1 || e === 3) {
    b(e === 1 ? "#7b432c" : "#ece0bd", x - 6, y - h - 2, 13, 2);
    for (let i = -4; i <= 4; i += 4) b("#754336", x + i, y - h, 1, h);
  } else
    for (let i = 0; i < 6; i++)
      b(
        e === 0 ? "#dfb456" : e === 6 ? "#464656" : roof,
        x - i,
        y - h - 5 + i,
        1 + i * 2,
        1,
      );
  if (e === 4) b("#563934", x - 4, y - 5, 9, 1);
  if (e === 5) b(gold, x - 1, y - h - 6, 3, 2);
  if (e === 6) {
    b(ink, x + 2, y - 19, 3, 11);
    b("#dbbba6", x + 2, y - 17, 3, 2);
  }
  for (let j = 4; j < h; j += 4)
    for (let i of [-3, 2]) b(gold, x + i, y - j, 2, 2);
}
function animal(b, x, y, n, t) {
  if (n >= 3) {
    const hue = [
        "#61402e",
        "#f7eadd",
        "#df7537",
        "#eee4bf",
        "#afa79e",
        "#d59851",
        "#70dada",
      ][n - 3],
      ink = "#34272a";
    const r = (c, u, v, w, h) => b(c, x + u, y + v, w, h);
    if (n === 9) {
      r(hue, -3, -1, 6, 2);
      r(hue, -5, -2, 2, 4);
      r(ink, 1, -1, 1, 1);
      return;
    }
    if (n === 6) {
      r(hue, -2, -2, 5, 3);
      r(hue, 1, -5, 1, 4);
      r(hue, 3, -5, 1, 4);
      r("white", -3, -2, 2, 2);
      r(ink, 2, -2, 1, 1);
      return;
    }
    for (let j of [-3, 2])
      r(ink, j, 0, 1, 3 + Math.round(Math.sin(t / 200 + j)));
    r(hue, -4, -3, 8, 4);
    r(hue, 2, -5, 4, 3);
    r(ink, 5, -5, 1, 1);
    if (n === 3) {
      r(hue, 2, -7, 2, 6);
      r(ink, 1, -7, 1, 5);
      r(ink, -5, -3, 2, 5);
    }
    if (n === 4) {
      r(ink, -2, -3, 3, 3);
      r(ink, 3, -6, 1, 2);
      r("#da9681", 5, -3, 2, 2);
    }
    if (n === 5) {
      r(hue, -7, -4, 4, 2);
      r("white", -8, -5, 2, 2);
      r(ink, 2, -6, 1, 1);
    }
    if (n === 7) {
      r(ink, 3, -7, 1, 3);
      r(ink, 1, -7, 3, 1);
    }
    if (n === 8) {
      r(hue, -3, -5, 4, 3);
      r(hue, 3, -8, 2, 6);
      r(hue, 4, -8, 3, 2);
    }
    return;
  }
  const col = ["#ad6434", "#f8edce", "#bedfff"][n];
  if (n === 2) {
    for (let i = 0; i < 4; i++)
      for (let d of [-1, 1]) b(col, x + d * i, y - Math.sin(t / 210) * i, 2, 1);
    return;
  }
  b("#34453c77", x - 3, y + 2, 9, 2);
  for (let i of [-2, 2])
    b(ink, x + i, y, 1, 2 + Math.round(Math.sin(t / 320 + i)));
  b(col, x - 3, y - 3, 7, 4);
  b(n ? ink : col, x + 3, y - 5, 3, 3);
  b("#181924", x + 5, y - 5, 1, 1);
  if (!n) {
    b(col, x + 3, y - 6, 1, 5);
    b("#653f30", x + 2, y - 8, 1, 3);
    b("#653f30", x + 5, y - 8, 1, 3);
  }
}
export function wildlife(c, w, cam, t) {
  let s = cam.s;
  if (s < 11) return;
  let b = (col, x, y, a, h) => {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), a, h);
  };
  let n = 0;
  for (const k of w.ks)
    if (!k.end)
      for (const city of k.cities) {
        if (!city.fauna?.herd || n >= 24) continue;
        let x = cam.x + ((city.pos % 96) + 0.5) * s,
          y = cam.y + (Math.floor(city.pos / 96) + 0.5) * s;
        if (x < 0 || y < 0 || x > c.canvas.width || y > c.canvas.height)
          continue;
        c.save();
        c.translate(x, y + s * 1.52);
        c.scale(Math.max(0.7, s / 28), Math.max(0.7, s / 28));
        for (let j = 0; j < Math.min(3, Math.ceil(city.fauna.herd / 5)); j++) {
          animal(b, j * 12 - 10 + Math.sin(t / 700) * 2, 0, 4, t + j * 220);
          n++;
        }
        c.restore();
      }
  for (let i = 3; i < 9216 && n < 48; i += 7) {
    let x = cam.x + ((i % 96) + 0.5) * s,
      y = cam.y + (((i / 96) | 0) + 0.5) * s;
    if (x < 0 || x > c.canvas.width || y < 0 || y > c.canvas.height) continue;
    if(w.hunt19?.[i]>w.year)continue;
    let type =
      w.land[i] === 4
        ? 0
        : w.land[i] === 3
          ? 1
          : w.land[i] < 2 && i % 5 === 0
            ? 2
            : -1;
    if (w.owner[i] >= 0 && w.ks[w.owner[i]].cities.some((c) => c.pos === i))
      continue;
    if (w.land[i] === 3) type = [1, 3, 4, 6][i % 4];
    if (w.land[i] === 4 && i % 2) type = 5;
    if (w.land[i] === 5 || w.land[i] === 7) type = 7;
    if (w.land[i] === 6) type = 8;
    if (w.land[i] === 1 && i % 2) type = 9;
    if (type < 0) continue;
    if (w.owner[i] >= 0 && w.land[i] > 1) {
      const k = w.ks[w.owner[i]],
        f = k.cities[provinceIndex(k, i)]?.fauna;
      if (f && (!f.wild || i % Math.max(1, f.limit) >= f.wild)) continue;
    }
    c.save();
    c.translate(x + Math.sin(t / 1600 + i) * s * 0.35, y);
    c.scale(Math.max(1, s / 25), Math.max(1, s / 25));
    animal(b, 0, 0, type, t + i * 253);
    c.restore();
    n++;
  }
}
export function panorama(w, k, c, province = false) {
  let e = Math.floor(k.tech),
    r = w.roofs[k.culture],
    seed = c.pos;
  return (
    '<img class="scene9" alt="Panorama piksel ' +
    (province ? "provinsi" : "kota") +
    '" src="' +
    frame(176, 68, (b) => {
      b("#81bed2", 0, 0, 176, 68);
      b("#cde1cc", 0, 23, 176, 19);
      for (let i = -7; i <= 7; i++)
        b(
          "#fff3af",
          132 + i,
          14 - Math.floor(Math.sqrt(49 - i * i)),
          1,
          2 * Math.floor(Math.sqrt(49 - i * i)) + 1,
        );
      for (let i = 0; i < 176; i++) {
        let y = Math.round(
          27 + 6 * Math.sin((i + seed) / 14) + 4 * Math.cos(i / 6),
        );
        b("#608997", i, y, 1, 25);
        b("#486e6a", i, y + 8, 1, 19);
      }
      b("#85a249", 0, 39, 176, 29);
      for (let i = 0; i < 47; i++) {
        let x = (i * 43 + seed) % 176,
          y = 40 + (i % 6);
        for (let j = 0; j < 5; j++)
          b(i % 2 ? "#345f46" : "#48784e", x - j, y - 10 + j * 2, 1 + j * 2, 3);
      }
      for (let i = 0; i < 19; i++) b("#dfbb78", 80 - i, 49 + i, 10 + i * 2, 1);
      for (
        let i = 0;
        i < Math.min(province ? 7 : 24, 2 + Math.floor(c.people / 38));
        i++
      )
        house(
          b,
          9 + ((i * 47 + seed) % 158),
          44 + Math.floor(i / 9) * 7,
          i % 4 === 2 ? Math.max(0, e - 1) : e,
          r,
        );
      if (c.port >= 0) {
        b("#458fa3", 0, 52, 52, 16);
        b("#683b28", 12, 60, 20, 3);
        for (let i = 1; i < 9; i++) b("#fff3ce", 21, 50 + i, i, 1);
      }
      if (province)
        for (let i = 0; i < 6; i++)
          b("#e3b84b", 115 + i * 2, 49 + i * 3, 43, 2);
      townSites(w, k, c)
        .slice(0, province ? 3 : 7)
        .forEach((i, j) =>
          landmark(
            b,
            [66, 104, 49, 125, 144, 30, 12][j],
            52 + (j % 2) * 4,
            i,
            0,
            k.color,
          ),
        );
      fortress(b, 86, 50, c.fort, k.color);
      animal(b, 58, 61, 1, 50);
      animal(b, 26, 13, 2, 330);
      animal(b, 37, 17, 2, 440);
    }) +
    '">'
  );
}
