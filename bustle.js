import {clock} from './freight.js'
// Draw from the current year's production without advancing simulation state.
export function bustle(g,w,cam,t,layer){
 const {s}=cam
 if(s<13&&layer!==2)return
 const f=clock.get(w)??0
 const px=p=>cam.x+(p%96+.5)*s,py=p=>cam.y+(Math.floor(p/96)+.5)*s
 const visible=(x,y)=>x>-60&&x<g.canvas.width+60&&y>-60&&y<g.canvas.height+60
 const box=(col,x,y,a,b)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),a,b)}
 g.save()
 for(const k of w.ks){
  if(k.end)continue
  for(const c of k.cities){
   const path=c.road?.path
   if(path?.length>1&&c.cargo19&&c.road.finish<=w.year){
    const u=(c.cargo19>0?f:1-f)*(path.length-1)
    const i=Math.min(path.length-2,Math.floor(u)),a=path[i],b=path[i+1]
    const x=px(a)+(px(b)-px(a))*(u-i),y=py(a)+(py(b)-py(a))*(u-i)+Math.round(Math.sin(u*8))
    if(visible(x,y)){
     box('#13262d88',x-7,y+4,14,3)
     box('#41292a',x-6,y,12,4)
     box('#cc894e',x-5,y,10,2)
     for(const q of [-4,3]){
      box('#281f28',x+q-1,y+3,4,4)
      box('#d9ab64',x+q,y+4,2,2)
      box('#8da9bf',x+q-1,y-3,4,3)
      box('#d1f0ea',x+q,y-3,3,1)
     }
     box('#e5a055',x-2,y-4,4,4)
    }
   }
   const x=px(c.pos),y=py(c.pos)
   if(!visible(x,y)||s<18)continue
   const phase=t/800+c.pos
   if(c.fire20){
    const ox=x+.32*s,oy=y-.22*s
    box('#503238',ox-2,oy-7,5,9)
    box('#ffc056',ox-1,oy-2,3,3)
    for(let i=0;i<5;i++){
     const age=(phase+i/5)%1
     g.globalAlpha=.66*(1-age)
     const size=2+Math.floor(age*6)
     box('#f2e6cb',ox+age*10+Math.sin(phase*3+i)*2,oy-8-age*24,size,size)
    }
    g.globalAlpha=1
   }
   if(c===k.cities[0]&&s>=28){
    const ox=x-.35*s,oy=y-.37*s
    box('#442d30',ox,oy-8,2,18)
    box('#ffd283',ox-1,oy-10,4,3)
    for(let i=0;i<12;i++){
     const wave=Math.sin(i*.55-phase*5)*i*.15
     box('#16242d',ox+2+i,oy-7+wave,1,9)
     box(k.color,ox+2+i,oy-6+wave,1,7)
     box('#fff4ca',ox+2+i,oy-4+wave,1,1)
    }
    if(k.council?.dates.some(a=>a.at(-1)===w.year)){
     for(let j=0;j<8;j++){
      const u=j*Math.PI/4,r=6+f*21
      box('#ffe097',x+r*Math.cos(u),oy+r*Math.sin(u)-f*13,3,3)
     }
    }
   }
  }
 }
 g.restore()
}
