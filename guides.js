import { charters, permitted, perks, scores } from "./regimes.js";
import { governments, goods } from "./economy.js";
import { orders } from "./supply.js";
export const tip = (id, text) =>
  '<button type="button" class="term11" data-term="' +
  id +
  '">' +
  text +
  "</button>";
const logNames = [...goods, "Papan", "Alat"];
export function help(getRealm) {
  const bubble = document.createElement("div");
  bubble.id = "guide11";
  bubble.hidden = true;
  bubble.setAttribute("role", "dialog");
  bubble.setAttribute("aria-label", "Penjelasan");
  document.body.append(bubble);
  let anchor,
    locked = false,
    timer,
    stack = [];
  function hide() {
    clearTimeout(timer);
    bubble.hidden = true;
    locked = false;
    stack = [];
    anchor = null;
  }
  function draw(id) {
    const k = getRealm();
    const info = {
      pop: [
        "Penduduk",
        "Jumlah warga seluruh permukiman. Kekurangan pangan dan wabah dapat menurunkan jumlah warga. Kekurangan alat memangkas laju pertumbuhan dasar 20%.",
        ["food", "tools"],
      ],
      cash: [
        "Kas negeri",
        "Pajak + ekspor + emas + transfer − belanja − impor. Perluasan kota memerlukan 55 koin, 80 pangan, 4 papan dan 2 alat di satu bengkel.",
        ["boards", "tools"],
      ],
      food: [
        "Ketahanan pangan",
        "Warga memakai satu pangan per orang per tahun. Saat stok sebelum konsumsi di bawah 115% kebutuhan, bengkel menunda produksi barang dagang.",
        ["trade", "pop"],
      ],
      stability: [
        "Stabilitas",
        "Skala 0–100. Kekurangan pangan di atas 5% populasi mengurangi 12 poin per tahun. Stabilitas juga menentukan penerimaan pajak dan reformasi.",
        ["gov", "cash"],
      ],
      gov: [
        "Pemerintahan",
        k
          ? perks[k.government] +
            " Penilaian ulang tiap 20 tahun dengan jeda minimal 60 tahun antarperubahan bentuk pemerintahan terpusat."
          : "Setiap pemerintahan memiliki keunggulan tersendiri.",
        ["exports", "stability"],
      ],
      exports: [
        "Ketergantungan ekspor",
        "Indeks mengambil 94% nilai sebelumnya dan 6% proporsi ekspor tahun ini terhadap ekspor, pajak dan impor. Republik perlu indeks minimal 16%, kapal di pelabuhan, dan stabilitas 60.",
        ["trade", "gov"],
      ],
      boards: [
        "Papan",
        "Penggergajian memakai 1 kayu untuk membuat 2 papan. Gudang menyimpan maksimal 32 papan. Bahan ini perlu untuk membuat alat dan memperluas permukiman.",
        ["tools", "freight"],
      ],
      tools: [
        "Alat",
        "1 papan + 1 besi atau 2 batu menghasilkan 1 alat. Tiap 180 warga membutuhkan 1 alat per tahun, dibulatkan ke atas. Persediaan alat mendukung pertumbuhan dan riset.",
        ["boards", "science"],
      ],
      trade: [
        "Barang dagang",
        "Bengkel merakit 1 papan, 1 alat dan 1 garam menjadi 1 barang dagang setelah menyisihkan cadangan. Harga jual 3 koin.",
        ["tools", "food"],
      ],
      freight: [
        "Distribusi",
        "Prioritas pertama adalah pangan. Kapasitas penerimaan per kota 16 muatan, atau 48 untuk ibu kota dan kota terhubung. Satu muatan membawa 5 pangan atau 1 barang lain. Per tahun gerobak menempuh 10 petak, 18 dengan jalan, kapal 24. Muatan tiba paling cepat tahun berikutnya.",
        ["food", "boards"],
      ],
      science: [
        "Laju riset",
        "Riset kerajaan memakai 65–85% laju lama sesuai bagian kota yang memenuhi kebutuhan alat saat produksi. Kekurangan pangan dan risiko uji tetap berlaku.",
        ["tools", "food"],
      ],
    };
    const [title, body, refs] = info[id];
    const live = k
      ? {
          cash: `Pajak +${+k.tax} · Ekspor +${+k.exports} · Emas dan transfer ${+k.transfer} · Belanja −${+k.cost} · Impor −${+k.imports}`,
          food: `Panen ${+k.harvest} · Stok ${+k.food} · Kebutuhan ${+k.pop}/tahun`,
          exports: `Indeks ${((k.commerce ?? 0) * 100).toFixed(1)}% · Stabilitas ${+k.stability}/100`,
          pop: `${k.cities.length} permukiman · ${+k.pop} jiwa`,
          tools: `Total gudang negeri · ${k.cities.reduce((n, c) => n + (c.work?.tools ?? 0), 0)} alat`,
          boards: `Total gudang negeri · ${k.cities.reduce((n, c) => n + (c.work?.boards ?? 0), 0)} papan`,
        }
      : {};
    bubble.innerHTML =
      '<div class="tiphead"><b>' +
      title +
      '</b><button aria-label="Tutup penjelasan" data-dismiss>×</button></div><p>' +
      (live[id] ? "<strong>" + live[id] + "</strong><br>" : "") +
      body +
      "</p><div>" +
      (stack.length ? "<button data-back>‹ Kembali</button>" : "") +
      refs.map((r) => tip(r, info[r][0])).join("") +
      "</div><small>" +
      (locked ? "Disematkan · Esc untuk tutup" : "Klik untuk menyematkan") +
      "</small>";
    bubble.hidden = false;
    let a = anchor.getBoundingClientRect(),
      h = bubble.offsetHeight;
    bubble.style.left =
      a.left > bubble.offsetWidth + 18
        ? a.left - bubble.offsetWidth - 10 + "px"
        : Math.max(8, Math.min(innerWidth - bubble.offsetWidth - 8, a.left)) +
          "px";
    bubble.style.top =
      Math.max(
        8,
        Math.min(
          innerHeight - h - 8,
          a.bottom + 8 + h < innerHeight ? a.bottom + 8 : a.top - h - 8,
        ),
      ) + "px";
    if (a.left > bubble.offsetWidth + 18)
      bubble.style.top =
        Math.max(8, Math.min(innerHeight - h - 8, a.top - h / 2)) + "px";
    bubble.dataset.topic = id;
  }
  const delay = () => {
    clearTimeout(timer);
    if (!locked) timer = setTimeout(hide, 280);
  };
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || locked) return;
    const b = e.target.closest("[data-term]");
    if (bubble.contains(e.target)) {
      clearTimeout(timer);
      return;
    }
    if (b) {
      clearTimeout(timer);
      anchor = b;
      timer = setTimeout(() => {
        if (b.isConnected && b.matches(":hover") && !locked)
          draw(b.dataset.term);
      }, 220);
    }
  });
  document.addEventListener("pointerout", (e) => {
    if (e.target.closest("[data-term],#guide11")) delay();
  });
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest("[data-term]");
      if (b) {
        clearTimeout(timer);
        if (bubble.contains(b)) stack.push(bubble.dataset.topic);
        else {
          stack = [];
          anchor = b;
        }
        locked = true;
        draw(b.dataset.term);
      } else if (e.target.closest("[data-back]")) draw(stack.pop());
      else if (!bubble.contains(e.target) || e.target.closest("[data-dismiss]"))
        hide();
    },
    true,
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && !bubble.hidden) {
        hide();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  window.addEventListener("resize", hide);
}
export function statePanel(k) {
  const s = scores(k);
  return (
    "<h3>" +
    governments[k.government] +
    "</h3><p>" +
    perks[k.government] +
    "</p><h3>Riset pemerintahan</h3>" +
    governments
      .map(
        (g, i) =>
          "<p>" +
          (permitted(k, i) ? "Terbuka" : "Terkunci") +
          " · " +
          g +
          "<br><small>" +
          charters[i] +
          "</small></p>",
      )
      .join("") +
    "<p>" +
    "</p>" +
    tip(
      "exports",
      "Indeks ekspor · " + Math.floor(100 * (k.commerce ?? 0)) + "%",
    ) +
    "<p>Bobot pilihan pemerintahan terpusat</p>" +
    s
      .map(
        (n, i) =>
          '<div class="bar11">' +
          governments[i] +
          "<b>" +
          n +
          '</b><progress max="110" value="' +
          n +
          '"></progress></div>',
      )
      .join("") +
    "<p>Monarki diuntungkan oleh ibu kota dominan atau krisis. Dewan perlu tiga kota. Republik membutuhkan ekspor berkelanjutan dan armada. Pemerintahan yang masih memenuhi syarat bertahan kecuali pesaing unggul minimal 8 poin.</p><details><summary>Bandingkan lima pemerintahan</summary>" +
    perks.map((x) => "<p>" + x + "</p>").join("") +
    "</details>"
  );
}
export function ledger(w, k, esc, btn) {
  const city = (p) => {
    let c = k.cities.find((x) => x.pos === p);
    return c ? esc(c.name) : "Petak " + p;
  };
  const list = k.cities
    .map((c, i) => {
      const u = c.work;
      return (
        "<details " +
        (i ? "" : "open") +
        "><summary>" +
        esc(c.name) +
        " · " +
        (u ? orders[u.order] : "Menunggu produksi") +
        "</summary>" +
        (c.fauna
          ? "<p>Satwa liar " +
            c.fauna.wild +
            "/" +
            c.fauna.limit +
            " · Ternak " +
            c.fauna.herd +
            "<br>Diburu " +
            c.fauna.hunt +
            " · Dipotong " +
            c.fauna.meat +
            " · Pangan hewani +" +
            c.fauna.food +
            "</p>"
          : "") +
        (u
          ? '<div class="chain11"><div>Kayu × ' +
            u.cut +
            " → " +
            tip("boards", "Papan +" + u.cut * 2) +
            "</div><div>Papan × " +
            u.made +
            " + besi × " +
            u.iron +
            " + batu × " +
            2 * (u.made - u.iron) +
            " → " +
            tip("tools", "Alat +" + u.made) +
            "</div><div>Papan + alat + garam → " +
            tip("trade", "Barang +" + u.craft) +
            "</div></div><p>Stok akhir · " +
            u.boards +
            " papan · " +
            u.tools +
            " alat<br>Alat terpakai " +
            u.used +
            " / " +
            u.need +
            " · " +
            (u.used < u.need ? "Kekurangan alat" : "Terpenuhi") +
            "<br>Masuk " +
            u.inbound +
            " · Keluar " +
            u.outbound +
            " unit</p>"
          : "<p>Jalankan satu tahun untuk melihat hasil.</p>") +
        btn("district" + k.id + "_" + i, "Buka provinsi") +
        "</details>"
      );
    })
    .join("");
  return (
    '<div class="grid10">' +
    btn("economy", "Neraca") +
    btn("market", "Pasar dunia") +
    "</div><p>Tahun " +
    w.year +
    " · " +
    tip("science", "Riset") +
    " " +
    tip("freight", "Distribusi") +
    "</p>" +
    list +
    "<h3>Berangkat antarkota</h3>" +
    ((k.freight || [])
      .map(
        ([a, b, j, n]) =>
          '<div class="cargo11">' +
          city(a) +
          " → " +
          city(b) +
          "<br><b>" +
          n +
          " " +
          logNames[j] +
          "</b></div>",
      )
      .join("") || "Tidak ada pengiriman internal.") +
    btn("k" + k.id, "Profil negeri")
  );
}
