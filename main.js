import "./style.css";
import { generate, eras, maps, colors } from "./generator.js";
import { step, favor } from "./simulation.js";
import { total, log } from "./history.js";
import { traits, survey } from "./ai.js";
import { atlas, draw, dusk } from "./renderer.js";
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
  political = true,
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
  let s = Math.min(innerWidth, innerHeight - 122) / 96;
  cam = { s, x: (innerWidth - 96 * s) / 2, y: (innerHeight - 96 * s) / 2 };
}
function resize() {
  canvas.width = w ? innerWidth : Math.round((240 * innerWidth) / innerHeight);
  canvas.height = w ? innerHeight : 240;
  fit();
}
onresize = resize;
function menu() {
  w = null;
  close();
  resize();
  ui.innerHTML =
    "<section><small>◆　 BIRTH OF CIVILIZATIONS　 ◆</small><h1>CHRONICLES<span>OF HUMANITY</span></h1>" +
    btn("create", "Ciptakan Dunia", "gold") +
    btn("load", "Muat Dunia Terakhir") +
    btn("library", "Koleksi Dunia") +
    btn("settings", "Pengaturan") +
    "<small>V 0.1</small></section>";
}
let preview;
function create() {
  show(
    "Dunia baru",
    '<article><div id="preview"></div><div><label>Nama<input id="name" maxlength="36" value="Aruna"></label><label>Seed<input id="seed" maxlength="36" value="' +
      Math.floor(Math.random() * 999999) +
      '"></label><label>Peta' +
      options("type", maps, 0) +
      "</label><label>Kerajaan" +
      options("count", [4, 5, 6], 1) +
      "</label><label>Batas era" +
      options("cap", eras, 4) +
      "</label>" +
      rules({ war: true, plague: true, famine: true }) +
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
  }
  for (let id of ["seed", "type", "count"]) $("#" + id).oninput = refresh;
  refresh();
}
function configure(o) {
  o.cap = +$("#cap").value;
  for (let id of ["war", "famine", "plague"]) o[id] = $("#" + id).checked;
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
  key = id;
  speed = 1;
  acc = 0;
  close();
  resize();
  tile = atlas(w, political);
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
    btn("fit", "⊙", "", "Pusatkan") +
    "</div><nav>" +
    btn("layer", "Peta") +
    btn("world", "Dunia") +
    btn("realms", "Kerajaan") +
    btn("history", "Kronik") +
    btn("gift", "Favor") +
    "</nav>";
  hud();
  store();
}
function hud() {
  $("header div").innerHTML =
    "<b>Tahun " +
    w.year +
    "</b><br>" +
    w.ks.length +
    " negeri · " +
    total(w).toLocaleString("id") +
    " jiwa";
  document
    .querySelectorAll("header button")
    .forEach((b) => b.classList.toggle("on", b.dataset.a === "s" + speed));
}
function detail(i) {
  selected = i;
  let k = w.ks[i],
    { area, capacity } = survey(w, k);
  show(
    esc(k.name),
    "<small>" +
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
  let entries = w.events.filter((e) => id < 0 || e[1] === id);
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
              '">◆ ' +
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
          .map(({ w }, i) =>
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
                    " negeri",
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
        btn("apply", "Terapkan hukum") +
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
        Number(w.famine),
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
  layer() {
    political = !political;
    tile = atlas(w, political);
    close();
    notice(political ? "Peta politik" : "Bentang alam");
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
document.onclick = (e) => {
  let a = e.target.closest("button")?.dataset.a;
  if (!a) return;
  if (actions[a]) actions[a]();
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
  f = Math.min(48, Math.max(2, cam.s * f)) / cam.s;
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
  if (x >= 0 && x < 96 && id >= 0) detail(id);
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
      tile = atlas(w, political);
      hud();
    }
  }
  if (t - paint > (quiet ? 120 : w ? 30 : 65)) {
    paint = t;
    if (w) draw(c, w, tile, cam, quiet ? 0 : t, labels);
    else dusk(c, quiet ? 0 : t);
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
    .register("/sw.js")
    .catch(() => notice("Mode offline tidak tersedia"));
