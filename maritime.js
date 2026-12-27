import {log} from './history.js'
export const harbors=['Dermaga kayu','Pelabuhan batu','Galangan niaga','Terminal samudra']
export const vessels=['Perahu dayung','Kapal layar','Galiung','Kapal uap']
export const knots=[24,30,38,50],loads=[8,11,15,21],reach=[110,136,175,220]
export const dock=c=>c.port<0?-1:c.dock21??0
export const fleet=c=>c.ships?c.fleet21??0:0
export const policies=['Otomatis','Prioritas laut','Tahan ekspansi']
export function upgrade(k,c){
 const ship=fleet(c)<dock(c),n=(ship?fleet(c):dock(c))+1
 if(n>3)return null
 const req=[0,1,3,5][n]
 const coin=ship?6*n:10*n,wood=ship?3*n:4*n,stone=ship?0:2*n
 return {ship,n,coin,wood,stone,req,name:(ship?vessels:harbors)[n],ready:k.stateTech.points[1]>=req&&c.stock[1]>=wood&&c.stock[2]>=stone&&k.cash>=coin+12&&(!ship||c.ships>0)}
}
export function portTick(w,k,c,spend){
 if(c.port<0||k.sea21===2)return
 const job=upgrade(k,c)
 if(!job?.ready||w.year<(c.next21??0))return
 if(k.sea21!==1&&(k.crisis||k.ai21===3||k.cash<job.coin+(k.ai21===5?20:32)||!w.trade))return
 spend(job.coin);c.stock[1]-=job.wood;c.stock[2]-=job.stone
 c[job.ship?'fleet21':'dock21']=job.n;c.next21=w.year+4
 log(w,k,c.name+' · '+job.name+' beroperasi')
}
export function strategy(w,k){
 const war=w.links.some(l=>l.war&&(k.id===l.a||k.id===l.b))
 const d=k.council?.history??[],low=d.slice(-3).reduce((s,r)=>s+r[2],0)<-8
 const coast=k.cities.some(c=>c.port>=0)
 if(k.crisis||k.food<k.pop*.28)return 1
 if(war)return 2
 if(k.cash<24||low)return 3
 if(k.stability<58)return 4
 if(coast&&w.trade&&(k.trait===3||k.exports+k.imports>0||w.type===1))return 5
 return 0
}
export const agendas=['Bangun pengetahuan','Pulihkan cadangan pangan','Perkuat industri perang','Amankan kas','Pulihkan stabilitas','Perluas jalur laut']
export function ports(w,k,btn,esc){
 const cities=k.cities.filter(c=>c.port>=0)
 return '<div class="hall20">'+btn('vecon','‹ Ekonomi')+btn('registry','Teknologi dunia')+'<h3>⚓ '+cities.length+' pelabuhan · '+cities.reduce((s,c)=>s+c.ships,0)+' kapal</h3><p>Strategi '+(w.ruler===k.id?'pemain':agendas[k.ai21??0])+'</p><div class="chips20">'+policies.map((s,i)=>btn('sea21_'+i,s,(k.sea21??0)===i?'gold':'')).join('')+'</div><p>Prasarana tingkat 1, 3 dan 5 membuka peningkatan. Setelah pelabuhan, seluruh armada lokal ditingkatkan. Jeda 4 tahun antarpeningkatan. Prioritas laut menyisakan 12 koin, otomatis 32 atau 20 jika strategi maritim aktif.</p>'+
 (cities.length?cities.map(c=>{
 const n=fleet(c),j=upgrade(k,c),pending=(w.cargo??[]).filter(r=>r.sea&&r.from===c.pos)
 return '<div class="port21"><b>'+esc(c.name)+' · '+harbors[dock(c)]+'</b><p>'+c.ships+' × '+vessels[n]+' · '+knots[n]+' petak/tahun · '+loads[n]*c.ships+' muatan dasar · '+reach[n]+' petak</p><small>'+pending.length+' pengiriman berjalan · '+(j?'Berikutnya '+j.name+' · prasarana '+j.req+' · '+j.coin+' koin, '+j.wood+' kayu, '+j.stone+' batu'+(c.next21>w.year?' · tahun '+c.next21:''):'Tingkat maksimum')+'</small></div>'
 }).join(''):'<p>Butuh wilayah pesisir, 45 penduduk, 10 kayu, 5 batu dan kas minimal 22 koin. Pembangunan memakai 12 koin.</p>')+'</div>'
}
