import { worldTree } from "./world-tree.js";
import { graph, dateText } from "./discoveries.js";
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
    let { w, k, t } = current();
    show("Pohon teknologi", graph(w, k, t, folk, btn, esc), true);
    const rail = document.querySelector(".rail");
    rail.onwheel = (e) => {
      if (
        Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
        rail.scrollWidth > rail.clientWidth
      ) {
        let old = rail.scrollLeft;
        rail.scrollLeft += e.deltaY;
        if (old !== rail.scrollLeft) e.preventDefault();
      }
    };
    rail.scrollLeft = Math.max(0, Math.floor(Math.min(...t.points)) * 185 - 60);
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
        .filter((k) => !k.end)
        .map(
          (k) =>
            '<p><b style="color:' +
            k.color +
            '">' +
            esc(k.name) +
            "</b> · " +
            k.pop +
            " jiwa<br>" +
            eras[Math.floor(k.tech)] +
            " · " +
            esc(v.names.cultures[k.culture]) +
            " · " +
            k.cities.length +
            " permukiman · " +
            k.cities.filter((c) => c.road).length +
            " jalur</p>",
        )
        .join("");
    };
    slider.oninput();
  }
  function book() {
    let w = world();
    show(
      "Ensiklopedia",
      btn("archive", "Negara terdahulu") +
        btn("market", "Pasar dunia") +
        "<h3>Kerajaan & kota</h3>" +
        w.ks
          .filter((k) => !k.end)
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
        [w.names.cultures, w.names.faiths]
          .map((names, j) =>
            names
              .slice(0, w.ks.length)
              .map((name, i) => {
                let members = w.ks.filter(
                  (k) => !k.end && (j ? k.faith : k.culture) === i,
                );
                return (
                  "<details><summary>" +
                  esc(name) +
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
        w.names.houses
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
                  esc(h) +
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
    if (a === "registry" || a === "tree") {
      worldTree(world(), esc, show, store, index());
    } else if (a === "tree" || a === "institutions" || a === "traditions") {
      folk = a === "traditions";
      tree();
    } else if (/^priority[012]$/.test(a)) {
      current().t.focus = Number(a.at(-1)) - 1;
      tree();
      store();
    } else if (/^node[01][0-6]$/.test(a)) {
      let i = Number(a[4]),
        n = Number(a[5]),
        j = (folk ? 0 : 2) + i;
      let el = document.querySelector("#explain");
      if (n === 0) {
        el.textContent =
          "Pengetahuan dasar Zaman Batu. Semua negeri memilikinya sejak awal.";
        return true;
      }
      el.textContent =
        dateText(current().t.dates[i][n - 1]) +
        " · " +
        paths[j][n] +
        " · " +
        effects[j] +
        " per tingkat. " +
        (n === 1
          ? "Dasar Zaman Batu."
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
