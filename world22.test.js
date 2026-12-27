import test from 'node:test'
import assert from 'node:assert/strict'
import {generate} from './generator.js'
import {permits,scene22,structure22} from './city22.js'
import {stock22,item22} from './goods22.js'
import {glades} from './nature22.js'
import {towns} from './towns.js'
import {startEra} from './realms.js'
test('bangunan mengikuti riset dan ibu kota',()=>{
 const k=generate().ks[0]
 assert.deepEqual(permits(k),[false,false,false])
 k.stateTech.points[0]=1
 assert.deepEqual(permits(k),[true,false,false])
 k.tech18=[100,0,0,0];k.stateTech.points[0]=1.3
 assert.deepEqual(permits(k),[true,true,true])
 assert.deepEqual(permits(k,1),[false,true,true])
})
test('tujuh siluet dan animasi galeri',()=>{
 const k=generate().ks[0]
 const shape=(e,t,scene=false)=>{
 const ops=[],b=(...a)=>ops.push(a)
 if(scene)scene22(b,k,e,t);else structure22(b,0,e,t,k.color)
 assert.ok(ops.every(a=>a.slice(1).every(Number.isFinite)))
 return JSON.stringify(ops)
 }
 assert.equal(new Set(Array.from({length:7},(_,n)=>shape(n,0))).size,7)
 assert.notEqual(shape(6,0,true),shape(6,500,true))
})
test('14 komoditas dengan gambar unik',()=>{
 assert.equal(new Set(stock22.map(item22)).size,14)
 for(const name of stock22)assert.match(item22(name),/<path/)
})
test('peta dan permukiman pada tujuh era tidak mengubah data',()=>{
 for(let n=0;n<=6;n++){
 const w=generate('Galeri',1);w.cap=6;startEra(w,n)
 const old=JSON.stringify(w),cam={x:0,y:0,s:28}
 let ops=0
 const c={canvas:{width:2800,height:2800},save(){},restore(){},translate(){},scale(){},fillRect(...args){ops++;assert.ok(args.every(Number.isFinite))}}
 towns(c,w,cam,580,false,0)
 glades(c,w,cam,580)
 assert.ok(ops>0);assert.equal(JSON.stringify(w),old)
 }
})
