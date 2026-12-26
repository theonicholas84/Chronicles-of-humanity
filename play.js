import { build, establish, policies, provinces, titles } from "./realms.js";
import { arms } from "./heraldry.js";
import { cultures } from "./dynasty.js";
import { log } from "./history.js";
export function controls({
  world,
  index,
  show,
  btn,
  esc,
  close,
  refresh,
  detail,
  notice,
}) {
  let founding = false;
  function modes() {
    let w = world();
    show(
      "Cara bermain",
      btn("observe", "Pengamat", w.mode === "observer" ? "on" : "") +
        btn("creator", "Pencipta", w.mode === "creator" ? "on" : "") +
        (w.mode === "creator"
          ? "<p>Ketuk kerajaan untuk menambah warga, memicu bencana, atau memerdekakan provinsi.</p>" +
            (w.ks.length < 6
              ? btn("found", "Dirikan kerajaan baru", "gold")
              : "Enam slot kerajaan terisi.")
          : "") +
        "<h3>Memerintah sebagai</h3>" +
        w.ks
          .map((k) =>
            btn(
              "rule" + k.id,
              arms(k) + esc(k.name),
              w.ruler === k.id ? "on" : "",
            ),
          )
          .join("") +
        "<p>Penguasa mengatur kebijakan dan pembangunan provinsi. Diplomasi dan ekspansi tetap otomatis.</p>",
    );
  }
  function province(id, n = 0) {
    let w = world(),
      k = w.ks[id],
      data = provinces(w, k),
      d = data[n],
      c = d.city;
    let body =
      '<div class="switch">' +
      data
        .map(({ city }, i) =>
          btn("district" + id + "_" + i, esc(city.name), n === i ? "on" : ""),
        )
        .join("") +
      "</div>";
    body +=
      "<p>" +
      arms(k) +
      esc(k.name) +
      " · " +
      d.land.length +
      " petak · " +
      d.pop +
      " jiwa<br>Hasil dasar " +
      d.yield +
      " pangan · Loyalitas " +
      c.loyalty +
      "/100<br>Proyek " +
      (c.works ? titles[c.works] : "belum ada") +
      " · Kas " +
      k.cash +
      "</p>";
    if (w.ruler === id)
      body +=
        "<small>30 koin per proyek. Proyek baru mengganti yang lama.</small>" +
        ["Lumbung · panen +4%", "Niaga · pajak +8%", "Perguruan · riset +10%"]
          .map((name, i) =>
            c.works === i + 1
              ? ""
              : btn("work" + id + "_" + n + "_" + (i + 1), name),
          )
          .join("");
    if (w.mode === "creator" && n > 0 && w.ks.length < 6)
      body += btn("split" + id + "_" + n, "Merdekakan provinsi");
    body +=
      "<p>Komposisi penduduk kerajaan<br>" +
      k.groups
        .map((share, i) =>
          share > 0.0005
            ? cultures[i] + " " + (share * 100).toFixed(1) + "%"
            : "",
        )
        .filter(Boolean)
        .join(" · ") +
      "</p>" +
      btn("k" + id, "Profil kerajaan");
    show("Provinsi", body);
  }
  function handle(a) {
    let w = world();
    if (!w) return false;
    if (a === "modes") modes();
    else if (a === "observe" || a === "creator" || /^rule[0-5]$/.test(a)) {
      founding = false;
      w.ruler = a.startsWith("rule") ? Number(a.at(-1)) : -1;
      w.mode =
        w.ruler >= 0 ? "ruler" : a === "creator" ? "creator" : "observer";
      refresh();
      if (w.ruler >= 0) detail(w.ruler);
      else if (w.mode === "creator") modes();
      else close();
    } else if (a === "found" && w.mode === "creator") {
      founding = true;
      close();
      notice("Ketuk daratan kosong untuk mendirikan kerajaan.");
    } else if (a === "decree") {
      let k = w.ks[index()];
      show(
        "Kebijakan",
        policies
          .map((s, i) => btn("law" + i, s, k.policy === i ? "on" : ""))
          .join("") +
          "<p>Lumbung desa menaikkan panen 12% dengan pajak turun 20%. Akademi memberi riset +35% dengan biaya tambahan hingga 3 koin per tahun. Pajak ringan menambah stabilitas hingga 4 poin per tahun dan menurunkan pajak 35%.</p>",
      );
    } else if (/^law[0-3]$/.test(a) && w.ruler === index()) {
      let k = w.ks[index()];
      k.policy = Number(a.at(-1));
      log(w, k, "kebijakan " + policies[k.policy]);
      refresh();
      detail(k.id);
    } else if (a === "arms") {
      let k = w.ks[index()];
      show(
        "Lambang kerajaan",
        '<div class="switch">' +
          w.ks
            .concat(Array(6 - w.ks.length).fill(null))
            .map((_, i) =>
              btn(
                "sign" + i,
                arms({ ...k, sign: i }) + " Motif " + (i + 1),
                k.sign === i ? "on" : "",
              ),
            )
            .join("") +
          "</div>",
      );
    } else if (/^sign[0-5]$/.test(a)) {
      let k = w.ks[index()];
      k.sign = Number(a.at(-1));
      refresh();
      detail(k.id);
    } else if (
      a.startsWith("district") ||
      a.startsWith("work") ||
      a.startsWith("split")
    ) {
      let [id, n, t] = a.match(/\d+/g).map(Number),
        k = w.ks[id];
      if (a.startsWith("work") && id === w.ruler && !build(w, k, n, t)) {
        notice("Kas belum cukup.");
        return true;
      }
      if (a.startsWith("split") && w.mode === "creator") {
        if (establish(w, k.cities[n].pos, k, n)) {
          refresh();
          detail(w.ks.length - 1);
        } else notice("Provinsi belum memenuhi syarat.");
      } else {
        province(id, n);
        if (t) refresh();
      }
    } else if ((a === "quake" || a === "settlers") && w.mode === "creator") {
      let k = w.ks[index()];
      if (a === "quake") {
        k.food = Math.floor(k.food / 2);
        k.stability = Math.max(15, k.stability - 25);
        for (let c of k.cities) c.loyalty = Math.max(0, c.loyalty - 25);
        log(w, k, "gempa menghancurkan separuh cadangan pangan");
      } else {
        k.pop += 50;
        log(w, k, "50 pendatang tiba");
      }
      refresh();
      detail(k.id);
    } else return false;
    return true;
  }
  function tap(pos) {
    let w = world();
    if (!founding || w.mode !== "creator") return false;
    founding = false;
    if (establish(w, pos)) {
      refresh();
      detail(w.ks.length - 1);
    } else notice("Pilih daratan kosong dengan dua tetangga darat bebas.");
    return true;
  }
  return {
    handle,
    tap,
    reset: () => {
      founding = false;
    },
  };
}
