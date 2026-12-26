import { moon } from "./moon.js";
import { icon } from "./ornament.js";
import "./style.css";
import "./edition.css";
import { record } from "./technology.js";
import { controls } from "./play.js";
import { arms } from "./heraldry.js";
import { startEra, provinceIndex } from "./realms.js";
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
import { save, library, decode } from "./save.js";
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
    ["trade", "Perdagangan pangan"],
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
    '<section class="citadel"><div class="folio"><small>✦　EDISI ATLAS　 /　 V0.5.1</small><h1>Chronicles<span>of Humanity</span></h1><div class="rule">◆</div>' +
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
      options("count", [4, 5, 6], 1) +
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
      "</div></article>",
  );
  function refresh() {
    preview = generate(
      $("#seed").value,
      +$("#type").value,
      4 + Number($("#count").value),
    );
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
        btn("s" + n, n ? n + "×" : "Ⅱ", "", "Tahun per detik · Ⅱ jeda"),
      )
      .join("") +
    '</header><div class="zoom">' +
    btn("plus", "+") +
    btn("minus", "−") +
    btn("fit", icon("fit"), "", "Pusatkan peta") +
    '</div><div class="banners"></div><nav>' +
    [
      ["layer", "Peta"],
      ["world", "Dunia"],
      ["realms", "Kerajaan"],
      ["registry", "Teknologi"],
      ["history", "Kronik"],
      ["gift", "Favor"],
      ["modes", "Mode"],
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
    " jiwa　·　" +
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
  selected = i;
  let k = w.ks[i],
    { area, capacity } = survey(w, k);
  show(
    arms(k) + esc(k.name),
    "<small>" +
      (k.regent >= 0 ? "Vasal " + esc(w.ks[k.regent].name) + " · " : "") +
      traits[k.trait] +
      " · " +
      area +
      " petak</small><p>" +
      esc(k.king) +
      " · " +
      k.age +
      " tahun<br>Memerintah sejak " +
      k.since +
      "</p><p>" +
      k.pop +
      " jiwa · " +
      k.food +
      " cadangan pangan<br>Kapasitas panen dasar " +
      capacity +
      "/tahun<br>" +
      eras[Math.floor(k.tech)] +
      " · " +
      (k.tech >= w.cap
        ? "riset terkunci"
        : Math.floor((k.tech % 1) * 100) + "% ke era berikut") +
      "</p>" +
      '<div class="ledger"><b>' +
      k.cash +
      " koin</b> · Stabilitas " +
      k.stability +
      "/100<br>" +
      k.cities.length +
      " permukiman · Panen " +
      k.harvest +
      "</div>" +
      btn("royal", "Wangsa " + houses[crown(k).house] + " · Silsilah", "gold") +
      btn("district" + i + "_0", "Provinsi · " + k.cities.length) +
      btn("arms", "Lambang kerajaan") +
      (w.ruler === i ? btn("decree", "Kebijakan penguasa", "gold") : "") +
      (w.mode === "creator"
        ? btn("quake", "Gempa") + btn("settlers", "Tambah 50 warga")
        : "") +
      btn("tree", "Pohon teknologi") +
      btn("economy", "Kota & ekonomi") +
      btn("relations", "Diplomasi & perdagangan") +
      btn(
        "bless",
        w.favor === i
          ? "Cabut berkah · " + (w.until - w.year) + " th"
          : "Beri berkah panen",
        "gold",
      ) +
      "<p>+25% panen selama 25 tahun. Hanya satu kerajaan sekaligus.</p>" +
      btn("local", "Lihat riwayat"),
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
      w.ks
        .map((k) =>
          btn(
            "k" + k.id,
            '<span style="color:' +
              colors[k.id] +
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
          .map(({ w, key }, i) =>
            w
              ? btn(
                  "open" + i,
                  '<img src="' +
                    thumb(w) +
                    '">' +
                    esc(w.name) +
                    " · Tahun " +
                    w.year +
                    " · " +
                    w.ks.length +
                    " negeri" +
                    (key ? "" : " · versi lama"),
                )
              : "<p>Save tidak terbaca</p>",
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
      "<p>" +
        maps[w.type] +
        " · Seed " +
        esc(w.seed) +
        "</p><label>Batas era" +
        options("cap", eras, w.cap) +
        "</label><small>Era yang telah dicapai tetap dimiliki.</small>" +
        rules(w) +
        btn("modes", "Mode bermain") +
        btn("registry", "Penemuan dunia") +
        btn("apply", "Terapkan hukum") +
        btn("replay", "Atlas waktu") +
        btn("book", "Ensiklopedia") +
        btn("save", "Simpan sekarang", "gold") +
        btn("export", "Ekspor JSON") +
        btn("settings", "Pengaturan") +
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
      "Wangsa " + houses[p.house],
      "<small>" +
        esc(k.name) +
        " · Tahun " +
        w.year +
        "</small><p>Budaya " +
        cultures[k.culture] +
        " · Kepercayaan " +
        faiths[k.faith] +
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
                houses[r.house] +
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
      net = k.tax + k.exports - k.cost - k.imports;
    show(
      "Kota & ekonomi",
      "<small>" +
        esc(k.name) +
        " · Tahun " +
        w.year +
        "</small><p>Kas <b>" +
        k.cash +
        " koin</b> · Perubahan " +
        (net > 0 ? "+" : "") +
        net +
        "<br>Pajak +" +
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
        "<p>Setiap permukiman baru membutuhkan 55 koin dan 80 pangan, menambah kapasitas panen dasar 3,5% dan biaya tahunan 2 koin.</p>" +
        btn("k" + selected, "Kembali"),
    );
  },
  relations() {
    let k = w.ks[selected];
    show(
      "Hubungan luar",
      "<small>" +
        esc(k.name) +
        " · " +
        (w.trade ? "5 pangan per koin" : "Perdagangan ditutup") +
        "</small>" +
        w.links
          .filter((l) => l.a === selected || l.b === selected)
          .map((l) => {
            let id = l.a === selected ? l.b : l.a,
              flow = l.a === selected ? l.flow : -l.flow,
              end = Math.max(l.pact, l.peace);
            return (
              '<p><b style="color:' +
              colors[id] +
              '">' +
              esc(w.ks[id].name) +
              "</b> · " +
              status(w, l) +
              (end > w.year ? " hingga " + end : "") +
              "<br>Kepercayaan " +
              l.trust +
              " / 100<br>" +
              (flow
                ? (flow > 0 ? "Ekspor " : "Impor ") + Math.abs(flow)
                : "Tanpa transaksi") +
              " · Total " +
              l.volume +
              " pangan</p>"
            );
          })
          .join("") +
        btn("k" + selected, "Kembali"),
    );
  },
  layer() {
    show(
      "Lapisan peta",
      btn("replay", "Atlas waktu", "gold") +
        btn("book", "Ensiklopedia") +
        layers
          .map((s, i) => btn("map" + i, s, i === layer ? "on" : ""))
          .join("") +
        "<p>Budaya dan kepercayaan memakai warna kelompok. Untuk penduduk, kas, teknologi kerajaan dan pengetahuan bangsa, semakin terang semakin tinggi.</p><p>Perdagangan · Garis emas menunjukkan pengiriman tahun ini. Garis putus menunjukkan rute dalam 10 tahun terakhir.</p><p>Diplomasi · Hijau untuk aliansi, merah untuk ketegangan, putih putus untuk gencatan senjata.</p>",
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
document.onclick = (e) => {
  let a = e.target.closest("button")?.dataset.a;
  if (!a) return;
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
      end = k.line[i + 1]?.start;
    show(
      esc(p.name),
      "<small>Wangsa " +
        houses[p.house] +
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
        (end ? "Wafat tahun " + end + "." : "Masih memerintah.") +
        "</p>" +
        (p.parent >= 0
          ? btn("bio" + p.parent, "Orang tua · " + esc(k.line[p.parent].name))
          : "") +
        (p.spouse
          ? "<p>Menikahi " +
            esc(p.spouse.name) +
            " dari Wangsa " +
            houses[p.spouse.house] +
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
        (end
          ? btn("bio" + (i + 1), "Penerus · " + esc(k.line[i + 1].name))
          : "") +
        btn("royal", "Silsilah"),
    );
  } else if (/^map([0-9]|10)$/.test(a)) {
    layer = Number(a.slice(3));
    tile = atlas(w, layer !== 1, layer);
    close();
    notice(
      layers[layer] + (layer >= 6 && layer < 10 ? " · terang = tinggi" : ""),
    );
  } else if (/^city[0-3]$/.test(a)) {
    let pos = w.ks[selected].cities[Number(a.slice(4))].pos;
    cam = {
      s: 68,
      x: innerWidth / 2 - ((pos % 96) + 0.5) * 68,
      y: innerHeight / 2 - (Math.floor(pos / 96) + 0.5) * 68,
    };
    close();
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
  if (x >= 0 && x < 96 && id >= 0 && layer === 10) {
    selected = id;
    control.handle("district" + id + "_" + provinceIndex(w.ks[id], y * 96 + x));
  } else if (x >= 0 && x < 96 && id >= 0) detail(id);
  else close();
};
function frame(t) {
  let dt = Math.min(250, t - last);
  last = t;
  if (w && panel.hidden && !document.hidden) {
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
