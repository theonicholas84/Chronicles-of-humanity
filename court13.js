import { arms } from "./heraldry.js";
import { talent, traits } from "./defense.js";
const art = [
  "...bbb.../.bbggbbb./.bggggbb./bbbggbbbb/bbbbbbggb/bggbbbggb/.gggbbbb./.bbgbbbb./...bbb...",
  "y...y...y/yy.yyy.yy/ryyyyyyyr/.yyyryyy./.ooooooo./.yyyyyyy./.........",
  "...yyy.../..yoooy../.yo...oy./.yo...oy./.yoooooy./.yyoooyy./..yo.oy../..yy.yy../...yyy...",
  "....y..w./...yyy.../.y.yyy.y./..yyyyy../yyyyyyyyy/..yyyyy../.y.yyy.y./...yyy.../.w..y....",
  "........./rrr...rrr/rwwrowwwr/rwwrowwwr/rwwrowwwr/rwwrowwwr/rwwrowwwr/rrrryrrrr/....o....",
  "...sss.../.s.sss.s./.sssssss./sss...sss/sss.y.sss/sss...sss/.sssssss./.s.sss.s./...sss...",
  "...ww..../..wbbw.../.wbbbbw../.wbbbbw../..wbbw.../...ww..../....ww.../.....ww../......ww.",
  "....g..../...ggg.../.ggggggg./..ggogg../....o..../.yyyoyyy./.wywowww./.wwwowww./.ooo.ooo.",
];
export const toolbar = () =>
  [
    ["world", "Dunia"],
    ["realms", "Kerajaan"],
    ["culture13", "Budaya"],
    ["gift", "Favor"],
    ["history", "Kronik"],
    ["settings", "Pengaturan"],
    ["layer", "Lapisan peta"],
    ["registry", "Teknologi"],
  ]
    .map(([a, n], i) => {
      const colors = {
        r: "#c44b47",
        b: "#63b4e4",
        g: "#83c675",
        o: "#a66c3b",
        y: "#ffd675",
        w: "#fff3cf",
        s: "#b6cfdb",
      };
      return (
        '<button data-a="' +
        a +
        '" aria-label="' +
        n +
        '" title="' +
        n +
        '"><svg viewBox="0 0 9 9" shape-rendering="crispEdges">' +
        art[i]
          .split("/")
          .map((s, y) =>
            [...s]
              .map((v, x) =>
                v === "."
                  ? ""
                  : '<rect x="' +
                    x +
                    '" y="' +
                    y +
                    '" width="1" height="1" fill="' +
                    colors[v] +
                    '"/>',
              )
              .join(""),
          )
          .join("") +
        "</svg><small>"+["Dunia","Negeri","Budaya","Berkah","Kronik","Opsi","Peta","Riset"][i]+"</small></button>"
      );
    })
    .filter((_,i)=>![2,3,5].includes(i)).join("");
export function badge(p) {
  const i = talent(p),
    fill = ["#ea845c", "#7bc0ee", "#f1be64", "#97d3a0", "#c4a0dd"][i];
  const mouth = [
    "M4 9V8H9V9",
    "M4 8H9",
    "M5 9H8V8",
    "M3 7V8H5V9H8V8H10V7",
    "M4 9H6V8H9",
  ][i];
  return (
    '<span class="badge13" title="' +
    traits[i] +
    '"><svg shape-rendering="crispEdges" viewBox="0 0 13 13" aria-label="' +
    traits[i] +
    '"><path fill="' +
    fill +
    '" d="M3 1H10V2H12V10H10V12H3V10H1V2H3Z"/><path stroke="#352832" fill="none" d="M4 4V6M9 4V6' +
    mouth +
    '"/><path fill="#ffedb0" d="M3 2H9V3H3Z"/></svg>' +
    traits[i] +
    "</span>"
  );
}
export function bindSheet(panel, compact) {
  panel.classList.toggle("mini13", compact);
  const handle = panel.querySelector(".grip13");
  let start;
  function change(small) {
    panel.classList.toggle("mini13", small);
    panel.scrollTop = 0;
    handle.setAttribute("aria-expanded", String(!small));
    handle.title = small ? "Tarik ke atas" : "Tarik ke bawah";
  }
  change(compact);
  handle.onpointerdown = (e) => {
    start = e.clientY;
    handle.setPointerCapture(e.pointerId);
  };
  handle.onpointerup = (e) => {
    let d = e.clientY - start;
    change(Math.abs(d) < 10 ? !panel.classList.contains("mini13") : d > 0);
  };
  handle.onclick = (e) => {
    if (e.detail === 0 && e.pointerType === undefined)
      change(!panel.classList.contains("mini13"));
  };
}
export function chronicle(w, id, esc, btn, show) {
  const entries = w.events.filter((e) => id < 0 || e[1] === id || e[3] === id);
  const cats = ["Semua", "Konflik", "Takhta", "Ilmu", "Negeri"];
  const category = (s) =>
    /perang|merebut|mundur|gencatan|menyerang|berdamai|benteng/i.test(s)
      ? 1
      : /takhta|wafat|memerintah|wangsa|menikah|pewaris|memimpin/i.test(s)
        ? 2
        : /menemukan|menerapkan|uji |era /i.test(s)
          ? 3
          : 4;
  show(
    id < 0 ? "Kronik dunia" : "Kronik · " + esc(w.ks[id].name),
    '<div id="journal13"><input type="search" placeholder="Cari peristiwa, nama, tahun…" aria-label="Cari kronik"><div class="tabs12">' +
      cats
        .map((v, i) => '<button data-cat="' + i + '">' + v + "</button>")
        .join("") +
      '</div><small></small><div id="entries"></div><button id="more13">Lebih lama</button></div>' +
      (id < 0 ? "" : btn("allnews", "Kronik dunia")),
  );
  const root = document.querySelector("#journal13"),
    input = root.querySelector("input"),
    list = root.querySelector("#entries"),
    more = root.querySelector("#more13");
  let cat = 0,
    limit = 30;
  function render() {
    const found = entries.filter(
      ([y, , s]) =>
        (!cat || category(s) === cat) &&
        (y + " " + s).toLowerCase().includes(input.value.toLowerCase().trim()),
    );
    root
      .querySelectorAll("[data-cat]")
      .forEach((b, i) => b.classList.toggle("gold", cat === i));
    root.querySelector("small").textContent =
      found.length + " catatan · tahun " + w.year;
    list.innerHTML =
      found
        .slice(0, limit)
        .map(
          ([y, i, s], n) =>
            (y !== found[n - 1]?.[0] ? "<h3>Tahun " + y + "</h3>" : "") +
            '<article class="cat' +
            category(s) +
            '">' +
            (w.ks[i]
              ? btn(
                  w.ks[i].end ? "archive" : "k" + i,
                  arms(w.ks[i]),
                  "seal13",
                  esc(w.ks[i].name),
                )
              : "") +
            "<small>" +
            cats[category(s)] +
            "</small><br>" +
            esc(s) +
            "</article>",
        )
        .join("") || "<p>Tidak ada catatan yang cocok.</p>";
    more.hidden = found.length <= limit;
  }
  more.onclick = () => {
    limit += 30;
    render();
  };
  input.oninput = () => {
    limit = 30;
    render();
  };
  root.querySelectorAll("[data-cat]").forEach(
    (b, i) =>
      (b.onclick = () => {
        cat = i;
        limit = 30;
        render();
      }),
  );
  render();
}
