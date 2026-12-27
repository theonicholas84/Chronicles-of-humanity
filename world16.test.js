import test from "node:test";
import assert from "node:assert/strict";
import {generate} from "./generator.js";
import {pair} from "./kingdoms.js";
import {offer,sign,cancel,kinship,treatyTick,knowledgeBonus,negotiatePeace} from "./diplomacy16.js";
import {urbanBuffer,plan} from "./urban.js";
import {appointGovernor,governorTick} from "./governor16.js";
import {decode} from "./save.js";
import {claim} from "./defense.js";
import {step} from "./simulation.js";
import {readFileSync,readdirSync} from "node:fs";

test("Dynastic proposals, treaty duration, refusal and nonaggression",()=>{
 const w=generate("Treaties"),[a,b]=w.ks,l=pair(w,0,1);l.trust=0;
 assert.equal(offer(w,a,b,l,"nap").ok,false);
 a.line.at(-1).spouse={realm:b.id};
 assert.equal(kinship(a,b),true);
 // use shared house rather than incomplete spouse in the saved fixture
 delete a.line.at(-1).spouse;a.line.at(-1).spouse=null;b.line.at(-1).house=a.line.at(-1).house;
 l.trust=30;
 assert.ok(sign(w,a,b,l,"nap").ok);assert.equal(l.nap,w.year+20);
 assert.equal(claim(w,a,b,l),null);
 assert.ok(sign(w,a,b,l,"accord").ok);
 assert.ok(cancel(w,a,b,l,"nap"));assert.equal(a.reputation16,40);
 assert.equal(l.nap,w.year);
 decode(JSON.stringify(w));
});
test("Automatic dynasty diplomacy and knowledge bonus",()=>{
 const w=generate("Kinship"),[a,b]=w.ks,l=pair(w,0,1);
 b.line.at(-1).house=a.line.at(-1).house;l.trust=60;
 treatyTick(w);
 assert.ok(l.nap>w.year && l.pact>w.year && l.accord>w.year);
 b.tech=1;assert.equal(knowledgeBonus(w,a),1.05);
});
test("Negotiated game peace lasts 12 years",()=>{
 const w=generate("Peace"),[a,b]=w.ks,l=pair(w,0,1);
 w.year=2;l.war={attacker:0,pos:b.pos,start:0,cause:0};const cash=a.cash+b.cash;
 assert.ok(negotiatePeace(w,a,b,l).ok);assert.equal(l.peace,14);assert.equal(l.war,undefined);
 assert.equal(a.cash+b.cash,cash);
});
test("Urban buffer leaves one cell on either side of an internal or foreign border",()=>{
 const w=generate("Buffer"),k=w.ks[0],b=w.ks[1];
 w.owner.fill(-1);w.land.fill(3);
 for(let y=40;y<=48;y++)for(let x=40;x<=48;x++)w.owner[y*96+x]=k.id;
 k.cities[0].pos=42*96+42;
 k.cities.push({...k.cities[0],pos:42*96+46});
 const border=42*96+44, next=42*96+45;
 assert.equal(urbanBuffer(w,k,0,border),false);
 assert.equal(urbanBuffer(w,k,1,next),false);
 assert.equal(urbanBuffer(w,k,0,k.cities[0].pos),true);
 const {plots}=plan(w,k,0);
 assert.ok(plots.length>1);
 w.owner[42*96+41]=b.id;
 assert.equal(urbanBuffer(w,k,0,43*96+41),false);
});
test("Governor aging succession and save validation",()=>{
 const w=generate("Governor"),k=w.ks[0],c=k.cities[0];
 const first=appointGovernor(w,k,c,1);assert.equal(first.role,1);
 w.year=72+first.born;
 governorTick(w,k,c,1);
 assert.equal(c.gov16.generation,1);assert.equal(c.gov16.predecessor,first.name);assert.equal(c.gov16.house,first.house);
 // Validate a genuine new appointment in an unmodified old save.
 const actual=generate("Governor save");appointGovernor(actual,actual.ks[0],actual.ks[0].cities[0],2);
 assert.equal(decode(JSON.stringify(actual)).ks[0].cities[0].gov16.role,2);
});
test("All eight V0.14 / V0.15 examples open and advance",()=>{
 for(const name of readdirSync("examples").filter(x=>x.endsWith(".json"))){
  let w=decode(readFileSync("examples/"+name,"utf8"));
  for(let i=0;i<3;i++)step(w);
  decode(JSON.stringify(w));
 }
});
