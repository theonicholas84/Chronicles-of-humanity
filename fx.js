const R=(c,f,x,y,w,h)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
const h=(a,b)=>(((a+1)*73856093^(b+1)*19349663)>>>0)%1000/1000
export function detail(c,w){for(let i=0;i<9216;i++){const x=i%96*10,y=(i/96|0)*10,land=w.land[i]>=2
 for(let n=0;n<(land?6:2);n++)R(c,n%2?'#fff6c022':'#06202a28',x+h(i,n)*9,y+h(n+9,i)*9,land?1:3,1)}}
export function ambient(c,w,cam,t){const s=cam.s,u=Math.max(1,s/8),{width:W,height:H}=c.canvas
 for(let i=0;i<9216;i++){if(w.land[i]>=2||h(i,4)>.3)continue
  const x=cam.x+(i%96+h(i,1))*s,y=cam.y+((i/96|0)+h(i,2))*s,p=(t/700+h(i,3)*9)%9
  if(x<0||y<0||x>W||y>H||p>1.5)continue
  R(c,'#e8fbffaa',x-u,y,3*u,u);if(p>.5&&p<1)R(c,'#fff',x,y-u,u,3*u)}
 for(let n=0;n<7;n++){const x=cam.x+((h(n,1)*120+t/4000*(1+h(n,2)))%120-12)*s,y=cam.y+(h(n,3)*90+3)*s
  for(const [f,dx,dy] of [['#08162024',3,4],[s>22?'#ffffff30':'#ffffff90',0,0]])
   for(const [a,b,q,r] of [[0,1,7,1.4],[1,.3,3,1],[3.2,0,2.6,1.2],[1.5,2.2,4,.7]])R(c,f,x+(a+dx)*s,y+(b+dy)*s,q*s,r*s)}
 for(let n=0;n<12;n++){const g=n/3|0,x=cam.x+((h(g,7)*96+t/900)%110-7+n%3*1.2)*s,y=cam.y+(h(g,8)*90+Math.sin(t/900+g)*2+n%3*.7)*s,f=Math.sin(t/130+n)>0?-u:u
  R(c,'#1c2430',x,y,u,u);R(c,'#f4f1e4',x-2*u,y+f,2*u,u);R(c,'#f4f1e4',x+u,y+f,2*u,u)}}
