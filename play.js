import { provinceRequirement } from "./kingdoms.js";
import { leaders, offices } from "./province14.js";
import { rank } from "./kingdoms.js";
import { townSites, sites } from "./village.js";
import { route, linked, price as roadPrice, pave, roadTech } from "./roads.js";
import { panorama } from "./pixel.js";
import { forts, buildFort, quote, unlocked } from "./defense.js";
import { goods, deposits } from "./economy.js";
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
      btn("rewrite", "Editor dunia", "gold") +
        btn("observe", "Pengamat", w.mode === "observer" ? "on" : "") +
        btn("creator", "Pencipta", w.mode === "creator" ? "on" : "") +
        (w.mode === "creator"
          ? "<p>Ketuk kerajaan untuk menambah warga, memicu bencana, atau memerdekakan provinsi.</p>" +
            (w.ks.length < 12
              ? btn("found", "Dirikan kerajaan baru", "gold")
              : "Batas 12 negara sepanjang sejarah tercapai.")
          : "") +
        "<h3>Memerintah sebagai</h3>" +
        w.ks
          .filter((k) => !k.end)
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
          btn(
            "district" + id + "_" + i,
            (i === 0 ? "♛ " : "") + esc(city.province),
            n === i ? "on" : "",
          ),
        )
        .join("") +
      "</div>";
    body +=
      panorama(w, k, c, true) +
      '<div class="prov14">' +
      arms(k) +
      "<b>" +
      esc(k.name) +
      " · " +
      (n === 0 ? "Ibu kota · " : "") + rank(c.people) +
      " " +
      esc(c.name) +
      "</b><br>" +
      c.people +
      " jiwa · " +
      d.land.length +
      " petak · " +
      c.loyalty +
      "% loyal</div>" +
      '<div class="grid10">' +
      btn("focus14_" + c.pos, "Amati kota", "gold") +
      btn("k" + id, "Profil kerajaan") +
      "</div>" +
      '<details class="seat14"><summary>Penguasa · ' +
      esc(leaders(k, c)[c.office ?? 0]) +
      " ›</summary>" +
      leaders(k, c)
        .map((name, j) =>
          btn(
            "seat14_" + id + "_" + n + "_" + j,
            esc(name) + " · " + offices[j],
            (c.office ?? 0) === j ? "gold" : "",
          ),
        )
        .join("") +
      "</details>" +
      btn("city" + n, "Detail kota · " + esc(c.name));
    const req = provinceRequirement(k);
    body += '<details><summary>Ekspansi provinsi · ' + k.cities.length + '/' + req.capacity +
      ' kursi</summary><p>' + (req.next
        ? 'Syarat riset: ' + esc(req.next) + ' · ' + req.population + ' warga · ' +
          req.area + ' petak. Pendirian juga memerlukan bahan, pangan, kas, stabilitas, dan lokasi layak.'
        : 'Kapasitas maksimum delapan provinsi tercapai.') + '</p></details>';
    const path = n ? route(w, k, c) : [];
    body +=
      '<div class="lane10"><b>Jalan tanah</b> · ' +
      (!n
        ? "Ibu kota"
        : linked(w, c)
          ? "Terhubung · pajak dasar +10%"
          : c.road
            ? "Pekerjaan hingga " + c.road.finish
            : !path.length
              ? "Tidak tersambung lewat darat"
              : !roadTech(w, k)
                ? "Perlu Jalan tanah dan Cor perunggu"
                : roadPrice(path) + " koin · 4 kayu dari ibu kota · 3 tahun") +
      (c.road
        ? btn("trail" + n, "Ikuti jalur", "gold")
        : n && path.length && roadTech(w, k) && w.ruler === id
          ? btn("pave" + id + "_" + n, "Bangun jalan", "gold")
          : btn("network" + id, "Jaringan jalan")) +
      "</div>";
    body +=
      "<details><summary>Bangunan khas · " +
      townSites(w, k, c).length +
      "</summary><p>" +
      townSites(w, k, c)
        .map((i) => sites[i][0])
        .join(" · ") +
      "</p></details>";
    body +=
      btn("supply" + id, "Rantai pasok") +
      "<details><summary>Pertahanan · " +
      forts[c.fort || 0] +
      "</summary>";
    let level = c.fort || 0,
      price = quote(k, c);
    body += "<p>" + forts[level] + " · Pertahanan +" + level * 18 + "%</p>";
    if (level < 6)
      body +=
        "<small>" +
        forts[level + 1] +
        " · " +
        price[0] +
        " koin · " +
        price[1] +
        " kayu · " +
        price[2] +
        " batu · " +
        price[3] +
        " besi</small>" +
        (level >= unlocked(k, w)
          ? "<p>Teknologi belum terbuka</p>"
          : w.ruler === id
            ? btn("fort" + id + "_" + n, "Bangun " + forts[level + 1], "gold")
            : "<p>Pembangunan otomatis oleh AI</p>");
    body += btn("defense" + id, "Riset benteng & perang") + "</details>";
    body +=
      "<h3>" +
      esc(c.name) +
      " · " +
      c.people +
      " jiwa</h3><small>" +
      (c.port >= 0 ? "Pelabuhan · " + c.ships + " kapal" : "Tanpa pelabuhan") +
      '</small><table class="ledger"><tr><th>Komoditas</th><th>Produksi</th><th>Stok</th></tr>' +
      goods
        .map(
          (g, i) =>
            "<tr><td>" +
            g +
            "</td><td>+" +
            c.output[i] +
            "</td><td>" +
            c.stock[i] +
            "</td></tr>",
        )
        .join("") +
      "</table><p>Sumber lokal · " +
      (goods
        .slice(0, 5)
        .filter((_, j) => d.land.some((i) => deposits(w, i)[j] > 0))
        .join(", ") || "–") +
      "</p><p>Penerimaan " +
      c.income +
      " · Biaya " +
      c.expense +
      "<br>Saldo lokal " +
      c.balance +
      " koin · Defisit pangan " +
      c.shortage +
      "</p>" +
      btn("market", "Pasar dunia");
    body +=
      "<p>" +
      arms(k) +
      esc(k.name) +
      " · " +
      "Pusat " +
      esc(c.name) +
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
        [
          "Lumbung · kapasitas +18%",
          "Niaga · bengkel lebih produktif",
          "Perguruan · riset +10%",
        ]
          .map((name, i) =>
            c.works === i + 1
              ? ""
              : btn("work" + id + "_" + n + "_" + (i + 1), name),
          )
          .join("");
    if (w.mode === "creator" && n > 0 && w.ks.length < 12)
      body += btn("split" + id + "_" + n, "Merdekakan provinsi");
    body +=
      "<p>Komposisi penduduk kerajaan<br>" +
      k.groups
        .map((share, i) =>
          share > 0.0005
            ? esc(w.names.cultures[i]) + " " + (share * 100).toFixed(1) + "%"
            : "",
        )
        .filter(Boolean)
        .join(" · ") +
      "</p>" +
      btn("k" + id, "Profil kerajaan");
    show("Provinsi · " + esc(c.province), body);
  }
  function handle(a) {
    let w = world();
    if (!w) return false;
    if (/^pave\d+_\d+$/.test(a)) {
      let [id, n] = a.match(/\d+/g).map(Number),
        k = w.ks[id];
      if (w.ruler === id && pave(w, k, k.cities[n])) {
        refresh();
        province(id, n);
      } else notice("Periksa kas dan kayu ibu kota.");
    } else if (/^fort[0-9]+_[0-9]+$/.test(a)) {
      let [id, n] = a.match(/\d+/g).map(Number),
        k = w.ks[id];
      if (w.ruler === id && buildFort(w, k, k.cities[n])) {
        refresh();
        province(id, n);
      } else notice("Periksa stok lokal, teknologi dan kas.");
    } else if (a === "modes") modes();
    else if (a === "observe" || a === "creator" || /^rule[0-9]+$/.test(a)) {
      founding = false;
      w.ruler = a.startsWith("rule") ? Number(a.slice(4)) : -1;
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
          Array(6)
            .fill(null)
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
    } else if (a.startsWith("seat14_")) {
      const [, id, n, j] = a.split("_").map(Number),
        k = w.ks[id],
        c = k.cities[n];
      if ((c.office ?? 0) !== j) {
        c.office = j;
        log(w, k, leaders(k, c)[j] + " memimpin " + c.province);
        refresh();
      }
      province(id, n);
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
