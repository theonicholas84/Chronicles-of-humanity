import "./guild.css";
import { help, tip, statePanel, ledger } from "./guides.js";
import { linked } from "./roads.js";
import "./trails.css";
import { portrait, panorama } from "./pixel.js";
import { talent, forts, unlocked, causes, claim, declare } from "./defense.js";
import { paths } from "./technology.js";
import { sync, active, governments, goods } from "./economy.js";
import { studio } from "./studio.js";
import "./studio.css";
import { moon } from "./moon.js";
import { icon } from "./ornament.js";
import "./style.css";
import "./edition.css";
import { record } from "./technology.js";
import { controls } from "./play.js";
import { arms } from "./heraldry.js";
import { establish, startEra, provinceIndex } from "./realms.js";
import { atlasUI } from "./atlas-ui.js";
import { edit } from "./editor.js";
import { crown, houses, cultures, faiths, minds } from "./dynasty.js";
import { layers } from "./routes.js";
import { status, cityPop, rank } from "./kingdoms.js";

import { generate, eras, maps, colors } from "./generator.js";
import { step, favor } from "./simulation.js";
import { total, log } from "./history.js";
import { traits, survey } from "./ai.js";
import { atlas, draw } from "./renderer.js";
import "./atlas8.css";
import { erase, save, library, decode } from "./save.js";
const $ = (s) => document.querySelector(s),
  ui = $("main"),
  panel = $("aside"),
  canvas = $("#map"),
  c = canvas.getContext("2d"),
  out = $("output");
let w,
  key,
  tile,
  cam,
  speed = 1,
  layer = 0,
  labels = true,
  timer,
  last = 0,
  acc = 0,
  paint = 0,
  selected = -1,
  quiet = false;
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const btn = (id, s, cl = "", tip = "") =>
  '<button data-a="' +
  id +
  '" class="' +
  cl +
  '" title="' +
  tip +
  '">' +
  s +
  "</button>";
const options = (id, list, n) =>
  '<select id="' +
  id +
  '">' +
  list
    .map(
      (s, i) =>
        '<option value="' +
        i +
        '" ' +
        (i === n ? "selected" : "") +
        ">" +
        s +
        "</option>",
    )
    .join("") +
  "</select>";
const rules = (o) =>
  [
    ["succession", "Perebutan takhta"],
    ["trade", "Perdagangan komoditas"],
    ["war", "Konflik perbatasan"],
    ["plague", "Wabah"],
    ["famine", "Gagal panen"],
  ]
    .map(
      ([id, s]) =>
        "<label>" +
        s +
        '<input type="checkbox" id="' +
        id +
        '" ' +
        (o[id] ? "checked" : "") +
        "></label>",
    )
    .join("");
function notice(s) {
  out.textContent = s;
  out.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (out.hidden = true), 2900);
}
function show(title, body, wide = !w) {
  out.hidden = true;
  panel.hidden = false;
  panel.className = wide ? "wide" : "";
  panel.innerHTML =
    "<h2>" + btn("close", "×", "", "Tutup") + title + "</h2>" + body;
  panel.scrollTop = 0;
}
function close() {
  panel.hidden = true;
  selected = -1;
}
function fit() {
  let s = Math.min(innerWidth, innerHeight - 140) / 88;
  cam = { s, x: (innerWidth - 96 * s) / 2, y: (innerHeight - 96 * s) / 2 };
}
function resize() {
  canvas.width = w ? innerWidth : Math.round((300 * innerWidth) / innerHeight);
  canvas.height = w ? innerHeight : 300;
  fit();
}
onresize = resize;
function menu() {
  w = null;
  close();
  resize();
  ui.innerHTML =
    '<section class="citadel"><div class="folio"><small>✦　GUILDS & GOVERNANCE　 /　 V0.11</small><h1>Chronicles<span>of Humanity</span></h1><div class="rule">◆</div>' +
    [
      ["create", "Ciptakan dunia"],
      ["load", "Lanjutkan dunia"],
      ["library", "Koleksi dunia"],
      ["settings", "Pengaturan"],
    ]
      .map(([id, name]) =>
        btn(id, icon(id) + name, id === "create" ? "gold" : ""),
      )
      .join("") +
    "</div></section>";
}
let preview;
function create() {
  show(
    "Dunia baru",
    '<article><div id="preview"></div><div><label>Skenario<select id="scenario"><option value="">Kustom</option><option value="1">Pulau damai</option><option value="2">Zaman beku</option><option value="3">Dua benua klasik</option></select></label><label>Nama<input id="name" maxlength="36" value="Aruna"></label><label>Seed<input id="seed" maxlength="36" value="' +
      Math.floor(Math.random() * 999999) +
      '"></label><label>Peta' +
      options("type", maps, 0) +
      "</label><label>Kerajaan" +
      options("count", [4, 5, 6, 7, 8], 1) +
      "</label><label>Era awal" +
      options("begin", eras, 0) +
      "</label><label>Batas era" +
      options("cap", eras, 4) +
      "</label>" +
      rules({
        succession: true,
        trade: true,
        war: true,
        plague: true,
        famine: true,
      }) +
      btn("start", "Mulai sejarah", "gold") +
      btn("customize", "Mulai & edit tahun 0") +
      "</div></article>",
  );
  function refresh() {
    preview = generate(
      $("#seed").value,
      +$("#type").value,
      Math.min(6, 4 + Number($("#count").value)),
    );
    for (let j = 6; j < 4 + Number($("#count").value); j++) {
      let best = -1,
        score = -1;
      preview.land.forEach((v, i) => {
        if (v !== 3 || preview.owner[i] >= 0) return;
        let d = Math.min(
          ...preview.ks.map((k) =>
            Math.hypot(
              (k.pos % 96) - (i % 96),
              Math.floor(k.pos / 96) - Math.floor(i / 96),
            ),
          ),
        );
        if (
          d > score &&
          [1, -1, 96, -96].every(
            (t) => preview.land[i + t] > 1 && preview.owner[i + t] < 0,
          )
        ) {
          score = d;
          best = i;
        }
      });
      if (!establish(preview, best)) break;
    }
    let a = atlas(preview);
    draw(a.getContext("2d"), preview, a, { s: 10, x: 0, y: 0 }, 0, false);
    $("#preview").replaceChildren(
      a,
      document.createTextNode(
        "96 × 96 · " + preview.ks.map((k) => k.name).join(" · "),
      ),
    );
    let world = preview;
    edit(a, world, () => {
      let view = atlas({ ...world });
      draw(a.getContext("2d"), world, view, { s: 10, x: 0, y: 0 }, 0, false);
    });
  }
  $("#scenario").onchange = (e) => {
    let i = Number(e.target.value);
    if (!i) return;
    let [type, count, begin, cap, war, trade] = [
      null,
      [1, 1, 0, 6, false, true],
      [0, 0, 0, 0, true, false],
      [2, 2, 3, 6, true, true],
    ][i];
    for (let [id, v] of Object.entries({ type, count, begin, cap }))
      $("#" + id).value = v;
    $("#war").checked = war;
    $("#trade").checked = trade;
    refresh();
  };
  panel.onchange = (e) => {
    if (e.target.id !== "scenario" && $("#scenario")) $("#scenario").value = "";
  };
  for (let id of ["seed", "type", "count"]) $("#" + id).oninput = refresh;
  $("#begin").onchange = () => {
    $("#cap").value = Math.max(+$("#cap").value, +$("#begin").value);
  };
  $("#cap").onchange = () => {
    $("#begin").value = Math.min(+$("#cap").value, +$("#begin").value);
  };
  refresh();
}
function configure(o) {
  o.cap = +$("#cap").value;
  for (let id of ["succession", "trade", "war", "famine", "plague"])
    o[id] = $("#" + id).checked;
}
function store() {
  try {
    save(w, key);
    return true;
  } catch {
    notice("Gagal menyimpan. Ekspor JSON dari menu Dunia.");
    return false;
  }
}
function play(o, id = "coh-" + Date.now()) {
  w = o;
  control.reset();
  layer = 0;
  key = id;
  speed = 1;
  acc = 0;
  close();
  resize();
  tile = atlas(w, layer !== 1, layer);
  ui.innerHTML =
    "<header><div></div>" +
    [0, 1, 5, 20]
      .map((n) =>
        btn("s" + n, n ? n + "×" : "II", "", n ? "Tahun per detik" : "Jeda"),
      )
      .join("") +
    '</header><div class="zoom">' +
    btn("plus", "+") +
    btn("minus", "−") +
    btn("rewrite", icon("rewrite"), "", "Editor dunia") +
    btn("fit", icon("fit"), "", "Pusatkan peta") +
    '</div><div class="banners"></div><nav>' +
    [
      ["layer", "Peta"],
      ["world", "Dunia"],
      ["realms", "Kerajaan"],
      ["registry", "Teknologi"],
      ["history", "Kronik"],
    ]
      .map(([a, label]) => btn(a, icon(a) + label))
      .join("") +
    "</nav>";
  hud();
  store();
}
function hud() {
  $("header div").innerHTML =
    "<b>" +
    esc(w.name.slice(0, 16)) +
    " · Tahun " +
    w.year +
    "</b><span>" +
    total(w).toLocaleString("id") +
    " jiwa · " +
    active(w).length +
    " negeri · " +
    (w.mode === "ruler"
      ? "Penguasa"
      : w.mode === "creator"
        ? "Pencipta"
        : "Pengamat") +
    "</span>";
  let flags = $(".banners");
  if (flags.childElementCount !== w.ks.length)
    flags.innerHTML = w.ks
      .map((k) =>
        btn(
          "k" + k.id,
          arms(k) + "<span>" + esc(k.name) + "<small></small></span>",
          "",
          esc(k.name),
        ),
      )
      .join("");
  w.ks.forEach((k, i) => {
    let el = flags.children[i];
    el.style.display = k.end ? "none" : "";
    if (el.dataset.sign !== String(k.sign)) {
      el.querySelector("img").outerHTML = arms(k);
      el.dataset.sign = k.sign;
    }
    el.querySelector("small").textContent =
      k.pop + " · " + eras[Math.floor(k.tech)];
    el.classList.toggle("fav", w.favor === i);
  });
  document
    .querySelectorAll("header button")
    .forEach((b) => b.classList.toggle("on", b.dataset.a === "s" + speed));
}
function detail(i) {
  if (w.ks[i].end) return actions.archive();
  selected = i;
  const k = w.ks[i],
    folk = w.peoples[k.culture],
    pop = k.pop.toLocaleString("id"),
    lines = k.cities.filter((c) => linked(w, c)).length;
  const data = (name, value) =>
    tip(
      { Penduduk: "pop", Kas: "cash", Pangan: "food", Stabilitas: "stability" }[
        name
      ],
      "<small>" + name + "</small><b>" + value + "</b>",
    );
  const meter = (name, t) =>
    '<div class="study10">' +
    name +
    "<b>" +
    Math.floor(((t.points[0] + t.points[1]) / 12) * 100) +
    '%</b><progress max="12" value="' +
    (t.points[0] + t.points[1]) +
    '"></progress></div>';
  show(
    arms(k) + esc(k.name),
    '<div class="hero10">' +
      panorama(w, k, k.cities[0]) +
      "<strong>" +
      governments[k.government] +
      " · " +
      eras[Math.floor(k.tech)] +
      "</strong></div>" +
      '<div class="fig10">' +
      data("Penduduk", pop) +
      data("Kas", k.cash) +
      data("Pangan", k.food) +
      data("Stabilitas", k.stability + "%") +
      "</div>" +
      '<div class="grid10">' +
      btn("district" + i + "_0", "Provinsi · " + k.cities.length, "gold") +
      btn("network" + i, "Jalan · " + lines) +
      btn("defense" + i, "Perang & benteng") +
      btn("supply" + i, "Rantai pasok") +
      btn("economy", "Kota & ekonomi") +
      btn("state" + i, "Pemerintahan") +
      btn("tree", "Teknologi") +
      btn("relations", "Diplomasi") +
      "</div>" +
      (w.ruler === i ? btn("decree", "Kebijakan penguasa", "gold") : "") +
      '<details class="fold11"><summary>Penguasa · ' +
      esc(k.king) +
      "</summary>" +
      portrait(k, crown(k), k.age, esc) +
      '<div class="brief10">' +
      (k.regent >= 0 ? "Vasal " + esc(w.ks[k.regent].name) + " · " : "") +
      traits[k.trait] +
      " · " +
      esc(k.plan) +
      " · Sejak " +
      k.since +
      "<br>" +
      esc(w.names.faiths[k.faith]) +
      " · Ibu kota " +
      esc(k.cities[0].name) +
      " · " +
      survey(w, k).area +
      " petak</div>" +
      (k.government >= 3
        ? "<details><summary>Perkembangan pemerintahan</summary><p>" +
          (k.government === 3
            ? "Konfederasi suku memerlukan dua kota atau 300 warga, serta stabilitas minimal 45."
            : "Pemerintahan terpusat memerlukan 400 warga, stabilitas 55, Arsip wilayah dan Seleksi benih.") +
          "</p></details>"
        : "") +
      "</details>" +
      meter("Negeri · " + esc(k.name), k.stateTech) +
      meter("Etnis · " + esc(w.names.cultures[k.culture]), folk) +
      '<details class="fold11"><summary>Wangsa, editor & berkah</summary>' +
      btn(
        "royal",
        "Wangsa " + esc(w.names.houses[crown(k).house]) + " · Silsilah",
      ) +
      '<div class="grid10">' +
      btn("market", "Pasar dunia") +
      btn("local", "Kronik") +
      btn("arms", "Lambang") +
      btn("rewrite", "Editor") +
      (w.mode === "creator"
        ? btn("quake", "Gempa") + btn("settlers", "Tambah 50 warga")
        : "") +
      "</div>" +
      btn(
        "bless",
        w.favor === i
          ? "Cabut berkah · " + (w.until - w.year) + " tahun"
          : "Berkah panen +25% · 25 tahun",
        "gold",
      ) +
      "</details>",
  );
}
function history(id) {
  let entries = w.events.filter((e) => id < 0 || e[1] === id || e[3] === id);
  show(
    "Kronik · " + entries.length,
    '<div id="entries"></div>' + btn("more", "Lebih lama"),
  );
  let offset = 0,
    more = $("[data-a=more]");
  more.onclick = () => {
    $("#entries").insertAdjacentHTML(
      "beforeend",
      entries
        .slice(offset, offset + 40)
        .map(([y, i, s]) => "<p><b>" + y + "</b>　" + esc(s) + "</p>")
        .join(""),
    );
    offset += 40;
    more.hidden = offset >= entries.length;
  };
  more.click();
}
function list(gift) {
  show(
    gift ? "Divine Favor" : "Kerajaan",
    (gift ? "Pilih penerima berkah panen." : "") +
      '<div class="grid10">' +
      btn("gift", "Favor") +
      btn("archive", "Arsip") +
      btn("wars", "Perang dunia") +
      btn("market", "Pasar dunia") +
      "</div>" +
      active(w)
        .map((k) =>
          btn(
            "k" + k.id,
            '<span style="color:' +
              k.color +
              '">' +
              arms(k) +
              esc(k.name) +
              "</span> · " +
              k.pop +
              " jiwa " +
              (w.favor === k.id ? "✦" : ""),
          ),
        )
        .join(""),
  );
}
function thumb(w) {
  let a = document.createElement("canvas");
  a.width = a.height = 80;
  a.getContext("2d").drawImage(atlas(w), 0, 0, 80, 80);
  return a.toDataURL();
}
let slots;
const actions = {
  close,
  create,
  customize() {
    actions.start();
    speed = 0;
    hud();
    actions.rewrite();
  },
  rewrite() {
    studio(w, Math.max(0, selected), esc, (next, i) => {
      save(next, key);
      w = next;
      $(".banners").replaceChildren();
      tile = atlas(w, layer !== 1, layer);
      hud();
      detail(i);
      notice("Dunia tersimpan");
    });
  },
  start() {
    configure(preview);
    startEra(preview, +$("#begin").value);
    preview.name = $("#name").value.trim() || "Aruna";
    play(preview);
  },
  load() {
    let a = library().find((a) => a.w);
    if (a) play(a.w, a.key);
    else actions.library();
  },
  library() {
    slots = library();
    show(
      "Koleksi dunia",
      btn("import", "Impor JSON") +
        (slots.length ? "" : "<p>Belum ada dunia tersimpan.</p>") +
        slots
          .map(
            ({ w, key }, i) =>
              '<div class="slot8">' +
              (w
                ? btn(
                    "open" + i,
                    '<img src="' +
                      thumb(w) +
                      '">' +
                      esc(w.name) +
                      " · Tahun " +
                      w.year +
                      " · " +
                      active(w).length +
                      " negeri" +
                      (key ? "" : " · versi lama"),
                  )
                : "<p>Save tidak terbaca · " + slots[i].source + "</p>") +
              btn("erase" + i, "Hapus", "red8") +
              "</div>",
          )
          .join(""),
    );
  },
  import() {
    $("#file").click();
  },
  settings() {
    show(
      "Pengaturan",
      btn("labels", "Nama kerajaan · " + (labels ? "aktif" : "mati")) +
        btn("quiet", "Animasi ringan · " + (quiet ? "aktif" : "mati")) +
        "<p>Geser peta, gulir atau cubit untuk zoom. Ketuk wilayah untuk profil. Spasi untuk jeda. Panel menjeda waktu.</p>",
    );
  },
  labels() {
    labels = !labels;
    actions.settings();
  },
  quiet() {
    quiet = !quiet;
    actions.settings();
  },
  world() {
    show(
      "Dunia · " + esc(w.name),
      '<div class="grid10">' +
        btn("modes", "Mode bermain", "gold") +
        btn("rewrite", "Editor dunia") +
        btn("replay", "Atlas waktu") +
        btn("book", "Ensiklopedia") +
        btn("settings", "Pengaturan") +
        btn("gift", "Favor") +
        "</div><details class='fold11'><summary>Hukum, konflik & batas era</summary><p>" +
        maps[w.type] +
        " · Seed " +
        esc(w.seed) +
        "</p><label>Batas era" +
        options("cap", eras, w.cap) +
        "</label>" +
        rules(w) +
        btn("apply", "Terapkan hukum", "gold") +
        '</details><div class="grid10">' +
        btn("save", "Simpan") +
        btn("export", "Ekspor JSON") +
        "</div>" +
        btn("home", "Simpan & kembali"),
    );
  },
  apply() {
    configure(w);
    log(
      w,
      null,
      "Batas riset " +
        eras[w.cap] +
        " · konflik " +
        Number(w.war) +
        " · wabah " +
        Number(w.plague) +
        " · gagal panen " +
        Number(w.famine) +
        " · perdagangan " +
        Number(w.trade) +
        " · perebutan takhta " +
        Number(w.succession),
    );
    close();
    store();
  },
  home() {
    if (store()) menu();
  },
  save() {
    if (store()) {
      close();
      notice("Dunia tersimpan");
    }
  },
  export() {
    let a = document.createElement("a");
    a.download = "chronicles-" + w.year + ".json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(w)], { type: "application/json" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  },
  royal() {
    const k = w.ks[selected],
      p = crown(k);
    show(
      "Wangsa " + esc(w.names.houses[p.house]),
      portrait(k, p, k.age, esc) +
        "<small>" +
        esc(k.name) +
        " · Tahun " +
        w.year +
        "</small><p>Budaya " +
        esc(w.names.cultures[k.culture]) +
        " · Kepercayaan " +
        esc(w.names.faiths[k.faith]) +
        '</p><div class="ledger"><b>' +
        esc(p.name) +
        " · " +
        k.age +
        " tahun</b><br>" +
        minds[p.mind] +
        " · " +
        [
          "Memulihkan stabilitas",
          "Riset 20% lebih cepat",
          "Peluang ekspansi naik 25%",
          "Memperkuat kepercayaan dagang",
        ][p.mind] +
        "<br>" +
        (p.spouse
          ? "Pasangan " +
            esc(p.spouse.name) +
            " dari " +
            esc(w.ks[p.spouse.realm].name)
          : "Tanpa pernikahan politik") +
        "<br>" +
        (p.heir
          ? "Pewaris " +
            esc(p.heir.name) +
            " · " +
            (w.year - p.heir.born) +
            " tahun"
          : "Belum ada pewaris langsung") +
        "</div><h3>Garis takhta</h3>" +
        k.line
          .map((r, i) =>
            btn(
              "bio" + i,
              esc(r.name) +
                " · " +
                esc(w.names.houses[r.house]) +
                "<br><small>" +
                r.start +
                " – " +
                (k.line[i + 1]?.start ?? "kini") +
                " · " +
                esc(r.reason) +
                "</small>",
            ),
          )
          .reverse()
          .join("") +
        btn("k" + selected, "Kembali"),
    );
  },
  economy() {
    let k = w.ks[selected],
      net = k.transfer + k.tax + k.exports - k.cost - k.imports;
    show(
      "Kota & ekonomi",
      btn("supply" + selected, "Rantai pasok", "gold") +
        "<small>" +
        esc(k.name) +
        " · Tahun " +
        w.year +
        "</small><p>Kas <b>" +
        k.cash +
        " koin</b> · Perubahan " +
        (net > 0 ? "+" : "") +
        net +
        "<br>Transfer wilayah " +
        k.transfer +
        " · Pajak +" +
        k.tax +
        " · Ekspor +" +
        k.exports +
        "<br>Belanja −" +
        k.cost +
        " · Impor −" +
        k.imports +
        "</p><p>Panen " +
        k.harvest +
        " · Cadangan " +
        k.food +
        "<br>Stabilitas " +
        k.stability +
        "/100 · " +
        (k.crisis ? "Krisis pangan" : "Kebutuhan terpenuhi") +
        "</p>" +
        k.cities
          .map(
            (city, i) =>
              '<button data-a="city' +
              i +
              '">' +
              esc(city.name) +
              " · " +
              rank(cityPop(k, i)) +
              "<br><small>" +
              cityPop(k, i) +
              " jiwa · " +
              (i ? "Berdiri " + city.year : "Ibu kota") +
              " · Lihat peta</small></button>",
          )
          .join("") +
        "<p>Setiap permukiman baru membutuhkan 55 koin, 80 pangan, 4 papan dan 2 alat, lalu menerima warga dari kota terpadat.</p>" +
        btn("k" + selected, "Kembali"),
    );
  },
  archive() {
    show(
      "Negara terdahulu",
      w.ks
        .filter((k) => k.end)
        .map(
          (k) =>
            "<h3>" +
            arms(k) +
            esc(k.name) +
            "</h3><small>" +
            k.born +
            " – " +
            k.end.year +
            " · " +
            governments[k.government] +
            "</small><p>" +
            esc(k.end.reason) +
            "<br>" +
            k.end.pop +
            " jiwa · " +
            k.end.cash +
            " koin<br>" +
            k.cities.map((c) => esc(c.name)).join(" · ") +
            "</p>" +
            btn(
              "person" + k.id + "_" + (k.line.length - 1),
              "Pemimpin terakhir",
            ) +
            btn("past" + k.id, "Baca kronik"),
        )
        .join("") || "<p>Semua negara masih berdiri.</p>",
    );
  },
  market() {
    const city = (id, pos) =>
      esc(w.ks[id].cities.find((c) => c.pos === pos)?.name ?? w.ks[id].name);
    const cs = active(w).flatMap((k) => k.cities);
    show(
      "Pasar dunia",
      "<small>TAHUN " +
        w.year +
        " · " +
        cs.filter((c) => c.port >= 0).length +
        " pelabuhan · " +
        cs.reduce((n, c) => n + c.ships, 0) +
        " kapal</small>" +
        btn("map2", "Lihat jalur di peta", "gold") +
        "<h3>Pengiriman tahun ini</h3>" +
        (w.shipments
          .map(
            (s) =>
              "<p><b>" +
              city(s.a, s.from) +
              " → " +
              city(s.b, s.to) +
              "</b><br>" +
              s.qty +
              " " +
              goods[s.j] +
              " · " +
              s.cost +
              " koin · " +
              (s.sea ? "Laut" : "Darat") +
              "</p>",
          )
          .join("") || "<p>Belum ada pengiriman tahun ini.</p>") +
        "<h3>Gudang provinsi</h3>" +
        active(w)
          .map(
            (k) =>
              "<h4>" +
              esc(k.name) +
              "</h4>" +
              k.cities
                .map((c, i) =>
                  btn(
                    "district" + k.id + "_" + i,
                    esc(c.name) +
                      " · " +
                      c.people +
                      " jiwa" +
                      (c.port >= 0 ? " · " + c.ships + " kapal" : ""),
                  ),
                )
                .join(""),
          )
          .join(""),
    );
  },
  wars() {
    show(
      "Perang dunia",
      (w.links
        .filter((l) => l.war)
        .map((l) => {
          let d = l.war;
          return (
            "<p>" +
            esc(w.ks[d.attacker].name) +
            " → " +
            esc(w.ks[l.a + l.b - d.attacker].name) +
            "<br>" +
            causes[d.cause] +
            " · Tahun " +
            d.start +
            "–" +
            (d.start + 3) +
            "</p>"
          );
        })
        .join("") || "<p>Tidak ada perang aktif.</p>") +
        active(w)
          .map((k) => btn("defense" + k.id, esc(k.name)))
          .join("") +
        "<h3>Riwayat konflik</h3>" +
        w.events
          .filter((e) => e[2].includes("melawan "))
          .slice(0, 30)
          .map((e) => "<p>" + e[0] + " · " + esc(e[2]) + "</p>")
          .join(""),
    );
  },
  relations() {
    let k = w.ks[selected];
    show(
      "Hubungan luar",
      "<small>" +
        esc(k.name) +
        " · " +
        (w.trade ? "Perdagangan terbuka" : "Perdagangan ditutup") +
        "</small>" +
        w.links
          .filter(
            (l) =>
              !w.ks[l.a].end &&
              !w.ks[l.b].end &&
              (l.a === selected || l.b === selected),
          )
          .map((l) => {
            let id = l.a === selected ? l.b : l.a,
              flow = l.a === selected ? l.flow : -l.flow,
              end = Math.max(l.pact, l.peace);
            return (
              '<p><b style="color:' +
              w.ks[id].color +
              '">' +
              esc(w.ks[id].name) +
              "</b> · " +
              status(w, l) +
              (end > w.year ? " hingga " + end : "") +
              "<br>Kepercayaan " +
              l.trust +
              " / 100<br>" +
              (flow
                ? (flow > 0 ? "Ekspor " : "Impor ") +
                  Math.abs(flow) +
                  " " +
                  (goods[
                    w.shipments.find(
                      (s) =>
                        s.a + s.b === selected + id && [s.a, s.b].includes(id),
                    )?.j
                  ] ?? "unit")
                : "Tanpa transaksi") +
              " · Total " +
              l.volume +
              " unit</p>"
            );
          })
          .join("") +
        btn("k" + selected, "Kembali"),
    );
  },
  layer() {
    show(
      "Lapisan peta",
      btn("market", "Pasar dunia · Kargo", "gold") +
        btn("replay", "Atlas waktu", "gold") +
        btn("book", "Ensiklopedia") +
        layers
          .map((s, i) => btn("map" + i, s, i === layer ? "on" : ""))
          .join("") +
        "<p>Budaya dan kepercayaan memakai warna kelompok. Untuk penduduk, kas, teknologi kerajaan dan pengetahuan bangsa, semakin terang semakin tinggi.</p><p>Perdagangan · Emas untuk kargo darat, biru untuk pelayaran tahun ini.</p><p>Diplomasi · Hijau untuk aliansi, merah untuk ketegangan, putih putus untuk gencatan senjata.</p>",
    );
  },
  gift() {
    list(true);
  },
  realms() {
    list(false);
  },
  history() {
    history(-1);
  },
  local() {
    history(selected);
  },
  bless() {
    favor(w, w.favor === selected ? -1 : selected);
    close();
    hud();
    notice(w.events[0][2]);
    store();
  },
  fit,
  plus() {
    zoom(1.35);
  },
  minus() {
    zoom(1 / 1.35);
  },
};
const control = controls({
  world: () => w,
  index: () => selected,
  show,
  btn,
  esc,
  close,
  notice,
  detail,
  refresh() {
    active(w).forEach(sync);
    if (w.frames.at(-1).year === w.year) {
      w.frames.pop();
      record(w);
    }
    tile = atlas(w, layer !== 1, layer);
    hud();
    store();
  },
});
const handleAtlas = atlasUI({
  world: () => w,
  index: () => selected,
  show,
  btn,
  esc,
  store,
});
help(() => w?.ks[selected]);
document.onclick = (e) => {
  let a = e.target.closest("button")?.dataset.a;
  if (!a) return;
  if (/^(state|supply)\d+$/.test(a)) {
    selected = +a.match(/\d+/)[0];
    let k = w.ks[selected];
    return a.startsWith("state")
      ? show(
          "Pemerintahan",
          tip("gov", "Cara kerja") +
            statePanel(k) +
            btn("k" + selected, "Profil negeri"),
        )
      : show("Rantai pasok", ledger(w, k, esc, btn));
  }
  if (/^past[0-9]+$/.test(a)) return history(+a.slice(4));
  if (a.startsWith("district")) selected = Number(a.slice(8).split("_")[0]);
  if (!w && /^(erase|purge)\d+$/.test(a)) {
    let slot = slots[+a.slice(5)];
    if (a.startsWith("erase"))
      return show(
        "Hapus dunia?",
        "<p><b>" +
          (slot.w
            ? esc(slot.w.name) + " · Tahun " + slot.w.year
            : "Save tidak terbaca") +
          "</b><br>" +
          slot.source +
          "</p><p>Seluruh riwayat slot di perangkat ini akan dihapus permanen. File JSON yang sudah diekspor tetap aman.</p>" +
          btn("library", "Batal", "gold") +
          btn("purge" + a.slice(5), "Hapus permanen", "red8"),
      );
    try {
      erase(slot);
      actions.library();
      notice("Dunia dihapus");
    } catch (e) {
      actions.library();
      notice(e.message);
    }
    return;
  }
  if (/^defense[0-9]+$/.test(a)) {
    selected = +a.slice(7);
    let k = w.ks[selected];
    let lines = w.links
      .filter((l) => l.a === selected || l.b === selected)
      .map((l) => {
        let b = w.ks[l.a + l.b - selected];
        if (b.end) return "";
        let d = l.war || claim(w, k, b, l);
        if (!d) return "";
        return (
          "<p><b>" +
          esc(b.name) +
          "</b> · " +
          (l.war
            ? (d.attacker === selected ? "Menyerang" : "Bertahan") +
              " sampai tahun " +
              (d.start + 3)
            : "Casus belli") +
          "<br>" +
          causes[d.cause] +
          " · " +
          (d.pos % 96) +
          ", " +
          Math.floor(d.pos / 96) +
          "</p>" +
          (!l.war && w.ruler === selected
            ? btn("attack" + b.id, "Nyatakan perang", "red8")
            : "")
        );
      })
      .join("");
    return show(
      "Perang & benteng",
      "<h3>" +
        esc(k.name) +
        "</h3>" +
        btn("wars", "Perang dunia") +
        "<p>Penyerang membayar 4 koin dan " +
        (talent(crown(k)) === 4 ? "1,5" : "3") +
        "% populasi dalam pangan per tahun. Kampanye 3 tahun untuk satu petak, disusul 12 tahun damai.</p>" +
        (lines ||
          "<p>Belum ada sasaran. Perlu perbatasan bersama, klaim sah, minimal 80 warga, stabilitas 40, 12 koin dan pangan 8% dari populasi. Periksa aliansi, masa damai dan hukum konflik.</p>") +
        "<h3>Garnisun provinsi</h3>" +
        k.cities
          .map((c, i) =>
            btn(
              "district" + selected + "_" + i,
              esc(c.name) + " · " + forts[c.fort || 0],
            ),
          )
          .join("") +
        "<h3>Teknologi benteng</h3>" +
        forts
          .slice(1)
          .map(
            (f, i) =>
              "<p><b>" +
              f +
              " · +" +
              18 * (i + 1) +
              "%</b><br>" +
              paths[2][i + 1] +
              " + " +
              paths[3][i + 1] +
              " + " +
              paths[1][i + 1] +
              " · " +
              (i < unlocked(k, w) ? "Dikuasai" : "Terkunci") +
              "</p>",
          )
          .join("") +
        btn("registry", "Teknologi dunia"),
    );
  }
  if (/^attack[0-9]+$/.test(a) && w.ruler === selected) {
    let k = w.ks[selected],
      b = w.ks[+a.slice(6)],
      l = w.links.find(
        (l) => [l.a, l.b].includes(k.id) && [l.a, l.b].includes(b.id),
      );
    if (declare(w, k, b, l)) {
      store();
      actions.wars();
    } else notice("Syarat perang tidak terpenuhi");
    return;
  }
  if (/^network[0-9]+$/.test(a)) {
    selected = +a.slice(7);
    const k = w.ks[selected];
    return show(
      "Jaringan jalan",
      panorama(w, k, k.cities[0], true) +
        "<h3>" +
        esc(k.name) +
        "</h3><p>Jalur darat dari " +
        esc(k.cities[0].name) +
        " ke tiap pusat provinsi. Setelah tiga tahun, dasar pajak kota tujuan naik 10%.</p>" +
        btn("registry", "Riset · Jalan tanah + Cor perunggu") +
        (k.cities
          .slice(1)
          .map(
            (c, i) =>
              btn(
                "district" + selected + "_" + (i + 1),
                esc(c.name) +
                  " · " +
                  (!c.road
                    ? "Belum dibangun"
                    : linked(w, c)
                      ? "Terhubung"
                      : "Proyek hingga " + c.road.finish),
              ) +
              (c.road
                ? btn(
                    "trail" + (i + 1),
                    "Ikuti jalur · " + (c.road.path.length - 1) + " petak",
                    "gold",
                  )
                : ""),
          )
          .join("") || "<p>Menunggu permukiman kedua.</p>") +
        btn("k" + selected, "Profil negeri"),
    );
  }
  if (/^trail[1-7]$/.test(a)) {
    const path = w.ks[selected].cities[+a.slice(5)].road.path,
      x = path.map((i) => i % 96),
      y = path.map((i) => Math.floor(i / 96));
    const scale = Math.min(
      48,
      (innerWidth - 60) / (Math.max(...x) - Math.min(...x) + 4),
      (innerHeight - 170) / (Math.max(...y) - Math.min(...y) + 4),
    );
    cam = { s: Math.max(6, scale), x: 0, y: 0 };
    cam.x =
      innerWidth / 2 - ((Math.min(...x) + Math.max(...x) + 1) * cam.s) / 2;
    cam.y =
      innerHeight / 2 - ((Math.min(...y) + Math.max(...y) + 1) * cam.s) / 2;
    close();
    return;
  }
  if (control.handle(a)) return;
  if (handleAtlas(a)) return;
  if (/^person/.test(a)) {
    let [id, i] = a.slice(6).split("_");
    selected = Number(id);
    a = "bio" + i;
  }
  if (/^bio[0-9]+$/.test(a)) {
    let k = w.ks[selected],
      i = Number(a.slice(3)),
      p = k.line[i],
      end = k.line[i + 1]?.start ?? k.end?.year;
    show(
      esc(p.name),
      portrait(k, p, (end ?? w.year) - p.born, esc) +
        "<small>Wangsa " +
        esc(w.names.houses[p.house]) +
        " · " +
        minds[p.mind] +
        "</small><p>Lahir " +
        (p.born < 0
          ? -p.born + " tahun sebelum kalender dunia"
          : "tahun " + p.born) +
        ". Naik takhta tahun " +
        p.start +
        " pada usia " +
        (p.start - p.born) +
        " tahun. " +
        (k.line[i + 1]
          ? "Wafat tahun " + end + "."
          : k.end
            ? "Masa jabatan berakhir tahun " + end + "."
            : "Masih memerintah.") +
        "</p>" +
        (p.parent >= 0
          ? btn("bio" + p.parent, "Orang tua · " + esc(k.line[p.parent].name))
          : "") +
        (p.spouse
          ? "<p>Menikahi " +
            esc(p.spouse.name) +
            " dari Wangsa " +
            esc(w.names.houses[p.spouse.house]) +
            " pada tahun " +
            p.spouse.year +
            ".</p>"
          : "") +
        (p.heir
          ? "<p>Pewaris " +
            esc(p.heir.name) +
            " lahir tahun " +
            p.heir.born +
            ".</p>"
          : "") +
        "<p>Selama masa pemerintahan yang tercatat, " +
        esc(k.name) +
        " memperoleh " +
        p.lands +
        " petak, mendirikan " +
        p.cities +
        " permukiman dan melewati " +
        p.eras +
        " batas era.</p>" +
        (k.line[i + 1]
          ? btn("bio" + (i + 1), "Penerus · " + esc(k.line[i + 1].name))
          : "") +
        (k.end ? btn("archive", "Negara terdahulu") : btn("royal", "Silsilah")),
    );
  } else if (/^map([0-9]|10)$/.test(a)) {
    layer = Number(a.slice(3));
    tile = atlas(w, layer !== 1, layer);
    close();
    notice(
      layers[layer] + (layer >= 6 && layer < 10 ? " · terang = tinggi" : ""),
    );
  } else if (/^city[0-7]$/.test(a)) {
    let pos = w.ks[selected].cities[Number(a.slice(4))].pos;
    cam = {
      s: 68,
      x: innerWidth / 2 - ((pos % 96) + 0.5) * 68,
      y: innerHeight / 2 - (Math.floor(pos / 96) + 0.5) * 68,
    };
    let k = w.ks[selected],
      n = +a.slice(4),
      c = k.cities[n];
    show(
      esc(c.name),
      panorama(w, k, c) +
        "<p>" +
        rank(c.people) +
        " · " +
        c.people +
        " jiwa · " +
        eras[Math.floor(k.tech)] +
        "<br>" +
        forts[c.fort || 0] +
        " · " +
        esc(c.province) +
        "</p>" +
        btn("district" + selected + "_" + n, "Lihat provinsi") +
        btn("close", "Lihat di peta", "gold"),
    );
  } else if (actions[a]) actions[a]();
  else if (/^s\d/.test(a)) {
    speed = +a.slice(1);
    close();
    hud();
  } else if (/^k\d/.test(a)) detail(+a.slice(1));
  else if (a.startsWith("open")) {
    let o = slots[+a.slice(4)];
    play(o.w, o.key);
  }
};
$("#file").onchange = async (e) => {
  try {
    let f = e.target.files[0];
    if (f.size > 5000000) throw Error();
    play(decode(await f.text()));
  } catch {
    notice("Save rusak atau versi tidak cocok");
  }
  e.target.value = "";
};
onkeydown = (e) => {
  if (document.querySelector("dialog[open]")) return;
  if (e.key === "Escape") close();
  if (w && panel.hidden && e.code === "Space") {
    e.preventDefault();
    speed = speed ? 0 : 1;
    hud();
  }
};
function zoom(f, x = innerWidth / 2, y = innerHeight / 2) {
  f = Math.min(94, Math.max(2, cam.s * f)) / cam.s;
  cam.x = x - (x - cam.x) * f;
  cam.y = y - (y - cam.y) * f;
  cam.s *= f;
}
canvas.onwheel = (e) => {
  if (w) zoom(Math.exp(-e.deltaY * 0.001), e.clientX, e.clientY);
};
let pts = new Map(),
  travel = 0;
function dist() {
  let [a, b] = pts.values();
  return Math.hypot(a.x - b.x, a.y - b.y) || 1;
}
canvas.onpointerdown = (e) => {
  if (!w) return;
  canvas.setPointerCapture(e.pointerId);
  pts.set(e.pointerId, e);
  travel = pts.size > 1 ? 99 : 0;
};
canvas.onpointermove = (e) => {
  let p = pts.get(e.pointerId);
  if (!p) return;
  let n = pts.size,
    d = n === 2 ? dist() : 1;
  pts.set(e.pointerId, e);
  travel += Math.hypot(e.x - p.x, e.y - p.y);
  if (n === 2) {
    let [a, b] = pts.values();
    zoom(dist() / d, (a.x + b.x) / 2, (a.y + b.y) / 2);
  } else {
    cam.x += e.x - p.x;
    cam.y += e.y - p.y;
  }
};
canvas.onpointercancel = (e) => pts.delete(e.pointerId);
canvas.onpointerup = (e) => {
  if (!pts.delete(e.pointerId) || travel > 7) return;
  let x = Math.floor((e.x - cam.x) / cam.s),
    y = Math.floor((e.y - cam.y) / cam.s),
    id = w.owner[y * 96 + x];
  if (x >= 0 && x < 96 && control.tap(y * 96 + x)) return;
  if (
    x >= 0 &&
    x < 96 &&
    id >= 0 &&
    (layer === 10 || w.ks[id].cities.some((c) => c.pos === y * 96 + x))
  ) {
    selected = id;
    control.handle("district" + id + "_" + provinceIndex(w.ks[id], y * 96 + x));
  } else if (x >= 0 && x < 96 && id >= 0) detail(id);
  else close();
};
function frame(t) {
  let dt = Math.min(250, t - last);
  last = t;
  if (
    w &&
    panel.hidden &&
    !document.hidden &&
    !document.querySelector("dialog[open]")
  ) {
    acc += dt * speed;
    if (acc >= 1000) {
      let event = w.events[0];
      while (acc >= 1000) {
        step(w);
        acc -= 1000;
        if (w.year % 25 === 0) store();
      }
      if (event !== w.events[0]) notice(w.events[0][2]);
      tile = atlas(w, layer !== 1, layer);
      hud();
    }
  }
  if (t - paint > (quiet ? 120 : w ? 30 : 65)) {
    paint = t;
    if (w) draw(c, w, tile, cam, quiet ? 0 : t, labels, layer);
    else moon(c, quiet ? 0 : t);
  }
  requestAnimationFrame(frame);
}
document.onvisibilitychange = () => {
  if (document.hidden && w) store();
};
onpagehide = () => {
  if (w) store();
};
menu();
requestAnimationFrame(frame);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker
    .register("/sw.js", { updateViaCache: "none" })
    .then((reg) => {
      if (!navigator.serviceWorker.controller) return;
      reg.update().catch(() => {});
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!w && panel.hidden && !sessionStorage.getItem("coh-refresh")) {
          sessionStorage.setItem("coh-refresh", "1");
          location.reload();
        } else if (w)
          notice("Pembaruan tersedia. Simpan lalu buka ulang game.");
      });
    })
    .catch(() => notice("Mode offline tidak tersedia"));
