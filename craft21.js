export function ship21(b,n,t,color){
 const hull=['#784329','#813b26','#653838','#384350'][n],w=5+n
 b('#9ce3d9',-w,3,w*2,1);b('#342537',1-w,1,w*2-2,2);b(hull,-w,-1,w*2,3);b('#dba361',-w,-1,w*2,1)
 if(!n){
  for(let i=-3;i<=3;i+=3)b('#e6c589',i+Math.sin(t/400),0,1,4)
 }else if(n<3){
  for(let x of n===1?[-2]:[-5,1]){
   b('#493034',x,-10,1,10);b(color,x+1,-10,3,2)
   for(let j=0;j<6;j++)b(j===4?'#dbaf73':'#fff0c4',x+1,-8+j,1+Math.floor(j*.75),1)
  }
 }else{
  b('#f6d688',-5,-4,11,3);b('#a8382d',-3,-9,3,6);b('#272837',-3,-9,3,2)
  for(let i=0;i<4;i++)b('#35465a',i*3-5,-3,2,1)
  for(let j=0;j<4;j++){let a=(t/500+j)%4;b('#e4e7e0aa',-3-a*1.7,-10-a,2,2)}
 }
}
export function pier21(b,n,t){
 if(n<1)return
 b('#536068',-14,-8,11,6);b('#a29e8a',-14,-8,10,5)
 for(let i=0;i<n;i++){
  b('#633926',-13+i*3,-7,3,3);b('#dcaa58',-13+i*3,-7,2,2)
 }
 if(n>=2){
  b('#57372b',-7,-15,2,12);b('#f2b953',-9,-15,12,2)
  const y=Math.floor(2+Math.sin(t/650)*2)
  b('#41373a',1,-13,1,3+y);b('#b86a36',0,-10+y,3,3);b('#ffe497',0,-10+y,2,1)
 }
 if(n===3){
  b('#4c4853',-14,-15,5,9);b('#f7ebce',-13,-15,3,8);b('#b84037',-13,-11,3,2)
  b('#f7de67',-14,-16,5,2);b('#844239',-14,-18,5,2)
  b('#fff1a859',-9,-16,3+Math.sin(t/430)*3,2)
 }
}
// One active civic building per completed school, on unreserved plots.
export function civic21(box,x,y,i,k,t){
 const j=[5,7,9,11,13,15].indexOf(i)
 if(j<0||!k.council?.dates[j].length)return false
 const b=(col,u,v,w,h)=>box(col,x+u,y+v,w,h)
 const roof=['#c48842','#615057','#467675','#386989','#488591','#8d3641'][j]
 b('#23393866',-6,1,14,3);b('#4b3330',-5,-5,11,8);b('#dfb77c',-4,-4,9,6)
 b('#553d38',-1,-2,3,5)
 for(let q=0;q<4;q++)b(q===0?'#402c29':roof,-6+q,-5-q,13-q*2,1)
 for(let q of [-4,3])b(Math.sin(t/500+i)>0?'#ffd96e':'#48505a',q,-3,2,2)
 if(j===0){
  for(let u=-3;u<=3;u+=3){b('#a86325',u,0,3,3);b('#ffd85e',u,0,3,1)}
  for(let r=0;r<4;r++)for(let d=1;d<=5;d++){
   const a=t/1300+r*Math.PI/2
   b('#f7edd3',-2+Math.cos(a)*d,-7+Math.sin(a)*d,1,2)
  }
 }else if(j===1){
  b('#9f5d38',2,-12,3,8);b('#44323b',2,-12,3,2)
  b('#ff8334',-2,-2,4,4);b('#ffe960',-1,Math.sin(t/100),2,2)
  for(let q=0;q<3;q++){let a=(q+t/750)%3;b('#fbd37e',a-2,-2-a*2,1,1)}
 }else if(j===2){
  b('#edf0d3',-3,-9,7,6);b('#289476',0,-8,1,4);b('#289476',-2,-7,5,1)
  b('#83d8ed',-5,1,2+Math.sin(t/400),1)
 }else if(j===3){
  for(let u=-4;u<=4;u+=4)b('#f3dfbc',u,-4,2,6)
  b('#e9bd50',-1,-8,3,3);b('#fff8bf',Math.sin(t/350),-7,1,1)
 }else if(j===4){
  b('#825838',-6,-12,1,14);b(k.color,-5,-12,4,3);b(k.color,-1,-12+Math.sin(t/280),3,3)
  b('#633923',Math.sin(t/790)*4,0,4,3);b('#fedb8c',Math.sin(t/790)*4+1,0,1,3)
 }else{
  b('#424155',-1,-11,4,7);b('#89bfc2',-2,-12,6,3)
  b('#f2ca68',0,-15,1,4);b('#fff4c1',-1,-14+Math.sin(t/300),3,1)
 }
 return true
}
