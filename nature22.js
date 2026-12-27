export function glades(g,w,cam,t){
 const {x,y,s}=cam,W=g.canvas.width,H=g.canvas.height
 if(s<8)return
 g.save()
 const draw=(c,a,b,u,v)=>{g.fillStyle=c;g.fillRect(Math.round(a),Math.round(b),u,v)}
 for(let j=Math.max(0,Math.floor(-y/s));j<Math.min(96,(H-y)/s);j++)
 for(let i=Math.max(0,Math.floor(-x/s));i<Math.min(96,(W-x)/s);i++){
  const p=j*96+i,v=w.land[p]
  let r=Math.imul(p+391,0x45d9f3b);r=Math.imul(r^(r>>>16),0x45d9f3b)>>>0
  const X=x+(i+.15+(r%71)/100)*s,Y=y+(j+.15+((r>>>9)%71)/100)*s
  const h=Math.max(1,Math.floor(s/25)),z=t/900+r
  if(v<2){
   if(r%4===0){
    const dx=Math.sin(z)*h*2
    draw('#a1f5e176',X+dx,Y,h*4,h)
    draw('#114c6a70',X+dx+h,Y+h,h*3,h)
    if(Math.cos(z*1.7)>.67)draw('#e1fffeca',X+dx+h,Y-h,h,h*3)
   }
   if(s>21&&r%9===0){
    for(let q=0;q<3;q++){
     const a=X+Math.cos(z*.6+q*.4)*s*.35,b=Y+q*h*3+Math.sin(z+q)*h*2
     draw('#12345694',a,b,4*h,2*h);draw('#79d8be99',a+h,b,2*h,h)
     draw('#134558cc',a+(Math.sin(z*.6)>0?4:-1)*h,b+(Math.floor(t/190+q)%2)*h,h,h)
    }
   }
   if(v===1&&s>13){
    for(const [d,dx,dy] of [[1,1,0],[-1,-1,0],[96,0,1],[-96,0,-1]]){
     if(!(w.land[p+d]>=2)||Math.abs((p+d)%96-i)>1)continue
     for(let q=1;q<=4;q++){
      const a=s*(.39+.06*Math.sin(z*2+q*.9)),b=s*(q/5-.52)
      draw('#e1fff2a0',x+(i+.5)*s+a*dx+b*Math.abs(dy),y+(j+.5)*s+a*dy+b*Math.abs(dx),dx?h:Math.ceil(s/6),dy?h:Math.ceil(s/6))
     }
    }
   }
  }else if(v===3&&s>=15&&r%3!==0){
   const sway=Math.round(Math.sin(z)*h)
   for(let q=-1;q<=1;q++){
    draw('#3c733c',X+q*3*h,Y+Math.abs(q)*h,h,h*3)
    draw('#d5dc6c',X+q*3*h+sway,Y+Math.abs(q)*h,h,h)
   }
   if(r%5===0){
    draw(r%2?'#fff4ce':'#f79a81',X+sway-h,Y-h,3*h,h*2)
    draw('#ffcf4c',X+sway,Y,h,h)
    draw('#553322',X+Math.sin(z)*s*.25,Y-5*h+Math.cos(z*3)*h,2*h,h)
   }
  }
 }
 if(s>=12)for(let n=0;n<6;n++){
  const dx=(t*.025+n*283)% (96*s+60)-30,dy=(12+n*13)*s+Math.sin(t/1350+n)*9
  for(let a=-1;a<=1;a++){
   const X=x+dx-Math.abs(a)*9,Y=y+dy+a*7
   if(X<0||X>W||Y<0||Y>H)continue
   draw('#213344',X,Y,3,2)
   for(let j=0;j<3;j++)draw('#fef5ce',X-j*2,Y+j*Math.sin(t/155+a),2,1)
   for(let j=0;j<3;j++)draw('#fef5ce',X+2+j*2,Y+j*Math.sin(t/155+a),2,1)
  }
 }
 g.restore()
}
