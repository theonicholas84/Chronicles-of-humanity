import {scene22} from './city22.js'
import {writeSync} from 'node:fs'
const k={color:'#c13849',stateTech:{points:[0,0]},tech18:[0]}
const colors=new Map()
for(let e=0;e<7;e++){
 k.stateTech.points=[e,e];k.tech18=[e*100]
 for(let f=0;f<24;f++){
 const buf=new Uint32Array(192*88)
 function draw(col,x,y,w,h){
 if(!colors.has(col)){const c=parseInt(col.slice(1),16);colors.set(col,0xff000000|((c&255)<<16)|(c&0xff00)|(c>>16))}
 x=Math.round(x);y=Math.round(y)
 for(let j=Math.max(y,0);j<Math.min(88,y+Math.round(h));j++){
 if(x>=192||x+w<0)continue
 buf.fill(colors.get(col),192*j+Math.max(0,x),192*j+Math.min(192,x+Math.round(w)))
 }}
 scene22(draw,k,e,(24*e+f)*1000/12)
 const bytes=Buffer.from(buf.buffer)
 for(let p=0;p<bytes.length;)p+=writeSync(1,bytes,p,bytes.length-p)
 }}
