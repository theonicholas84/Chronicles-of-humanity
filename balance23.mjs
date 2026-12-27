import {generate} from './generator.js'
import {decode} from './save.js'
import {step} from './simulation.js'
for (let ag=0;ag<3;ag++){
 let wars=0,max=0
 for(let m=0;m<9;m++){
 const w=generate('FirstFires',m,1,72)
 w.aggression23=ag
 for(let i=0;i<320;i++){
  step(w)
  wars+=w.links.filter(l=>l.war?.start===w.year).length
  if(i%40===39)decode(JSON.stringify(w))
 }
 max+=w.ks.filter(k=>!k.end).length
 }
 console.log(ag,wars,max)
}
