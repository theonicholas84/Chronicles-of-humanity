import {limit} from './life.js'
export const card=k=>'<b>📦 Inventory kerajaan</b><div class="inv24">'+['🌾 Pangan','🪵 Kayu','🪨 Batu','⛓ Besi','🧂 Garam','🧺 Dagang'].map((n,j)=>`<span>${n}<b>${(k.depot18?.goods[j]??0)+k.cities.reduce((a,c)=>a+c.stock[j],0)}</b></span>`).join('')+`<span>⚔ Senjata<b>${k.depot18?.weapons??0}</b></span><span>💰 Koin<b>${Math.floor(k.cash)}</b></span><span>🏙 Provinsi<b>${k.cities.length}/${limit(k)}</b></span></div>`
const mem=new WeakMap(),sin=Math.sin
export function scene(g,w,cam,t){const s=cam.s,u=Math.max(.8,s/16),W=g.canvas.width,H=g.canvas.height
 let x=0,y=0
 const P=(f,a,b,c,d)=>{g.fillStyle=f;g.fillRect(Math.round(x+a*u),Math.round(y+b*u),Math.ceil(c*u),Math.ceil(d*u))}
 const at=(p,dx=.5,dy=.7)=>{x=cam.x+(p%96+dx)*s;y=cam.y+((p/96|0)+dy)*s;return x>-4*s&&y>-4*s&&x<W+4*s&&y<H+4*s}
 const man=(a,b,f)=>{const q=sin(t/120+a)>0?1:0;P('#efc296',a,b-5,2,2);P(f,a,b-3,2,3);P('#23303f',a-q,b,1,2);P('#23303f',a+1+q,b,1,2)}
 const smoke=(a,b,c,n)=>{for(let q=0;q<n;q++){const p=(t/1500+q/n)%1;P(`rgba(${c},${.65*(1-p)})`,a+sin(p*6+q)*2,b-p*14,2+p*4,2+p*4)}}
 const roof=(f,wd,top)=>{for(let i=0;i<4;i++)P(i%2?'#0003':f,-wd/2+i,top-i,wd-2*i,1),i%2&&P(f,-wd/2+i+1,top-i,wd-2*i-2,1)}
 if(s>=8)for(const k of w.ks)if(!k.end)for(const c of k.cities){const e=Math.max(0,Math.min(5,Math.floor(k.tech)))
  const wall=['#b8905a','#c9a56f','#d8cbb0','#c4775a','#a8b0bd','#d5dbe4'][e],top=['#9a7a35','#8a4b2f','#a63d32','#4c5566','#7a3b3b','#2f6f8f'][e]
  const house=()=>{P('#0003',-5,2,11,2);P(wall,-4,-3,8,5);roof(top,11,-4);P('#4a2c1a',-1,-1,2,3);for(const a of[-3,2])P('#ffe08a',a,-2,1,1)}
  const kinds=[house,
   ()=>{P('#6e4a2a',-7,-4,14,8);for(let r=0;r<4;r++)for(let q=0;q<6;q++)P(r%2?'#e6c34a':'#6fbf58',-6+q*2+(sin(t/400+q+r)>0),-4+r*2,1,2);man(sin(t/1800)*5,2,'#3f7d4a')},
   house,
   ()=>{for(const a of[-6,5])P('#5b3a24',a,-5,1,8);for(let q=0;q<6;q++)P(q%2?'#f4ead0':k.color,-6+q*2,-7,2,3);P('#8a5a30',-6,0,12,3);for(let q=0;q<4;q++)P(['#e8462b','#e6c34a','#6fbf58','#a86fd0'][q],-5+q*3,-1,2,1);man(-9,2,'#d38b2c')},
   ()=>{P('#8b9099',-3,-1,7,4);P('#2f6f8f',-2,-1,5,1);for(const a of[-3,3])P('#5b3a24',a,-7,1,6);roof(top,10,-7);P('#d9a86c',0,-6+Math.abs(sin(t/900))*4,2,2)},
   e<2?house:()=>{P('#d8cbb0',-3,-8,6,11);roof(top,8,-9);P('#4a2c1a',-1,0,2,3);for(let q=0;q<4;q++){const a=t/600+q*1.571;for(let r=1;r<8;r++)P(r>2?'#f4ead0':'#5b3a24',Math.cos(a)*r,-9+sin(a)*r,1.6,1.6)}},
   e<1?house:()=>{house();P('#3a3f4a',5,0,4,2);man(10,2,'#555');if(sin(t/150)>0)for(let q=0;q<4;q++)P('#ffd35a',6+sin(q*9+t/80)*4,-2-q,1,1);smoke(2,-9,'90,90,95',3)},
   ()=>{for(const a of[-3,3])P('#5b3a24',a,-10,1,13);P('#5b3a24',-3,-4,7,1);P(wall,-4,-13,9,4);roof(top,11,-14);for(let q=0;q<6;q++)P(k.color,1+q,-23+sin(t/180+q),1,3);P('#eee',0,-23,1,7)},
   e<1?house:()=>{P('#8b9099',-7,1,15,2);P('#a9aeb8',-6,-1,13,2);for(let a=-5;a<6;a+=3)P('#efeadc',a,-7,2,6);roof(top,15,-8);if(sin(t/300)>.6)P('#fff6b0',0,-14,1,3),P('#fff6b0',-1,-13,3,1)},
   ()=>{for(const a of[-4,3])P('#5b3a24',a,0,1,3);P('#c9a56f',-5,-6,11,6);for(const b of[-5,-2])P('#7a5230',-5,b,11,1);roof(top,13,-7)},
   ()=>{P(wall,-7,-3,14,5);roof(top,16,-4);for(const a of[-8,7]){man(a,6,'#b8483b');P('#d7e2e8',a+2,sin(t/160+a)>0?-1:3,1,4)}},
   e<4?house:()=>{P('#9c4f3f',-7,-4,14,7);for(const a of[-5,1]){P('#7a3b30',a,-12,3,8);smoke(a,-15,'70,70,75',4)}for(let a=-5;a<6;a+=3)P(sin(t/500+a)>0?'#ffe08a':'#f7b84a',a,-2,2,2)}]
  const spots=[-192,192,-2,2,-98,98,191,-191,-93,93,194,-194],n=Math.min(12,3+Math.floor(c.people/40))
  for(let i=0;i<n;i++){const p=c.pos+spots[i];if(w.owner[p]!==k.id||w.land[p]<2||!at(p))continue
   kinds[i]()
   const q=Math.abs((t/4000+i*.37)%2-1),dx=(c.pos%96-p%96)*q*s/u,dy=((c.pos/96|0)-(p/96|0))*q*s/u
   man(dx+3,dy+5,i%2?k.color:'#e9e4d4')}
  if(c.port>=0&&w.land[c.port]<2)for(let j=0;j<=Math.min(3,c.ships);j++){const a=t/(2600+j*500)+j*2.1
   if(!at(c.port,.5+Math.cos(a)*.9,.5+sin(a)*.6))continue
   const d=sin(a)>0?-1:1,b=sin(t/350+j);y+=b*u
   for(let q=1;q<5;q++)P('#e8fbff66',-d*(6+q*3),2+(q%2),2,1)
   P('#5b3a24',-6,0,13,2);P('#8a5a30',-7,-2,15,2);P('#3b2616',d*8,-3,1,2)
   if(!j){man(-1,-2,'#3f7d4a');P('#ddd',3,-6,1,9)}
   else if(e>=4){P('#c7ced9',-4,-5,9,3);P('#b8483b',0,-10,3,5);smoke(0,-12,'80,80,85',4)}
   else{for(const m of e>=3?[-3,3]:[0]){P('#5b3a24',m,-13,1,11);P('#f4ead0',m-3,-11+(b>0),7,6);P(k.color,m-3,-9+(b>0),7,2);P(k.color,m+1,-14,3,1)}
    if(e<3)for(let q=-4;q<5;q+=3)P('#d9a86c',q+(sin(t/250)>0),2,1,3)}}
  const left=(c.built??0)-w.year
  if(left>0&&at(c.pos,1.6,1.1)){const v=Math.max(.1,1-left/6),h=Math.floor(11*v)
   P('#8a6b45',-9,1,19,4);for(const a of[-9,9])P('#e8462b',a,-1,1,3)
   for(let a=0;a<14;a+=2)P(a%4?'#9aa0aa':'#777d88',-7+a,0,2,2)
   for(const a of[-7,0,6])P('#5b3a24',a,-11,1,11)
   for(let r=0;r<h-2;r++){P(wall,-6,-1-r,12,1);P('#0002',-6+r%3*3,-1-r,1,1)}
   if(v>.6)roof(top,16,-12);P('#5b3a24',11,-20,1,22);P('#5b3a24',0,-20,12,1)
   const sw=sin(t/700)*3;P('#222',3+sw,-19,1,6);P('#c9a56f',1+sw,-13,5,3)
   const q=Math.abs(t/2500%2-1);man(-16+q*9,5,'#d38b2c');P('#d9a86c',-18+q*9,-2+5,7,1)
   for(const a of[-9,8]){man(a,3,'#d38b2c');const hit=sin(t/130+a)>0;P('#cfd8de',a+(a<0?3:-2),hit?1:-3,2,2);if(hit)smoke(a+2,4,'200,180,140',2)}
   P('#17181f',-8,7,17,2);P('#7ee06a',-8,7,17*v,2)}}
 let m=mem.get(w);if(!m)mem.set(w,m={own:w.owner.slice(),burn:new Map(),year:w.year})
 const foe=(a,b)=>w.links.some(l=>l.war&&(l.a===a&&l.b===b||l.a===b&&l.b===a))
 const towns=new Set(w.ks.flatMap(k=>k.cities.map(c=>c.pos)))
 for(let p=0;p<9216;p++){const o=w.owner[p],b=m.own[p];if(o===b)continue
  if(o>=0&&b>=0&&(p%3===0||towns.has(p))&&foe(o,b))m.burn.set(p,w.year);m.own[p]=o}
 if(m.year!==w.year){m.year=w.year;for(const l of w.links)if(l.war){const f=[]
  for(let p=0;p<9216;p++)if(w.owner[p]===l.a&&[p-1,p+1,p-96,p+96].some(q=>w.owner[q]===l.b))f.push(p)
  if(f.length)for(let n=0;n<3;n++)m.burn.set(f[(w.year*7+n*13)%f.length],w.year)}}
 for(const[p,since]of m.burn){const age=w.year-since;if(age<0||age>8){m.burn.delete(p);continue}
  if(s<5||!at(p))continue
  P('#1b141099',-7,0,15,4);P('#4a3a30',-5,-5,2,7);P('#3a2e28',3,-3,2,5);P('#5a4a3e',-3,0,6,2)
  if(age<3){for(let q=0;q<7;q++){const h=4+6*Math.abs(sin(t/110+q*2+p)),a=-6+q*2;P('#e8462b',a,1-h,2,h);P('#ffb02e',a,1-h*.6,1.6,h*.6);P('#fff2a0',a,1-h*.25,1,h*.25)}
   smoke(-1,-9,'45,40,40',6);for(let q=0;q<4;q++){const r=(t/600+q/4)%1;P('#ffd35a',sin(q*7+p)*7,-r*18,1,1)}}
  else{for(let q=0;q<6;q++)P(q%2?'#77726b':'#514b46',-7+q*2.5,1+q%3,2,2);if(age<6)smoke(0,-4,'110,105,100',2)}}}
