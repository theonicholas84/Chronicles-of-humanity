import test from 'node:test'
import assert from 'node:assert/strict'
import {generate} from './generator.js'
import {step} from './simulation.js'
import {decode} from './save.js'
import {fresh,projects,character,target20,openYear,relief} from './council.js'
import {assembly,treasury} from './assembly.js'
import {bustle} from './bustle.js'
test('42 proyek, batas zaman dan pergantian jalur',()=>{
 assert.equal(new Set(projects.flat()).size,42)
 const k=generate().ks[0]
 k.council=fresh()
 k.tech=0;k.council.focus=4
 openYear(k,1)
 const old=k.council.xp[4]
 k.council.focus=2
 openYear(k,2)
 assert.equal(old,k.council.xp[4])
 assert.equal(target20(k),2)
 for(let year=3;year<201;year++)openYear(k,year)
 assert.equal(target20(k),-1)
 assert.ok(k.council.dates.every(v=>v.length===1))
 k.tech=6
 for(let year=201;year<2000;year++)openYear(k,year)
 assert.ok(k.council.dates.every(v=>v.length===7))
})
test('bantuan membutuhkan jalan dan tidak menciptakan pangan',()=>{
 const k=generate().ks[0]
 k.council=fresh();k.council.year=9;k.council.relief=0;k.cost=0;k.cash=80
 k.cities=[{people:100,stock:[200]},{people:100,stock:[10],expense:0}]
 relief(k);assert.equal(k.cash,80)
 k.cities[1].road={finish:9}
 relief(k)
 assert.ok(k.cash<80)
 assert.equal(k.cash+k.cost,80)
 assert.equal(k.cities.reduce((n,c)=>n+c.stock[0],0),210)
})
test('riwayat 12 tahun, sifat, kas dan validasi data',()=>{
 const w=generate('Minerva')
 for(let i=0;i<160;i++)step(w)
 const k=w.ks.find(x=>!x.end&&x.council.history.length===12)
 assert.ok(k)
 for(const [y,cash,net,tax,exp,gold,cost,imp,rd,aid,other] of k.council.history)
  assert.equal(net,tax+exp+gold-cost-imp-rd-aid+other)
 const clone=decode(JSON.stringify(w))
 assert.equal(character(k),character(clone.ks[k.id]))
 assert.deepEqual(k.council,clone.ks[k.id].council)
 k.council.focus=15
 assert.throws(()=>decode(JSON.stringify(w)))
})
test('panel dan gambar dapat dirender tanpa mengubah simulasi',()=>{
 const w=generate()
 step(w)
 const k=w.ks[0],before=JSON.stringify(w)
 const old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){}}),toDataURL:()=>''})}
 try{
 const btn=(id,label)=>'<button>'+label+'</button>'
 for(let j=0;j<7;j++)assert.ok(assembly(w,k,btn,String,j).includes(projects[0][j]))
 assert.match(treasury(k,btn,String,-1),/Riwayat kas/)
 bustle({canvas:{width:5000,height:5000},save(){},restore(){},fillRect(){}},w,{s:37,x:0,y:0},432,2)
 assert.equal(JSON.stringify(w),before)
 }finally{globalThis.document=old}
})
