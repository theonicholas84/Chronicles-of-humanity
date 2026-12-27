import test from 'node:test'
import assert from 'node:assert/strict'
import {generate} from './generator.js'
import {step} from './simulation.js'
import {decode} from './save.js'
import {graph} from './world-tree.js'
import {camping,clearTown,bounds23,pioneers} from './frontier23.js'
import {camp23,workshop23,villageLevel} from './villages23.js'
import {attackChance} from './defense.js'
import {battle} from './motions.js'
import {toolbar} from './court13.js'
test('Ukuran dan tipe generator, pemuatan kerajaan tunggal',()=>{
 for(let size of [48,72,96]) for(let m=0;m<9;m++){
 const w=generate('Tenda',m,1,size)
 assert.equal(w.ks.length,1)
 assert.ok(w.land.every((v,i)=>v<2||bounds23(w,i)))
 assert.equal(w.ks[0].pop,32)
 assert.ok(camping(w,w.ks[0],w.ks[0].cities[0]))
 step(w);decode(JSON.stringify(w))
 }
})
test('Perantauan memakai penduduk dan bekal asli, bisa dimatikan',()=>{
 const w=generate('Theo',0,1,72),k=w.ks[0],c=k.cities[0]
 w.year=24;k.pop=c.people=125;k.food=c.stock[0]=80
 w.settle23=false;pioneers(w);assert.equal(w.ks.length,1)
 w.settle23=true;pioneers(w);assert.equal(w.ks.length,2)
 assert.equal(k.pop+w.ks[1].pop,125);assert.equal(k.food+w.ks[1].food,80)
 assert.ok(!camping(w,k,c))
})
test('Kota menebang pohon hanya sekali',()=>{
 const w=generate('Jati',0,1,72),k=w.ks[0],c=k.cities[0]
 w.land[c.pos]=4
 clearTown(w,k,c);clearTown(w,k,c)
 assert.equal(c.stock[1],3);assert.equal(w.urban23[c.pos],1)
})
test('Riset permukiman terhubung dengan proyek, 5 tombol utama',()=>{
 const w=generate('Tenda',1,1,72),k=w.ks[0]
 const a=graph(w,k)
 assert.equal(new Set(a.map(o=>o.label)).size,173)
 for(const o of a)assert.ok(o.req.every(id=>a.some(n=>n.id===id)))
 assert.equal(villageLevel(k),0)
 k.council={dates:Array.from({length:6},()=>Array(7).fill(1))}
 assert.equal(villageLevel(k),7)
 assert.equal((toolbar().match(/<button/g)||[]).length,5)
})
test('Animasi baru dan agresivitas bertingkat',()=>{
 const w=generate('Uji',1,2,48),[a,b]=w.ks
 const chances=[0,1,2].map(n=>{w.aggression23=n;return attackChance(w,a,b)})
 assert.ok(chances[0]<chances[1]&&chances[1]<chances[2])
 const ops=t=>{
 let out=[]
 const box=(...args)=>out.push(args)
 camp23(box,t,a.color)
 for(let i=0;i<7;i++)workshop23(box,i,t,a.color)
 for(let k of [a,b]){k.tech18=[400,500];k.army17={active:30}}
 battle({save(){},translate(){},scale(){},strokeText(){},fillText(){},restore(){},fillRect:box},w,{s:26,x:0,y:0},{a:0,b:1,war:{attacker:0,pos:a.pos}},t)
 return out}
 assert.notDeepEqual(ops(0),ops(480))
})
