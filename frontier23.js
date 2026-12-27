import {near} from './generator.js'
import {establish} from './realms.js'
import {plan} from './urban.js'
import {log} from './history.js'
export const bounds23=(w,i)=>{
 const pad=(96-(w.size23??96))/2,x=i%96,y=Math.floor(i/96)
 return x>=pad&&y>=pad&&x<96-pad&&y<96-pad
}
export const camping=(w,k,c)=>!!w.size23&&k.tech<1&&w.year-c.year<10&&c.people<50
export function seedCamp(k){
 const c=k.cities[0]
 k.pop=c.people=32;k.food=c.stock[0]=36;k.cash=26
}
export function pioneers(w){
 if(!w.settle23||w.ks.length>=6||w.year%24!==0)return
 const realms=w.ks.filter(k=>!k.end)
 if(realms.length>=Math.floor((w.size23??96)/16))return
 const parent=realms.filter(k=>k.pop>=88&&!k.crisis&&k.food>=18&&k.cities[0].people>=48&&k.cities[0].stock[0]>=18).sort((a,b)=>b.pop-a.pop)[0]
 if(!parent)return
 let best=-Infinity,pos=-1
 for(let i=0;i<9216;i++){
  if(w.owner[i]>=0||![3,4].includes(w.land[i]))continue
  const ns=near(i)
  if(ns.filter(j=>w.land[j]>1&&w.owner[j]<0).length<3)continue
  const dist=k=>Math.hypot(i%96-k.pos%96,Math.floor(i/96)-Math.floor(k.pos/96))
  if(realms.some(k=>dist(k)<8))continue
  const score=ns.filter(j=>w.land[j]===3||w.land[j]===4).length-Math.abs(dist(parent)-10)+Math.sin(i*19+w.year)
  if(score>best){best=score;pos=i}
 }
 if(pos<0||!establish(w,pos))return
 const k=w.ks.at(-1),home=parent.cities[0]
 k.pop=k.cities[0].people=24;k.food=k.cities[0].stock[0]=18
 parent.pop-=24;home.people-=24;parent.food-=18;home.stock[0]-=18
 k.cash=k.transfer=0;k.born=w.year
 const l=w.links.find(l=>l.a===parent.id&&l.b===k.id)
 l.peace=w.year+12;l.trust=10
 w.events.shift()
 log(w,k,'didirikan 24 perantau dari '+parent.name)
 w.events[0].push(parent.id)
}
export function plots23(c){
 const p=c.people,stage=p<140?0:p<300?1:p<650?2:3
 return Math.min([7,15,28,42][stage],Math.min(32,1+Math.floor(p/22))+Math.min(10,Math.floor(p/100)))
}
export function clearTown(w,k,c){
 const areas=plan(w,k,k.cities.indexOf(c)).plots.slice(0,camping(w,k,c)?1:plots23(c))
 const urban=w.urban23??={}
 for(const [x,y] of areas){
 const pos=c.pos+Math.round(x/24)+96*Math.round(y/24)
 if(urban[pos])continue
 if(w.land[pos]===4&&!(w.cut19?.[pos]>w.year))c.stock[1]+=3
 urban[pos]=1
 }
}
