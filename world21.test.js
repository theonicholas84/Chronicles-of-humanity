import test from 'node:test'
import assert from 'node:assert/strict'
import {generate} from './generator.js'
import {step} from './simulation.js'
import {decode} from './save.js'
import {graph,worldTree} from './world-tree.js'
import {upgrade,portTick,strategy,knots,loads,reach} from './maritime.js'
import {send} from './freight.js'
import {civic21,pier21,ship21} from './craft21.js'
import {startEra} from './realms.js'
test('166 teknologi unik, prasyarat tanpa siklus dan posisi terpisah',()=>{
 const w=generate(),a=graph(w,w.ks[0])
 assert.equal(a.length,166)
 for(const pick of [o=>o.id,o=>o.label,o=>o.x+','+o.y])assert.equal(new Set(a.map(pick)).size,166)
 const seen=new Set()
 function visit(o,path=[]){
  assert.ok(o);assert.ok(!path.includes(o.id))
  if(seen.has(o.id))return
  for(const id of o.req)visit(a.find(x=>x.id===id),[...path,o.id])
  seen.add(o.id)
 }
 for(const o of a)visit(o)
})
test('satu halaman untuk seluruh riset, pencarian dan fokus tersimpan',()=>{
 const w=generate(),k=w.ks[0],old=globalThis.document,parts={}
 const root={parentElement:{classList:{add(){}}},querySelectorAll:()=>[],querySelector:key=>parts[key]??=( {querySelectorAll:()=>[],scrollTo(){},style:{}} )}
 globalThis.document={querySelector:()=>root}
 try{
 worldTree(w,String,()=>{},()=>{},0)
 const click=dataset=>root.onclick({target:{closest:()=>({dataset})}})
 for(const id of ['0','b10','a20','p40']){
 click({node:id});click({focus:''})
 assert.equal(parts['.mesh21'].innerHTML.match(/data-node=/g).length,166)
 }
 assert.equal(k.focus18,2);assert.equal(k.council.focus,4);assert.equal(w.peoples[k.culture].focus,1)
 parts.input.value='Lokomotif';parts.input.oninput()
 assert.match(parts['.note21'].innerHTML,/Lokomotif/)
 click({zoom:''});assert.equal(parts['.mesh21'].style.zoom,.75)
 decode(JSON.stringify(w))
 }finally{globalThis.document=old}
})
test('galangan dan kelas kapal dibatasi teknologi, stok, jeda dan kebijakan',()=>{
 const w=generate(),k=w.ks[0],c=k.cities[0]
 c.port=4;c.ships=1;c.stock[1]=200;c.stock[2]=200;k.cash=500;k.sea21=1
 const spend=n=>k.cash-=n
 portTick(w,k,c,spend);assert.equal(k.cash,500)
 k.stateTech.points[1]=5;portTick(w,k,c,spend);assert.equal(c.dock21,1)
 portTick(w,k,c,spend);assert.equal(c.fleet21,undefined)
 k.sea21=2;w.year=4;portTick(w,k,c,spend);assert.equal(c.fleet21,undefined)
 k.sea21=1
 for(let year=4;year<=20;year+=4){w.year=year;portTick(w,k,c,spend)}
 assert.equal(c.fleet21,3);assert.equal(upgrade(k,c),null)
 assert.equal(k.cash,404);assert.equal(c.stock[1],158);assert.equal(c.stock[2],188)
})
test('kapal uap mempercepat pengiriman',()=>{
 const w=generate(),[a,b]=w.ks.map(k=>k.cities[0])
 for(let n=0;n<4;n++){a.fleet21=n;send(w,a,b,0,5,Array(101).fill(1),true,false,knots[n])}
 assert.deepEqual(w.cargo.map(r=>r.due),[5,4,3,2])
 assert.ok(loads[3]>loads[0]&&reach[3]>reach[0])
})
test('strategi disesuaikan dengan ancaman, suplai, dan anggaran',()=>{
 const w=generate('Aruna',1),k=w.ks[0]
 k.food=0;assert.equal(strategy(w,k),1)
 k.food=k.pop;k.cash=0;assert.equal(strategy(w,k),3)
 k.cash=200;k.stability=90;k.cities[0].port=1;w.trade=true;assert.equal(strategy(w,k),5)
 w.links.find(l=>l.a===k.id||l.b===k.id).war={};assert.equal(strategy(w,k),2)
})
test('animasi piksel dan data dunia tingkat lanjut',()=>{
 const w=generate('Pelaut',1);w.cap=6;startEra(w,6)
 for(let i=0;i<100;i++)step(w)
 const saved=decode(JSON.stringify(w))
 const k=saved.ks.find(x=>!x.end)
 k.council.dates=Array.from({length:6},()=>[1])
 const frames=t=>{
 const ops=[],draw=(...a)=>ops.push(a)
 for(let n=0;n<4;n++){ship21(draw,n,t,k.color);pier21(draw,n,t)}
 for(const slot of [5,7,9,11,13,15])assert.ok(civic21(draw,0,0,slot,k,t))
 return ops}
 assert.notDeepEqual(frames(0),frames(800))
 k.cities[0].dock21=8;assert.throws(()=>decode(JSON.stringify(saved)))
})
