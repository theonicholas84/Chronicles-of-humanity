import { arms } from "./heraldry.js";
import { applyDraft } from "./identity.js";
import { talent, traits as roles } from "./defense.js";
import { minds } from "./dynasty.js";
import { traits } from "./ai.js";
import { titles } from "./realms.js";
import { eras } from "./generator.js";

const tabs = [
  "Negeri",
  "Provinsi",
  "Etnis & iman",
  "Wangsa",
  "Tokoh",
  "Ekonomi",
  "Diplomasi",
  "Riset",
];
export function studio(w, initial, esc, commit) {
  const d = structuredClone(w),
    el = document.createElement("dialog");
  el.className = "studio";
  document.body.append(el);
  let selected = d.ks[initial]?.end ? d.ks.findIndex((k) => !k.end) : initial,
    tab = 0,
    person = -1;
  el.innerHTML =
    '<form><div class="mast"><div><small>TAHUN ' +
    w.year +
    '　 /　 V0.10</small><h2>Editor dunia</h2></div><select aria-label="Pilih kerajaan" id="pickRealm"></select></div><div class="chapters">' +
    tabs
      .map(
        (s, i) =>
          '<button type="button" data-chapter="' + i + '">' + s + "</button>",
      )
      .join("") +
    '</div><div class="sheet"></div><div class="apply"><span role="alert"></span><button type="button" id="cancelEdit">Batal</button><button class="gold" id="saveEdit">Simpan perubahan</button></div></form>';
  const $ = (s) => el.querySelector(s),
    sheet = $(".sheet"),
    err = $("[role=alert]");
  let bindings = [];
  const weights = d.ks.map((k) => k.groups.map((v) => Math.round(v * 1000)));
  const original = structuredClone(weights);
  const choices = (arr, n) =>
    arr
      .map(
        (s, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === n ? "selected" : "") +
          ">" +
          esc(s) +
          "</option>",
      )
      .join("");
  function field(title, obj, key, id, opts = null) {
    let value = obj[key],
      input;
    if (Array.isArray(opts))
      input = '<select id="' + id + '">' + choices(opts, value) + "</select>";
    else
      input =
        '<input required id="' +
        id +
        '" value="' +
        esc(value) +
        '" ' +
        (opts === "color"
          ? 'type="color"'
          : opts
            ? 'type="number" min="' + opts.min + '" max="' + opts.max + '"'
            : 'maxlength="36" autocomplete="off"') +
        ">";
    bindings.push([obj, key, id, !!opts && opts !== "color"]);
    return "<label>" + esc(title) + input + "</label>";
  }
  function pull() {
    if (!$("form").reportValidity()) return false;
    for (let [obj, key, id, numeric] of bindings) {
      let input = $("#" + id),
        v = input.value.trim();
      if (!v) {
        input.focus();
        err.textContent = "Nama tidak boleh kosong.";
        return false;
      }
      obj[key] = numeric ? Number(v) : v;
    }
    err.textContent = "";
    return true;
  }
  function draw() {
    let k = d.ks[selected],
      names = d.names;
    bindings = [];
    $("#pickRealm").innerHTML = choices(
      d.ks.map((x) => x.name),
      selected,
    );
    d.ks.forEach((k) => ($("#pickRealm").options[k.id].disabled = !!k.end));
    el.querySelectorAll("[data-chapter]").forEach((x, i) =>
      x.classList.toggle("on", i === tab),
    );
    let html = "";
    const limit = (max = 100, min = 0) => ({ min, max });
    if (tab === 0) {
      html =
        '<div class="portrait">' +
        arms(k) +
        "<div><small>IDENTITAS KERAJAAN</small><h3>" +
        esc(k.name) +
        "</h3></div></div>" +
        field("Dunia", d, "name", "worldName") +
        field("Kerajaan", k, "name", "realmName") +
        field("Warna wilayah", k, "color", "realmColor", "color") +
        field("Motif perisai", k, "sign", "realmSign", [
          "Pohon",
          "Sayap",
          "Benteng",
          "Permata",
          "Mahkota",
          "Matahari",
        ]) +
        field("Watak negeri", k, "trait", "realmTrait", traits) +
        field(
          "Etnis dominan",
          k,
          "culture",
          "realmCulture",
          names.cultures.slice(0, d.ks.length),
        ) +
        field(
          "Kepercayaan",
          k,
          "faith",
          "realmFaith",
          names.faiths.slice(0, d.ks.length),
        ) +
        "<p>Identitas dominan menentukan pengetahuan budaya yang digunakan. Untuk mengganti nama kelompok di seluruh dunia, buka Etnis & iman. Nama ibu kota diatur di Provinsi.</p>";
    } else if (tab === 1) {
      html = k.cities
        .map(
          (c, i) =>
            "<h3>" +
            (i ? "Provinsi " + (i + 1) : "Ibu kota") +
            "</h3>" +
            field("Provinsi", c, "province", "provinceName" + i) +
            field("Kota", c, "name", "cityName" + i) +
            field("Loyalitas", c, "loyalty", "loyalty" + i, limit()) +
            field("Bangunan khusus", c, "works", "works" + i, [
              "Tanpa proyek",
              ...titles.slice(1),
            ]),
        )
        .join("");
    } else if (tab === 2) {
      html =
        "<p>Nama bersama berlaku di semua kerajaan dalam dunia ini, termasuk kelompok yang sedang tidak dominan.</p>";
      for (let [group, label] of [
        ["cultures", "Etnis"],
        ["faiths", "Kepercayaan"],
      ]) {
        html +=
          "<h3>" +
          label +
          "</h3>" +
          names[group]
            .map(
              (_, i) =>
                field(label + " " + (i + 1), names[group], i, group + i) +
                (group === "cultures"
                  ? field("Warna atap", d.roofs, i, "roof" + i, "color")
                  : ""),
            )
            .join("");
      }
      html +=
        "<h3>Komposisi " +
        esc(k.name) +
        "</h3><p>Bobot relatif dihitung ulang sebagai proporsi saat disimpan. Contoh 3 dan 1 menjadi 75% dan 25%. Etnis dominan dipilih terpisah di Negeri.</p>" +
        weights[selected]
          .map((v, i) =>
            field(names.cultures[i], weights[selected], i, "share" + i, {
              min: 0,
              max: 10000,
            }),
          )
          .join("");
    } else if (tab === 3) {
      html =
        "<p>Nama wangsa juga berubah pada silsilah dan profil anggota keluarga di kerajaan lain.</p>" +
        names.houses
          .map((_, i) =>
            field("Wangsa " + (i + 1), names.houses, i, "house" + i),
          )
          .join("");
    } else if (tab === 4) {
      if (person < 0) person = k.line.length - 1;
      let p = k.line[person];
      p.talent ??= talent(p);
      html =
        '<label>Generasi<select id="gen">' +
        choices(
          k.line.map((x) => x.name + " · " + x.start),
          person,
        ) +
        "</select></label>" +
        field("Penguasa", p, "name", "rulerName") +
        field("Wangsa", p, "house", "rulerHouse", names.houses) +
        field("Kepribadian", p, "mind", "rulerMind", minds) +
        field("Sifat strategis", p, "talent", "talent", roles);
      if (p.spouse) html += field("Pasangan", p.spouse, "name", "partner");
      if (p.heir) {
        if (k.line[person + 1]?.parent === person)
          html +=
            "<p>Pewaris sudah naik takhta. Pilih generasi berikutnya untuk mengubah namanya.</p>";
        else
          html +=
            field("Pewaris", p.heir, "name", "heirName") +
            field("Watak pewaris", p.heir, "mind", "heirMind", minds);
      }
    } else if (tab === 5) {
      html =
        field("Penduduk", k, "pop", "population", limit(100000, 12)) +
        field("Cadangan pangan", k, "food", "foodStock", limit(500000)) +
        field("Kas", k, "cash", "treasury", limit(1000000)) +
        field("Stabilitas", k, "stability", "stability", limit(100, 15)) +
        "<p>Perubahan langsung mengubah kondisi awal langkah berikutnya. Kapasitas panen dan kebutuhan penduduk tetap berlaku.</p>";
    } else if (tab === 6) {
      html =
        "<p>Skor kepercayaan dua arah berkisar dari −100 hingga 100. Perjanjian aktif tetap berlaku sampai habis.</p>";
      for (let l of d.links)
        if (l.a === selected || l.b === selected) {
          let other = l.a === selected ? l.b : l.a;
          if (d.ks[other].end) continue;
          html += field(
            d.ks[other].name,
            l,
            "trust",
            "trust" + other,
            limit(100, -100),
          );
        }
    } else {
      const folk = d.peoples[k.culture];
      const research = (t, id, label) =>
        "<h3>" +
        esc(label) +
        '</h3><label>Atur tingkat<select id="' +
        id +
        '">' +
        choices(["Pertahankan progres", ...eras.slice(0, d.cap + 1)], 0) +
        "</select></label><small>Kemajuan cabang · " +
        t.points.map((x) => x.toFixed(2)).join(" / ") +
        "</small>";
      html =
        research(k.stateTech, "nationTech", k.name) +
        research(folk, "folkTech", names.cultures[k.culture]) +
        "<p>Kedua cabang diatur ke era pilihan. Menurunkan era menghapus progres di atasnya. Riset etnis berlaku untuk semua negeri yang berbagi budaya tersebut. Batas dunia tetap berlaku.</p>";
    }
    sheet.innerHTML = html;
    sheet.scrollTop = 0;
    if (tab === 0) {
      const preview = () => {
        $(".portrait img").outerHTML = arms({
          ...k,
          color: $("#realmColor").value,
          sign: +$("#realmSign").value,
        });
        $(".portrait h3").textContent = $("#realmName").value;
        $("#pickRealm").options[selected].textContent = $("#realmName").value;
      };
      for (let id of ["realmColor", "realmSign", "realmName"])
        $("#" + id).oninput = preview;
    }
    if (tab === 4)
      $("#gen").onchange = (e) => {
        if (!pull()) {
          e.target.value = person;
          return;
        }
        person = +e.target.value;
        draw();
      };
    if (tab === 7)
      for (let [id, t] of [
        ["nationTech", k.stateTech],
        ["folkTech", d.peoples[k.culture]],
      ]) {
        $("#" + id).onchange = (e) => {
          let n = Number(e.target.value) - 1;
          if (n < 0) return;
          for (let key in t.marks)
            if (Number(key) % 12 >= 2 * n) delete t.marks[key];
          t.points = [n, n];
          t.dates = t.dates.map((row) =>
            row.map((v, i) => (i < n ? (v ?? -3) : null)),
          );
          if (id === "nationTech") k.tech = n;
          draw();
        };
      }
  }
  $("#pickRealm").onchange = (e) => {
    if (!pull()) {
      e.target.value = selected;
      return;
    }
    selected = +e.target.value;
    person = -1;
    draw();
  };
  for (let b of el.querySelectorAll("[data-chapter]"))
    b.onclick = () => {
      if (pull()) {
        tab = +b.dataset.chapter;
        draw();
        b.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    };
  $("#cancelEdit").onclick = () => el.close();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    if (!pull()) return;
    try {
      for (let [i, row] of weights.entries())
        if (row.some((v, j) => v !== original[i][j])) {
          let sum = row.reduce((a, b) => a + b, 0);
          if (!sum)
            throw Error("Isi minimal satu bobot etnis di " + d.ks[i].name);
          d.ks[i].groups = row.map((v) => v / sum);
        } else d.ks[i].groups = w.ks[i].groups.slice();
      let next = applyDraft(w, d);
      commit(next, selected);
      el.close();
    } catch (ex) {
      err.textContent =
        ex.name === "QuotaExceededError"
          ? "Penyimpanan penuh. Ekspor dunia terlebih dahulu."
          : ex.message;
    }
  };
  el.onclose = () => el.remove();
  draw();
  el.showModal();
}
