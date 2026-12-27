import {ticker as ticker24} from "./intrigue.js";
import {seedCamp} from "./frontier23.js"
import {item22} from './goods22.js'
import {gallery22} from './gallery22.js'
import {advisor,treasury} from './assembly.js'
import {fresh} from './council.js'
import {ports,agendas} from "./maritime.js"
import {report19,district19} from './frontier.js'
import {grove,sky,weather} from './seasons.js'
let districtIndex19=0,tool19=''
import { army, coinage, tradeReady, specialties } from "./living17.js";
import { retire } from "./politics.js";
import { treaties, kinship, successionClaim, offer, sign, cancel, relation16, peaceOffer, negotiatePeace, unionOffer } from "./diplomacy16.js";
import { important, provinceMode } from "./province14.js";

import { clock } from "./freight.js";

import { help, tip, statePanel, ledger } from "./guides.js";
import { linked } from "./roads.js";

import { portrait, panorama } from "./pixel.js";
import { talent, forts, unlocked, causes, claim, declare } from "./defense.js";
import { paths } from "./technology.js";
import { sync, active, governments, goods } from "./economy.js";
import { studio } from "./studio.js";

import { moon } from "./moon.js";
import { icon } from "./ornament.js";


import { record } from "./technology.js";
import { controls } from "./play.js";
import { arms } from "./heraldry.js";
import { establish, startEra, provinceIndex } from "./realms.js";
import { atlasUI } from "./atlas-ui.js";
import { edit } from "./editor.js";
import { crown, houses, cultures, faiths, minds } from "./dynasty.js";
import { layers } from "./routes.js";
import { status, cityPop, rank, pair, provinceRequirement } from "./kingdoms.js";

import { generate, eras, maps, colors } from "./generator.js";
import { step, favor } from "./simulation.js";
import { total, log } from "./history.js";
import { traits, survey } from "./ai.js";
import { atlas, draw } from "./renderer.js";

import { erase, save, library, decode } from "./save.js";
import { ranking, categories, areas, plots, related } from "./watch.js";

import { toolbar, chronicle, bindSheet } from "./court13.js";



import {worldTree} from "./world-tree.js"
import {depotPanel} from "./panels18.js"
import {storehouse} from "./arsenal18.js"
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
  peek();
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
  let s = Math.min(innerWidth, innerHeight - 140) / ((w?.size23??96)+2);
  cam = { s, x: (innerWidth - 96 * s) / 2, y: (innerHeight - 96 * s) / 2 };
}
function resize() {
  canvas.width = w ? innerWidth : Math.round((300 * innerWidth) / innerHeight);
  canvas.height = w ? innerHeight : 300;
  fit();
}
onresize = resize;
function menu() {
  ui.classList.remove("clean22");
  peek();
  w = null;
  close();
  resize();
  ui.innerHTML =
    '<section class="citadel"><div class="folio"><small>✦　FIRST FIRES　 /　 V0.23</small><h1>Chronicles<span>of Humanity</span></h1><div class="rule">◆</div>' +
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
      options("count", [1,2,3,4,5,6,7,8],0)+'</label><label>Ukuran aktif'+options('size23',['48 × 48','72 × 72','96 × 96'],1)+'</label><label>Agresivitas AI'+options('aggr23',['Rendah','Seimbang','Tinggi'],1)+'</label><label><input id="settle23" type="checkbox" checked> Perantau mendirikan negeri baru'  +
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
      Math.min(6, 1 + Number($("#count").value)),[48,72,96][+$("#size23").value],
    );
    for (let j = 6; j < 1 + Number($("#count").value); j++) {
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
    preview.ks.forEach(seedCamp);
    const a=document.createElement("canvas"),offset=-5*(96-preview.size23)
    a.width=a.height=preview.size23*10
    draw(a.getContext("2d"), preview, atlas(preview), { s: 10, x:offset, y:offset }, 0, false);
    $("#preview").replaceChildren(
      a,
      document.createTextNode(
        preview.size23+" × "+preview.size23+" · " + preview.ks.map((k) => k.name).join(" · "),
      ),
    );
    let world = preview;
    edit(a, world, () => {
      let view = atlas({ ...world });
      draw(a.getContext("2d"), world, view, { s: 10, x:offset, y:offset }, 0, false);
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
    for (let [id, v] of Object.entries({ type, count:count+3, begin, cap }))
      $("#" + id).value = v;
    $("#war").checked = war;
    $("#trade").checked = trade;
    refresh();
  };
  panel.onchange = (e) => {
    if (e.target.id !== "scenario" && $("#scenario")) $("#scenario").value = "";
  };
  for (let id of ["seed", "type", "count","size23"]) $("#" + id).oninput = refresh;
  $("#begin").onchange = () => {
    $("#cap").value = Math.max(+$("#cap").value, +$("#begin").value);
  };
  $("#cap").onchange = () => {
    $("#begin").value = Math.min(+$("#cap").value, +$("#begin").value);
  };
  refresh();
}
function configure(o) {
  if($("#aggr23"))o.aggression23=+$("#aggr23").value;
  if($("#settle23"))o.settle23=$("#settle23").checked;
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
 ui.classList.remove("clean22");tool19="";districtIndex19=0;
  lastToast = -Infinity;
  rival = -1;
  w = o;
  if(!w.size23){w.size23=96;w.settle23??=false;w.aggression23??=1}
  control.reset();
  layer = 0;
  key = id;
  speed = 1;
  acc = 0;
  close();
  resize();
  if(w.year===0&&w.ks.length===1)focusPlace(w.ks[0].pos,true);
  tile = atlas(w, layer !== 1, provinceMode(layer, cam.s) ? 10 : layer);
  ui.innerHTML =
    "<header><div></div>" +
    [0, 1, 3, 10]
      .map((n) =>
        btn("s" + n, n ? n + "×" : "II", "", n ? "Kecepatan waktu · 1× = 2 detik per tahun" : "Jeda"),
      )
      .join("") +
    '</header><div class="zoom">' +
    btn("plus", "+") +
    btn("minus", "−") +

    btn("fit", icon("fit"), "", "Pusatkan peta") +
    btn("clean22",'<svg viewBox="0 0 16 16" width="24" height="24" shape-rendering="crispEdges"><path fill="#e3f8f0" d="M1 6h2V4h3V3h4v1h3v2h2v4h-2v2h-3v1H6v-1H3v-2H1z"/><path fill="#48bdba" d="M5 5h6v6H5z"/><path fill="#20263d" d="M7 6h3v4H6V8h1z"/></svg>',"", "Sembunyikan atau tampilkan antarmuka") +
    '</div><div class="banners"></div><nav>' +
    toolbar() +
    "</nav>";
  hud();
  store();
}
function hud() {
  ticker24(w,ui);
  $("header div").innerHTML =
    "<b>" +
    esc(w.name.slice(0, 16)) +
    " · Tahun " +
    w.year +
    "</b><span>" +
    total(w).toLocaleString("id") +
    " jiwa · " +
    active(w).length +
    " negeri · " + sky[weather(w)].split(" ·")[0]+" · "+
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
    el.classList.toggle("watch12", w.watch === i);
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
let lastToast = -Infinity;
let provincePage16=0, dipPage16=0, partner16=-1, chart16=0;
let tab12 = "home",
  metric = 0,
  rival = -1,
  renderedAt = 0;
const floating = document.createElement("div");
floating.id = "peek12";
floating.hidden = true;
document.body.append(floating);
let mouse;
function peek(e) {
  if(ui.classList.contains("clean22"))e=undefined;
  mouse = e;
  floating.hidden = true;
  if (!w || !e || e.pointerType !== "mouse" || e.buttons) return;
  const x = Math.floor((e.clientX - cam.x) / cam.s),
    y = Math.floor((e.clientY - cam.y) / cam.s);
  if (x < 0 || y < 0 || x > 95 || y > 95) return;
  const k = w.ks[w.owner[y * 96 + x]];
  if (!k || k.end) return;
  floating.innerHTML =
    arms(k) +
    "<b>" +
    (provinceMode(layer, cam.s)
      ? esc(k.cities[provinceIndex(k, y * 96 + x)].province) + " · "
      : "") +
    esc(k.name) +
    "</b><br>" +
    esc(crown(k).name) +
    " · " +
    k.pop.toLocaleString("id") +
    " jiwa";
  floating.hidden = false;
  floating.style.left =
    Math.max(
      4,
      Math.min(innerWidth - floating.offsetWidth - 5, e.clientX + 15),
    ) + "px";
  floating.style.top =
    (e.clientY + floating.offsetHeight + 20 > innerHeight
      ? e.clientY - floating.offsetHeight - 10
      : e.clientY + 16) + "px";
}
canvas.onpointerleave = () => peek();
function focusPlace(pos, front) {
  const s = (cam.s = Math.max(front ? 56 : 30, cam.s));
  cam.x = innerWidth / 2 - ((pos % 96) + 0.5) * s;
  cam.y = innerHeight * 0.5 - (Math.floor(pos / 96) + 0.5) * s;
}
function openLive(tab) {
 const retain=panel.classList.contains("inspector16")&&!panel.classList.contains("mini13")&&!panel.hidden;
  tab12 = tab;
  const k = w.ks[selected];
  show(
    tab === "rank" ? "Peringkat dunia" : arms(k) + esc(k.name),
    '<div id="stream12"></div>',
  );
  panel.className = "live12 " + (tab === "rank" ? "" : "realm13 inspector16 " + "pixel16");
  if (tab !== "rank") {
    panel.insertAdjacentHTML(
      "afterbegin",
      '<button class="grip13" aria-label="Ubah tinggi profil"></button>',
    );
    bindSheet(panel, tab === "home"&&!retain);
  }
  updateLive();
}
function detail(i,idx=0) {
  districtIndex19=idx;
  if (!w.ks[i] || w.ks[i].end) return actions.archive();
  selected = i; provincePage16=0; dipPage16=0; partner16=-1;
  openLive("home");
}
function patch12(a, b) {
  if (a.isEqualNode(b)) return;
  if (a.nodeName !== b.nodeName) {
    a.replaceWith(b.cloneNode(true));
    return;
  }
  if (a.nodeType === 3) {
    a.data = b.data;
    return;
  }
  for (const attr of [...a.attributes])
    if (!b.hasAttribute(attr.name)) a.removeAttribute(attr.name);
  for (const attr of b.attributes)
    if (a.getAttribute(attr.name) !== attr.value)
      a.setAttribute(attr.name, attr.value);
  while (a.childNodes.length > b.childNodes.length) a.lastChild.remove();
  Array.from(b.childNodes).forEach((n, i) =>
    a.childNodes[i] ? patch12(a.childNodes[i], n) : a.append(n.cloneNode(true)),
  );
}
function updateLive() {
  const root = $("#stream12");
  if (!root || panel.hidden || !w) return;
  const k = w.ks[selected],
    watch = w.watch ?? -1;
  const group = (arr) =>
    '<div class="tabs12">' +
    arr.map(([a, label, on]) => btn(a, label, on ? "chosen" : "")).join("") +
    "</div>";
  let body = "";
  if (tab12 === "rank") {
    const sorted = ranking(w, metric);
    body =
      group(categories.map((s, i) => ["rk" + i, s, i === metric])) +
      "<small>" +
      [
        "Jiwa",
        "Petak yang dikuasai",
        "Pajak + ekspor · koin per tahun",
        "Indeks kemajuan era",
      ][metric] +
      " · Tahun " +
      w.year +
      "</small>" +
      sorted
        .map(({ k, value }, j) =>
          btn(
            "k" + k.id,
            "<em>" +
              (j + 1) +
              "</em>" +
              arms(k) +
              esc(k.name) +
              "<b>" +
              (metric === 3 ? value.toFixed(2) : value.toLocaleString("id")) +
              "</b>",
            "place12",
          ),
        )
        .join("") +
      btn("realms", "Semua negeri");
  } else if (!k || k.end) {
    return actions.archive();
  } else {
    const p = crown(k),
      i = k.id,
      land = areas(w);
    const sections = [
      ["vhome","🏰","Negeri","home"],["vline","👑","Masyarakat","line"],
      ["vecon","💰","Ekonomi","econ"],["vdip","🤝","Diplomasi","dip"],
      ["vhistory","📜","Sejarah","history"]
    ];
    const selectedTab = ["plot","pair"].includes(tab12)?"history":tab12;
    body='<nav class="section16" aria-label="Bagian profil">'+sections.map(([action,icon,label,tab])=>
      btn(action,'<span>'+icon+'</span><small>'+label+'</small>',selectedTab===tab?"chosen":"",label)
    ).join("")+'</nav><div class="miniSummary17"><b>'+esc(k.name)+'</b><span>Jiwa '+k.pop+' · Tentara '+army(k).active+' · Kas '+k.cash+'</span><small>Tarik panel ke atas untuk detail</small></div>';
    if (tab12 === "home") {
      const di=Math.min(districtIndex19,k.cities.length-1);body+=district19(w,k,k.cities[di],btn,esc,di)+advisor(k,btn,esc);
      const war = w.links.find((l) => l.war && (l.a === i || l.b === i)),
        evt = w.events.find((e) => related(e, i));
      const stats = [
        ["pop", "Jiwa", k.pop],
        ["cash", "Kas", k.cash],
        ["food", "Pangan", k.food],
        ["stability", "Stabilitas", k.stability + "%"],
      ];
      body +=
        '<div class="court13"><div class="flag13" style="--banner:' +
        k.color +
        '">' +
        arms(k) +
        btn("vline", portrait(k, p, k.age, esc), "royal13") +
        '</div><div class="facts13"><b>' +
        governments[k.government] +
        "</b><small>" +
        eras[Math.floor(k.tech)] +
        "</small>" +
        stats
          .map(([a, l, n]) =>
            tip(
              a,
              "<span>" +
                l +
                "</span><strong>" +
                n.toLocaleString("id") +
                "</strong>",
            ),
          )
          .join("") +
        "<small>" +
        esc(w.names.faiths[k.faith]) +
        " · " +
        esc(w.names.cultures[k.culture]) +
        "</small></div></div>" +
        group([
          ["track12", watch === i ? "Berhenti ikuti" : "Ikuti", watch === i],
          ["loc12", "Pusatkan"],
          ["manage12", "Kelola ›"],
        ]) +
        '<div class="overview16"><span>Usia negeri <b>'+Math.max(0,w.year-k.born)+' th</b></span>'+
        '<span>Wilayah <b>'+land[i]+' petak</b></span>'+
        '<span>Tentara aktif <b>'+army(k).active+'</b></span>'+
        '<span>Cadangan <b>'+army(k).reserve+'</b></span>'+
        '<span>Ibu kota <b>'+esc(k.cities[0].name)+'</b></span>'+
        '<span>Perjanjian <b>'+w.links.filter(l=>(l.a===i||l.b===i)&&(l.pact>w.year||l.nap>w.year||l.accord>w.year)).length+'</b></span></div>'+
        '<div class="head16"><b>Provinsi · '+k.cities.length+'/'+provinceRequirement(k).capacity+'</b>'+
        (k.cities.length>4?btn("pprev16","‹")+btn("pnext16","›"):"")+'</div>'+
        '<div class="provinceList16">'+k.cities.slice((provincePage16%Math.ceil(k.cities.length/4))*4,(provincePage16%Math.ceil(k.cities.length/4))*4+4).map(c=>
          btn("district"+i+"_"+k.cities.indexOf(c),
           '<span>'+(c===k.cities[0]?"♛ ":"")+esc(c.province)+'</span><b>'+c.people+'</b><small>'+c.loyalty+'% loyal</small>','provinceRow16')
        ).join("")+'</div>'+
        (war
          ? btn(
              "front12",
              "Lihat medan perang · " + esc(w.ks[war.a + war.b - i].name),
              "danger12",
            )
          : "") +
        (evt
          ? btn(
              "local",
              "<small>Tahun " +
                evt[0] +
                " · Kronik ›</small><br>" +
                esc(evt[2]),
              "news12",
            )
          : "");
    } else if (tab12 === "line") {
      body+=advisor(k,btn,esc);
      body +=
        '<div class="regent13" style="--banner:' +
        k.color +
        '">' +
        portrait(k, p, k.age, esc) +
        "</div>" +
        "<p>" +
        minds[p.mind] +
        " · Memerintah sejak " +
        p.start +
        "<br>" +
        esc(w.names.cultures[k.culture]) +
        " · " +
        esc(w.names.faiths[k.faith]) +
        "</p>" +
        group([
          ["bio" + (k.line.length - 1), "Biografi"],
          ["royal", "Wangsa ›"],
          ["state"+i, "Pemerintahan"]
        ]) +
        "<h3>" +
        esc(w.names.houses[p.house]) +
        "</h3><p>Pasangan · " +
        (p.spouse ? esc(p.spouse.name) : "—") +
        "<br>Pewaris · " +
        (p.heir ? esc(p.heir.name) : "—") +
        "</p><small>Urutan penguasa terbaru</small>" +
        k.line
          .slice(-5)
          .reverse()
          .map((r, j) =>
            btn(
              "bio" + (k.line.length - 1 - j),
              r.start +
                " · " +
                esc(r.name) +
                " · " +
                esc(w.names.houses[r.house]),
            ),
          )
          .join("");
    } else if (tab12 === "econ") {
      const income=k.tax+k.exports+k.transfer, spend=k.cost+k.imports;
      body += advisor(k,btn,esc)+'<p>Strategi · '+(w.ruler===k.id?k.plan:agendas[k.ai21??0])+'</p><div class="grid10">'+btn('depot18','📦 Gudang kerajaan','gold')+btn('ports21','⚓ Pelabuhan & kapal')+'</div><h3>Ekonomi negeri</h3><div class="overview16">'+
        [['Kas',k.cash],['Pemasukan',income],['Pengeluaran',spend],['Saldo',income-spend],
        ['Panen',k.harvest],['Pangan',k.food]].map(([l,v])=>'<span>'+l+'<b>'+v+'</b></span>').join("")+'</div>'+
        '<div class="living17"><b>'+ (coinage(k)?"Mata uang aktif":"Nilai tukar tercatat · belum ada mata uang")+'</b><small>'+ (tradeReady(k)?"Perdagangan luar negeri terbuka":"Riset Jejak kafilah diperlukan")+'</small></div>'+
        '<div class="overview16">'+specialties.map((name,j)=>'<span>'+name+'<b>'+k.cities.filter(c=>(c.living17?.kind??0)===j).length+' kota</b></span>').join("")+'</div>'+
        '<div class="grid10">'+btn("supply"+i,"Pasokan & fauna")+btn("economy","Kota & ekonomi")+
        btn("market","Pasar & kargo")+btn("tree","Riset teknologi")+btn("network"+i,"Jaringan jalan")+
        btn("manage12","Pembangunan")+'</div>';
    } else if(tab12==="dip"){
      const links=w.links.filter(l=>[l.a,l.b].includes(i) && !w.ks[l.a+l.b-i].end);
      const can=w.ruler===i || w.mode==="creator";
      const l=links.find(l=>l.a+l.b-i===partner16), b=l&&w.ks[partner16];
      body += '<div class="head16"><b>Reputasi '+(k.reputation16??50)+'/100</b>'+btn("dipmap16","Peta ⚑")+'</div>'+
        (k.regent>=0?'<p>Vasal dari '+esc(w.ks[k.regent].name)+'</p>':'')+
        (b ? btn("dipback16","‹ Semua negeri")+'<h3>'+arms(b)+esc(b.name)+'</h3>'+
          '<p>'+relation16(w,l)+' · kepercayaan '+l.trust+'<br>'+
          (kinship(k,b)?'Hubungan wangsa aktif. ':'Tidak ada ikatan wangsa langsung. ')+
          (successionClaim(k,b)?'Kerabat memiliki kemungkinan klaim takhta.':'')+'</p>'+
          Object.entries(treaties).map(([key,t])=>{
            const accepted=offer(w,k,b,l,key), signed=l[key]>w.year;
            return '<div class="treaty16"><b>'+t.name+'</b><small>'+
            (signed?'Aktif hingga '+l[key]:esc(accepted.reason))+'</small>'+
            (can?(signed?btn("cancel16_"+key,"Batalkan","red8"):accepted.ok?btn("sign16_"+key,"Sepakati","gold"):'<span class="disabled16">Belum diterima</span>'):'')+'</div>';
          }).join("")+
          (l.war?'<div class="treaty16"><b>Perundingan damai</b><small>'+esc(peaceOffer(w,k,b,l).reason)+'</small>'+
          (can&&peaceOffer(w,k,b,l).ok?btn("peace16","Sepakati damai","gold"):"")+'</div>'
          :'<details><summary>Persatuan negeri</summary><p>'+esc(unionOffer(w,k,b,l).reason)+'</p>'+
          (can&&unionOffer(w,k,b,l).ok?btn("union16","Satukan negeri","gold"):"")+'</details>')+
          (can?'':'<small>Mode Pengamat: NPC berunding sendiri. Untuk intervensi gunakan mode Pencipta atau Penguasa.</small>')
          : '<div class="head16"><b>Mitra · '+links.length+'</b>'+
          (links.length>4?btn("dprev16","‹")+btn("dnext16","›"):"")+'</div>'+
          links.slice((dipPage16%Math.max(1,Math.ceil(links.length/4)))*4,(dipPage16%Math.max(1,Math.ceil(links.length/4)))*4+4).map(l=>{
            const b=w.ks[l.a+l.b-i];
            return btn("partner16_"+b.id,arms(b)+'<span>'+esc(b.name)+'<small>'+relation16(w,l)+(kinship(k,b)?' · Wangsa':'')+'</small></span><b>'+l.trust+'</b>',"partner16");
          }).join("")+btn("defense"+i,"Konflik & perjanjian damai"));
    } else if(tab12==="history") {
      body += '<div class="grid10">'+btn("vplot","Grafik sejarah")+btn("vpair","Bandingkan negeri")+
      btn("local","Kronik lengkap")+btn("replay","Atlas waktu")+'</div><h3>Catatan terakhir</h3>'+
      w.events.filter(e=>related(e,i)).slice(0,4).map(e=>'<article class="event16"><small>Tahun '+e[0]+'</small>'+esc(e[2])+'</article>').join("");
    } else if (tab12 === "plot") {
      body += group(["Jiwa","Kas","Wilayah","Stabilitas"].map((l,n)=>["chart16_"+n,l,chart16===n]))+
        "<small>Rekaman per dekade dan nilai saat ini</small>" + plots(w, i, chart16)+btn("vhistory","‹ Sejarah");
    } else {
      const rivals = active(w).filter((b) => b.id !== i);
      if (!rivals.some((b) => b.id === rival)) rival = rivals[0]?.id;
      const b = w.ks[rival];
      if (!b) body += "<p>Belum ada negeri lain.</p>";
      else {
        const row = (l, f) =>
          '<div class="duo12"><b>' +
          f(k) +
          "</b><small>" +
          l +
          "</small><b>" +
          f(b) +
          "</b></div>";
        body +=
          row("Tahun " + w.year, (x) => arms(x) + "<br>" + esc(x.name)) +
          row("Penduduk", (x) => x.pop) +
          row("Petak", (x) => land[x.id]) +
          row("Kas", (x) => x.cash) +
          row("Pajak + ekspor", (x) => x.tax + x.exports) +
          row("Stabilitas", (x) => x.stability + "%") +
          row("Teknologi", (x) => x.tech.toFixed(2)) +
          row("Era", (x) => eras[Math.floor(x.tech)]) +
          row("Pemerintah", (x) => governments[x.government]) +
          row("Penguasa", (x) => esc(crown(x).name)) +
          '<h3>Pilih pembanding</h3><div class="grid10">' +
          rivals
            .map((x) =>
              btn(
                "vs" + x.id,
                arms(x) + esc(x.name),
                x.id === rival ? "gold" : "",
              ),
            )
            .join("") +
          "</div>";
      }
    }
  }
  const tmp = root.cloneNode(false);
  tmp.innerHTML = body;
  patch12(root, tmp);
}

function manage(i) {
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
    btn("k" + i, "‹ Ringkasan langsung") +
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
      '<div class="menuGroups17"><h3>Wilayah & ekonomi</h3><div class="grid10">' +
      btn("district" + i + "_0", "Provinsi · " + k.cities.length, "gold") +
      btn("network" + i, "Jalan · " + lines) +
      btn("depot18","📦 Gudang kerajaan")+btn("supply" + i, "🚚 Rantai pasok") +
      btn("economy", "Kota & ekonomi") +
      '</div><h3>Negara & dunia</h3><div class="grid10">' +
      btn("defense" + i, "Tentara & benteng") +
      btn("state" + i, "Pemerintahan") +
      btn("tree", "Teknologi") +
      btn("relations", "Diplomasi") +
      "</div></div>" +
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
            ? "Konfederasi suku memerlukan Aksara awal, dua kota atau 300 warga, serta stabilitas minimal 45."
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
  panel.classList.add("manage17");
}
function history(id) {
  chronicle(w, id, esc, btn, show);
}
function list(gift) {
  show(
    gift ? "Divine Favor" : "Kerajaan",
    (gift
      ? "Pilih penerima berkah panen."
      : btn("rk0", "Peringkat dunia ›", "gold") +
        (w.watch >= 0
          ? btn("k" + w.watch, "Mengikuti · " + esc(w.ks[w.watch].name))
          : "")) +
      '<div class="grid10">' +
      btn("culture13","Budaya & agama") +
      btn("archive", "Arsip") +
      btn("wars", "⚔ Perang dunia") +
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
      tile = atlas(w, layer !== 1, provinceMode(layer, cam.s) ? 10 : layer);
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
  culture13() {
    show(
      "Budaya & kepercayaan",
      '<div class="grid10">' +
        btn("map4", "Peta budaya") +
        btn("map5", "Kepercayaan") +
        btn("registry", "Teknologi") +
        btn("book", "Ensiklopedia") +
        "</div>" +
        w.peoples
          .map((t, i) => {
            const ks = active(w).filter((k) => k.culture === i);
            return ks.length
              ? "<h3>" +
                  esc(w.names.cultures[i]) +
                  "</h3><small>" +
                  Math.floor(t.points[0]) +
                  "/6 Budidaya · " +
                  Math.floor(t.points[1]) +
                  "/6 Kerajinan</small>" +
                  ks
                    .map((k) =>
                      btn(
                        "k" + k.id,
                        arms(k) +
                          esc(k.name) +
                          " · " +
                          esc(w.names.faiths[k.faith]),
                      ),
                    )
                    .join("")
              : "";
          })
          .join(""),
    );
  },
  settings() {
    show(
      "Pengaturan",
      btn("labels", "Nama kerajaan · " + (labels ? "aktif" : "mati")) +
        btn("quiet", "Animasi ringan · " + (quiet ? "aktif" : "mati")) +
        "<p>Geser peta, gulir atau cubit untuk zoom. Ketuk wilayah untuk profil. Spasi untuk jeda. Profil langsung dan peringkat tetap berjalan. Panel lain menjeda waktu.</p>",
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
        btn("gift", "Berkah panen") +
        "</div><details class='fold11'><summary>Hukum, konflik & batas era</summary><p>" +
        maps[w.type] + " · "+(w.size23??96)+" × "+(w.size23??96)+
        '</p><label>Agresivitas AI'+options('aggr23',['Rendah','Seimbang','Tinggi'],w.aggression23??1)+'</label><label><input type="checkbox" id="settle23" '+(w.settle23?'checked':'')+'> Perantauan</label><p>' +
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
        "<br>Emas dan transfer wilayah " +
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
        "<p>Kota ke-2, 3 dan 4 membutuhkan 215, 505 dan 865 warga serta 25, 50 dan 78 petak. Jarak minimal 4,5 petak. Evaluasi setiap 4 tahun, jeda 16 tahun dan stabilitas 55. Perlu 70 koin dan 80 pangan + cadangan 12% populasi. Biaya 55 koin, 80 pangan, 4 papan dan 2 alat.</p>" +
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
        "<h3>Dalam perjalanan · " +
        (w.cargo?.length ?? 0) +
        "</h3>" +
        (w.cargo ?? [])
          .map((r) => {
            let name = (p) =>
              esc(cs.find((c) => c.pos === p)?.name ?? "Petak " + p);
            return (
              "<p><b>" +
              name(r.from) +
              " → " +
              name(r.to) +
              "</b><br>" +
              (r.sea ? "Kapal" : "Gerobak") +
              " · " +
              r.qty +
              " " +
              item22([...goods, "Papan", "Alat"][r.j])+[...goods, "Papan", "Alat"][r.j] +
              " · " +
              r.depart +
              "–" +
              r.due +
              "<progress max='" +
              (r.due - r.depart) +
              "' value='" +
              (w.year - r.depart) +
              "'></progress></p>"
            );
          })
          .join("") +
        "<h3>Ekspor tahun ini</h3>" +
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
              item22(goods[s.j])+goods[s.j] +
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
      '<div class="grid10">'+btn("axe23","🪓 Tebang pohon","gold")+btn("hunt23","🏹 Berburu","gold")+
        layers
          .map((s, i) => btn("map" + i, s, i === layer ? "on" : ""))
          .join("") +
        "</div><p>Budaya dan kepercayaan memakai warna kelompok. Untuk penduduk, kas, teknologi kerajaan dan pengetahuan bangsa, semakin terang semakin tinggi.</p><p>Perdagangan · Emas untuk kargo darat, biru untuk pelayaran tahun ini.</p><p>Diplomasi · Hijau aliansi, biru putus nonagresi, kuning dagang, merah konflik, putih putus gencatan senjata.</p>",
    );
  },
  gift() {
    show(
      "Berkah panen",
      "<p>Panen +25% selama 25 tahun. Memilih negeri lain memindahkan satu-satunya berkah aktif.</p>" +
        active(w)
          .map((k) =>
            btn(
              "grant13_" + k.id,
              arms(k) +
                esc(k.name) +
                (w.favor === k.id
                  ? " · Cabut (" + (w.until - w.year) + " tahun)"
                  : " · Beri berkah"),
              w.favor === k.id ? "gold" : "",
            ),
          )
          .join(""),
    );
  },
  realms() {
    list(false);
  },
  history() {
    history(w.watch ?? -1);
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
    tile = atlas(w, layer !== 1, provinceMode(layer, cam.s) ? 10 : layer);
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
  if(a==='axe23'||a==='hunt23'){
   tool19=a==='axe23'?'axe19':'hunt19';close();notice('Pilih petak milik negeri · ketuk sasaran untuk mengambil hasil');return
  }
  if(a==='clean22'){
    if(!panel.hidden)close()
    ui.classList.toggle('clean22')
    return
  }
  if(a==='gallery22'&&w.ks[selected])return gallery22(w,w.ks[selected],esc,btn,show,quiet)
  if(a==='center22'&&w.ks[selected]){focusPlace(w.ks[selected].pos,true);close();return}
if(['tree','registry','science19','legacy19','applied18','institutions','traditions'].includes(a))return worldTree(w,esc,show,store,selected,a==='applied18')
if(['ports21','treasury20','axe19','hunt19','chain19'].includes(a)||/^(sea21|fund20|year20)_/.test(a)||a.startsWith('forge19')){
 const k=w.ks[selected]&&!w.ks[selected].end?w.ks[selected]:active(w)[0]
 if(!k)return
 selected=k.id
 const c=k.cities[districtIndex19]||k.cities[0]
 if(a==='ports21'||a.startsWith('sea21_')){
  if(a!=='ports21'){k.sea21=+a.at(-1);store()}
  return show('Armada · '+esc(k.name),ports(w,k,btn,esc),true)
 }
 if(a==='treasury20'||a.startsWith('fund20_')||a.startsWith('year20_')){
  const d=k.council??=fresh(),scroll=panel.scrollTop
  if(a.startsWith('fund20_')){d.budget=+a.at(-1);store()}
  show('Perbendaharaan · '+esc(k.name),treasury(k,btn,esc,a.startsWith('year20_')?+a.split('_')[1]:-1),true)
  if(a!=='treasury20')panel.scrollTop=scroll
  return
 }
 if(a==='axe19'||a==='hunt19'){tool19=a;close();notice('Ketuk petak sasaran · petak lain membatalkan');return}
 if(a.startsWith('forge19')){k.mode19=+a.at(-1);store()}
 return show('Produksi · '+esc(c.province),report19(w,k,c,btn,esc))
}

if(a==="depot18"||a.startsWith("ration18_")){
 const k=w.ks[selected];if(a!=="depot18"){storehouse(k).mode=+a.at(-1);store()}
 return show("📦 Gudang · "+esc(k.name),depotPanel(k,esc,btn))
}
  if (a === "allnews") return history(-1);
  if (/^rk[0-3]$/.test(a)) {
    metric = +a.slice(2);
    return openLive("rank");
  }
  if (/^vs[0-9]+$/.test(a)) {
    rival = +a.slice(2);
    return updateLive();
  }
  if (/^v(home|line|econ|dip|history|pair|plot)$/.test(a)) return openLive(a.slice(1));
  if(a==="pprev16"||a==="pnext16"){const n=Math.ceil(w.ks[selected].cities.length/4);provincePage16=(provincePage16+(a==="pprev16"?n-1:1))%n;return updateLive();}
  if(a==="dprev16"||a==="dnext16"){const n=Math.max(1,Math.ceil(w.links.filter(l=>[l.a,l.b].includes(selected)&&!w.ks[l.a+l.b-selected].end).length/4));dipPage16=(dipPage16+(a==="dprev16"?n-1:1))%n;return updateLive();}
  if(a.startsWith("partner16_")){partner16=+a.split("_")[1];return updateLive();}
  if(a==="dipback16"){partner16=-1;return updateLive();}
  if(a.startsWith("chart16_")){chart16=+a.split("_")[1];return updateLive();}
  if(a==="dipmap16"){w.dipFocus16=selected;layer=3;tile=atlas(w,true,3);close();notice("Peta diplomasi · hijau aliansi, biru nonagresi, kuning dagang, merah konflik");return;}
  if(a==="peace16"||a==="union16"){
    const k=w.ks[selected],b=w.ks[partner16],l=pair(w,k.id,b?.id);
    if(!l||!(w.ruler===k.id||w.mode==="creator"))return;
    if(a==="peace16"){const r=negotiatePeace(w,k,b,l);notice(r.ok?"Perdamaian disepakati":r.reason);}
    else if(unionOffer(w,k,b,l).ok && retire(w,b,k)){partner16=-1;tile=atlas(w,layer!==1,provinceMode(layer,cam.s)?10:layer);notice("Negeri bersatu");}
    store();return updateLive();
  }
  if(/^(sign|cancel)16_(nap|pact|accord)$/.test(a)){
    const k=w.ks[selected],b=w.ks[partner16],l=pair(w,k.id,b?.id);
    if(!l||!(w.ruler===k.id||w.mode==="creator"))return;
    const key=a.split("_")[1];
    if(a.startsWith("sign")){const result=sign(w,k,b,l,key);notice(result.ok?treaties[key].name+" disepakati":result.reason);}
    else {cancel(w,k,b,l,key);notice("Perjanjian dibatalkan. Reputasi turun.");}
    store();return updateLive();
  }
  if (a.startsWith("focus14_")) {
    const pos = +a.split("_")[1];
    close();
    cam.s = Math.min(62, Math.max(33, Math.min(innerWidth, innerHeight) / 10));
    focusPlace(pos, false);
    return;
  }
  if (a.startsWith("grant13_")) {
    selected = Number(a.slice(8));
    return actions.bless();
  }
  if (a === "manage12") return manage(selected);
  if (a === "track12") {
    w.watch = w.watch === selected ? -1 : selected;
    hud();
    store();
    updateLive();
    notice(
      w.watch < 0 ? "Semua notifikasi" : "Hanya kabar " + w.ks[selected].name,
    );
    return;
  }
  if (a === "front12" || a === "loc12") {
    const p =
      a === "front12"
        ? w.links.find((l) => l.war && (l.a === selected || l.b === selected))
            ?.war.pos
        : w.ks[selected].pos;
    if (p != null) focusPlace(p, a === "front12");
    close();
    return;
  }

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
        '<div class="overview16"><span>Tentara aktif <b>'+army(k).active+'</b></span><span>Cadangan <b>'+army(k).reserve+'</b></span><span>Potensi <b>'+army(k).potential+'</b></span><span>Biaya / tahun <b>'+army(k).cost+'</b></span></div><p>Rekrutmen otomatis mengikuti kas, pangan dan persediaan alat; tentara mengurangi tenaga produksi.</p>' +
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
    if(layer===3) w.dipFocus16=-1;
    tile = atlas(w, layer !== 1, provinceMode(layer, cam.s) ? 10 : layer);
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
    if (!$("#stream12")) close();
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
  if (
    w &&
    (panel.hidden || $("#stream12")) &&
    e.target === document.body &&
    e.code === "Space"
  ) {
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
  peek();
  canvas.setPointerCapture(e.pointerId);
  pts.set(e.pointerId, e);
  travel = pts.size > 1 ? 99 : 0;
};
canvas.onpointermove = (e) => {
  peek(e);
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
  if(ui.classList.contains("clean22"))return;
  let x = Math.floor((e.x - cam.x) / cam.s),
    y = Math.floor((e.y - cam.y) / cam.s),
    id = w.owner[y * 96 + x];
  if (x >= 0 && x < 96 && control.tap(y * 96 + x)) return;
  const pos=y*96+x,tool=tool19;tool19=''
  if(x<0||x>=96||!(id>=0))return close()
  const k=w.ks[id],idx=provinceIndex(k,pos),c=k.cities[idx]
  if(tool){
    if(k.cities.some(a=>a.pos===pos))return notice('Pilih petak di luar kota')
    if(tool==='axe19'&&grove(w,pos)&&!w.urban23?.[pos]&&!(w.cut19?.[pos]>w.year)){
      (w.cut19??={})[pos]=w.year+6;c.stock[1]+=5;notice('Kayu +5')
    }else if(tool==='hunt19'&&pos%7===3&&w.land[pos]>1&&w.land[pos]!==2&&c.fauna?.wild>0&&pos%c.fauna.limit<c.fauna.wild&&!(w.hunt19?.[pos]>w.year)){
      (w.hunt19??={})[pos]=w.year+4;c.fauna.wild--;c.stock[0]+=8;k.food+=8;notice('Pangan +8')
    }else return notice('Tidak ada sasaran di petak ini')
    store();hud();return
  }
  detail(id,idx)
};
function frame(t) {
  let dt = Math.min(250, t - last);
  last = t;
  if (
    w &&
    (panel.hidden || $("#stream12")) &&
    !document.hidden &&
    !document.querySelector("dialog[open]")
  ) {
    acc += dt * speed / 2;
    if (acc >= 1000) {
      let event = w.events[0];
      while (acc >= 1000) {
        step(w);
        acc -= 1000;
        if (w.year % 25 === 0) store();
      }
      let fresh;
      for (const e of w.events) {
        if (e === event) break;
        if (important(e) && related(e, w.watch ?? -1)) {
          fresh = e;
          break;
        }
      }
      if (
        fresh &&
        (t - lastToast > 6000 ||
          (fresh[2].includes("menyatakan perang") && t - lastToast > 2500))
      ) {
        notice(fresh[2]);
        lastToast = t;
      }
      if (w.watch >= 0 && w.ks[w.watch]?.end) {
        notice(w.ks[w.watch].name + " runtuh · pantauan berakhir");
        w.watch = -1;
      }
      if (mouse) peek(mouse);
      if (t - renderedAt > 170 || w.ks[selected]?.end || speed <= 5) {
        updateLive();
        renderedAt = t;
      } else if ($("#stream12")) {
        clearTimeout(window.refresh12);
        window.refresh12 = setTimeout(updateLive, 180);
      }

      tile = atlas(w, layer !== 1, provinceMode(layer, cam.s) ? 10 : layer);
      hud();
    }
  }
  if (t - paint > (quiet ? 120 : w ? 30 : 65)) {
    paint = t;
    if (w) clock.set(w, acc / 1000);
    if (w) {
      const mode = provinceMode(layer, cam.s) ? 10 : layer;
      if (tile.mapMode !== mode) tile = atlas(w, mode !== 1, mode);
      draw(c, w, tile, cam, quiet ? 0 : t, labels&&!ui.classList.contains("clean22"), mode);
    } else moon(c, quiet ? 0 : t);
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
if (import.meta.env?.PROD && "serviceWorker" in navigator)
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
