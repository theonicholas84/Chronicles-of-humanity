import {card} from "./town24.js";
import {item22} from './goods22.js'
import { specialties,price17,coinage } from "./living17.js";
import { appointGovernor, governorName } from "./governor16.js";
import { provinceRequirement } from "./kingdoms.js";
import { leaders, offices } from "./province14.js";
import { rank } from "./kingdoms.js";
import { townSites, sites } from "./village.js";
import { route, linked, price as roadPrice, pave, roadTech } from "./roads.js";
import { panorama, portrait } from "./pixel.js";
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
  function province(id,n=0,tab="overview"){
    const w=world(),k=w.ks[id],data=provinces(w,k),d=data[n],c=d.city,req=provinceRequirement(k);
    const navigation='<nav class="provTabs16">'+[["overview","Ringkasan"],["gov","Penguasa"],["econ","Ekonomi"],["infra","Bangunan"]].map(([a,l])=>btn("provt16_"+id+"_"+n+"_"+a,l,a===tab?"gold":"")).join("")+'</nav>';
    let body=navigation+'<div class="provSummary16">'+arms(k)+'<b>'+esc(c.name)+'</b><small>'+esc(k.name)+(n===0?' · Ibu kota':' · '+rank(c.people))+'</small><p>'+c.people+' jiwa · '+d.land.length+' petak · '+c.loyalty+'% loyal</p></div>';
    if(tab==="overview"){
      body+= card(k)+'<div class="grid10">'+btn("focus14_"+c.pos,"Amati kota","gold")+btn("k"+id,"Profil negeri")+'</div>'+
        '<div class="provLead16">'+(c.gov16?esc(c.gov16.name):esc(k.king))+'<small> · '+offices[c.office??0]+'</small></div>'+
        '<div class="provStats16">Spesialisasi '+(specialties[c.living17?.kind??0])+' · '+rank(c.people)+'<br>Hunian '+(c.living17?.housing??Math.max(140,c.people))+' jiwa · kemakmuran '+(c.living17?.comfort??85)+'%<br>Pangan '+c.stock[0]+' · Saldo '+c.balance+' koin<br>Proyek '+(c.works?titles[c.works]:"—")+' · '+forts[c.fort||0]+'</div>'+
        '<details><summary>Wilayah dan provinsi lain · '+k.cities.length+'/'+req.capacity+'</summary><div class="grid10">'+
        data.map(({city},i)=>btn("district"+id+"_"+i,(i===0?"♛ ":"")+esc(city.province),n===i?"on":"")).join("")+'</div><p>'+
        (req.next?"Syarat ekspansi: "+esc(req.next)+" · "+req.population+" warga · "+req.area+" petak · "+req.cash+" kas · stabilitas "+req.stability+"% · jeda "+req.cooldown+" tahun":"Kapasitas maksimum 12 provinsi")+'</p></details>';
    } else if(tab==="gov"){
      const g=c.gov16;
      body += g ? portrait(k,{...g,mind:0},w.year-g.born,esc)+'<p>Wangsa '+esc(w.names.houses[g.house])+' · Ambisi '+g.ambition+'/100 · Kekayaan '+g.wealth+' koin<br>Menjabat sejak '+g.start+(g.predecessor?' · Penerus '+esc(g.predecessor):'')+'</p>'
        : '<p>Dipimpin langsung oleh '+esc(k.king)+'.</p>';
      body+='<h3>Penunjukan</h3>'+[k.king,governorName(c,1),governorName(c,2)].map((name,j)=>btn("seat14_"+id+"_"+n+"_"+j,esc(g&&j===g.role?g.name:name)+" · "+offices[j],(c.office??0)===j?"gold":"")).join("");
      if(w.mode==="creator"&&n>0&&w.ks.length<12)body+=btn("split"+id+"_"+n,"Merdekakan provinsi");
      body+='<details><summary>Budaya kerajaan</summary><p>'+k.groups.map((share,i)=>share>.0005?esc(w.names.cultures[i])+" "+(share*100).toFixed(1)+"%":"").filter(Boolean).join(" · ")+'</p></details>';
    } else if(tab==="econ"){
      body+='<p>Panen dasar '+d.yield+' · Defisit pangan '+c.shortage+'<br>Penerimaan '+c.income+' · Pengeluaran '+c.expense+'<br>'+(c.port>=0?"Pelabuhan · "+c.ships+" kapal":"Tanpa pelabuhan")+'</p><table class="ledger"><tr><th>Komoditas</th><th>Produksi</th><th>Stok</th><th>Harga*</th></tr>'+
      goods.map((g,i)=>"<tr><td>"+item22(g)+g+"</td><td>"+c.output[i]+"</td><td>"+c.stock[i]+"</td><td>"+(coinage(k)?price17(c,i):"—")+"</td></tr>").join("")+'</table><small>* Harga pembelian indikatif; pangan per 5 unit, lainnya per unit.</small>'+
      '<div class="grid10">'+btn("supply"+id,"Rantai pasok")+btn("market","Pasar dunia")+'</div>';
    } else {
      const path=n?route(w,k,c):[], level=c.fort||0, price=quote(k,c);
      body+='<p><b>Jalan</b> · '+(!n?"Ibu kota":linked(w,c)?(c.road.stone?"Jalan batu · kapasitas angkut 64":"Jalan tanah · kapasitas angkut 48")+" · pajak +10%":c.road?"Pekerjaan hingga "+c.road.finish:!path.length?"Tidak tersambung":!roadTech(w,k)?"Perlu Jalan tanah dan Cor perunggu":roadPrice(path)+" koin · 4 kayu · 3 tahun")+'</p>'+
      (c.road?btn("trail"+n,"Ikuti jalur"):n&&path.length&&roadTech(w,k)&&w.ruler===id?btn("pave"+id+"_"+n,"Bangun jalan","gold"):btn("network"+id,"Jaringan jalan"))+
      '<details><summary>Bangunan khas · '+townSites(w,k,c).length+'</summary><p>'+townSites(w,k,c).map(i=>sites[i][0]).join(" · ")+'</p>'+panorama(w,k,c,true)+'</details>'+
      '<p><b>Pertahanan:</b> '+forts[level]+' · +'+level*18+'%</p>'+
      (level<6?'<small>'+forts[level+1]+' · '+price[0]+' koin · '+price[1]+' kayu · '+price[2]+' batu · '+price[3]+' besi</small>':'')+
      (level<unlocked(k,w)&&w.ruler===id?btn("fort"+id+"_"+n,"Bangun "+forts[level+1],"gold"):"")+
      btn("defense"+id,"Konflik & pertahanan")+
      (w.ruler===id?'<details><summary>Proyek · 30 koin</summary>'+["Lumbung · kapasitas +18%","Niaga · bengkel produktif","Perguruan · riset +10%"].map((name,i)=>c.works===i+1?"":btn("work"+id+"_"+n+"_"+(i+1),name)).join("")+'</details>':'');
    }
    show("Provinsi · "+esc(c.province),body);
    document.querySelector("aside")?.classList.add("province16");
  }
  function handle(a) {
    let w = world();
    if (!w) return false;
    if(a.startsWith("provt16_")){
      const [,id,n,tab]=a.split("_");province(+id,+n,tab);
    } else if (/^pave\d+_\d+$/.test(a)) {
      let [id, n] = a.match(/\d+/g).map(Number),
        k = w.ks[id];
      if (w.ruler === id && pave(w, k, k.cities[n])) {
        refresh();
        province(id, n, "infra");
      } else notice("Periksa kas dan kayu ibu kota.");
    } else if (/^fort[0-9]+_[0-9]+$/.test(a)) {
      let [id, n] = a.match(/\d+/g).map(Number),
        k = w.ks[id];
      if (w.ruler === id && buildFort(w, k, k.cities[n])) {
        refresh();
        province(id, n, "infra");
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
        const g=appointGovernor(w,k,c,j);
        log(w,k,(g?.name??k.king)+" memimpin "+c.province);
        refresh();
      }
      province(id, n, "gov");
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
        province(id, n, t?"infra":"overview");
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
