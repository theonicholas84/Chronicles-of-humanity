import {structure22} from "./city22.js"
import { army } from "./living17.js";
export function activity(b, e, t, col) {
  const f = Math.floor(t / 125),
    a = f % 4;
  if (!e) {
    b("#58372b", 4, 3, 4, 1);
    b("#ee612d", 4, 1 - (a % 2), 3, 2 + (a % 2));
    b("#ffe682", 5, -a % 3, 1, 3 + (a % 3));
  } else if (e === 1) {
    b("#5b4437", 3, -3, 4, 6);
    b("#ffa350", 4, -2, 2, 2);
    b("#f9db6a", 4 + (a % 2), -3 - a, 1, 1);
  } else if (e === 2) {
    b("#493742", 4, -1, 4, 3);
    b("#f07636", 4, -1, 3, 1);
    b("#663922", 7, -5 + a, 1, 6 - a);
    b("#cdd8db", 4, -6 + a, 5, 2);
    if (a === 3) b("#ffe779", 3, -3, 1, 1);
  } else if (e === 3) {
    for (let j = 0; j < 5; j++)
      b(
        (j + a) % 3 ? "#579db0" : "#f5eed5",
        -5 + j * 2,
        -8,
        2,
        2 + ((j + a) % 2),
      );
  } else if (e === 4) {
    b("#332c32", 0, -19, 1, 9);
    for (let j = 1; j <= 7; j++)
      b(j === 1 ? "#f6c166" : col, j, -19 + Math.round(Math.sin(j + f)), 1, 4);
  } else if (e === 5) {
    b("#593d2b", -6, -2, 2, 5);
    for (let j = 0; j < 4; j++)
      for (let r = 1; r <= 5; r++) {
        const ang = (j * Math.PI) / 2 + t / 520;
        b(
          r > 2 ? "#ffe3a2" : "#755139",
          -6 + r * Math.cos(ang),
          -2 + r * Math.sin(ang),
          r > 2 ? 2 : 1,
          2,
        );
      }
  } else {
    for (let j = 0; j < 3; j++) {
      const h = (f + j * 4) % 12;
      b(
        "#d6dddda0",
        3 + h * 0.47,
        -19 - h,
        2 + Math.floor(h / 4),
        2 + Math.floor(h / 5),
      );
    }
  }
}
export function battle(c, w, cam, l, t) {
  const { pos: p, attacker } = l.war;
  const q = cam.s,
    phase = (t % 2200) / 2200,
    rush = Math.min(1, phase * 2.7, (1 - phase) * 4);
  c.save();
  c.translate(
    Math.round(cam.x + ((p % 96) + 0.5) * q),
    Math.round(cam.y + (Math.floor(p / 96) + 0.5) * q),
  );
  const z = Math.min(3, Math.max(0.7, q / 22));
  c.scale(z, z);
  const b = (color, x, y, W, H) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), W, H);
  };
  b("#5f282966", -18, 0, 36, 6);
  const tactics=Math.floor((w.ks[attacker].tech18?.[1]??0)/100)
  for(let i=0;i<7;i++){
    const f=(phase*2+i*.137)%1
    if(tactics>=3){
      const x=f*46-23,y=-9-52*f*(1-f)-i
      b(tactics>=5?"#ffbc62":"#543330",x-3,y,4,1)
      b(tactics>=5?"#38272b":"#fff5cf",x,y,2,2)
    }
    if(rush>.7){
      b("#c2a380aa",(i-3)*f*4,6-f*7,3,2)
      b(i%2?"#ff953f":"#fff9bc",(i-3)*f*3,-16*f,2,2)
    }
  }
  for (const dir of [1, -1]) {
    const side=w.ks[dir===1?attacker:l.a+l.b-attacker],col=side.color
    const skill=Math.floor((side.tech18?.[1]??0)/100),strength=army(side).active
    if(q>=10){
      const ranks=Math.min(3,Math.floor(strength/7))
      for(let row=1;row<=ranks;row++)for(let j=0;j<3;j++){
        const x=-dir*(20+row*6-7*rush),y=-4+j*5+row
        const stride=Math.floor(t/135+j+row)%2
        b('#25213477',x-3,y+2,7,2)
        if(skill>=4&&row===1){
          b('#76462d',x-4,y-2,9,4);b('#854d36',x+dir*4-1,y-5,3,5)
          for(let leg of [-3,2])b('#472930',x+leg+stride,y,1,4)
        }
        b('#30263b',x-2,y-3,4,5);b(col,x-2,y-3,4,3)
        b('#dda479',x-1,y-5,3,2);b('#b8c6ce',x-2,y-6,4,2)
        b('#443739',x+dir*2,y-6+stride,1,7);b('#ffd884',x+dir*2,y-7+stride,1,2)
      }
      if(skill>=3){
       const f=(phase+(dir===1?0:.4))%1
       const x=dir*(f*49-26),y=-6-60*f*(1-f)
       b('#50352d',x-2,y,5,1);b('#fff19b',x+dir*3,y,2,2)
       if(skill>=5){
        b('#363040',-dir*30,-4,7,4);b('#be8746',-dir*30+2,-1,3,3)
        for(let j=0;j<5;j++)b('#ddd4c399',-dir*(27+Math.sin(j)*4),-6-(j*3+t/70)%15,3,3)
       }
      }
    }
    const X = -dir * (23 - 10 * rush);
    b("#312730", X, -18, 1, 22);
    b("#ffc764", X, -19, 2, 2);
    for (let j = 1; j < 10; j++)
      b(col, X + dir * j, -17 + Math.sin(j * 0.7 + t / 140), 1, 6);
    for (let j = 0; j < 3; j++) {
      const x = X + dir * (8 - j * 4),
        y = j * 4 - 2,
        step = Math.floor(t / 110 + j) % 2;
      b("#242337", x - 2, y - 3, 5, 5);
      b("#252131", x - 2 + step, y + 2, 2, 2);
      b("#252131", x + 1 - step, y + 2, 2, 2);
      b("#e6ae76", x - 1, y - 5, 3, 2);
      b("#b2cad0", x - 2, y - 7, 5, 2);
      b(col, x - 1, y - 8, 2, 1);
      b(col, x - 1, y - 3, 3, 4);
      const thrust=Math.round(2*Math.sin(t/95+j)*rush)
      b("#624437", x - 4 + dir*thrust, y - 2, 9, 1);
      b("#f3e4bf", x + dir * (5+thrust) - 1, y - 2, 3, 1);
      b('#554132',x+dir*2-1,y-3,3,5);b(col,x+dir*2,y-2,1,3)
      if(skill>=2)b('#f1c570',x+dir*2-1,y-3,3,1)
    }
  }
  if (q >= 8) {
    c.font="bold 9px Georgia"; c.textAlign="center"; c.lineWidth=2.5;c.strokeStyle="#17212c";c.fillStyle="#fff2ce";
    for(const [x,id] of [[-24,attacker],[24,l.a+l.b-attacker]]){const label=String(army(w.ks[id]).active);c.strokeText(label,x,13);c.fillText(label,x,13);}
  }
  if (rush === 1)
    for (let j = 0; j < 7; j++) {
      let r = (t / 65 + j) % 8;
      b(j % 2 ? "#ffcc5c" : "#fff5ca", Math.sin(j * 7) * r, -3 - r, 2, 2);
    }
  c.restore();
}
export function monuments(b, k, c, t, statuePos=[-14,11]) {
  const [law, roads] = k.stateTech.points,
    f = Math.floor(t / 175);
  const gold = "#f6c86a",
    stone = "#ead7af",
    ink = "#43373a";
  if (roads >= 2 && c.people >= 100) {
    for (const y of [-41, 29]) {
      b(ink, -38, y, 77, 5);
      b("#aa9b8a", -37, y, 75, 3);
      for (let x = -37; x < 38; x += 4) b("#e2d7bb", x, y - 2, 2, 3);
    }
    for (const x of [-38, 35]) {
      b("#615860", x, -40, 4, 71);
      b("#c4b7a0", x, -39, 2, 69);
      for (let y = -40; y < 32; y += 35) {
        b(ink, x - 2, y - 5, 8, 9);
        b("#d3c4aa", x - 1, y - 4, 6, 7);
        b("#684543", x, y - 3, 4, 2);
      }
    }
    b(ink, -4, 28, 9, 7);
    b("#925438", -3, 28, 7, 2 + Math.floor(2 + 2 * Math.sin(t / 670)));
    for (const x of [-7, 6]) b(f % 2 ? gold : "#f78142", x, 27 - (f % 2), 2, 3);
  }
  if(law>=1.3&&c.people>=70)structure22((color,x,y,w,h)=>b(color,statuePos[0]+x,statuePos[1]+y,w,h),3,Math.floor(k.tech??1),t,k.color)
  if (roads < 1.3 || c.people < 80) return;
  if (k.faith % 2 && law >= 3) {
    b(ink, 7, -18, 14, 16);
    b(stone, 8, -17, 12, 14);
    b("#72423a", 7, -16, 14, 5);
    b("#faecbe", 11, -24, 6, 17);
    for (let j = 0; j < 5; j++) b("#465370", 14 - j, -28 + j, 1 + 2 * j, 1);
    b(gold, 14, -32, 1, 5);
    b(gold, 13, -31, 3, 1);
    b(ink, 12, -21, 4, 5);
    b(gold, 13 + Math.round(Math.sin(t / 220)), -19, 2, 3);
    b("#853f33", 13, -8, 3, 6);
  } else {
    b(ink, 6, -14, 16, 11);
    for (let x = 7; x < 22; x += 4) b(stone, x, -13, 2, 9);
    for (let j = 0; j < 5; j++)
      b(j === 4 ? gold : "#e7b98a", 14 - j * 2, -18 + j, j * 4 + 1, 1);
    b(stone, 5, -4, 18, 2);
    b("#b79466", 4, -2, 20, 1);
    for (const x of [6, 21]) {
      b("#643a32", x, -7, 2, 5);
      b(f % 2 ? gold : "#ff9b36", x, -9 + (f % 2), 2, 3);
    }
  }
}
