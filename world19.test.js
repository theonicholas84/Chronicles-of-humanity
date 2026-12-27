import test from 'node:test'
import assert from 'node:assert/strict'
import {generate} from './generator.js'
import {step} from './simulation.js'
import {decode} from './save.js'
import {lore,weather,convoy19,refine,welfare} from './seasons.js'
test('28 dasar dan tiga kondisi cuaca',()=>{
 assert.equal(new Set(lore.flat()).size,28)
 assert.equal(new Set(Array.from({length:16},(_,year)=>weather({year,seed:'a'}))).size,3)
})
test('peleburan perunggu memakai kayu, alat, kota kosong',()=>{
 const w=generate(),k=w.ks[0],c=k.cities[0]
 k.tech=1;c.stock[1]=6;c.metal19=[1,1,0,0,0,0,0]
 refine(w,k,c,[])
 assert.equal(c.stock[1],3);assert.equal(c.metal19[4],1);assert.ok(c.tools19)
 c.people=0;welfare(w,k,c,0,0);assert.ok(Number.isFinite(c.sol19))
})
test('salju membatasi pengiriman dan tidak menggandakan mineral',()=>{
 const cities=[9,0].map(n=>({road:{finish:1},metal19:[n,0,0,0,0,0,0],flow19:Array(7).fill(0)}))
 convoy19({year:12,seed:''},{cities})
 assert.deepEqual(cities.map(c=>c.metal19[0]),[8,1])
})
test('penyimpanan dan standar hidup',()=>{
 let w=generate('Foundry')
 for(let i=0;i<120;i++)step(w)
 w=decode(JSON.stringify(w))
 for(const k of w.ks)for(const c of k.cities)if(c.metal19){
 assert.ok(c.sol19>=0&&c.sol19<=100);assert.ok(c.metal19.every(x=>Number.isInteger(x)&&x>=0))}
})
