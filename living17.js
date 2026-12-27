import {pay} from "./timber.js";
export const coinage = k => (k.stateTech?.points?.[0] ?? 0) >= 1.6;
export const tradeReady = k => (k.stateTech?.points?.[1] ?? 0) >= 0.3;
export const cityRank = p => p < 140 ? "Desa" : p < 300 ? "Kota kecil" : p < 650 ? "Kota besar" : "Metropolis";
export const specialties = ["Pertanian","Industri","Perdagangan","Pemerintahan"];
export function specialty(c,k) {
  if(c === k.cities[0] && k.stateTech.points[0] >= 1) return 3;
  if(c.port >= 0 && c.ships || c.works === 2) return 2;
  if((c.output[3]??0)+(c.output[2]??0) >= 5 && c.people>=100) return 1;
  return 0;
}
export function price17(c,j) {
  const need = j===0 ? Math.ceil(c.people*1.32) : j===5 ? Math.ceil(c.people/14) : j===4 ? Math.ceil(c.people/30)+3 : 12;
  const base=[1,1,1,2,1,3][j];
  return Math.max(1,Math.min(6,Math.round(base*(1.6-.7*Math.min(2,c.stock[j]/Math.max(1,need))))));
}
export function army(k) {
  if(k.end) return {active:0,reserve:0,potential:0,cost:0};
  const potential=Math.floor(k.pop*.16), active=Math.min(potential,k.army17?.active??Math.floor(k.pop*.025));
  return {active,reserve:Math.max(0,Math.min(potential-active,Math.floor(k.pop*.06))),potential,cost:k.army17?.cost??0};
}
export function militaryTick(w,k) {
  const a=army(k), fighting=w.links.some(l=>l.war && [l.a,l.b].includes(k.id));
  const target=Math.floor(k.pop*(fighting ? .09 : .025+Math.min(.035,k.tech*.006)));
  const affordable=Math.min(a.potential,Math.floor(k.cash*12),Math.floor(k.food*.35));
  const recruit=Math.max(0,Math.min(target-a.active,affordable-a.active,Math.ceil(k.pop*.008)));
  const equipment=k.cities.reduce((n,c)=>n+(c.work?.tools??0),0);
  let n=Math.min(affordable,a.active+Math.min(recruit,equipment*5));
  if(n>target) n=Math.max(target,n-Math.ceil(k.pop*.008));
  let used=Math.ceil(Math.max(0,n-a.active)/5);
  for(const c of k.cities){if(!used||!c.work)continue;const q=Math.min(used,c.work.tools);c.work.tools-=q;used-=q;}
  const cost=Math.ceil(n/45);
  k.cash-=Math.min(k.cash,cost); k.cost+=cost;
  k.food-=Math.min(k.food,Math.ceil(n*.15));
  k.army17={active:n,cost};
}
export function cityTick(w,k,c) {
  const kind=specialty(c,k), prev=c.living17;
  const housing = prev?.housing??Math.max(140,Math.ceil(c.people/40)*40);
  const comfort=Math.max(0,Math.min(100,Math.round(85 - 100*c.shortage/Math.max(1,c.people) - Math.max(0,c.people-housing)*.14 + Math.min(10,c.stock[5]))));
  let homes=housing;
  if(c.people>housing*.8 && c.work?.boards>=2 && c.stock[2]>=1 && k.cash>35 && w.year%4===0 && pay(k,c,.5)){
    c.work.boards-=2;c.stock[2]=Math.max(0,c.stock[2]-1);k.cash-=3;k.cost+=3;c.expense+=3;c.balance-=3;homes+=40;c.built=w.year+3;
  }
  c.living17={kind,housing:homes,comfort,rank:cityRank(c.people)};
}
export function migrate(k) {
  const list=k.cities.filter(c=>c.living17);
  if(list.length<2)return;
  const from=list.reduce((a,b)=>a.living17.comfort<b.living17.comfort?a:b);
  const to=list.reduce((a,b)=>a.living17.comfort>b.living17.comfort?a:b);
  if(to.living17.comfort-from.living17.comfort<20)return;
  const n=Math.max(0,Math.min(Math.floor(from.people*.012),from.people-12,to.living17.housing-to.people));
  from.people-=n;to.people+=n;
}
