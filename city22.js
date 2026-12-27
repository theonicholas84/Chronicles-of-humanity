import {ship21} from './craft21.js'
// Sprite coordinates use a shared ground line so the gallery and city parcels agree.
const ink='#30283b',gold='#ffd76b',sun='#fff2b3',shadow='#48514a'
const palettes=[
 ['#dba264','#efbc62','#a55d32'],['#e39c65','#cb6441','#903d2f'],
 ['#bfada0','#546b84','#384058'],['#ffe6b1','#d35f3b','#8e3936'],
 ['#d9b486','#52759b','#2d4166'],['#ffdfab','#41a190','#266463'],
 ['#bc674c','#596479','#39415a']]
export const styles=['Jerami & kayu','Bata tanah','Batu berpalang','Pilar klasik','Menara benteng','Kubah tembaga','Bata & baja']
export function permits(k,index=0){
 return [index===0&&k.stateTech.points[0]>=1,(k.tech18?.[0]??0)>=100,k.stateTech.points[0]>=1.3]
}
export function banner(b,x,y,t,col){
 b(ink,x,y,1,8);b(gold,x,y-1,1,1)
 for(let n=1;n<7;n++){
  const a=Math.round(Math.sin(n*.78-t/270)*n/6)
  b(col,x+n,y+a,1,4);b(sun,x+n,y+a+1,1,1)
 }
}
export function person22(b,x,y,t,col,guard=false){
 const f=Math.floor(t/175)%2
 b(ink,x-1,y-1,1,2-f);b(ink,x+1,y-1,1,1+f)
 b(col,x-1,y-4,3,3);b('#f5b67a',x-1,y-6,3,2)
 b(guard?'#d6e2e6':'#66392b',x-1,y-7,3,2)
 if(guard){b('#52566a',x-2,y-6,5,1);b(ink,x+2,y-7+f,1,7);b(gold,x+2,y-8+f,1,2)}
}
function plume(b,x,y,t){
 for(let i=0;i<4;i++){
  let u=(t/500+i*2)%8
  b(i%2?'#d4cfbb':'#a4acaa',x+u*.6+Math.sin(u),y-u,1+u/4,2)
 }
}
export function structure22(b,kind,e,t,col){
 const [wall,roof,dark]=palettes[e],phase=Math.floor(t/260)%2
 function block(x,y,w,h){
  b(ink,x,y,w,h);b(wall,x+1,y+1,w-2,h-2);b('#986251',x+w-3,y+1,2,h-2)
 }
 function cap(x,y,r,h){
  for(let j=0;j<h;j++){
   const d=Math.round(r*(1-j/h))
   b(ink,x-d-1,y-j,3+d*2,1);b(dark,x-d,y-j,1+d*2,1);b(roof,x-d,y-j,d+1,1)
  }
 }
 const glow=phase?gold:sun
 b(shadow,-5,1,12,2)
 if(kind===3){
  b('#343149',-5,0,11,3);b('#efc784',-4,0,9,1);b('#766361',-3,-3,7,3);b(gold,-1,-2,3,1)
  const bronze=e<4?'#bd864a':'#469783',light=e<4?'#ffcf75':'#93d6aa'
  b(ink,-3,-9,7,6);b(bronze,-2,-9,5,6);b(light,-2,-9,2,5)
  b(bronze,-1,-12,3,3);b(light,-1,-12,2,2);b(ink,-2,-13,5,1)
  b(bronze,2,-9,3,2);b(gold,4,-13,1,11);b(sun,4,-14,1,2)
  b(light,-4,-8,2,4)
  if(t%3000<380){b(sun,-3,-13,5,1);b(sun,-1,-15,1,5)}
  return
 }
 if(kind===2){
  block(-5,-5,11,8);cap(0,-5,5,4)
  for(const x of [-4,3]){b(ink,x,-3,2,2);b(glow,x,-3,1,1)}
  b(ink,-1,-2,3,5);banner(b,-4,-12,t,col)
  for(let j=0;j<2;j++)person22(b,-4+j*5+Math.round(Math.sin(t/680)),4,t+j*240,col,true)
  return
 }
 if(kind===1){
  b('#735343',-10,1,21,3);b('#ebc997',-9,1,19,1)
  block(-9,-7,19,9);cap(0,-7,9,5)
  for(const x of [-7,7]){
   block(x-2,-11,5,13);b(glow,x,-9,1,3);b(ink,x,-3,1,3)
   if(e===4){for(let j=-2;j<=2;j+=2)b(ink,x+j,-12,1,2)}
   else cap(x,-11,3,e>=3?5:3)
  }
  block(-4,-12,9,14)
  if(e===5){for(let i=0;i<5;i++){let n=Math.round(Math.sqrt(25-i*i));b(dark,-n,-12-i,n*2+1,1);b(roof,-n,-12-i,n,1)}}
  else cap(0,-12,5,e===3?3:5)
  for(const x of [-3,0,3]){b(ink,x,-10,2,4);b(glow,x,-9,1,2)}
  for(const x of [-3,3])b(sun,x,-5,1,7)
  b(ink,-2,-3,5,6);b(ink,-1,-4,3,1);b('#964028',-1,-2,3,4);b(gold,0,-2,1,4)
  b(gold,-4,-6,9,1);banner(b,0,-23,t,col)
  if(e===6){b('#eee2bf',-1,-10,3,3);b(ink,0,-9,1,1)}
  return
 }
 if(e===0){
  block(-4,-2,9,5);cap(0,-2,5,6)
  for(let a=-3;a<=3;a+=2)b('#ffe292',a,-4,1,2)
  b(ink,-1,-1,3,4);b('#ff7830',4,1-phase,2,2);return
 }
 const h=[0,5,6,6,8,9,10][e]
 block(-5,-h,11,h+3)
 if(e===1){b(dark,-5,-h-1,11,2);b(roof,-4,-h-2,8,2);b(sun,-3,-h-1,5,1)}
 if(e===2){cap(0,-h,5,4);b(ink,-5,-3,11,1);for(let x of [-3,3])b('#654632',x,-h,1,h+2)}
 if(e===3){cap(0,-h,5,3);for(let x of [-4,-2,2,4])b('#fff4d2',x,-h+1,1,h+1)}
 if(e===4){cap(0,-h,5,6);b(ink,-5,-4,11,1);for(let x of [-4,0,4])b('#6c4439',x,-h,1,10)}
 if(e===5){cap(0,-h,5,4);b(gold,0,-14,1,2);b('#f7eec2',-5,-4,11,1)}
 if(e===6){
  b(dark,-6,-h,13,2);b('#863f39',2,-15,3,6);b(ink,1,-16,5,2);plume(b,2,-18,t)
  for(let x=-4;x<4;x+=2)b('#a5d3da',x,-7,1,2)
 }
 b(ink,-1,-2,3,5)
 for(let x of [-4,2]){b(ink,x,-2,2,3);b(glow,x,-2,1,2)}
}
export function scene22(b,k,e,t){
 const col=k.color,open=permits(k)
 for(let j=0;j<6;j++)b(['#418fbe','#56a9ca','#80c8d9','#a9d9da','#ffe7b4','#fae1ac'][j],0,j*10,192,10)
 for(let u=-7;u<=7;u++){let d=Math.round(Math.sqrt(49-u*u));b('#fff4be',151-d,17+u,2*d+1,1)}
 for(let j=0;j<5;j++){
  let x=(j*54+t/520)%260-34,y=6+(j*37)%17
  b('#d9eeee',x,y,24,3);b('#fff7d7',x+4,y-2,13,3);b('#ffffed',x+8,y-4,7,2)
 }
 for(let x=0;x<192;x++){
  let y=Math.floor(24+4*Math.sin(x/19)+7*Math.abs(Math.sin(x/9)))
  b('#5685a0',x,y,1,38);b('#cfe8da',x,y,1,Math.max(0,26-y))
  b('#407875',x,36+4*Math.sin(x/13),1,25)
 }
 b('#568f49',0,48,192,34);b('#8cb956',0,53,192,27);b('#e2b975',0,60,192,6)
 for(let i=0;i<37;i++){
  let x=i*37%192,h=4+i*11%9
  for(let j=0;j<h;j++)b(j%4?'#265b47':'#3e7650',x-j/3,49-h+j,1+2*j/3,1)
  b('#bbdc70',x,69+i%7,2,1)
 }
 const place=(x,y,n)=>structure22((c,a,h,l,d)=>b(c,x+a,y+h,l,d),n,e,t+x*21,col)
 function tree(x,y,h){
  b('#69402c',x-1,y-h,2,h)
  for(let i=0;i<3;i++){
   const a=Math.round(Math.sin(t/550+x)*i*.5)
   b('#24553c',x-5+i+a,y-h-i*3,10-i*2,5)
   b('#489a45',x-5+i+a,y-h-i*3,8-i*2,3)
   b('#95c452',x-4+i+a,y-h-1-i*3,5-i,2)
  }
 }
 for(const x of [6,22,39,54,70,82,109,120,136,155,168,186]){
  if([22,54,82,109,168].includes(x))tree(x,52,8+x%6)
  else place(x,49+(x%4),0)
 }
 for(let j=0;j<5;j++){
  let x=(t/95+7*j)%210-9,y=14+Math.sin(j*.9)*3
  b('#324a67',x,y,3,1)
  for(const a of [-1,1])b('#324a67',x+1+2*a,y+Math.round(Math.cos(t/150+j)),2,1)
 }
 for(const x of [12,31,68,96,119,143,179])place(x,58+(x%2),x===96&&open[0]?1:x===68&&open[1]?2:x===119&&open[2]?3:0)
 for(let x of [48,161]){
  b('#693d2f',x-6,53,13,7);b('#412c39',x-5,53,11,5)
  for(let n=0;n<7;n++)b(n%2?'#fff4cc':x===48?'#c84238':'#2e9583',x+n*2-7,51,2,4+n%2)
  for(let n=0;n<4;n++)b(n%2?'#b2d34b':'#ffbf54',x-5+n*3,57,2,2)
 }
 tree(3,63,14);tree(190,62,11)
 for(let j=0;j<7;j++)person22(b,(j*53+t/121)%202-5,63+j%4,t+j*345,j%2?col:'#e8a246',j%3===0)
 b('#225a73',0,76,192,12);b('#3997a9',0,78,192,10)
 for(let j=0;j<45;j++)b('#84d3c5',(j*53+t/260)%197-5,78+j%9,2+j%6,1)

 for(let x of [3,14,25,36,47,58,69,80,91,102,113,124,135,146,157,168,179,190]){
  b('#714630',x,73,2,7);b('#daa663',x,73,1,5)
 }
 b('#784935',0,74,192,2);b('#ebc074',0,73,192,1)
 const ox=(t/74)%220-12
 ship21((c,x,y,l,h)=>b(c,x+ox,y+82+Math.sin(t/440),l,h),Math.floor(e/2),t,col)
}
