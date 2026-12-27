import {villageLevel} from './villages23.js'
import {character,level20} from "./council.js"
export const lore=[
['Benih liar','Kebun tumpang sari','Parit ladang','Kebun buah','Kincir irigasi','Rumah kaca','Analisis unsur hara'],
['Kapak serpih','Cetakan lilin','Bara tinggi','Katrol batu','Pompa tambang','Uji kadar','Bor uap'],
['Giliran ronda','Lumbung desa','Juru ukur','Saluran kota','Rumah singgah','Klinik umum','Sanitasi kota'],
['Tukar kulit','Timbangan bijih','Pasar pandai','Kontrak angkut','Kredit dagang','Bursa logam','Wesel industri']]
export const ranks=(w,k)=>[...w.peoples[k.culture].points,...k.stateTech.points].map(x=>Math.min(7,Math.floor(x)+1))
export const weather=w=>[0,1,1,0,0,0,2,0][(Math.floor(w.year/2)+w.seed.length)%8]
export const sky=['Cerah','Hujan · panen +12%','Salju · panen −16%']
export const ore=i=>[0,1,0,2,1,3,2][(i*31+Math.floor(i/96)*13)%7]
export const vein=(w,i)=>w.land[i]===5||i%4===1
export const grove=(w,i)=>w.land[i]===4||w.land[i]===3&&i%3===0
export const minerals=['Tembaga','Timah','Bijih besi','Bijih emas','Perunggu','Emas','Alat']
export function refine(w,k,c,land){
 const [farm,dig,civic,trade]=ranks(w,k),a=Math.min(6,Math.floor(k.tech)),s=c.stock
 const m=c.metal19??=Array(7).fill(0),old=m.slice()
 let limit=Math.min(2+(w.size23&&villageLevel(k)>=5?1:0)+dig+level20(k,1)+(character(k)===3?1:0),1+Math.floor(c.people/32)),sites=0
 for(const i of land)if(vein(w,i)){
   sites++
   if(limit-->0){let j=ore(i);m[j]+=1+Number(dig>=4)+Number(dig>=6)}
 }
 const mode=k.mode19||0
 c.fire20=0
 let fuel=Math.min(Math.floor(Math.max(0,s[1]-2)/2),1+Math.floor(dig/2))
 function fire(j){
  if(!fuel||!m[j]||!a||j===2&&a<2||j===0&&!m[1])return
  fuel--;c.fire20++;s[1]-=2;m[j]--
  if(j===0){m[1]--;m[4]+=2}
  if(j===2)s[3]+=2
  if(j===3)m[5]++
 }
 for(const j of (mode===1?[3,0,2]:mode===2?[2,0,3]:[0,2,3]))fire(j)
 if(a&&s[1]&&m[6]<12&&(m[4]||s[3]&&a>=2)){
  if(m[4])m[4]--;else s[3]--
  s[1]--;m[6]+=2
 }
 if(m[5]&&mode!==2){m[5]--;k.cash+=trade;if(k.council)k.council.gold+=trade;c.income+=trade;s[5]++}
 const need=1+Math.floor(c.people*(a+1)/450)
 c.tools19=Math.min(m[6],need);m[6]-=c.tools19
 m.forEach((v,j)=>m[j]=Math.min(32+trade*8,v))
 c.flow19=m.map((v,j)=>v-old[j]);c.sites19=sites
}
export function welfare(w,k,c,salt,lux){
 const a=Math.min(6,Math.floor(k.tech)),p=Math.max(1,c.people)
 const needs=[1-c.shortage/p,Math.min(1,c.stock[1]/Math.ceil(p*(a+1)/180)),salt/Math.ceil(p/32),c.tools19/(1+Math.floor(p*(a+1)/450)),lux/Math.ceil(p/35)]
 const weights=[50,15,5+a*2,a?12+a:0,a*4]
 c.needs19=needs.map(x=>Math.round(x*100))
 c.sol19=Math.min(100,Math.round(needs.reduce((v,n,i)=>v+n*weights[i],0)*100/weights.reduce((x,y)=>x+y)+ranks(w,k)[2]-1))
}
export function landscape(g,w,cam,t){
 const {x,y,s}=cam,W=g.canvas.width,H=g.canvas.height,z=weather(w)
 g.save()
 if(s>=4)for(let r=Math.max(0,Math.floor(-y/s));r<Math.min(96,(H-y)/s);r++)
 for(let q=Math.max(0,Math.floor(-x/s));q<Math.min(96,(W-x)/s);q++){
 const i=r*96+q,k=w.ks[w.owner[i]]
 if(w.urban23?.[i]||w.land[i]<2||k?.cities.some(c=>c.pos===i))continue
 if(s<12){
  if(grove(w,i)&&!(w.cut19?.[i]>w.year)){
   const X=Math.round(x+(q+.5)*s),Y=Math.round(y+(r+.5)*s)
   g.fillStyle='#284e3e';g.fillRect(X-1,Y-1,3,3);g.fillStyle='#7bad4f';g.fillRect(X-1,Y-2,2,2)
  }
  continue
 }
 const hash=Math.imul(i+57,0x45d9f3b)>>>0
 const u=Math.max(1,Math.floor(s/(13+(hash%4)))),X=Math.round(x+(q+.36+((hash>>>9)%29)/100)*s),Y=Math.round(y+(r+.36+((hash>>>19)%29)/100)*s)
 const b=(col,a,h,l,d)=>{g.fillStyle=col;g.fillRect(X+a*u,Y+h*u,l*u,d*u)}
 if(grove(w,i)){
 const f=w.cut19?.[i]>w.year
 b('#20364555',-4,3,8,2);b('#694632',-1,f?2:-1,2,f?2:5)
 if(f){b('#efbb72',-2,1,4,1);continue}
 const sway=Math.round(Math.sin(t/600+i))
 for(let n=0;n<3;n++){
 const a=n-4+(n?sway:0),h=-1-n*2
 b('#164540',a,h,8-n*2,3);b(['#26734d','#45984d','#93be55'][n],a,h,7-n*2,2)
 b(z===2?'#ebffff':'#bbe46a',a+1,h-1,4-n,1)
 }
 }else if(k&&vein(w,i)&&s>=16){
 b('#37424c',-5,-1,10,5);b('#687182',-3,-3,6,3);b('#201f29',-2,0,4,4)
 b('#b67b46',-3,-1,6,1);b('#daaa65',-3,0,1,4);b('#daaa65',2,0,1,4)
 b(['#ff8855','#cceada','#92a8c1','#ffd043'][ore(i)],-1,-3,2,2)
 if(t%1800<400)b('#fff9cb',2,-4,1,1)
 }
 }
 if(z){
 g.fillStyle=z===2?'#c6e6ff24':'#16376a22';g.fillRect(0,0,W,H)
 for(let i=0;i<Math.min(370,W*H/3600);i++){
 const v=(i*137+t*(z===2?.048:.39))%H,h=(i*373+Math.sin(i+t/900)*13+W)%W
 g.fillStyle=z===2?'#ffffffbf':'#cdf3ff85';g.fillRect(h,v,2,z===2?2:8)
 if(z===1&&i%6===0)g.fillRect(h,Math.floor(v/80)*80,5,1)
 }
 }
 g.restore()
}

// City ledgers settle transfers after production. Inputs are available next year.
export function convoy19(w,k){
 const [hub,...outposts]=k.cities
 for(const c of k.cities)c.cargo19=0
 if(!hub?.metal19)return
 for(const c of outposts){
  if(!c.metal19||!c.road||c.road.finish>w.year)continue
  let room=weather(w)===2?1:c.road.stone?6:3
  for(const j of [0,1,2,3,4,6]){
   const [a,b]=hub.metal19[j]>c.metal19[j]?[hub,c]:[c,hub]
   const n=Math.min(room,Math.floor((a.metal19[j]-b.metal19[j])/2))
   if(!n)continue
   a.metal19[j]-=n;b.metal19[j]+=n
   a.flow19[j]-=n;b.flow19[j]+=n
   a.cargo19-=n;b.cargo19+=n;room-=n
  }
 }
}
