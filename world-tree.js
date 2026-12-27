import {arts23,sites23,bonus23,skills23,villageLevel} from './villages23.js'
import {eras} from './generator.js'
import {paths} from './technology.js'
import {steps,benefits,when} from './inventions.js'
import {fields,names,buildings18,need18} from './arsenal18.js'
import {lore,ranks} from './seasons.js'
import {branches,projects,effects,fresh,cost20,target20} from './council.js'
import {icon19} from './frontier.js'
import {harbors,vessels} from './maritime.js'

const rails=['Pangan etnis','Kriya etnis','Administrasi','Prasarana',...fields,...branches,'Permukiman']
export function graph(w,k){
 const list=[],levels=ranks(w,k),d=k.council??fresh()
 const add=(id,label,row,era,col,req,progress,effect,owner,key,year=null)=>{
  const done=progress>=1
  list.push({id,label,row,era,x:era*576+col*138+18,y:row*66+12,req,done,pct:done?100:Math.min(99,Math.max(0,Math.floor(progress*100))),effect,owner,key,year})
 }
 for(let j=0;j<4;j++){
  const t=j<2?w.peoples[k.culture]:k.stateTech,i=j%2
  for(let n=0;n<7;n++){
   const id=j*18+3*n
   add('b'+j+n,lore[j][n],j,n,0,n?[id-1]:[],levels[j]>n?1:0,
   ['Panen +0,9%','Tambang +1 lokasi','Kesejahteraan naik setelah tingkat awal','Nilai emas +1 dan ruang stok +8'][j],t,i)
   if(n===6)continue
   for(let m=0;m<3;m++){
    const deps=m?[id+m-1]:['b'+j+n,...(n?[id-1+(i?-18:18)]:[])]
    if(j>=2&&m===2)deps.push(n*3+2,n*3+20)
    const val=t.points[i]-n,threshold=[0,.3,.6][m],end=[.3,.6,1][m]
    add(id+m,m===2?paths[j][n+1]:steps[j][n*2+m],j,n,m+1,deps,
     val>=end?1:(val-threshold)/(end-threshold),benefits[j][m]+(j===3&&m===2&&[0,2,4].includes(n)?' · Akses '+harbors[(n+2)/2]+' dan '+vessels[(n+2)/2]:''),t,i,when(t,i,n,m))
   }
   const p=k.tech18?.[j]??0
   add('a'+j+n,names[j][n],4+j,n,2,[need18(j,n),...(n?['a'+j+(n-1)]:[])],(p-n*100)/100,'Bangunan · '+buildings18[j][n],k,j)
  }
 }
 for(let j=0;j<6;j++)for(let n=0;n<7;n++){
  const a=d.dates[j],deps=n?['p'+j+(n-1),35+3*n,53+3*n]:[]
  add('p'+j+n,projects[j][n],8+j,n,1,deps,a.length>n?1:a.length===n?d.xp[j]/cost20(n):0,effects[j]+' · '+cost20(n)+' poin',d,j,a[n]??null)
 }
 if(w.size23)for(let n=0;n<7;n++){
  const j=skills23[n],need=['p'+j+n,...(n?['v'+(n-1)]:[])]
  add('v'+n,arts23[n],14,n,2,need,villageLevel(k)>n?1:0,sites23[n]+' · '+bonus23[n],d,j,d.dates[j][n]??null)
 }
 const by=new Map(list.map(o=>[o.id,o]))
 for(const o of list){
  o.lock=!o.done&&(o.req.some(id=>!by.get(id).done)||(o.row>=8?Math.floor(k.tech)<o.era:o.era>=w.cap))
  o.focus=o.owner[o.owner===k?'focus18':'focus']===o.key
 }
 return list
}
export function worldTree(w,esc,show,store,initial,applied=false){
 let k=w.ks[initial]&&!w.ks[initial].end?w.ks[initial]:w.ks.find(x=>!x.end)
 if(!k)return
 show('Teknologi dunia','<div id="atlas21"></div>',true)
 const root=document.querySelector('#atlas21'),q=s=>root.querySelector(s)
 root.parentElement.classList.add('tree21')
 root.innerHTML='<div class="command21"><select aria-label="Kerajaan">'+w.ks.filter(x=>!x.end).map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('')+'</select><input type="search" placeholder="Cari teknologi…" aria-label="Cari teknologi"><button data-next>Temukan</button><select aria-label="Lompat ke jalur" id="jump21"><option value="">Jalur…</option>'+rails.map((r,i)=>'<option value="'+i+'">'+r+'</option>').join('')+'</select><strong></strong><button data-zoom>75%</button></div><div class="ages21">'+eras.map((s,i)=>'<button data-age="'+i+'">'+s+'</button>').join('')+'</div><div class="space21" tabindex="0" aria-label="Pohon riset, geser untuk menjelajahi"><div class="mesh21"></div></div><div class="note21"></div>'
 const viewport=q('.space21'),mesh=q('.mesh21'),note=q('.note21')
 let nodes,by,selected,scale=1
 q('select').value=k.id
 function render(){
  k.council??=fresh()
  nodes=graph(w,k);by=new Map(nodes.map(o=>[o.id,o]))
  q('strong').textContent=nodes.filter(o=>o.done).length+' / '+nodes.length
  const paths=nodes.flatMap(o=>o.req.map(key=>{
    const a=by.get(key),x=a.x+122,y=a.y+25,X=o.x,Y=o.y+25
    const route=a.row===o.row?'M'+x+' '+y+'H'+X:'M'+x+' '+y+'h7V'+(Y-30)+'H'+(X-7)+'V'+Y+'H'+X
    return '<path data-to="'+o.id+'" stroke="'+(a.done?'#75baa0':'#435c6b')+'" d="'+route+'"/>'
  })).join('')
  mesh.innerHTML='<svg width="4032" height="1012" fill="none" stroke-width="1.7">'+paths+'</svg>'+eras.map((e,i)=>'<div class="era21">'+e+'</div>').join('')+nodes.map(o=>'<button data-node="'+o.id+'" style="left:'+o.x+'px;top:'+(o.y+32)+'px" class="'+(o.done?'known21':o.lock?'locked21':'ready21')+'">'+icon19([0,1,2,3,2,1,3,1,0,1,4,3,2,1,2][o.row])+'<span>'+o.label+'</span><small>'+(o.done?'✓':o.lock?'◆':o.pct+'%')+(o.focus?' ★':'')+'</small></button>').join('')
 }
 function select(o,move=true){
  if(!o)return
  selected=o
  q('#jump21').value=o.row
  for(const b of mesh.querySelectorAll('[data-node]')){
   b.classList.toggle('picked21',b.dataset.node===String(o.id))
   b.classList.toggle('parent21',o.req.some(id=>String(id)===b.dataset.node))
  }
  for(const path of mesh.querySelectorAll('path'))path.classList.toggle('lit21',path.dataset.to===String(o.id))
  for(const a of root.querySelectorAll('[data-age]'))a.classList.toggle('gold',+a.dataset.age===o.era)
  const hot=q('.ages21 .gold')
  if(hot)q('.ages21').scrollLeft=hot.offsetLeft-q('.ages21').clientWidth/2+hot.offsetWidth/2
  const peers=w.ks.filter(x=>!x.end&&graph(w,x).find(n=>n.id===o.id).done)
  const prior=o.req.map(id=>'<button data-link="'+id+'">'+(by.get(id).done?'✓ ':'')+by.get(id).label+'</button>').join('')
  note.innerHTML='<div><b>'+o.label+'</b> · '+rails[o.row]+' · '+(o.done?'Dikuasai'+(o.year>0?' tahun '+o.year:''):o.lock?'Terkunci':o.pct+'%')+'<br>'+o.effect+'<br><small>'+(o.row<2?'Bersama etnis '+esc(w.names.cultures[k.culture])+' · ':'')+'Dikuasai '+peers.length+' negeri'+(peers.length?' · '+peers.map(x=>esc(x.name)).join(', '):'')+'</small></div><div>'+(prior?'Syarat '+prior:'Sejak '+eras[o.era])+(o.row>=8&&prior?' · '+eras[o.era]:'')+(o.era>=w.cap&&o.row<8&&!o.done?' · Batas era dunia':'')+' <button class="gold" data-focus>'+(o.focus?'Lepas fokus':'Fokus jalur')+'</button></div>'
  if(move)viewport.scrollTo({left:(o.x+61)*scale-viewport.clientWidth/2,top:(o.y+57)*scale-viewport.clientHeight/2})
 }
 function start(){
  render()
  const j=target20(k)
  select(applied?nodes.find(o=>o.row>=4&&o.row<8&&!o.done)??nodes[0]:nodes.find(o=>!o.done&&!o.lock&&o.row<4)??by.get('p'+j+k.council.dates[j]?.length)??nodes[0])
 }
 q('select').onchange=e=>{k=w.ks[+e.target.value];start()}
 function find(next){
  const text=q('input').value.trim().toLowerCase(),hits=nodes.filter(o=>o.label.toLowerCase().includes(text))
  q('[data-next]').textContent=hits.length?'Temukan':'Nihil'
  if(hits.length&&text)select(hits[next?(hits.indexOf(selected)+1)%hits.length:0])
 }
 q('#jump21').onchange=e=>{
  if(e.target.value==='')return
  const line=nodes.filter(o=>o.row===+e.target.value)
  select(line.find(o=>!o.done)??line.at(-1))
 }
 q('input').oninput=()=>find(false)
 q('input').onkeydown=e=>{if(e.key==='Enter')find(true)}
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const a=b.dataset
  if('node'in a||'link'in a)select(nodes.find(o=>String(o.id)===(a.node??a.link)),'link'in a)
  if('age'in a)select(nodes.find(o=>o.era===+a.age&&o.row===selected.row)??nodes.find(o=>o.era===+a.age))
  if('focus'in a){
   selected.owner[selected.owner===k?'focus18':'focus']=selected.focus?-1:selected.key
   store();render();select(by.get(selected.id),false)
  }
  if('next'in a)find(true)
  if('zoom'in a){scale=scale===1?.75:1;mesh.style.zoom=scale;b.textContent=scale===1?'75%':'100%';select(selected)}
 }
 let drag
 viewport.onpointerdown=e=>{if(e.pointerType==='mouse')drag=[e.clientX,e.clientY,viewport.scrollLeft,viewport.scrollTop]}
 viewport.onpointermove=e=>{
  if(!drag||!(e.buttons&1))return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(Math.abs(dx)+Math.abs(dy)>5){viewport.setPointerCapture(e.pointerId);viewport.scrollLeft=drag[2]-dx;viewport.scrollTop=drag[3]-dy}
 }
 viewport.onpointerup=viewport.onpointercancel=()=>drag=null
 start()
}
