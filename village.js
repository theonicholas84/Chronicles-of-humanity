// [building, society branch, minimum knowledge, state branch, minimum knowledge]
export const sites = [
  ["Balai adat", 0, 0, 0, 0],
  ["Perapian", 0, 0, 0, 0],
  ["Rak pengering", 0, 0, 0, 0],
  ["Kandang", 0, 1.3, 1, 0.3],
  ["Bengkel perunggu", 1, 0.6, 0, 0.3],
  ["Lumbung panggung", 0, 0.6, 0, 0.6],
  ["Rumah kurir", 1, 0.6, 1, 1],
  ["Pandai besi", 1, 1.6, 0, 1],
  ["Rumah arsip", 1, 1, 0, 2],
  ["Pemandian", 0, 1, 1, 2.6],
  ["Kincir air", 1, 2.6, 1, 2],
  ["Gedung dewan", 0, 2, 0, 3],
  ["Penenun", 1, 3.3, 0, 3],
  ["Menara jam", 1, 3, 0, 4],
  ["Percetakan", 1, 5, 0, 4],
  ["Stasiun kereta", 1, 5.6, 1, 6],
  ["Pabrik uap", 1, 6, 0, 5],
];
export function townSites(w, k, c) {
  const folk = w.peoples[k.culture].points,
    gov = k.stateTech.points;
  let list = sites
    .map((_, i) => i)
    .filter((i) => {
      const [, a, b, x, y] = sites[i];
      return (
        folk[a] >= b &&
        gov[x] >= y &&
        (i !== 6 || c.road?.finish <= w.year) &&
        (i !== 0 || k.government >= 3)
      );
    });
  return list.reverse().slice(0, Math.min(14, Math.floor(c.people / 22)));
}
export function landmark(b, x, y, i, t, flag) {
  const ink = "#382c32",
    oak = "#8c5130",
    wood = "#dfaa60",
    lime = "#f1d8a2",
    red = "#b74b37",
    blue = "#427085",
    slate = "#4c5060";
  function r(color, u, v, a, h) {
    b(color, x + u, y + v, a, h);
  }
  function roof(color, h) {
    for (let j = 0; j < 5; j++)
      r(j === 4 ? ink : color, -j - 1, -h + j, 3 + 2 * j, 1);
  }
  function wall(col, h = 6) {
    r(ink, -5, -h, 11, h + 3);
    r(col, -4, -h, 9, h + 2);
    r(ink, -1, -2, 3, 4);
    r(wood, -3, -4, 2, 2);
  }
  if (i === 0) {
    wall(oak);
    roof(wood, 10);
    r(ink, 0, -14, 1, 8);
    r(flag, 1, -14, 4, 3);
    r(lime, -4, -3, 1, 5);
    r(lime, 4, -3, 1, 5);
  } else if (i === 1) {
    for (let j = -4; j <= 4; j += 2) r(slate, j, 1 - Math.abs(j) / 2, 2, 2);
    r(red, -2, -3, 5, 4);
    r("#ffda62", -1, -4, 2, 4 + Math.round(Math.sin(t / 150)));
    for (let j of [-4, 4]) r(oak, j, -6, 1, 7);
    r(ink, -4, -6, 9, 1);
  } else if (i === 2 || i === 12) {
    for (let j of [-4, 4]) r(oak, j, -7, 2, 10);
    r(ink, -5, -7, 11, 2);
    for (let j = -3; j <= 3; j += 2)
      r(
        i === 2 ? wood : j < 0 ? red : flag,
        j,
        -5,
        i === 2 ? 1 : 2,
        i === 2 ? 4 : 7,
      );
    if (i === 12) roof(blue, 11);
  } else if (i === 3) {
    r("#b19854", -5, -4, 11, 6);
    for (let j of [-5, 0, 5]) r(oak, j, -5, 1, 8);
    r(lime, -5, 0, 11, 1);
    r(lime, -3, -3, 4, 2);
    r(ink, 1, -3, 1, 2);
  } else if ([4, 7, 16].includes(i)) {
    wall(i === 4 ? wood : red);
    r(slate, -5, -7, 11, 2);
    r(ink, 1, -12, 3, 7);
    r("#fc9437", -2, -3, 3, 4);
    if (i === 16) {
      r(red, -4, -16, 3, 12);
      r(lime, -4, -13, 3, 2);
    }
    let z = (t / 400) % 6;
    r("#e9e4c0bb", 2 + z / 2, -13 - z, 2, 2);
  } else if (i === 5) {
    for (let j of [-3, 3]) r(ink, j, -4, 1, 7);
    r(oak, -5, -6, 11, 6);
    roof(wood, 11);
    r(lime, -4, -4, 9, 1);
  } else if (i === 9) {
    r(lime, -5, -4, 11, 7);
    r("#61b2b5", -4, -3, 9, 5);
    for (let j of [-4, 4]) r(lime, j, -7, 1, 6);
    r(slate, -5, -8, 11, 2);
  } else if (i === 10) {
    wall(lime);
    roof(red, 10);
    for (let j = 0; j < 8; j++) {
      let a = t / 1700 + (j * Math.PI) / 4;
      r(oak, 2 + Math.cos(a) * 4, -2 + Math.sin(a) * 4, 2, 2);
    }
    r(ink, 2, -2, 2, 2);
  } else if (i === 11) {
    r(slate, -5, 1, 11, 2);
    for (let j = -4; j <= 4; j += 2) r(lime, j, -6, 1, 7);
    roof(red, 11);
  } else if (i === 13) {
    r(ink, -3, -12, 7, 15);
    r(lime, -2, -12, 5, 15);
    roof(blue, 17);
    r(ink, -1, -9, 3, 3);
    r(wood, 0, -9, 1, 2);
  } else {
    wall(i === 8 ? lime : wood, i === 14 ? 9 : 6);
    roof(i === 6 ? flag : i === 15 ? slate : blue, i === 14 ? 14 : 11);
    if (i === 15) {
      r(ink, -6, 1, 13, 1);
      r(ink, -6, 3, 13, 1);
    } else if (i === 14) r(lime, -3, -7, 6, 2);
    else if (i === 6) r(flag, 3, -12, 3, 3);
    else r(red, -2, -6, 5, 2);
  }
}
