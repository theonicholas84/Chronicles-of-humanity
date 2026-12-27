import {establish} from './realms.js'
import {cancel,treaties} from './diplomacy16.js'
import {declare} from './defense.js'
import {log} from './history.js'
const roll=(w,a,n)=>{let h=Math.imul((w.year*374761393+a*668265263+n*2246822519)|0,3266489917);return((h^h>>>15)>>>0)%100}
function note(w,k,pos,type,msg){log(w,k,msg);(w.events24??=[]).push({pos,year:w.year,type,msg:k.name+': '+msg});if(w.events24.length>12)w.events24.shift()}
export function intrigue(w){for(const k of w.ks.slice()){if(k.end)continue
 for(let i=1;i<k.cities.length;i++){const c=k.cities[i],a=c.gov16?.ambition??0,id=k.id*31+i
  if(a>=55&&k.cash>30&&roll(w,id,1)<6){const n=Math.min(25,Math.floor(k.cash/10));k.cash-=n;k.cost+=n;note(w,k,c.pos,'coin','gubernur '+c.gov16.name+' diam-diam menggelapkan '+n+' koin')}
  if(c.loyalty<45&&roll(w,id,2)<12){const n=Math.floor(c.stock[0]*.15);c.stock[0]-=n;k.food-=n;c.loyalty=Math.max(0,c.loyalty-5);note(w,k,c.pos,'riot','kerusuhan pecah di '+c.province)}
  if(w.war&&a>=75&&c.loyalty<35&&roll(w,id,3)<20){note(w,k,c.pos,'revolt','gubernur '+c.gov16.name+' memberontak di '+c.province);if(establish(w,c.pos,k,i))break}}
 const dark=[0,1,4,2][k.line.at(-1).mind??0]
 if(!dark)continue
 for(const l of w.links){if(l.war||l.a!==k.id&&l.b!==k.id)continue
  const o=w.ks[l.a===k.id?l.b:l.a];if(!o||o.end)continue
  if(w.war&&k.pop>o.pop*1.4&&roll(w,k.id*13+o.id,4)<dark){const broken=Object.keys(treaties).filter(x=>l[x]>w.year);for(const x of broken)cancel(w,k,o,l,x)
   declare(w,k,o,l);if(broken.length||l.war)note(w,k,o.cities[0].pos,'betray',(broken.length?'mengkhianati perjanjian dengan ':'menyerang mendadak ')+o.name)}
  else if(l.trust<20&&roll(w,k.id*17+o.id,5)<dark){const c=o.cities[0],n=Math.floor(c.stock[0]*.1);c.stock[0]-=n;o.food-=n
   const caught=roll(w,o.id,6)<35;if(caught)l.trust=Math.max(-100,l.trust-20)
   note(w,o,c.pos,'spy',caught?'mata-mata '+k.name+' tertangkap membakar lumbung':'lumbung dibakar penyusup tak dikenal')}}}}
export function drama(g,w,cam,t){const s=cam.s,u=Math.max(.8,s/16),sin=Math.sin;if(s<6)return
 let x=0,y=0
 const P=(f,a,b,c,d)=>{g.fillStyle=f;g.fillRect(Math.round(x+a*u),Math.round(y+b*u),Math.ceil(c*u),Math.ceil(d*u))}
 const see=(px,py)=>{x=cam.x+px*s;y=cam.y+py*s;return x>-4*s&&y>-4*s&&x<g.canvas.width+4*s&&y<g.canvas.height+4*s}
 const at=(p,dx=.5,dy=.7)=>see(p%96+dx,(p/96|0)+dy)
 const man=(a,b,f)=>{const q=sin(t/110+a)>0?1:0;P('#efc296',a,b-5,2,2);P(f,a,b-3,2,3);P('#23303f',a-q,b,1,2);P('#23303f',a+1+q,b,1,2)}
 for(const k of w.ks)if(!k.end){const cap=k.cities[0].pos;k.cities.forEach((c,i)=>{
  if(i){const p=(t/(9000+i*700)+i*.3)%2,q=p>1?2-p:p,px=cap%96+(c.pos%96-cap%96)*q,py=(cap/96|0)+((c.pos/96|0)-(cap/96|0))*q
   if(w.land[Math.round(py)*96+Math.round(px)]>=2&&see(px+.5,py+.9)){P('#7a5230',-5,-3,8,3);P('#e9e4d4',-4,-6,6,3);P(k.color,-2,-6,2,3)
    for(const a of[-4,1]){P('#23303f',a,0,3,3);P('#9aa0aa',a+(t/150&1),1,1,1)}P('#9b6b3d',4,-3,5,3);P('#9b6b3d',8,-5,2,3);P('#3b2616',5+(t/200&1),0,1,2);P('#3b2616',8-(t/200&1),0,1,2)}}
  const left=(c.built??0)-w.year
  if(left>0&&at(c.pos,1.6,1.1)){for(const a of[-12,-9])P('#5b3a24',a,-12,1,13);for(let r=-11;r<1;r+=3)P('#5b3a24',-11,r,2,1);man(-11,-Math.abs(t/1800%2-1)*9,'#d38b2c')
   for(let r=0;r<3;r++){P('#9b6b3d',13,3-r*2,7-r*2,2);P('#e3bd84',13,3-r*2,1,2);P('#8b9099',-19+r,3-r*2,6-r*2,2)}}
  else if(c.built&&!left&&at(c.pos))for(let f=0;f<3;f++){const p=(t/900+f/3)%1;for(let q=0;q<8;q++)P(['#ff6a6a','#ffd35a','#7ee0ff'][f],-12+f*12+Math.cos(q*.785)*p*9,-24-f*3+sin(q*.785)*p*9,1.5,1.5)}})}
 for(let n=0;n<60;n++){const p=(n*2311+977)%9216;if(!at(p))continue;const q=(t/1300+n*.37)%3
  if(w.land[p]<2){if(q<1){const j=sin(q*3.14)*9;P('#c7e3ee',-3+q*8,-j,4,2);P('#6fa8c0',-4+q*8,-j,1,3);if(q<.15||q>.85)P('#fff',-4+q*8,1,6,1)}}
  else{const a=sin(t/500+n)*8,b=sin(t/330+n*2)*5-8,f=sin(t/70+n)>0?2:1,col=['#ffb02e','#f4ead0','#b86fd0'][n%3];P(col,a-f,b,f,2);P(col,a+1,b,f,2);P('#222',a,b,1,2)}}
 for(const e of w.events24??[]){const age=w.year-e.year;if(age<0||age>3||!at(e.pos,.5,1.4))continue
  if(e.type==='riot'||e.type==='revolt')for(let q=0;q<6;q++){const a=-14+q*5+sin(t/300+q*2)*2;man(a,q%2*3,e.type==='riot'?'#8a5a30':'#b8483b')
   if(q%2){P('#5b3a24',a+3,-5,1,5);P('#ff7a2a',a+2,-8-Math.abs(sin(t/90+q))*2,3,4);P('#fff2a0',a+3,-7,1,2)}else{P('#e9e4d4',a-1,-10,5,3);P('#b03a2e',a,-9,3,1);P('#5b3a24',a+1,-7,1,3)}}
  else if(e.type==='coin'){const a=t/90%40-20;man(a,4,'#2b2f3a');P('#c9a23a',a-3,0,3,3);for(let q=1;q<4;q++)P('#ffd35a',a-3-q*4,4+sin(t/80+q),1,1)}
  else{const a=Math.abs(t/1400%2-1)*16-8;man(a,4,'#1c1f29');P('#1c1f29',a-1,-2,4,3);for(let q=0;q<3;q++){const h=3+4*Math.abs(sin(t/100+q*2));P('#e8462b',7+q*2,5-h,2,h);P('#ffd35a',7+q*2,5-h/2,1,h/2)}}}}
export function ticker(w,ui){let d=ui.querySelector('#tick24');if(!d){d=document.createElement('div');d.id='tick24';ui.append(d)}
 const e=w.events24?.at(-1);d.hidden=!e||w.year-e.year>5
 if(!d.hidden)d.textContent={riot:'🔥',revolt:'⚔',coin:'💰',spy:'🕵',betray:'🗡'}[e.type]+' '+e.year+' · '+e.msg}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{if(e.target.closest?.('input,textarea,select'))return
 const a={' ':'s0',1:'s1',2:'s3',3:'s10',f:'fit'}[e.key],b=a&&document.querySelector('#ui [data-a="'+a+'"]');if(b){e.preventDefault();b.click()}})
