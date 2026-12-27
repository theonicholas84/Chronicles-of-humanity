import { log } from "./history.js";
const first=["Dara","Rana","Oris","Lysa","Kara","Ilya","Nara","Vey","Raka","Elen","Sena","Mira"];
const last=["Sorin","Mali","Kelan","Tara","Rim","Alva","Faris","Anor"];
export function governorName(c,role,generation=0){
 const seed=c.pos+role*37+generation*19;
 return first[seed%first.length]+" "+last[Math.floor(seed/10)%last.length];
}
export function appointGovernor(w,k,c,role,generation=0,previous=null){
 c.office=role;
 if(!role){delete c.gov16;return null;}
 const seed=(c.pos+role*31+generation*17);
 const house=previous?.house??(seed%w.names.houses.length);
 c.gov16={name:governorName(c,role,generation),born:w.year-28-seed%19,
   start:w.year,house,ambition:25+seed%71,wealth:previous?Math.floor(previous.wealth/2):0,
   generation, predecessor:previous?.name??"", role};
 return c.gov16;
}
export function governorTick(w,k,c,index){
 if(index===0)return;
 // Direct administration selected explicitly is respected.
 if(c.office===undefined && k.cities.length>=2 && k.stateTech.points[0]>=0.6)
   appointGovernor(w,k,c,c.port>=0?2:1);
 if(!c.office)return;
 let g=c.gov16;
 if(!g||g.role!==c.office)g=appointGovernor(w,k,c,c.office);
 if(w.year-g.born>=72){
  const old=g;
  g=appointGovernor(w,k,c,c.office,g.generation+1,old);
  log(w,k,c.province+" · "+old.name+" digantikan kerabat "+g.name);
 }
 if(w.year%5===0 && k.cash>20){
   k.cash--;k.cost++;c.expense++;c.balance--;g.wealth=Math.min(500,g.wealth+1);
 }
 if(g.ambition>=75 && (k.stability<60||c.loyalty<55))c.loyalty=Math.max(0,c.loyalty-2);
 else if(g.ambition<45)c.loyalty=Math.min(100,c.loyalty+1);
}
