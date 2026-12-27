import {person22,banner} from './city22.js'
export const arts23=['Anyaman rotan','Penampung hujan','Gergaji rangka','Jalan pos','Kerek tambang','Percetakan peta','Pompa tenaga uap']
export const sites23=['Sanggar anyam','Menara air','Penggergajian','Rumah pos','Menara tambang','Balai kartografi','Stasiun pompa']
export const skills23=[0,2,1,4,1,5,0]
export const bonus23=['Panen +2%','Daya dukung +3%','Kayu +1 jika ada hutan','Kargo +2 muatan','Ekstraksi +1 lokasi','Riset lembaga +5%','Panen +4%']
export function villageLevel(k){
 const a=k.council?.dates
 if(!a)return 0
 const i=skills23.findIndex((j,n)=>a[j].length<=n)
 return i===-1?7:i
}
export function camp23(b,t,col){
 for(const [x,y,size] of [[-7,-2,4],[6,-3,5],[-4,6,5]]){
  b('#36443b',x-size,y,size*2+2,2)
  for(let i=0;i<=size;i++){
   b('#583e38',x-i-1,y-size+i-1,3+i*2,1)
   b('#d69251',x-i,y-size+i-1,2*i+1,1)
   b('#ffe3a4',x-i,y-size+i-1,i+1,1)
   if(i>=size-2)b('#463439',x-1,y-size+i-1,2,1)
  }
  b('#683d2f',x,y-size-3,1,2)
 }
 banner(b,0,-10,t,col)
 const n=Math.floor(t/130)%3
 b('#482c2c',1,5,6,2);b('#ff732d',2,1+n,4,5-n);b('#ffed77',3,3-n,2,3+n)
 for(let i=0;i<3;i++){let u=(t/260+i*3)%9;b('#f9dfaeaa',4+Math.sin(u)*2,-u,2,2)}
 person22(b,8+Math.sin(t/850),6,t,col)
}
export function workshop23(b,n,t,col){
 const dark='#392d36',beam='#784633',cream='#f8d48c',blue='#6cbbce'
 b(dark,-5,-5,11,8);b(cream,-4,-4,9,6);b(beam,-6,-6,13,2)
 b(dark,-1,-2,3,5)
 if(n===0){
  for(let i=-4;i<=4;i+=2)b(i%4?col:cream,i,-7,2,4)
  b('#a3602f',Math.sin(t/460)*3,0,4,3)
 }else if(n===1){
  b(dark,-3,-13,7,9);b('#bc8556',-2,-12,5,7);b(blue,-2,-9,5,2)
  b(blue,4,-5+(t/180)%6,1,2)
 }else if(n===2){
  b(beam,-6,-2,12,2)
  for(let j=0;j<4;j++)b('#ced9df',j*2-4+Math.sin(t/120)*2,-3,1,2)
 }else if(n===3){
  banner(b,-3,-12,t,col);b('#fcf0bf',1,-3,4,3);b('#b23336',2,-2,2,1)
 }else if(n===4){
  b(beam,-4,-12,2,9);b(dark,-5,-13,11,2)
  b(dark,4,-12,1,8);b('#b38046',2,-8+Math.sin(t/550)*3,4,3)
 }else if(n===5){
  for(let i=0;i<5;i++)b('#33746d',i-4,-10+i,9-i,1)
  b(cream,-1,-12,2,5);b(gold23,Math.sin(t/700)*4,-11,2,2)
 }else{
  b(dark,1,-14,3,10);b('#b4503e',1,-12,3,2)
  for(let j=0;j<4;j++){const h=(j*2+t/300)%8;b('#e7e5cfaa',2+h*.5,-14-h,3,2)}
  b(blue,-5,-2,3,3)
 }
}
const gold23='#fff28d'
