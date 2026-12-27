import {branches,projects,effects,temper,character,fresh,target20,cost20} from './council.js'
import {eras} from './generator.js'
import {icon19} from './frontier.js'
import {minds} from './dynasty.js'
import {portrait} from './pixel.js'
const sign=x=>x>0?'+'+x:String(x)
export function advisor(k,btn,esc){
 const t=temper[character(k)],p=k.line.at(-1),j=target20(k)
 return '<div class="advisor20">'+portrait(k,p,k.age,esc)+'<div><b>'+esc(p.name)+' · '+minds[p.mind]+' / '+t[0]+'</b><small>'+t[1]+'</small>'+btn('treasury20','Kas '+k.cash+' ◈')+btn('registry','Riset · '+(j<0?'Dunia':projects[j][k.council?.dates[j].length??0]))+'</div></div>'
}
export function assembly(w,k,btn,esc,era,slot){
 const d=k.council??fresh(),j=target20(k),n=j<0?0:d.dates[j].length
 const unlocked=d.dates.reduce((s,line)=>s+line.length,0)
 const current=Math.min(6,Math.floor(k.tech))
 const nav=w.ks.filter(x=>!x.end).map(x=>btn('king20_'+x.id,esc(x.name),x===k?'gold':'')).join('')
 const cards=branches.map((branch,i)=>{
 const line=d.dates[i],count=line.length,done=count>era,active=j===i&&n===era,blocked=current<era||count<era
 const msg=done?'✓ Tahun '+line[era]:current<era?'Terkunci · '+eras[era]:count<era?'Perlu '+projects[i][era-1]:(active?'Aktif ':'Siap ')+d.xp[i]+'/'+cost20(era)
 const holders=w.ks.filter(x=>x.council?.dates[i].length>era).sort((a,b)=>a.council.dates[i][era]-b.council.dates[i][era])
 return '<div class="project20 '+(active?'now20':done?'done20':blocked?'lock20':'')+'"><small>'+icon19([0,1,4,3,2,1][i])+' '+branch+'</small><b>'+projects[i][era]+'</b><span>'+effects[i]+'</span><progress max="'+cost20(era)+'" value="'+(done?cost20(era):count===era?d.xp[i]:0)+'"></progress><small>'+msg+'</small><small>'+(holders.length?'Pertama · '+esc(holders[0].name)+' ('+holders[0].council.dates[i][era]+')':'Belum ditemukan')+'</small>'+btn('branch20_'+i,d.focus===i?'✓ Prioritas':'Fokus jalur',d.focus===i?'gold':'')+'</div>'
 }).join('')
 return '<div class="hall20"><div class="chips20">'+nav+'</div><div class="chips20">'+btn('legacy19','Utama · 72')+btn('science19','Dasar · 28')+btn('applied18','Terapan · 24')+btn('treasury20','Kas & sifat')+'</div><h3>Proyek dunia · '+unlocked+'/42</h3><p>'+(j<0?'Semua proyek yang tersedia sudah selesai.':'Sedang diteliti · <b>'+projects[j][n]+'</b> — '+d.xp[j]+'/'+cost20(n)+' poin')+'</p><div class="chips20" id="eras20">'+eras.map((e,i)=>btn('age20_'+i,e,i===era?'gold':'')).join('')+'</div><div class="cards20">'+cards+'</div><p>Fokus berlaku pada seluruh jalur. Riset dilanjutkan dari poin terakhir saat berganti jalur. Bonus setiap zaman dijumlahkan.</p>'+btn('branch20_6','Otomatis',d.focus<0?'gold':'')+btn('treasury20','Atur anggaran')+'</div>'
}
export function treasury(k,btn,esc,at){
 const d=k.council??fresh(),h=d.history,r=h[at]||h.at(-1)
 const max=Math.max(1,...h.map(row=>row[1]))
 return '<div class="hall20">'+advisor(k,btn,esc)+'<h3>Anggaran riset per tahun</h3><div class="chips20">'+['Otomatis','Tanpa biaya','Investasi 4 ◈'].map((v,i)=>btn('fund20_'+i,v,i===d.budget?'gold':'')).join('')+'</div><p>1 poin dasar + 1 per koin. Pemikir mendapat 1 tambahan. Mode otomatis memakai '+(k.ai21===3?0:k.ai21===0&&k.cash>160?4:character(k)===2?3:1)+' koin. Cadangan riset minimum '+(character(k)===0?45:22)+' koin.</p>'+
 (r?'<h3>Riwayat kas · pilih tahun</h3><div class="chart20">'+h.map((row,i)=>btn('year20_'+i,'<i style="height:'+Math.max(2,Math.round(row[1]/max*64))+'px"></i>'+row[0],row===r?'picked20':'')).join('')+'</div><h3>Tahun '+r[0]+' · '+r[1]+' ◈ <em>'+sign(r[2])+'</em></h3><div class="accounts20">'+['Pajak','Ekspor','Emas','Biaya negeri','Impor','Riset','Bantuan','Lainnya'].map((l,i)=>'<span>'+l+' <b>'+sign(r[3+i]*(i>=3&&i<=6?-1:1))+'</b></span>').join('')+'</div><p>Biaya negeri mencakup militer dan pembangunan. Lainnya mencakup transfer di luar emas. Bantuan mengirim surplus melalui jalan ke kota yang kekurangan pangan.</p>':'<p>Laporan tersedia setelah tahun pertama.</p>')+btn('vecon','‹ Ekonomi')+btn('chain19','Produksi wilayah')+'</div>'
}
