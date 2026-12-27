import { near, yields, rand } from "./generator.js";
export const traits = ["Petani", "Penjelajah", "Cendekia", "Saudagar"];
export function survey(w, k) {
  let area = 0,
    base = 0;
  for (let i = 0; i < 9216; i++)
    if (w.owner[i] === k.id) {
      area++;
      base += yields[w.land[i]];
    }
  return {
    area,
    capacity: Math.round(
      base *
        (1 +
          k.cities.filter((c) => c.works === 1).length * 0.04 +
          (k.cities.length - 1) * 0.035 +
          Math.floor(w.peoples[k.culture].points[0]) * 0.04 +
          (k.trait === 0 ? 0.13 : 0)),
    ),
  };
}
export function frontier(w, k) {
  let best = -Infinity,
    target = -1;
  for (let i = 0; i < 9216; i++)
    if (w.owner[i] === k.id)
      for (let j of near(i)) {
        let enemy = w.owner[j];
        if (w.land[j] < 2 || enemy >= 0) continue;
        let score =
          yields[w.land[j]] +
          (k.ai21===1?yields[w.land[j]]*1.4:0)+
          (k.ai21===2&&w.land[j]===5?8:0)+
          (k.ai21===5&&near(j).some(t=>w.land[t]<2)?7:0)+
          (k.ai21===3&&w.land[j]===4?5:0)+
          rand(w) * 8 +
          near(j).reduce((a,t)=>a+(w.owner[t]<0?yields[w.land[t]]*.3:w.owner[t]!==k.id?3:0),0) +
          (near(j).some(t=>w.land[t]<2)?2:0) -
          Math.hypot(j%96-k.pos%96,(j/96|0)-(k.pos/96|0))*.3 +
          near(j).filter((t) => w.owner[t] === k.id).length * 4;
        if (score > best) {
          target = j;
          best = score;
        }
      }
  return target;
}
