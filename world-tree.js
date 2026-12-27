import { preview } from "./urban.js";
import { sites } from "./village.js";
import { forts, unlocked } from "./defense.js";
import { paths } from "./technology.js";
import { steps, benefits, when } from "./inventions.js";
import { eras } from "./generator.js";
import { icons, dateText } from "./discoveries.js";
import {extend} from './panels18.js'
export function worldTree(w, esc, show, store, initial, applied=false) {
  show("Teknologi dunia", '<div id="codex"></div>', true);
  const root = document.querySelector("#codex");
  root.parentNode.classList.add("full8");
  let realm = w.ks[initial]?.end ? -1 : initial,
    chosen = Math.min(5, Math.floor(w.ks[realm]?.tech ?? 0)) * 3;
  const nodes = Array.from({ length: 72 }, (_, id) => {
    let j = Math.floor(id / 18),
      x = id % 18,
      n = Math.floor(x / 3),
      m = x % 3;
    let label = m === 2 ? paths[j][n + 1] : steps[j][2 * n + m];
    let items = (j < 2 ? w.peoples : w.ks.map((k) => k.stateTech))
      .map((t, i) => ({
        name: j < 2 ? w.names.cultures[i] : w.ks[i].name,
        y: when(t, j % 2, n, m),
        i,
      }))
      .filter((a) => a.y !== null)
      .sort((a, b) => (a.y < 0 ? Infinity : a.y) - (b.y < 0 ? Infinity : b.y));
    return {
      id,
      j,
      x,
      n,
      m,
      label,
      items,
      req: [
        ...(!x ? [] : m ? [id - 1] : [id - 1, id - 1 + (j % 2 ? -18 : 18)]),
        ...(j >= 2 && m === 2 ? [n * 3 + 2, 18 + n * 3 + 2] : []),
      ],
    };
  });
  const find = (s) => root.querySelector(s);
  root.innerHTML =
    '<div class="bar8"><select aria-label="Sudut pandang"><option value="-1">Seluruh dunia</option>' +
    w.ks
      .filter((k) => !k.end)
      .map((k) => '<option value="' + k.id + '">' + esc(k.name) + "</option>")
      .join("") +
    '</select><input type="search" aria-label="Cari teknologi" placeholder="Cari teknologi…" list="inventions"><datalist id="inventions">' +
    nodes.map((o) => '<option value="' + o.label + '">').join("") +
    '</datalist><b></b></div><div class="scope10"></div><div class="jump8">' +
    eras
      .slice(1)
      .map((e, n) => '<button data-era="' + n + '">' + e + "</button>")
      .join("") +
    '</div><div class="view8"><div class="scroll8"><div class="board8"></div></div><div class="info8"></div></div>';
  const rail = find(".scroll8"),
    board = find(".board8"),
    picker = find("select");
  picker.value = realm;
  let k, t, known;
  function render() {
    k = w.ks[realm];
    t = (j) => (!k ? null : j < 2 ? w.peoples[k.culture] : k.stateTech);
    known = (o) =>
      !!(k
        ? o.items.some((a) => a.i === (o.j < 2 ? k.culture : k.id))
        : o.items.length);
    find(".bar8 b").textContent = nodes.filter(known).length + " / 72 dikuasai";
    find(".scope10").innerHTML = [0, 2]
      .map(
        (j) =>
          '<button data-go="' +
          (nodes
            .filter((o) => Math.floor(o.j / 2) === j / 2 && !known(o))
            .sort((a, b) => a.x - b.x)[0]?.id ?? j * 18) +
          '">' +
          (j === 0 ? "Etnis" : "Kerajaan") +
          (k
            ? " · " + esc(j === 0 ? w.names.cultures[k.culture] : k.name)
            : "") +
          " · " +
          nodes.filter((o) => Math.floor(o.j / 2) === j / 2 && known(o))
            .length +
          "/36</button>",
      )
      .join("");
    const stage = nodes[chosen].n;
    board.style.width = "612px";
    root.querySelectorAll("[data-era]").forEach((el, n) => {
      const count = nodes.filter((o) => o.n === n && known(o)).length;
      el.textContent = eras[n + 1] + " · " + count + "/12";
      el.classList.toggle("current13", stage === n);
    });
    let html = eras
      .slice(1)
      .map(
        (e, n) =>
          '<strong style="left:' +
          (stage === n ? 0 : -5000) +
          'px">' +
          e +
          (n >= w.cap ? " · Batas era" : "") +
          "</strong>",
      )
      .join("");
    let links = "";
    for (let o of nodes) {
      if (o.n !== stage) continue;
      let { j, n, m, id, x, label } = o,
        X = (x % 3) * 204 + 16,
        Y = 56 + j * 110,
        done = known(o),
        open = !done && n < w.cap && o.req.every((r) => known(nodes[r]));
      let v = t(j),
        pct = v
          ? Math.max(
              0,
              Math.min(
                100,
                Math.floor(
                  ((v.points[j % 2] - n - m * 0.3) / (m === 2 ? 0.4 : 0.3)) *
                    100,
                ),
              ),
            )
          : 0;
      let status = done
        ? k
          ? "Dikuasai"
          : o.items.length + (j < 2 ? " bangsa" : " negara")
        : n >= w.cap
          ? "Batas era"
          : !k
            ? "Belum ditemukan"
            : !open
              ? "Terkunci"
              : v.retry > w.year
                ? "Jeda · " + v.retry
                : pct
                  ? pct + "%"
                  : "Tersedia";
      html +=
        '<button data-tech="' +
        id +
        '" class="' +
        (done ? "done8" : open && k ? "open8" : "") +
        '" style="left:' +
        X +
        "px;top:" +
        Y +
        'px"><svg viewBox="0 0 24 24"><path d="' +
        symbols[j][m] +
        '"/></svg><span>' +
        label +
        "<small>" +
        status +
        '</small></span><i style="width:' +
        (done ? 100 : pct) +
        '%"></i></button>';
      for (let r of o.req) {
        if (nodes[r].n !== n || nodes[r].j !== j) continue;
        let y = 56 + nodes[r].j * 110 + 38;
        links +=
          '<path stroke="' +
          (known(nodes[r]) ? "#deb678" : "#52676d") +
          '" d="M' +
          (X - 32) +
          " " +
          y +
          " H" +
          (X - 20) +
          " L" +
          (X - 12) +
          " " +
          (Y + 38) +
          " H" +
          X +
          '"/>';
      }
    }
    board.innerHTML =
      '<svg width="612" height="498" style="position:absolute;inset:0" fill="none" stroke-width="2">' +
      links +
      "</svg>" +
      html;
    select(chosen, false);
  }
  function select(id, jump = true) {
    if (nodes[id].n !== nodes[chosen].n) {
      chosen = id;
      rail.scrollLeft = 0;
      rail.scrollTop = 0;
      render();
      select(id, true);
      return;
    }
    chosen = id;
    const o = nodes[id],
      { j, n, m, items } = o,
      v = t(j),
      first = items.find((a) => a.y >= 0);
    find(".scope10")
      .querySelectorAll("button")
      .forEach((b, i) =>
        b.classList.toggle("active10", i === Math.floor(j / 2)),
      );
    find(".pick8")?.classList.remove("pick8");
    let el = find('[data-tech="' + id + '"]');
    el.classList.add("pick8");
    if (jump) {
      rail.scrollLeft = el.offsetLeft - 24;
      rail.scrollTop = el.offsetTop - 55;
    }
    const related = (a) =>
      a
        .map(
          (i) => '<button data-go="' + i + '">' + nodes[i].label + "</button>",
        )
        .join("");
    let info = find(".info8");
    info.innerHTML =
      "<small>" +
      eras[n + 1] +
      " · " +
      (j < 2 ? "Bangsa" : "Kerajaan") +
      " / " +
      paths[j][0] +
      "</small><h3>" +
      o.label +
      "</h3><b>" +
      benefits[j][m] +
      ({
        3: " · Peternakan aktif",
        57: " · Kuil berkolom",
        39: " · Patung kota",
        59: " · Tembok kota",
        44: " · Gereja",
      }[id] ?? "") +
      "</b>" +
      preview(id) +
      ({37:"<p>Kapasitas provinsi: 2</p>",40:"<p>Mata uang: harga pasar mengikuti kelangkaan</p>",
        41:"<p>Kapasitas provinsi: 3</p>",44:"<p>Kapasitas provinsi: 4</p>",
        47:"<p>Kapasitas provinsi: 6</p>",50:"<p>Kapasitas provinsi: 8</p>",53:"<p>Kapasitas provinsi: 12</p>",
        54:"<p>Perdagangan luar negeri terbuka jika kedua kerajaan memiliki Jejak kafilah.</p>",
        65:"<p>Jalan batu meningkatkan kapasitas angkut dalam negeri.</p>"}[id] ?? "") +
      ({
        37: "Konfederasi suku",
        41: "Monarki",
        42: "Dewan provinsi",
        59: "Republik dagang · juga perlu Arsip wilayah",
      }[id] ?? "") +
      "<p>Untuk naik era, tuntaskan kedua jalur etnis dan kedua jalur kerajaan.</p>" +
      ([19, 56].includes(id)
        ? "<p>Jalan antarprovinsi</p>Cor perunggu + Jalan tanah" +
          (k
            ? '<button data-a="network' + k.id + '">Jaringan jalan</button>'
            : "")
        : "") +
      (j >= 1 && m === 2
        ? "<p>Teknologi pertahanan</p>" +
          forts[n + 1] +
          " · membutuhkan " +
          paths[2][n + 1] +
          " dan " +
          paths[3][n + 1] +
          " dan " +
          paths[1][n + 1] +
          (k
            ? unlocked(k, w) > n
              ? " · Siap dibangun"
              : " · Belum lengkap"
            : "") +
          " · +" +
          18 * (n + 1) +
          "% pertahanan setelah dibangun" +
          (k
            ? '<button data-a="defense' + k.id + '">Perang & benteng</button>'
            : "")
        : "") +
      sites
        .filter((a) =>
          j < 2
            ? a[1] === j && a[2] === n + [0.3, 0.6, 1][m]
            : a[3] + 2 === j && a[4] === n + [0.3, 0.6, 1][m],
        )
        .map((a) => {
          const deps = nodes.filter(
            (x) =>
              x.j === (j < 2 ? a[3] + 2 : a[1]) &&
              x.n + [0.3, 0.6, 1][x.m] === (j < 2 ? a[4] : a[2]),
          );
          return (
            "<div>" +
            a[0] +
            (deps.length
              ? " · juga perlu " + related(deps.map((x) => x.id))
              : "") +
            "</div>"
          );
        })
        .join("") +
      "<p>Prasyarat</p>" +
      (related(o.req) || "Fondasi Zaman Batu") +
      (v
        ? "<p>Uji gagal pada pohon ini · " +
          v.failures +
          (v.retry > w.year ? " · Lanjut tahun " + v.retry : "") +
          '</p><button id="focus8">' +
          (v.focus === j % 2
            ? "Kembali ke otomatis"
            : "Prioritaskan " + paths[j][0]) +
          "</button>"
        : "<p>Pilih negeri untuk melihat progres dan mengatur prioritas.</p>") +
      "<p>Catatan pertama</p>" +
      (first
        ? esc(first.name) + " · " + dateText(first.y)
        : "Belum ada tanggal") +
      "<p>Riwayat penguasaan (" +
      items.length +
      ")</p>" +
      items
        .map((a) => "<div>" + esc(a.name) + " · " + dateText(a.y) + "</div>")
        .join("") +
      "<p>Membuka</p>" +
      (related(nodes.filter((d) => d.req.includes(id)).map((d) => d.id)) ||
        "Akhir cabang");
    info.scrollTop = 0;
    if (v)
      find("#focus8").onclick = () => {
        v.focus = v.focus === j % 2 ? -1 : j % 2;
        store();
        select(id, false);
      };
  }
  root.onclick = (e) => {
    let b = e.target.closest("button");
    if (!b) return;
    let { tech, era, go } = b.dataset;
    if (tech !== undefined) select(+tech, false);
    if (go !== undefined) select(+go);
    if (era !== undefined) select(+era * 3 + Math.floor(chosen / 18) * 18);
  };
  picker.onchange = () => {
    realm = +picker.value;
    chosen = Math.min(5, Math.floor(w.ks[realm]?.tech ?? 0)) * 3;
    rail.scrollLeft = rail.scrollTop = 0;
    render();
  };
  find("input").oninput = (e) => {
    let q = e.target.value.trim().toLowerCase(),
      o = nodes.find((o) => o.label.toLowerCase().includes(q));
    if (q && o) select(o.id);
    e.target.setCustomValidity(o ? "" : "Tidak ditemukan");
    if (!o) e.target.reportValidity();
  };
  rail.onwheel = (e) => {
    if (!e.deltaX && rail.scrollHeight <= rail.clientHeight) {
      rail.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };
  render();
  extend(root,w,picker,nodes,esc,store,applied);
}
const symbols = [
  [
    "M3 18L10 6H21L14 18Z M7 18L14 6 M11 18L18 6 M6 12H17",
    "M12 2Q16 9 18 13A6 6 0 1 1 6 13Q7 10 12 2Z M9 14Q9 17 12 17",
    icons[0],
  ],
  [
    "M5 21V10L9 4H15L19 10V21Z M9 21V14Q12 10 15 14V21 M7 9H17",
    "M4 9L9 4H19L21 13L16 18H3Z M4 9H15L19 4 M15 9L16 18",
    icons[1],
  ],
  [
    "M5 4H19V20H5Z M8 8H16 M8 12H16 M8 16H12",
    "M4 20L8 13L18 3L21 6L11 16Z M8 13L11 16 M12 20H21",
    icons[2],
  ],
  [
    "M4 3H20V21H4Z M4 15L9 7L15 16L20 8 M9 7V3 M15 16V21",
    "M3 18H21L17 21H7Z M11 18V3L19 14H11 M8 8L4 14H8Z",
    icons[3],
  ],
];
