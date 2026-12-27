import {camp23,workshop23} from './villages23.js'
import {battle} from './motions.js'
import {structure22,person22} from './city22.js'
import {writeSync} from 'node:fs'
const palette=new Map(),ks=['#ca323e','#3354c3'].map(color=>({color,pop:1000,army17:{active:42},tech18:[200,400]}))
for(let f=0;f<132;f++){
 const t=f*1000/15,buf=new Uint32Array(192*96)
 function b(col,x,y,w,h){
 const code=col.slice(0,7)
 if(!palette.has(code)){const c=parseInt(code.slice(1),16);palette.set(code,0xff000000|((c&255)<<16)|(c&0xff00)|(c>>16))}
 x=Math.round(x);y=Math.round(y)
 for(let j=Math.max(0,y);j<Math.min(96,y+Math.round(h));j++){
 if(x>=192||x+w<0)continue
 buf.fill(palette.get(code),192*j+Math.max(0,x),192*j+Math.min(192,x+Math.round(w)))
 }}
 const at=(x,y,scale=1)=>(col,u,v,w,h)=>b(col,x+u*scale,y+v*scale,w*scale,h*scale)
 b('#86b451',0,0,192,96)
 for(let i=0;i<590;i++)b(i%2?'#93be56':'#77a34c',i*37%192,(i*7+Math.sin(i)*38+96)%96,3+i%6,2)
 for(let x=0;x<192;x++){
 const y=55+Math.sin(x/18)*4
 b('#be9a5b',x,y-4,1,11);b('#debd73',x,y-3,1,9)
 b('#346078',x,84+Math.sin(x/22)*5,1,25)
 b('#37a6ac',x,86+Math.sin(x/22)*5,1,25)
 }
 for(let i=0;i<53;i++)b('#a7d7bb',(37*i+t/240)%194,90+i%7,3,1)
 for(let i=0;i<84;i++){
 const x=(i*43)%192,y=(i*17)%83
 if(y>23&&x>14&&x<176)continue
 b('#75543a',x,y-4,2,7)
 for(let j=0;j<3;j++){
 const u=x+j-5+Math.sin(t/590+i)*j/3
 b('#224d46',u,y-5-j*3,11-j*2,4);b('#40874b',u,y-6-j*3,9-j*2,3);b('#acd261',u+1,y-7-j*3,5-j,1)
 }}
 if(f<33){
 for(let x of [46,94,144])camp23(at(x,x===94?48:39,x===94?2:1),t+x*3,ks[0].color)
 }else if(f<66){
 for(let x of [36,55,135,155])structure22(at(x,45),0,2,t,ks[0].color)
 structure22(at(95,47,2),1,2,t,ks[0].color)
 for(let i=0;i<7;i++)workshop23(at(38+i*19,76),i,t,ks[0].color)
 for(let i=0;i<7;i++)person22(at(0,0),(t/60+i*27)%192,60,t+i*200,ks[0].color)
 }else{
 for(let i=0;i<2;i++)structure22(at(28+136*i,31),2,4,t,ks[i].color)
 battle({save(){},restore(){},translate(){},scale(){},fillRect(...args){at(96,58,1.8)(this.fillStyle,...args)},strokeText(){},fillText(){}},{ks},{x:0,y:0,s:40},{a:0,b:1,war:{attacker:0,pos:0}},t)
 }
 const bytes=Buffer.from(buf.buffer)
 for(let p=0;p<bytes.length;)p+=writeSync(1,bytes,p,bytes.length-p)
}
