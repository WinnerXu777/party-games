const {W,col,ok,inW,R,rng}=require('./through.js'),E=require('/home/user/party-games/games/toomany/engine.js');
const n=3,F=v=>Array(n).fill(v);
const s={n,phase:'search',visits:0,passes:0,sent:0,out:F(false),haunted:F(false),left:F(false),away:F(false),safe:F(0),options:{level:1},asks:F(null),signs:[],judged:0,wears:[1,2,0],clock:0,flinch:null,angry:null,sniff:null};
const P=[[0,-9],[1,-9],[-1,-9]].map(p=>({x:p[0],y:p[1],a:0,to:null,r:false,h:.44})),w={t:0,pos:P.map(p=>({...p})),trail:P.map(()=>[]),g:null,mem:{}};
const spot=()=>{for(;;){const x=-9.5+19*rng(),y=-10+20*rng();if(ok(x,y))return{x,y};}};
const G=.25,key=(i,j)=>i+','+j;function path(a,b){const S=[Math.round(a.x/G),Math.round(a.y/G)],T=[Math.round(b.x/G),Math.round(b.y/G)],from=new Map([[key(...S),null]]),q=[S];while(q.length){const [i,j]=q.shift();if(i===T[0]&&j===T[1]){const o=[];let k=key(i,j);while(k){const [u,v]=k.split(',').map(Number);o.unshift({x:u*G,y:v*G});k=from.get(k);}return o;}for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const k=key(i+u,j+v);if(!from.has(k)&&ok((i+u)*G,(j+v)*G)){from.set(k,key(i,j));q.push([i+u,j+v]);}}}return null;}
let gm=0,gi=0,gd=0,fm=0,fi=0,fd=0,visits=0,lx=null,seenMove=0;const fig=P.map(p=>({x:p.x,y:p.y,tx:p.x,ty:p.y})),gf={x:0,y:0,on:false};
for(let t=0;t<3600e3;t+=50){w.t=s.clock=t;P.forEach((p,i)=>{if(p.wait>t)return;if(!p.path||!p.path.length){const b=spot();p.path=path(p,b);if(rng()<.5)p.wait=t+3000+6000*rng();return;}let go=2.1*.05;while(go>0&&p.path&&p.path.length){const q=p.path[0],d=Math.hypot(q.x-p.x,q.y-p.y);if(d<=go){p.x=q.x;p.y=q.y;go-=d;p.path.shift();}else{p.a=Math.atan2(q.x-p.x,q.y-p.y);p.x+=(q.x-p.x)*go/d;p.y+=(q.y-p.y)*go/d;go=0;}}});
 if(t%250===0){P.forEach((p,i)=>{const o=w.pos[i],tr=w.trail[i],l=tr[tr.length-1];w.pos[i]={x:p.x,y:p.y,a:p.a,r:false,h:.44};if(!l||Math.hypot(l.x-p.x,l.y-p.y)>.12)tr.push({t,x:p.x,y:p.y});while(tr.length&&tr[0].t<t-90000)tr.shift();fig[i].tx=p.x;fig[i].ty=p.y;});
  const was=w.g;w.g=E.where.copy(s,w,250,rng);if(w.mem.hunt&&w.mem.hunt.touch>=300){s.visits++;visits++;}
  if(w.g){if(was&&Math.hypot(w.g.x-was.x,w.g.y-was.y)>.01){gm++;const d=col(w.g.x,w.g.y,0);if(d>0){gi++;gd=Math.max(gd,d);}}}}
 const k=1-Math.exp(-.05/.19);fig.forEach(f=>{const d0=Math.hypot(f.tx-f.x,f.ty-f.y);f.x+=(f.tx-f.x)*k;f.y+=(f.ty-f.y)*k;if(d0>.02){fm++;const d=col(f.x,f.y,0);if(d>0){fi++;fd=Math.max(fd,d);}}});}
console.log({ghostMoves:gm,insideFurniture:gi,share:(100*gi/gm).toFixed(1)+'%',deepest:gd.toFixed(2),visits},{friendMoves:fm,inside:fi,share:(100*fi/fm).toFixed(2)+'%',deepest:fd.toFixed(2)});
