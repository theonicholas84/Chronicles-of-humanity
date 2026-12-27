import {camp23,workshop23,villageLevel} from './villages23.js'
import {camping,plots23} from './frontier23.js'
import {structure22,permits} from './city22.js'
import {civic21} from "./craft21.js"
import {cityProject} from "./parade.js"
import { cityRank, specialty } from "./living17.js";
import { plan, street, people, bazaar, facade, skyline } from "./urban.js";
import { monuments } from "./motions.js";
import { activity } from "./motions.js";
import { townSites, landmark } from "./village.js";
import { house, fortress } from "./pixel.js";
import { cityPop } from "./kingdoms.js";
import { colors } from "./generator.js";
export const buildings = (p) => Math.min(32, 1 + Math.floor(p / 22));
export function towns(c, w, cam, t, labels, layer) {
  const s = cam.s;
  if (s < 8) return;
  for (let k of w.ks.filter((k) => !k.end))
    k.cities.forEach((city, index) => {
      let X = cam.x + ((city.pos % 96) + 0.5) * s,
        Y = cam.y + (Math.floor(city.pos / 96) + 0.5) * s;
      if (
        X < -5 * s ||
        Y < -5 * s ||
        X > c.canvas.width + 5 * s ||
        Y > c.canvas.height + 5 * s
      )
        return;
      let p = cityPop(k, index),
        count = buildings(p),
        roof = w.roofs[k.culture],
        advanced = k.tech >= 2;
      c.save();
      c.translate(Math.round(X), Math.round(Y));
      c.scale(s / 24, s / 24);
      const box = (col, x, y, a, b) => {
        c.fillStyle = col;
        c.fillRect(Math.round(x), Math.round(y), a, b);
      };
      if(camping(w,k,city)){
        camp23(box,t,k.color);c.restore()
        if(labels&&s>=14){c.font='bold 12px system-ui';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#162936';c.fillStyle='#ffe9a3';const label=city.name+' · '+p;c.strokeText(label,X,Y-s);c.fillText(label,X,Y-s)}
        return
      }
      const { plots, roads } = plan(w, k, index),
        unlocked = skyline(w, k);
      count=Math.min(plots.length,plots23(city));
      let occupied = plots.slice(0, count),
        special = townSites(w, k, city);
      for (let [x, y] of plots.slice(
        count,
        count + Math.min(6, 1 + Math.floor(p / 90)),
      )) {
        box("#716239", x - 5, y - 4, 10, 8);
        for (let j = 0; j < 4; j++)
          box(j % 2 ? "#ebc05b" : "#b59b3a", x - 4, y - 4 + j * 2, 8, 2);
      }
      for (let [x, y] of occupied) {
        box("#af9f69", x - 6, y - 5, 12, 11);
        box("#c3ac76", x - 5, y - 5, 10, 10);
      }
      street(box, roads, count, t, k.stateTech.points[1] >= 4);
      const [palace,barracks,statue]=permits(k,index)
      const large22=s>=15&&occupied.length>=16&&city.people>=300&&roads.length>=8
      const era22=Math.min(6,Math.floor(k.tech))
      if(city.fort)fortress(box,0,palace?-18:-12,city.fort,k.color)
      occupied
        .map(([x, y], i) => ({ x, y, i }))
        .sort((a, b) => a.y - b.y)
        .forEach(({ x, y, i }) => {
          if (index > 0 && w.year - city.year < 3 && i === occupied.length - 1) {
            // Recently founded settlements show an animated timber construction site.
            box("#83674d", x - 6, y - 4, 12, 9);
            box("#e7c486", x - 5, y - 3, 10, 7);
            for (let dx of [-5, 4]) box("#68402c", x + dx, y - 9, 2, 12);
            box("#9e7146", x - 5, y - 8, 11, 2);
            box("#9e7146", x - 5, y - 3, 11, 1);
            const worker = Math.floor((t / 180) % 8);
            box("#395a82", x - 4 + worker, y - 1, 2, 3);
            box("#ffd0a0", x - 4 + worker, y - 3, 2, 2);
            box("#edd38b", x - 4 + worker, y - 4, 2, 1);
            return;
          }
          if(i===2&&statue&&large22)return
          const kind22=i===0&&palace?1:i===1&&barracks?2:i===2&&statue?3:0
          if(i===0||kind22||i%6===3&&i>3||i===3&&city.people<160&&!(w.size23&&villageLevel(k))){
            structure22((col,u,v,l,h)=>box(col,x+u,y+v,l,h),kind22,era22,t? t+city.pos*11+i*80:0,k.color)
            return
          }
          if(w.size23&&i===3&&villageLevel(k)){workshop23((color,u,v,l,h)=>box(color,x+u,y+v,l,h),villageLevel(k)-1,t,k.color);return}
          if(cityProject(k,index,i,box,x,y,t))return;
          if(civic21(box,x,y,i,k,t))return;
          const kind=city.living17?.kind??specialty(city,k);
          if(i===3 && kind!==0) {
            const id=kind===1?18+Math.min(17,Math.floor(k.tech)*3):kind===2?54+Math.min(17,Math.floor(k.tech)*3):36+Math.min(17,Math.floor(k.tech)*3);
            facade((col,u,v,a,h)=>box(col,x+u,y+v,a,h),id,t);
            return;
          }
          let type = (i + city.pos) % 5,
            wall = advanced ? "#e1d2af" : "#eec892";
          box("#213f3566", x - 4, y - 1, 11, 5);
          if (i >= 2 && i % 2 === 0 && unlocked.length) {
            const slot = i / 2 - 1;
            const id =
              unlocked[(slot + (index ? index * 3 : 0)) % unlocked.length];
            facade((col, u, v, a, h) => box(col, x + u, y + v, a, h), id, t);
            return;
          }
          let idx = i - (city.works ? 2 : 1);
          if (idx >= 0 && idx < special.length) {
            landmark(box, x, y, special[idx], t, k.color);
            return;
          }
          if (i === 2 && k.stateTech.points[1] >= 2) {
            box("#564537", x - 5, y - 6, 11, 9);
            box("#e0ae6c", x - 4, y - 5, 9, 7);
            box("#423344", x - 5, y - 8, 11, 3);
            box("#352536", x - 2, y - 3, 5, 6);
            box(k.color, x, y - 11, 5, 3);
            return;
          }
          if (i === 1 && city.works && w.year >= city.year) {
            let kind = city.works;
            box("#493328", x - 5, y - 6, 11, 9);
            box("#f5e2b6", x - 4, y - 5, 9, 7);
            if (kind === 1) {
              for (let j = 0; j < 3; j++)
                box("#be813c", x - 4, y - 4 + 2 * j, 9, 1);
              for (let j = 0; j < 5; j++)
                box(
                  j < 4 ? "#f6cf5d" : "#815a2c",
                  x - j - 1,
                  y - 10 + j,
                  3 + 2 * j,
                  1,
                );
            } else if (kind === 2) {
              for (let j = 0; j < 6; j++)
                box(j % 2 ? k.color : "#fff2cc", x - 6 + 2 * j, y - 8, 2, 5);
              box("#6e432c", x - 5, y - 1, 11, 3);
              box("#ffb933", x - 3, y - 2, 7, 2);
            } else {
              for (let j = 0; j < 3; j++)
                box("#654b40", x - 3 + 3 * j, y - 4, 1, 6);
              for (let j = 0; j < 6; j++)
                box(roof, x - j, y - 11 + j, 1 + 2 * j, 1);
              box("#fee07c", x, y - 13, 1, 4);
            }
          } else if (k.tech < 1) {
            box("#734a2a", x - 4, y - 2, 9, 4);
            for (let j = 0; j < 6; j++)
              box(
                j % 2 ? "#ae743e" : "#e1b766",
                x - j,
                y - 7 + j,
                1 + 2 * j,
                1,
              );
            box("#392b28", x - 1, y - 2, 3, 4);
            if (i === 0) box("#ff8b35", x + 4, y + 2, 2, 2);
          } else if (i === 0 || i % 3 === 1 || k.tech < 2) {
            house(box, x, y, Math.floor(k.tech), roof);
          } else if (i === 5) {
            box("#855132", x - 5, y - 3, 10, 5);
            for (let j = 0; j < 6; j++)
              box(j % 2 ? "#fff2ba" : "#be4430", x - 6 + j * 2, y - 7, 2, 5);
            box("#f4be49", x - 3, y - 1, 6, 1);
          } else if (i === 9 && k.tech >= 3) {
            box("#e6ddbc", x - 2, y - 9, 5, 11);
            box("#804931", x - 3, y - 10, 7, 3);
            for (let j = 0; j < 4; j++)
              for (let n = 1; n <= 6; n++)
                box(
                  "#fff3cd",
                  x + Math.cos(t / 940 + (j * Math.PI) / 2) * n,
                  y - 6 + Math.sin(t / 940 + (j * Math.PI) / 2) * n,
                  2,
                  2,
                );
          } else if (i === 12 && k.tech >= 2) {
            box("#4c3b39", x - 5, y - 5, 11, 7);
            box("#ca7750", x - 4, y - 4, 9, 5);
            box("#56586a", x - 6, y - 6, 12, 2);
            box("#784537", x + 1, y - 11, 3, 6);
            box("#fac54c", x - 3, y - 2, 4, 2);
            for (let q = 0; q < 3; q++) {
              let h = (t / 380 + q * 3) % 10;
              box("#f1e8d594", x + 2 + h * 0.45, y - 11 - h, 2, 2);
            }
          } else if (i === 14) {
            box("#58473c", x - 4, y - 7, 9, 9);
            box("#efe1b8", x - 3, y - 6, 7, 7);
            for (let j = 0; j < 7; j++)
              box(
                roof,
                x - Math.floor(j / 2),
                y - 14 + j,
                1 + Math.floor(j / 2) * 2,
                1,
              );
            box("#6b4028", x - 1, y - 3, 3, 4);
          } else if (i === 18 || i === 22 || i === 26) {
            box("#403d43", x - 4, y - 9, 9, 11);
            box("#c6bba5", x - 3, y - 8, 7, 10);
            for (let j = -4; j < 5; j += 3) box("#655e59", x + j, y - 11, 2, 3);
            box("#423931", x - 1, y - 5, 3, 6);
            box(k.color, x - 1, y - 8, 3, 2);
          } else if (type === 0) {
            // Granary on wooden piers
            for (let u of [-3, 2]) box("#583a28", x + u, y - 2, 2, 5);
            box("#704128", x - 4, y - 5, 9, 5);
            for (let j = 0; j < 2; j++)
              box("#dc9654", x - 3, y - 5 + j * 2, 7, 1);
            for (let j = 0; j < 4; j++)
              box(
                j === 3 ? "#784533" : "#e7b557",
                x - 2 - j,
                y - 9 + j,
                5 + 2 * j,
                1,
              );
          } else if (type === 3) {
            // Courtyard house with tiled eaves
            box("#543b35", x - 5, y - 5, 11, 7);
            box("#f4e2b4", x - 4, y - 4, 9, 5);
            box("#60402b", x - 1, y - 2, 3, 4);
            for (let u of [-4, 3]) box("#316571", x + u, y - 3, 2, 2);
            for (let j = 0; j < 4; j++)
              box(j % 2 ? "#a04731" : "#cb6843", x - 4, y - 9 + j, 9, 1);
            box("#623e37", x - 5, y - 6, 11, 1);
          } else if (type === 4 && p >= 200) {
            box("#463334", x - 3, y - 9, 8, 11);
            box("#d8cbb0", x - 2, y - 8, 6, 9);
            box("#6c4333", x - 3, y - 4, 8, 1);
            box("#653c2f", x, y - 2, 2, 4);
            for (let u of [-2, 2]) box("#334e5a", x + u, y - 7, 2, 2);
            for (let j = 0; j < 5; j++)
              box(roof, x - j, y - 13 + j, 2 + j * 2, 1);
          } else {
            let h = 4 + (type % 3) + (p >= 450 ? 2 : 0);
            box("#533c30", x - 4, y - h, 9, h + 2);
            box(wall, x - 3, y - h, 7, h + 1);
            box("#a37957", x + 2, y - h, 2, h + 1);
            box("#553d31", x - 1, y - 2, 2, 4);
            box("#ffee97", x + 2, y - 3, 1, 2);
            if (type === 1) box("#6c5741", x + 2, y - h - 5, 2, 5);
            for (let j = 0; j < 4; j++)
              box(
                type === 2 ? "#b57940" : roof,
                x - 1 - j,
                y - h - 3 + j,
                3 + 2 * j,
                1,
              );
            box("#edaa68", x - 2, y - h - 2, 3, 1);
          }
        });
      if (s >= 12)
        activity(box, Math.floor(k.tech), t + city.pos * 17, k.color);

      if (large22) monuments(box, k, city, t, occupied[2]);
      if (p >= 120 || city.works === 2)
        bazaar((col, x, y, a, h) => box(col, x, y + 9, a, h), t, k.color);
      if (s >= 13) people(box, roads, count, t, city.pos);
      c.restore();
      if (s >= 14 && labels) {
        c.font = "bold 13px Georgia";
        c.textAlign = "center";
        c.lineWidth = 4;
        c.strokeStyle = "#132332";
        let title = (layer === 10 ? city.province : city.name) + " · " + p,
          y =
            Y +
            ((Math.min(
              ...occupied.map((lot) => lot[1]),
              city.people >= 100 && k.stateTech.points[1] >= 2 ? -30 : 0,
            ) -
              (city.fort?46:palace?29:20)) *
              s) /
              24 -
            5;
        if (
          w.links.some(
            (l) =>
              l.war &&
              Math.abs(X - cam.x - ((l.war.pos % 96) + 0.5) * s) < 100 &&
              Math.abs(y - cam.y - (Math.floor(l.war.pos / 96) + 0.5) * s) < s,
          )
        )
          return;
        c.strokeText(title, X, y);
        c.fillStyle = w.favor === k.id ? "#ffcf60" : "#fff5ce";
        c.fillText(title, X, y);
      }
    });
}
