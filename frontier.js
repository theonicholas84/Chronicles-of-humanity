import {item22} from './goods22.js'
import {lore,ranks,minerals,weather,sky,grove} from './seasons.js'
import {eras} from './generator.js'
import {panorama} from './pixel.js'
const art=[
['...a...','..aaa..','.aaba..','...b..a','a..b.aa','.aabb..','...b...'],
['..aaaa.','.acccaa','...ab.a','..ab...','.ab....','ab.....','b......'],
['a..a..a','aaaaaaa','ccacacc','.aaaaa.','.cbbbc.','.ababa.','aab abaa'],
['..aaa..','.accca.','acbaaab','acbabbb','acbaaab','.abbba.','..bbb..'],
['..aaa..','.abbba.','aacaaca','aaaaaaa','acaaaca','.acc ca.','..aaa..']]
export function icon19(j){
 return '<svg width="21" height="21" viewBox="0 0 7 7" shape-rendering="crispEdges" style="vertical-align:middle">'+art[j].map((row,y)=>[...row.replaceAll(' ','')].map((s,x)=>'abc'.includes(s)?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+(s==='a'?['#98d56d','#ade5ed','#ffc561','#ffc450','#ffdb65'][j]:s==='b'?'#b07742':'#283849')+'"/>':'').join('')).join('')+'</svg>'
}
export function science(w,k,btn,esc){
 const levels=ranks(w,k)
 return '<div class="lab19">'+btn('registry','Proyek dunia · 42')+btn('legacy19','Pohon utama · 72')+btn('applied18','Terapan · 24')+btn('k'+k.id,esc(k.name))+
 '<p>28 dasar • '+levels.reduce((a,b)=>a+b,0)+' terbuka. Dua jalur etnis diwarisi kerajaan sebudaya. Dua jalur negeri mengikuti riset masing-masing kerajaan.</p><div class="rail19">'+eras.map((e,n)=>'<section><b>'+e+'</b>'+lore.map((line,j)=>'<button class="'+(levels[j]>n?'done19':'')+'" data-a="study19_'+j+'_'+n+'">'+icon19(j)+'<small>'+['Etnis · Pangan','Etnis · Tambang','Negeri · Sosial','Negeri · Niaga'][j]+'</small>'+line[n]+'</button>').join('')+'</section>').join('')+'</div><p id="note19">Pilih simpul untuk melihat syarat dan manfaat.</p></div>'
}
export function district19(w,k,c,btn,esc,idx){
 return '<div class="strip19">'+panorama(w,k,c,true)+'<div>'+btn('district'+k.id+'_'+idx,esc(c.province))+btn('chain19',icon19(1)+' Hidup '+(c.sol19??'–')+'/100')+btn('gallery22',icon19(2)+' Kota')+'</div></div>'
}
export function report19(w,k,c,btn,esc){
 const m=c.metal19||Array(7).fill(0)
 return '<div class="lab19">'+panorama(w,k,c,true)+'<p>'+sky[weather(w)]+' · '+eras[Math.floor(k.tech)]+' · '+(c.sites19??0)+' lokasi tambang</p>'+btn('k'+k.id,'‹ Negeri')+btn('depot18','Gudang')+btn('science19','Riset')+
 '<h3>'+icon19(4)+' Standar hidup '+(c.sol19??'–')+'/100</h3>'+
 (c.needs19||[]).map((v,j)=>!Math.floor(k.tech)&&j>2?'':'<div class="meter19"><span>'+['Pangan','Kayu','Garam','Alat','Barang dagang'][j]+'</span><progress max="100" value="'+v+'"></progress>'+v+'%</div>').join('')+
 '<h3>'+icon19(1)+' Prioritas peleburan</h3>'+['Perunggu','Emas','Besi & simpan emas'].map((l,j)=>btn('forge19'+j,l,(k.mode19||0)===j?'gold':'')).join('')+
 '<p>Setiap peleburan memakai 2 kayu. Mulai Perunggu, tembaga + timah → 2 perunggu, bijih emas → emas → koin + barang dagang. Mulai Besi, bijih besi → 2 besi. Logam + kayu → 2 alat untuk panen berikutnya.</p><div class="bins19">'+[...minerals,'Besi','Kayu'].map((l,j)=>'<div>'+item22(l)+l+'<br><b>'+(m[j]??c.stock[j===7?3:1])+'</b> '+(j<7?'Δ '+(c.flow19?.[j]??0):'')+'</div>').join('')+'</div><p>Kargo bersih via jalan '+(c.cargo19||0)+' • Alat terpakai '+(c.tools19||0)+'</p><h3>Panen manual</h3>'+btn('axe19','Tebang')+btn('hunt19','Berburu')+'<p>Ketuk petak pohon atau satwa darat milik kerajaan di peta. Tumbuh kembali dalam 6 tahun, satwa dapat kembali setelah 4 tahun.</p></div>'
}
