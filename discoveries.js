import { paths, effects } from "./technology.js";
import { eras } from "./generator.js";
import { cultures } from "./dynasty.js";
import { arms } from "./heraldry.js";
const icons = [
  "M12 22V3M12 17Q3 17 4 9Q12 10 12 17M12 12Q20 11 20 4Q12 5 12 12",
  "M4 21L16 7M10 4L14 2L22 10L19 14Z",
  "M4 20H20M6 17V10M12 17V10M18 17V10M3 7L12 2L21 7Z",
  "M2 19V9H22V19M3 17H6Q12 4 18 17H21M4 6V3M20 6V3",
];
export const dateText = (y) =>
  y === null
    ? "Belum ditemukan"
    : y === -2
      ? "Warisan pemisahan"
      : y < 0
        ? "Warisan save"
        : y === 0
          ? "Sejak awal"
          : "Tahun " + y;
export function graph(w, k, t, folk, btn, esc) {
  let offset = folk ? 0 : 2,
    group = w.ks
      .filter((x) => x.culture === k.culture)
      .map((x) => esc(x.name))
      .join(", ");
  let body =
    '<div class="switch">' +
    btn("institutions", "Kerajaan", folk ? "" : "on") +
    btn("traditions", "Bangsa / etnis", folk ? "on" : "") +
    '</div><div class="researchName">' +
    arms(k) +
    "<div><b>" +
    (folk ? cultures[k.culture] : esc(k.name)) +
    "</b> · " +
    t.dates.flat().filter((x) => x !== null).length +
    " / 12<br><small>" +
    (folk ? group : "Batas " + eras[w.cap]) +
    "</small></div></div>";
  body +=
    '<div class="ledger">Prioritas riset<div class="switch">' +
    [-1, 0, 1]
      .map((i) =>
        btn(
          "priority" + (i + 1),
          i < 0 ? "Otomatis" : paths[offset + i][0],
          t.focus === i ? "on" : "",
        ),
      )
      .join("") +
    "</div></div>";
  body += '<div class="rail"><div class="tracks">';
  for (let n = 0; n <= 6; n++) {
    body += '<div class="era"><small>' + eras[n] + "</small>";
    for (let i = 0; i < 2; i++) {
      let v = t.points[i],
        pct = Math.min(100, Math.max(0, Math.floor((v - n + 1) * 100))),
        active =
          n > 0 &&
          v < n &&
          n <= w.cap &&
          n <= Math.floor(Math.min(...t.points)) + 1;
      let state =
        n === 0
          ? "Fondasi"
          : v >= n
            ? dateText(t.dates[i][n - 1])
            : n > w.cap
              ? "Batas era"
              : active
                ? pct + "%"
                : "Terkunci";
      let icon =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
        icons[offset + i] +
        '"/></svg>';
      body += btn(
        "node" + i + n,
        icon +
          "<span>" +
          (!n
            ? ["Meramu", "Alat batu", "Dewan tetua", "Jalur kaki"][offset + i]
            : paths[offset + i][n]) +
          "<small>" +
          state +
          '</small></span><progress max="100" value="' +
          pct +
          '"></progress>',
        v >= n ? "learned" : active ? "on" : "locked",
      );
    }
    body += "</div>";
  }
  return (
    body +
    '</div></div><div id="explain">Geser mendatar dan pilih teknologi. Kedua simpul dalam satu era diperlukan untuk membuka era berikutnya.</div>' +
    btn("registry", "Daftar penemuan dunia", "gold") +
    btn("k" + k.id, "Kembali ke kerajaan")
  );
}
export function registry(w, esc, btn) {
  let entries = [];
  for (let j = 0; j < 4; j++)
    for (let n = 1; n <= 6; n++) {
      let list = (j < 2 ? w.peoples : w.ks.map((k) => k.stateTech))
        .map((t, i) => ({
          y: t.dates[j % 2][n - 1],
          name: j < 2 ? cultures[i] : esc(w.ks[i].name),
        }))
        .filter((e) => e.y !== null)
        .sort(
          (a, b) =>
            (a.y === -2 ? Infinity : a.y) - (b.y === -2 ? Infinity : b.y),
        );
      entries.push({ n, j, list });
    }
  entries.sort((a, b) => a.n - b.n);
  return (
    "<p><b>" +
    entries.filter((e) => e.list.length).length +
    " / 24</b> teknologi ditemukan atau diwarisi. Pilih nama untuk melihat seluruh pemilik dan tanggalnya.</p>" +
    entries
      .map(
        ({ n, j, list }) =>
          "<details><summary><b>" +
          paths[j][n] +
          "</b> · " +
          (list.length
            ? list[0].name + " · " + dateText(list[0].y)
            : "Belum ada") +
          "</summary><small>" +
          eras[n] +
          " · " +
          (j < 2 ? "Bangsa" : "Kerajaan") +
          " · " +
          effects[j] +
          "</small>" +
          list
            .map(
              (e) =>
                '<div class="row">' +
                e.name +
                "<b>" +
                dateText(e.y) +
                "</b></div>",
            )
            .join("") +
          "</details>",
      )
      .join("") +
    btn("realms", "Pilih kerajaan")
  );
}
