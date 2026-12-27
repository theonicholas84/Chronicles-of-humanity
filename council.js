// Each branch has one project per era. Progress and completion dates are saved.
export const branches=['Pangan','Metalurgi','Kesehatan','Keuangan','Logistik','Pendidikan']
export const projects=[
 'Pengasapan ikan|Ladang banjir|Bajak beroda|Gudang kedap|Pola tiga lahan|Seleksi ternak|Pengalengan',
 'Batu asah|Paduan terkendali|Baja karbon|Bubutan tangan|Palu air|Tanur tinggi|Konverter baja',
 'Air rebus|Sumur berlapis|Sabun abu|Pemandian umum|Karantina pelabuhan|Anatomi terapan|Teori kuman',
 'Hitungan simpul|Lumbung upeti|Cap perbendaharaan|Lelang umum|Serikat penukar|Bank simpanan|Obligasi kota',
 'Rakit sungai|Hewan beban|Poros berpelumas|Pos estafet|Kapal niaga|Peta arus laut|Jadwal kereta',
 'Tradisi lisan|Sekolah juru tulis|Abjad fonetis|Akademi filsafat|Perpustakaan kota|Pers ilmiah|Politeknik'
].map(x=>x.split('|'))
export const effects=['Hasil ladang +1,5%','Kapasitas ekstraksi +1 lokasi','Korban wabah −8%','Dasar pajak +3%','Kapasitas dagang +1 muatan','Laju riset lembaga +4%']
export const temper=[
 ['Hemat','Menahan 45 koin untuk keadaan darurat. Memprioritaskan keuangan.',3],
 ['Dermawan','Meringankan pajak 10% dan menjaga stabilitas. Mengutamakan kesehatan.',2],
 ['Perintis','Mendanai eksperimen lebih cepat dan mengutamakan pendidikan.',5],
 ['Industrialis','Mengutamakan metalurgi dan menambah satu lokasi ekstraksi.',1],
 ['Pedagang','Menambah dua muatan dagang dan mengutamakan logistik.',4],
 ['Agraris','Hasil ladang naik 4% dan riset pangan didahulukan.',0]
]
export function character(k){
 const p=k.line.at(-1)
 let n=p.born+p.house*31
 for(const ch of p.name)n=(n*31+ch.charCodeAt(0))|0
 return Math.abs(n)%6
}
export const level20=(k,j)=>k.council?.dates[j].length??0
export const fresh=()=>({dates:branches.map(()=>[]),xp:branches.map(()=>0),focus:-1,budget:0,history:[]})
export function target20(k){
 const d=k.council??fresh(),era=Math.min(6,Math.floor(k.tech))
 const ready=branches.map((_,j)=>j).filter(j=>d.dates[j].length<=era)
 if(ready.includes(d.focus))return d.focus
 const pref=temper[character(k)][2],mind=[2,5,1,4][k.line.at(-1).mind]
 const score=j=>(j===[-1,0,1,3,2,4][k.ai21]?-6:0)+d.dates[j].length*10-(j===pref?3:0)-(j===mind?2:0)-(k.crisis&&j===0?8:0)-d.xp[j]/100
 return ready.sort((a,b)=>score(a)-score(b))[0]??-1
}
export const cost20=n=>18+n*5
export function openYear(k,year){
 const d=k.council??=fresh()
 d.year=year;d.open=k.cash;d.gold=0;d.paid=0;d.relief=0
 const j=target20(k),t=character(k)
 if(j<0)return
 const reserve=t===0?45:22
 const funding=[k.ai21===3?0:k.ai21===0&&k.cash>160?4:t===2?3:1,0,4][d.budget]
 d.paid=Math.min(funding,Math.max(0,k.cash-reserve))
 k.cash-=d.paid
 const n=d.dates[j].length
 d.xp[j]+=1+d.paid+(k.line.at(-1).mind===1?1:0)
 if(d.xp[j]>=cost20(n)){d.dates[j].push(year);d.xp[j]=0}
}
export function finishYear(k,year){
 const d=k.council
 if(!d||d.open===undefined)return
 const balance=k.cash-d.open
 const other=balance-(k.tax+k.exports+d.gold-k.cost-k.imports)
 d.history.push([year,k.cash,balance,k.tax,k.exports,d.gold,k.cost-d.paid-d.relief,k.imports,d.paid,d.relief,other])
 d.history=d.history.slice(-12)
 delete d.open
}
// Purchase emergency rations only where another town has a physical surplus.
export function relief(k){
 const d=k.council
 if(!d||k.cities.length<2)return
 const connected=c=>c===k.cities[0]||c.road?.finish<=d.year
 const towns=k.cities.filter(connected).sort((a,b)=>a.stock[0]-a.people-b.stock[0]+b.people)
 const poor=towns[0],rich=towns.at(-1)
 if(!poor||poor===rich)return
 const units=Math.min(poor.people-poor.stock[0],rich.stock[0]-Math.ceil(rich.people*1.1),character(k)===1?60:30,Math.max(0,k.cash-(character(k)===0?45:8))*10)
 if(units<=0)return
 const fee=Math.ceil(units/10)
 rich.stock[0]-=units;poor.stock[0]+=units;k.cash-=fee;k.cost+=fee;d.relief+=fee;poor.expense+=fee
}
export function checkCouncil(k,w,int){
 const d=k.council
 if(d===undefined)return
 const list=(x,n)=>Array.isArray(x)&&x.length===n
 if(!d||!list(d.dates,6)||!list(d.xp,6)||!d.dates.every((v,j)=>Array.isArray(v)&&v.length<=7&&v.every(y=>int(y,w.year))&&int(d.xp[j],cost20(v.length)-1))||
 !int(d.budget,2)||!Number.isInteger(d.focus)||d.focus< -1||d.focus>5||!Array.isArray(d.history)||d.history.length>12||!d.history.every(row=>list(row,11)&&row.every(Number.isSafeInteger)))throw Error('Data dewan tidak valid')
}
