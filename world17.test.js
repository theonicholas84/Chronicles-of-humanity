import test from 'node:test';
import assert from 'node:assert/strict';
import {generate} from './generator.js';
import {step} from './simulation.js';
import {decode} from './save.js';
import {army,militaryTick,cityRank,cityTick,migrate,price17,coinage,tradeReady} from './living17.js';
import {provinceCapacity,provinceRequirement,settle} from './kingdoms.js';
import {market,sync} from './economy.js';
test("V17: research gate, cooldown and thresholds",()=>{
 const w=generate("V17"), k=w.ks[0];
 for(const [v,cap] of [[0,1],[.3,1],[.6,2],[2,3],[3,4],[4,6],[5,8],[6,12]]){
 k.stateTech.points[0]=v;assert.equal(provinceCapacity(k),cap);
 }
 assert.equal(provinceRequirement(k).cooldown,25);
 assert.equal(provinceRequirement(k).stability,65);
 w.year=24;settle(w,k,500);assert.equal(k.cities.length,1);
});
test("V17: scarcity pricing and trade unlocked by research",()=>{
 const w=generate(),[a,b]=w.ks,l=w.links[0],x=a.cities[0],y=b.cities[0];
 l.trust=30;w.year=10;w.land.fill(3);x.pos=100;y.pos=105;
 a.food=600;b.food=0;sync(a);sync(b);
 market(w,l);assert.equal(w.shipments.length,0);
 a.stateTech.points[1]=b.stateTech.points[1]=.3;
 assert.ok(tradeReady(a));market(w,l);assert.ok(w.shipments.length>0);
 assert.equal(coinage(a),false);a.stateTech.points[0]=1.6;assert.equal(coinage(a),true);
 y.stock[5]=0;const high=price17(y,5);y.stock[5]=200;assert.ok(price17(y,5)<high);
});
test("V17: army consumes cash and supplies and is population bounded",()=>{
 const w=generate(),k=w.ks[0],c=k.cities[0];
 k.pop=500;k.cash=200;k.food=500;c.work={tools:18};let before=k.cash;
 militaryTick(w,k);assert.ok(army(k).active>0);assert.ok(army(k).active+army(k).reserve<=army(k).potential);
 assert.ok(k.cash<before && k.food<500);
 k.cash=0;militaryTick(w,k);assert.equal(army(k).active,0);
});
test("V17: housing consumes inputs; population shares migrate conservatively",()=>{
 const w=generate(),k=w.ks[0],c=k.cities[0];w.year=4;k.cash=100;
 c.people=150;c.living17={housing:140,comfort:30,kind:0,rank:"Desa"};c.work={boards:10,tools:8};c.stock[2]=5;c.stock[1]=20;
 cityTick(w,k,c);assert.equal(c.living17.housing,180);assert.equal(c.work.boards,8);
 const other={...c,people:100,living17:{housing:300,comfort:100}};c.living17.comfort=20;k.cities.push(other);
 const pop=c.people+other.people;migrate(k);assert.equal(c.people+other.people,pop);assert.ok(other.people>100);
 assert.deepEqual([100,200,400,700].map(cityRank),["Desa","Kota kecil","Kota besar","Metropolis"]);
});
test("V17: saved new fields remain readable",()=>{
 const w=generate("Save17");for(let j=0;j<8;j++)step(w);
 const v=decode(JSON.stringify(w));assert.ok(v.ks[0].army17);assert.ok(v.ks[0].cities[0].living17);
 step(v);decode(JSON.stringify(v));
});
test("V17: province entry and all four tabs render through actual control handler",async()=>{
 const {controls}=await import('./play.js');const w=generate("Province17");step(w);
 let markup='';const old=globalThis.document;globalThis.document={querySelector:()=>null,createElement:()=>({getContext:()=>({fillRect(){}}),toDataURL:()=>"data:image/png;base64,"})};
 try{
 const a=controls({world:()=>w,index:()=>0,show:(_,html)=>markup=html,btn:(id,label)=>'<button data-a="'+id+'">'+label+'</button>',esc:s=>s,close:()=>{},refresh:()=>{},detail:()=>{},notice:()=>{}});
 for(const tab of ['overview','gov','econ','infra']){
 assert.ok(a.handle('provt16_0_0_'+tab));assert.ok(markup.includes('Ringkasan'));assert.ok(markup.includes(w.ks[0].name));
 }
 a.handle('provt16_0_0_overview');assert.ok(markup.includes('kemakmuran'));
 a.handle('provt16_0_0_econ');assert.ok(markup.includes('Harga*'));
 }finally{globalThis.document=old;}
});
