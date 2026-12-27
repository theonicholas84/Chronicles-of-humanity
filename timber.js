import {grove} from './seasons.js'
export const axes=['Kapak batu','Kapak perunggu','Kapak besi','Kincir gergaji','Penggergajian uap','Gergaji mesin']
const era=k=>Math.max(0,Math.min(5,Math.floor(k.tech))),names=['Pangan','Kayu','Batu','Logam']
export const cost=k=>[[10,6,0,0],[10,8,3,0],[12,8,5,2],[14,8,7,4],[15,7,8,6],[16,6,9,8]][era(k)]
export const lack=(k,c,m=1)=>cost(k).map((n,j)=>[names[j],Math.ceil(n*m)-c.stock[j]-(k.depot18?.goods[j]??0)]).filter(x=>x[1]>0)
export function pay(k,c,m=1){if(lack(k,c,m).length)return false
 cost(k).forEach((n,j)=>{n=Math.ceil(n*m);const d=k.depot18?.goods,a=d?Math.min(d[j],n):0
  if(a)d[j]-=a;c.stock[j]-=n-a;if(!j)k.food-=n-a});return true}
export function logging(w,k,c,land){if(c.stock[1]>=24)return
 const t=land.filter(i=>grove(w,i)&&!(w.cut19?.[i]>w.year)&&!w.urban23?.[i])
 if(t.length<3)return;(w.cut19??={})[t[w.year%t.length]]=w.year+6;c.stock[1]+=3+era(k)}
export function summary(k){const sum=j=>(k.depot18?.goods[j]??0)+k.cities.reduce((a,c)=>a+c.stock[j],0)
 return '<div style="display:flex;gap:6px">'+[['🌾 Pangan',0],['🪵 Kayu',1],['⛓ Logam',3]].map(([n,j])=>`<div style="flex:1;text-align:center;border:2px solid;border-radius:4px;padding:6px">${n}<br><b style="font-size:20px">${sum(j)}</b></div>`).join('')+'</div><p><small>🪓 '+axes[era(k)]+' · Biaya bangun era ini: '+cost(k).map((n,j)=>n?n+' '+names[j]:'').filter(Boolean).join(', ')+'</small></p>'}
const R=(g,f,x,y,w,h)=>{g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
export function woods(g,w,cam,t){const s=cam.s,u=Math.max(1,s/14),{width:W,height:H}=g.canvas
 if(s<9)return
 const seen=(x,y)=>x>-2*s&&y>-2*s&&x<W+2*s&&y<H+2*s
 for(const key in w.cut19??{}){const left=w.cut19[key]-w.year,i=+key,x=cam.x+(i%96+.5)*s,y=cam.y+((i/96|0)+.6)*s
  if(left<=0||!seen(x,y))continue
  for(const a of[-5,3]){R(g,'#5b3a24',x+a*u,y+u,3*u,3*u);R(g,'#d9a86c',x+a*u,y,3*u,u)}
  if(left<=2){R(g,'#2f6b34',x-u,y-3*u,3*u,4*u);R(g,'#6fbf58',x,y-4*u,u,u);continue}
  if(left<5)continue
  const hit=Math.sin(t/160+i)>0
  R(g,'#23303f',x+u,y-2*u,2*u,3*u);R(g,'#b8483b',x+u,y-5*u,2*u,3*u);R(g,'#efc296',x+u,y-7*u,2*u,2*u)
  R(g,'#7a5230',hit?x-2*u:x+3*u,hit?y-4*u:y-9*u,hit?3*u:u,hit?u:5*u)
  R(g,'#d7e2e8',hit?x-3*u:x+2*u,hit?y-5*u:y-10*u,2*u,2*u)
  if(hit)for(let q=0;q<3;q++){const p=(t/300+q/3)%1;R(g,'#f0c98a',x-3*u-p*4*u*(q-1),y-4*u+p*p*6*u,u,u)}}
 for(const k of w.ks)if(!k.end)for(const c of k.cities){const x=cam.x+(c.pos%96+.8)*s,y=cam.y+((c.pos/96|0)+.1)*s
  if(!seen(x,y))continue
  for(let q=0;q<4;q++){const p=(t/1600+q/4)%1;R(g,`rgba(226,228,232,${.55*(1-p)})`,x+Math.sin(p*5+q)*2*u,y-p*s,(2+p*3)*u,(2+p*3)*u)}
  const a=x-1.7*s,b=y+s;R(g,'#6b4428',a,b,7*u,5*u);R(g,era(k)>=3?'#8b9099':'#a9713f',a-u,b-2*u,9*u,2*u);R(g,'#2b1a10',a+2*u,b+2*u,2*u,3*u)
  for(let n=0;n<Math.min(6,(c.stock?.[1]??0)/5);n++){const X=a+8*u+n%3*3*u,Y=b+3*u-(n/3|0)*2*u;R(g,'#9b6b3d',X,Y,3*u,2*u);R(g,'#e3bd84',X,Y,u,2*u)}}}
