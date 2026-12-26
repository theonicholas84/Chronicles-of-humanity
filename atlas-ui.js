import { historical, eligible, paths, effects } from "./technology.js";
import { eras, colors } from "./generator.js";
import { cultures, faiths, houses } from "./dynasty.js";
import { atlas, draw } from "./renderer.js";
import { total } from "./history.js";
export function atlasUI({ world, index, show, btn, esc, store }) {
  let folk = false;
  const current = () => {
    let w = world(),
      k = w.ks[index()];
    return { w, k, t: folk ? w.peoples[k.culture] : k.stateTech };
  };
  function tree() {
    let { w, k, t } = current(),
      offset = folk ? 0 : 2;
    const group = w.ks
      .filter((x) => x.culture === k.culture)
      .map((x) => esc(x.name))
      .join(", ");
    let body =
      '<div class="switch">' +
      btn("institutions", "Kerajaan", folk ? "" : "on") +
      btn("traditions", "Bangsa / etnis", folk ? "on" : "") +
      "</div>";
    body +=
      "<p><b>" +
      (folk ? cultures[k.culture] : esc(k.name)) +
      "</b> · Batas " +
      eras[w.cap] +
      "<br>" +
      (folk
        ? "Pengetahuan bersama · " + group
        : "Kebijakan dan prasarana tetap dimiliki meski wangsa atau budaya berubah.") +
      "</p>";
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
    body +=
      '<p id="explain">Pilih simpul untuk melihat dampaknya. Kedua cabang harus selesai untuk membuka era berikutnya.</p><div class="branches">';
    for (let n = 1; n <= 6; n++) {
      body += "<small>" + eras[n] + "</small>";
      for (let i = 0; i < 2; i++) {
        let value = t.points[i],
          pct = Math.max(0, Math.min(100, Math.floor((value - n + 1) * 100)));
        let state =
          value >= n
            ? "Dikuasai"
            : n > w.cap
              ? "Batas era"
              : n > Math.floor(Math.min(...t.points)) + 1
                ? "Terkunci"
                : pct + "%";
        body += btn(
          "node" + i + n,
          paths[offset + i][n] +
            "<br><small>" +
            state +
            '</small><progress max="100" value="' +
            pct +
            '"></progress>',
          value >= n
            ? "learned"
            : eligible(t, i, w.cap) && n === Math.floor(value) + 1
              ? "on"
              : "",
        );
      }
    }
    show(
      "Pohon teknologi",
      body + "</div>" + btn("k" + k.id, "Kembali ke kerajaan"),
      true,
    );
  }
  function replay() {
    let w = world(),
      frames = w.frames,
      latest =
        frames.at(-1).year !== w.year ? frames.length : frames.length - 1;
    show(
      "Atlas waktu",
      '<div class="timeline"><canvas width="960" height="960"></canvas><div><h3 id="stamp"></h3><input aria-label="Tahun rekaman" type="range" min="0" max="' +
        latest +
        '" value="' +
        latest +
        '"><div id="record"></div><small>Rekaman tiap 10 tahun. Geser untuk melihat peta lama. Dunia aktif tetap dijeda.</small></div></div>',
      true,
    );
    let box = document.querySelector(".timeline"),
      slider = box.querySelector("input"),
      ctx = box.querySelector("canvas").getContext("2d");
    slider.oninput = () => {
      let f = frames[Number(slider.value)],
        v = f ? historical(w, f) : w;
      draw(ctx, v, atlas(v, true, 0, w), { s: 10, x: 0, y: 0 }, 0, true);
      box.querySelector("h3").textContent =
        "Tahun " + v.year + " · " + total(v) + " jiwa";
      box.querySelector("#record").innerHTML = v.ks
        .map(
          (k) =>
            '<p><b style="color:' +
            colors[k.id] +
            '">' +
            esc(k.name) +
            "</b> · " +
            k.pop +
            " jiwa<br>" +
            eras[Math.floor(k.tech)] +
            " · " +
            cultures[k.culture] +
            " · " +
            k.cities.length +
            " permukiman</p>",
        )
        .join("");
    };
    slider.oninput();
  }
  function book() {
    let w = world();
    show(
      "Ensiklopedia",
      "<h3>Kerajaan & kota</h3>" +
        w.ks
          .map((k) =>
            btn(
              "k" + k.id,
              esc(k.name) +
                " · " +
                k.pop +
                " jiwa<br><small>" +
                k.cities.map((c) => esc(c.name)).join(" · ") +
                "</small>",
            ),
          )
          .join("") +
        "<h3>Budaya & kepercayaan</h3>" +
        [cultures, faiths]
          .map((names, j) =>
            names
              .slice(0, w.ks.length)
              .map((name, i) => {
                let members = w.ks.filter(
                  (k) => (j ? k.faith : k.culture) === i,
                );
                return (
                  "<details><summary>" +
                  name +
                  " · " +
                  members.reduce((n, k) => n + k.pop, 0) +
                  " jiwa</summary>" +
                  (j
                    ? "Kepercayaan dominan"
                    : "Budidaya " +
                      Math.floor(w.peoples[i].points[0]) +
                      " · Kerajinan " +
                      Math.floor(w.peoples[i].points[1])) +
                  (members.length
                    ? members.map((k) => btn("k" + k.id, esc(k.name))).join("")
                    : " · Tidak dominan di negeri mana pun") +
                  "</details>"
                );
              })
              .join(""),
          )
          .join("") +
        "<h3>Wangsa & tokoh</h3>" +
        houses
          .map((h, id) => {
            let rulers = w.ks
              .flatMap((k) =>
                k.line.map((p, i) =>
                  p.house === id
                    ? btn(
                        "person" + k.id + "_" + i,
                        esc(p.name) + " · " + esc(k.name) + " · " + p.start,
                      )
                    : "",
                ),
              )
              .filter(Boolean);
            return rulers.length
              ? "<details><summary>" +
                  h +
                  " · " +
                  rulers.length +
                  " penguasa</summary>" +
                  rulers.join("") +
                  "</details>"
              : "";
          })
          .join(""),
      true,
    );
  }
  function handle(a) {
    if (a === "tree" || a === "institutions" || a === "traditions") {
      folk = a === "traditions";
      tree();
    } else if (/^priority[012]$/.test(a)) {
      current().t.focus = Number(a.at(-1)) - 1;
      tree();
      store();
    } else if (/^node[01][1-6]$/.test(a)) {
      let i = Number(a[4]),
        n = Number(a[5]),
        j = (folk ? 0 : 2) + i;
      let el = document.querySelector("#explain");
      el.textContent =
        paths[j][n] +
        " · " +
        effects[j] +
        " per tingkat. " +
        (n === 1
          ? "Dasar Prasejarah."
          : "Prasyarat " +
            paths[folk ? 0 : 2][n - 1] +
            " dan " +
            paths[folk ? 1 : 3][n - 1] +
            ".");
      el.scrollIntoView({ block: "nearest" });
    } else if (a === "replay") replay();
    else if (a === "book") book();
    else return false;
    return true;
  }
  return handle;
}
