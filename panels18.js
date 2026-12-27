import {summary} from "./timber.js";
import {item22} from './goods22.js'
import {
  fields,
  names,
  buildings18,
  modeNames,
  need18,
  tier,
  capacity,
  storehouse,
  allowed,
} from "./arsenal18.js";
import { goods } from "./economy.js";
import { eras } from "./generator.js";
import { structure } from "./parade.js";
export const badges = ["🌾", "🪵", "🪨", "⛓️", "🧂", "📦"];
export function depotPanel(k, esc, btn) {
  const d = storehouse(k);
  return (
    summary(k)+'<div class="store18"><div class="caption18">🏰 ' +
    esc(k.cities[0].name) +
    " · " +
    (tier(k, 2) ? buildings18[2][tier(k, 2) - 1] : "Persediaan istana") +
    '</div><div class="policy18">' +
    modeNames
      .map((s, i) => btn("ration18_" + i, s, d.mode === i ? "gold" : ""))
      .join("") +
    "</div><small>Target isi " +
    [25, 65, 100][d.mode] +
    '% · Prioritas kebutuhan kota sebelum penimbunan</small><div class="bins18">' +
    goods
      .map((name, i) => {
        const amount = d.goods[i],
          max = capacity(k, i),
          change = d.flow[i];
        return (
          "<div><b>" +
          item22(name) +
          " " +
          name +
          "</b><strong>" +
          amount +
          " / " +
          max +
          '</strong><progress max="' +
          max +
          '" value="' +
          amount +
          '"></progress><small>Δ ' +
          (change > 0 ? "+" : "") +
          change +
          " · Kota " +
          k.cities.reduce((s, c) => s + c.stock[i], 0) +
          "</small></div>"
        );
      })
      .join("") +
    '</div><div class="caption18">⚔ Senjata ' +
    d.weapons +
    " / 120 · Produksi +" +
    d.forged +
    "<br><small>" +
    (tier(k, 3) < 3
      ? "Perlu Pandai senjata"
      : "1 papan + 1 alat + 1 besi per senjata") +
    '</small></div><div class="grid10">' +
    btn("applied18", "🛡 Riset terapan") +
    btn("defense" + k.id, "⚔ Tentara") +
    btn("supply" + k.id, "🚚 Pasokan") +
    btn("vecon", "‹ Ekonomi") +
    "</div></div>"
  );
}
function picture(j, n, color) {
  let svg = "";
  structure(
    (c, x, y, w, h) =>
      (svg +=
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="' +
        h +
        '" fill="' +
        c +
        '"/>'),
    j,
    n,
    0,
    color,
  );
  return (
    '<svg viewBox="-9 -19 18 24" shape-rendering="crispEdges">' + svg + "</svg>"
  );
}
const effects = [
  "Pertahanan +4,5%",
  "Serangan +4,5%",
  "Kapasitas +50 pangan dan +10 tiap barang",
  "Kapasitas bengkel +1",
];
export function extend(root, w, picker, nodes, esc, store, initial = false) {
  let field = 0;
  root.insertAdjacentHTML(
    "afterbegin",
    '<div class="switch18"><button data-basics>📜 Dasar · 72</button><button data-applied>⚔ Terapan · 24</button></div>',
  );
  root.insertAdjacentHTML("beforeend", '<div class="extra18"></div>');
  const box = root.querySelector(".extra18");
  function paint() {
    const k = w.ks[+picker.value];
    if (!k) return;
    const progress = k.tech18?.[field] ?? 0,
      lv = tier(k, field),
      focused = k.focus18 === field;
    box.innerHTML =
      '<div class="fields18">' +
      fields
        .map(
          (f, i) =>
            '<button data-field="' +
            i +
            '" class="' +
            (i === field ? "gold" : "") +
            '">' +
            f +
            " · " +
            tier(k, i) +
            "/6</button>",
        )
        .join("") +
      '</div><div class="head18"><b>' +
      esc(k.name) +
      " · " +
      (k.tech18 ?? []).reduce((s, p) => s + Math.floor(p / 100), 0) +
      "/24</b><button data-focus " +
      (lv === 6 && !focused ? "disabled" : "") +
      ">" +
      (focused ? "✓ Prioritas aktif" : lv === 6 ? "Tuntas" : "Prioritaskan") +
      '</button></div><div class="cards18">' +
      names[field]
        .map((label, n) => {
          const req = nodes[need18(field, n)],
            done = lv > n,
            ready = allowed(w, k, field, n);
          const state = done
            ? "✓ Dikuasai"
            : n >= w.cap
              ? "Batas era"
              : n > lv
                ? "🔒 " + names[field][n - 1]
                : ready
                  ? "🔬 Riset " + (progress % 100) + "%"
                  : "🔒 " + req.label;
          return (
            '<div class="' +
            (done ? "owned" : ready ? "open" : "") +
            '">' +
            picture(field, n, k.color) +
            "<small>" +
            eras[n + 1] +
            "</small><b>" +
            label +
            "</b><span>" +
            state +
            "</span><p>" +
            buildings18[field][n] +
            " · " +
            effects[field] +
            (field === 3 && n === 2 ? " · Buka senjata" : "") +
            '</p><button data-go="' +
            req.id +
            '">Perlu ' +
            req.label +
            " ›</button></div>"
          );
        })
        .join("") +
      "</div>";
    box.querySelectorAll("[data-field]").forEach(
      (b) =>
        (b.onclick = () => {
          field = +b.dataset.field;
          paint();
        }),
    );
    box.querySelector("[data-focus]").onclick = () => {
      k.focus18 = focused ? -1 : field;
      store();
      paint();
    };
  }
  function mode(on) {
    root.classList.toggle("extraMode", on);
    root.querySelector("[data-basics]").classList.toggle("gold", !on);
    root.querySelector("[data-applied]").classList.toggle("gold", on);
    picker.options[0].disabled = on;
    if (on) {
      if (+picker.value < 0) {
        picker.value = w.ks.find((k) => !k.end).id;
        picker.onchange();
      }
      paint();
    }
  }
  root.querySelector("[data-applied]").onclick = () => mode(true);
  root.querySelector("[data-basics]").onclick = () => mode(false);
  box.onclick = (e) => {
    if (e.target.closest("[data-go]")) mode(false);
  };
  picker.addEventListener("change", () => {
    if (root.classList.contains("extraMode")) paint();
  });
  mode(initial);
}
