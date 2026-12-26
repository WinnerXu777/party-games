// how often the ghost, and friends as another phone draws them, are inside a table
const E=require('/home/user/party-games/games/toomany/engine.js'),fs=require('fs');const W=JSON.parse(fs.readFileSync('/home/user/party-games/experiments/manor-stage-3d/walk.json'));
const R=.28,col=(x,y,m)=>{let b=0;for(const c of W.colliders){let d;if(c.t==='c')d=c.r+m-Math.hypot(x-c.x,y-c.y);else{const x0=Math.min(c.x0,c.x1)-m,x1=Math.max(c.x0,c.x1)+m,y0=Math.min(c.y0,c.y1)-m,y1=Math.max(c.y0,c.y1)+m;d=Math.min(x-x0,x1-x,y-y0,y1-y);}if(d>b)b=d;}return b;};
const inW=(x,y)=>W.walkable.some(r=>x>=r[0]+.1&&x<=r[2]-.1&&y>=r[1]+.1&&y<=r[3]-.1)&&Math.abs(x)<9.9,ok=(x,y)=>inW(x,y)&&!col(x,y,R);
let seed=5;const rng=()=>(seed=(seed*16807)%2147483647)/2147483647;
const n=3,s={n,phase:'search',visits:0,passes:0,sent:0,out:[0,0,0].map(()=>false),haunted:[false,false,false],left:[false,false,false],away:[false,false,false],safe:[0,0,0],options:{level:'normal'},asks:[null,null,null],signs:[],judged:0,copyOf:0};
module.exports={W,col,ok,inW,R,rng};
if(require.main!==module)return;
console.log(Object.keys(E),Object.keys(E.LEVELS||{}));
