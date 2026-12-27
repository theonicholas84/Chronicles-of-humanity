import {eras} from './generator.js'
import {styles,permits,scene22} from './city22.js'
import {stock22,item22} from './goods22.js'
export function gallery22(w,k,esc,btn,show,quiet){
 const open=permits(k),real=Math.floor(k.tech)
 show('Arsitektur · '+esc(k.name),'<div class="gallery22"><canvas width="192" height="88"></canvas><div class="selector22"><button aria-label="Sebelumnya">◀</button><b></b><button aria-label="Berikutnya">▶</button></div><div class="unlock22">'+['Istana · Sensus','Barak · Perisai anyam','Patung · Segel resmi'].map((s,i)=>'<span class="'+(open[i]?'got22':'')+'">'+(open[i]?'✓ ':'◇ ')+s+'</span>').join('')+'</div><small>Pratinjau gaya tiap zaman mengikuti riset negeri saat ini. Istana hanya di ibu kota. Barak dan patung perlu petak kota yang cukup.</small><h3>Komoditas</h3><div class="wares22">'+stock22.map(s=>'<span>'+item22(s)+s+'</span>').join('')+'</div>'+btn('center22','Lihat ibu kota','gold')+btn('registry','Teknologi dunia')+'</div>',true)
 const root=document.querySelector('.gallery22'),ctx=root.querySelector('canvas').getContext('2d')
 let era=real,last=-500
 const b=(c,x,y,l,h)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(l),Math.round(h))}
 function paint(t){scene22(b,k,era,t)}
 function choose(n){
  era=(n+7)%7
  root.querySelector('b').textContent=eras[era]+' · '+styles[era]+(real===era?' ✓':'')
  paint(0)
 }
 root.querySelectorAll('.selector22 button').forEach((b,i)=>b.onclick=()=>choose(era+(i?1:-1)))
 choose(real)
 function frame(t){
  if(!root.isConnected||root.closest('aside').hidden)return
  if(t-last>65){last=t;paint(t)}
  requestAnimationFrame(frame)
 }
 if(!quiet)requestAnimationFrame(frame)
}
