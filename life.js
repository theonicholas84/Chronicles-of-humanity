import {provinceIndex} from './realms.js'
export const limit=k=>2+Math.floor(k.tech)
export const loyal=(k,i)=>{if(!i)return 0;const over=Math.max(0,k.cities.length-limit(k));return [0,1,0,2][k.policy??0]+[2,0,-2,1][k.line.at(-1).mind??0]-(over?i>=limit(k)?4+2*over:over:0)}
const prey=(w,p)=>p%7===3&&w.land[p]>2
export function hunting(w,k,c,land){const f=c.fauna;if(!f||f.wild<2||c.stock[0]>c.people*1.3)return
 const p=land.find(p=>prey(w,p)&&p%f.limit<f.wild&&!(w.hunt19?.[p]>w.year))
 if(p===undefined)return;(w.hunt19??={})[p]=w.year+4;f.wild--;c.stock[0]+=8}
const R=(g,f,x,y,w,h)=>{g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
export function life(g,w,cam,t){const s=cam.s,u=Math.max(1,s/14),W=g.canvas.width,H=g.canvas.height
 const man=(x,y,shirt)=>{R(g,'#23303f',x,y-2*u,2*u,3*u);R(g,shirt,x,y-5*u,2*u,3*u);R(g,'#efc296',x,y-7*u,2*u,2*u)}
 if(s>=11)for(let j=Math.max(0,Math.floor(-cam.y/s));j<Math.min(96,(H-cam.y)/s);j++)for(let i=Math.max(0,Math.floor(-cam.x/s));i<Math.min(96,(W-cam.x)/s);i++){
  const p=j*96+i;if(!prey(w,p))continue
  const left=(w.hunt19?.[p]??0)-w.year,x=cam.x+(i+.5)*s,y=cam.y+(j+.6)*s
  if(left>=3){R(g,'#9b6b3d',x-3*u,y,7*u,3*u);R(g,'#b03a2e',x,y+u,2*u,2*u);for(const a of[-2,2])R(g,'#5b3a24',x+a*u,y-2*u,u,2*u)
   man(x-10*u,y+2*u,'#3f7d4a');R(g,'#7a5230',x-7*u,y-4*u,u,5*u);R(g,'#f4ead0',x-7*u+(t/90+p)%6*u,y-2*u,3*u,u);continue}
  if(left>0){for(const a of[-3,0,3])R(g,'#e9e4d4',x+a*u,y+u,2*u,u);continue}
  const k=w.ks[w.owner[p]],f=k?.cities[provinceIndex(k,p)]?.fauna
  if(k?!(f&&p%f.limit<f.wild):p%3)continue
  const X=x+Math.round(Math.sin(t/2200+p)*3)*u,eat=Math.sin(t/700+p)>.4,d=Math.cos(t/2200+p)>0?1:-1
  R(g,'#0003',X-3*u,y+3*u,7*u,u);R(g,'#b5814a',X-3*u,y-u,6*u,3*u);R(g,'#b5814a',X+(d>0?2:-3)*u,y-(eat?0:4)*u,2*u,3*u)
  for(const a of[-3,2])R(g,'#5b3a24',X+a*u,y+2*u,u,2*u)}
}
