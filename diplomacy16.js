// Optional save fields preserve compatibility with existing worlds.
import { log } from "./history.js";
export const treaties = {
 nap:{name:"Pakta nonagresi",duration:20,threshold:35},
 pact:{name:"Aliansi",duration:30,threshold:60},
 accord:{name:"Perjanjian dagang",duration:15,threshold:25}
};
const active = (w,l,key) => (l[key] ?? 0) > w.year;
export function kinship(a,b) {
 const A=a.line?.at(-1), B=b.line?.at(-1);
 if(!A || !B) return false;
 const parentA=a.line[A.parent], parentB=b.line[B.parent];
 return A.house===B.house || A.spouse?.realm===b.id ||
 B.spouse?.realm===a.id || parentA?.spouse?.realm===b.id ||
 parentB?.spouse?.realm===a.id;
}
export function successionClaim(a,b) {
 const p=a.line?.at(-1), q=b.line?.at(-1);
 if(!p || !q) return false;
 const parent=a.line[p.parent];
 return (parent?.spouse?.realm===b.id || p.house===q.house) &&
   !q.heir && [0,3].includes(b.government);
}
export function offer(w,a,b,l,key) {
 const t=treaties[key];
 if(!t || !a || !b || !l || a.end || b.end || l.war)
 return {ok:false,reason:"Tidak tersedia ketika konflik aktif atau negeri telah berakhir."};
 const family=kinship(a,b)?15:0, reputation=Math.round(((a.reputation16??50)-50)/5);
 const score=l.trust+family+reputation;
 if(active(w,l,key)) return {ok:false,reason:"Perjanjian ini masih berlaku.",score};
 if(key==="accord"&&!w.trade) return {ok:false,reason:"Perdagangan dunia ditutup.",score};
 if(key==="pact" && (a.stability<45||b.stability<45))
 return {ok:false,reason:"Stabilitas kedua negeri perlu minimal 45.",score};
 return {ok:score>=t.threshold,score,reason:
   "Kepercayaan "+l.trust+" · hubungan wangsa +"+family+" · reputasi "+(reputation>=0?"+":"")+reputation+
   " · ambang "+t.threshold};
}
function note(w,a,b,s) { log(w,a,b.name+" · "+s); w.events[0].push(b.id); }
export function sign(w,a,b,l,key) {
 const o=offer(w,a,b,l,key);
 if(!o.ok) return o;
 l[key]=w.year+treaties[key].duration;
 l.trust=Math.min(100,l.trust+4);
 a.reputation16=Math.min(100,(a.reputation16??50)+1);
 b.reputation16=Math.min(100,(b.reputation16??50)+1);
 note(w,a,b,treaties[key].name+" disepakati hingga "+l[key]);
 return o;
}
export function cancel(w,a,b,l,key) {
 if(!treaties[key] || !active(w,l,key)) return false;
 l[key]=w.year;
 l.trust=Math.max(-100,l.trust-15);
 a.reputation16=Math.max(0,(a.reputation16??50)-12);
 note(w,a,b,treaties[key].name+" dibatalkan · reputasi turun");
 return true;
}
export function treatyTick(w) {
 if(w.year%5) return;
 for(const l of w.links) {
  const a=w.ks[l.a],b=w.ks[l.b];
  if(!a||!b||a.end||b.end||l.war || w.ruler===a.id || w.ruler===b.id)continue;
  // Nations with shared family connections may sign pacts independently of trade.
  if(kinship(a,b)||l.trust>=50) sign(w,a,b,l,"nap");
  if(l.volume>=20 || kinship(a,b)) sign(w,a,b,l,"accord");
  if(kinship(a,b) && l.trust>=45) sign(w,a,b,l,"pact");
 }
}
export function knowledgeBonus(w,k) {
 return 1+Math.min(.15,w.links.filter(l=>l.accord>w.year && (l.a===k.id||l.b===k.id) &&
 !w.ks[l.a].end && !w.ks[l.b].end &&
 w.ks[l.a+l.b-k.id].tech>k.tech).length*.05);
}
export function relation16(w,l) {
 if(l.war)return "Perang";
 if(l.peace>w.year)return "Gencatan senjata";
 if(l.pact>w.year)return "Aliansi";
 if(l.nap>w.year)return "Nonagresi";
 if(l.accord>w.year)return "Dagang";
 return l.trust<0?"Tegang":l.trust>=30?"Bersahabat":"Netral";
}
export function peaceOffer(w,a,b,l){
 if(!l?.war || a.end || b.end) return {ok:false,reason:"Tidak ada konflik aktif."};
 const age=w.year-l.war.start;
 const ok=age>=1 && (age>=2||a.stability<45||b.stability<45||
   a.food<a.pop*.1||b.food<b.pop*.1||a.cash>=5);
 return {ok,reason:ok?"Perdamaian 12 tahun; kompensasi 5 koin jika tersedia.":"Perundingan memerlukan minimal satu tahun konflik dan persetujuan kedua pihak."};
}
export function negotiatePeace(w,a,b,l){
 const result=peaceOffer(w,a,b,l); if(!result.ok)return result;
 const cost=Math.min(5,a.cash);
 a.cash-=cost;a.cost+=cost;b.cash+=cost;b.transfer+=cost;
 delete l.war;l.peace=w.year+12;l.flow=0;l.trust=Math.max(0,l.trust);
 note(w,a,b,"perdamaian disepakati hingga "+l.peace+" · kompensasi "+cost+" koin");
 return result;
}
export function unionOffer(w,a,b,l){
 if(!a||!b||!l||a.end||b.end||l.war)return {ok:false,reason:"Negeri tidak tersedia."};
 const ok=l.pact>w.year && l.trust>=85 && kinship(a,b)&&b.pop<a.pop*.55 &&
 a.cities.length+b.cities.length<=12 && a.stability>=55 && b.stability>=55;
 return {ok,reason:"Perlu aliansi, kepercayaan 85, hubungan wangsa, stabilitas 55, negeri mitra lebih kecil, dan kapasitas kota."};
}
