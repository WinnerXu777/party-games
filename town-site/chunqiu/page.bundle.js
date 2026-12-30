(()=>{var dr=4,Os=i=>{dr=i},Hn=()=>{dr=dr+1831565813|0;let i=Math.imul(dr^dr>>>15,1|dr);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},tt=(i=0,t=1)=>i+(t-i)*Hn(),we=(i,t,e)=>Math.min(e,Math.max(t,i)),st=(i,t,e)=>i+(t-i)*e,pr=(i,t,e)=>{let n=we((e-i)/(t-i),0,1);return n*n*(3-2*n)},Gt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],ah=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],We=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ue=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},uo=[],Nf=[];for(let i=0;i<9;i++)uo.push(ue([tt(-1,1),tt(-1,1),tt(-1,1)]).map(t=>t*.6*Math.pow(5/.6,i/8)*2.2)),Nf.push(tt(0,7));var bm=uo.map((i,t)=>1/Math.pow(3.2,t/8)/2.6);function fo(i,t,e,n){let s=0;for(let r=0;r<9;r++)s+=Math.sin((i*uo[r][0]+t*uo[r][1]+e*uo[r][2])/n+Nf[r])*bm[r];return s}var cs=(i=0,t=0,e=0)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),a=Math.cos(e),l=Math.sin(e);return[[a*r,l*r,-o],[a*o*s-l*n,l*o*s+a*n,r*s],[a*o*n+l*s,l*o*n-a*s,r*n]]},Bs=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],Uf=(i,t)=>t.map(e=>Bs(i,e));var wm=[];{let i=Math.PI*(3-Math.sqrt(5));for(let t=0;t<26;t++){let e=1-(t+.5)/26,n=Math.sqrt(1-e),s=t*i;wm.push([n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)])}}var kf={at:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],flip:!1},qn=kf,hh=i=>Gt(qn.at,Bs(qn.R,i)),po=i=>Bs(qn.R,i);function Nt([i,t,e=0],{quarter:n=0,mirrored:s=!1,angle:r=0}={},o){let a=qn,l=cs(0,0,n*Math.PI/2+r);s&&(l[0]=l[0].map(c=>-c)),qn={at:hh([i,t,e]),R:Uf(qn.R,l),flip:qn.flip!==s};try{return o()}finally{qn=a}}var Tm=[],zf=new Map,lh=new Map,mr=1.8,Ff=2,Of=Array.from({length:16},(i,t)=>{let e=1-(t+.5)/16,n=Math.sqrt(1-e),s=t*Math.PI*(3-Math.sqrt(5));return[n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)]}),Gf=()=>{Tm=[],zf=new Map,lh=new Map};function uh(i,t){let e=`${Math.round(i[0]/.16)},${Math.round(i[1]/.16)},${Math.round(i[2]/.16)},${Math.round(t[0]*1.3)},${Math.round(t[1]*1.3)},${Math.round(t[2]*1.3)}`,n=lh.get(e);if(n!==void 0)return n;let s=ue(Math.abs(t[2])<.9?[t[1],-t[0],0]:[0,t[2],-t[1]]),r=We(t,s),o=Gt(i,t,.03),a=0,l=(zf.get(Math.floor(o[0]/Ff)*4096+Math.floor(o[1]/Ff))||[]).filter(c=>o[2]>c[2]-mr&&o[2]<c[5]+mr&&!(o[0]>c[0]&&o[0]<c[3]&&o[1]>c[1]&&o[1]<c[4]&&o[2]>c[2]&&o[2]<c[5]));for(let c of Of){let h=[s[0]*c[0]+r[0]*c[1]+t[0]*c[2],s[1]*c[0]+r[1]*c[1]+t[1]*c[2],s[2]*c[0]+r[2]*c[1]+t[2]*c[2]],f=h[2]<0&&o[2]>0?Math.min(mr,-o[2]/h[2]):mr;for(let u of l){let p=0,g=f;for(let _=0;_<3&&p<g;_++){let d=1/(h[_]||1e-9),m=(u[_]-o[_])*d,M=(u[_+3]-o[_])*d;p=Math.max(p,Math.min(m,M)),g=Math.min(g,Math.max(m,M))}p<g&&(f=p)}a+=f>=mr?1:Math.pow(Math.max(0,f/mr),.7)*.85}return n=.08+.92*a/Of.length,lh.set(e,n),n}var ch=class{constructor(){this.k=0,this.p=new Float32Array(3072),this.n=new Int8Array(4096),this.t=new Float32Array(2048),this.c=new Uint8Array(4096),this.f=[]}point(t,e,n,s,r,o=1){if(this.k*3+3>this.p.length)for(let l of"pntc"){let c=new this[l].constructor(this[l].length*2);c.set(this[l]),this[l]=c}let a=this.k++;t=hh(t),e=po(e),this.p.set(t,a*3);for(let l=0;l<3;l++)this.n[a*4+l]=we(Math.round(e[l]*127),-127,127);this.t[a*2]=n,this.t[a*2+1]=s;for(let l=0;l<3;l++)this.c[a*4+l]=we((r.length?r[l]:r)*160,0,255);return this.c[a*4+3]=we(uh(t,e)*o*255,0,255),a}face(t,e,n){qn.flip?this.f.push(t,n,e):this.f.push(t,e,n)}grid(t,e,n,s,r){for(let o=0;o<e-1;o++)for(let a=0;a<n-1;a++){if(r?.(o,a))continue;let l=t+o*n+a;s?(this.face(l,l+1,l+n),this.face(l+1,l+n+1,l+n)):(this.face(l,l+n,l+1),this.face(l+1,l+n,l+n+1))}}},_i=null,ee=!0,Vn=i=>_i.shapes[i]||=new ch;function ks(i,t,e){let n=[_i,ee];_i={shapes:{},tiles:{pan:[],cover:[],disc:[],drip:[]}},ee=i,Os(t);try{return e(),_i}finally{[_i,ee]=n}}var gr=(...i)=>Os(i.reduce((t,e)=>Math.imul(t^Math.round(e*1e3),1540483477)^t>>>13,7)),fh=i=>i.length?i:[i,i,i];var Em=[[1,0,0],[0,1,0],[0,0,1]];function B(i,t,e,{R:n=Em,r:s=.006,seg:r=1,grain:o=2,scale:a=1,tint:l=1,rough:c=0,lump:h=.15,col:f=null,skip:u="",even:p=!1,keep:g=!1}={}){let _=[tt(),tt()],d=Hn()<.5,m=p?1:tt(.87,1.07),M=[tt(-50,50),tt(-50,50),tt(-50,50)],b=e.map(A=>A/2),v=[...e].sort((A,R)=>A-R);if(!ee&&!g&&v[1]<.07)return;let T=Vn(i),E=fh(l).map(A=>A*m),x=ee&&v[0]>.035;s=x?Math.min(s,Math.min(...b)*.95):0,ee||(c=0);let y=A=>{if(!x)return[-A,A];let R=c?Math.max(1,Math.ceil(2*(A-s)/r)):1,D=[-A];for(let N=0;N<=R;N++)D.push(-A+s+2*(A-s)*N/R);return D.push(A),D},P=b.map(y);for(let A=0;A<3;A++){let[R,D]=[0,1,2].filter(N=>N!==A);for(let N of[-1,1]){if(u.includes("xyz"[A]+(N<0?"-":"+")))continue;let C=A!==o?o:R,U=A!==o?R===o?D:R:D,k=T.k;for(let G of P[R])for(let it of P[D]){let H=[0,0,0];H[R]=G,H[D]=it,H[A]=N*b[A];let Y=[0,0,0],j=H;if(Y[A]=N,x){let Z=H.map((mt,bt)=>we(mt,-(b[bt]-s),b[bt]-s));Y=ue([H[0]-Z[0],H[1]-Z[1],H[2]-Z[2]]),j=Gt(Z,Y,s)}c&&(j=Gt(j,Y,c*fo(j[0]+M[0],j[1]+M[1],j[2]+M[2],h)));let ht=H[U]/a+_[0]+A*.37,wt=H[C]/a+_[1];f&&(ht=f[0]+.012+(f[1]-f[0]-.024)*we((H[U]*(d?-1:1)+b[U])/(2*b[U]),0,1)),T.point(Gt(Bs(n,j),t),Bs(n,Y),ht,wt,E)}T.grid(k,P[R].length,P[D].length,N>0==(A===1))}}}function ge(i,t,e,n,{up:s=[0,0,1],mat:r="timber",...o}={}){let a=ue(Gt(t,i,-1));Math.abs(ah(a,s))>.95&&(s=[0,1,0]);let l=ue(We(s,a));B(r,[0,1,2].map(c=>(i[c]+t[c])/2),[e,n,Math.hypot(...Gt(t,i,-1))],{R:[l,We(a,l),a],r:.012,seg:.6,...o})}function nt(i,t,e,n,{r1:s=n,sides:r=10,rows:o=1,tint:a=1,scale:l=1,cap:c=!0,bulge:h=null,open:f=1,keep:u=!1}={}){let p=tt(.9,1.05),g=[tt(),tt()];if(!ee){if(Math.max(n,s)<.035&&!u)return;r=Math.min(r,6),o=Math.min(o,5)}let _=Gt(e,t,-1),d=Math.hypot(..._),m=ue(_),M=ue(We(Math.abs(m[1])<.9?[0,1,0]:[1,0,0],m)),b=We(m,M),v=Vn(i),T=v.k,E=fh(a).map(y=>y*p),x=y=>h?h(y):n+(s-n)*y;for(let y=0;y<=o;y++){let P=y/o,A=x(P),R=(x(Math.min(1,P+.01))-x(Math.max(0,P-.01)))/(.02*d);for(let D=0;D<=r;D++){let N=D/r*2*Math.PI,C=Gt(Gt([0,0,0],M,Math.cos(N)),b,Math.sin(N));v.point(Gt(Gt(t,m,P*d),C,A),ue(Gt(C,m,-R)),N*Math.max(n,s)/l+g[0],P*d/l+g[1],E,f)}}if(v.grid(T,o+1,r+1,!0),!!c)for(let[y,P]of[[0,-1],[1,1]]){let A=m.map(U=>U*P),R=x(y),D=Gt(t,m,y*d),N=v.point(D,A,g[0],g[1],E.map(U=>U*.8),f),C=[];for(let U=0;U<=r;U++){let k=U/r*2*Math.PI;C.push(v.point(Gt(Gt(D,M,R*Math.cos(k)),b,R*Math.sin(k)),A,g[0]+R*Math.cos(k)/l,g[1]+R*Math.sin(k)/l,E.map(G=>G*.8),f))}for(let U=0;U<r;U++)P>0?v.face(N,C[U],C[U+1]):v.face(N,C[U+1],C[U])}}function Pe(i,t,e,n,{uv:s=null,tint:r=1,flip:o=!1,both:a=!1,open:l=1,shade:c=null}={}){let h=Vn(i),f=fh(r);ee||(e=Math.max(1,Math.ceil(e/3)),n=Math.max(1,Math.ceil(n/3)));for(let u of a?[1,-1]:[1]){let p=u>0===o,g=h.k;for(let _=0;_<=e;_++)for(let d=0;d<=n;d++){let m=_/e,M=d/n,b=.001,v=t(m,M),T=ue(We(Gt(t(m,Math.min(1,M+b)),t(m,Math.max(0,M-b)),-1),Gt(t(Math.min(1,m+b),M),t(Math.max(0,m-b),M),-1)));p||(T=T.map(y=>-y));let E=s?s(m,M,v):[v[0],v[2]],x=c?c(m,M):1;h.point(v,T,E[0],E[1],f.map(y=>y*x),l)}h.grid(g,e+1,n+1,p)}}var Am=.22,ka=.165;function Bf(i,t,e,n,s,r,o=1){qn.flip&&(e=e.map(h=>-h));let a=hh(t),l=we(.8+.3*(Hn()+Hn()-1),.4,1.15)*r,c=tt(-.05,.07);_i.tiles[i].push({m:[...po(e),...po(n).map(h=>h*o),...po(s),...a],c:[l*(1+c),l,l*(1-c)],n:po(s)})}function zs(i,t,e,n,{keep:s=null,tint:r=.8,slip:o=.01,under:a=!0,rafters:l=.62,ends:c=!0,moss:h=0}={}){let f=Math.max(1,Math.round((e-t)/Am)),u=(e-t)/f,p=Math.floor(n/ka),g=(_,d)=>{let m=ue(Gt(i(_,d+.05),i(_,d-.05),-1)),M=ue(Gt(i(_+.05,d),i(_-.05,d),-1)),b=We(M,m);return b[2]<0&&(b=b.map(v=>-v),M=M.map(v=>-v)),[M,m,b]};for(let _=0;_<f;_++)for(let[d,m,M]of[["pan",t+(_+.25)*u,0],["cover",t+(_+.75)*u,.034]]){let b=tt(.92,1.06)*r;if(ee){for(let v=0;v<p;v++){let T=v*ka;if(s&&!s(m,T+ka/2))continue;let[E,x,y]=g(m,T+.08),P=tt(-.02,.02)-.1,A=ue(Gt(x,y,P)),R=ue(Gt(E,x,tt(-.03,.03)));Bf(d,Gt(Gt(i(m,T-(Hn()<o?tt(.01,.05):0)),y,.055+M),E,tt(-.004,.004)),R,A,We(R,A)[2]<0?We(A,R):We(R,A),b*(1-h*pr(-.2,.8,fo(m,T,1,.9))*.35))}if(c&&(!s||s(m,.02))){let[v,T,E]=g(m,.05);Bf(d==="cover"?"disc":"drip",Gt(i(m,-.006),E,.05+M),v,T,E,b)}}else{let v=0,T=n;if(s){for(;v<n&&!s(m,v);)v+=.1;for(T=v;T<n&&s(m,T);)T+=.1}if(T-v<.1)continue;let E=Vn("lane"),x=E.k,y=3,P=d==="cover"?[[-.07,0,-.8],[-.04,.045,-.4],[.04,.045,.4],[.07,0,.8]]:[[-.09,.02,.3],[.09,.02,-.3]];for(let R=0;R<=y;R++){let D=st(v,T,R/y),[N,,C]=g(m,we(D,.05,n-.05));for(let[U,k,G]of P)E.point(Gt(Gt(i(m,D),N,U),C,.055+M+k),ue(Gt(C,N,G)),m+U,D,[b*.5,b*.5,b*.5])}let[A]=g(m,n/2);E.grid(x,y+1,P.length,A[0]*g(m,n/2)[1][1]-A[1]*g(m,n/2)[1][0]>0)}}if(a){let[_,d]=g((t+e)/2,n/2),m=_[0]*d[1]-_[1]*d[0]>0;for(let[M,b]of[[.012,1],[-.012,-1]]){let v=Vn("board"),T=v.k,E=ee?6:3,x=Math.max(2,Math.ceil((e-t)/(ee?.8:2)));for(let A=0;A<=E;A++)for(let R=0;R<=x;R++){let D=st(t,e,R/x),N=n*A/E;if(s)for(;N>0&&!s(D,N);)N-=.05;let C=g(D,we(N,.05,n-.05))[2];v.point(Gt(i(D,N),C,M),C.map(U=>U*b),N/2,D/2,.75)}let y=g(t,.1),P=We(Gt(i(e,.1),i(t,.1),-1),y[1])[2]>0;v.grid(T,E+1,x+1,P===b>0)}}if(ee&&l)for(let _=0;_<Math.round((e-t)/.24);_++){let d=t+.12+_*.24;if(d>e-.05||s&&!s(d,l*.7))continue;let m=g(d,.1)[2];nt("timber",Gt(i(d,.03),m,-.05),Gt(i(d,l),m,-.05),.034,{sides:5,tint:.8})}}function Hf(){let i={},t=[qn,_i,ee];qn=kf,ee=!0;let e=s=>{_i={shapes:{}},s(Vn("s"));let r=_i.shapes.s;for(let o=0;o<r.k;o++)r.c[o*4+3]=255;return r},n=(s,r,o,a)=>l=>{let c=(s*s/4+r*r)/(2*r),h=Math.asin(Math.min(1,s/2/c)),f=p=>{let g=h*(p/a*2-1);return[[c*Math.sin(g),o*(c*Math.cos(g)-(c-r))],[Math.sin(g)*o,Math.cos(g)]]},u=l.k;for(let p of[0,ka+.045])for(let g=0;g<=a;g++){let[_,d]=f(g);l.point([_[0],p,_[1]],[d[0],0,d[1]],_[0],p,.62)}l.grid(u,2,a+1,!0),u=l.k;for(let p of[0,-.02])for(let g=0;g<=a;g++){let[_]=f(g);l.point([_[0],0,_[1]+p],[0,-1,0],_[0],p,.6)}l.grid(u,2,a+1,!1)};return i.pan=e(n(.19,.036,-1,3)),i.cover=e(n(.145,.05,1,5)),i.disc=e(s=>{let o=s.point([0,-.012,.004],[0,-1,0],.5,.5,.42),a=[];for(let l=0;l<=10;l++){let c=l/10*2*Math.PI,h=Math.cos(c),f=Math.sin(c);a.push(s.point([h*.07,-.01,f*.054],ue([h*.5,-1,f*.5]),h*.07,f*.05,.68))}for(let l=0;l<10;l++)s.face(o,a[l],a[l+1])}),i.drip=e(s=>{let r=[[-.088,0],[-.06,-.045],[0,-.08],[.06,-.045],[.088,0],[0,-.03]].map(([o,a])=>s.point([o,-.008,a],[o*3,-.95,a],o,a,.62));for(let[o,a]of[[0,1],[1,2],[2,3],[3,4]])s.face(r[5],r[o],r[a])}),[qn,_i,ee]=t,i}function mo(i,t,e,n,s){if(!ee)return;let r=Vn("grass");for(let o=0;o<s;o++){let a=tt(0,6.283),l=n*tt(.45,1.15),c=.0022*(1+n*5),h=[Math.cos(a),Math.sin(a),0],f=[-h[1],h[0],0],u=Gt([i,t,e],h,tt(0,.02)),p=l*tt(.15,.75),g=Hn()**2,_=tt(.7,1.25),d=[st(.12,.36,g)*_,st(.2,.31,g)*_,st(.05,.13,g)*_],m=ue(Gt([0,0,1],h,.35)),M=r.k;for(let b=0;b<4;b++){let v=b/3,T=Gt(Gt(u,h,v*v*p),[0,0,1],(v-.3*v**3)*l),E=c*(1-v)**.6;r.point(Gt(T,f,-E),m,0,v*n,d.map(x=>x*(.45+.55*v))),r.point(Gt(T,f,E),m,0,v*n,d.map(x=>x*(.45+.55*v)))}r.grid(M,4,2,!1)}}function hs(i,t,e,n,s,r,{dir:o=0,folds:a=3}={}){let l=tt(0,6);Pe("cloth",(c,h)=>{let f=.03*Math.sin(h*a*6.283+l)*(.4+c);return o?[i+f,t+h*n,e-c*s]:[i+h*n,t+f,e-c*s]},5,Math.max(6,Math.round(a*5)),{uv:(c,h)=>[h*n,c*s],tint:r})}var Pm=[.95,.9,.82],Im=[.68,.67,.64];function Dm(i,t,e){return[st(i[0],t[0],e),st(i[1],t[1],e),st(i[2],t[2],e)]}function us(i,t){let e=i.length-1,n=we(t,0,1)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,o=r*r,a=o*r,l=i[Math.max(0,s-1)],c=i[s],h=i[Math.min(e,s+1)],f=i[Math.min(e,s+2)];return[0,1,2].map(u=>.5*(2*c[u]+(-l[u]+h[u])*r+(2*l[u]-5*c[u]+4*h[u]-f[u])*o+(-l[u]+3*c[u]-3*h[u]+f[u])*a))}function Wn(i,t,e,{rows:n=18,sides:s=12,scale:r=1,tint:o=1,capEnd:a=!0,capStart:l=!1,twist:c=0}={}){let h=ee?n:Math.max(4,Math.round(n*.42)),f=ee?s:Math.max(6,Math.round(s*.55)),u=Vn(i),p=u.k,g=o.length?o:[o,o,o],_=tt(0,1),d=tt(0,1),m=[],M=[0],b=[],v=[],T=[];for(let y=0;y<=h;y++){let P=us(t,y/h);m.push(P),y>0&&M.push(M[y-1]+Math.hypot(P[0]-m[y-1][0],P[1]-m[y-1][1],P[2]-m[y-1][2]))}for(let y=0;y<=h;y++){let P=m[Math.max(0,y-1)],A=m[Math.min(h,y+1)],R=ue([A[0]-P[0],A[1]-P[1],A[2]-P[2]]);if(b.push(R),y===0){let D=Math.abs(R[2])<.9?[0,0,1]:[1,0,0],N=ue(We(D,R));v.push(N),T.push(We(R,N))}else{let D=v[y-1],N=D[0]*R[0]+D[1]*R[1]+D[2]*R[2],C=[D[0]-R[0]*N,D[1]-R[1]*N,D[2]-R[2]*N],U=ue(Math.hypot(...C)>1e-5?C:We([1,0,0],R));v.push(U),T.push(We(R,U))}}let E=Math.max(.03,e(.3,0)),x=(y,P)=>{let A=y/h,R=Math.max(.004,e(A,P)),D=Math.cos(P+A*c),N=Math.sin(P+A*c),C=[v[y][0]*D+T[y][0]*N,v[y][1]*D+T[y][1]*N,v[y][2]*D+T[y][2]*N];return[m[y][0]+C[0]*R,m[y][1]+C[1]*R,m[y][2]+C[2]*R]};for(let y=0;y<=h;y++){let P=y/h,A=M[y]/r+d,R=.88+.16*pr(0,.45,P);for(let D=0;D<=f;D++){let N=D/f*6.2831853,C=x(y,N),U=x(y,N+.08),k=x(y,N-.08),G=x(Math.min(h,y+1),N),it=x(Math.max(0,y-1),N),H=[U[0]-k[0],U[1]-k[1],U[2]-k[2]],Y=[G[0]-it[0],G[1]-it[1],G[2]-it[2]],j=ue(We(H,Y)),ht=D/f*(6.2831853*E)/r+_;u.point(C,j,ht,A,g.map(wt=>wt*R))}}if(u.grid(p,h+1,f+1,!0),a){let y=u.point(m[h],b[h],_,d,g.map(A=>A*.85)),P=[];for(let A=0;A<=f;A++)P.push(u.point(x(h,A/f*6.2831853),b[h],_,d,g.map(R=>R*.85)));for(let A=0;A<f;A++)u.face(y,P[A],P[A+1])}if(l){let y=b[0].map(R=>-R),P=u.point(m[0],y,_,d,g.map(R=>R*.75)),A=[];for(let R=0;R<=f;R++)A.push(u.point(x(0,R/f*6.2831853),y,_,d,g.map(D=>D*.75)));for(let R=0;R<f;R++)u.face(P,A[R+1],A[R])}return{P:m,T:b,N:v,B:T,arc:M}}function De(i,t,e,n,s=n,r=.45){let o=Vn("ao"),a=o.k,l=10,c=[r,r,r],h=o.point([i,t,e+.009],[0,0,1],.5,.5,c,1);for(let f=0;f<=l;f++){let u=f/l*6.2831853;o.point([i+Math.cos(u)*n,t+Math.sin(u)*s,e+.009],[0,0,1],.5+.5*Math.cos(u),.5+.5*Math.sin(u),c,1)}for(let f=0;f<l;f++)o.face(h,a+1+f,a+2+f)}function xr(i,t,e,n,s,r,{tint:o=1,u0:a=0,v0:l=0,u1:c=1,v1:h=1,open:f=1}={}){let u=Vn(i),p=o.length?o:[o,o,o],g=u.point(t,r,a,h,p,f),_=u.point(e,r,c,h,p,f),d=u.point(n,r,c,l,p,f),m=u.point(s,r,a,l,p,f);u.face(g,_,d),u.face(g,d,m)}function dh(i,t,e,n=1){if(!ee)return;gr(n,97);let s=tt(.14,.3),r=tt(-.04,.04),o=tt(-.04,.04),a=i+r,l=t+o,c=e+s;nt("bambooCulm",[i,t,e-.25],[a,l,c],.009,{sides:5,tint:[.18,.3,.14]});let h=Hn()<.38,f=h?6:10,u=Vn("lotusFlower");for(let p=0;p<(h?1:2);p++){let g=p===0?f:7,_=h?.28:p===0?.92:.48,d=(h?.085:p===0?.105:.082)*tt(.9,1.15),m=d*.48;for(let M=0;M<g;M++){let b=(M+p*.5)/g*6.2831853+tt(-.1,.1),v=Math.cos(b),T=Math.sin(b),E=-T,x=v,y=[a+v*Math.sin(_)*d,l+T*Math.sin(_)*d,c+Math.cos(_)*d],P=[a+v*Math.sin(_*.72)*d*.54,l+T*Math.sin(_*.72)*d*.54,c+Math.cos(_*.72)*d*.54],A=ue([v*Math.cos(_),T*Math.cos(_),Math.sin(_)+.35]),R=h?[1,.74,.8]:[1,.82+p*.08,.86+p*.06],D=u.point([a,l,c],A,.5,1,R),N=u.point([P[0]-E*m,P[1]-x*m,P[2]],A,.05,.45,R),C=u.point(y,A,.5,0,R),U=u.point([P[0]+E*m,P[1]+x*m,P[2]],A,.95,.45,R);u.face(D,N,C),u.face(D,C,U)}}h||nt("lotusFlower",[a,l,c],[a,l,c+.032],.024,{r1:.018,sides:8,tint:[1.05,.86,.28]})}function Wf(i,t,e,n,s,r,{arch:o=.18,crossCards:a=2}={}){let l=Vn(i),c=ue(e),h=ue(We(c,Math.abs(c[2])<.92?[0,0,1]:[1,0,0])),f=We(h,c),u=r.length?r:[r,r,r];for(let p=0;p<a;p++){let g=p===0?tt(-.35,.35):p===1?1.15+tt(-.25,.25):-1.05+tt(-.25,.25),_=Math.cos(g),d=Math.sin(g),m=Gt(h.map(x=>x*_),f.map(x=>x*d)),M=Gt(f.map(x=>x*_),h.map(x=>-x*d)),b=ue(Gt(M,[0,0,.65])),v=l.k,T=ee?2:1,E=ee?2:1;for(let x=0;x<=T;x++){let y=x/T,P=-o*y*y*s+.06*Math.sin(y*Math.PI)*s,A=.72+.38*y;for(let R=0;R<=E;R++){let D=R/E,N=(D-.5)*n*(.75+.45*Math.sin(y*Math.PI*.85)),C=-Math.abs(D-.5)*.14*n,U=Gt(Gt(Gt(t,c,y*s),m,N),M,P+C);l.point(U,b,D,1-y,u.map(k=>k*A))}}l.grid(v,T+1,E+1,!1)}}function Lm(i=1.48,t=.34){De(0,0,0,i*1.24,i*1.24,.48);let e=8;for(let n=0;n<e;n++){let s=(n+.5)/e*6.2831853,r=2*i*Math.tan(Math.PI/e)+.06;B("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.42],[.22,r,t*.84],{R:cs(0,0,s),grain:1,r:.02,rough:.006,tint:Im,keep:!0}),B("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.92],[.3,r+.04,t*.22],{R:cs(0,0,s),grain:1,r:.024,rough:.005,tint:Pm,keep:!0})}if(Pe("mud",(n,s)=>{let r=n*(i-.06),o=s*6.2831853,a=t*.56+.24*(1-n*n)+.03*fo(Math.cos(o)*r,Math.sin(o)*r,0,.4);return[Math.cos(o)*r,Math.sin(o)*r,a]},ee?6:2,ee?16:8,{uv:(n,s,r)=>[r[0]/1.1,r[1]/1.1],tint:[.36,.39,.3]}),De(0,0,t*.72,.78,.78,.55),ee){for(let n=0;n<24;n++){let s=tt(0,6.283),r=tt(.46,i-.18);mo(Math.cos(s)*r,Math.sin(s)*r,t*.62+.15*(1-(r/i)**2),tt(.11,.26),8)}for(let n=0;n<14;n++){let s=tt(0,6.283),r=i+tt(.18,.72),o=Math.cos(s)*r,a=Math.sin(s)*r;B("leaf",[o,a,.008],[tt(.08,.16),tt(.06,.12),.006],{R:cs(0,0,tt(0,6.28)),r:.002,tint:[tt(.28,.44),tt(.26,.36),tt(.14,.22)],even:!0})}}}function za(i=8.2,t=1,{ribbons:e=!0}={}){gr(t,41,i),Lm(1.48,.34);let n=[.84,.81,.76],s=.22,r=tt(-.55,.55),o=tt(-.45,.45),a=[[0,0,s-.15],[r*.18,o*.18,s+i*.16],[r*.55+tt(-.22,.22),o*.55+tt(-.22,.22),s+i*.36],[r*.85+tt(-.28,.28),o*.85+tt(-.28,.28),s+i*.56],[r*.65+tt(-.35,.35),o*.75+tt(-.35,.35),s+i*.76],[r*.45+tt(-.35,.35),o*.55+tt(-.35,.35),s+i*.92]];Wn("bark",a,(d,m)=>{let M=st(.35,.055,Math.pow(d,.82)),b=.25*Math.exp(-d*10.5)*(.48+.52*Math.cos(5*m+.4)),v=.1*M*Math.sin(6*m+d*5.5)+.048*M*Math.cos(11*m-d*3);return M+b+v},{rows:24,sides:16,scale:.95,tint:n,twist:.55});let c=5;for(let d=0;d<c;d++){let m=d/c*6.283+.32+tt(-.18,.18),M=tt(.86,1.24),b=Math.cos(m),v=Math.sin(m),T=[[b*.06,v*.06,s+.36],[b*.34,v*.34,s+.22],[b*(M*.68),v*(M*.68),s+.11],[b*M,v*M,s-.08]];Wn("bark",T,(E,x)=>st(.138,.032,E)*(1+.12*Math.sin(4*x)),{rows:9,sides:8,scale:.7,tint:n.map(E=>E*.8)})}let h=[],f=[],u=us(a,.96);h.push({p:u,dir:[0,0,1],size:1.05,outer:1});let p=12;for(let d=0;d<p;d++){let m=st(.35,.91,d/(p-1))+tt(-.025,.025),M=us(a,we(m,.33,.93)),b=d*2.39996+tt(-.26,.26),v=i*st(.42,.2,(m-.33)/.6)*tt(.86,1.15),T=v*st(.24,.58,(m-.33)/.6),E=Math.cos(b),x=Math.sin(b),y=-x,P=E,A=tt(-.34,.34)*v,R=[[M[0],M[1],M[2]-.04],[M[0]+E*v*.34+y*A*.3,M[1]+x*v*.34+P*A*.3,M[2]+T*.16],[M[0]+E*v*.7+y*A*.72,M[1]+x*v*.7+P*A*.72,M[2]+T*.64],[M[0]+E*v+y*A*.38,M[1]+x*v+P*A*.38,M[2]+T+tt(.1,.38)]],D=st(.108,.052,(m-.33)/.6);Wn("bark",R,(U,k)=>{let G=1+.24*Math.exp(-U*10);return st(D,.015,Math.pow(U,.8))*G*(1+.06*Math.sin(5*k+U*4))},{rows:12,sides:10,scale:.72,tint:n}),d<4&&f.push(us(R,.52),us(R,.74));let N=ue([R[3][0]-R[2][0],R[3][1]-R[2][1],R[3][2]-R[2][2]+.28]);h.push({p:R[3],dir:N,size:.96,outer:.92});let C=ee?4:2;for(let U=0;U<C;U++){let k=st(.28,.84,U/Math.max(1,C-1)),G=us(R,k),it=(U%2===0?1:-1)*(d%2===0?1:-1),H=b+it*tt(.48,.92),Y=v*tt(.32,.5),j=Math.cos(H),ht=Math.sin(H),wt=[G,[G[0]+j*Y*.52,G[1]+ht*Y*.52,G[2]+Y*tt(.12,.32)],[G[0]+j*Y,G[1]+ht*Y,G[2]+Y*tt(.28,.58)]];Wn("bark",wt,mt=>st(D*.46,.011,mt),{rows:6,sides:7,scale:.55,tint:n});let Z=ue([j,ht,.42]);h.push({p:wt[2],dir:Z,size:.84,outer:.65+.35*k}),h.push({p:wt[1],dir:ue([j,ht,.68]),size:.72,outer:.28+.35*k})}}let g=us(a,.66),_=ee?10:3;for(let d of h)for(let m=0;m<_;m++){let M=tt(0,6.283),b=tt(.03,.5)*d.size,v=[Math.cos(M)*b,Math.sin(M)*b,tt(-.14,.34)*d.size],T=Gt(d.p,v),E=ue([d.dir[0]*.42+Math.cos(M)*.82,d.dir[1]*.42+Math.sin(M)*.82,tt(.08,.62)]),x=we((T[2]-i*.3)/(i*.66),0,1),y=we(Math.hypot(T[0]-g[0],T[1]-g[1])/(i*.42),0,1),P=we(.38+.44*x+.32*y*d.outer,.34,1.16),A=tt(.82,1.14),R=pr(.55,1,x*.65+y*.35),D=P*A*st(.7,.96,R),N=P*A*st(.84,1.04,R),C=P*A*st(.74,.72,R),U=tt(.46,.76)*d.size,k=tt(.58,.92)*d.size;Wf("cypress",T,E,U,k,[D,N,C],{arch:tt(.1,.24),crossCards:ee?2:1})}if(ee&&e&&f.length)for(let d=0;d<Math.min(5,f.length);d++){let m=f[d],M=tt(.42,.68),b=tt(.045,.068),v=[tt(.68,.84),tt(.11,.17),tt(.09,.13)];Nt([m[0],m[1],m[2]-.02],{angle:tt(0,6.283)},()=>{hs(-b/2,0,0,b,M,v,{folds:2}),Nt([.015,.01,-.02],{angle:tt(.4,1.1)},()=>{hs(-b*.4,0,0,b*.8,M*.78,v.map(T=>T*.9),{folds:1})})})}}function ph(i=5.6,t=1){gr(t,71,i);let e=ee?10:5;for(let n=0;n<e;n++){let s=tt(0,6.283),r=tt(.06,.58),o=Math.cos(s)*r,a=Math.sin(s)*r,l=i*tt(.72,1.12),c=s+tt(-.5,.5),h=l*tt(.1,.24),f=[[o,a,-.05],[o+Math.cos(c)*h*.22,a+Math.sin(c)*h*.22,l*.35],[o+Math.cos(c)*h*.62,a+Math.sin(c)*h*.62,l*.7],[o+Math.cos(c)*h*1.12,a+Math.sin(c)*h*1.12,l]],u=tt(.032,.048),p=[.26*tt(.85,1.15),.42*tt(.85,1.15),.16*tt(.85,1.15)];Wn("bambooCulm",f,_=>{let d=Math.exp(-Math.pow((_*11-Math.round(_*11))/.09,2))*.008;return st(u,u*.38,_)+d},{rows:14,sides:7,scale:.4,tint:p});let g=ee?5:2;for(let _=0;_<g;_++){let d=st(.46,.98,_/Math.max(1,g-1)),m=us(f,d),M=c+tt(-1.6,1.6),b=tt(.8,1.15);Wf("bamboo",m,[Math.cos(M),Math.sin(M),tt(.08,.45)],tt(.58,.88),tt(.76,1.12),[b,b,b],{arch:tt(.22,.38),crossCards:ee?2:1})}}if(ee)for(let n=0;n<10;n++){let s=tt(0,6.283),r=tt(.1,.72);mo(Math.cos(s)*r,Math.sin(s)*r,0,tt(.12,.28),6)}}function mh(i,t,e,n=.28,s=1){gr(s,83);let r=tt(0,6.283),o=tt(.78,1.12),a=[.14*o,.27*o,.12*o],l=[.22*o,.32*o,.14*o],c=Vn("lotus"),h=ee?4:2,f=ee?16:8,u=c.k;for(let p=0;p<=h;p++){let g=p/h;for(let _=0;_<=f;_++){let d=r+st(.16,6.1231853,_/f),m=Math.sin(d*7+s)*.014*g*g+Math.cos(d*13-s)*.008*g,M=n*g*(1+.06*Math.sin(d*5+s)),b=.012+.024*g*g+m,v=i+Math.cos(d)*M,T=t+Math.sin(d)*M,E=e+b,x=Dm(a,l,g);c.point([v,T,E],ue([-Math.cos(d)*.15*g,-Math.sin(d)*.15*g,1]),.5+.5*g*Math.cos(d),.5+.5*g*Math.sin(d),x)}}c.grid(u,h+1,f+1,!1),ee&&nt("bambooCulm",[i,t,e-.38],[i,t,e+.012],.01,{sides:5,tint:[.14,.24,.12]})}var vi=-1.1,ze=[.85,.72,.54],$e=[.78,.64,.46],fs=[.74,.64,.49],oe=[.66,.2,.14],Kt=[.18,.16,.14],qt=[.62,.52,.4],ot=[.38,.3,.22],on=[.8,.69,.46],ci=[.62,.54,.38],Xe=[.34,.52,.44],Ze=[.86,.7,.36],Dn=[.74,.72,.67],Gs=[.88,.66,.28],gh=[.72,.22,.16],go=[.9,.85,.74],xo=[.68,.44,.32];function Li(i,t,e,n,s,r=4,o=2.4,{stakes:a=!0,tint:l=ze}={}){let c=Math.min(i,t),h=Math.max(i,t),f=h-c,u=r/2,p=o/2,g=Math.max(2,Math.round(f/2.5));Pe("rammed",(_,d)=>[st(c,h,_),e-st(u,p,d),n+d*s],g,3,{uv:(_,d)=>[_*f*.4,d*s*.4],tint:l,flip:!1}),Pe("rammed",(_,d)=>[st(c,h,_),e+st(u,p,d),n+d*s],g,3,{uv:(_,d)=>[_*f*.4,d*s*.4],tint:l,flip:!0}),Pe("rammed",(_,d)=>[st(c,h,_),st(e-p,e+p,d),n+s],g,1,{uv:(_,d)=>[_*f*.4,d*o*.4],tint:$e});for(let[_,d]of[[c,!0],[h,!1]])Pe("rammed",(m,M)=>{let b=st(u,p,M);return[_,e+st(-b,b,m),n+M*s]},1,2,{uv:(m,M)=>[m*r*.4,M*s*.4],tint:l,flip:d});if(a){let _=e-p+.18;for(let d=c+.25;d<=h-.2;d+=.42){let m=1.45+Math.sin(d*3.1)*.16;nt("timber",[d,_,n+s-.15],[d,_,n+s+m-.25],.095,{sides:6,tint:ot}),nt("timber",[d,_,n+s+m-.25],[d,_,n+s+m],.095,{r1:.015,sides:6,tint:qt})}B("timber",[(c+h)/2,_+.1,n+s+.45],[f,.12,.12],{tint:ot}),B("timber",[(c+h)/2,_+.1,n+s+.98],[f,.12,.12],{tint:ot})}}function Ni(i,t,e,n,{overX:s=.65,overY:r=.72,tint:o=on}={}){let a=i/2+s,l=t/2+r;for(let c of[-1,1])Pe("thatch",(h,f)=>{let u=st(-a,a,h),p=c*f*l,g=.12*Math.sin(f*Math.PI);return[u,p,e+n*(1-f)+g]},8,6,{uv:(h,f)=>[h*a*1.2,f*l*1.5],tint:o,flip:c>0,both:!0}),Pe("thatch",(h,f)=>[st(-a,a,h),c*l,e-f*.28],8,2,{uv:(h,f)=>[h*a*1.2,f*.4],tint:ci,flip:c<0});nt("timber",[-a-.18,0,e+n+.06],[a+.18,0,e+n+.06],.1,{sides:8,tint:ot});for(let c of[-1,1]){let h=c*(a-.12);ge([h,-l-.06,e-.06],[h,.52,e+n+.62],.1,.12,{mat:"timber",tint:ot}),ge([h,l+.06,e-.06],[h,-.52,e+n+.62],.1,.12,{mat:"timber",tint:ot}),Pe("rammed",(f,u)=>{let p=st(-t/2,t/2,f),g=e+n*(1-Math.abs(p)/l);return[c*(i/2),p,st(e-.06,g,u)]},4,2,{uv:(f,u)=>[f*t*.4,u*n*.4],tint:$e,flip:c<0})}}function Xf(i,t,e,n,{overX:s=1.25,overY:r=1.2,ridgeRatio:o=.46,tint:a=.7}={}){let l=i/2+s,c=t/2+r,h=Math.max(.1,l*o),f=.04,u=Math.hypot(c-f,n),p=Math.hypot(l-h,n),g=n*.04;zs((_,d)=>[_,st(-c,-f,d/u),e+n*(d/u)-g*Math.sin(d/u*Math.PI)],-l,l,u,{keep:(_,d)=>Math.abs(_)<=st(l,h,d/u)+.08,tint:a,under:!0,rafters:.56,ends:!0}),zs((_,d)=>[-_,st(c,f,d/u),e+n*(d/u)-g*Math.sin(d/u*Math.PI)],-l,l,u,{keep:(_,d)=>Math.abs(_)<=st(l,h,d/u)+.08,tint:a,under:!0,rafters:.56,ends:!0}),zs((_,d)=>[st(-l,-h,d/p),-_,e+n*(d/p)-g*Math.sin(d/p*Math.PI)],-c,c,p,{keep:(_,d)=>Math.abs(_)<=st(c,f,d/p)+.08,tint:a,under:!0,rafters:.56,ends:!0}),zs((_,d)=>[st(l,h,d/p),_,e+n*(d/p)-g*Math.sin(d/p*Math.PI)],-c,c,p,{keep:(_,d)=>Math.abs(_)<=st(c,f,d/p)+.08,tint:a,under:!0,rafters:.56,ends:!0}),B("tile",[0,0,e+n+.08],[h*2+.3,.26,.24],{tint:Dn,r:.02});for(let _ of[-1,1]){nt("bronze",[_*(h+.12),0,e+n+.12],[_*(h+.26),0,e+n+.52],.08,{r1:.03,sides:8,tint:Xe});for(let d of[-1,1])ge([_*h,d*f,e+n+.05],[_*l,d*c,e+.04],.16,.16,{mat:"tile",tint:Dn})}B("timber",[0,0,e+.06],[l*1.9,c*1.9,.1],{tint:ot})}function qf(i=5.8,t=4.4,{deckH:e=1.45,wallH:n=2.45,seed:s=1,ladderSide:r=-1,wallTint:o=ze}={}){Os(s);let a=i/2,l=t/2,c=.24;for(let v of[-a+.2,0,a-.2])for(let T of[-l-.65,-l+.2,l-.2])nt("timber",[v,T,-1.75],[v,T,e+.06],.12,{sides:7,tint:ot});ge([-a+.2,-l-.55,.05],[a-.2,-l-.55,e-.15],.08,.08,{mat:"timber",tint:ot}),ge([a-.2,-l-.55,.05],[-a+.2,-l-.55,e-.15],.08,.08,{mat:"timber",tint:ot}),B("board",[0,-.42,e-.06],[i+.45,t+1.35,.12],{tint:qt});for(let[v,T]of[[-a,-1.05],[1.05,a]])B("timber",[(v+T)/2,-l-.96,e+.65],[T-v,.08,.08],{tint:ot});for(let v of[-a,-1.05,1.05,a])nt("timber",[v,-l-.96,e],[v,-l-.96,e+n],.09,{sides:7,tint:ot});for(let v=0;v<5;v++){let T=(v+.5)/5,E=st(-l-2.65,-l-.95,T),x=st(.92,e,(v+1)/5);B("board",[0,E,x-.05],[1.95,.4,.09],{tint:qt})}for(let v of[-.95,.95])ge([v,-l-2.65,.88],[v,-l-.95,e-.04],.09,.11,{mat:"timber",tint:ot});let h=e+n/2,f=.96,u=.82,p=e+.96,g=(i-f)/2;B("rammed",[-a+g/2,l-c/2,h],[g,c,n],{tint:o}),B("rammed",[a-g/2,l-c/2,h],[g,c,n],{tint:o}),B("rammed",[0,l-c/2,e+(p-e)/2],[f+.04,c,p-e],{tint:o}),B("rammed",[0,l-c/2,p+u+(e+n-(p+u))/2],[f+.04,c,e+n-(p+u)],{tint:o});for(let v of[-f*.25,0,f*.25])nt("timber",[v,l-c/2,p],[v,l-c/2,p+u],.022,{sides:6,tint:qt});B("timber",[0,l-c/2,p-.04],[f+.16,c+.06,.08],{tint:ot}),B("timber",[0,l-c/2,p+u+.04],[f+.16,c+.06,.08],{tint:ot}),B("rammed",[-a+c/2,0,h],[c,t-c,n],{tint:o});let _=(t-f)/2;B("rammed",[a-c/2,-l+_/2,h],[c,_,n],{tint:o}),B("rammed",[a-c/2,l-_/2,h],[c,_,n],{tint:o}),B("rammed",[a-c/2,0,e+(p-e)/2],[c,f+.04,p-e],{tint:o}),B("rammed",[a-c/2,0,p+u+(e+n-(p+u))/2],[c,f+.04,e+n-(p+u)],{tint:o});for(let v of[-f*.25,0,f*.25])nt("timber",[a-c/2,v,p],[a-c/2,v,p+u],.022,{sides:6,tint:qt});let d=1.15,m=1.88,M=(i-d)/2;B("rammed",[-a+M/2,-l+c/2,h],[M,c,n],{tint:o}),B("rammed",[a-M/2,-l+c/2,h],[M,c,n],{tint:o}),B("rammed",[0,-l+c/2,e+m+(n-m)/2],[d+.06,c,n-m],{tint:o}),B("timber",[0,-l+c/2,e+.04],[d+.24,c+.06,.08],{tint:ot}),B("timber",[-d/2-.06,-l+c/2,e+m/2],[.12,c+.06,m],{tint:ot}),B("timber",[d/2+.06,-l+c/2,e+m/2],[.12,c+.06,m],{tint:ot}),B("timber",[0,-l+c/2,e+m+.06],[d+.28,c+.08,.12],{tint:ot});for(let v of[-a+.14,a-.14])for(let T of[-l+.14,l-.14])nt("timber",[v,T,e],[v,T,e+n],.1,{sides:7,tint:ot});B("timber",[0,0,e+n-.06],[i-.2,.14,.14],{tint:ot});let b=t*.52;for(let[v,T]of[[-a+c/2,!0],[a-c/2,!1]])Pe("rammed",(E,x)=>{let y=st(-l,l,E),P=(1-Math.abs(E*2-1))*b;return[v,y,e+n+x*P]},2,2,{uv:(E,x)=>[E*t*.4,x*b*.4],tint:o,both:!0,flip:T});nt("pottery",[-a*.65,-l-.42,e+.01],[-a*.65,-l-.42,e+.48],.18,{r1:.12,sides:10,tint:xo}),Ni(i,t+1.1,e+n,b,{overX:.68,overY:.78,tint:Hn()<.5?on:ci})}function Yf(i,t,e=0,{yaw:n=0}={}){Nt([i,t,e],{angle:n},()=>{De(0,0,.02,2.8,1.1,.44);let s=4.4,r=2.65;for(let o of[-s/2,s/2])B("bronze",[o,0,.24],[.58,.92,.48],{tint:Xe,r:.04}),nt("lacquer",[o,0,.45],[o,0,r],.11,{sides:10,tint:oe}),nt("bronze",[o,0,r],[o,0,r+.26],.14,{r1:.06,sides:8,tint:Ze});B("lacquer",[0,0,r-.16],[s+.85,.18,.2],{tint:Kt,r:.015}),B("lacquer",[0,0,r*.56],[s+.55,.16,.18],{tint:Kt,r:.015});for(let o=0;o<7;o++){let a=st(-s*.38,s*.38,o/6),l=st(.28,.42,o/6);nt("bronze",[a,0,r-.24],[a,0,r-.24-l],l*.3,{r1:l*.46,sides:8,tint:o%2?Ze:Xe})}for(let o=0;o<5;o++){let a=st(-s*.36,s*.36,o/4),l=st(.56,.82,o/4);nt("bronze",[a,0,r*.52],[a,-.08,r*.52-l],l*.24,{r1:l*.42,sides:8,tint:Xe}),nt("bronze",[a,-.06,r*.52-l*.82],[a,-.09,r*.52-l],l*.41,{r1:l*.43,sides:8,tint:Ze})}})}function _o(i,t,e=0,{scale:n=1}={}){let s=n;Nt([i,t,e],{},()=>{De(0,0,.02,.9*s,.75*s,.45),B("stone",[0,0,.1*s],[1.45*s,1.15*s,.2*s],{tint:Dn,r:.02});for(let r of[-.42*s,.42*s])for(let o of[-.3*s,.3*s])nt("bronze",[r,o,.18*s],[r,o,.85*s],.1*s,{r1:.085*s,sides:10,tint:Xe});B("bronze",[0,0,1.14*s],[1.14*s,.86*s,.64*s],{tint:Xe,r:.03}),B("bronze",[0,0,1.46*s],[1.26*s,.96*s,.09*s],{tint:Ze,r:.02});for(let r of[-.48*s,.48*s])B("bronze",[r,0,1.66*s],[.1*s,.36*s,.32*s],{tint:Xe,r:.02});B("ember",[0,0,1.46*s],[.88*s,.62*s,.08*s],{tint:[1,.56,.16]})})}function Zf(i,t,e=0,{yaw:n=0}={}){Nt([i,t,e],{angle:n},()=>{De(0,0,.02,1.6,1.8,.42);let s=.78,r=1.18,o=.76;nt("timber",[-r-.18,0,s],[r+.18,0,s],.065,{sides:8,tint:ot});for(let l of[-1,1]){let c=l*r;nt("bronze",[c-l*.12,0,s],[c+l*.24,0,s],.12,{r1:.08,sides:10,tint:Ze});let h=[];for(let f=0;f<=20;f++){let u=f/20*Math.PI*2;h.push([c,Math.cos(u)*o,s+Math.sin(u)*o])}Wn("lacquer",h,()=>.055,{rows:20,sides:6,tint:Kt});for(let f=0;f<14;f++){let u=f/14*Math.PI*2;ge([c,0,s],[c,Math.cos(u)*o,s+Math.sin(u)*o],.032,.032,{mat:"lacquer",tint:oe})}}B("board",[0,0,s+.1],[1.42,1.08,.08],{tint:qt}),B("lacquer",[0,-.52,s+.56],[1.44,.08,.88],{tint:Kt}),B("lacquer",[-.7,0,s+.52],[.08,1.08,.8],{tint:oe}),B("lacquer",[.7,0,s+.52],[.08,1.08,.8],{tint:oe});let a=[[0,.3,s+.04],[0,-1.2,s-.1],[0,-2.6,s+.24],[0,-3.4,s+.58]];Wn("lacquer",a,()=>.058,{rows:10,sides:7,tint:oe}),B("lacquer",[0,-3.35,s+.58],[1.75,.09,.09],{tint:Kt}),nt("lacquer",[-.62,.42,s+.1],[-.62,.42,s+3.45],.045,{r1:.025,sides:8,tint:Kt}),hs(-.62,.44,s+3.35,1.45,.72,gh,{dir:1,folds:3})})}function $f(i=8.4,t=1.65,{warProw:e=!0}={}){let n=i/2,s=t/2;Pe("timber",(r,o)=>{let a=r*2-1,l=Math.pow(Math.max(.05,1-Math.pow(Math.abs(a),2.1)),.6),c=Math.pow(Math.abs(a),2.2)*.72,h=(o-.5)*Math.PI;return[a*n,Math.sin(h)*s*l,-.32*Math.cos(h)+c+.24]},16,7,{uv:(r,o)=>[r*i*.6,o*2],tint:ot,both:!0});for(let r of[-.55,-.25,.05,.35])B("board",[r*n,0,.3],[.22,t*.78,.05],{tint:qt});if(e){let r=[[n*.88,0,.68],[n+.35,0,1.25],[n+.55,0,1.72],[n+.92,0,1.62]];Wn("lacquer",r,o=>st(.14,.04,o),{rows:8,sides:8,tint:oe}),nt("timber",[-n*.62,.25,.25],[-n*.62,.25,2.85],.035,{sides:6,tint:ot}),hs(-n*.62,.25,2.8,1.15,.52,Gs,{dir:0,folds:3})}ge([-n*.74,.16,.52],[-n-1.35,-.1,-.24],.055,.055,{mat:"timber",tint:qt})}function xh(i,t,e=0,{height:n=7.4,yaw:s=0,mat:r="banner"}={}){Nt([i,t,e],{angle:s},()=>{De(0,0,.02,.65,.65,.38),B("stone",[0,0,.32],[.58,.58,.64],{tint:Dn,r:.02}),nt("lacquer",[0,0,.4],[0,0,n],.095,{r1:.05,sides:8,tint:Kt}),nt("bronze",[0,0,n],[0,0,n+.52],.045,{r1:.015,sides:8,tint:Ze}),ge([-.62,0,n-.32],[.62,0,n-.32],.055,.055,{mat:"lacquer",tint:oe});let o=.85,a=4.6,l=n-.36;Pe(r,(c,h)=>{let f=.16*Math.sin(h*5)*(.2+h);return[(c-.5)*o*(1-.15*h),.12+f,l-h*a]},4,10,{uv:(c,h)=>[c,h],tint:1,both:!0})})}function _h(i,t,e=0,{count:n=14,height:s=1.95,seed:r=1}={}){Os(r);for(let o=0;o<n;o++){let a=tt(0,Math.PI*2),l=Math.sqrt(Hn())*.72,c=i+Math.cos(a)*l,h=t+Math.sin(a)*l,f=s*tt(.65,1.2),u=Math.cos(a)*tt(.14,.38),p=Math.sin(a)*tt(.14,.38);Wn("bark",[[c,h,e-.15],[c+u*.38,h+p*.38,e+f*.48],[c+u,h+p,e+f]],g=>.022*(1-.6*g),{rows:4,sides:5,tint:[.42,.5,.28]}),nt("thatch",[c+u*.85,h+p*.85,e+f*.84],[c+u*1.12,h+p*1.12,e+f+.24],.038,{r1:.012,sides:5,tint:[.85,.79,.64]})}}function Jf(i=7.4,t=1){Os(t),De(0,0,.03,1.9,1.9,.4);let e=tt(-.6,.6),n=tt(-.6,.6),s=i*.46;Wn("bark",[[0,0,-.2],[e*.25,n*.25,s*.36],[e*.65,n*.65,s*.72],[e,n,s]],r=>st(.42,.2,r)*(1+.26*Math.pow(1-r,3)),{rows:10,sides:10,tint:[.56,.52,.44]});for(let r=0;r<5;r++){let o=r/5*Math.PI*2+tt(-.32,.32),a=i*tt(.34,.48),l=s+i*tt(.28,.46),c=[e+Math.cos(o)*a*.55,n+Math.sin(o)*a*.55,s+(l-s)*.65],h=[e+Math.cos(o)*a,n+Math.sin(o)*a,l];Wn("bark",[[e,n,s-.1],c,h],f=>st(.18,.045,f),{rows:7,sides:7,tint:[.54,.5,.42]});for(let f=0;f<7;f++){let u=o+tt(-.9,.9),p=a*tt(.4,1.12),g=e+Math.cos(u)*p,_=n+Math.sin(u)*p,d=st(s+.4,l+.7,Hn()),m=we((p/a-.3)*1.1,0,1),M=[st(.4,.82,m),st(.54,.9,m),st(.3,.54,m)],b=tt(1.5,2.3),v=tt(1.9,3),T=tt(0,Math.PI),E=Math.cos(T),x=Math.sin(T);xr("leaf",[g-E*b/2,_-x*b/2,d-v*.65],[g+E*b/2,_+x*b/2,d-v*.65],[g+E*b/2,_+x*b/2,d+v*.35],[g-E*b/2,_-x*b/2,d+v*.35],[-x,E,.25],{tint:M,open:.75+.25*m})}}}function Ga(i,t,e=0,{height:n=2,lit:s=!0}={}){Nt([i,t,e],{},()=>{De(0,0,.02,.68,.68,.4);for(let r=0;r<3;r++){let o=r*Math.PI*2/3;ge([Math.cos(o)*.42,Math.sin(o)*.42,0],[Math.cos(o)*.18,Math.sin(o)*.18,n],.07,.07,{mat:"timber",tint:ot})}nt("bronze",[0,0,n-.12],[0,0,n+.3],.24,{r1:.48,sides:10,tint:Xe}),s&&(nt("ember",[0,0,n+.14],[0,0,n+.32],.36,{r1:.24,sides:10,tint:[1,.56,.16]}),nt("flame",[0,0,n+.28],[0,0,n+.85],.19,{r1:.02,sides:8,tint:[1,.72,.26]}))})}function Mo(i,t,e,n=1.15,s=1.88,{axis:r="x",thick:o=.3}={}){r==="x"?(B("timber",[i,t,e+.05],[n+.24,o+.06,.1],{tint:ot}),B("timber",[i-n/2-.06,t,e+s/2],[.12,o+.06,s],{tint:ot}),B("timber",[i+n/2+.06,t,e+s/2],[.12,o+.06,s],{tint:ot}),B("timber",[i,t,e+s+.07],[n+.3,o+.08,.14],{tint:ot})):(B("timber",[i,t,e+.05],[o+.06,n+.24,.1],{tint:ot}),B("timber",[i,t-n/2-.06,e+s/2],[o+.06,.12,s],{tint:ot}),B("timber",[i,t+n/2+.06,e+s/2],[o+.06,.12,s],{tint:ot}),B("timber",[i,t,e+s+.07],[o+.08,n+.3,.14],{tint:ot}))}function vh(i,t,e,n=.96,s=.82,{axis:r="x",thick:o=.3,propOpen:a=!0}={}){if(r==="x"){B("timber",[i,t,e-s/2-.04],[n+.18,o+.08,.09],{tint:ot}),B("timber",[i,t,e+s/2+.04],[n+.18,o+.08,.09],{tint:ot}),B("timber",[i-n/2-.04,t,e],[.09,o+.06,s],{tint:ot}),B("timber",[i+n/2+.04,t,e],[.09,o+.06,s],{tint:ot});for(let l of[-n*.25,0,n*.25])nt("timber",[i+l,t,e-s/2],[i+l,t,e+s/2],.022,{sides:6,tint:qt});a&&(ge([i-n*.38,t-o*.5,e-s*.42],[i-n*.38,t-o*.5-.48,e+s*.22],.03,.03,{mat:"timber",tint:qt}),ge([i+n*.38,t-o*.5,e-s*.42],[i+n*.38,t-o*.5-.48,e+s*.22],.03,.03,{mat:"timber",tint:qt}),Pe("thatch",(l,c)=>[i+(l-.5)*n,t-o*.5-c*.55,e+s*.48-c*.28],2,2,{tint:on,both:!0}))}else{B("timber",[i,t,e-s/2-.04],[o+.08,n+.18,.09],{tint:ot}),B("timber",[i,t,e+s/2+.04],[o+.08,n+.18,.09],{tint:ot}),B("timber",[i,t-n/2-.04,e],[o+.06,.09,s],{tint:ot}),B("timber",[i,t+n/2+.04,e],[o+.06,.09,s],{tint:ot});for(let l of[-n*.25,0,n*.25])nt("timber",[i,t+l,e-s/2],[i,t+l,e+s/2],.022,{sides:6,tint:qt})}}function vo(i,t,e,n,s,r,o,a,l,c,{tint:h=ze,mat:f="rammed"}={}){let u=Math.min(i,t),p=Math.max(i,t),g=Math.max(u,o-a/2),_=Math.min(p,o+a/2);g>u+.04&&B(f,[(u+g)/2,e,n+s/2],[g-u,r,s],{tint:h}),p>_+.04&&B(f,[(_+p)/2,e,n+s/2],[p-_,r,s],{tint:h}),l>n+.04&&B(f,[(g+_)/2,e,n+(l-n)/2],[_-g+.02,r,l-n],{tint:h});let d=n+s-(l+c);d>.04&&B(f,[(g+_)/2,e,l+c+d/2],[_-g+.02,r,d],{tint:h})}function Mh(i,t,e,n,s,r,o=1.45,a=10,{rails:l=!0}={}){let c=n-i,h=s-t,f=Math.hypot(c,h)||1,u=Math.atan2(h,c),p=-h/f,g=c/f;for(let d of[-o/2,o/2])if(ge([i+p*d,t+g*d,e-.05],[n+p*d,s+g*d,r-.05],.11,.14,{mat:"timber",tint:ot}),l){ge([i+p*d,t+g*d,e+.88],[n+p*d,s+g*d,r+.88],.06,.06,{mat:"timber",tint:qt});for(let m of[0,.35,.7,1]){let M=st(i,n,m)+p*d,b=st(t,s,m)+g*d,v=st(e,r,m);nt("timber",[M,b,v-.08],[M,b,v+.92],.045,{sides:6,tint:ot})}}let _=f/a;for(let d=0;d<a;d++){let m=(d+.5)/a,M=st(i,n,m),b=st(t,s,m),v=st(e,r,(d+1)/a);Nt([M,b,v-.04],{angle:u-Math.PI/2},()=>{B("board",[0,0,0],[o+.06,_+.08,.08],{tint:qt})})}}function Ln(i,t,e,n=1.65,s=1.05,r=0,{tint:o=on,border:a=Kt}={}){Nt([i,t,e],{angle:r},()=>{De(0,0,.005,n*.55,s*.55,.22),B("lacquer",[0,0,.018],[n+.08,s+.08,.032],{tint:a}),B("thatch",[0,0,.032],[n,s,.024],{tint:o})})}function ti(i,t,e,n=1.15,s=.62,r=0,{topTint:o=oe,legTint:a=Kt,height:l=.34}={}){Nt([i,t,e],{angle:r},()=>{De(0,0,.005,n*.55,s*.55,.34),B("lacquer",[0,0,l],[n,s,.055],{tint:o,r:.01}),B("lacquer",[0,-s/2+.02,l+.03],[n,.035,.03],{tint:a}),B("lacquer",[0,s/2-.02,l+.03],[n,.035,.03],{tint:a});for(let c of[-n*.38,n*.38])B("lacquer",[c,0,l/2],[.06,s*.84,l],{tint:a})})}function _e(i,t,e,n="guan",s=1,{tint:r=xo}={}){let o=s;Nt([i,t,e],{},()=>{if(n==="li"){for(let a=0;a<3;a++){let l=a*Math.PI*2/3;nt("pottery",[Math.cos(l)*.14*o,Math.sin(l)*.14*o,0],[Math.cos(l)*.09*o,Math.sin(l)*.09*o,.22*o],.065*o,{r1:.09*o,sides:8,tint:r})}nt("pottery",[0,0,.18*o],[0,0,.36*o],.18*o,{r1:.15*o,sides:10,tint:r}),nt("pottery",[0,0,.35*o],[0,0,.4*o],.15*o,{r1:.19*o,sides:10,tint:r})}else n==="weng"?(De(0,0,.01,.34*o,.34*o,.32),nt("pottery",[0,0,0],[0,0,.42*o],.16*o,{r1:.29*o,sides:12,tint:r}),nt("pottery",[0,0,.42*o],[0,0,.72*o],.29*o,{r1:.14*o,sides:12,tint:r}),nt("pottery",[0,0,.72*o],[0,0,.8*o],.14*o,{r1:.18*o,sides:12,tint:r})):n==="dou"?(nt("pottery",[0,0,0],[0,0,.14*o],.08*o,{r1:.04*o,sides:8,tint:r}),nt("pottery",[0,0,.14*o],[0,0,.24*o],.04*o,{r1:.14*o,sides:10,tint:r})):(nt("pottery",[0,0,0],[0,0,.22*o],.11*o,{r1:.18*o,sides:10,tint:r}),nt("pottery",[0,0,.22*o],[0,0,.36*o],.18*o,{r1:.11*o,sides:10,tint:r}),nt("pottery",[0,0,.36*o],[0,0,.41*o],.11*o,{r1:.13*o,sides:10,tint:r}))})}function Sn(i,t,e,n="zun",s=1){let r=s;Nt([i,t,e],{},()=>{if(n==="gui"){nt("bronze",[0,0,0],[0,0,.09*r],.15*r,{r1:.12*r,sides:10,tint:Xe}),nt("bronze",[0,0,.09*r],[0,0,.28*r],.18*r,{r1:.2*r,sides:10,tint:Ze});for(let o of[-.22*r,.22*r])B("bronze",[o,0,.19*r],[.05*r,.04*r,.14*r],{tint:Xe})}else n==="pan"?(nt("bronze",[0,0,0],[0,0,.08*r],.22*r,{r1:.2*r,sides:12,tint:Xe}),nt("bronze",[0,0,.08*r],[0,0,.2*r],.24*r,{r1:.34*r,sides:12,tint:Ze})):n==="cup"?(B("lacquer",[0,0,.04*r],[.16*r,.1*r,.06*r],{tint:oe,r:.015}),B("lacquer",[0,-.06*r,.06*r],[.1*r,.03*r,.02*r],{tint:Kt}),B("lacquer",[0,.06*r,.06*r],[.1*r,.03*r,.02*r],{tint:Kt})):(nt("bronze",[0,0,0],[0,0,.16*r],.11*r,{r1:.15*r,sides:10,tint:Xe}),nt("bronze",[0,0,.16*r],[0,0,.44*r],.12*r,{r1:.21*r,sides:10,tint:Ze}))})}function ds(i,t,e,{lit:n=!0,pot:s=!0}={}){Nt([i,t,e],{},()=>{De(0,0,.005,.68,.68,.36),B("rammed",[0,0,.08],[1.12,1.12,.16],{tint:$e,r:.03});for(let r=0;r<8;r++){let o=r/8*Math.PI*2;B("stone",[Math.cos(o)*.42,Math.sin(o)*.42,.19],[.22,.18,.14],{tint:Dn,r:.02})}ge([-.26,-.1,.17],[.24,.12,.21],.06,.06,{mat:"timber",tint:ot}),ge([-.14,.22,.17],[.2,-.18,.22],.055,.055,{mat:"timber",tint:ot}),n&&(nt("ember",[0,0,.14],[0,0,.24],.28,{r1:.18,sides:8,tint:[1,.5,.14]}),nt("flame",[0,0,.22],[0,0,.5],.12,{r1:.02,sides:7,tint:[1,.72,.24]})),s&&_e(0,0,.16,"li",1.05,{tint:[.42,.28,.2]})})}function Kf(i,t,e,n=0){Nt([i,t,e],{angle:n},()=>{De(0,0,.01,.85,.95,.32);for(let s of[-.62,.62])B("timber",[s,0,.07],[.09,1.55,.12],{tint:ot}),nt("timber",[s,.58,.08],[s,.58,1.28],.05,{sides:7,tint:ot}),ge([s,-.62,.12],[s,.58,1.12],.055,.055,{mat:"timber",tint:qt});nt("timber",[-.7,.58,1.12],[.7,.58,1.12],.045,{sides:7,tint:qt}),nt("timber",[-.7,-.58,.28],[.7,-.58,.28],.045,{sides:7,tint:qt}),Pe("cloth",(s,r)=>[st(-.52,.52,s),st(-.56,.54,r),st(.3,1.08,r)],3,4,{tint:Gs,both:!0}),Ln(0,-.98,0,.95,.65,0)})}function yh(i,t,e,n=0){Nt([i,t,e],{angle:n},()=>{nt("thatch",[0,0,.22],[0,.95,.22],.22,{r1:.08,sides:9,tint:on}),nt("timber",[0,.04,.22],[0,.08,.22],.23,{sides:9,tint:ot}),nt("timber",[0,.48,.22],[0,.52,.22],.16,{sides:9,tint:ot})})}function Hs(i,t,e,n=1){let s=n;Nt([i,t,e],{},()=>{De(0,0,.01,.55*s,.55*s,.34),nt("thatch",[0,0,0],[0,0,.92*s],.48*s,{r1:.44*s,sides:12,tint:on}),nt("timber",[0,0,.25*s],[0,0,.3*s],.49*s,{sides:12,tint:ot}),nt("timber",[0,0,.65*s],[0,0,.7*s],.47*s,{sides:12,tint:ot}),nt("thatch",[0,0,.9*s],[0,0,1.15*s],.5*s,{r1:.06*s,sides:10,tint:ci})})}function Ui(i,t,e,n="herbs",s=3){for(let r=0;r<s;r++){let o=(r-(s-1)/2)*.28;nt("timber",[i+o,t,e],[i+o,t,e-.35],.012,{sides:5,tint:ot}),n==="fish"?nt("pottery",[i+o,t,e-.34],[i+o,t,e-.78],.03,{r1:.08,sides:6,tint:[.58,.48,.36]}):n==="gourd"?nt("thatch",[i+o,t,e-.34],[i+o,t,e-.56],.05,{r1:.11,sides:8,tint:[.82,.68,.34]}):nt("grass",[i+o,t,e-.32],[i+o,t,e-.78],.04,{r1:.11,sides:7,tint:[.34,.48,.24]})}}function jf(i,t,e){Nt([i,t,e],{},()=>{De(0,0,.01,.55,.55,.3),nt("timber",[0,0,0],[0,0,.26],.14,{r1:.1,sides:8,tint:ot}),nt("board",[0,0,.26],[0,0,.34],.44,{r1:.44,sides:14,tint:qt}),_e(0,0,.34,"guan",.85,{tint:[.52,.42,.34]}),Ln(0,-.78,0,.9,.6,0)})}function Qf(i,t,e,n=0){Nt([i,t,e],{angle:n},()=>{Ln(0,0,0,1.55,1.15,0,{tint:on,border:oe}),ti(0,.2,.02,.92,.52,0,{topTint:Kt,legTint:oe,height:.28}),B("thatch",[0,.2,.33],[.3,.22,.04],{tint:[.76,.64,.4],r:.02}),nt("bronze",[-.28,.16,.32],[.24,.26,.32],.015,{sides:6,tint:Ze}),nt("thatch",[.32,.08,.33],[.32,.34,.33],.04,{sides:6,tint:on})})}function Fi(i,t,e,n=1.85,s=0,{stock:r="pottery"}={}){Nt([i,t,e],{angle:s},()=>{De(0,0,.01,n*.52,.32,.3);for(let o of[-n/2+.08,n/2-.08])B("timber",[o,0,.78],[.09,.42,1.56],{tint:ot});for(let o of[.42,.94,1.44])B("board",[0,0,o],[n,.42,.06],{tint:qt});if(r==="pottery")_e(-n*.3,0,.45,"guan",.85),_e(.05,0,.45,"li",.8),_e(n*.32,0,.45,"dou",.95),_e(-n*.22,0,.97,"guan",.75,{tint:[.58,.48,.38]}),_e(n*.2,0,.97,"dou",.9);else if(r==="bronze")Sn(-n*.28,0,.45,"zun",.9),Sn(.05,0,.45,"gui",.9),Sn(n*.32,0,.45,"pan",.8),Sn(-n*.2,0,.97,"cup",1.1),Sn(n*.12,0,.97,"cup",1.1);else if(r==="cloth"){let o=[Gs,gh,go,on];for(let a=0;a<4;a++)nt("cloth",[-n*.32+a*(n*.21),-.15,.54],[-n*.32+a*(n*.21),.15,.54],.09,{sides:8,tint:o[a]});for(let a=0;a<3;a++)nt("cloth",[-n*.24+a*(n*.24),-.15,1.06],[-n*.24+a*(n*.24),.15,1.06],.085,{sides:8,tint:o[(a+1)%4]})}})}function _r(i,t,e,n=0,{kind:s="swords"}={}){Nt([i,t,e],{angle:n},()=>{if(De(0,0,.01,.95,.36,.3),B("lacquer",[-.82,0,.68],[.09,.34,1.36],{tint:Kt}),B("lacquer",[.82,0,.68],[.09,.34,1.36],{tint:Kt}),B("lacquer",[0,0,.44],[1.78,.08,.08],{tint:oe}),B("lacquer",[0,0,1.04],[1.78,.08,.08],{tint:oe}),s==="halberds")for(let r=0;r<5;r++){let o=st(-.62,.62,r/4);nt("timber",[o,0,.04],[o,0,2.25],.024,{sides:6,tint:ot}),B("bronze",[o+.12,0,2.15],[.24,.025,.06],{tint:Ze})}else for(let r of[.56,.78,1,1.2])B("bronze",[0,-.04,r],[1.15,.025,.065],{tint:Ze}),B("lacquer",[-.6,-.04,r],[.2,.045,.045],{tint:Kt}),B("bronze",[-.48,-.04,r],[.05,.055,.14],{tint:Xe})})}function td(i,t,e,n=0){Nt([i,t,e],{angle:n},()=>{De(0,0,.01,1.1,.55,.34),B("board",[0,0,.66],[2.1,.85,.1],{tint:qt});for(let s of[-.88,.88])B("timber",[s,0,.32],[.14,.72,.64],{tint:ot});B("rammed",[-.52,.04,.76],[.82,.24,.1],{tint:$e}),B("rammed",[-.52,-.22,.76],[.82,.24,.1],{tint:ze});for(let s=0;s<3;s++)B("bronze",[.42+s*.18,.1,.76],[.14,.28,.09],{tint:s%2?Ze:Xe});B("bronze",[.35,-.22,.74],[.95,.06,.02],{tint:Ze})})}function ed(i,t,e){Nt([i,t,e],{},()=>{De(0,0,.01,1.4,.65,.36);for(let n of[-1.25,1.25])B("timber",[n,0,.56],[.18,.55,1.12],{tint:ot});nt("timber",[-1.35,0,.88],[1.35,0,.88],.22,{sides:10,tint:qt});for(let n of[-.75,-.6,.6,.75])nt("thatch",[n-.06,0,.88],[n+.06,0,.88],.26,{sides:10,tint:on});for(let n of[-1.42,1.42])ge([n,-.58,.88],[n,.58,.88],.06,.06,{mat:"timber",tint:ot}),ge([n,0,.3],[n,0,1.46],.06,.06,{mat:"timber",tint:ot})})}function Sh(i,t,e,n,s=2.45){ge([i,t,s],[e,n,s],.018,.018,{mat:"timber",tint:ot});let r=[go,Gs,[.46,.52,.44]];for(let o=0;o<3;o++){let a=(o+.8)/3.6,l=st(i,e,a),c=st(t,n,a);hs(l,c,s-.04,.72,.86,r[o%r.length],{dir:0,folds:3})}}function nd(i=4.6,t=3.6,e=2.45){let n=i/2,s=t/2,r=.24;De(0,0,.01,i*.62,t*.62,.36),B("board",[0,0,.08],[i+.3,t+.3,.16],{tint:qt}),vo(-n,n,s-r/2,.16,e,r,0,.92,1.15,.78,{tint:$e}),vh(0,s-r/2,1.54,.92,.78,{axis:"x",thick:r,propOpen:!1}),B("rammed",[-n+r/2,0,.16+e/2],[r,t-r,e],{tint:ze}),B("rammed",[n-r/2,0,.16+e/2],[r,t-r,e],{tint:ze}),vo(-n,n,-s+r/2,.16,e,r,0,1.15,.16,1.88,{tint:ze}),Mo(0,-s+r/2,.16,1.15,1.88,{axis:"x",thick:r});for(let o of[-n+.14,n-.14])for(let a of[-s+.14,s-.14])nt("timber",[o,a,.16],[o,a,.16+e],.11,{sides:7,tint:ot});Ni(i,t,.16+e,1.85,{overX:.65,overY:.68,tint:ci})}var bh=[{id:"gate_watch",name:"Land-Gate Watch-Scaffold (\u9646\u95E8\u671B\u697C)",box:[-5.5,-18.3,1.5,-14.1],z:4.58,lamp:[-2,-16.2,6.2,16749112,12]},{id:"water_sluice",name:"East Water-Gate Sluice House (\u6C34\u95E8\u6728\u95F8\u697C)",box:[8.2,-17.8,15.8,-14.6],z:4.76,lamp:[12,-16.2,6.4,16750656,10]},{id:"ritual_hall",name:"Gusu Terrace Ritual Hall (\u59D1\u82CF\u53F0\u69AD\u5927\u6BBF)",box:[-7.4,16.9,3.4,22.6],z:5.88,lamp:[-2,21.5,7.6,16754252,14]},{id:"stilt_1",name:"Fisherman\u2019s Stilt Home (\u5E72\u680F\u6E14\u820D)",box:[-23.8,7.3,-18.6,11.1],z:1.45,lamp:[-21.2,9.4,2.5,16746544,11]},{id:"stilt_2",name:"Hemp Weaver\u2019s Workshop (\u5E72\u680F\u7EC7\u5E03\u5C4B)",box:[-34.6,7.5,-29,11.5],z:1.45,lamp:[-31.8,9.6,2.5,16749628,11]},{id:"stilt_3",name:"Stamped-Pottery Workshop (\u5E72\u680F\u9676\u574A)",box:[-42.3,4.7,-38.7,9.7],z:1.45,lamp:[-40.5,7.2,2.5,16747572,11]},{id:"stilt_4",name:"Millet-Wine Tavern (\u5E72\u680F\u9152\u8086)",box:[-23.6,-5.4,-18.4,-1.6],z:1.45,lamp:[-21,-3.5,2.5,16750138,12]},{id:"stilt_5",name:"Herbalist & Diviner\u2019s Hut (\u5E72\u680F\u5DEB\u533B\u820D)",box:[-34.3,-5.7,-28.9,-1.9],z:1.45,lamp:[-31.6,-3.8,2.5,16747062,11]},{id:"stilt_6",name:"Communal Stilt Granary (\u5E72\u680F\u7CAE\u4ED3)",box:[-42.3,-3.9,-38.7,.9],z:1.45,lamp:[-40.5,-1.5,2.5,16751172,10]},{id:"foundry_room",name:"Master Smith\u2019s Casting Room (\u94F8\u5251\u79D8\u5BA4)",box:[26,8.2,34,12.1],z:.18,lamp:[30,10.2,1.8,16740898,14]},{id:"boat_shed",name:"Boatyard Oar & Pitch Shed (\u9020\u8239\u5DE5\u68DA)",box:[25.1,-10.4,29.3,-7.2],z:.16,lamp:[27.2,-8.8,1.5,16747572,10]}];function Ha(i,t,e){for(let n of bh){let[s,r,o,a]=n.box;if(i>=s&&i<=o&&t>=r&&t<=a&&Math.abs(e-(n.z+1.72))<2.2)return n}return null}var id=[{id:"d_gate_watch",label:"Watch-Scaffold Gate (\u671B\u697C\u95E8)",hinge:[-5.65,-15.65,4.58],w:1.05,h:1.72,closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.65,style:"timber"},{id:"d_water_sluice",label:"Sluice Winch Hatch (\u6C34\u95F8\u95E8)",hinge:[15.95,-16.75,4.76],w:1.05,h:1.72,closedYaw:Math.PI/2,openYaw:Math.PI/2-1.65,style:"timber"},{id:"d_treasury",label:"Royal Treasury Screen (\u5BC6\u5BA4\u6F06\u95E8)",hinge:[-2.62,20.65,5.88],w:1.24,h:2.05,closedYaw:0,openYaw:1.55,style:"lacquer"},{id:"d_stilt_1",label:"Fisherman\u2019s Home Door (\u5E72\u680F\u6E14\u820D)",hinge:[-21.78,7.14,1.45],w:1.15,h:1.86,closedYaw:0,openYaw:1.62,style:"bamboo"},{id:"d_stilt_2",label:"Weaver\u2019s Workshop Door (\u5E72\u680F\u7EC7\u5E03\u5C4B)",hinge:[-32.38,7.39,1.45],w:1.15,h:1.86,closedYaw:0,openYaw:1.62,style:"bamboo"},{id:"d_stilt_3",label:"Pottery Workshop Door (\u5E72\u680F\u9676\u574A)",hinge:[-38.54,6.62,1.45],w:1.15,h:1.86,closedYaw:Math.PI/2,openYaw:Math.PI/2+1.62,style:"bamboo"},{id:"d_stilt_4",label:"Wine Tavern Door (\u5E72\u680F\u9152\u8086)",hinge:[-20.42,-1.44,1.45],w:1.15,h:1.86,closedYaw:Math.PI,openYaw:Math.PI+1.62,style:"lacquer"},{id:"d_stilt_5",label:"Herbalist\u2019s Hut Door (\u5E72\u680F\u5DEB\u533B\u820D)",hinge:[-31.02,-1.74,1.45],w:1.15,h:1.86,closedYaw:Math.PI,openYaw:Math.PI+1.62,style:"bamboo"},{id:"d_stilt_6",label:"Stilt Granary Door (\u5E72\u680F\u7CAE\u4ED3)",hinge:[-38.54,-2.08,1.45],w:1.15,h:1.86,closedYaw:Math.PI/2,openYaw:Math.PI/2+1.62,style:"timber"},{id:"d_foundry",label:"Casting Room Door (\u94F8\u5251\u79D8\u5BA4\u95E8)",hinge:[29.38,8.05,.18],w:1.24,h:1.98,closedYaw:0,openYaw:1.65,style:"lacquer"},{id:"d_boat_shed",label:"Boatyard Shed Door (\u9020\u8239\u5DE5\u68DA\u95E8)",hinge:[26.62,-10.48,.16],w:1.15,h:1.86,closedYaw:0,openYaw:1.62,style:"timber"}],sd=[{id:"c_tally",label:"Bronze War-Tally Chest (\u7B26\u8282\u7BB1)",pos:[.65,-15.35,4.58],yaw:-Math.PI/2,w:.78,d:.46,h:.44,loot:"tally",discovery:"Found a bronze Wu-Yue Tiger Tally (\u9752\u94DC\u864E\u7B26) & bamboo signal orders!"},{id:"c_royal",label:"Royal Jade & Bronze Chest (\u9752\u94DC\u6F06\u5941)",pos:[-2,22.05,5.88],yaw:0,w:.96,d:.56,h:.52,loot:"jade",discovery:"Opened the Royal Treasury Chest: glowing Yue Jade Bi Disc (\u7389\u74A7) & ritual bronze dagger!"},{id:"c_hamper",label:"Weaver\u2019s Bamboo Hamper (\u7AF9\u7F16\u8863\u7BB1)",pos:[-33.8,10.6,1.45],yaw:.35,w:.8,d:.48,h:.44,loot:"silk",discovery:"Inside the hamper: dyed Wu-Yue crimson & ochre ceremonial hemp-silk bolts!"},{id:"c_oracle",label:"Diviner\u2019s Oracle Box (\u5360\u535C\u6F06\u5323)",pos:[-33.4,-4.9,1.45],yaw:Math.PI-.3,w:.74,d:.44,h:.42,loot:"oracle",discovery:"Inside the lacquer box: scorched oracle tortoise plastron (\u5360\u535C\u9F9F\u7532) & cinnabar!"},{id:"c_sword",label:"Master Smith\u2019s Sword Chest (\u5434\u8D8A\u5251\u5323)",pos:[32.7,11.1,.18],yaw:-.4,w:1.28,d:.44,h:.4,loot:"sword",discovery:"Discovered a master-forged inlaid Wu-Yue King\u2019s Bronze Jian Sword (\u5434\u8D8A\u738B\u9752\u94DC\u5251)!"}],rd=[[-7.8,-17,-5,-10.8],[-5.8,-18.3,1.5,-14.1],[15.6,-17,18.6,-10.8],[8.2,-17.8,16.2,-14.6],[-7.4,16.5,3.4,22.7],[-22.4,4.2,-20,7.6],[-23.8,7,-18.6,11.1],[-33,4.2,-30.6,7.8],[-34.6,7.2,-29,11.5],[-39.2,2.2,-36.4,8.6],[-42.3,4.7,-38.3,9.7],[-22.2,-1.8,-19.8,1.8],[-23.6,-5.4,-18.4,-1.2],[-32.8,-2.1,-30.4,1.8],[-34.3,-5.7,-28.9,-1.5],[-39.2,-2.8,-36.4,3.2],[-42.3,-3.9,-38.3,.9],[25.8,7.2,34,12.1],[25,-11.4,29.3,-7.2]],od=[[-7.6,20.45,-2.68,20.85],[-1.32,20.45,3.6,20.85],[-4.6,19.6,.6,20.5],[-24.1,7,-21.85,7.3],[-20.55,7,-18.3,7.3],[-24.1,7,-23.85,11.4],[-18.55,7,-18.3,11.4],[-24.1,11.15,-18.3,11.4],[-21.8,9,-20.6,10.1],[-34.9,7.25,-32.45,7.55],[-31.15,7.25,-28.7,7.55],[-34.9,7.25,-34.65,11.75],[-28.95,7.25,-28.7,11.75],[-34.9,11.5,-28.7,11.75],[-31.2,9.6,-29.6,11.1],[-38.65,4.4,-38.35,6.55],[-38.65,7.85,-38.35,10],[-42.6,4.4,-42.35,10],[-42.6,4.4,-38.35,4.65],[-42.6,9.75,-38.35,10],[-23.9,-1.6,-21.65,-1.3],[-20.35,-1.6,-18.1,-1.3],[-23.9,-5.7,-23.65,-1.3],[-18.35,-5.7,-18.1,-1.3],[-23.9,-5.7,-18.1,-5.45],[-34.6,-1.9,-32.25,-1.6],[-30.95,-1.9,-28.6,-1.6],[-34.6,-6,-34.35,-1.6],[-28.85,-6,-28.6,-1.6],[-34.6,-6,-28.6,-5.75],[-38.65,-4.2,-38.35,-2.15],[-38.65,-.85,-38.35,1.2],[-42.6,-4.2,-42.35,1.2],[-42.6,-4.2,-38.35,-3.95],[-42.6,.95,-38.35,1.2],[25.8,7.9,29.32,8.22],[30.68,7.9,34.2,8.22],[25.8,7.9,26.08,12.3],[33.92,7.9,34.2,12.3],[25.8,12.02,34.2,12.3],[26.5,10.6,28.9,11.7],[24.9,-10.65,26.55,-10.35],[27.85,-10.65,29.5,-10.35],[24.9,-10.65,25.15,-7],[29.25,-10.65,29.5,-7],[24.9,-7.25,29.5,-7]],ad=[{id:"gate_watch",center:[-2,-16.2,4.58],seed:1101,make(){Nt([-2,-16.2,4.58],{},()=>{_r(-2.5,1.35,0,.12,{kind:"halberds"}),Ln(-2.3,-.85,0,1.55,.95,.08,{tint:ci}),_e(-3.1,-1.55,0,"weng",.9);for(let i=0;i<4;i++)nt("timber",[1.4,-1.5+i*.2,.1],[2.8,-1.5+i*.2,.1],.09,{sides:7,tint:ot});ti(1.8,-.2,0,1.1,.56,-.15,{topTint:Kt,legTint:oe}),Sn(1.6,-.2,.36,"cup",1.2),_e(2.05,-.2,.36,"guan",.72)})}},{id:"water_sluice",center:[12,-16.2,4.76],seed:1102,make(){Nt([12,-16.2,4.76],{},()=>{ed(0,-.2,0),_r(-2.7,1.05,0,.2,{kind:"halberds"}),Ln(2.5,.75,0,1.55,.92,-.12),ti(2.4,-.55,0,.95,.52,.1),_e(2.3,-.55,.36,"guan",.8),_e(-3.1,-.95,0,"weng",.95)})}},{id:"ritual_hall",center:[-2,19.8,5.88],seed:1103,make(){Nt([-2,19.8,5.88],{},()=>{Ln(-3.5,-1.2,0,1.85,1.15,0,{tint:on,border:oe}),Ln(3.5,-1.2,0,1.85,1.15,0,{tint:on,border:oe}),ti(-3.5,-.25,0,1.25,.62,0,{topTint:oe,legTint:Kt}),ti(3.5,-.25,0,1.25,.62,0,{topTint:oe,legTint:Kt}),Sn(-3.75,-.25,.36,"gui",1),Sn(-3.2,-.25,.36,"cup",1.1),Sn(3.25,-.25,.36,"zun",1),Sn(3.75,-.25,.36,"pan",.9),B("lacquer",[-3.1,.85,1.65],[4.95,.22,3.3],{tint:Kt}),B("lacquer",[3.1,.85,1.65],[4.95,.22,3.3],{tint:Kt}),B("lacquer",[0,.85,2.68],[1.35,.22,1.25],{tint:oe}),Ln(0,1.85,0,2.2,1.2,0,{tint:Gs,border:oe}),Fi(-3.2,2.45,0,2.2,0,{stock:"bronze"}),Fi(3.2,2.45,0,2.2,0,{stock:"bronze"}),_r(-4.5,1.8,0,Math.PI/2,{kind:"swords"}),nt("bronze",[1.65,2.15,0],[1.65,2.15,1.18],.04,{r1:.03,sides:8,tint:Xe}),nt("bronze",[1.65,2.15,1.14],[1.65,2.15,1.24],.14,{r1:.18,sides:10,tint:Ze}),nt("flame",[1.65,2.15,1.24],[1.65,2.15,1.44],.05,{r1:.015,sides:7,tint:[1,.76,.28]})})}},{id:"stilt_1",center:[-21.2,9.2,1.45],seed:1104,make(){Nt([-21.2,9.2,1.45],{},()=>{ds(0,.25,0,{lit:!0,pot:!0}),Ln(-1.75,.85,0,1.65,1.05,.05),ti(-1.65,-.45,0,.95,.54,.15),_e(-1.85,-.45,.36,"dou",.95),_e(-1.45,-.45,.36,"guan",.72),yh(1.75,.95,0,2.6),yh(1.95,.25,0,2.1),Fi(1.55,1.72,0,1.85,0,{stock:"pottery"}),_e(1.95,-1.25,0,"weng",.88),B("timber",[0,.8,2.15],[5.2,.14,.14],{tint:ot}),Ui(-1.2,.8,2.1,"gourd",3),Ui(1.1,.8,2.1,"fish",4)})}},{id:"stilt_2",center:[-31.8,9.5,1.45],seed:1105,make(){Nt([-31.8,9.5,1.45],{},()=>{Kf(1.35,.65,0,-.18),Fi(-1.55,1.78,0,2.1,0,{stock:"cloth"}),ds(-.4,-.45,0,{lit:!0,pot:!1}),_e(2.25,-1.15,0,"weng",.92,{tint:[.36,.3,.26]}),_e(1.55,-1.35,0,"weng",.82,{tint:xo}),Ln(-2.05,-.2,0,1.5,.98,Math.PI/2),Ui(.6,1,2.18,"herbs",3)})}},{id:"stilt_3",center:[-40.5,7.2,1.45],seed:1106,make(){Nt([-40.5,7.2,1.45],{angle:Math.PI/2},()=>{jf(.85,.45,0),Fi(-1.35,1.62,0,2.15,0,{stock:"pottery"}),Fi(1.35,1.62,0,1.9,0,{stock:"pottery"}),ds(-1.25,-.35,0,{lit:!0,pot:!0}),_e(1.95,-.95,0,"weng",.96),_e(1.25,-1.25,0,"guan",.9,{tint:[.46,.38,.32]}),_e(-2.05,.85,0,"weng",.88),Ln(-1.55,.72,0,1.35,.9,.1)})}},{id:"stilt_4",center:[-21,-3.5,1.45],seed:1107,make(){Nt([-21,-3.5,1.45],{angle:Math.PI},()=>{Ln(-1.55,-.15,0,1.5,.98,0,{border:oe}),ti(-1.55,.35,0,1.05,.56,0,{topTint:oe,legTint:Kt}),Sn(-1.75,.35,.36,"cup",1.1),Sn(-1.35,.35,.36,"cup",1.1),_e(-1.55,.35,.36,"guan",.74),Ln(1.55,-.15,0,1.5,.98,0,{border:oe}),ti(1.55,.35,0,1.05,.56,0,{topTint:oe,legTint:Kt}),Sn(1.35,.35,.36,"zun",.85),Sn(1.75,.35,.36,"cup",1.1),ds(0,1.15,0,{lit:!0,pot:!0}),_e(-2.15,1.55,0,"weng",.98),_e(-1.35,1.62,0,"weng",.92),_e(1.45,1.62,0,"weng",.96),_e(2.2,1.55,0,"weng",.88),Ui(0,1.3,2.15,"gourd",4)})}},{id:"stilt_5",center:[-31.6,-3.8,1.45],seed:1108,make(){Nt([-31.6,-3.8,1.45],{angle:Math.PI},()=>{Qf(-.95,.45,0,.14),ds(1.25,-.15,0,{lit:!0,pot:!0}),Fi(-1.55,1.72,0,1.95,0,{stock:"pottery"}),Fi(1.55,1.72,0,1.8,0,{stock:"bronze"}),B("timber",[0,.5,2.15],[5.4,.14,.14],{tint:ot}),Ui(-1.4,.5,2.1,"herbs",4),Ui(1.2,.5,2.1,"herbs",4),_e(2.25,.95,0,"weng",.85)})}},{id:"stilt_6",center:[-40.5,-1.5,1.45],seed:1109,make(){Nt([-40.5,-1.5,1.45],{angle:Math.PI/2},()=>{Hs(-1.65,1.15,0,1.05),Hs(-.55,1.2,0,.96),Hs(.65,1.2,0,1.02),Hs(1.75,1.1,0,.92),_e(-1.85,-.85,0,"weng",.95),_e(-1.05,-1.05,0,"guan",.88),ti(1.25,-.75,0,1.05,.55,-.18),_e(1.25,-.75,.36,"dou",1),B("board",[0,1.15,1.88],[4.8,1.1,.1],{tint:qt}),Ui(-.8,0,2.15,"fish",4),Ui(.9,0,2.15,"fish",4)})}},{id:"foundry_room",center:[30,10.1,.18],seed:1110,make(){Nt([30,10.1,.18],{},()=>{td(-2.1,1.05,0,.05),_r(.55,1.72,0,0,{kind:"swords"}),_r(-3.45,-.35,0,Math.PI/2,{kind:"halberds"}),ds(2.15,-.45,0,{lit:!0,pot:!1}),B("lacquer",[1.15,-.45,.24],[.68,.44,.32],{tint:[.36,.22,.14],r:.06}),Hs(3.25,-1.05,0,.82),Ln(-1.3,-.85,0,1.45,.9,0),ti(-1.3,-.15,0,.95,.5,0,{topTint:Kt,legTint:oe}),Sn(-1.3,-.15,.36,"pan",.85)})}},{id:"boat_shed",center:[27.2,-8.8,.16],seed:1111,make(){Nt([27.2,-8.8,.16],{},()=>{for(let i=0;i<4;i++)ge([-1.65+i*.26,1.15,.02],[-1.65+i*.26,1.48,2.05],.045,.045,{mat:"timber",tint:qt}),B("board",[-1.65+i*.26,1.25,.32],[.16,.03,.56],{tint:ot});ti(.85,.85,0,1.65,.72,-.1,{topTint:qt,legTint:ot,height:.52}),nt("lacquer",[.35,.85,.62],[1.35,.85,.78],.11,{r1:.05,sides:8,tint:oe}),ds(-1.25,-.45,0,{lit:!0,pot:!0}),Hs(1.55,-.65,0,.72),_e(1.75,.15,0,"weng",.85)})}}];function ps(i,t,e=0){if(i>=-5.5&&i<=1.5&&t>=-42.2&&t<=-23.2){let n=we((t- -42)/18.5,0,1);return Math.sin(n*Math.PI)*.82}return i>=-7.8&&i<=-5&&t>=-17&&t<=-11?we((-11.2-t)/4.4,0,1)*4.58:e>2.6&&i>=-5.8&&i<=1.7&&t>=-18.5&&t<=-13.9?4.58:i>=15.8&&i<=18.6&&t>=-17&&t<=-11?we((-11.2-t)/4.4,0,1)*4.76:i>=8&&i<=16.2&&t>=-18&&t<=-14.4?4.76:i>=-5.5&&i<=1.5&&t>=2.2&&t<=13?we((t-2.5)/10,0,1)*5.6:i>=-10.5&&i<=6.5&&t>=12.5&&t<=24.5?t>=16.6?5.88:5.6:i<=-14.5&&i>=-43&&t>=-6.5&&t<=12.5?t>=4.4&&t<=12&&(i>=-24.1&&i<=-18.3||i>=-34.9&&i<=-28.7)?st(.92,1.45,we((t-4.4)/1.8,0,1)):t<=1.6&&t>=-6.2&&(i>=-23.9&&i<=-18.1||i>=-34.6&&i<=-28.6)?st(.92,1.45,we((1.6-t)/1.9,0,1)):i<=-36.6&&i>=-42.8&&(t>=4.4&&t<=10||t>=-4.2&&t<=1.2)?st(.92,1.45,we((-36.6-i)/1.8,0,1)):we((-14.5-i)/3,0,1)*.92:i>=25.4&&i<=34.6&&t>=1.6&&t<=12.4?.18:i>=24.9&&i<=29.5&&t>=-10.6&&t<=-7?.16:0}var ld=[[-22,-48,22,-41.5],[-5.2,-42.5,1.2,-23],[-36,-24.5,36,-18.5],[-4.6,-19.5,.6,-12],[-15,-13.5,38,4.5],[-5.2,2,1.2,13.2],[-9.8,12.2,5.8,23.5],[-38.5,1.2,-14,4.8],[-28,-4.5,-24,12],[17.5,-12.5,39,14],...rd],cd=[[-56,-18.2,-4.8,-14.2],[.8,-18.2,7.6,-14.2],[16.4,-18.2,56,-14.2],[-11.8,-5.5,-7.2,.8],[-4.8,14.2,.8,16],[28.6,3.8,31.4,6.4],...od],Mi=[{name:"Water & Land Gates (\u6C34\u9646\u53CC\u95E8)",at:[5.5,-36.5,2.35],yaw:-.22,pitch:.08,hint:"Palisade rampart, timber watch-scaffold, fire beacon & East Water-Gate sluice with bird-prow war canoes"},{name:"High Terrace & Bells (\u59D1\u82CF\u9AD8\u53F0)",at:[-2,-5.8,2.25],yaw:0,pitch:.24,hint:"3-tier rammed-earth High Terrace crowned with the Ritual Hall, square bronze Ding cauldrons & 12-bell chime rack"},{name:"Bronze Chime Altar (\u9752\u94DC\u7F16\u949F)",at:[-2,10.6,6.95],yaw:0,pitch:.06,hint:"Atop the High Terrace: 12 graduated bronze chime-bells (\u7F16\u949F), Ritual Hall & hidden back treasury chest"},{name:"Ganlan Stilt Village (\u5E72\u680F\u6C34\u6751)",at:[-16.2,3,2.25],yaw:-1.48,pitch:-.04,hint:"Six enterable wetland pile-dwellings (\u5E72\u680F) over marsh water \u2014 walk up any ramp & open doors to explore inside!"},{name:"Bronze Sword Foundry (\u5434\u8D8A\u94F8\u5251\u574A)",at:[20.5,-4.5,2.05],yaw:.62,pitch:.03,hint:"Glowing smelting furnace, Master Smith\u2019s Casting Back-Room with opening sword chest, and Boatyard Shed"},{name:"War Chariot Court (\u6625\u79CB\u6218\u8F66)",at:[-13.5,-7.8,1.85],yaw:.65,pitch:.06,hint:"Two-wheeled spoked Bronze-Age war chariot parked before the High Terrace ceremonial stairs"},{name:"Bird\u2019s-Eye (\u5434\u8D8A\u4FEF\u77B0)",at:[-44,-48,33],yaw:.66,pitch:-.45,hint:"Aerial overview of the ~500 BCE Spring & Autumn Wu-Yue wetland fortified river town"}],hd=[{at:[-6.4,-20.5,2.35],color:16746544,power:15,dist:15,flicker:.24},{at:[2.4,-20.5,2.35],color:16746544,power:15,dist:15,flicker:.24},{at:[-2,-16.2,10.6],color:16746028,power:18,dist:20,flicker:.28},{at:[-7.1,2.8,1.75],color:16749112,power:11,dist:13,flicker:.18},{at:[3.1,2.8,1.75],color:16749112,power:11,dist:13,flicker:.18},{at:[-2,16.5,7.6],color:16755276,power:18,dist:18,flicker:.14},{at:[30,4.8,1.85],color:16739872,power:18,dist:16,flicker:.3},{at:[-25.5,3,2.8],color:16751682,power:10,dist:13,flicker:.16}],ud=[{x:12,y:-27.5,yaw:Math.PI/2-.08,length:8.8,width:1.7,warProw:!0,phase:.4},{x:12,y:-8.5,yaw:Math.PI/2+.05,length:8.2,width:1.62,warProw:!0,phase:1.8},{x:-17.5,y:-32.2,yaw:.1,length:7.4,width:1.52,warProw:!1,phase:3.1},{x:26.5,y:-33.5,yaw:Math.PI-.08,length:8.6,width:1.68,warProw:!0,phase:4.5}],fd=[[-2,-16.2,10.6,1.35],[30,4.8,2.4,1.25],[-7.1,2.8,1.85,.72],[3.1,2.8,1.85,.72]];function dd(){B("mud",[0,-33,-2.35],[140,22,.4],{tint:[.3,.29,.22]}),B("earthRoad",[0,-47,-.18],[130,11.5,.36],{tint:fs});for(let s of[-3.15,-.85])B("mud",[s,-46.8,.008],[.42,10.2,.025],{tint:[.38,.34,.25]});Pe("mud",(s,r)=>[st(-65,65,s),st(-41.5,-39.5,r),st(0,-1.65,r)],20,3,{uv:(s,r)=>[s*24,r*2],tint:[.46,.43,.32]}),B("earthRoad",[-24,-20.5,-.18],[63.5,8.2,.36],{tint:fs}),B("earthRoad",[36,-20.5,-.18],[39.5,8.2,.36],{tint:fs});for(let[s,r]of[[-46,-5.2],[1.4,7.6],[16.4,46]])for(let o=s;o<=r;o+=.56)nt("timber",[o,-24.4,-1.8],[o,-24.4,.14+Math.sin(o*2.1)*.08],.11,{sides:7,tint:ot});let i=-2,t=5.6,e=16;for(let s=1;s<=5;s++){let r=st(-41,-24.8,s/6),o=ps(i,r)-.18;for(let a of[-2.4,-.8,.8,2.4])nt("timber",[i+a,r,-2.1],[i+a,r,o],.16,{sides:7,tint:ot});B("timber",[i,r,o-.05],[t+.3,.28,.24],{tint:ot})}Pe("board",(s,r)=>{let o=i+st(-t/2,t/2,s),a=st(-42,-23.8,r);return[o,a,ps(i,a)]},6,e,{uv:(s,r)=>[s*2.8,r*12],tint:qt,both:!0});for(let s of[-t/2+.14,t/2-.14])for(let r=0;r<8;r++){let o=st(-41.8,-24,r/8),a=st(-41.8,-24,(r+1)/8),l=ps(i,o),c=ps(i,a);nt("timber",[i+s,o,l],[i+s,o,l+1.02],.085,{sides:7,tint:ot}),r===7&&nt("timber",[i+s,a,c],[i+s,a,c+1.02],.085,{sides:7,tint:ot}),ge([i+s,o,l+.88],[i+s,a,c+.88],.09,.09,{mat:"timber",tint:qt}),ge([i+s,o,l+.44],[i+s,a,c+.44],.07,.07,{mat:"timber",tint:ot})}[[-9.5,-40.2],[-18,-39.8],[-28,-40.2],[5.5,-40],[16.5,-39.8],[26.5,-40.1],[-11,-25.2],[-22.5,-25.4],[-34,-25.2],[5.5,-25.2],[19.2,-25.4],[31.5,-25.2]].forEach(([s,r],o)=>_h(s,r,vi-.05,{count:15,height:2.05,seed:100+o*7}));for(let[s,r,o,a]of[[-15.5,-43.5,7.6,21],[14.5,-43.2,7.4,22],[28,-43.8,7.8,23],[-31,-21.2,7.2,24],[32,-21.4,7.5,25]])Nt([s,r,0],{},()=>Jf(o,a))}function pd(){Li(-56,-4.8,-16.2,0,4.4,4.2,2.5,{stakes:!0,tint:ze}),Li(.8,7.6,-16.2,0,4.4,4.2,2.5,{stakes:!0,tint:ze}),Li(16.4,56,-16.2,0,4.4,4.2,2.5,{stakes:!0,tint:ze}),Mh(-6.4,-11.2,.04,-6.4,-15.6,4.58,1.55,13,{rails:!0}),B("board",[-6.1,-16.2,4.5],[1.45,2,.14],{tint:qt}),Mh(17.2,-11.2,.04,17.2,-15.6,4.76,1.55,13,{rails:!0}),B("board",[16.7,-16.2,4.68],[1.65,2,.14],{tint:qt}),Nt([-2,-16.2,0],{},()=>{B("stone",[0,0,.02],[5.6+.8,5.4,.08],{tint:Dn});for(let c of[-2.2,-.7,.7,2.2]){for(let h of[-2.75,2.75])nt("timber",[h,c,0],[h,c,3.85+.4],.24,{sides:8,tint:ot});B("timber",[0,c,3.85+.25],[5.6+.6,.34,.38],{tint:ot})}B("rammed",[0,0,4.2],[5.6+.8,3.2,.65],{tint:ze});for(let c of[-1,1])Nt([c*2.52,-1.2,.06],{angle:c*1.18},()=>{B("lacquer",[-c*1.15,0,1.8],[2.3,.16,3.55],{tint:Kt,r:.015});for(let h of[.8,1.8,2.8])B("bronze",[-c*1.15,-.09,h],[2.1,.04,.12],{tint:Xe})});let e=7.4,n=4.6,s=4.5,r=3.4;B("board",[0,0,s],[e+.8,n+.8,.16],{tint:qt});for(let c of[-n/2-.25,n/2+.25])B("timber",[0,c,s+.58],[e+.6,.14,1.05],{tint:ot});B("timber",[e/2+.25,0,s+.58],[.14,n+.4,1.05],{tint:ot}),Mo(-e/2+.05,0,s+.08,1.05,1.72,{axis:"y",thick:.18});for(let c of[-e/2+.3,e/2-.3])for(let h of[-n/2+.3,n/2-.3])nt("lacquer",[c,h,s],[c,h,s+r],.18,{sides:8,tint:oe});B("lacquer",[0,-n/2+.3,s+r-.1],[e+.2,.22,.24],{tint:Kt}),B("lacquer",[0,n/2-.3,s+r-.1],[e+.2,.22,.24],{tint:Kt}),nt("lacquer",[0,-.52,s+1.85],[0,.52,s+1.85],.72,{sides:12,tint:oe}),nt("cloth",[0,-.54,s+1.85],[0,-.57,s+1.85],.64,{sides:12,tint:go});let o=2.6,a=.88,l=s+.58;B("lacquer",[0,-n/2-.3,l],[o+.18,.14,a+.16],{tint:Kt,r:.015}),xr("plaqueGate",[-o/2,-n/2-.39,l-a/2],[o/2,-n/2-.39,l-a/2],[o/2,-n/2-.39,l+a/2],[-o/2,-n/2-.39,l+a/2],[0,-1,0],{tint:1}),Ni(e,n,s+r+.06,2.25,{overX:.85,overY:.88,tint:on}),nt("timber",[0,0,s+r],[0,0,10.45],.14,{sides:8,tint:ot}),nt("bronze",[0,0,10.3],[0,0,10.75],.3,{r1:.56,sides:10,tint:Xe}),nt("ember",[0,0,10.6],[0,0,10.8],.42,{r1:.28,sides:10,tint:[1,.56,.16]}),nt("flame",[0,0,10.72],[0,0,11.45],.24,{r1:.03,sides:8,tint:[1,.72,.26]})}),Ga(-6.4,-20.5,0,{height:2,lit:!0}),Ga(2.4,-20.5,0,{height:2,lit:!0}),Nt([12,-16.2,0],{},()=>{for(let t of[-4.2,4.2])for(let e of[-2,0,2])nt("timber",[t,e,-2],[t,e,4.65],.22,{sides:8,tint:ot});B("timber",[0,-1.8,4.45],[8.8+.6,.36,.42],{tint:ot}),B("timber",[0,1.8,4.45],[8.8+.6,.36,.42],{tint:ot}),B("board",[0,0,4.68],[8.8+.4,4,.16],{tint:qt});for(let t=-3.4;t<=3.4;t+=.68)nt("timber",[t,-1.6,1.65],[t,-1.6,4.45],.085,{sides:7,tint:ot});B("timber",[0,-1.6,2.15],[7.8,.16,.16],{tint:qt}),B("timber",[0,-1.6,3.35],[7.8,.16,.16],{tint:qt});for(let t of[-3.8,0,3.8])for(let e of[-1.7,1.7])nt("timber",[t,e,4.68],[t,e,6.85],.13,{sides:7,tint:ot});B("timber",[0,-1.75,5.18],[7.6,.12,.92],{tint:ot}),B("timber",[0,1.75,5.18],[7.6,.12,.92],{tint:ot}),B("timber",[-3.85,0,5.18],[.12,3.6,.92],{tint:ot}),Mo(3.95,0,4.76,1.05,1.72,{axis:"y",thick:.18}),Ni(8,3.6,6.88,1.85,{overX:.7,overY:.7,tint:ci})})}function md(){B("earthRoad",[-3.6,9.5,-.18],[23.2,48.5,.36],{tint:fs});for(let i of[-3.15,-.85])B("mud",[i,-5.8,.008],[.42,16.5,.025],{tint:[.39,.35,.26]});B("earthRoad",[0,28,-.18],[96,22,.36],{tint:fs}),Zf(-9.5,-2.5,0,{yaw:.36}),_o(-7.1,2.8,0,{scale:1.15}),_o(3.1,2.8,0,{scale:1.15}),_o(-6.8,13.8,5.6,{scale:.92}),_o(2.8,13.8,5.6,{scale:.92}),Nt([-2,18,0],{},()=>{De(0,0,.02,17.5,13.5,.45);let i=(e,n,s,r,o=.65)=>{let a=e/2,l=n/2,c=a-o,h=l-o;Pe("rammed",(f,u)=>[st(-a,a,f)*st(1,c/a,u),-st(l,h,u),s+u*r],10,3,{uv:(f,u)=>[f*e*.38,u*r*.45],tint:ze,flip:!1}),Pe("rammed",(f,u)=>[st(-a,a,f)*st(1,c/a,u),st(l,h,u),s+u*r],10,3,{uv:(f,u)=>[f*e*.38,u*r*.45],tint:ze,flip:!0}),Pe("rammed",(f,u)=>[-st(a,c,u),st(-l,l,f)*st(1,h/l,u),s+u*r],8,3,{uv:(f,u)=>[f*n*.38,u*r*.45],tint:$e,flip:!0}),Pe("rammed",(f,u)=>[st(a,c,u),st(-l,l,f)*st(1,h/l,u),s+u*r],8,3,{uv:(f,u)=>[f*n*.38,u*r*.45],tint:$e,flip:!1}),B("earthRoad",[0,0,s+r-.04],[c*2,h*2,.08],{tint:fs}),B("stone",[0,-h,s+r+.03],[c*2+.2,.3,.14],{tint:Dn})};i(28,20,0,2,.75),i(22.4,15.6,2,2,.65),i(17.2,12,4,1.6,.5);let t=22;for(let e=0;e<t;e++){let n=(e+1)/t,s=st(-15.5,-5.5,n),r=n*5.6;B("stone",[0,s,r/2],[6.4,.52,r],{tint:Dn,r:.015})}for(let e of[-3.55,3.55])ge([e,-15.8,.45],[e,-5.4,6.05],.62,.85,{mat:"rammed",tint:ze});Yf(0,-2.8,5.6,{yaw:0}),xh(-6.6,-4.4,5.6,{height:7.4,yaw:.12,mat:"banner"}),xh(6.6,-4.4,5.6,{height:7.4,yaw:-.12,mat:"banner"}),Nt([0,1.8,5.6],{},()=>{B("stone",[0,0,.14],[11.4+1.2,6.2+1.2,.28],{tint:Dn}),B("rammed",[0,6.2/2-.25,.28+4.2/2],[11.4-.4,.46,4.2],{tint:ze});for(let c of[-11.4/2+.24,11.4/2-.24])B("rammed",[c,1.75,.28+4.2/2],[.42,2.5,4.2],{tint:$e});let r=[-5.2,-2.6,0,2.6,5.2];for(let c of r)for(let h of[-6.2/2+.28,6.2/2-.28])nt("lacquer",[c,h,.28],[c,h,.28+4.2],.21,{sides:10,tint:oe}),B("lacquer",[c,h,.28+4.2-.12],[.58,.58,.24],{tint:Kt,r:.015}),B("lacquer",[c,h,.28+4.2+.1],[1.12,.26,.18],{tint:oe,r:.01});B("lacquer",[0,-6.2/2+.28,.28+4.2+.24],[11.4+.6,.3,.28],{tint:Kt}),B("lacquer",[0,6.2/2-.28,.28+4.2+.24],[11.4+.6,.3,.28],{tint:Kt});let o=2.8,a=.96,l=.28+4.2-.72;B("lacquer",[0,-6.2/2+.02,l],[o+.18,.16,a+.16],{tint:Kt,r:.015}),xr("plaqueTerrace",[-o/2,-6.2/2-.07,l-a/2],[o/2,-6.2/2-.07,l-a/2],[o/2,-6.2/2-.07,l+a/2],[-o/2,-6.2/2-.07,l+a/2],[0,-1,0],{tint:1}),B("lacquer",[0,-.25,.44],[4.8,1.35,.32],{tint:Kt}),B("thatch",[0,-.25,.62],[4.4,1.12,.04],{tint:on}),B("lacquer",[0,-1.45,.46],[1.5,.76,.34],{tint:oe}),nt("bronze",[0,-1.45,.63],[0,-1.45,1.12],.14,{r1:.22,sides:10,tint:Ze}),Xf(11.4,6.2,.28+4.2+.32,2.55,{overX:1.45,overY:1.35,ridgeRatio:.48})})}),Nt([-18.5,22,0],{},()=>za(9.2,301,{ribbons:!1})),Nt([15.5,22,0],{},()=>za(8.8,302,{ribbons:!1}))}function gd(){B("mud",[-30.5,3,-2.35],[32,32,.35],{tint:[.22,.26,.18]});for(let t=0;t<12;t++){let e=st(-14.5,-38.5,t/12),n=st(-14.5,-38.5,(t+1)/12),s=ps(e,3),r=ps(n,3);Pe("board",(o,a)=>[st(e,n,o),3+(a-.5)*2.4,st(s,r,o)],2,3,{uv:(o,a)=>[o*1.8,a*1.4],tint:qt,both:!0});for(let o of[1.85,4.15])nt("timber",[n,o,-2],[n,o,r+.05],.1,{sides:7,tint:ot})}B("board",[-26,3.8,.88],[2.2,16.5,.12],{tint:qt});for(let t=-4;t<=11.5;t+=2.6)for(let e of[-27,-25])nt("timber",[e,t,-2],[e,t,.92],.1,{sides:7,tint:ot});B("board",[-37.2,3,.88],[2.2,11.8,.12],{tint:qt});for(let t=-2.5;t<=8.5;t+=2.75)for(let e of[-38.2,-36.2])nt("timber",[e,t,-2],[e,t,.92],.1,{sides:7,tint:ot});let i=[[-21.2,9.2,0,5.8,4.4,401,ze],[-31.8,9.5,0,6.2,4.5,402,$e],[-40.5,7.2,Math.PI/2,5.6,4.2,403,[.8,.7,.56]],[-21,-3.5,Math.PI,5.8,4.4,404,[.84,.72,.54]],[-31.6,-3.8,Math.PI,6,4.4,405,ze],[-40.5,-1.5,Math.PI/2,5.4,4.2,406,$e]];for(let[t,e,n,s,r,o,a]of i)Nt([t,e,0],{angle:n},()=>{qf(s,r,{deckH:1.45,wallH:2.45,seed:o,wallTint:a})});Sh(-24.2,6.1,-28.6,6.2,3.15),Sh(-24,-.4,-28.4,-.6,3.1);for(let[t,e]of[[-17.5,-1],[-24,6.2],[-29,.2],[-35.5,5.5],[-35,-.5],[-18.5,6.2]])_h(t,e,vi-.05,{count:12,height:1.85,seed:Math.round(Math.abs(t*11+e*9))});for(let[t,e]of[[-23.5,.8],[-28.5,5.8],[-34,1.2],[-20.5,4.8]])mh(t,e,vi+.02,.36,Math.round(Math.abs(t*7))),dh(t+.2,e-.15,vi+.03,Math.round(Math.abs(t*9)));for(let[t,e,n]of[[-46.5,11,6.8],[-46.5,1.5,7],[-45,-8.5,6.4],[-34,17.5,6.6]])Nt([t,e,0],{},()=>ph(n,Math.round(Math.abs(t*13+e*5))));Ga(-24.6,1.6,.92,{height:1.75,lit:!0})}function xd(){B("mud",[12,-5,-2.35],[10,42,.35],{tint:[.24,.27,.2]}),B("earthRoad",[32,3.5,-.18],[32,37.5,.36],{tint:fs});for(let i=-13.5;i<=14.5;i+=.62)nt("timber",[16.5,i,-1.85],[16.5,i,.14],.11,{sides:7,tint:ot});B("board",[12.1,14.5,.18],[9.8,2.2,.12],{tint:qt}),Nt([30,4.8,0],{},()=>{B("stone",[0,0,.1],[9.2+1,6.2+1,.2],{tint:Dn}),De(0,0,.02,5.5,3.8,.42);for(let o of[-4.2,-1.4,1.4,4.2])for(let a of[-2.8,2.8])nt("timber",[o,a,.18],[o,a,3.55],.15,{sides:8,tint:ot});B("timber",[0,-2.8,3.55-.08],[9.2,.2,.2],{tint:ot}),B("timber",[0,2.8,3.55-.08],[9.2,.2,.2],{tint:ot}),Ni(9.2,6.2,3.55+.04,2.65,{overX:.95,overY:.95,tint:ci}),nt("rammed",[0,.5,.18],[0,.5,2.15],1.15,{r1:.68,sides:10,tint:$e}),B("ember",[0,-.52,.82],[.76,.26,.68],{tint:[1,.48,.12]}),nt("flame",[0,-.52,.95],[0,-.52,1.55],.22,{r1:.03,sides:8,tint:[1,.72,.22]}),nt("ember",[0,.5,2.08],[0,.5,2.24],.52,{r1:.36,sides:10,tint:[1,.54,.14]}),B("stone",[-2.4,-1.2,.45],[1.65,.75,.62],{tint:Dn,r:.03}),B("stone",[2.2,-1.1,.38],[.85,.75,.58],{tint:Dn,r:.04}),Nt([-3.2,-2.2,.18],{angle:.25},()=>{B("lacquer",[-.95,0,.75],[.1,.36,1.5],{tint:Kt}),B("lacquer",[.95,0,.75],[.1,.36,1.5],{tint:Kt}),B("lacquer",[0,0,.52],[2.05,.09,.09],{tint:oe}),B("lacquer",[0,0,1.15],[2.05,.09,.09],{tint:oe});for(let o of[.64,.86,1.08,1.28])B("bronze",[0,-.05,o],[1.28,.025,.07],{tint:Ze}),B("lacquer",[-.66,-.05,o],[.22,.05,.05],{tint:Kt}),B("bronze",[-.54,-.05,o],[.06,.06,.16],{tint:Xe})});let n=1.95,s=.74,r=3.55-.58;B("lacquer",[0,-2.85,r],[n+.16,.14,s+.16],{tint:Kt}),xr("plaqueFoundry",[-n/2,-2.94,r-s/2],[n/2,-2.94,r-s/2],[n/2,-2.94,r+s/2],[-n/2,-2.94,r+s/2],[0,-1,0],{tint:1})}),Nt([30,10.1,0],{},()=>{B("stone",[0,0,.09],[8.4+.5,4.4+.5,.18],{tint:Dn}),B("rammed",[-8.4/2+.28/2,0,.18+3.05/2],[.28,4.4-.28,3.05],{tint:$e}),B("rammed",[8.4/2-.28/2,0,.18+3.05/2],[.28,4.4-.28,3.05],{tint:$e}),vo(-8.4/2,8.4/2,4.4/2-.28/2,.18,3.05,.28,0,1.35,1.25,.92,{tint:ze}),vh(0,4.4/2-.28/2,1.71,1.35,.92,{axis:"x",thick:.28,propOpen:!1}),vo(-8.4/2,8.4/2,-4.4/2+.28/2,.18,3.05,.28,0,1.24,.18,1.98,{tint:ze}),Mo(0,-4.4/2+.28/2,.18,1.24,1.98,{axis:"x",thick:.28}),Ni(8.4,4.4,.18+3.05,2.05,{overX:.72,overY:.72,tint:on})}),Nt([22.5,-7.8,0],{angle:.22},()=>{for(let i of[-2.4,0,2.4])B("timber",[i,0,.28],[.32,1.65,.56],{tint:ot});ge([-4.2,0,.6],[4.2,0,.6],.22,.24,{mat:"timber",tint:ot});for(let i=-3;i<=3;i+=.75){let t=1.05*Math.sqrt(Math.max(.15,1-(i/3.8)**2)),e=[[-t,.75],[-t*.6,.12],[0,0],[t*.6,.12],[t,.75]].map(([n,s])=>[i,n,.6+s]);Wn("timber",e,()=>.055,{rows:8,sides:6,tint:qt})}for(let i=0;i<4;i++)nt("timber",[-3.5,2.3+i*.3,.15],[1.8,2.3+i*.3,.15],.15,{sides:8,tint:qt})}),Nt([27.2,-8.8,0],{},()=>nd(4.6,3.6,2.45))}function _d(){B("mud",[0,74,-.35],[240,74,.4],{tint:[.46,.47,.34]}),B("mud",[0,-76,-.35],[240,56,.4],{tint:[.42,.45,.33]}),B("mud",[86,6,-.35],[76,66,.4],{tint:[.46,.47,.34]}),B("mud",[-86,6,-.35],[78,66,.4],{tint:[.44,.46,.34]}),B("mud",[0,-33,-2.4],[240,22,.3],{tint:[.24,.26,.2]}),Li(-96,-56,-16.2,0,4.2,4,2.4,{stakes:!1,tint:$e}),Li(56,96,-16.2,0,4.2,4,2.4,{stakes:!1,tint:$e}),Li(-62,62,44,0,4.2,4,2.4,{stakes:!1,tint:ze}),Nt([-58,14,0],{angle:Math.PI/2},()=>{Li(-30,30,0,0,4.2,4,2.4,{stakes:!1,tint:$e})}),Nt([56,14,0],{angle:Math.PI/2},()=>{Li(-30,30,0,0,4.2,4,2.4,{stakes:!1,tint:$e})});for(let[t,e,n]of[[-32,-52,.1],[30,-53,-.1],[-44,54,.05],[38,55,-.08],[26,58,.04]])Nt([t,e,0],{angle:n},()=>{B("rammed",[0,0,1.3],[6.8,4.4,2.6],{tint:$e}),Ni(6.8,4.4,2.65,2.05,{overX:.5,overY:.55,tint:ci})});let i=(t,e,n,s,r,o,a,l,c)=>{let h=e-t,f=s-n,u=Math.hypot(h,f),p=-f/u,g=h/u;Pe("mud",(_,d)=>{let m=st(t,e,_),M=st(n,s,_),b=Math.sin(d*Math.PI),v=Math.sin(_*Math.PI),T=.54+.28*Math.sin(_*a+l)+.18*Math.cos(_*a*1.8-l*.6),E=o*b*b*Math.pow(v,.35)*T;return[m+p*(d-.5)*r,M+g*(d-.5)*r,-.5+E]},28,7,{tint:c,both:!0})};i(-140,140,86,86,36,15,8.8,.4,[.38,.48,.42]),i(-150,150,110,110,44,22,6.8,2,[.44,.54,.51]),i(112,112,-90,100,34,13.5,7.6,1.2,[.4,.49,.44]),i(-112,-112,-90,100,34,13.5,8.2,2.8,[.4,.49,.44]),i(-130,130,-96,-96,32,11,8,.8,[.4,.48,.43])}var qd=0,Qh=1,Yd=2;var Ks=1,Zd=2,Xr=3,Ps=0,Fn=1,dn=2,cn=0,qr=1,Jo=2,tu=3,eu=4,kl=5;var si=100,$d=101,Jd=102,Kd=103,jd=104,js=200,Qd=201,t0=202,e0=203,nu=204,iu=205,Ko=206,n0=207,jo=208,i0=209,s0=210,r0=211,o0=212,a0=213,l0=214,fl=0,dl=1,pl=2,Fr=3,ml=4,gl=5,xl=6,_l=7,su=0,c0=1,h0=2,jn=0,Qo=1,ta=2,ea=3,na=4,ia=5,Qs=6,sa=7;var ru=300,tr=301,Yr=302,Zr=303,zl=304,$n=1e3,ni=1001,vl=1002,Ue=1003,u0=1004;var ra=1005;var xe=1006,Gl=1007;var ri=1008;var En=1009,ou=1010,au=1011,$r=1012,Hl=1013,gi=1014,hn=1015,de=1016,Vl=1017,Wl=1018,ji=1020,lu=35902,cu=35899,hu=1021,uu=1022,On=1023,Xi=1026,xi=1027,Xl=1028,ql=1029,Is=1030,Yl=1031;var Zl=1033,oa=33776,aa=33777,la=33778,ca=33779,$l=35840,Jl=35841,Kl=35842,jl=35843,Ql=36196,tc=37492,ec=37496,nc=37488,ic=37489,ha=37490,sc=37491,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,Mc=36494,yc=36495,Sc=36283,bc=36284,ua=36285,wc=36286;var Po=2300,Ml=2301,hl=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402;var f0=3200;var fa=0,d0=1,Qi="",Ke="srgb",Ys="srgb-linear",Io="linear",fe="srgb";var ul=7680;var p0=519,m0=512,g0=513,x0=514,fu=515,_0=516,v0=517,du=518,pu=519,M0=35044;var mu="300 es",ii=2e3,Or=2001;function Nm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y0(){let i=Br("canvas");return i.style.display="block",i}var vd={},kr=null;function gu(...i){let t="THREE."+i.shift();kr?kr("log",t,...i):console.log(t,...i)}function S0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=S0(i);let t="THREE."+i.shift();if(kr)kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=S0(i);let t="THREE."+i.shift();if(kr)kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ao(...i){let t=i.join(" ");t in vd||(vd[t]=!0,Bt(...i))}function b0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var w0={[fl]:fl,[pl]:xl,[ml]:ml,[Fr]:gl,[dl]:dl,[xl]:pl,[_l]:_l,[gl]:Fr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,Ro=Math.PI/180,zr=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function xu(i,t){return(i%t+t)%t}function Fm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Om(i,t,e){return i!==t?(e-i)/(t-i):0}function Co(i,t,e){return(1-e)*i+e*t}function Bm(i,t,e,n){return Co(i,t,1-Math.exp(-e*n))}function km(i,t=1){return t-Math.abs(xu(i,t*2)-t)}function zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vm(i,t){return i+Math.random()*(t-i)}function Wm(i){return i*(.5-Math.random())}function Xm(i){i!==void 0&&(Md=i);let t=Md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qm(i){return i*Ro}function Ym(i){return i*zr}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _u(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T0(i,t){if(t.constructor===Float32Array)return i;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function E0(i,t){if(t.constructor===Float32Array)return i;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var da={DEG2RAD:Ro,RAD2DEG:zr,generateUUID:Jr,clamp:ne,euclideanModulo:xu,mapLinear:Fm,inverseLerp:Om,lerp:Co,damp:Bm,pingpong:km,smoothstep:zm,smootherstep:Gm,randInt:Hm,randFloat:Vm,randFloatSpread:Wm,seededRandom:Xm,degToRad:qm,radToDeg:Ym,isPowerOfTwo:Zm,ceilPowerOfTwo:$m,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Jm,normalize:E0,denormalize:T0},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==g){let d=l*u+c*p+h*g+f*_;d<0&&(u=-u,p=-p,g=-g,_=-_,d=-d);let m=1-a;if(d<.9995){let M=Math.acos(d),b=Math.sin(M);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b,l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,f=f*m+_*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,f=f*m+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new z,yd=new bi,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],_=s[0],d=s[3],m=s[6],M=s[1],b=s[4],v=s[7],T=s[2],E=s[5],x=s[8];return r[0]=o*_+a*M+l*T,r[3]=o*d+a*b+l*E,r[6]=o*m+a*v+l*x,r[1]=c*_+h*M+f*T,r[4]=c*d+h*b+f*E,r[7]=c*m+h*v+f*x,r[2]=u*_+p*M+g*T,r[5]=u*d+p*b+g*E,r[8]=u*m+p*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ao("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Ao("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Ao("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new Vt,Sd=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Sd,fromXYZ:bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var te=Km();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=Br("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jm=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Qm=0,Ah=new z,ln=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=xe,o=ri,a=On,l=En,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Jr(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=ru;ln.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(p+1)/2,T=(m+1)/2,E=(h+u)/4,x=(f+_)/4,y=(g+d)/4;return b>v&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ve=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Do=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ys=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Lo=class extends ve{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ys(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,_,d)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,_,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,_=c*f;e[0]=u+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ms.crossVectors(n,Yn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ms.crossVectors(n,Yn)),ms.normalize(),Va.crossVectors(Yn,ms),s[0]=ms.x,s[4]=Va.x,s[8]=Yn.x,s[1]=ms.y,s[5]=Va.y,s[9]=Yn.y,s[2]=ms.z,s[6]=Va.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],_=n[6],d=n[10],m=n[14],M=n[3],b=n[7],v=n[11],T=n[15],E=s[0],x=s[4],y=s[8],P=s[12],A=s[1],R=s[5],D=s[9],N=s[13],C=s[2],U=s[6],k=s[10],G=s[14],it=s[3],H=s[7],Y=s[11],j=s[15];return r[0]=o*E+a*A+l*C+c*it,r[4]=o*x+a*R+l*U+c*H,r[8]=o*y+a*D+l*k+c*Y,r[12]=o*P+a*N+l*G+c*j,r[1]=h*E+f*A+u*C+p*it,r[5]=h*x+f*R+u*U+p*H,r[9]=h*y+f*D+u*k+p*Y,r[13]=h*P+f*N+u*G+p*j,r[2]=g*E+_*A+d*C+m*it,r[6]=g*x+_*R+d*U+m*H,r[10]=g*y+_*D+d*k+m*Y,r[14]=g*P+_*N+d*G+m*j,r[3]=M*E+b*A+v*C+T*it,r[7]=M*x+b*R+v*U+T*H,r[11]=M*y+b*D+v*k+T*Y,r[15]=M*P+b*N+v*G+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],_=t[7],d=t[11],m=t[15],M=l*p-c*u,b=a*p-c*f,v=a*u-l*f,T=o*p-c*h,E=o*u-l*h,x=o*f-a*h;return e*(_*M-d*b+m*v)-n*(g*M-d*T+m*E)+s*(g*b-_*T+m*x)-r*(g*v-_*E+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],_=t[13],d=t[14],m=t[15],M=e*a-n*o,b=e*l-s*o,v=e*c-r*o,T=n*l-s*a,E=n*c-r*a,x=s*c-r*l,y=h*_-f*g,P=h*d-u*g,A=h*m-p*g,R=f*d-u*_,D=f*m-p*_,N=u*m-p*d,C=M*N-b*D+v*R+T*A-E*P+x*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return t[0]=(a*N-l*D+c*R)*U,t[1]=(s*D-n*N-r*R)*U,t[2]=(_*x-d*E+m*T)*U,t[3]=(u*E-f*x-p*T)*U,t[4]=(l*A-o*N-c*P)*U,t[5]=(e*N-s*A+r*P)*U,t[6]=(d*v-g*x-m*b)*U,t[7]=(h*x-u*v+p*b)*U,t[8]=(o*D-a*A+c*y)*U,t[9]=(n*A-e*D-r*y)*U,t[10]=(g*E-_*v+m*M)*U,t[11]=(f*v-h*E-p*M)*U,t[12]=(a*P-o*R-l*y)*U,t[13]=(e*R-n*P+s*y)*U,t[14]=(_*b-g*T-d*M)*U,t[15]=(h*T-f*b+u*M)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,_=o*h,d=o*f,m=a*f,M=l*c,b=l*h,v=l*f,T=n.x,E=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(p+v)*T,s[2]=(g-b)*T,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+m))*E,s[6]=(d+M)*E,s[7]=0,s[8]=(g+b)*x,s[9]=(d-M)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Mr.set(s[0],s[1],s[2]).length(),a=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,h=1/a,f=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===ii)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new z,hi=new ie,tg=new z(0,0,0),eg=new z(1,1,1),ms=new z,Va=new z,Yn=new z,wd=new ie,Td=new bi,qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,Ed=new z,yr=new bi,Oi=new ie,Wa=new z,yo=new z,ig=new z,sg=new bi,Ad=new z(1,0,0),Rd=new z(0,1,0),Cd=new z(0,0,1),Pd={type:"added"},rg={type:"removed"},Sr={type:"childadded",child:null},Rh={type:"childremoved",child:null},Tn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new qi,n=new bi,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Vt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(yo,Wa,this.up):Oi.lookAt(Wa,yo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Oi),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tn.DEFAULT_UP=new z(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=xu(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=A0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return te.workingToColorSpace(wn.copy(this),t),Math.round(ne(wn.r*255,0,255))*65536+Math.round(ne(wn.g*255,0,255))*256+Math.round(ne(wn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Ke){te.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(Xa);let n=Co(gs.h,Xa.h,e),s=Co(gs.s,Xa.s,e),r=Co(gs.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new It;It.NAMES=A0;var Uo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zs=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new z,Bi=new z,Ph=new z,ki=new z,br=new z,wr=new z,Id=new z,Ih=new z,Dh=new z,Lh=new z,Nh=new Fe,Uh=new Fe,Fh=new Fe,Ms=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Bi.subVectors(n,e),Ph.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(Bi),l=ui.dot(Ph),c=Bi.dot(Bi),h=Bi.dot(Ph),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nh.setScalar(0),Uh.setScalar(0),Fh.setScalar(0),Nh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Fh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Fh,r.z),o}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Bi.subVectors(t,e),ui.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),wr.subVectors(r,n),Ih.subVectors(t,n);let l=br.dot(Ih),c=wr.dot(Ih);if(l<=0&&c<=0)return e.copy(n);Dh.subVectors(t,s);let h=br.dot(Dh),f=wr.dot(Dh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(br,o);Lh.subVectors(t,r);let p=br.dot(Lh),g=wr.dot(Lh);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(wr,a);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Id.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Id,a);let m=1/(d+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(br,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Ya.subVectors(this.max,So),Tr.subVectors(t.a,So),Er.subVectors(t.b,So),Ar.subVectors(t.c,So),xs.subVectors(Er,Tr),_s.subVectors(Ar,Er),Vs.subVectors(Tr,Ar);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Vs.z,Vs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Vs.z,0,-Vs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Vs.y,Vs.x,0];return!Oh(e,Tr,Er,Ar,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Oh(e,Tr,Er,Ar,Ya))?!1:(Za.crossVectors(xs,_s),e=[Za.x,Za.y,Za.z],Oh(e,Tr,Er,Ar,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new z,new z,new z,new z,new z,new z,new z,new z],fi=new z,qa=new Nn,Tr=new z,Er=new z,Ar=new z,xs=new z,_s=new z,Vs=new z,So=new z,Ya=new z,Za=new z,Ws=new z;function Oh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),h=n.dot(Ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vi=ag();function ag(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function lg(i){Math.abs(i)>65504&&Bt("DataUtils.toHalfFloat(): Value out of range."),i=ne(i,-65504,65504),Vi.floatView[0]=i;let t=Vi.uint32View[0],e=t>>23&511;return Vi.baseTable[e]+((t&8388607)>>Vi.shiftTable[e])}function cg(i){let t=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[t]+(i&1023)]+Vi.exponentTable[t],Vi.floatView[0]}var Yi=class{static toHalfFloat(t){return lg(t)}static fromHalfFloat(t){return cg(t)}},Je=new z,$a=new Pt,hg=0,je=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=M0,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$a.fromBufferAttribute(this,e),$a.applyMatrix3(t),this.setXY(e,$a.x,$a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):T0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):E0(t,this.array)}};var Fo=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},ug=new Nn,bo=new z,Bh=new z,wi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ug.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Bh)),this.expandByPoint(bo.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fg=0,ei=new ie,kh=new Tn,Rr=new z,Zn=new Nn,wo=new Nn,an=new z,Qe=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nm(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return kh.lookAt(t),kh.updateMatrix(),this.applyMatrix4(kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Zn.min,wo.min),Zn.expandByPoint(an),an.addVectors(Zn.max,wo.max),Zn.expandByPoint(an)):(Zn.expandByPoint(wo.min),Zn.expandByPoint(wo.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),an.add(Rr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new z,l[P]=new z;let h=new z,f=new z,u=new z,p=new Pt,g=new Pt,_=new Pt,d=new z,m=new z;function M(P,A,R){c[P]=c[A]=c[R]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,R),f.sub(h),u.sub(h),g.sub(p),_.sub(p);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(D),a[P].add(d),a[A].add(d),a[R].add(d),l[P].add(m),l[A].add(m),l[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,A=b.length;P<A;++P){let R=b[P],D=R.start,N=R.count;for(let C=D,U=D+N;C<U;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new z,T=new z,E=new z,x=new z;function y(P){E.fromBufferAttribute(s,P),x.copy(E);let A=a[P];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(x,A);let D=T.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,A=n.count;P<A;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new je(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new z,dg=new z,pg=new Vt,di=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zh.subVectors(n,e).cross(dg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pg.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mg=0,Zi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=qr,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ul,this.stencilZFail=ul,this.stencilZPass=ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new z,Gh=new z,Ja=new z,Ka=new z,bl=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ja),a=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gh).addScaledVector(Ja,u),p}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,_=e.y-o.y,d=e.z-o.z,m=n.x-o.x,M=n.y-o.y,b=n.z-o.z,v=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,y,P,A,R,D,N,C,U,k,G,it;if(v>=T&&v>=E?(P=l,D=f,U=g,it=m,l>=0?(x=c,y=h,A=u,R=p,N=_,C=d,k=M,G=b):(x=h,y=c,A=p,R=u,N=d,C=_,k=b,G=M)):T>=E?(P=c,D=u,U=_,it=M,c>=0?(x=h,y=l,A=p,R=f,N=d,C=g,k=b,G=m):(x=l,y=h,A=f,R=p,N=g,C=d,k=m,G=b)):(P=h,D=p,U=d,it=b,h>=0?(x=l,y=c,A=f,R=u,N=g,C=_,k=m,G=M):(x=c,y=l,A=u,R=f,N=_,C=g,k=M,G=m)),P===0)return null;let H=x/P,Y=y/P,j=1/P,ht=A-H*D,wt=R-Y*D,Z=N-H*U,mt=C-Y*U,bt=k-H*it,Rt=G-Y*it,xt=bt*mt-Rt*Z,Ft=ht*Rt-wt*bt,Me=Z*wt-mt*ht;if(s){if(xt<0||Ft<0||Me<0)return null}else if((xt<0||Ft<0||Me<0)&&(xt>0||Ft>0||Me>0))return null;let Ot=xt+Ft+Me;if(Ot===0)return null;let le=j*(xt*D+Ft*U+Me*it);return(Ot>0?le<0:le>0)?null:this.at(le/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new ie,Xs=new bl,ja=new wi,Ld=new z,Qa=new z,tl=new z,el=new z,Hh=new z,nl=new z,Nd=new z,il=new z,Zt=class extends Tn{constructor(t=new Qe,e=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Hh.fromBufferAttribute(f,t),o?nl.addScaledVector(Hh,h):nl.addScaledVector(Hh.sub(e),h))}e.add(nl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(ja.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(ja,Ld)===null||Xs.origin.distanceToSquared(Ld)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let d=u[g],m=o[d.materialIndex],M=Math.max(d.start,p.start),b=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let v=M,T=b;v<T;v+=3){let E=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);s=sl(this,m,t,n,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let M=a.getX(d),b=a.getX(d+1),v=a.getX(d+2);s=sl(this,o,t,n,c,h,f,M,b,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let d=u[g],m=o[d.materialIndex],M=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let v=M,T=b;v<T;v+=3){let E=v,x=v+1,y=v+2;s=sl(this,m,t,n,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let M=d,b=d+1,v=d+2;s=sl(this,o,t,n,c,h,f,M,b,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function gg(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ps,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Qa),i.getVertexPosition(l,tl),i.getVertexPosition(c,el);let h=gg(i,t,e,n,Qa,tl,el,Nd);if(h){let f=new z;Ms.getBarycoord(Nd,Qa,tl,el,f),s&&(h.uv=Ms.getInterpolatedAttribute(s,a,l,c,f,new Pt)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,a,l,c,f,new Pt)),o&&(h.normal=Ms.getInterpolatedAttribute(o,a,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ms.getNormal(Qa,tl,el,u.normal),h.face=u,h.barycoord=f}return h}var Jn=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,h=Ue,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new ie,Ud=new ie,rl=[],Fd=new Nn,xg=new ie,To=new Zt,Eo=new wi,Bo=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Fd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Eo.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Ud.multiplyMatrices(n,Cr),To.matrixWorld=Ud,To.raycast(t,rl);for(let o=0,a=rl.length;o<a;o++){let l=rl[o];l.instanceId=r,l.object=this,e.push(l)}rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(s*this.count),s,this.count,Xl,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new wi,_g=new Pt(.5,.5),ol=new z,bs=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],d=r[10],m=r[11],M=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,m-g,T-M).normalize(),s[1].setComponents(c+o,p+h,m+g,T+M).normalize(),s[2].setComponents(c+a,p+f,m+_,T+b).normalize(),s[3].setComponents(c-a,p-f,m-_,T-b).normalize(),n)s[4].setComponents(l,u,d,v).normalize(),s[5].setComponents(c-l,p-u,m-d,T-v).normalize();else if(s[4].setComponents(c-l,p-u,m-d,T-v).normalize(),e===ii)s[5].setComponents(c+l,p+u,m+d,T+v).normalize();else if(e===Or)s[5].setComponents(l,u,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=_g.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ol.x=s.normal.x>0?t.max.x:t.min.x,ol.y=s.normal.y>0?t.max.y:t.min.y,ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new ie,wl=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ko=class extends ln{constructor(t=[],e=tr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$i=class extends ln{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends ln{constructor(t,e,n=gi,s,r,o,a=Ue,l=Ue,c,h=Xi,f=1){if(h!==Xi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends pi{constructor(t,e=gi,n=tr,s,r,o=Ue,a=Ue,l,c=Xi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Go=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jt=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function g(_,d,m,M,b,v,T,E,x,y,P){let A=v/x,R=T/y,D=v/2,N=T/2,C=E/2,U=x+1,k=y+1,G=0,it=0,H=new z;for(let Y=0;Y<k;Y++){let j=Y*R-N;for(let ht=0;ht<U;ht++){let wt=ht*A-D;H[_]=wt*M,H[d]=j*b,H[m]=C,c.push(H.x,H.y,H.z),H[_]=0,H[d]=0,H[m]=E>0?1:-1,h.push(H.x,H.y,H.z),f.push(ht/x),f.push(1-Y/y),G+=1}}for(let Y=0;Y<y;Y++)for(let j=0;j<x;j++){let ht=u+j+U*Y,wt=u+j+U*(Y+1),Z=u+(j+1)+U*(Y+1),mt=u+(j+1)+U*Y;l.push(ht,wt,mt),l.push(wt,Z,mt),it+=6}a.addGroup(p,it,P),p+=it,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ge=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,_=[],d=n/2,m=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(p,2));function M(){let v=new z,T=new z,E=0,x=(e-t)/n;for(let y=0;y<=r;y++){let P=[],A=y/r,R=A*(e-t)+t;for(let D=0;D<=s;D++){let N=D/s,C=N*l+a,U=Math.sin(C),k=Math.cos(C);T.x=R*U,T.y=-A*n+d,T.z=R*k,f.push(T.x,T.y,T.z),v.set(U,x,k).normalize(),u.push(v.x,v.y,v.z),p.push(N,1-A),P.push(g++)}_.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let A=_[P][y],R=_[P+1][y],D=_[P+1][y+1],N=_[P][y+1];(t>0||P!==0)&&(h.push(A,R,N),E+=3),(e>0||P!==r-1)&&(h.push(R,D,N),E+=3)}c.addGroup(m,E,0),m+=E}function b(v){let T=g,E=new Pt,x=new z,y=0,P=v===!0?t:e,A=v===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,d*A,0),u.push(0,A,0),p.push(.5,.5),g++;let R=g;for(let D=0;D<=s;D++){let C=D/s*l+a,U=Math.cos(C),k=Math.sin(C);x.x=P*k,x.y=d*A,x.z=P*U,f.push(x.x,x.y,x.z),u.push(0,A,0),E.x=U*.5+.5,E.y=k*.5*A+.5,p.push(E.x,E.y),g++}for(let D=0;D<s;D++){let N=T+D,C=R+D;v===!0?h.push(C,C+1,N):h.push(C+1,C,N),y+=3}c.addGroup(m,y,v===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mi=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],_=[],d=[];for(let m=0;m<h;m++){let M=m*u-o;for(let b=0;b<c;b++){let v=b*f-r;g.push(v,-M,0),_.push(0,0,1),d.push(b/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let b=M+c*m,v=M+c*(m+1),T=M+1+c*(m+1),E=M+1+c*m;p.push(b,v,E),p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(_,3)),this.setAttribute("uv",new Re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ji=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new z,u=new z,p=[],g=[],_=[],d=[];for(let m=0;m<=n;m++){let M=[],b=m/n,v=o+b*a,T=t*Math.cos(v),E=Math.sqrt(t*t-T*T),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let P=y/e,A=s+P*r;f.x=-E*Math.cos(A),f.y=T,f.z=E*Math.sin(A),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),d.push(P+x,1-b),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let b=h[m][M+1],v=h[m][M],T=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&p.push(b,v,E),(m!==n-1||l<Math.PI)&&p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(_,3)),this.setAttribute("uv",new Re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,p=new z,g=new z;for(let _=0;_<=n;_++){let d=o+_/n*a;for(let m=0;m<=s;m++){let M=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(M),p.y=(t+e*Math.cos(d))*Math.sin(M),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){let m=(s+1)*_+d-1,M=(s+1)*(_-1)+d-1,b=(s+1)*(_-1)+d,v=(s+1)*_+d;l.push(m,M,v),l.push(M,b,v)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bd(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Bn={clone:er,merge:An},Mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vr=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Un=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ho=class extends Zi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Tl=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function al(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Yh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,l=2*n-e;break;case Yh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,m=-u*d+2*u*_-u*g,M=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-p)*d+(1.5+p)*_+.5*g,v=p*d-p*_;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+M*o[c+T]+b*o[l+T]+v*o[f+T];return r}},Rl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Cl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*_+o[l+d]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let _=o[c+g],d=o[l+g],m=p*u+g*2,M=f[m],b=f[m+1],v=t*u+g*2,T=h[v],E=h[v+1],x=bg(n,e,M,T,s);r[g]=R0(x,_,b,E,d)}return r}};function R0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=R0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Sg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),al(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Ml:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Ml;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;al(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;al(this.settings)&&(zd(this.settings.inTangents,t),zd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Um(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,al(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Ml;var Ts=class extends Kn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Po;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="color";var Dl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="number";var Ll=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vo=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Kn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Po;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Nl.prototype.ValueTypeName="vector";var Ur={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ul=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new Ul,As=class{constructor(t){this.manager=t!==void 0?t:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},Zh=class extends Error{constructor(t,e){super(t),this.response=e}},Fl=class extends As{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ur.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Hi[t]!==void 0){Hi[t].push({onLoad:e,onProgress:n,onError:s});return}Hi[t]=[],Hi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,_=0,d=new ReadableStream({start(m){M();function M(){f.read().then(({done:b,value:v})=>{if(b)m.close();else{_+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let E=0,x=h.length;E<x;E++){let y=h[E];y.onProgress&&y.onProgress(T)}m.enqueue(v),M()}},b=>{m.error(b)})}}});return new Response(d)}else throw new Zh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ur.add(`file:${t}`,c);let h=Hi[t];delete Hi[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Hi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Hi[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,Ol=class extends As{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ur.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ir.get(o);f===void 0&&(f=[],Ir.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Br("img");function l(){h(),e&&e(this);let f=Ir.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}Ir.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ur.remove(`image:${t}`);let u=Ir.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}Ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ur.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Wo=class extends As{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Jn,a=new Fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Ht(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new Jn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:ni,t.wrapT=e.wrapT!==void 0?e.wrapT:ni,t.magFilter=e.magFilter!==void 0?e.magFilter:xe,t.minFilter=e.minFilter!==void 0?e.minFilter:xe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ri),e.mipmapCount===1&&(t.minFilter=xe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Xo=class extends As{constructor(t){super(t)}load(t,e,n,s){let r=new ln,o=new Ol(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Rs=class extends Tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qo=class extends Rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new ie,Hd=new z,Vd=new z,Yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Vd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ll=new z,cl=new bi,yi=new z,Zo=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ll,cl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ll,cl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new z,Wd=new Pt,Xd=new Pt,fn=class extends Zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,Xd),e.subVectors(Xd,Wd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $h=class extends Yo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},Wr=class extends Rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ki=class extends Zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jh=class extends Yo{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Rs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Dr=-90,Lr=1,Cs=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Dr,Lr,t,e);s.layers=this.layers,this.add(s);let r=new fn(Dr,Lr,t,e);r.layers=this.layers,this.add(r);let o=new fn(Dr,Lr,t,e);o.layers=this.layers,this.add(o);let a=new fn(Dr,Lr,t,e);a.layers=this.layers,this.add(a);let l=new fn(Dr,Lr,t,e);l.layers=this.layers,this.add(l);let c=new fn(Dr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bl=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},$o=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=wg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wg(){this._document.hidden===!1&&this.reset()}var yu="\\[\\]\\.:\\/",Tg=new RegExp("["+yu+"]","g"),Su="[^"+yu+"]",Eg="[^"+yu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",Su),Rg=/(WCOD+)?/.source.replace("WCOD",Eg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),Ig=new RegExp("^"+Ag+Rg+Cg+Pg+"$"),Dg=["material","materials","bones","map"],Kh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Kh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);var jh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function bu(i,t,e,n){let s=Lg(n);switch(e){case hu:return i*t;case Xl:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case Is:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Zl:return i*t*4/s.components*s.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case jl:return Math.max(i,16)*Math.max(t,8)/4;case $l:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case Ql:case tc:case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ec:case ha:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vc:case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ua:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case En:case ou:return{byteLength:1,components:1};case $r:case au:case de:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case gi:case Hl:case hn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function K0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,t1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,h1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,u1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,D1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,B1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,k1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ux=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$x=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,r_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,a_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,u_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,d_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,__=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:Gg,alphahash_pars_fragment:Hg,alphamap_fragment:Vg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:$g,batching_vertex:Jg,begin_vertex:Kg,beginnormal_vertex:jg,bsdfs:Qg,iridescence_fragment:t1,bumpmap_pars_fragment:e1,clipping_planes_fragment:n1,clipping_planes_pars_fragment:i1,clipping_planes_pars_vertex:s1,clipping_planes_vertex:r1,color_fragment:o1,color_pars_fragment:a1,color_pars_vertex:l1,color_vertex:c1,common:h1,defaultnormal_vertex:u1,displacementmap_pars_vertex:f1,displacementmap_vertex:d1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:x1,envmap_fragment:_1,envmap_common_pars_fragment:v1,envmap_pars_fragment:M1,envmap_pars_vertex:y1,envmap_physical_pars_fragment:D1,envmap_vertex:S1,fog_vertex:b1,fog_pars_vertex:w1,fog_fragment:T1,fog_pars_fragment:E1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:R1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:P1,lights_pars_begin:I1,lights_toon_fragment:L1,lights_toon_pars_fragment:N1,lights_phong_fragment:U1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:B1,lights_fragment_begin:k1,lights_fragment_maps:z1,lights_fragment_end:G1,lightprobes_pars_fragment:H1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:q1,map_fragment:Y1,map_pars_fragment:Z1,map_particle_fragment:$1,map_particle_pars_fragment:J1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:j1,morphinstance_vertex:Q1,morphcolor_vertex:tx,morphnormal_vertex:ex,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:Mx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:bx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ex,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Dx,tonemapping_pars_fragment:Lx,transmission_fragment:Nx,transmission_pars_fragment:Ux,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:kx,background_vert:zx,background_frag:Gx,backgroundCube_vert:Hx,backgroundCube_frag:Vx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distance_vert:Zx,distance_frag:$x,equirect_vert:Jx,equirect_frag:Kx,linedashed_vert:jx,linedashed_frag:Qx,meshbasic_vert:t_,meshbasic_frag:e_,meshlambert_vert:n_,meshlambert_frag:i_,meshmatcap_vert:s_,meshmatcap_frag:r_,meshnormal_vert:o_,meshnormal_frag:a_,meshphong_vert:l_,meshphong_frag:c_,meshphysical_vert:h_,meshphysical_frag:u_,meshtoon_vert:f_,meshtoon_frag:d_,points_vert:p_,points_frag:m_,shadow_vert:g_,shadow_frag:x_,sprite_vert:__,sprite_frag:v_},yt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ai={basic:{uniforms:An([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:An([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:An([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:An([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:An([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new It(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:An([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:An([yt.points,yt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:An([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:An([yt.common,yt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:An([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:An([yt.sprite,yt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:An([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:An([yt.lights,yt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Ai.physical={uniforms:An([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Tc={r:0,b:0,g:0},M_=new ie,j0=new Vt;j0.set(-1,0,0,0,1,0,0,0,1);function y_(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=M.backgroundBlurriness>0;b=t.get(b,v)}return b}function g(M){let b=!1,v=p(M);v===null?d(o,a):v&&v.isColor&&(d(v,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,b){let v=p(b);v&&v.isCubeTexture?(c===void 0&&(c=new Zt(new jt(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:er(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j0),c.material.toneMapped=te.getTransfer(v.colorSpace)!==fe,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new mi(2,2),new he({name:"BackgroundMaterial",uniforms:er(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=te.getTransfer(v.colorSpace)!==fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,b){M.getRGB(Tc,Mu(i)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),a=b,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,d(o,a)},render:g,addToRenderList:_,dispose:m}}function S_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,D,N,C,U){let k=!1,G=f(R,C,N,D);r!==G&&(r=G,c(r.object)),k=p(R,C,N,U),k&&g(R,C,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(R,D,N,C),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,D,N,C){let U=C.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let G=R.isInstancedMesh===!0?R.id:0,it=k[G];it===void 0&&(it={},k[G]=it);let H=it[N.id];H===void 0&&(H={},it[N.id]=H);let Y=H[U];return Y===void 0&&(Y=u(l()),H[U]=Y),Y}function u(R){let D=[],N=[],C=[];for(let U=0;U<e;U++)D[U]=0,N[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:C,object:R,attributes:{},index:null}}function p(R,D,N,C){let U=r.attributes,k=D.attributes,G=0,it=N.getAttributes();for(let H in it)if(it[H].location>=0){let j=U[H],ht=k[H];if(ht===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(ht=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(ht=R.instanceColor)),j===void 0||j.attribute!==ht||ht&&j.data!==ht.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function g(R,D,N,C){let U={},k=D.attributes,G=0,it=N.getAttributes();for(let H in it)if(it[H].location>=0){let j=k[H];j===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let ht={};ht.attribute=j,j&&j.data&&(ht.data=j.data),U[H]=ht,G++}r.attributes=U,r.attributesNum=G,r.index=C}function _(){let R=r.newAttributes;for(let D=0,N=R.length;D<N;D++)R[D]=0}function d(R){m(R,0)}function m(R,D){let N=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;N[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),U[R]!==D&&(i.vertexAttribDivisor(R,D),U[R]=D)}function M(){let R=r.newAttributes,D=r.enabledAttributes;for(let N=0,C=D.length;N<C;N++)D[N]!==R[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function b(R,D,N,C,U,k,G){G===!0?i.vertexAttribIPointer(R,D,N,U,k):i.vertexAttribPointer(R,D,N,C,U,k)}function v(R,D,N,C){_();let U=C.attributes,k=N.getAttributes(),G=D.defaultAttributeValues;for(let it in k){let H=k[it];if(H.location>=0){let Y=U[it];if(Y===void 0&&(it==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),it==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let j=Y.normalized,ht=Y.itemSize,wt=t.get(Y);if(wt===void 0)continue;let Z=wt.buffer,mt=wt.type,bt=wt.bytesPerElement,Rt=mt===i.INT||mt===i.UNSIGNED_INT||Y.gpuType===Hl;if(Y.isInterleavedBufferAttribute){let xt=Y.data,Ft=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Me=Y.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<H.locationSize;Ot++)m(H.location+Ot,xt.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<H.locationSize;Ot++)d(H.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ot=0;Ot<H.locationSize;Ot++)b(H.location+Ot,ht/H.locationSize,mt,j,Ft*bt,(Me+ht/H.locationSize*Ot)*bt,Rt)}else{if(Y.isInstancedBufferAttribute){for(let xt=0;xt<H.locationSize;xt++)m(H.location+xt,Y.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let xt=0;xt<H.locationSize;xt++)d(H.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xt=0;xt<H.locationSize;xt++)b(H.location+xt,ht/H.locationSize,mt,j,ht*bt,ht/H.locationSize*xt*bt,Rt)}}else if(G!==void 0){let j=G[it];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}M()}function T(){P();for(let R in n){let D=n[R];for(let N in D){let C=D[N];for(let U in C){let k=C[U];for(let G in k)h(k[G].object),delete k[G];delete C[U]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let N in D){let C=D[N];for(let U in C){let k=C[U];for(let G in k)h(k[G].object),delete k[G];delete C[U]}}delete n[R.id]}function x(R){for(let D in n){let N=n[D];for(let C in N){let U=N[C];if(U[R.id]===void 0)continue;let k=U[R.id];for(let G in k)h(k[G].object),delete k[G];delete U[R.id]}}}function y(R){for(let D in n){let N=n[D],C=R.isInstancedMesh===!0?R.id:0,U=N[C];if(U!==void 0){for(let k in U){let G=U[k];for(let it in G)h(G[it].object),delete G[it];delete U[k]}delete N[C],Object.keys(N).length===0&&delete n[D]}}}function P(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:M}}function b_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function w_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==On&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===de&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==En&&x!==hn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:E}}function T_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let M=r?0:n,b=M*4,v=m.clippingState||null;l.value=v,v=h(g,u,b,p);for(let T=0;T!==b;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let m=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,v=p;b!==_;++b,v+=4)o.copy(f[b]).applyMatrix4(M,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var nr=class extends ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new jt(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:cn});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=xe),new Cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},P0=256,E_=3,A_=20,Q0=256,tp=16,R_=3,C_=new z,P_=new It,jr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new Zt(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=C_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(P_));let d=new Cs(n,s,h);return d.position.copy(a),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(P0,_u(t))}_fromTexture(t,e){t.mapping===tr||t.mapping===Yr?this._setSize(t.image.length===0?P0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=I0(t,!1,!1),n=Math.log2(t)-E_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=I0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===tr||t.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=D0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I_(),this._integrationMaterial=D_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-R_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Q0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=L_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function I0(i,t,e){return new nr(i,{minFilter:ri,generateMipmaps:t,type:de,colorSpace:Ys,depthBuffer:e})}function ga(i,t,e){return new he({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Fn,blending:cn,depthTest:!1,depthWrite:!1})}function I_(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function D_(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L_(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function D0(){return ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function L0(){return ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function N_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Zr||p===zl)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new nr(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Zr||p===zl,_=p===tr||p===Yr;if(g||_){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new jr(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new jr(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,p){return p===Zr?u.mapping=tr:p===zl&&(u.mapping=Yr),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function U_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ao("WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function f(g){let _=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let M=_!==null?_.array.length:d.array.length/3-1,b=d.count>=65535?Oo:Fo,v=new b(Math.ceil(M/3)*6,1),T=v.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,P=0;y<M;y+=3){let A=x[y+0],R=x[y+1],D=x[y+2];T[P++]=A,T[P++]=R,T[P++]=R,T[P++]=D,T[P++]=D,T[P++]=A}}else{m=d.version;for(let x=0,y=0;x<M;x+=3){let P=x+0,A=x+1,R=x+2;T[y++]=P,T[y++]=A,T[y++]=A,T[y++]=R,T[y++]=R,T[y++]=P}}v.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,v)}function u(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function O_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let d=0;d<p;d++)_+=u[d];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k_(i,t,e){let n=new WeakMap,s=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*f),x=new Do(E,v,T,f);x.type=hn,x.needsUpdate=!0;let y=b*4;for(let A=0;A<f;A++){let R=d[A],D=m[A],N=M[A],C=v*T*4*A;for(let U=0;U<R.count;U++){let k=U*y;p===!0&&(s.fromBufferAttribute(R,U),E[C+k+0]=s.x,E[C+k+1]=s.y,E[C+k+2]=s.z,E[C+k+3]=0),g===!0&&(s.fromBufferAttribute(D,U),E[C+k+4]=s.x,E[C+k+5]=s.y,E[C+k+6]=s.z,E[C+k+7]=0),_===!0&&(s.fromBufferAttribute(N,U),E[C+k+8]=s.x,E[C+k+9]=s.y,E[C+k+10]=s.z,E[C+k+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Pt(v,T)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function z_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var G_={[Qo]:"LINEAR_TONE_MAPPING",[ta]:"REINHARD_TONE_MAPPING",[ea]:"CINEON_TONE_MAPPING",[na]:"ACES_FILMIC_TONE_MAPPING",[Qs]:"AGX_TONE_MAPPING",[sa]:"NEUTRAL_TONE_MAPPING",[ia]:"CUSTOM_TONE_MAPPING"};function H_(i,t,e,n,s,r){let o=new ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qe;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let f=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(h,f),p=new Ki(-1,1,1,-1,0,1),g=null,_=null,d=!1,m,M=null,b=[],v=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<b.length;x++){let y=b[x];y.setSize&&y.setSize(T,E)}},this.setEffects=function(T){b=T,v=b.length>0&&b[0].isRenderPass===!0;let E=o.width,x=o.height;b.length>0&&a===null&&(a=new ve(E,x,{type:de,depthBuffer:!1,stencilBuffer:!1}),l=new ve(E,x,{type:de,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&b.some(P=>P.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new pi(E,x),r===!0&&(c.format=xi,c.type=ji)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let P=0;P<b.length;P++){let A=b[P];A.setSize&&A.setSize(E,x),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(d||T.toneMapping===jn&&b.length===0)return!1;if(M=E,E!==null){let x=E.width,y=E.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return v===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=jn,!0},this.hasRenderPass=function(){return v},this.end=function(T,E){T.toneMapping=m,d=!0;let x=o,y=a;for(let P=0;P<b.length;P++){let A=b[P];A.enabled!==!1&&(A.render(T,y,x,E),A.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,f.defines={},te.getTransfer(g)===fe&&(f.defines.SRGB_TRANSFER="");let P=G_[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(M),T.render(u,p),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ep=new ln,np=new pi(1,1),ip=new zo(1),sp=new Do,rp=new ys,op=new ko,N0=[],U0=[],F0=new Float32Array(16),O0=new Float32Array(9),B0=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rc(i,t){let e=U0[t];e===void 0&&(e=new Int32Array(t),U0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;B0.set(n),i.uniformMatrix2fv(this.addr,!1,B0),en(e,n)}}function Z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;O0.set(n),i.uniformMatrix3fv(this.addr,!1,O0),en(e,n)}}function $_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;F0.set(n),i.uniformMatrix4fv(this.addr,!1,F0),en(e,n)}}function J_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Cc(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(np):r=ep,e.setTexture2D(t||r,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rp,s)}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(ip):r=op,e.setTextureCube(t||r,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sp,s)}function lv(i){switch(i){case 5126:return V_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return $_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return j_;case 35669:case 35673:return Q_;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function cv(i,t){i.uniform1fv(this.addr,t)}function hv(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function uv(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function fv(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function dv(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pv(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mv(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gv(i,t){i.uniform1iv(this.addr,t)}function xv(i,t){i.uniform2iv(this.addr,t)}function _v(i,t){i.uniform3iv(this.addr,t)}function vv(i,t){i.uniform4iv(this.addr,t)}function Mv(i,t){i.uniform1uiv(this.addr,t)}function yv(i,t){i.uniform2uiv(this.addr,t)}function Sv(i,t){i.uniform3uiv(this.addr,t)}function bv(i,t){i.uniform4uiv(this.addr,t)}function wv(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(np):o=ep;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Tv(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rp,r[o])}function Ev(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(ip):o=op;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sp,r[o])}function Rv(i){switch(i){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return Mv;case 36294:return yv;case 36295:return Sv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}},Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function k0(i,t){i.seq.push(t),i.map[t.id]=t}function Cv(i,t,e){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),o=wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){k0(e,c===void 0?new Eu(a,i,t):new Au(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ru(a),k0(e,f)),e=f}}}var Kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Cv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function z0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pv=37297,Iv=0;function Dv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var G0=new Vt;function Lv(i){te._getMatrix(G0,te.workingColorSpace,i);let t=`mat3( ${G0.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function H0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dv(i.getShaderSource(t),a)}else return r}function Nv(i,t){let e=Lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Uv={[Qo]:"Linear",[ta]:"Reinhard",[ea]:"Cineon",[na]:"ACESFilmic",[Qs]:"AgX",[sa]:"Neutral",[ia]:"Custom"};function Fv(i,t){let e=Uv[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new z;function Ov(){te.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function kv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ma(i){return i!==""}function V0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function W0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(i){return i.replace(Gv,Hv)}function Hv(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace(Vv,Wv)}function Wv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function q0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Xv={[Ks]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function qv(i){return Xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yv={[Yr]:"ENVMAP_MODE_REFRACTION"};function Zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $v={[su]:"ENVMAP_BLENDING_MULTIPLY",[c0]:"ENVMAP_BLENDING_MIX",[h0]:"ENVMAP_BLENDING_ADD"};function Jv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$v[i.combine]||"ENVMAP_BLENDING_NONE"}function Kv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=qv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zv(e),f=Jv(e),u=Bv(e),p=kv(r),g=s.createProgram(),_,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(_=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==jn?Fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Nv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),o=Cu(o),o=V0(o,e),o=W0(o,e),a=Cu(a),a=V0(a,e),a=W0(a,e),o=X0(o),a=X0(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=m+_+o,b=m+d+a,v=z0(s,s.VERTEX_SHADER,M),T=z0(s,s.FRAGMENT_SHADER,b);s.attachShader(g,v),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",C=R.trim(),U=D.trim(),k=N.trim(),G=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,T);else{let H=H0(s,v,"vertex"),Y=H0(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+H+`
`+Y)}else C!==""?Bt("WebGLProgram: Program Info Log:",C):(U===""||k==="")&&(it=!1);it&&(A.diagnostics={runnable:G,programLog:C,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:d}})}s.deleteShader(v),s.deleteShader(T),x=new Kr(s,g),y=zv(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Pv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var jv=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Iu(t),e.set(t,n)),n}},Iu=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};function Qv(i){return i===Is||i===ha||i===ua}function t2(i,t,e,n,s,r){let o=new No,a=new Pu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,P,A,R,D){let N=A.fog,C=R.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||U,k),it=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=Y!==void 0?Y.length:0,ht=0;C.morphAttributes.position!==void 0&&(ht=1),C.morphAttributes.normal!==void 0&&(ht=2),C.morphAttributes.color!==void 0&&(ht=3);let wt,Z,mt,bt;if(it){let Mt=Ai[it];wt=Mt.vertexShader,Z=Mt.fragmentShader}else{wt=x.vertexShader,Z=x.fragmentShader;let Mt=a.getVertexShaderStage(x),ye=a.getFragmentShaderStage(x);a.update(x,Mt,ye),mt=Mt.id,bt=ye.id}let Rt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=R.isInstancedMesh===!0,Me=R.isBatchedMesh===!0,Ot=!!x.map,le=!!x.matcap,pe=!!G,$t=pe&&G.isPMREMTexture===!0,Ve=!!x.aoMap,Oe=!!x.lightMap,nn=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Gn=!!x.displacementMap,ke=!!x.emissiveMap,gn=!!x.metalnessMap,xn=!!x.roughnessMap,_n=x.anisotropy>0,O=x.clearcoat>0,vn=x.diffuseRoughness>0,Se=x.dispersion>0,be=x.retroreflectivity>0,dt=x.iridescence>0,Ie=x.sheen>0,Dt=x.transmission>0,kt=_n&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,S=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,rt=vn&&!!x.diffuseRoughnessMap,et=dt&&!!x.iridescenceMap,lt=dt&&!!x.iridescenceThicknessMap,ft=Ie&&!!x.sheenColorMap,$=Ie&&!!x.sheenRoughnessMap,K=!!x.specularMap,ct=!!x.specularColorMap,L=!!x.specularIntensityMap,Q=Dt&&!!x.transmissionMap,J=Dt&&!!x.thicknessMap,gt=!!x.gradientMap,ut=!!x.alphaMap,pt=x.alphaTest>0,Lt=!!x.alphaHash,Jt=!!x.extensions,at=jn;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Ut=$t?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Yt={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:Z,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:Me,batchingColor:Me&&R._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&R.instanceColor!==null,instancingMorph:Ft&&R.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:le,envMap:pe,envMapMode:pe&&G.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ut.length-1:null,envMapSize:$t?Ut[0].width:null,aoMap:Ve,lightMap:Oe,bumpMap:nn,normalMap:Ee,displacementMap:Gn,emissiveMap:ke,normalMapObjectSpace:Ee&&x.normalMapType===d0,normalMapTangentSpace:Ee&&x.normalMapType===fa,packedNormalMap:Ee&&x.normalMapType===fa&&Qv(x.normalMap.format),metalnessMap:gn,roughnessMap:xn,anisotropy:_n,anisotropyMap:kt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:vn,diffuseRoughnessMap:rt,dispersion:Se,retroreflection:be,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:Ie,sheenColorMap:ft,sheenRoughnessMap:$,specularMap:K,specularColorMap:ct,specularIntensityMap:L,transmission:Dt,transmissionMap:Q,thicknessMap:J,gradientMap:gt,opaque:x.transparent===!1&&x.blending===qr&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:pt,alphaHash:Lt,combine:x.combine,mapUv:Ot&&p(x.map.channel),aoMapUv:Ve&&p(x.aoMap.channel),lightMapUv:Oe&&p(x.lightMap.channel),bumpMapUv:nn&&p(x.bumpMap.channel),normalMapUv:Ee&&p(x.normalMap.channel),displacementMapUv:Gn&&p(x.displacementMap.channel),emissiveMapUv:ke&&p(x.emissiveMap.channel),metalnessMapUv:gn&&p(x.metalnessMap.channel),roughnessMapUv:xn&&p(x.roughnessMap.channel),anisotropyMapUv:kt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ct&&p(x.specularColorMap.channel),specularIntensityMapUv:L&&p(x.specularIntensityMap.channel),transmissionMapUv:Q&&p(x.transmissionMap.channel),thicknessMapUv:J&&p(x.thicknessMap.channel),alphaMapUv:ut&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ee||_n),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Ot||ut),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ht,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)y.push(P),y.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(d(y,x),m(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function d(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let y=u[x.type],P;if(y){let A=Ai[y];P=Bn.clone(A.uniforms)}else P=x.uniforms;return P}function b(x,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new Kv(i,y,x,s),c.push(P),h.set(y,P)),P}function v(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:E}}function e2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Z0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,_,d,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=o(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=d,M.group=m),t++,M}function l(u,p,g,_,d,m,M){M.reversedDepth===!0&&(d=-d);let b=a(u,p,g,_,d,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(u,p,g,_,d,m){let M=a(u,p,g,_,d,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||n2),n.length>1&&n.sort(p||Y0),s.length>1&&s.sort(p||Y0)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function i2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Z0,i.set(n,[o])):s>=r.length?(o=new Z0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new It};break;case"SpotLight":e={position:new z,direction:new z,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function r2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o2=0;function a2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l2(i){let t=new s2,e=r2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ie,o=new ie;function a(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,_=0,d=0,m=0,M=0,b=0,v=0,T=0,E=0,x=0,y=0,P=0,A=0;c.sort(a2);for(let D=0,N=c.length;D<N;D++){let C=c[D],U=C.color,k=C.intensity,G=C.distance,it=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Is?it=C.shadow.map.texture:it=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],k);A++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,j=e.get(C);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=it;let ht=Y.getViewportCount();for(let wt=0;wt<ht;wt++)n.sunShadowMatrix[_+wt]=Y.getMatrix(wt),n.sunShadowCascade[_+wt]=Y._cascadeData[wt];_+=ht,g++}n.sun[p]=H,p++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,j=e.get(C);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=C.shadow.matrix,T++}n.directional[d]=H,d++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(U).multiplyScalar(k),H.distance=G,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[M]=H;let Y=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,Y.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[M]=Y.matrix,C.castShadow){let j=e.get(C);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=it,x++}M++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(U).multiplyScalar(k),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=H,b++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let Y=C.shadow,j=e.get(C);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=C.shadow.matrix,E++}n.point[m]=H,m++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(k),H.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[v]=H,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==d||R.pointLength!==m||R.spotLength!==M||R.rectAreaLength!==b||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==y||R.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=d,n.spot.length=M,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,R.sunLength=p,R.directionalLength=d,R.pointLength=m,R.spotLength=M,R.rectAreaLength=b,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=y,R.numLightProbes=A,n.version=o2++)}function l(c,h){let f=0,u=0,p=0,g=0,_=0,d=0,m=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(v.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),d++}}}return{setup:a,setupView:l,state:n}}function $0(i){let t=new l2(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function c2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $0(i),t.set(s,[a])):r>=o.length?(a=new $0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f2=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],d2=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],J0=new ie,pa=new z,Tu=new z;function p2(i,t,e){let n=new bs,s=new Pt,r=new Pt,o=new Fe,a=new Tl,l=new El,c={},h=e.maxTextureSize,f={[Ps]:Fn,[Fn]:Ps,[dn]:dn},u=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:h2,fragmentShader:u2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let m=this.type;this.render=function(E,x,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===Zd&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(cn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=E.length;C<U;C++){let k=E[C],G=k.shadow;if(G===void 0){Bt("WebGLShadowMap:",k,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();s.multiply(it),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Xr){if(k.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ve(s.x,s.y,{format:Is,type:de,minFilter:xe,magFilter:xe,generateMipmaps:!1}),G.map.texture.name=k.name+".shadowMap",G.map.depthTexture=new pi(s.x,s.y,hn),G.map.depthTexture.name=k.name+".shadowMapDepth",G.map.depthTexture.format=Xi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue}else k.isPointLight?(G.map=new nr(s.x),G.map.depthTexture=new zo(s.x,gi)):(G.map=new ve(s.x,s.y),G.map.depthTexture=new pi(s.x,s.y,gi)),G.map.depthTexture.name=k.name+".shadowMap",G.map.depthTexture.format=Xi,this.type===Ks?(G.map.depthTexture.compareFunction=H?du:fu,G.map.depthTexture.minFilter=xe,G.map.depthTexture.magFilter=xe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Y=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();k.isPointLight!==!0&&G.updateMatrices(k,y);let j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let ht=0;ht<Y;ht++){let wt=G.getCamera(ht);if(k.isPointLight){let Z=G.camera,mt=G.matrix,bt=k.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),pa.setFromMatrixPosition(k.matrixWorld),Z.position.copy(pa),Tu.copy(Z.position),Tu.add(f2[ht]),Z.up.copy(d2[ht]),Z.lookAt(Tu),Z.updateMatrixWorld(),mt.makeTranslation(-pa.x,-pa.y,-pa.z),J0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(J0,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(ht);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}n=G.getFrustum(ht),v(x,y,wt,k,j,this.type)}G.isPointLightShadow!==!0&&this.type===Xr&&M(G,y),G.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(P,A,R)};function M(E,x){let y=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ve(s.x,s.y,{format:Is,type:de}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,y,p,_,null)}function b(E,x,y,P){let A=null,R=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,N=x.uuid,C=c[D];C===void 0&&(C={},c[D]=C);let U=C[N];U===void 0&&(U=A.clone(),C[N]=U,x.addEventListener("dispose",T)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Xr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=y}return A}function v(E,x,y,P,A,R){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Xr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let C=t.update(E),U=E.material;if(Array.isArray(U)){let k=C.groups;for(let G=0,it=k.length;G<it;G++){let H=k[G],Y=U[H.materialIndex];if(Y&&Y.visible){let j=b(E,Y,P,R);E.onBeforeShadow(i,E,x,y,C,j,H),i.renderBufferDirect(y,null,C,j,E,H),E.onAfterShadow(i,E,x,y,C,j,H)}}}else if(U.visible){let k=b(E,U,P,R);E.onBeforeShadow(i,E,x,y,C,k,null),i.renderBufferDirect(y,null,C,k,E,null),E.onAfterShadow(i,E,x,y,C,k,null)}}let N=E.children;for(let C=0,U=N.length;C<U;C++)v(N[C],x,y,P,A,R)}function T(E){E.target.removeEventListener("dispose",T);for(let y in c){let P=c[y],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function m2(i,t){function e(){let L=!1,Q=new Fe,J=null,gt=new Fe(0,0,0,0);return{setMask:function(ut){J!==ut&&!L&&(i.colorMask(ut,ut,ut,ut),J=ut)},setLocked:function(ut){L=ut},setClear:function(ut,pt,Lt,Jt,at){at===!0&&(ut*=Jt,pt*=Jt,Lt*=Jt),Q.set(ut,pt,Lt,Jt),gt.equals(Q)===!1&&(i.clearColor(ut,pt,Lt,Jt),gt.copy(Q))},reset:function(){L=!1,J=null,gt.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,J=null,gt=null,ut=null;return{setReversed:function(pt){if(Q!==pt){let Lt=t.get("EXT_clip_control");pt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Q=pt;let Jt=ut;ut=null,this.setClear(Jt)}},getReversed:function(){return Q},setTest:function(pt){pt?xt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(pt){J!==pt&&!L&&(i.depthMask(pt),J=pt)},setFunc:function(pt){if(Q&&(pt=w0[pt]),gt!==pt){switch(pt){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=pt}},setLocked:function(pt){L=pt},setClear:function(pt){ut!==pt&&(ut=pt,Q&&(pt=1-pt),i.clearDepth(pt))},reset:function(){L=!1,J=null,gt=null,ut=null,Q=!1}}}function s(){let L=!1,Q=null,J=null,gt=null,ut=null,pt=null,Lt=null,Jt=null,at=null;return{setTest:function(Ut){L||(Ut?xt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Ut){Q!==Ut&&!L&&(i.stencilMask(Ut),Q=Ut)},setFunc:function(Ut,Yt,Mt){(J!==Ut||gt!==Yt||ut!==Mt)&&(i.stencilFunc(Ut,Yt,Mt),J=Ut,gt=Yt,ut=Mt)},setOp:function(Ut,Yt,Mt){(pt!==Ut||Lt!==Yt||Jt!==Mt)&&(i.stencilOp(Ut,Yt,Mt),pt=Ut,Lt=Yt,Jt=Mt)},setLocked:function(Ut){L=Ut},setClear:function(Ut){at!==Ut&&(i.clearStencil(Ut),at=Ut)},reset:function(){L=!1,Q=null,J=null,gt=null,ut=null,pt=null,Lt=null,Jt=null,at=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],_=null,d=!1,m=null,M=null,b=null,v=null,T=null,E=null,x=null,y=new It(0,0,0),P=0,A=!1,R=null,D=null,N=null,C=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=it>=1):H.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=it>=2);let Y=null,j={},ht=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Z=new Fe().fromArray(ht),mt=new Fe().fromArray(wt);function bt(L,Q,J,gt){let ut=new Uint8Array(4),pt=i.createTexture();i.bindTexture(L,pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<J;Lt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(Q+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return pt}let Rt={};Rt[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Fr),nn(!1),Ee(Qh),xt(i.CULL_FACE),Ve(cn);function xt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ft(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Me(L,Q){return u[L]!==Q?(i.bindFramebuffer(L,Q),u[L]=Q,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ot(L,Q){let J=g,gt=!1;if(L){J=p.get(Q),J===void 0&&(J=[],p.set(Q,J));let ut=L.textures;if(J.length!==ut.length||J[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Lt=ut.length;pt<Lt;pt++)J[pt]=i.COLOR_ATTACHMENT0+pt;J.length=ut.length,gt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,gt=!0);gt&&i.drawBuffers(J)}function le(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let pe={[si]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};pe[Kd]=i.MIN,pe[jd]=i.MAX;let $t={[js]:i.ZERO,[Qd]:i.ONE,[t0]:i.SRC_COLOR,[nu]:i.SRC_ALPHA,[s0]:i.SRC_ALPHA_SATURATE,[jo]:i.DST_COLOR,[Ko]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[iu]:i.ONE_MINUS_SRC_ALPHA,[i0]:i.ONE_MINUS_DST_COLOR,[n0]:i.ONE_MINUS_DST_ALPHA,[r0]:i.CONSTANT_COLOR,[o0]:i.ONE_MINUS_CONSTANT_COLOR,[a0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(L,Q,J,gt,ut,pt,Lt,Jt,at,Ut){if(L===cn){d===!0&&(Ft(i.BLEND),d=!1);return}if(d===!1&&(xt(i.BLEND),d=!0),L!==kl){if(L!==m||Ut!==A){if((M!==si||T!==si)&&(i.blendEquation(i.FUNC_ADD),M=si,T=si),Ut)switch(L){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",L);break}else switch(L){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",L);break}b=null,v=null,E=null,x=null,y.set(0,0,0),P=0,m=L,A=Ut}return}ut=ut||Q,pt=pt||J,Lt=Lt||gt,(Q!==M||ut!==T)&&(i.blendEquationSeparate(pe[Q],pe[ut]),M=Q,T=ut),(J!==b||gt!==v||pt!==E||Lt!==x)&&(i.blendFuncSeparate($t[J],$t[gt],$t[pt],$t[Lt]),b=J,v=gt,E=pt,x=Lt),(Jt.equals(y)===!1||at!==P)&&(i.blendColor(Jt.r,Jt.g,Jt.b,at),y.copy(Jt),P=at),m=L,A=!1}function Oe(L,Q){L.side===dn?Ft(i.CULL_FACE):xt(i.CULL_FACE);let J=L.side===Fn;Q&&(J=!J),nn(J),L.blending===qr&&L.transparent===!1?Ve(cn):Ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let gt=L.stencilWrite;a.setTest(gt),gt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ke(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function nn(L){R!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),R=L)}function Ee(L){L!==qd?(xt(i.CULL_FACE),L!==D&&(L===Qh?i.cullFace(i.BACK):L===Yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),D=L}function Gn(L){L!==N&&(G&&i.lineWidth(L),N=L)}function ke(L,Q,J){L?(xt(i.POLYGON_OFFSET_FILL),(C!==Q||U!==J)&&(C=Q,U=J,o.getReversed()&&(Q=-Q,J=-J),i.polygonOffset(Q,J))):Ft(i.POLYGON_OFFSET_FILL)}function gn(L){L?xt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function xn(L){L===void 0&&(L=i.TEXTURE0+k-1),Y!==L&&(i.activeTexture(L),Y=L)}function _n(L,Q,J){J===void 0&&(Y===null?J=i.TEXTURE0+k-1:J=Y);let gt=j[J];gt===void 0&&(gt={type:void 0,texture:void 0},j[J]=gt),(gt.type!==L||gt.texture!==Q)&&(Y!==J&&(i.activeTexture(J),Y=J),i.bindTexture(L,Q||Rt[L]),gt.type=L,gt.texture=Q)}function O(){let L=j[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function vn(){try{i.compressedTexImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function be(){try{i.texSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function dt(){try{i.texSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function kt(){try{i.texStorage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function I(){try{i.texStorage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function V(){try{i.texImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function rt(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function et(L,Q){f[L]!==Q&&(i.pixelStorei(L,Q),f[L]=Q)}function lt(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function ft(L){mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function $(L,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let gt=J.get(L);gt===void 0&&(gt=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,gt,gt),J.set(L,gt))}function K(L,Q,J){let ut=c.get(Q).get(L);l[ut]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,J),l[ut]=J)}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,j={},u={},l={},p=new WeakMap,g=[],_=null,d=!1,m=null,M=null,b=null,v=null,T=null,E=null,x=null,y=new It(0,0,0),P=0,A=!1,R=null,D=null,N=null,C=null,U=null,Z.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Ft,bindFramebuffer:Me,drawBuffers:Ot,useProgram:le,setBlending:Ve,setMaterial:Oe,setFlipSided:nn,setCullFace:Ee,setLineWidth:Gn,setPolygonOffset:ke,setScissorTest:gn,activeTexture:xn,bindTexture:_n,unbindTexture:O,compressedTexImage2D:vn,compressedTexImage3D:Se,texImage2D:S,texImage3D:V,pixelStorei:et,getParameter:rt,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:kt,texStorage3D:I,texSubImage2D:be,texSubImage3D:dt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Dt,scissor:lt,viewport:ft,reset:ct}}function g2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(I=>g.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return d?new OffscreenCanvas(I,S):Br("canvas")}function M(I,S,V){let rt=1,et=kt(I);if((et.width>V||et.height>V)&&(rt=V/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(rt*et.width),ft=Math.floor(rt*et.height);u===void 0&&(u=m(lt,ft));let $=S?m(lt,ft):u;return $.width=lt,$.height=ft,$.getContext("2d").drawImage(I,0,0,lt,ft),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+ft+")."),$}else return"data"in I&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function b(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,S,V,rt,et,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ft;rt&&(ft=t.get("EXT_texture_norm16"),ft||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8),V===i.UNSIGNED_SHORT&&ft&&($=ft.R16_EXT),V===i.SHORT&&ft&&($=ft.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),S===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8),V===i.UNSIGNED_SHORT&&ft&&($=ft.RG16_EXT),V===i.SHORT&&ft&&($=ft.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&ft&&($=ft.RGB16_EXT),V===i.SHORT&&ft&&($=ft.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let K=lt?Io:te.getTransfer(et);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=K===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ft&&($=ft.RGBA16_EXT),V===i.SHORT&&ft&&($=ft.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(I,S){let V;return I?S===null||S===gi||S===ji?V=i.DEPTH24_STENCIL8:S===hn?V=i.DEPTH32F_STENCIL8:S===$r&&(V=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===ji?V=i.DEPTH_COMPONENT24:S===hn?V=i.DEPTH_COMPONENT32F:S===$r&&(V=i.DEPTH_COMPONENT16),V}function y(I,S){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ue&&I.minFilter!==xe?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function P(I){let S=new WeakRef(I);n.get(I).__ref=S,g.add(S),_.register(I,S,S)}function A(I){let S=n.get(I).__ref;S!==void 0&&(g.delete(S),_.unregister(S))}function R(I){N(I.target)}function D(I){C(I.target)}function N(I){I.removeEventListener("dispose",R),A(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function C(I){I.removeEventListener("dispose",D),A(I),it(I)}function U(){for(let I of g){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):N(S))}g.clear(),f.clear()}function k(I){let S=n.get(I);if(S.__webglInit===void 0)return;let V=I.source,rt=p.get(V);if(rt){let et=rt[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&G(I),Object.keys(rt).length===0&&p.delete(V)}n.remove(I)}function G(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let V=I.source,rt=p.get(V);delete rt[S.__cacheKey],o.memory.textures--}function it(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&N(V),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let lt=0;lt<S.__webglFramebuffer[et].length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[et][lt]);else i.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)i.deleteFramebuffer(S.__webglFramebuffer[et]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=I.textures;for(let et=0,lt=rt.length;et<lt;et++){let ft=n.get(rt[et]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(rt[et])}n.remove(I)}let H=0;function Y(){H=0}function j(){return H}function ht(I){H=I}function wt(){let I=H;return I>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Z(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function mt(I,S){let V=n.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let rt=I.image;if(rt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(V,I,S);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function bt(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Oe(V,I,S);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function Rt(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Oe(V,I,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function xt(I,S){let V=n.get(I);if(I.version>0&&V.__version!==I.version){nn(V,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let Ft={[$n]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},Me={[Ue]:i.NEAREST,[u0]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[xe]:i.LINEAR,[Gl]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Ot={[m0]:i.NEVER,[pu]:i.ALWAYS,[g0]:i.LESS,[fu]:i.LEQUAL,[x0]:i.EQUAL,[du]:i.GEQUAL,[_0]:i.GREATER,[v0]:i.NOTEQUAL};function le(I,S){if(S.type===hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xe||S.magFilter===Gl||S.magFilter===ra||S.magFilter===ri||S.minFilter===xe||S.minFilter===Gl||S.minFilter===ra||S.minFilter===ri)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ft[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ft[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ft[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Me[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Me[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==ra&&S.minFilter!==ri||S.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pe(I,S){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",R),P(S));let rt=S.source,et=p.get(rt);et===void 0&&(et={},p.set(rt,et));let lt=Z(S);if(lt!==I.__cacheKey){et[lt]===void 0&&(et[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[lt].usedTimes++;let ft=et[I.__cacheKey];ft!==void 0&&(et[I.__cacheKey].usedTimes--,ft.usedTimes===0&&G(S)),I.__cacheKey=lt,I.__webglTexture=et[lt].texture}return V}function $t(I,S,V){return Math.floor(Math.floor(I/V)/S)}function Ve(I,S,V,rt){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,rt,S.data);else{lt.sort((L,Q)=>L.start-Q.start);let ft=0;for(let L=1;L<lt.length;L++){let Q=lt[ft],J=lt[L],gt=Q.start+Q.count,ut=$t(J.start,S.width,4),pt=$t(Q.start,S.width,4);J.start<=gt+1&&ut===pt&&$t(J.start+J.count-1,S.width,4)===ut?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++ft,lt[ft]=J)}lt.length=ft+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,Q=lt.length;L<Q;L++){let J=lt[L],gt=Math.floor(J.start/4),ut=Math.ceil(J.count/4),pt=gt%S.width,Lt=Math.floor(gt/S.width),Jt=ut,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,pt,Lt,Jt,at,V,rt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function Oe(I,S,V){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let et=pe(I,S),lt=S.source;e.bindTexture(rt,I.__webglTexture,i.TEXTURE0+V);let ft=n.get(lt);if(lt.version!==ft.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=te.getPrimaries(te.workingColorSpace),Ut=S.colorSpace===Qi?null:te.getPrimaries(S.colorSpace),Yt=S.colorSpace===Qi||at===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let K=M(S.image,!1,s.maxTextureSize);K=Dt(S,K);let ct=r.convert(S.format,S.colorSpace),L=r.convert(S.type),Q=E(S.internalFormat,ct,L,S.normalized,S.colorSpace,S.isVideoTexture);le(rt,S);let J,gt=S.mipmaps,ut=S.isVideoTexture!==!0,pt=ft.__version===void 0||et===!0,Lt=lt.dataReady,Jt=y(S,K);if(S.isDepthTexture)Q=x(S.format===xi,S.type),pt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ct,L,null));else if(S.isDataTexture)if(gt.length>0){ut&&pt&&e.texStorage2D(i.TEXTURE_2D,Jt,Q,gt[0].width,gt[0].height);for(let at=0,Ut=gt.length;at<Ut;at++)J=gt[at],ut?Lt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,ct,L,J.data):e.texImage2D(i.TEXTURE_2D,at,Q,J.width,J.height,0,ct,L,J.data);S.generateMipmaps=!1}else ut?(pt&&e.texStorage2D(i.TEXTURE_2D,Jt,Q,K.width,K.height),Lt&&Ve(S,K,ct,L)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,ct,L,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ut&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Q,gt[0].width,gt[0].height,K.depth);for(let at=0,Ut=gt.length;at<Ut;at++)if(J=gt[at],S.format!==On)if(ct!==null)if(ut){if(Lt)if(S.layerUpdates.size>0){let Yt=bu(J.width,J.height,S.format,S.type);for(let Mt of S.layerUpdates){let ye=J.data.subarray(Mt*Yt/J.data.BYTES_PER_ELEMENT,(Mt+1)*Yt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Mt,J.width,J.height,1,ct,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,K.depth,ct,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Q,J.width,J.height,K.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,K.depth,ct,L,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Q,J.width,J.height,K.depth,0,ct,L,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ut&&pt&&e.texStorage2D(i.TEXTURE_2D,Jt,Q,gt[0].width,gt[0].height);for(let at=0,Ut=gt.length;at<Ut;at++)J=gt[at],S.format!==On?ct!==null?ut?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,ct,J.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Q,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Lt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,J.width,J.height,ct,L,J.data):e.texImage2D(i.TEXTURE_2D,at,Q,J.width,J.height,0,ct,L,J.data)}else if(S.isDataArrayTexture)if(ut){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Q,K.width,K.height,K.depth),Lt)if(S.layerUpdates.size>0){let at=bu(K.width,K.height,S.format,S.type);for(let Ut of S.layerUpdates){let Yt=K.data.subarray(Ut*at/K.data.BYTES_PER_ELEMENT,(Ut+1)*at/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,K.width,K.height,1,ct,L,Yt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,L,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ct,L,K.data);else if(S.isData3DTexture)ut?(pt&&e.texStorage3D(i.TEXTURE_3D,Jt,Q,K.width,K.height,K.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,L,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ct,L,K.data);else if(S.isFramebufferTexture){if(pt)if(ut)e.texStorage2D(i.TEXTURE_2D,Jt,Q,K.width,K.height);else{let at=K.width,Ut=K.height;for(let Yt=0;Yt<Jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Q,at,Ut,0,ct,L,null),at>>=1,Ut>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let at=i.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),K.parentNode!==at){at.appendChild(K),f.add(S),at.onpaint=Ut=>{let Yt=Ut.changedElements;for(let Mt of f)Yt.includes(Mt.image)&&(Mt.needsUpdate=!0)},at.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Yt=i.RGBA,Mt=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Mt,ye,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ut&&pt){let at=kt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Jt,Q,at.width,at.height)}for(let at=0,Ut=gt.length;at<Ut;at++)J=gt[at],ut?Lt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ct,L,J):e.texImage2D(i.TEXTURE_2D,at,Q,ct,L,J);S.generateMipmaps=!1}else if(ut){if(pt){let at=kt(K);e.texStorage2D(i.TEXTURE_2D,Jt,Q,at.width,at.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,L,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,ct,L,K);b(S)&&S.mipmapsAutoUpdate===!0&&v(rt),ft.__version=lt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function nn(I,S,V){if(S.image.length!==6)return;let rt=pe(I,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let lt=n.get(et);if(et.version!==lt.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);let ft=te.getPrimaries(te.workingColorSpace),$=S.colorSpace===Qi?null:te.getPrimaries(S.colorSpace),K=S.colorSpace===Qi||ft===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let Mt=0;Mt<6;Mt++)!ct&&!L?Q[Mt]=M(S.image[Mt],!0,s.maxCubemapSize):Q[Mt]=L?S.image[Mt].image:S.image[Mt],Q[Mt]=Dt(S,Q[Mt]);let J=Q[0],gt=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),pt=E(S.internalFormat,gt,ut,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,Jt=lt.__version===void 0||rt===!0,at=et.dataReady,Ut=y(S,J);le(i.TEXTURE_CUBE_MAP,S);let Yt;if(S.isDepthTexture){if(pt=x(S.format===xi,S.type),Jt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,J.width,J.height,0,gt,ut,null)}else if(ct){Lt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,pt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Yt=Q[Mt].mipmaps;for(let ye=0;ye<Yt.length;ye++){let sn=Yt[ye];S.format!==On?gt!==null?Lt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye,0,0,sn.width,sn.height,gt,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye,pt,sn.width,sn.height,0,sn.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye,0,0,sn.width,sn.height,gt,ut,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye,pt,sn.width,sn.height,0,gt,ut,sn.data)}}}else{if(Yt=S.mipmaps,Lt&&Jt){Yt.length>0&&Ut++;let Mt=kt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,pt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(L){Lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Q[Mt].width,Q[Mt].height,gt,ut,Q[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,Q[Mt].width,Q[Mt].height,0,gt,ut,Q[Mt].data);for(let ye=0;ye<Yt.length;ye++){let as=Yt[ye].image[Mt].image;Lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye+1,0,0,as.width,as.height,gt,ut,as.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye+1,pt,as.width,as.height,0,gt,ut,as.data)}}else{Lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,gt,ut,Q[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,gt,ut,Q[Mt]);for(let ye=0;ye<Yt.length;ye++){let sn=Yt[ye];Lt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye+1,0,0,gt,ut,sn.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ye+1,pt,gt,ut,sn.image[Mt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),lt.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ee(I,S,V,rt,et,lt){let ft=r.convert(V.format,V.colorSpace),$=r.convert(V.type),K=E(V.internalFormat,ft,$,V.normalized,V.colorSpace),ct=n.get(S),L=n.get(V);if(L.__renderTarget=S,!ct.__hasExternalTextures){let Q=Math.max(1,S.width>>lt),J=Math.max(1,S.height>>lt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,K,Q,J,S.depth,0,ft,$,null):e.texImage2D(et,lt,K,Q,J,0,ft,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),dt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,L.__webglTexture,0,be(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,L.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(I,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let rt=S.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,lt=x(S.stencilBuffer,et),ft=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(S),lt,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,I)}else{let rt=S.textures;for(let et=0;et<rt.length;et++){let lt=rt[et],ft=r.convert(lt.format,lt.colorSpace),$=r.convert(lt.type),K=E(lt.internalFormat,ft,$,lt.normalized,lt.colorSpace);dt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(S),K,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(S),K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(I,S,V){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(S.depthTexture);et.__renderTarget=S;let lt=rt?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||lt.width!==S.width||lt.height!==S.height)&&(lt.width=S.width,lt.height=S.height,S.depthTexture.needsUpdate=!0),rt?xt(S.depthTexture,0):mt(S.depthTexture,0);let ft=et.__webglTexture,$=be(S),K=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ct=S.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xi)dt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ft,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ft,0);else if(S.depthTexture.format===xi)dt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,K,ft,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ct,K,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(I){let S=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=rt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)ke(S.__webglFramebuffer[rt],I,rt);else I.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],I,0):ke(S.__webglFramebuffer,I,0);else if(V){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),Gn(S.__webglDepthbuffer[rt],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Gn(S.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(I,S,V){let rt=n.get(I);S!==void 0&&Ee(rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&gn(I)}function _n(I){let S=I.texture,V=n.get(I),rt=n.get(S);I.addEventListener("dispose",D),P(I);let et=I.textures,lt=I.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,o.memory.textures++),lt){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let K=0;K<S.mipmaps.length;K++)V.__webglFramebuffer[$][K]=i.createFramebuffer()}else V.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)V.__webglFramebuffer[$]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ft)for(let $=0,K=et.length;$<K;$++){let ct=n.get(et[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&dt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<et.length;$++){let K=et[$];V.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ct=r.convert(K.format,K.colorSpace),L=r.convert(K.type),Q=E(K.internalFormat,ct,L,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),J=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,V.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Gn(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),le(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Ee(V.__webglFramebuffer[$][K],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Ee(V.__webglFramebuffer[$],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let $=0,K=et.length;$<K;$++){let ct=et[$],L=n.get(ct),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,L.__webglTexture),le(Q,ct),Ee(V.__webglFramebuffer,I,ct,i.COLOR_ATTACHMENT0+$,Q,0),b(ct)&&v(Q)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,rt.__webglTexture),le($,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Ee(V.__webglFramebuffer[K],I,S,i.COLOR_ATTACHMENT0,$,K);else Ee(V.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,$,0);b(S)?v($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&gn(I)}function O(I){let S=I.textures;for(let V=0,rt=S.length;V<rt;V++){let et=S[V];if(b(et)&&et.mipmapsAutoUpdate===!0){let lt=T(I),ft=n.get(et).__webglTexture;e.bindTexture(lt,ft),v(lt),e.unbindTexture()}}}let vn=[];function Se(I){if(I.samples>0){if(dt(I)===!1){let S=I.textures,V=I.width,rt=I.height,et=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(I),$=S.length>1;if($)for(let ct=0;ct<S.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<S.length;ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let L=n.get(S[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,V,rt,0,0,V,rt,et,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&vn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<S.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let L=n.get(S[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Dt(I,S){let V=I.colorSpace,rt=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Ys&&V!==Qi&&(te.getTransfer(V)===fe?(rt!==On||et!==En)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),S}function kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=Y,this.getTextureUnits=j,this.setTextureUnits=ht,this.setTexture2D=mt,this.setTexture2DArray=bt,this.setTexture3D=Rt,this.setTextureCube=xt,this.rebindTextures=xn,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=dt,this.dispose=U}function x2(i,t){function e(n,s=Qi){let r,o=te.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===de)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===On)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===oa||n===aa||n===la||n===ca)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Jl||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ql||n===tc||n===ec||n===nc||n===ic||n===ha||n===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ql||n===tc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nc)return r.COMPRESSED_R11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Mc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===bc||n===ua||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new he({vertexShader:_2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends Si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",d=new Du,m={},M=e.getContextAttributes(),b=null,v=null,T=[],E=[],x=new Pt,y=null,P=null,A=new fn;A.viewport=new Fe;let R=new fn;R.viewport=new Fe;let D=[A,R],N=new Bl,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=T[Z];return mt===void 0&&(mt=new Hr,T[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=T[Z];return mt===void 0&&(mt=new Hr,T[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=T[Z];return mt===void 0&&(mt=new Hr,T[Z]=mt),mt.getHandSpace()};function k(Z){let mt=E.indexOf(Z.inputSource);if(mt===-1)return;let bt=T[mt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",it);for(let Z=0;Z<T.length;Z++){let mt=E[Z];mt!==null&&(E[Z]=null,T[Z].disconnect(mt))}C=null,U=null,d.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(b),p=null,u=null,f=null,s=null,v=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?xi:Xi,Rt=M.stencil?ji:gi);let Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ve(u.textureWidth,u.textureHeight,{format:On,type:En,depthTexture:new pi(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new ve(p.framebufferWidth,p.framebufferHeight,{format:On,type:En,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function it(Z){for(let mt=0;mt<Z.removed.length;mt++){let bt=Z.removed[mt],Rt=E.indexOf(bt);Rt>=0&&(E[Rt]=null,T[Rt].disconnect(bt))}for(let mt=0;mt<Z.added.length;mt++){let bt=Z.added[mt],Rt=E.indexOf(bt);if(Rt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=E.length){E.push(bt),Rt=Ft;break}else if(E[Ft]===null){E[Ft]=bt,Rt=Ft;break}if(Rt===-1)break}let xt=T[Rt];xt&&xt.connect(bt)}}function H(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let mt=Z.near,bt=Z.far;d.texture!==null&&(d.depthNear>0&&(mt=d.depthNear),d.depthFar>0&&(bt=d.depthFar)),N.near=R.near=A.near=mt,N.far=R.far=A.far=bt,(C!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,U=N.far),N.layers.mask=Z.layers.mask|6,A.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Rt=Z.parent,xt=N.cameras;H(N,Rt);for(let Ft=0;Ft<xt.length;Ft++)H(xt[Ft],Rt);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,N,Rt)};function Y(Z,mt,bt){bt===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=zr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let j=null;function ht(Z,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Rt=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Rt=!0);for(let Ot=0;Ot<bt.length;Ot++){let le=bt[Ot],pe=null;if(p!==null)pe=p.getViewport(le);else{let Ve=f.getViewSubImage(u,le);pe=Ve.viewport,Ot===0&&(t.setRenderTargetTextures(v,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(v))}let $t=D[Ot];$t===void 0&&($t=new fn,$t.layers.enable(Ot),$t.viewport=new Fe,D[Ot]=$t),$t.matrix.fromArray(le.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(le.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(pe.x,pe.y,pe.width,pe.height),Ot===0&&(N.matrix.copy($t.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Rt===!0&&N.cameras.push($t)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ot=f.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&d.init(Ot,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<bt.length;Ot++){let le=bt[Ot].camera;if(le){let pe=m[le];pe||(pe=new Go,m[le]=pe);let $t=f.getCameraImage(le);pe.sourceTexture=$t}}}}for(let bt=0;bt<T.length;bt++){let Rt=E[bt],xt=T[bt];Rt!==null&&xt!==void 0&&xt.update(Rt,mt,c||o)}j&&j(Z,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}let wt=new K0;wt.setAnimationLoop(ht),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},M2=new ie,ap=new Vt;ap.set(-1,0,0,0,1,0,0,0,1);function y2(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Mu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,M,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,v)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,M,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Fn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Fn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,v=M.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ap),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,M,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*M,d.scale.value=b*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,M){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let M=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S2(i,t,e,n){let s={},r={};function o(M,b){let v=b.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,b){let v=s[M.id];v===void 0&&(g(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",d));let T=b.program;n.updateUBOMapping(M,T);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let b=i.createBuffer(),v=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],v=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,x=v.length;E<x;E++){let y=v[E];if(Array.isArray(y))for(let P=0,A=y.length;P<A;P++)h(y[P],E,P,T);else h(y,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,v,T){if(u(M,b,v,T)===!0){let E=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let P=0;P<x.length;P++){let A=x[P],R=_(A,!0);f(A,M.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function f(M,b,v){typeof M=="number"||typeof M=="boolean"?b[v]=M:M.isMatrix3?(b[v]=M.elements[0],b[v+1]=M.elements[1],b[v+2]=M.elements[2],b[v+3]=0,b[v+4]=M.elements[3],b[v+5]=M.elements[4],b[v+6]=M.elements[5],b[v+7]=0,b[v+8]=M.elements[6],b[v+9]=M.elements[7],b[v+10]=M.elements[8],b[v+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-v),v):M.toArray(b,v)}function u(M,b,v,T){let E=M.value,x=b+"_"+v;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let y=T[x],P=!1;for(let A=0;A<E.length;A++)p(E[A],y,A)===!0&&(P=!0);return P}return p(E,T,x)}function p(M,b,v){if(b[v]===void 0)return typeof M=="number"||typeof M=="boolean"?b[v]=M:ArrayBuffer.isView(M)?b[v]=M.slice():b[v]=M.clone(),!0;{let T=b[v];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return b[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let b=M.uniforms,v=0,T=16;for(let x=0,y=b.length;x<y;x++){let P=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,R=P.length;A<R;A++){let D=P[A],N=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(b[x])||Array.isArray(D.value),U=v;for(let G=0,it=N.length;G<it;G++){let H=N[G],Y=_(H,C),j=v%T,ht=j%Y.boundary,wt=j+ht;v+=ht,wt!==0&&T-wt<Y.storage&&(v+=T-wt),G===0&&(U=v),v+=Y.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((v-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let E=v%T;return E>0&&(v+=T-E),M.__size=v,M.__cache={},this}function _(M,b){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(M){let b=M.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var b2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function w2(){return Ei===null&&(Ei=new Jn(b2,16,16,Is,de),Ei.name="DFG_LUT",Ei.minFilter=xe,Ei.magFilter=xe,Ei.wrapS=ni,Ei.wrapT=ni,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Ac=class{constructor(t={}){let{canvas:e=y0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=En}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=p,d=new Set([Zl,Yl,ql]),m=new Set([En,gi,$r,ji,Vl,Wl]),M=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],y=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,D=null,N=null,C=null,U=null;this._outputColorSpace=Ke;let k=0,G=0,it=null,H=-1,Y=null,j=new Fe,ht=new Fe,wt=null,Z=new It(0),mt=0,bt=e.width,Rt=e.height,xt=1,Ft=null,Me=null,Ot=new Fe(0,0,bt,Rt),le=new Fe(0,0,bt,Rt),pe=!1,$t=new bs,Ve=new wl,Oe=!1,nn=!1,Ee=new ie,Gn=new z,ke=new Fe,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xn=!1;function _n(){return it===null?xt:1}let O=n;function vn(w,F){return e.getContext(w,F)}let Se,be,dt,Ie,Dt,kt,I,S,V,rt,et,lt,ft,$,K,ct,L,Q,J,gt,ut,pt,Lt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),O===null){let F="webgl2";if(O=vn(F,w),O===null)throw vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht("WebGLRenderer: "+w.message),w}function Jt(){Se=new U_(O),Se.init(),ut=new x2(O,Se),be=new w_(O,Se,t,ut),dt=new m2(O,Se),be.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),N=O.createFramebuffer(),C=O.createFramebuffer(),U=O.createFramebuffer(),Ie=new B_(O),Dt=new e2,kt=new g2(O,Se,dt,Dt,be,ut,Ie),I=new N_(A),S=new zg(O),pt=new S_(O,S),V=new F_(O,S,Ie,pt),rt=new z_(O,V,S,pt,Ie),Q=new k_(O,be,kt),K=new T_(Dt),et=new t2(A,I,Se,be,pt,K),lt=new y2(A,Dt),ft=new i2,$=new c2(Se),L=new y_(A,I,dt,rt,g,l),ct=new p2(A,rt,be),Lt=new S2(O,Ie,be,dt),J=new b_(O,Se,Ie),gt=new O_(O,Se,Ie),Ie.programs=et.programs,A.capabilities=be,A.extensions=Se,A.properties=Dt,A.renderLists=ft,A.shadowMap=ct,A.state=dt,A.info=Ie}_!==En&&(P=new H_(_,e.width,e.height,a,s,r));let at=new Lu(A,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(w){w!==void 0&&(xt=w,this.setSize(bt,Rt,!1))},this.getSize=function(w){return w.set(bt,Rt)},this.setSize=function(w,F,q=!0){if(at.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=w,Rt=F,e.width=Math.floor(w*xt),e.height=Math.floor(F*xt),q===!0&&(e.style.width=w+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(bt*xt,Rt*xt).floor()},this.setDrawingBufferSize=function(w,F,q){bt=w,Rt=F,xt=q,e.width=Math.floor(w*q),e.height=Math.floor(F*q),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===En){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Ot)},this.setViewport=function(w,F,q,W){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,F,q,W),dt.viewport(j.copy(Ot).multiplyScalar(_n()).round())},this.getScissor=function(w){return w.copy(le)},this.setScissor=function(w,F,q,W){w.isVector4?le.set(w.x,w.y,w.z,w.w):le.set(w,F,q,W),dt.scissor(ht.copy(le).multiplyScalar(_n()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(w){dt.setScissorTest(pe=w)},this.setOpaqueSort=function(w){Ft=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,q=!0){let W=0;if(w){let X=!1;if(it!==null){let vt=it.texture.format;X=d.has(vt)}if(X){let vt=it.texture.type,Tt=m.has(vt),_t=L.getClearColor(),St=L.getClearAlpha(),Ct=_t.r,Wt=_t.g,se=_t.b;Tt?(M[0]=Ct,M[1]=Wt,M[2]=se,M[3]=St,O.clearBufferuiv(O.COLOR,0,M)):(b[0]=Ct,b[1]=Wt,b[2]=se,b[3]=St,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}F&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),L.dispose(),ft.dispose(),$.dispose(),kt.dispose(),Dt.dispose(),I.dispose(),rt.dispose(),V.dispose(),pt.dispose(),Lt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",wf),at.removeEventListener("sessionend",Tf),Ns.stop()};function Ut(w){w.preventDefault(),gu("WebGLRenderer: Context Lost."),R=!0}function Yt(){gu("WebGLRenderer: Context Restored."),R=!1;let w=Ie.autoReset,F=ct.enabled,q=ct.autoUpdate,W=ct.needsUpdate,X=ct.type;Jt(),Ie.autoReset=w,ct.enabled=F,ct.autoUpdate=q,ct.needsUpdate=W,ct.type=X}function Mt(w){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ye(w){let F=w.target;F.removeEventListener("dispose",ye),sn(F)}function sn(w){as(w),Dt.remove(w)}function as(w){let F=Dt.get(w).programs;F!==void 0&&(F.forEach(function(q){et.releaseProgram(q)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,q,W,X,vt){F===null&&(F=gn);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=Mm(w,F,q,W,X);dt.setMaterial(W,Tt);let St=q.index,Ct=1;if(W.wireframe===!0){if(St=V.getWireframeAttribute(q),St===void 0)return;Ct=2}let Wt=q.drawRange,se=q.attributes.position,Et=Wt.start*Ct,re=(Wt.start+Wt.count)*Ct;vt!==null&&(Et=Math.max(Et,vt.start*Ct),re=Math.min(re,(vt.start+vt.count)*Ct)),St!==null?(Et=Math.max(Et,0),re=Math.min(re,St.count)):se!=null&&(Et=Math.max(Et,0),re=Math.min(re,se.count));let Ye=re-Et;if(Ye<0||Ye===1/0)return;pt.setup(X,W,_t,q,St);let Ce,Ae=J;if(St!==null&&(Ce=S.get(St),Ae=gt,Ae.setIndex(Ce)),X.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*_n()),Ae.setMode(O.LINES)):Ae.setMode(O.TRIANGLES);else if(X.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),dt.setLineWidth(Mn*_n()),X.isLineSegments?Ae.setMode(O.LINES):X.isLineLoop?Ae.setMode(O.LINE_LOOP):Ae.setMode(O.LINE_STRIP)}else X.isPoints?Ae.setMode(O.POINTS):X.isSprite&&Ae.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Mn=X._multiDrawStarts,At=X._multiDrawCounts,In=X._multiDrawCount,me=St?S.get(St).bytesPerElement:1,Us=Dt.get(W).currentProgram.getUniforms();for(let yn=0;yn<In;yn++)Us.setValue(O,"_gl_DrawID",yn),Ae.render(Mn[yn]/me,At[yn])}else if(X.isInstancedMesh)Ae.renderInstances(Et,Ye,X.count);else if(q.isInstancedBufferGeometry){let Mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,Mn);Ae.renderInstances(Et,Ye,At)}else Ae.render(Et,Ye)};function bf(w,F,q,W){D!==null&&w.isNodeMaterial&&D.setObject(W,w),Oe===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===dn&&w.forceSinglePass===!1?(w.side=Fn,w.needsUpdate=!0,ho(w,F,W),w.side=Ps,w.needsUpdate=!0,ho(w,F,W),w.side=dn):ho(w,F,W)}this.compile=function(w,F,q=null){q===null&&(q=w),D!==null&&D.renderStart(w,F,q),E=$.get(q),E.init(F),y.push(E),q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),nn=this.localClippingEnabled,Oe=K.init(this.clippingPlanes,nn),Oe===!0&&K.setGlobalState(this.clippingPlanes,F),D!==null&&ct.render(E.state.shadowsArray,q,F);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let _t=vt[Tt];bf(_t,q,F,X),W.add(_t)}else bf(vt,q,F,X),W.add(vt)}),E=y.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(w,F,q=null){let W=this.compile(w,F,q);return new Promise(X=>{function vt(){if(W.forEach(function(Tt){let St=Dt.get(Tt).currentProgram;(St===void 0||St.isReady())&&W.delete(Tt)}),W.size===0){X(w);return}setTimeout(vt,10)}Se.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let rh=null;function _m(w){rh&&rh(w)}function wf(){Ns.stop()}function Tf(){Ns.start()}let Ns=new K0;Ns.setAnimationLoop(_m),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(w){rh=w,at.setAnimationLoop(w),w===null?Ns.stop():Ns.start()},at.addEventListener("sessionstart",wf),at.addEventListener("sessionend",Tf),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(w,F);let q=at.enabled===!0&&at.isPresenting===!0,W=P!==null&&(it===null||q)&&P.begin(A,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,F,it),E=$.get(w,y.length),E.init(F),E.state.textureUnits=kt.getTextureUnits(),y.push(E),Ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ve.setFromArrayCamera(F):$t.setFromProjectionMatrix(Ee,ii,F.reversedDepth),nn=this.localClippingEnabled,Oe=K.init(this.clippingPlanes,nn),T=ft.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&oh(Tt,F,-1/0,A.sortObjects)}oh(w,F,0,A.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Ft,Me),xn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,xn&&L.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&K.beginShadows();let X=E.state.shadowsArray;if(ct.render(X,w,F),Oe===!0&&K.endShadows(),(W&&P.hasRenderPass())===!1){let Tt=T.opaque,_t=T.transmissive;if(E.setupLights(),F.isArrayCamera){let St=F.cameras;if(_t.length>0)for(let Ct=0,Wt=St.length;Ct<Wt;Ct++){let se=St[Ct];Af(Tt,_t,w,se)}xn&&L.render(w);for(let Ct=0,Wt=St.length;Ct<Wt;Ct++){let se=St[Ct];Ef(T,w,se,se.viewport)}}else _t.length>0&&Af(Tt,_t,w,F),xn&&L.render(w),Ef(T,w,F)}it!==null&&G===0&&(kt.updateMultisampleRenderTarget(it),kt.updateRenderTargetMipmap(it)),W&&P.end(A),w.isScene===!0&&w.onAfterRender(A,w,F),pt.resetDefaultState(),H=-1,Y=null,y.pop(),y.length>0?(E=y[y.length-1],kt.setTextureUnits(E.state.textureUnits),Oe===!0&&K.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function oh(w,F,q,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Tt=F.isArrayCamera?Ve:$t;if(!w.frustumCulled||w.intersectsFrustum(Tt)){W&&ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ee);let _t=rt.update(w),St=w.material;St.visible&&T.push(w,_t,St,q,ke.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Tt=F.isArrayCamera?Ve:$t;if(!w.frustumCulled||w.intersectsFrustum(Tt)){let _t=rt.update(w),St=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ke.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ke.copy(_t.boundingSphere.center)),ke.applyMatrix4(w.matrixWorld).applyMatrix4(Ee)),Array.isArray(St)){let Ct=_t.groups;for(let Wt=0,se=Ct.length;Wt<se;Wt++){let Et=Ct[Wt],re=St[Et.materialIndex];re&&re.visible&&T.push(w,_t,re,q,ke.z,Et,F)}}else St.visible&&T.push(w,_t,St,q,ke.z,null,F)}}}let vt=w.children;for(let Tt=0,_t=vt.length;Tt<_t;Tt++)oh(vt[Tt],F,q,W)}function Ef(w,F,q,W){let{opaque:X,transmissive:vt,transparent:Tt}=w;E.setupLightsView(q),Oe===!0&&K.setGlobalState(A.clippingPlanes,q),W&&dt.viewport(j.copy(W)),X.length>0&&Oa(X,F,q),vt.length>0&&Oa(vt,F,q),Tt.length>0&&Oa(Tt,F,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Af(w,F,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Et=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new ve(1,1,{generateMipmaps:!0,type:Et?de:En,minFilter:ri,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let vt=E.state.transmissionRenderTarget[W.id],Tt=W.viewport||j;vt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),St=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(Z),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),xn&&L.render(q);let Wt=A.toneMapping;A.toneMapping=jn;let se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Oe===!0&&K.setGlobalState(A.clippingPlanes,W),Oa(w,q,W),kt.updateMultisampleRenderTarget(vt),kt.updateRenderTargetMipmap(vt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let re=0,Ye=F.length;re<Ye;re++){let Ce=F[re],{object:Ae,geometry:Mn,material:At,group:In}=Ce;if(At.side===dn&&Ae.layers.test(W.layers)){let me=At.side;At.side=Fn,At.needsUpdate=!0,Rf(Ae,q,W,Mn,At,In),At.side=me,At.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(vt),kt.updateRenderTargetMipmap(vt))}A.setRenderTarget(_t,St,Ct),A.setClearColor(Z,mt),se!==void 0&&(W.viewport=se),A.toneMapping=Wt}function Oa(w,F,q){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,vt=w.length;X<vt;X++){let Tt=w[X],{object:_t,geometry:St,group:Ct}=Tt,Wt=Tt.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),_t.layers.test(q.layers)&&Rf(_t,F,q,St,Wt,Ct)}}function Rf(w,F,q,W,X,vt){D!==null&&X.isNodeMaterial&&D.setObject(w,X),w.onBeforeRender(A,F,q,W,X,vt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(A,F,q,W,w,vt),X.transparent===!0&&X.side===dn&&X.forceSinglePass===!1?(X.side=Fn,X.needsUpdate=!0,A.renderBufferDirect(q,F,W,X,w,vt),X.side=Ps,X.needsUpdate=!0,A.renderBufferDirect(q,F,W,X,w,vt),X.side=dn):A.renderBufferDirect(q,F,W,X,w,vt),w.onAfterRender(A,F,q,W,X,vt)}function Cf(w){let F=0;for(let q of w)q.texture!==null&&F++;return F}function ho(w,F,q){F.isScene!==!0&&(F=gn);let W=Dt.get(w),X=E.state.lights,vt=E.state.shadowsArray,Tt=X.state.version,_t=et.getParameters(w,X.state,vt,F,q,E.state.lightProbeGridArray),St=et.getProgramCacheKey(_t),Ct=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=I.get(w.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",ye),Ct=new Map,W.programs=Ct,W.programVariants=new Map);let se=Ct.get(St);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===Tt)return If(w,_t),se}else _t.uniforms=et.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,q,_t),w.onBeforeCompile(_t,A),se=et.acquireProgram(_t,St),Ct.set(St,se),W.uniforms=_t.uniforms;let Et=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=K.uniform),If(w,_t),W.needsLights=Sm(w),W.lightsStateVersion=Tt,W.needsLights&&(Et.ambientLightColor.value=X.state.ambient,Et.lightProbe.value=X.state.probe,Et.sunLights.value=X.state.sun,Et.sunLightShadows.value=X.state.sunShadow,Et.directionalLights.value=X.state.directional,Et.directionalLightShadows.value=X.state.directionalShadow,Et.spotLights.value=X.state.spot,Et.spotLightShadows.value=X.state.spotShadow,Et.rectAreaLights.value=X.state.rectArea,Et.ltc_1.value=X.state.rectAreaLTC1,Et.ltc_2.value=X.state.rectAreaLTC2,Et.pointLights.value=X.state.point,Et.pointLightShadows.value=X.state.pointShadow,Et.hemisphereLights.value=X.state.hemi,Et.sunShadowMatrix.value=X.state.sunShadowMatrix,Et.sunShadowCascade.value=X.state.sunShadowCascade,Et.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Et.spotLightMatrix.value=X.state.spotLightMatrix,Et.spotLightMap.value=X.state.spotLightMap,Et.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Cf(E.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function vm(w,F,q,W,X){let vt=Dt.get(w),Tt=vt.currentProgram.id+","+W+","+X,_t=vt.programVariants.get(Tt);return _t===void 0?(_t=ho(w,F,q),vt.programVariants.set(Tt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=X),_t}function Pf(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Kr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function If(w,F){let q=Dt.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Mm(w,F,q,W,X){F.isScene!==!0&&(F=gn),kt.resetTextureUnits();let vt=F.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,_t=it===null?A.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:te.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ct=I.get(W.envMap||Tt,St),Wt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Et=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,Ye=!!q.morphAttributes.color,Ce=jn;W.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ce=A.toneMapping);let Ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mn=Ae!==void 0?Ae.length:0,At=Dt.get(W),In=E.state.lights;if(Oe===!0&&(nn===!0||w!==Y)){let Be=w===Y&&W.id===H;K.setState(W,w,Be)}let me=!1,Us=!1;W.version===At.__version?At.needsLights&&At.lightsStateVersion!==In.state.version||X.isBatchedMesh&&At.batching===!1||!X.isBatchedMesh&&At.batching===!0||X.isBatchedMesh&&At.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&At.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&At.instancing===!1||!X.isInstancedMesh&&At.instancing===!0||X.isSkinnedMesh&&At.skinning===!1||!X.isSkinnedMesh&&At.skinning===!0||X.isInstancedMesh&&At.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&At.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&At.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&At.instancingMorph===!1&&X.morphTexture!==null||At.envMap!==Ct||W.fog===!0&&At.fog!==vt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==Wt||At.vertexTangents!==se||At.morphTargets!==Et||At.morphNormals!==re||At.morphColors!==Ye||At.morphTargetsCount!==Mn||At.numLightProbeGrids!==Cf(E.state.lightProbeGridArray)?me=!0:(At.outputColorSpace!==_t||At.toneMapping!==Ce)&&(Us=!0):(me=!0,At.__version=W.version);let yn=At.currentProgram;(me===!0||Us===!0)&&(yn=Us===!0?vm(W,F,X,_t,Ce):ho(W,F,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,yn,At));let Ba=!1,ls=!1,Fs=!1,ce=yn.getUniforms(),un=At.uniforms;if(dt.useProgram(yn.program)&&(Ba=!0,ls=!0,Fs=!0),W.id!==H&&(H=W.id,ls=!0),Ba||Y!==w){dt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ce.setValue(O,"projectionMatrix",w.projectionMatrix),ce.setValue(O,"viewMatrix",w.matrixWorldInverse);let rn=ce.map.cameraPosition;rn!==void 0&&rn.setValue(O,Gn.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&ce.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),Y!==w&&(Y=w,ls=!0,Fs=!0)}if(At.needsLights&&(In.state.sunShadowMap.length>0&&ce.setValue(O,"sunShadowMap",In.state.sunShadowMap,kt),In.state.directionalShadowMap.length>0&&ce.setValue(O,"directionalShadowMap",In.state.directionalShadowMap,kt),In.state.spotShadowMap.length>0&&ce.setValue(O,"spotShadowMap",In.state.spotShadowMap,kt),In.state.pointShadowMap.length>0&&ce.setValue(O,"pointShadowMap",In.state.pointShadowMap,kt)),X.isSkinnedMesh){ce.setOptional(O,X,"bindMatrix"),ce.setOptional(O,X,"bindMatrixInverse");let Be=X.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ce.setValue(O,"boneTexture",Be.boneTexture,kt))}X.isBatchedMesh&&(ce.setOptional(O,X,"batchingTexture"),ce.setValue(O,"batchingTexture",X._matricesTexture,kt),ce.setOptional(O,X,"batchingIdTexture"),ce.setValue(O,"batchingIdTexture",X._indirectTexture,kt),ce.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(O,"batchingColorTexture",X._colorsTexture,kt));let li=q.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Q.update(X,q,yn),(ls||At.receiveShadow!==X.receiveShadow)&&(At.receiveShadow=X.receiveShadow,ce.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(un.envMapIntensity.value=F.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=w2()),ls){if(ce.setValue(O,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&ym(un,Fs),vt&&W.fog===!0&&lt.refreshFogUniforms(un,vt),lt.refreshMaterialUniforms(un,W,xt,Rt,E.state.transmissionRenderTarget[w.id]),At.needsLights&&At.numLightProbeGrids>0){let Be=v,rn=0;for(let Di of E.state.lightProbeGridArray)Di.texture!==null&&(Be.textures[rn]=Di.texture,Be.min[rn]=Di.boundingBox.min,Be.max[rn]=Di.boundingBox.max,Be.resolution[rn]=Di.resolution,rn++);for(let Di in Be)Be[Di].length=rn;un.probesSH.value=Be.textures,un.probesMin.value=Be.min,un.probesMax.value=Be.max,un.probesResolution.value=Be.resolution}Kr.upload(O,Pf(At),un,kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kr.upload(O,Pf(At),un,kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(O,"center",X.center),ce.setValue(O,"modelViewMatrix",X.modelViewMatrix),ce.setValue(O,"normalMatrix",X.normalMatrix),ce.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Be=W.uniformsGroups;for(let rn=0,Di=Be.length;rn<Di;rn++){let Lf=Be[rn];Lt.update(Lf,yn),Lt.bind(Lf,yn)}}return yn}function ym(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Sm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,F,q){let W=Dt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Dt.get(w.texture).__webglTexture=F,Dt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let q=Dt.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){it=w,k=F,G=q;let W=null,X=!1,vt=!1;if(w){let _t=Dt.get(w);if(_t.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,_t.__webglFramebuffer),j.copy(w.viewport),ht.copy(w.scissor),wt=w.scissorTest,dt.viewport(j),dt.scissor(ht),dt.setScissorTest(wt),H=-1;return}else if(_t.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(_t.__hasExternalTextures)kt.rebindTextures(w,Dt.get(w.texture).__webglTexture,Dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Wt=w.depthTexture;if(_t.__boundDepthTexture!==Wt){if(Wt!==null&&Dt.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let St=w.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(vt=!0);let Ct=Dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[F])?W=Ct[F][q]:W=Ct[F],X=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?W=Dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?W=Ct[q]:W=Ct,j.copy(w.viewport),ht.copy(w.scissor),wt=w.scissorTest}else j.copy(Ot).multiplyScalar(xt).floor(),ht.copy(le).multiplyScalar(xt).floor(),wt=pe;if(q!==0&&(W=N),dt.bindFramebuffer(O.FRAMEBUFFER,W)&&dt.drawBuffers(w,W),dt.viewport(j),dt.scissor(ht),dt.setScissorTest(wt),X){let _t=Dt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,q)}else if(vt){let _t=F;for(let St=0;St<w.textures.length;St++){let Ct=Dt.get(w.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,Ct.__webglTexture,q,_t)}}else if(w!==null&&q!==0){let _t=Dt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,q)}H=-1};function Df(w){let F=Dt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=be.textureFormatReadable(w.format),F.__typeReadable=be.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,q,W,X,vt,Tt,_t=0){if(!(w&&w.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt],Array.isArray(St)&&(St=St[0])),St){dt.bindFramebuffer(O.FRAMEBUFFER,St);try{let Ct=w.textures[_t],Wt=Ct.format,se=Ct.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Et=Df(Ct);if(Et.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&q>=0&&q<=w.height-X&&O.readPixels(F,q,W,X,ut.convert(Wt),ut.convert(se),vt)}finally{let Ct=it!==null?Dt.get(it).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,W,X,vt,Tt,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt],Array.isArray(St)&&(St=St[0])),St)if(F>=0&&F<=w.width-W&&q>=0&&q<=w.height-X){dt.bindFramebuffer(O.FRAMEBUFFER,St);let Ct=w.textures[_t],Wt=Ct.format,se=Ct.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+_t);let Et=Df(Ct);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.bufferData(O.PIXEL_PACK_BUFFER,vt.byteLength,O.STREAM_READ),O.readPixels(F,q,W,X,ut.convert(Wt),ut.convert(se),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ye=it!==null?Dt.get(it).__webglFramebuffer:null;dt.bindFramebuffer(O.FRAMEBUFFER,Ye);let Ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await b0(O,Ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,vt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(re),O.deleteSync(Ce),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,q=0){let W=Math.pow(2,-q),X=Math.floor(w.image.width*W),vt=Math.floor(w.image.height*W),Tt=F!==null?F.x:0,_t=F!==null?F.y:0;kt.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Tt,_t,X,vt),dt.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,W=null,X=0,vt=0){let Tt,_t,St,Ct,Wt,se,Et,re,Ye,Ce=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(q!==null)Tt=q.max.x-q.min.x,_t=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,Wt=q.min.y,se=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-X);Tt=Math.floor(Ce.width*ce),_t=Math.floor(Ce.height*ce),w.isDataArrayTexture?St=Ce.depth:w.isData3DTexture?St=Math.floor(Ce.depth*ce):St=1,Ct=0,Wt=0,se=0}W!==null?(Et=W.x,re=W.y,Ye=W.z):(Et=0,re=0,Ye=0);let Ae=ut.convert(F.format),Mn=ut.convert(F.type),At;F.isData3DTexture?(kt.setTexture3D(F,0),At=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(kt.setTexture2DArray(F,0),At=O.TEXTURE_2D_ARRAY):(kt.setTexture2D(F,0),At=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let In=dt.getParameter(O.UNPACK_ROW_LENGTH),me=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=dt.getParameter(O.UNPACK_SKIP_PIXELS),yn=dt.getParameter(O.UNPACK_SKIP_ROWS),Ba=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),dt.pixelStorei(O.UNPACK_SKIP_ROWS,Wt),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,se);let ls=w.isDataArrayTexture||w.isData3DTexture,Fs=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let ce=Dt.get(w),un=Dt.get(F),li=Dt.get(ce.__renderTarget),Be=Dt.get(un.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,li.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let rn=0;rn<St;rn++)ls&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(w).__webglTexture,X,se+rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,vt,Ye+rn)),O.blitFramebuffer(Ct,Wt,Ct+Tt,Wt+_t,Et,re,Et+Tt,re+_t,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Dt.has(w)){let ce=Dt.get(w),un=Dt.get(F);dt.bindFramebuffer(O.READ_FRAMEBUFFER,C),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let li=0;li<St;li++)ls?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ce.__webglTexture,X,se+li):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ce.__webglTexture,X),Fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,vt,Ye+li):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,vt),X!==0?O.blitFramebuffer(Ct,Wt,Ct+Tt,Wt+_t,Et,re,Et+Tt,re+_t,O.COLOR_BUFFER_BIT,O.NEAREST):Fs?O.copyTexSubImage3D(At,vt,Et,re,Ye+li,Ct,Wt,Tt,_t):O.copyTexSubImage2D(At,vt,Et,re,Ct,Wt,Tt,_t);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fs?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(At,vt,Et,re,Ye,Tt,_t,St,Ae,Mn,Ce.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(At,vt,Et,re,Ye,Tt,_t,St,Ae,Ce.data):O.texSubImage3D(At,vt,Et,re,Ye,Tt,_t,St,Ae,Mn,Ce):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,vt,Et,re,Tt,_t,Ae,Mn,Ce.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,vt,Et,re,Ce.width,Ce.height,Ae,Ce.data):O.texSubImage2D(O.TEXTURE_2D,vt,Et,re,Tt,_t,Ae,Mn,Ce);dt.pixelStorei(O.UNPACK_ROW_LENGTH,In),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),dt.pixelStorei(O.UNPACK_SKIP_ROWS,yn),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ba),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(At),dt.unbindTexture()},this.initRenderTarget=function(w){Dt.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){k=0,G=0,it=null,dt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};function oi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=lp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][u]);let g=lp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function lp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new je(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ir=new Ne,sr=[],xa=[],Nu=new Un({vertexColors:!0,roughness:.78,metalness:.12}),cp=new Un({vertexColors:!0,roughness:.36,metalness:.8});function He(i,t,e=0,n=0,s=0,r=0,o=0,a=0){let l=i.index?i.toNonIndexed():i.clone();r&&l.rotateX(r),o&&l.rotateY(o),a&&l.rotateZ(a),(e||n||s)&&l.translate(e,n,s);let c=new It(t),h=l.attributes.position.count,f=new Float32Array(h*3);for(let u=0;u<h;u++)f[u*3]=c.r,f[u*3+1]=c.g,f[u*3+2]=c.b;return l.setAttribute("color",new je(f,3)),l}function T2(i){let t=new Ne;t.position.set(...i.hinge),t.rotation.z=i.closedYaw;let e=i.style==="lacquer"?7217176:i.style==="bamboo"?8283716:5652266,n=i.style==="lacquer"?1709332:3877404,s=[He(new jt(i.w,.075,i.h),e,i.w/2,0,i.h/2)];for(let l of[.22,.5,.78])s.push(He(new jt(i.w*.94,.105,.09),n,i.w/2,0,i.h*l));if(i.style==="bamboo")for(let l=1;l<=5;l++)s.push(He(new jt(.035,.09,i.h*.92),n,i.w*l/6,0,i.h/2));let r=new Zt(oi(s,!1),Nu);r.castShadow=!0,r.receiveShadow=!0,t.add(r);let o=[He(new $s(.055,.014,6,10),12097096,i.w*.82,-.06,i.h*.48,Math.PI/2),He(new $s(.055,.014,6,10),12097096,i.w*.82,.06,i.h*.48,Math.PI/2)],a=new Zt(oi(o,!1),cp);return t.add(a),t}function E2(i){let t=new Ne;t.position.set(...i.pos),t.rotation.z=i.yaw;let e=i.loot==="silk",n=e?10191442:2234646,s=8134680,r=.045,o=i.h*.76,a=o*.55,l=[He(new jt(i.w,i.d,r),n,0,0,r/2),He(new jt(i.w,r,o),n,0,-i.d/2+r/2,o/2),He(new jt(i.w,r,o),n,0,i.d/2-r/2,o/2),He(new jt(r,i.d-r,o),n,-i.w/2+r/2,0,o/2),He(new jt(r,i.d-r,o),n,i.w/2-r/2,0,o/2)],c=[He(new jt(.12,.03,.12),12754506,0,-i.d/2-.01,o*.85)];if(i.loot==="jade")c.push(He(new $s(.14,.055,8,14),5817482,-.18,0,a)),c.push(He(new jt(.36,.05,.025),13149262,.16,.02,a,0,0,.2));else if(i.loot==="sword")c.push(He(new jt(.96,.065,.025),13149262,.06,0,a)),l.push(He(new jt(.2,.045,.045),s,-.46,0,a)),c.push(He(new jt(.05,.15,.04),5817482,-.36,0,a));else if(i.loot==="silk")for(let p=0;p<3;p++)l.push(He(new Ge(.065,.065,.42,8),p%2?s:13212754,0,(p-1)*.12,a,0,0,Math.PI/2));else i.loot==="oracle"?(l.push(He(new jt(.28,.2,.04),12756588,-.1,0,a)),l.push(He(new jt(.16,.14,.05),s,.16,0,a))):(c.push(He(new jt(.22,.09,.08),13149262,-.14,0,a)),l.push(He(new jt(.28,.22,.05),12428398,.16,0,a)));let h=new Zt(oi(l,!1),Nu);h.castShadow=!0,h.receiveShadow=!0,t.add(h),t.add(new Zt(oi(c,!1),cp));let f=new Ne;f.position.set(0,i.d/2,o);let u=new Zt(He(new jt(i.w+.03,i.d+.03,i.h*.24),e?n:s,0,-i.d/2,i.h*.12),Nu);return u.castShadow=!0,u.receiveShadow=!0,f.add(u),t.add(f),{root:t,lidPivot:f}}function hp(i){sr.length=0,xa.length=0,ir.clear();for(let t of id){let e=T2(t);ir.add(e),sr.push({cfg:t,pivot:e,open:!1,angle:t.closedYaw})}for(let t of sd){let{root:e,lidPivot:n}=E2(t);ir.add(e),xa.push({cfg:t,root:e,lidPivot:n,open:!1,angle:0})}i.add(ir)}function up(i){let t=Math.min(1,i*7.5);for(let e of sr){let n=e.open?e.cfg.openYaw:e.cfg.closedYaw;e.angle+=(n-e.angle)*t,e.pivot.rotation.z=e.angle}for(let e of xa){let n=e.open?1.55:0;e.angle+=(n-e.angle)*t,e.lidPivot.rotation.x=e.angle}}function fp(i){let t=i.cfg.closedYaw;return[i.cfg.hinge[0]+Math.cos(t)*(i.cfg.w*.5),i.cfg.hinge[1]+Math.sin(t)*(i.cfg.w*.5),i.cfg.hinge[2]+1]}function Uu(i,t,e){let n=null,s=2.65;for(let r of xa){let o=Math.hypot(i-r.cfg.pos[0],t-r.cfg.pos[1],e-1.2-r.cfg.pos[2]);o<s&&(s=o,n={kind:"chest",item:r,dist:o})}for(let r of sr){let[o,a,l]=fp(r),c=Math.hypot(i-o,t-a,e-.8-l);c<s&&(s=c,n={kind:"door",item:r,dist:c})}return n}function dp(i,t,e){for(let n of sr){if(n.open)continue;let[s,r,o]=fp(n);if(Math.hypot(i-s,t-r)<1.55&&Math.abs(e-1-o)<1.6)return n.open=!0,n.cfg.label}return null}function pp(i,t,e){let n=Uu(i,t,e);return n?(n.item.open=!n.item.open,n.kind==="chest"?{kind:"chest",open:n.item.open,text:n.item.open?n.item.cfg.discovery:`Closed ${n.item.cfg.label}`}:{kind:"door",open:n.item.open,text:`${n.item.open?"Opened":"Closed"} ${n.item.cfg.label}`}):null}function mp(i,t=!0,e=!1){let n=sr.find(s=>s.cfg.id===i);return n?(n.open=t,e&&(n.angle=t?n.cfg.openYaw:n.cfg.closedYaw,n.pivot.rotation.z=n.angle),!0):!1}function gp(i=!0,t=!1){for(let e of sr)e.open=i,t&&(e.angle=i?e.cfg.openYaw:e.cfg.closedYaw,e.pivot.rotation.z=e.angle)}function xp(i,t=!0,e=!1){let n=xa.find(s=>s.cfg.id===i);return n?(n.open=t,e&&(n.angle=t?1.55:0,n.lidPivot.rotation.x=n.angle),!0):!1}var _p=globalThis.fetch.bind(globalThis);function A2(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}globalThis.fetch=async(i,t)=>{let e=i instanceof Request?i.url:String(i);if(!/\.bin(\.gz)?$/.test(e))return _p(i,t);let n=await _p(e+".txt",t);return n.ok?new Response(A2((await n.text()).trim())):n};var Pc=class extends Wo{constructor(t){super(t),this.type=de}parse(t){let o=function(y,P){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(P||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(P||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(P||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(P||""))}},f=function(y,P,A){P=P||1024;let D=y.pos,N=-1,C=0,U="",k=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));for(;0>(N=k.indexOf(`
`))&&C<P&&D<y.byteLength;)U+=k,C+=k.length,D+=128,k=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));return-1<N?(A!==!1&&(y.pos+=C+N+1),U+k.slice(0,N)):!1},u=function(y){let P=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,k;for((y.pos>=y.byteLength||!(U=f(y)))&&o(1,"no header found"),(k=U.match(P))||o(3,"bad initial token"),C.valid|=1,C.programtype=k[1],C.string+=U+`
`;U=f(y),U!==!1;){if(C.string+=U+`
`,U.charAt(0)==="#"){C.comments+=U+`
`;continue}if((k=U.match(A))&&(C.gamma=parseFloat(k[1])),(k=U.match(R))&&(C.exposure=parseFloat(k[1])),(k=U.match(D))&&(C.valid|=2,C.format=k[1]),(k=U.match(N))&&(C.valid|=4,C.height=parseInt(k[1],10),C.width=parseInt(k[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||o(3,"missing format specifier"),C.valid&4||o(3,"missing image size specifier"),C},p=function(y,P,A){let R=P;if(R<8||R>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);R!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*P*A);D.length||o(4,"unable to allocate buffer space");let N=0,C=0,U=4*R,k=new Uint8Array(4),G=new Uint8Array(U),it=A;for(;it>0&&C<y.byteLength;){C+4>y.byteLength&&o(1),k[0]=y[C++],k[1]=y[C++],k[2]=y[C++],k[3]=y[C++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=R)&&o(3,"bad rgbe scanline format");let H=0,Y;for(;H<U&&C<y.byteLength;){Y=y[C++];let ht=Y>128;if(ht&&(Y-=128),(Y===0||H+Y>U)&&o(3,"bad scanline data"),ht){let wt=y[C++];for(let Z=0;Z<Y;Z++)G[H++]=wt}else G.set(y.subarray(C,C+Y),H),H+=Y,C+=Y}let j=R;for(let ht=0;ht<j;ht++){let wt=0;D[N]=G[ht+wt],wt+=R,D[N+1]=G[ht+wt],wt+=R,D[N+2]=G[ht+wt],wt+=R,D[N+3]=G[ht+wt],N+=4}it--}return D},g=function(y,P,A,R){let D=y[P+3],N=Math.pow(2,D-128)/255;A[R+0]=y[P+0]*N,A[R+1]=y[P+1]*N,A[R+2]=y[P+2]*N,A[R+3]=1},_=function(y,P,A,R){let D=y[P+3],N=Math.pow(2,D-128)/255;A[R+0]=Yi.toHalfFloat(Math.min(y[P+0]*N,65504)),A[R+1]=Yi.toHalfFloat(Math.min(y[P+1]*N,65504)),A[R+2]=Yi.toHalfFloat(Math.min(y[P+2]*N,65504)),A[R+3]=Yi.toHalfFloat(1)},d=new Uint8Array(t);d.pos=0;let m=u(d),M=m.width,b=m.height,v=p(d.subarray(d.pos),M,b),T,E,x;switch(this.type){case hn:x=v.length/4;let y=new Float32Array(x*4);for(let A=0;A<x;A++)g(v,A*4,y,A*4);T=y,E=hn;break;case de:x=v.length/4;let P=new Uint16Array(x*4);for(let A=0;A<x;A++)_(v,A*4,P,A*4);T=P,E=de;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:b,data:T,header:m.string,gamma:m.gamma,exposure:m.exposure,type:E,colorSpace:Ys,minFilter:xe,magFilter:xe,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Ri={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},R2=new Ki(-1,1,1,-1,0,1),Fu=class extends Qe{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},C2=new Fu,Qn=class{constructor(t){this._mesh=new Zt(C2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,R2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var eo=class extends pn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Bn.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _a=class extends pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ic=class extends pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Dc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:de}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eo(Ri),this.copyPass.material.blending=cn,this.timer=new $o}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_a!==void 0&&(o instanceof _a?n=!0:o instanceof Ic&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lc=class extends pn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var va={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ie},cameraProjectionMatrixInverse:{value:new ie},cameraWorldMatrix:{value:new ie},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ma={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Nc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function vp(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=P2(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new z(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Jn(s,t,t);return r.wrapS=$n,r.wrapT=$n,r.needsUpdate=!0,r}function P2(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var ya={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ou(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Pt},cameraProjectionMatrixInverse:{value:new ie},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ou(i,t,e){let n=I2(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function I2(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new z(Math.cos(r),Math.sin(r),o))}return n}var Uc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,p=c-f,g=t-u,_=e-p,d,m;g>_?(d=1,m=0):(d=0,m=1);let M=g-d+h,b=_-m+h,v=g-1+2*h,T=_-1+2*h,E=l&255,x=c&255,y=this.perm[E+this.perm[x]]%12,P=this.perm[E+d+this.perm[x+m]]%12,A=this.perm[E+1+this.perm[x+1]]%12,R=.5-g*g-_*_;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[y],g,_));let D=.5-M*M-b*b;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[P],M,b));let N=.5-v*v-T*T;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[A],v,T)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),f=Math.floor(e+c),u=Math.floor(n+c),p=1/6,g=(h+f+u)*p,_=h-g,d=f-g,m=u-g,M=t-_,b=e-d,v=n-m,T,E,x,y,P,A;M>=b?b>=v?(T=1,E=0,x=0,y=1,P=1,A=0):M>=v?(T=1,E=0,x=0,y=1,P=0,A=1):(T=0,E=0,x=1,y=1,P=0,A=1):b<v?(T=0,E=0,x=1,y=0,P=1,A=1):M<v?(T=0,E=1,x=0,y=0,P=1,A=1):(T=0,E=1,x=0,y=1,P=1,A=0);let R=M-T+p,D=b-E+p,N=v-x+p,C=M-y+2*p,U=b-P+2*p,k=v-A+2*p,G=M-1+3*p,it=b-1+3*p,H=v-1+3*p,Y=h&255,j=f&255,ht=u&255,wt=this.perm[Y+this.perm[j+this.perm[ht]]]%12,Z=this.perm[Y+T+this.perm[j+E+this.perm[ht+x]]]%12,mt=this.perm[Y+y+this.perm[j+P+this.perm[ht+A]]]%12,bt=this.perm[Y+1+this.perm[j+1+this.perm[ht+1]]]%12,Rt=.6-M*M-b*b-v*v;Rt<0?s=0:(Rt*=Rt,s=Rt*Rt*this._dot3(this.grad3[wt],M,b,v));let xt=.6-R*R-D*D-N*N;xt<0?r=0:(xt*=xt,r=xt*xt*this._dot3(this.grad3[Z],R,D,N));let Ft=.6-C*C-U*U-k*k;Ft<0?o=0:(Ft*=Ft,o=Ft*Ft*this._dot3(this.grad3[mt],C,U,k));let Me=.6-G*G-it*it-H*H;return Me<0?a=0:(Me*=Me,a=Me*Me*this._dot3(this.grad3[bt],G,it,H)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,p,g,_=(t+e+n+s)*l,d=Math.floor(t+_),m=Math.floor(e+_),M=Math.floor(n+_),b=Math.floor(s+_),v=(d+m+M+b)*c,T=d-v,E=m-v,x=M-v,y=b-v,P=t-T,A=e-E,R=n-x,D=s-y,N=P>A?32:0,C=P>R?16:0,U=A>R?8:0,k=P>D?4:0,G=A>D?2:0,it=R>D?1:0,H=N+C+U+k+G+it,Y=o[H][0]>=3?1:0,j=o[H][1]>=3?1:0,ht=o[H][2]>=3?1:0,wt=o[H][3]>=3?1:0,Z=o[H][0]>=2?1:0,mt=o[H][1]>=2?1:0,bt=o[H][2]>=2?1:0,Rt=o[H][3]>=2?1:0,xt=o[H][0]>=1?1:0,Ft=o[H][1]>=1?1:0,Me=o[H][2]>=1?1:0,Ot=o[H][3]>=1?1:0,le=P-Y+c,pe=A-j+c,$t=R-ht+c,Ve=D-wt+c,Oe=P-Z+2*c,nn=A-mt+2*c,Ee=R-bt+2*c,Gn=D-Rt+2*c,ke=P-xt+3*c,gn=A-Ft+3*c,xn=R-Me+3*c,_n=D-Ot+3*c,O=P-1+4*c,vn=A-1+4*c,Se=R-1+4*c,be=D-1+4*c,dt=d&255,Ie=m&255,Dt=M&255,kt=b&255,I=a[dt+a[Ie+a[Dt+a[kt]]]]%32,S=a[dt+Y+a[Ie+j+a[Dt+ht+a[kt+wt]]]]%32,V=a[dt+Z+a[Ie+mt+a[Dt+bt+a[kt+Rt]]]]%32,rt=a[dt+xt+a[Ie+Ft+a[Dt+Me+a[kt+Ot]]]]%32,et=a[dt+1+a[Ie+1+a[Dt+1+a[kt+1]]]]%32,lt=.6-P*P-A*A-R*R-D*D;lt<0?h=0:(lt*=lt,h=lt*lt*this._dot4(r[I],P,A,R,D));let ft=.6-le*le-pe*pe-$t*$t-Ve*Ve;ft<0?f=0:(ft*=ft,f=ft*ft*this._dot4(r[S],le,pe,$t,Ve));let $=.6-Oe*Oe-nn*nn-Ee*Ee-Gn*Gn;$<0?u=0:($*=$,u=$*$*this._dot4(r[V],Oe,nn,Ee,Gn));let K=.6-ke*ke-gn*gn-xn*xn-_n*_n;K<0?p=0:(K*=K,p=K*K*this._dot4(r[rt],ke,gn,xn,_n));let ct=.6-O*O-vn*vn-Se*Se-be*be;return ct<0?g=0:(ct*=ct,g=ct*ct*this._dot4(r[et],O,vn,Se,be)),27*(h+f+u+p+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Sa=class i extends pn{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=vp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ve(this.width,this.height,{type:de,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new he({defines:Object.assign({},va.defines),uniforms:Bn.clone(va.uniforms),vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ho,this.normalMaterial.blending=cn,this.pdMaterial=new he({defines:Object.assign({},ya.defines),uniforms:Bn.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new he({defines:Object.assign({},Ma.defines),uniforms:Bn.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,blending:cn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new he({uniforms:Bn.clone(Ri.uniforms),vertexShader:Ri.vertexShader,fragmentShader:Ri.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:jo,blendDst:js,blendEquation:si,blendSrcAlpha:Ko,blendDstAlpha:js,blendEquationAlpha:si}),this.blendMaterial=new he({uniforms:Bn.clone(Nc.uniforms),vertexShader:Nc.vertexShader,fragmentShader:Nc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:kl,blendSrc:jo,blendDst:js,blendEquation:si,blendSrcAlpha:Ko,blendDstAlpha:js,blendEquationAlpha:si}),this._fsQuad=new Qn(null),this._originalClearColor=new It,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new pi;s.format=xi,s.type=ji,this.normalRenderTarget=new ve(this.width,this.height,{minFilter:Ue,magFilter:Ue,type:de,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ou(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=cn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=cn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=cn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=cn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=cn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Uc,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Jn(s,t,t,On,En);return r.wrapS=$n,r.wrapT=$n,r.needsUpdate=!0,r}};Sa.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Mp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var no=class i extends pn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ve(r,o,{type:de,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new ve(r,o,{type:de,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new ve(r,o,{type:de,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Mp;this.highPassUniforms=Bn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bn.clone(Ri.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:Ri.vertexShader,fragmentShader:Ri.fragmentShader,premultipliedAlpha:!0,blending:Jo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new Ti,this._fsQuad=new Qn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new he({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};no.BlurDirectionX=new Pt(1,0);no.BlurDirectionY=new Pt(0,1);var ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Fc=class extends pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Bn.clone(ba.uniforms),this.material=new Vr({name:ba.name,uniforms:this.uniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._fsQuad=new Qn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ta?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ia&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ts=new Ne,D2=[13935740,13211246,14463112],es=new Un({vertexColors:!0,roughness:.86,metalness:.08}),yp=new Ti({color:1777186,side:dn});function ae(i,t,e=0,n=0,s=0,r=0,o=0,a=0){let l=i.index?i.toNonIndexed():i.clone();r&&l.rotateX(r),o&&l.rotateY(o),a&&l.rotateZ(a),(e||n||s)&&l.translate(e,n,s);let c=new It(t),h=l.attributes.position.count,f=new Float32Array(h*3);for(let u=0;u<h;u++)f[u*3]=c.r,f[u*3+1]=c.g,f[u*3+2]=c.b;return l.setAttribute("color",new je(f,3)),l}function L2({robeCol:i=10258018,trimCol:t=7087132,hat:e="topknot",prop:n="none",scale:s=1}={}){let r=new Ne,o=D2[Math.floor(Math.abs(i)%3)],a=1709844,l=4863268,c=10782788,h=12098658,f=ae(new Ge(.065,.055,.72,7),t,0,0,-.36,Math.PI/2),u=new Zt(f,es);u.position.set(-.11,0,.72),u.castShadow=!0;let p=new Zt(f,es);p.position.set(.11,0,.72),p.castShadow=!0,r.add(u,p);let g=new Ne;g.position.set(0,0,.72);let _=[ae(new Ge(.19,.27,.56,8),i,0,0,-.22,Math.PI/2),ae(new Ge(.2,.17,.56,8),i,0,0,.28,Math.PI/2),ae(new Ge(.19,.19,.1,8),t,0,0,.05,Math.PI/2),ae(new jt(.24,.22,.16),t,0,.05,.44),ae(new Ji(.125,8,7),o,0,0,.64),ae(new Ji(.13,8,6,0,Math.PI*2,0,Math.PI*.6),a,0,0,.65,Math.PI/2)];e==="douli"?_.push(ae(new Ge(.03,.34,.16,10),h,0,0,.76,Math.PI/2)):e==="cap"?(_.push(ae(new jt(.12,.18,.12),a,0,0,.77)),_.push(ae(new jt(.22,.02,.02),c,0,0,.78))):_.push(ae(new Ji(.055,7,6),a,0,-.04,.77));let d=new Zt(oi(_,!1),es);d.castShadow=!0,d.receiveShadow=!0,g.add(d);let m=[ae(new Ge(.055,.045,.52,7),i,0,0,-.24,Math.PI/2)],M=[ae(new Ge(.055,.045,.52,7),i,0,0,-.24,Math.PI/2)];n==="halberd"?(M.push(ae(new Ge(.02,.02,2.25,6),l,0,.12,.35,Math.PI/2)),M.push(ae(new jt(.26,.03,.06),c,.1,.12,1.38))):n==="hammer"?(M.push(ae(new Ge(.018,.018,.46,6),l,0,.22,-.44)),M.push(ae(new jt(.11,.09,.12),c,0,.44,-.44))):n==="mallet"?(M.push(ae(new Ge(.015,.015,.48,6),l,0,.24,-.4)),m.push(ae(new Ge(.015,.015,.48,6),l,0,.24,-.4))):n==="pole"&&M.push(ae(new Ge(.016,.016,2.4,6),l,0,.85,-.15,Math.PI/2.6));let b=new Zt(oi(m,!1),es);b.position.set(-.24,0,.48),b.castShadow=!0;let v=new Zt(oi(M,!1),es);return v.position.set(.24,0,.48),v.castShadow=!0,g.add(b,v),r.add(g),r.scale.setScalar(s),r.userData={legL:u,legR:p,armL:b,armR:v,body:g},r}function N2(){let i=new Ne,t=[ae(new Ge(.01,.01,.44,5),2499616,-.04,0,.22,Math.PI/2),ae(new Ge(.01,.01,.44,5),2499616,.04,0,.22,Math.PI/2),ae(new Ji(.15,7,6),15591645,0,0,.48)],e=new Zt(oi(t,!1),es);e.castShadow=!0,i.add(e);let n=[ae(new Ge(.025,.04,.36,6),15591645,0,.04,.18,Math.PI/2-.22),ae(new Ji(.055,7,6),15591645,0,.08,.36),ae(new Ge(.004,.018,.16,5),13146680,0,.18,.34,.15)],s=new Zt(oi(n,!1),es);return s.position.set(0,.14,.54),i.add(s),i.userData={neck:s},i}function U2(){let i=new Ne,t=10252864,n=[ae(new jt(.24,.56,.22),t,0,0,.34),ae(new jt(.06,.06,.28),t,-.08,-.2,.14),ae(new jt(.06,.06,.28),t,.08,-.2,.14),ae(new jt(.06,.06,.28),t,-.08,.2,.14),ae(new jt(.06,.06,.28),t,.08,.2,.14),ae(new jt(.16,.2,.16),t,0,.34,.44),ae(new jt(.09,.1,.08),3286040,0,.46,.41)],s=new Zt(oi(n,!1),es);s.castShadow=!0,i.add(s);let r=new Zt(ae(new jt(.04,.22,.04),t),es);return r.position.set(0,-.34,.42),r.rotation.x=.5,i.add(r),i.userData={tail:r},i}function F2(){let i=new Ne,t=new Qe;t.setAttribute("position",new Re([0,0,0,.32,-.08,.04,.12,.1,0],3));let e=new Zt(t,yp);e.scale.x=-1;let n=new Zt(t,yp);return i.add(e,n),i.userData={wL:e,wR:n},i}var Bu=[],ku=[],zu=[],rr=null;function Sp(i,t=!1){Bu.length=0,ku.length=0,zu.length=0,rr=null,ts.clear();let e=[{type:"guard",robeCol:3877410,trimCol:8528924,hat:"cap",prop:"halberd",at:[-5.1,-19.2,0],yaw:.15,phase:.2},{type:"guard",robeCol:3877410,trimCol:8528924,hat:"cap",prop:"halberd",at:[1.1,-19.2,0],yaw:-.15,phase:1.7},{type:"musician",robeCol:9185312,trimCol:1907224,hat:"cap",prop:"mallet",at:[-2,14.1,5.6],yaw:0,phase:.5},{type:"smith",robeCol:6047282,trimCol:2760728,hat:"topknot",prop:"hammer",at:[32.1,3,.18],yaw:.35,phase:0},{type:"guard",robeCol:7034428,trimCol:3876892,hat:"topknot",prop:"none",at:[28.4,3.3,.18],yaw:-.55,phase:2.3},{type:"walk",robeCol:9076060,trimCol:4930344,hat:"douli",prop:"none",path:[[-16.5,3,.62],[-25.5,3,.92],[-36,3,.92]],speed:1.15,phase:.4},{desktopOnly:!0,type:"walk",robeCol:10785394,trimCol:7087132,hat:"cap",prop:"none",path:[[-4,-10.5,0],[-2,1.5,0],[3.5,-4.5,0]],speed:1.05,phase:2.1},{desktopOnly:!0,type:"walk",robeCol:8088142,trimCol:4076068,hat:"topknot",prop:"none",path:[[-26,-2.5,.92],[-26,8.5,.92]],speed:.95,phase:1.1},{desktopOnly:!0,type:"smith",robeCol:6968120,trimCol:3023384,hat:"douli",prop:"hammer",at:[21.6,-6.2,0],yaw:2.6,phase:1.3},{desktopOnly:!0,type:"guard",robeCol:7366226,trimCol:3682854,hat:"douli",prop:"pole",at:[-11.5,-42,0],yaw:.1,phase:3},{desktopOnly:!0,type:"walk",robeCol:9255468,trimCol:2235160,hat:"cap",prop:"none",path:[[22,.5,0],[26.8,-.5,0],[24.5,6.2,0]],speed:1,phase:4.1},{desktopOnly:!0,type:"guard",robeCol:4535592,trimCol:8528924,hat:"cap",prop:"halberd",at:[-.45,-15.35,4.58],yaw:3.14,phase:2.8}];for(let r of e){if(t&&r.desktopOnly)continue;let o=L2(r);r.at?(o.position.set(...r.at),o.rotation.z=r.yaw||0):r.path&&o.position.set(...r.path[0]),ts.add(o),Bu.push({cfg:r,mesh:o})}let n=[[-13.5,-39.2,-1.08,.8],[7.2,-39,-1.08,-1.1],[-22.5,5.2,-1.08,2.2],[-33.5,1,-1.08,-.4]];for(let r=0;r<(t?2:n.length);r++){let[o,a,l,c]=n[r],h=N2();h.position.set(o,a,l),h.rotation.z=c,ts.add(h),ku.push({mesh:h,phase:r*1.7})}rr=U2(),rr.position.set(-16,1.6,.5),rr.rotation.z=.72,ts.add(rr);let s=t?3:6;for(let r=0;r<s;r++){let o=F2();ts.add(o),zu.push({mesh:o,cx:-2+(r%3-1)*14,cy:-8+r%2*18,r:12+r*2.4,z:16+r*1.6,spd:.36+r*.05,ph:r*1.1})}i.add(ts)}function bp(i){for(let{cfg:t,mesh:e}of Bu){let n=e.userData,s=i+t.phase;if(t.type==="walk"&&t.path){let r=t.path,o=r.length-1,a=(i*t.speed*.14+t.phase)%(o*2),l=a>o,c=l?o*2-a:a,h=Math.min(o-1,Math.floor(c)),f=c-h,u=r[h],p=r[h+1];e.position.set(u[0]+(p[0]-u[0])*f,u[1]+(p[1]-u[1])*f,u[2]+(p[2]-u[2])*f);let g=(p[0]-u[0])*(l?-1:1),_=(p[1]-u[1])*(l?-1:1);e.rotation.z=Math.atan2(_,g)-Math.PI/2;let d=Math.sin(i*5.2+t.phase);n.legL.rotation.x=d*.42,n.legR.rotation.x=-d*.42,n.armL.rotation.x=-d*.32,n.armR.rotation.x=d*.32,n.body.position.z=.72+Math.abs(d)*.025}else if(t.type==="smith"){let r=Math.pow(.5+.5*Math.sin(i*3.8+t.phase),2);n.armR.rotation.x=-.35-r*1.15,n.armL.rotation.x=-.45,n.body.rotation.x=.12+r*.12}else t.type==="musician"?(n.armR.rotation.x=-.55+Math.sin(i*2.1)*.38,n.armL.rotation.x=-.55+Math.cos(i*1.7)*.34,n.body.rotation.z=Math.sin(i*.9)*.14):(n.body.position.z=.72+Math.sin(s*1.8)*.008,n.body.rotation.z=Math.sin(s*.7)*.12,n.armL.rotation.x=Math.sin(s*1.1)*.05)}for(let t of ku)t.mesh.userData.neck.rotation.x=-Math.max(0,Math.sin(i*.9+t.phase)-.55)*1.4;rr&&(rr.userData.tail.rotation.z=Math.sin(i*5.5)*.35);for(let t of zu){let e=i*t.spd+t.ph;t.mesh.position.set(t.cx+Math.cos(e)*t.r,t.cy+Math.sin(e)*t.r,t.z+Math.sin(e*2)*.9),t.mesh.rotation.z=e;let n=Math.sin(i*9.5+t.ph*3)*.55;t.mesh.userData.wL.rotation.y=n,t.mesh.userData.wR.rotation.y=-n}}var Gu=new Nn,Hu=new wi,wp=new z,Tp=new WeakMap;function Ep(i){let t=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;Gu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Gu.expandByObject(r)}),Gu.getBoundingSphere(Hu);let e=Hu.center,n=Math.max(Hu.radius,1),s=[];for(let r of t){let o=Tp.get(r);o===void 0&&(o=new Js,o.castShadow=!0,Tp.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let a=o.shadow.camera;a.left=-n,a.right=n,a.top=n,a.bottom=-n,a.near=n*.5,a.far=n*3.5,a.updateProjectionMatrix(),wp.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(wp,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function Ap(i,t){for(let{sunLight:e,bakeLight:n}of t)i.remove(n,n.target),e.visible=!0}var ar=null,wa=null,Ta=null,Ea=null,Rp=0,Aa=null,io=null,Wu=null,Cp=0,Pp=0,Ip=0,lr=null,Dp=0,Lp=new z,Np=new z,Vu=new Nn,or=null,Oc=1,so=class extends Rs{constructor(t=1,e=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=n,this.resolution=new z(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new Nn,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,n,s){let r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(t+.5)*a/o.x,r.y-l/2+(e+.5)*l/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){Np.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,Np)}bake(t,e,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=n,h=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),k2(n),z2(r),B2();let f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.autoClear,_=t.xr.enabled,d=t.shadowMap.autoUpdate,m=e.matrixWorldAutoUpdate,M=this.visible,b=this.texture,v=this._renderTarget,T=v.viewport.clone(),E=null;try{this.visible=!0,m===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),E=Ep(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let x=c;x<=c+o;x++)this._updateBakeTexture(t,x,a),this._captureProbes(t,e,a,h),this._repackProbes(t,a,h)}finally{v.viewport.copy(T),t.setRenderTarget(f,u,p),t.autoClear=g,t.xr.enabled=_,t.shadowMap.autoUpdate=d,E!==null&&Ap(e,E),e.matrixWorldAutoUpdate=m,this.visible=M,this.texture=b}}_updateBakeTexture(t,e,n){if(e===0){this.texture=or,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),Vu.min.set(0,0,0),Vu.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,Vu),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,n,s){let{x:r,y:o,z:a}=this.resolution,l=r*a;Ta.material=Ea,Ea.uniforms.envMap.value=io.texture;for(let c=n;c<s;c++){let h=c%r,f=Math.floor(c/l),u=Math.floor(c/r)%a;this.getProbePosition(h,f,u,Lp),Wu.position.copy(Lp),t.autoClear=!0,Wu.update(t,e);let p=h+f*r+u*r*o;t.autoClear=!1,lr.viewport.set(0,p,9,1),t.setRenderTarget(lr),t.render(ar,wa)}}_repackProbes(t,e,n){let{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(e/a),c=Math.floor(n/a),h=o+2*Oc,f=this._renderTarget;for(let u of Aa)u.uniforms.batchTexture.value=lr.texture,u.uniforms.resolution.value.copy(this.resolution);for(let u=0;u<o;u++){let p=l*s+da.clamp(e%a-u*s,0,s),g=c*s+da.clamp(n%a-u*s,0,s);for(let _=p;_<g;){let d=_%s,m=Math.floor(_/s),M=Math.min(s-d,g-_),b=1;M===s&&(b=Math.min(r-m,Math.floor((g-_)/s))),f.viewport.set(d,m,M,b);for(let v=0;v<7;v++){Ta.material=Aa[v],Ta.material.uniforms.sliceZ.value=u;let T=v*h;t.setRenderTarget(f,T+Oc+u),t.render(ar,wa),u===0&&(t.setRenderTarget(f,T),t.render(ar,wa)),u===o-1&&(t.setRenderTarget(f,T+Oc+o),t.render(ar,wa))}_+=M*b}}}_ensureTextures(){if(this._renderTarget!==null)return;let t=this.resolution,e=t.x,n=t.y,r=7*(t.z+2*Oc),o=new Lo(e,n,r,{format:On,type:hn,minFilter:xe,magFilter:xe,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function Up(){ar===null&&(wa=new Ki(-1,1,1,-1,0,1),Ta=new Zt(new mi(2,2)),ar=new Zs,ar.add(Ta))}function O2(i){Up(),i!==Rp&&(Ea!==null&&Ea.dispose(),Ea=new he({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
				void main() {
					gl_Position = vec4( position.xy, 0.0, 1.0 );
				}
			`,fragmentShader:`
				#include <common>

				uniform samplerCube envMap;

				void main() {

					int coefIndex = int( gl_FragCoord.x );

					vec3 accum0 = vec3( 0.0 );
					vec3 accum1 = vec3( 0.0 );
					vec3 accum2 = vec3( 0.0 );
					vec3 accum3 = vec3( 0.0 );
					vec3 accum4 = vec3( 0.0 );
					vec3 accum5 = vec3( 0.0 );
					vec3 accum6 = vec3( 0.0 );
					vec3 accum7 = vec3( 0.0 );
					vec3 accum8 = vec3( 0.0 );
					float totalWeight = 0.0;
					float pixelSize = 2.0 / float( CUBEMAP_SIZE );

					for ( int face = 0; face < 6; face ++ ) {

						for ( int iy = 0; iy < CUBEMAP_SIZE; iy ++ ) {

							for ( int ix = 0; ix < CUBEMAP_SIZE; ix ++ ) {

								// WebGL cubemaps have a left-handed orientation (flip = -1)
								float col = ( float( ix ) + 0.5 ) * pixelSize - 1.0;
								float row = 1.0 - ( float( iy ) + 0.5 ) * pixelSize;

								vec3 coord;

								if ( face == 0 ) coord = vec3( 1.0, row, -col );
								else if ( face == 1 ) coord = vec3( -1.0, row, col );
								else if ( face == 2 ) coord = vec3( col, 1.0, -row );
								else if ( face == 3 ) coord = vec3( col, -1.0, row );
								else if ( face == 4 ) coord = vec3( col, row, 1.0 );
								else coord = vec3( -col, row, -1.0 );

								float lengthSq = dot( coord, coord );
								float weight = 4.0 / ( sqrt( lengthSq ) * lengthSq );
								totalWeight += weight;

								vec3 dir = normalize( coord );
								vec3 cw = textureCube( envMap, coord ).rgb * weight;

								// band 0
								accum0 += cw * 0.282095;

								// band 1
								accum1 += cw * ( 0.488603 * dir.y );
								accum2 += cw * ( 0.488603 * dir.z );
								accum3 += cw * ( 0.488603 * dir.x );

								// band 2
								accum4 += cw * ( 1.092548 * ( dir.x * dir.y ) );
								accum5 += cw * ( 1.092548 * ( dir.y * dir.z ) );
								accum6 += cw * ( 0.315392 * ( 3.0 * dir.z * dir.z - 1.0 ) );
								accum7 += cw * ( 1.092548 * ( dir.x * dir.z ) );
								accum8 += cw * ( 0.546274 * ( dir.x * dir.x - dir.y * dir.y ) );

							}

						}

					}

					float norm = 4.0 * PI / totalWeight;

					vec3 accum;
					if ( coefIndex == 0 ) accum = accum0;
					else if ( coefIndex == 1 ) accum = accum1;
					else if ( coefIndex == 2 ) accum = accum2;
					else if ( coefIndex == 3 ) accum = accum3;
					else if ( coefIndex == 4 ) accum = accum4;
					else if ( coefIndex == 5 ) accum = accum5;
					else if ( coefIndex == 6 ) accum = accum6;
					else if ( coefIndex == 7 ) accum = accum7;
					else accum = accum8;

					gl_FragColor = vec4( accum * norm, 1.0 );

				}
			`}),Rp=i)}function B2(){if(Aa!==null)return;Up();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;Aa=[];for(let t=0;t<7;t++)Aa[t]=new he({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new z},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
				uniform sampler2D batchTexture;
				uniform vec3 resolution;
				uniform int sliceZ;

				void main() {

					int ix = int( gl_FragCoord.x );
					int iy = int( gl_FragCoord.y );
					int iz = sliceZ;

					int probeIndex = ix + iy * int( resolution.x ) + iz * int( resolution.x ) * int( resolution.y );

					// Read 9 SH coefficients from the batch texture row
					vec4 c0 = texelFetch( batchTexture, ivec2( 0, probeIndex ), 0 );
					vec4 c1 = texelFetch( batchTexture, ivec2( 1, probeIndex ), 0 );
					vec4 c2 = texelFetch( batchTexture, ivec2( 2, probeIndex ), 0 );
					vec4 c3 = texelFetch( batchTexture, ivec2( 3, probeIndex ), 0 );
					vec4 c4 = texelFetch( batchTexture, ivec2( 4, probeIndex ), 0 );
					vec4 c5 = texelFetch( batchTexture, ivec2( 5, probeIndex ), 0 );
					vec4 c6 = texelFetch( batchTexture, ivec2( 6, probeIndex ), 0 );
					vec4 c7 = texelFetch( batchTexture, ivec2( 7, probeIndex ), 0 );
					vec4 c8 = texelFetch( batchTexture, ivec2( 8, probeIndex ), 0 );

					// Pack into the output format for this texture index
					#if TEXTURE_INDEX == 0
						gl_FragColor = vec4( c0.rgb, c1.r );
					#elif TEXTURE_INDEX == 1
						gl_FragColor = vec4( c1.gb, c2.rg );
					#elif TEXTURE_INDEX == 2
						gl_FragColor = vec4( c2.b, c3.rgb );
					#elif TEXTURE_INDEX == 3
						gl_FragColor = vec4( c4.rgb, c5.r );
					#elif TEXTURE_INDEX == 4
						gl_FragColor = vec4( c5.gb, c6.rg );
					#elif TEXTURE_INDEX == 5
						gl_FragColor = vec4( c6.b, c7.rgb );
					#else
						gl_FragColor = vec4( c8.rgb, 0.0 );
					#endif

				}
			`})}function k2(i){or===null&&(or=new ys(new Uint16Array(4),1,1,1),or.type=de,or.minFilter=xe,or.magFilter=xe,or.needsUpdate=!0);let{cubemapSize:t=8,near:e=.1,far:n=100}=i;(io===null||t!==Cp||e!==Pp||n!==Ip)&&(io!==null&&io.dispose(),io=new nr(t,{type:de}),Wu=new Cs(e,n,io),Cp=t,Pp=e,Ip=n),O2(t)}function z2(i){(lr===null||Dp!==i)&&(lr!==null&&lr.dispose(),lr=new ve(9,i,{type:hn,minFilter:Ue,magFilter:Ue,depthBuffer:!1}),Dp=i)}var G2=new URLSearchParams(location.search),Rn=matchMedia("(pointer: coarse)").matches&&!(matchMedia("(any-pointer: fine)").matches&&Math.min(screen.width,screen.height)>=700),kn=!Rn&&!G2.has("plain"),H2=[[0,4,0,44,10,15.2,22,5,8,1.2],[8,3.4,14.3,16,6.8,13.4,8,4,7,.6],[3,1.75,-9.5,13.6,3.3,4.9,9,3,4,.25]],zT=kn?H2.map(([i,t,e,n,s,r,o,a,l],c)=>{let h=new so(n,s,r,o,a,l);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Xu=Xt.lights_fragment_begin,GT=Xu.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),HT=Xu.indexOf("#endif",Xu.lastIndexOf("getLightProbeGridIrradiance"))+6;var Ra=class extends pn{constructor(t,e,n){super(),Object.assign(this,{camera:t,sun:e,depth:n,amount:.02,target:new ve(4,4,{type:de,depthBuffer:!1})});let s="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r="uniform sampler2D tDepth; uniform vec2 nf; varying vec2 v; float eyeZ(vec2 p) { float d = texture2D(tDepth, p).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }",o={tDepth:{value:null},nf:{value:new Pt}};this.march=new Qn(new he({depthTest:!1,depthWrite:!1,uniforms:{...o,tSun:{value:null},toSun:{value:null},back:{value:null},cam:{value:null},dir:{value:new z}},vertexShader:s,fragmentShader:`${r} uniform highp sampler2DShadow tSun; uniform mat4 toSun, back, cam; uniform vec3 dir;
      void main() { vec4 q = back * vec4(v * 2.0 - 1.0, 1.0, 1.0); vec3 ray = q.xyz / -q.z; float z = min(eyeZ(v), 46.0), L = length(ray); vec3 a = cam[3].xyz, r = mat3(cam) * ray; ivec2 c = ivec2(gl_FragCoord.xy) & 3; float j = (float((c.x * 5 + c.y * 7 + ((c.x ^ c.y) & 1) * 4) & 15) + 0.5) / 16.0, sum = 0.0;
        for (int i = 0; i < 28; i++) { float t = (float(i) + j) / 28.0; t = t * t; float w = 2.0 * sqrt(t) / 28.0; vec3 p = a + r * z * t; vec4 s = toSun * vec4(p, 1.0); s.xyz /= s.w; float lit = all(greaterThan(s.xy, vec2(0.0))) && all(lessThan(s.xy, vec2(1.0))) ? texture(tSun, vec3(s.xy, s.z - 0.0006)) : 1.0; sum += lit * w * exp(-max(0.0, p.y) * 0.09) * exp(-z * t * L * 0.012); }
        float m = dot(normalize(r), dir), g = 0.62, hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5); gl_FragColor = vec4(sum * z * L * (0.25 + 0.3 * hg), 0.0, 0.0, 1.0); }`})),this.add=new Qn(new he({depthTest:!1,depthWrite:!1,uniforms:{...o,tDiffuse:{value:null},tAir:{value:this.target.texture},px:{value:new Pt},sunlight:{value:new It}},vertexShader:s,fragmentShader:`${r} uniform sampler2D tDiffuse, tAir; uniform vec2 px; uniform vec3 sunlight;
      void main() { float z = eyeZ(v), s = 0.0, n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 p = v + (vec2(x, y) - 1.5) * px; float w = 1.0 / (0.02 + abs(eyeZ(p) - z) / z); s += texture2D(tAir, p).r * w; n += w; } gl_FragColor = texture2D(tDiffuse, v) + vec4(sunlight * s / n, 0.0); }`}))}setSize(t,e){this.target.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.add.material.uniforms.px.value.set(1/Math.ceil(t/2),1/Math.ceil(e/2))}render(t,e,n){let s=this.march.material.uniforms,r=this.add.material.uniforms,o=this.sun;s.tDepth.value=this.depth(),s.nf.value.set(this.camera.near,this.camera.far),s.tSun.value=o.shadow.map.depthTexture,s.toSun.value=o.shadow.matrix,s.back.value=this.camera.projectionMatrixInverse,s.cam.value=this.camera.matrixWorld,s.dir.value.copy(o.position).sub(o.target.position).normalize(),r.tDepth.value=s.tDepth.value,r.nf.value=s.nf.value,r.tDiffuse.value=n.texture,r.sunlight.value.copy(o.color).multiplyScalar(o.intensity*this.amount),t.setRenderTarget(this.target),this.march.render(t),t.setRenderTarget(this.renderToScreen?null:e),this.add.render(t)}};var qT=new URLSearchParams(location.search),V2=[[0,6,2,110,14,96,5,2,5,4,1]],W2=kn?V2.map(([i,t,e,n,s,r,o,a,l],c)=>{let h=new so(n,s,r,o,a,l);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Ca=Xt.lights_fragment_begin,X2=Ca.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),q2=Ca.indexOf("#endif",Ca.lastIndexOf("getLightProbeGridIrradiance"))+6,Y2={value:1},Fp={value:0};function Op(i){kn&&(i.uniforms.gain=Y2,i.uniforms.uHasGrid=Fp,i.fragmentShader=`uniform float gain, uHasGrid;
`+i.fragmentShader.replace("#include <lights_fragment_begin>",Ca.slice(0,X2)+Ca.slice(q2)).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE = min(gP - probesMin[0], probesMax[0] - gP) / 4.00 + 1.0;
      float gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
      if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[0], probesMin[0], probesMax[0], probesResolution[0], gP, gN) * gain, gW);
    }
    #endif`))}async function Bp(i,t){return kn&&(t.add(...W2),Fp.value=0),null}function qu(i,t,e=1){return{mended:[],text:""}}var cr={value:1},kp=`vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`,Z2={rammed:{colour:`
      vec4 r0 = sp(vec2(W.x + W.z, W.y * 0.55) * 0.16);
      vec4 r1 = sp(vec2(W.x * 0.4 - W.z * 0.4, W.y * 2.6));
      float strata = sin(W.y * 17.5 + r0.r * 2.4) * 0.5 + 0.5;
      float band = smoothstep(0.18, 0.85, strata);
      float damp = exp(-max(0.0, W.y) / 0.95) * 0.36;
      float moss = smoothstep(0.28, 0.84, r0.b) * exp(-max(0.0, W.y) / 1.40) * 0.30;
      vec3 lightE = vec3(1.06, 0.96, 0.82);
      vec3 darkE  = vec3(0.80, 0.68, 0.52);
      diffuseColor.rgb *= mix(darkE, lightE, band) * (0.94 + 0.14 * r1.r) * (1.0 - damp);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.29, 0.16), moss);
    `,rough:"roughnessFactor = clamp(roughnessFactor + 0.06, 0.91, 0.98);"},earthRoad:{colour:`
      vec4 e0 = sp(W.xz * 0.16), e1 = sp(W.xz * 0.85);
      float isGround = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFace = smoothstep(0.78, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.32, 0.82, e0.r * 0.55 + e1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.68, 0.88, e0.r * 0.62 + e1.g * 0.38);
      diffuseColor.rgb *= (0.88 + 0.18 * e1.b) * (1.0 - 0.12 * damp - 0.14 * puddle);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.78, 0.52), smoothstep(0.25, 0.82, e0.b) * 0.26);
    `,rough:`
      float isGroundR = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFaceR = smoothstep(0.78, 0.96, N.y);
      vec4 er0 = sp(W.xz * 0.16), er1 = sp(W.xz * 0.85);
      float puddleR = isGroundR * upFaceR * smoothstep(0.68, 0.88, er0.r * 0.62 + er1.g * 0.38);
      float dampR = isGroundR * upFaceR * smoothstep(0.32, 0.82, er0.r * 0.55 + er1.g * 0.45);
      roughnessFactor = mix(clamp(roughnessFactor, 0.89, 0.97), 0.25, puddleR * 0.45);
      roughnessFactor = mix(roughnessFactor, 0.64, dampR * (1.0 - puddleR) * 0.35);
    `},stone:{colour:`
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14), s1 = sp(W.xz * 1.05 - W.zy * 0.60);
      float waterLine = smoothstep(-0.30, -1.08, W.y);
      float tideMoss = smoothstep(-0.15, -1.00, W.y) * smoothstep(0.08, 0.74, s1.b);
      diffuseColor.rgb *= (0.92 + 0.14 * s0.r) * (1.0 - 0.32 * waterLine);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.25, 0.13), tideMoss * 0.54);
    `,rough:`
      float waterLineR = smoothstep(-0.45, -1.08, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.85, 0.96), 0.28, waterLineR * 0.70);
    `},timber:{colour:`
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.65) * 0.24;
      float waterLine = smoothstep(-0.38, -1.08, W.y);
      diffuseColor.rgb *= (0.86 + 0.20 * t0.r - damp - 0.34 * waterLine);
    `,rough:`
      float waterLineR = smoothstep(-0.46, -1.08, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.72, 0.94), 0.28, waterLineR * 0.72);
    `},lacquer:{colour:`
      vec4 lc = sp(W.xy * 0.55 + W.zy * 0.55);
      diffuseColor.rgb *= (0.90 + 0.14 * lc.r);
    `,rough:"roughnessFactor = clamp(0.38 + 0.20 * sp(W.xy * 0.6 + W.zy * 0.6).g, 0.28, 0.62);"},thatch:{colour:`
      vec4 th0 = sp(vec2((W.x + W.z) * 2.4, W.y * 0.65));
      vec4 th1 = sp(W.xz * 0.30);
      float streak = 0.80 + 0.30 * th0.r;
      float weather = smoothstep(0.22, 0.85, th1.g) * 0.24;
      diffuseColor.rgb *= streak * (1.0 - weather);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.28, 0.16), smoothstep(0.36, 0.88, th1.b) * 0.28);
    `,rough:"roughnessFactor = 0.96;"},tile:{colour:`
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.28, 0.86, tl.g) * 0.30;
      diffuseColor.rgb *= (0.86 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.32, 0.18), moss);
    `,rough:"roughnessFactor = clamp(roughnessFactor, 0.80, 0.94);"},mud:{colour:`
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.68, 0.42), smoothstep(0.0, 0.7, m0.r) * 0.42);
    `,rough:"roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);"},bark:{colour:"diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);",rough:"roughnessFactor = 0.96;"},board:{colour:"diffuseColor.rgb *= (0.88 + 0.18 * sp(W.xz * 0.75 + W.xy * 0.75).r);",rough:"roughnessFactor = clamp(roughnessFactor, 0.70, 0.92);"},bronze:{colour:`
      vec4 br = sp(W.xy * 1.1 + W.zy * 1.1);
      float patina = smoothstep(0.22, 0.82, br.g) * 0.44;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.44, 0.36), patina);
    `,rough:"roughnessFactor = clamp(0.32 + 0.30 * sp(W.xy * 1.2 + W.zy * 1.2).g, 0.26, 0.68);"}};function zp(i,t,{spots:e,has:n}={}){let s=Z2[t];if(!s)return"";i.uniforms.uPass=cr,n||(i.uniforms.spots={value:e});let r=`${n?"":`uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }
`}uniform float uPass;
`;return i.fragmentShader=r+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (uPass > 0.5) { ${kp} ${s.colour} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (uPass > 0.5) { ${kp} ${s.rough} }`),""}var Pn=new URLSearchParams(location.search).has("still"),Ls=(i,t,e)=>new z(i,e,-t),Te=new Ac({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Pn});Te.shadowMap.enabled=!0;Te.shadowMap.type=Ks;Te.shadowMap.autoUpdate=!1;Te.toneMapping=Qs;Te.info.autoReset=!1;document.body.prepend(Te.domElement);var qe=new Zs,Cn=new fn(58,1,.08,340),Ii=new Ne;Ii.rotation.x=-Math.PI/2;qe.add(Ii);var ns={value:0},Gp=(255/160).toFixed(4),Gc={value:new z(.54,.6,.56).normalize()},Vc=(()=>{let t=new Uint8Array(262144),e=211,n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);for(let r=0;r<4;r++){let o=new Float32Array(65536);[8,16,32,64,128].forEach((l,c)=>{let h=Float32Array.from({length:l*l},n);for(let f=0;f<256;f++)for(let u=0;u<256;u++){let p=u/256*l,g=f/256*l,_=Math.floor(p),d=Math.floor(g),m=p-_,M=g-d;m=m*m*(3-2*m),M=M*M*(3-2*M);let b=(v,T)=>h[T%l*l+v%l];o[f*256+u]+=((b(_,d)*(1-m)+b(_+1,d)*m)*(1-M)+(b(_,d+1)*(1-m)+b(_+1,d+1)*m)*M-.5)*.55**c}});let a=0;for(let l of o)a+=l*l;a=Math.sqrt(a/o.length);for(let l=0;l<o.length;l++)t[l*4+r]=Math.max(0,Math.min(255,127.5+o[l]/a*42))}let s=new Jn(t,256,256);return s.wrapS=s.wrapT=$n,s.generateMipmaps=!0,s.minFilter=ri,s.magFilter=xe,s.anisotropy=4,s.needsUpdate=!0,s})(),Ku="uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",ju=(i,t={})=>{let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e(n),n.uniforms.spots={value:Vc};for(let s in t)n.uniforms[s]={value:t[s]}},i};function ro(i,{wind:t=!1,head:e="",colour:n="",glow:s=!1,skin:r=null,bare:o=0}={}){return i.onBeforeCompile=a=>{a.uniforms.uTime=ns,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;
#ifdef USE_INSTANCING
attribute vec4 own;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = vec4(tint.rgb * ${Gp}, tint.a); vAt = uv;
#ifdef USE_INSTANCING
vTint.rgb *= own.rgb * ${Gp}; vTint.a *= own.a;
#endif${t?`
        { float k = min(uv.y, 2.5), a = uTime * 1.45 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.45 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${t}; }`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTint; varying vec2 vAt;
${e}`).replace("#include <map_fragment>",`#include <map_fragment>
${n}
diffuseColor.rgb *= vTint.rgb;`).replace("#include <opaque_fragment>",`outgoingLight = min(outgoingLight, vec3(7.0));
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${kn?.3:.05});
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`),Op(a),s&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vTint.rgb * vTint.rgb;")),kn&&r&&zp(a,r,{bare:o,wide:ur,spots:Vc,has:e.includes("sampler2D spots")})},i.customProgramCacheKey=()=>JSON.stringify([t,e,n,s,r,o]),i}var Hp=document.querySelector('meta[name="asset-base"]')?.content||"",$2=new Xo,ur=Math.min(Rn?4:kn?32:8,Te.capabilities.getMaxAnisotropy()),Vp=[],J2=new Set(["plaster_col","plaster_nor","timber_col","timber_nor","board_col","board_nor","stone_col","stone_nor","mud_col","wall_col"]),K2=(i,t)=>{let e=new ln;return e.wrapS=e.wrapT=$n,e.anisotropy=ur,e.flipY=!1,t&&(e.colorSpace=Ke),Vp.push($2.loadAsync(Hp+(kn&&J2.has(i)?`fine/${i}.webp`:`code/${i}.jpg`)).then(n=>{e.image=n.image,e.needsUpdate=!0})),e},j2={},Bc=(i,t)=>j2[i]||=K2(i,t),Xn=(i,{bump:t=1,rough:e=.9,metal:n=0,arm:s=!1,extra:r={},...o}={})=>ro(new Un({map:Bc(`${i}_col`,!0),normalMap:Bc(`${i}_nor`),normalScale:new Pt(t,t),roughnessMap:s?Bc(`${i}_arm`):null,roughness:s?1:e,metalness:n,...r}),o),hr=(i,t)=>ro(new Un({roughness:.9,...i}),t),Pa={side:dn};function rf(i,t,e=10){let n=i.getImageData(0,0,t,t),s=n.data;for(let r=0;r<e;r++){let o=new Uint8ClampedArray(s);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;if(o[c+3]>20)continue;let h=0,f=0,u=0,p=0;for(let[g,_]of[[-1,0],[1,0],[0,-1],[0,1]]){let d=l+g,m=a+_;if(d<0||d>=t||m<0||m>=t)continue;let M=(m*t+d)*4;o[M+3]>20&&(h+=o[M],f+=o[M+1],u+=o[M+2],p++)}p&&(s[c]=h/p,s[c+1]=f/p,s[c+2]=u/p)}}i.putImageData(n,0,0)}function Q2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=42,s=()=>(n=Math.imul(n^n>>>15,739982445)+1|0,((n^n>>>13)>>>0)/4294967296),r=(a,l,c,h,f,u)=>{let p=a+Math.cos(h)*c,g=l+Math.sin(h)*c;e.strokeStyle=u>1?"#364a24":"#283a1c",e.lineWidth=f,e.lineCap="round",e.beginPath(),e.moveTo(a,l),e.lineTo(p,g),e.stroke();let _=u===0?12:7;for(let d=1;d<=_;d++){let m=d/_,M=a+(p-a)*m,b=l+(g-l)*m;for(let v of[-1,1]){let T=h+v*(.48+s()*.25);if(u>0&&d>1)r(M,b,c*(.58-m*.26),T,f*.65,u-1);else{let E=15+s()*14;e.strokeStyle=`rgb(${44+Math.floor(s()*32)},${72+Math.floor(s()*40)},${32+Math.floor(s()*20)})`,e.lineWidth=4.2,e.beginPath(),e.moveTo(M,b),e.lineTo(M+Math.cos(T)*E,b+Math.sin(T)*E),e.stroke()}}}};r(512/2,488,512*.82,-Math.PI/2,7.5,2),rf(e,512,10);let o=new $i(t);return o.colorSpace=Ke,o.anisotropy=ur,o.needsUpdate=!0,o}function tM(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=91,s=()=>(n=Math.imul(n^n>>>15,739982445)+1|0,((n^n>>>13)>>>0)/4294967296);e.strokeStyle="#3b5625",e.lineWidth=4,e.beginPath(),e.moveTo(512/2,496),e.lineTo(512/2,85),e.stroke();for(let o=0;o<24;o++){let a=70+s()*362,l=o%2?1:-1,c=512/2+l*(4+s()*24),h=-Math.PI/2+l*(.45+s()*.85),f=92+s()*78,u=13+s()*8;e.save(),e.translate(c,a),e.rotate(h);let p=e.createLinearGradient(0,0,f,0);p.addColorStop(0,"#365624"),p.addColorStop(.55,"#527834"),p.addColorStop(1,"#6f9446"),e.fillStyle=p,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(f*.35,-u,f,0),e.quadraticCurveTo(f*.35,u,0,0),e.fill(),e.restore()}rf(e,512,10);let r=new $i(t);return r.colorSpace=Ke,r.anisotropy=ur,r.needsUpdate=!0,r}function eM(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=173,s=()=>(n=Math.imul(n^n>>>15,739982445)+1|0,((n^n>>>13)>>>0)/4294967296);for(let o=0;o<11;o++){let a=46+o*42+(s()-.5)*18,l=16+s()*48,c=340+s()*120;e.strokeStyle="#526832",e.lineWidth=2.6,e.beginPath(),e.moveTo(a,l),e.quadraticCurveTo(a+(s()-.5)*32,l+c*.5,a+(s()-.5)*26,l+c),e.stroke();for(let h=0;h<22;h++){let f=h/22,u=a+Math.sin(f*3.1+o)*12,p=l+f*c,g=h%2?1:-1;e.save(),e.translate(u,p),e.rotate(Math.PI*.5+g*(.45+s()*.45)),e.fillStyle=`rgb(${60+Math.floor(s()*34)},${92+Math.floor(s()*44)},${38+Math.floor(s()*20)})`,e.beginPath(),e.ellipse(16,0,18,4.6,0,0,Math.PI*2),e.fill(),e.restore()}}rf(e,512,10);let r=new $i(t);return r.colorSpace=Ke,r.anisotropy=ur,r.needsUpdate=!0,r}function Yu(i,{sub:t=""}={}){let e=document.createElement("canvas");e.width=512,e.height=200;let n=e.getContext("2d");n.fillStyle="#181310",n.fillRect(0,0,512,200),n.strokeStyle="#b48b3c",n.lineWidth=8,n.strokeRect(10,10,492,180),n.strokeStyle="#3b6a58",n.lineWidth=3,n.strokeRect(22,22,468,156),n.fillStyle="#e5c16a",n.textAlign="center",n.textBaseline="middle";let s=i.length>=4?76:90;n.font=`700 ${s}px "Songti SC","Noto Serif CJK SC","STSong",Georgia,serif`,n.fillText(i,256,t?90:104),t&&(n.font='500 22px "Songti SC",Georgia,serif',n.fillStyle="rgba(130,192,164,0.85)",n.fillText(t,256,152));let r=new $i(e);return r.colorSpace=Ke,r.flipY=!1,r.anisotropy=ur,r.needsUpdate=!0,ro(new Un({map:r,roughness:.42,metalness:.22}))}function nM(){let i=document.createElement("canvas");i.width=256,i.height=768;let t=i.getContext("2d");t.fillStyle="#8b241c",t.fillRect(0,0,256,768),t.fillStyle="#1c1816",t.fillRect(0,0,24,768),t.fillRect(232,0,24,768),t.fillStyle="#d4a644",t.fillRect(24,0,10,768),t.fillRect(222,0,10,768);for(let n of[170,390,610])t.save(),t.translate(128,n),t.strokeStyle="#e5be62",t.lineWidth=6,t.beginPath(),t.arc(0,0,60,0,Math.PI*2),t.stroke(),t.fillStyle="#e5be62",t.beginPath(),t.moveTo(0,-34),t.quadraticCurveTo(46,-12,40,20),t.quadraticCurveTo(10,6,0,34),t.quadraticCurveTo(-10,6,-40,20),t.quadraticCurveTo(-46,-12,0,-34),t.fill(),t.fillStyle="#2d5c4c",t.beginPath(),t.arc(0,-4,13,0,Math.PI*2),t.fill(),t.restore();let e=new $i(i);return e.colorSpace=Ke,e.flipY=!1,e.anisotropy=ur,e.needsUpdate=!0,ro(new Un({map:e,roughness:.8,side:dn}),{wind:.048})}var Zu=(i,{sss:t=[.22,.34,.1],wind:e=.022}={})=>ju(ro(new Un({map:i,alphaTest:.36,roughness:.78,side:dn}),{wind:e,head:`${Ku} uniform vec3 uSunDir, uSSS;`,colour:`{
      vec3 Wp = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec4 spf = sp(Wp.xz * 0.25 + Wp.xy * 0.22);
      diffuseColor.rgb *= (0.88 + 0.20 * spf.r);
      vec3 Vd = normalize(cameraPosition - Wp);
      float backlit = pow(clamp(dot(-uSunDir, Vd), 0.0, 1.0), 3.0);
      diffuseColor.rgb += uSSS * backlit * 0.65;
    }`}),{uSunDir:Gc.value,uSSS:new z(...t)}),Ds={rammed:ju(Xn("plaster",{bump:1.5,rough:.94,skin:"rammed",head:Ku,colour:"{ diffuseColor.rgb *= 0.92 + 0.16 * sp(vAt * 0.22).r; }"})),earthRoad:ju(Xn("stone",{bump:.95,rough:.93,skin:"earthRoad",extra:{map:Bc("mud_col",!0)},head:Ku,colour:"{ diffuseColor.rgb *= 0.96 + 0.14 * sp(vAt * 0.18).g; }"})),stone:Xn("stone",{bump:1.3,rough:.88,skin:"stone"}),timber:Xn("timber",{bump:1.25,rough:.86,skin:"timber"}),board:Xn("board",{bump:1.1,rough:.84,skin:"board"}),lacquer:Xn("timber",{bump:.38,rough:.38,skin:"lacquer"}),thatch:Xn("timber",{bump:1.75,rough:.96,skin:"thatch",extra:Pa}),tile:Xn("tile",{bump:1.25,rough:.85,skin:"tile"}),lane:Xn("tile",{bump:1.25,rough:.85,skin:"tile"}),mud:Xn("mud",{bump:1.1,rough:.95,skin:"mud"}),bark:Xn("timber",{bump:1.45,rough:.96,skin:"bark"}),bronze:Xn("stone",{bump:.42,rough:.4,metal:.78,skin:"bronze"}),pottery:Xn("plaster",{bump:.85,rough:.86}),cloth:hr({roughness:.92,...Pa},{wind:.03}),dark:hr({color:1446415,roughness:.98}),ember:hr({color:16738842,emissive:16732690,emissiveIntensity:3.6,roughness:.9},{glow:!0}),flame:hr({color:16762464,emissive:16748068,emissiveIntensity:4.4,roughness:.3},{glow:!0,wind:.035}),grass:hr({color:5664820,roughness:.88,...Pa},{wind:.026}),leaf:Zu(eM(),{sss:[.24,.36,.1],wind:.026}),cypress:Zu(Q2(),{sss:[.16,.28,.09],wind:.015}),bamboo:Zu(tM(),{sss:[.22,.38,.11],wind:.03}),bambooCulm:Xn("timber",{bump:.45,rough:.58}),lotus:hr({color:4417847,roughness:.72,...Pa}),lotusFlower:hr({color:15911118,roughness:.62,...Pa}),ao:ro(new Ti({color:591878,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),banner:nM(),plaqueGate:Yu("\u59D1\u82CF\u6C34\u9091",{sub:"\u5434\u8D8A\u6625\u79CB"}),plaqueTerrace:Yu("\u59D1\u82CF\u9AD8\u53F0"),plaqueFoundry:Yu("\u5434\u8D8A\u94F8\u5251\u574A")};function Wc(i){let t=new Qe,e=(n,s,r,o)=>t.setAttribute(n,new je(s.slice(0,i.k*r),r,o));return e("position",i.p,3),e("normal",i.n,4,!0),e("uv",i.t,2),e("tint",i.c,4,!0),t.setIndex(new je(i.k>65535?new Uint32Array(i.f):new Uint16Array(i.f),1)),t.computeBoundingSphere(),t}var iM=ud.map((i,t)=>{let e=ks(!0,900+t*17,()=>$f(i.length,i.width,{warProw:i.warProw})),n=new Ne;for(let[s,r]of Object.entries(e.shapes)){if(!r.f.length||!Ds[s])continue;let o=new Zt(Wc(r),Ds[s]);o.castShadow=o.receiveShadow=!0,n.add(o)}return n.position.set(i.x,i.y,vi+.08),n.rotation.z=i.yaw,n.userData=i,Ii.add(n),n}),Qu=new he({transparent:!0,depthWrite:!1,side:dn,uniforms:{spots:{value:Vc},uTime:ns,uColor:{value:new It(13814464)},uAlpha:{value:.28}},vertexShader:`
    varying vec2 vUv; varying vec3 vW; varying vec3 vN; uniform float uTime;
    void main() {
      vUv = uv; vec3 p = position; float h = uv.y;
      p.x += sin(uTime * 1.15 + h * 5.0) * 0.26 * h;
      p.z += cos(uTime * 0.92 + h * 4.2) * 0.20 * h;
      vec4 w = modelMatrix * vec4(p, 1.0);
      vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`
    uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uColor;
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    void main() {
      float edgeX = smoothstep(0.0, 0.34, vUv.x) * smoothstep(1.0, 0.66, vUv.x);
      float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.36, vUv.y);
      vec4 n1 = texture2D(spots, vec2(vUv.x * 1.5, vUv.y * 1.2 - uTime * 0.22));
      vec4 n2 = texture2D(spots, vec2(vUv.x * 2.8 + 0.3, vUv.y * 2.4 - uTime * 0.38));
      float wisp = smoothstep(0.28, 0.78, n1.r * 0.6 + n2.g * 0.4);
      vec3 V = normalize(cameraPosition - vW);
      float graze = smoothstep(0.06, 0.42, abs(dot(normalize(vN), V)));
      float a = edgeX * edgeY * wisp * graze * uAlpha;
      if (a < 0.01) discard;
      gl_FragColor = vec4(uColor, a);
    }`}),tf=[];for(let[i,t,e,n]of fd)for(let s=0;s<2;s++){let r=new mi(.95*n,4.2*n,4,14);r.translate(0,2.1*n,0),r.rotateY(s*Math.PI*.5+.4);let o=new Zt(r,Qu);o.position.copy(Ls(i,t,e)),qe.add(o),tf.push(o)}var Wp=new ve(Rn?256:512,Rn?256:512,{type:de,minFilter:xe,magFilter:xe}),Ci=new fn,Xp=new ie,qp={value:new It(1255459)},Yp={value:new It(7901838)},Zp={value:new It(16770748)},$p={value:1},sM=new he({transparent:!1,uniforms:{tMirror:{value:Wp.texture},uMirrorMat:{value:Xp},spots:{value:Vc},uTime:ns,uDeep:qp,uSky:Yp,uSunDir:Gc,uSunCol:Zp,uSunSpec:$p},vertexShader:`
    uniform mat4 uMirrorMat; varying vec4 vRefl; varying vec3 vW;
    void main() {
      vec4 w = modelMatrix * vec4(position, 1.0);
      vW = w.xyz; vRefl = uMirrorMat * w;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`
    uniform sampler2D tMirror, spots; uniform float uTime, uSunSpec;
    uniform vec3 uDeep, uSky, uSunDir, uSunCol;
    varying vec4 vRefl; varying vec3 vW;
    void main() {
      vec2 p = vW.xz * 0.22; float t = uTime * 0.12;
      vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.42)).rg - 0.5);
      vec2 n2 = (texture2D(spots, p * 2.5 - vec2(t * 0.72, -t * 1.0)).rg - 0.5);
      vec2 rip = (n1 * 0.6 + n2 * 0.4) * 0.044;
      vec3 N = normalize(vec3(rip.x * 2.0, 1.0, rip.y * 2.0));
      vec3 V = normalize(cameraPosition - vW);
      float ndv = clamp(dot(N, V), 0.0, 1.0);
      float fresnel = 0.08 + 0.86 * pow(1.0 - ndv, 3.3);
      vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.36;
      vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
      vec3 col = mix(uDeep, refl * 0.92 + uSky * 0.07, fresnel);
      vec3 H = normalize(uSunDir + V);
      float spec = pow(clamp(dot(N, H), 0.0, 1.0), 160.0) * 1.20 * uSunSpec;
      col += uSunCol * spec;
      gl_FragColor = vec4(col, 1.0);
    }`}),$u=(i,t,e,n)=>{let s=new mi(i,t,1,1);s.rotateX(-Math.PI/2);let r=new Zt(s,sM);return r.position.copy(Ls(e,n,vi)),qe.add(r),r},ef=[$u(230,19,0,-33),$u(9.6,40,12,-5),$u(32,31,-30.5,3)];function rM(){Ci.copy(Cn),Ci.position.y=2*vi-Cn.position.y;let i=new z(0,0,-1).applyQuaternion(Cn.quaternion);i.y=-i.y;let t=new z(0,1,0).applyQuaternion(Cn.quaternion);t.y=-t.y,Ci.up.copy(t),Ci.lookAt(Ci.position.clone().add(i)),Ci.updateMatrixWorld(),Ci.updateProjectionMatrix(),Xp.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Ci.projectionMatrix).multiply(Ci.matrixWorldInverse);let e=Te.getRenderTarget(),n=Te.toneMapping;Te.toneMapping=jn;for(let s of ef)s.visible=!1;for(let s of tf)s.visible=!1;ir.visible=!1,Rn&&(ts.visible=!1),Te.setRenderTarget(Wp),Te.clear(),Te.render(qe,Ci),Te.setRenderTarget(e),Te.toneMapping=n;for(let s of ef)s.visible=!0;for(let s of tf)s.visible=!0;ir.visible=!0,ts.visible=!0}var mn=new Js(16770748,3.25);mn.castShadow=!0;mn.shadow.mapSize.setScalar(Rn?1024:4096);mn.shadow.camera.near=2;mn.shadow.camera.far=210;mn.shadow.camera.left=-64;mn.shadow.camera.right=64;mn.shadow.camera.top=64;mn.shadow.camera.bottom=-64;mn.shadow.bias=-5e-4;mn.shadow.normalBias=.045;mn.target.position.copy(Ls(0,4,0));qe.add(mn);qe.add(mn.target);var kc=new qo(12505292,4931630,.44);qe.add(kc);var oM=hd.map(i=>{let t=new Wr(i.color,0,i.dist,2);return t.position.copy(Ls(...i.at)),t.userData={base:i.power,flicker:i.flicker,phase:(i.at[0]*1.7+i.at[1]*2.1)%6.28},qe.add(t),t}),Ju={},aM=new Pc,Jp=new jr(Te);Jp.compileEquirectangularShader();async function lM(i){if(!Ju[i]){let t=await aM.loadAsync(Hp+`sky/${i}.bin`);t.mapping=Zr,Ju[i]={back:t,env:Jp.fromEquirectangular(t).texture}}return Ju[i]}var nf={day:{sky:"day",sun:[.54,.6,.56],sunCol:16770748,sunInt:3.35,hemiSky:12570828,hemiGround:5391666,hemiInt:.44,envInt:.78,backInt:.88,fog:12570822,fogD:.0046,exp:1.02,lamp:.28,glow:1.15,deep:1255972,wSky:7770764,spec:1.05,smokeAlpha:.24,smokeCol:14209734,rays:8e-4,bloom:.08,grade:{con:1.05,sat:1,vig:.14}},evening:{sky:"evening",sun:[-.66,.28,-.58],sunCol:16753746,sunInt:2.55,hemiSky:9337214,hemiGround:3483676,hemiInt:.28,envInt:.48,backInt:.52,fog:6179910,fogD:.0068,exp:1.02,lamp:1.75,glow:2.9,deep:792341,wSky:6048324,spec:.95,smokeAlpha:.28,smokeCol:11968140,rays:.0032,bloom:.17,grade:{con:1.07,sat:1.03,vig:.2}},night:{sky:"evening",sun:[-.36,.58,-.66],sunCol:9220320,sunInt:.76,hemiSky:2636372,hemiGround:1053464,hemiInt:.22,envInt:.19,backInt:.045,fog:857632,fogD:.0112,exp:.98,lamp:3.2,glow:4.5,deep:330767,wSky:1715259,spec:.62,smokeAlpha:.26,smokeCol:7760998,rays:.0022,bloom:.25,grade:{con:1.1,sat:.94,vig:.28}}},is=new Dc(Te,new ve(4,4,{type:de,samples:Rn?2:4}));is.addPass(new Lc(qe,Cn));var Pi=new Sa(qe,Cn,4,4);Pi.updateGtaoMaterial({radius:.42,distanceExponent:1.5,thickness:.72,scale:1,samples:10});Pi.blendIntensity=.72;Pi.enabled=!Rn;var cM=Pi._overrideVisibility.bind(Pi);Pi._overrideVisibility=()=>{cM(),qe.traverse(i=>{i.isMesh&&i.visible&&(ef.includes(i)||i.material?.transparent||i.material?.alphaTest>0)&&(i.visible=!1,Pi._visibilityCache.push(i))})};is.addPass(Pi);var Hc=kn?new Ra(Cn,mn,()=>Pi.normalRenderTarget.depthTexture):null;Hc&&is.addPass(Hc);var of=new no(new Pt(4,4),.1,.55,1.38);is.addPass(of);is.addPass(new Fc);var zc=new eo({uniforms:{tDiffuse:{value:null},uCon:{value:1.05},uSat:{value:1},uVig:{value:.14}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = (c.rgb - 0.5) * uCon + 0.5;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      col *= 1.0 - smoothstep(0.38, 0.92, distance(vUv, vec2(0.5))) * uVig;
      gl_FragColor = vec4(max(col, 0.0), c.a);
    }`});is.addPass(zc);var af="day",Kp=nf.day;async function lf(i){let t=nf[i]||nf.day;af=i,Kp=t;let e=await lM(t.sky);qe.background=e.back,qe.environment=e.env,qe.environmentIntensity=t.envInt,qe.backgroundIntensity=t.backInt,qe.fog=new Uo(t.fog,t.fogD),Gc.value.set(...t.sun).normalize(),mn.position.copy(Ls(0,4,0)).addScaledVector(Gc.value,95),mn.color.setHex(t.sunCol),mn.intensity=t.sunInt,kc.color.setHex(t.hemiSky),kc.groundColor.setHex(t.hemiGround),kc.intensity=t.hemiInt,Te.toneMappingExposure=t.exp,qp.value.setHex(t.deep),Yp.value.setHex(t.wSky),Zp.value.setHex(t.sunCol),$p.value=t.spec,Ds.ember.emissiveIntensity=t.glow*1.15,Ds.flame.emissiveIntensity=t.glow*1.35,Qu.uniforms.uAlpha.value=t.smokeAlpha,Qu.uniforms.uColor.value.setHex(t.smokeCol),Hc&&(Hc.amount=t.rays||0),of.strength=t.bloom,zc.uniforms.uCon.value=t.grade.con,zc.uniforms.uSat.value=t.grade.sat,zc.uniforms.uVig.value=t.grade.vig;let n=await Bp(i,qe);n&&n(),Xc()}function Xc(){Te.shadowMap.needsUpdate=!0}function cf(i,t){let e=Math.min(window.devicePixelRatio||1,Rn?1.5:2);Te.setPixelRatio(e),Te.setSize(i,t,!1),Cn.aspect=i/t,Cn.updateProjectionMatrix(),is.setPixelRatio(e),is.setSize(i,t),Pi.setSize(Math.round(i*e),Math.round(t*e)),of.setSize(Math.round(i*e),Math.round(t*e))}hp(Ii);Sp(Ii,Rn);var sf=Array.from({length:3},()=>{let i=new Wr(16749624,0,11.5,2);return i.userData={base:0,phase:Math.random()*6.28},qe.add(i),i});function jp(i,t,e){let n=bh.map(s=>({r:s,d:Math.hypot(i-s.lamp[0],t-s.lamp[1],(e-s.lamp[2])*.7)})).filter(s=>s.d<18).sort((s,r)=>s.d-r.d);for(let s=0;s<sf.length;s++){let r=sf[s],o=n[s];if(o){let[a,l,c,h,f]=o.r.lamp;r.position.copy(Ls(a,l,c+.45)),r.color.setHex(h),r.userData.base=f*.72}else r.userData.base=0}}function Ia(i){ns.value+=i;let t=Kp.lamp,e=Math.max(.45,Math.min(1.6,t*.92));for(let n of oM){let s=1+Math.sin(ns.value*5.2+n.userData.phase)*n.userData.flicker+Math.sin(ns.value*11.7+n.userData.phase*1.7)*n.userData.flicker*.4;n.intensity=n.userData.base*t*s}for(let n of sf){let s=1+Math.sin(ns.value*6.1+n.userData.phase)*.16;n.intensity=n.userData.base*e*s}for(let n of iM){let s=n.userData,r=ns.value*.92+s.phase;n.position.z=vi+.08+Math.sin(r)*.045,n.rotation.x=Math.sin(r*.8+1)*.022,n.rotation.y=Math.cos(r*.6)*.015}up(i),bp(ns.value)}function zn(){Te.info.reset(),rM(),is.render()}function Qp(){return Promise.all(Vp)}var qc=()=>({calls:Te.info.render.calls,tris:Te.info.render.triangles});var tm=Hf(),hM=new Set(["mud","ao","earthRoad"]),oo=[],Da={ms:0,interiorsBuilt:0},uM=ad.map(i=>({...i,built:!1,group:null}));function hf(i){let t=new Ne;t.tri=0;for(let[e,n]of Object.entries(i.shapes)){if(!n.f.length||!Ds[e])continue;let s=new Zt(Wc(n),Ds[e]);s.castShadow=!hM.has(e),s.receiveShadow=e!=="ao",s.name=e,t.add(s),t.tri+=n.f.length/3}for(let[e,n]of Object.entries(i.tiles)){if(!n.length)continue;let s=Wc(tm[e]),r=new Bo(s,Ds.tile,n.length),o=new Uint8Array(n.length*4),a=new ie;n.forEach(({m:l,c,n:h},f)=>{a.set(l[0],l[3],l[6],l[9],l[1],l[4],l[7],l[10],l[2],l[5],l[8],l[11],0,0,0,1),r.setMatrixAt(f,a),o.set([c[0]*160,c[1]*160,c[2]*160,uh([l[9],l[10],l[11]+.04],h)*255].map(u=>Math.min(255,u)),f*4)}),s.setAttribute("own",new Ss(o,4,!0)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),t.add(r),t.tri+=tm[e].f.length/3*n.length}return t}var Yc=i=>{i&&(Ii.remove(i),i.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}))};function fM(i){Yc(i.near),Yc(i.far),i.far=hf(ks(!1,i.seed,i.make)),i.near=i.back?null:hf(ks(!0,i.seed,i.make)),Ii.add(i.far),i.near&&(Ii.add(i.near),i.near.visible=!1)}function dM(){return[{name:"river",box:[-50,-50,50,-20],seed:101,make:dd},{name:"palisade",box:[-56,-22,56,-12],seed:201,make:pd},{name:"terrace",box:[-18,-12,16,32],seed:301,make:md},{name:"stilt",box:[-48,-12,-14,20],seed:401,make:gd},{name:"foundry",box:[8,-14,48,22],seed:501,make:xd},{name:"perimeter",box:[-120,-100,120,110],seed:601,make:_d,back:!0}]}async function em(i,t){let e=performance.now(),n=dM();Gf();for(let s of n)ks(!1,s.seed,s.make);for(let[s,r]of n.entries()){let o=oo.find(a=>a.name===r.name);o&&(Yc(o.near),Yc(o.far),oo.splice(oo.indexOf(o),1)),fM(r),oo.push(r),i?.(s+1,n.length),await t?.()}Da.ms=performance.now()-e,Xc()}var pM=Rn?15:kn?24:18;var mM=Rn?13.5:20,gM=Rn?11.5:17.5;function nm(i,t,e){for(let s of oo)if(s.near){let[r,o,a,l]=s.box,c=Math.hypot(Math.max(r-i,0,i-a),Math.max(o-t,0,t-l),Math.max(0,e-12)),h=s.close;s.close=c<pM+(h?2:0),s.near.visible=s.close,s.far.visible=!s.close}let n=!1;for(let s of uM){let[r,o,a]=s.center,l=Math.hypot(i-r,t-o,(e-a)*.6);!s.built&&l<mM&&(s.group=hf(ks(!0,s.seed,s.make)),Ii.add(s.group),s.built=!0,Da.interiorsBuilt++,n=!0),s.group&&(s.group.visible=l<gM)}n&&Xc()}var im=i=>{for(let t of oo)t.near&&(t.near.visible=!i&&t.close,t.far.visible=i||!t.close)};var Qt=null,ss=null,rs=null,Jc=null,Kc=null,jc=null,Zc=null,$c=null,os=!1,La=[0,-34,2],ao=!1;function xM(i){let t=Math.floor(i.sampleRate*3),e=i.createBuffer(1,t,i.sampleRate),n=e.getChannelData(0),s=0;for(let r=0;r<t;r++)s=(s+.04*(Math.random()*2-1))/1.04,n[r]=s*3;return e}var sm=[261.6,293.7,329.6,392,440,523.3];function rm(){if(!Qt||!os||Qt.state!=="running")return;let i=Math.hypot(La[0]+2,La[1]-15),t=Math.max(.012,Math.min(.12,2.3/(i+16)))*(ao?.55:1),e=Qt.currentTime;[0,.85].forEach((n,s)=>{let r=sm[Math.floor(Math.random()*sm.length)]*(s?1:.5);for(let[o,a,l]of[[1,1,3.8],[2.42,.28,2.1],[3.85,.1,1.2]]){let c=Qt.createOscillator(),h=Qt.createGain();c.type="sine",c.frequency.setValueAtTime(r*o,e+n),h.gain.setValueAtTime(1e-4,e+n),h.gain.exponentialRampToValueAtTime(t*a,e+n+.025),h.gain.exponentialRampToValueAtTime(1e-4,e+n+l),c.connect(h).connect(rs),c.start(e+n),c.stop(e+n+l+.05)}})}function _M(){if(!Qt||!os||Qt.state!=="running")return;let i=Qt.currentTime,t=Math.hypot(La[0]-30,La[1]-5);if(t<26){let e=Math.min(.08,1.1/(t+8))*(ao?.5:1);for(let n of[1180,1890,2740]){let s=Qt.createOscillator(),r=Qt.createGain();s.type="triangle",s.frequency.setValueAtTime(n+Math.random()*40,i),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(e*.4,i+.008),r.gain.exponentialRampToValueAtTime(1e-4,i+.35),s.connect(r).connect(rs),s.start(i),s.stop(i+.38)}}}function uf(i="door"){if(!Qt||!os||Qt.state!=="running")return;let t=Qt.currentTime,e=Qt.createOscillator(),n=Qt.createGain();if(i==="chest")e.type="triangle",e.frequency.setValueAtTime(340,t),e.frequency.exponentialRampToValueAtTime(620,t+.16),n.gain.setValueAtTime(.001,t),n.gain.exponentialRampToValueAtTime(.11,t+.02),n.gain.exponentialRampToValueAtTime(1e-4,t+.24);else{e.type="sawtooth",e.frequency.setValueAtTime(145,t),e.frequency.exponentialRampToValueAtTime(98,t+.22);let s=Qt.createBiquadFilter();s.type="lowpass",s.frequency.value=380,n.gain.setValueAtTime(.001,t),n.gain.exponentialRampToValueAtTime(.08,t+.04),n.gain.exponentialRampToValueAtTime(1e-4,t+.26),e.connect(s).connect(n).connect(ss),e.start(t),e.stop(t+.28);return}e.connect(n).connect(ss),e.start(t),e.stop(t+.26)}function om(){if(!Qt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Qt=new i,ss=Qt.createGain(),ss.gain.value=0,ss.connect(Qt.destination),rs=Qt.createBiquadFilter(),rs.type="lowpass",rs.frequency.value=16e3,rs.connect(ss);let t=xM(Qt),e=Qt.createBufferSource();e.buffer=t,e.loop=!0;let n=Qt.createBiquadFilter();n.type="bandpass",n.frequency.value=320,n.Q.value=.8,Jc=Qt.createGain(),Jc.gain.value=.08,e.connect(n).connect(Jc).connect(rs),e.start();let s=Qt.createBufferSource();s.buffer=t,s.loop=!0;let r=Qt.createBiquadFilter();r.type="bandpass",r.frequency.value=720,r.Q.value=1.5,Kc=Qt.createGain(),Kc.gain.value=.05,s.connect(r).connect(Kc).connect(rs),s.start();let o=Qt.createBufferSource();o.buffer=t,o.loop=!0;let a=Qt.createBiquadFilter();a.type="bandpass",a.frequency.value=180,a.Q.value=.9,jc=Qt.createGain(),jc.gain.value=0,o.connect(a).connect(jc).connect(ss),o.start(),document.addEventListener("visibilitychange",()=>{Qt&&(document.hidden?Qt.suspend():os&&Qt.resume())})}return os=!os,os?(Qt.resume(),ss.gain.setTargetAtTime(.55,Qt.currentTime,.25),rm(),Zc=setInterval(rm,9500),$c=setInterval(_M,3200)):(ss.gain.setTargetAtTime(0,Qt.currentTime,.2),Zc&&(clearInterval(Zc),Zc=null),$c&&(clearInterval($c),$c=null)),os}function am(i,t,e,n=null){if(La=[i,t,e],ao=!!n,!Qt||!os)return;let s=Qt.currentTime,r=Math.max(Math.max(0,1-Math.abs(t+33)/26),Math.max(0,1-Math.hypot(i+30,t-3)/22)),o=ao?.34:1;rs.frequency.setTargetAtTime(ao?640:16e3,s,.22),Jc.gain.setTargetAtTime((.03+r*.14)*o,s,.25),Kc.gain.setTargetAtTime((.04+(e>4?.07:.02))*o,s,.25),jc.gain.setTargetAtTime(ao?.095:0,s,.25)}var Qc=document.getElementById("say"),vM=document.getElementById("wait"),ff=document.getElementById("hint"),MM=document.getElementById("count"),lm=document.getElementById("why"),um=document.getElementById("places"),th=document.getElementById("pass"),df=document.getElementById("sound"),eh=document.getElementById("action"),pf=document.getElementById("room"),nh=document.getElementById("stick"),fm=document.getElementById("knob"),zt=[...Mi[0].at],fr=Mi[0].yaw,co=Mi[0].pitch,xf=0,cm=null,yf=!1,hm=null,mf=(i,t)=>ld.some(([e,n,s,r])=>i>=e&&i<=s&&t>=n&&t<=r),gf=(i,t,e=.36)=>cd.some(([n,s,r,o])=>i>=n-e&&i<=r+e&&t>=s-e&&t<=o+e);function dm(){let i=Uu(zt[0],zt[1],zt[2]);if(!i||Pn){eh.hidden=!0;return}eh.hidden=!1;let t=i.item.open?"Close":"Open";eh.textContent=`${t} ${i.item.cfg.label} [E]`}function Na(){Cn.position.copy(Ls(zt[0],zt[1],zt[2])),Cn.rotation.order="YXZ",Cn.rotation.y=-fr,Cn.rotation.x=co,Cn.rotation.z=0,nm(zt[0],zt[1],zt[2]),jp(zt[0],zt[1],zt[2]);let i=Ha(zt[0],zt[1],zt[2]);am(zt[0],zt[1],zt[2],i),(i?.id||null)!==hm&&(hm=i?.id||null,i?(pf.textContent=`Indoors \xB7 ${i.name}`,pf.hidden=!1):pf.hidden=!0),dm()}function Sf(i,t=6500){ff.textContent=i||"",ff.style.opacity=i?"1":"0",clearTimeout(cm),i&&!Pn&&(cm=setTimeout(()=>{ff.style.opacity="0"},t))}function pm(){let i=pp(zt[0],zt[1],zt[2]);return i?(uf(i.kind),Sf(i.text,i.kind==="chest"?8e3:4e3),dm(),Pn&&(Ia(.5),zn()),i):null}eh.onclick=()=>pm();function sh(i){let t=typeof i=="number"?i:Mi.findIndex(n=>n.name.toLowerCase().includes(String(i).toLowerCase())),e=Mi[t>=0?t:0];xf=t>=0?t:0,zt=[...e.at],fr=e.yaw,co=e.pitch,Na(),Sf(e.hint),[...um.children].forEach((n,s)=>n.setAttribute("aria-pressed",s===xf?"true":"false"))}Mi.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i.name,e.setAttribute("aria-pressed",t===0?"true":"false"),e.onclick=()=>sh(t),um.append(e)});var mm=[...document.querySelectorAll("[data-mood]")];async function gm(i){mm.forEach(t=>t.setAttribute("aria-pressed",t.dataset.mood===i?"true":"false")),await lf(i),Pn&&zn()}mm.forEach(i=>{i.onclick=()=>gm(i.dataset.mood)});kn&&(th.hidden=!1,th.onclick=()=>{cr.value=cr.value>.5?0:1,th.setAttribute("aria-pressed",cr.value>.5?"true":"false"),th.textContent=`Pass 1+: ${cr.value>.5?"on":"off"}`,Pn&&zn()});df.onclick=()=>{let i=om();df.setAttribute("aria-pressed",i?"true":"false"),df.textContent=`Sound: ${i?"on":"off"}`};var ai=new Set;window.addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||(ai.add(i.code),(i.code==="KeyE"||i.code==="Space")&&pm()&&i.preventDefault(),i.key>="1"&&i.key<=String(Mi.length)&&sh(Number(i.key)-1))});window.addEventListener("keyup",i=>ai.delete(i.code));var ih=null,_f=0,vf=0,Ua=null,Mf=[0,0],Fa=[0,0],lo=Te.domElement;lo.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"&&i.clientX<window.innerWidth*.42&&Ua===null){Ua=i.pointerId,Mf=[i.clientX,i.clientY],Fa=[0,0],nh.style.left=`${i.clientX-48}px`,nh.style.top=`${i.clientY-48}px`,fm.style.transform="translate(0,0)",nh.hidden=!1,lo.setPointerCapture(i.pointerId);return}ih=i.pointerId,_f=i.clientX,vf=i.clientY,lo.setPointerCapture(i.pointerId)});lo.addEventListener("pointermove",i=>{if(i.pointerId===Ua){let t=i.clientX-Mf[0],e=i.clientY-Mf[1],n=Math.hypot(t,e),s=36,r=n>s?s/n:1;Fa=[t*r/s,e*r/s],fm.style.transform=`translate(${t*r}px,${e*r}px)`}else i.pointerId===ih&&(fr+=(i.clientX-_f)*.0042,co=Math.max(-1.25,Math.min(1.25,co-(i.clientY-vf)*.0038)),_f=i.clientX,vf=i.clientY,Na(),Pn&&zn())});var xm=i=>{i.pointerId===Ua&&(Ua=null,Fa=[0,0],nh.hidden=!0),i.pointerId===ih&&(ih=null)};lo.addEventListener("pointerup",xm);lo.addEventListener("pointercancel",xm);function yM(i){let t=0,e=0;if((ai.has("KeyW")||ai.has("ArrowUp"))&&(t+=1),(ai.has("KeyS")||ai.has("ArrowDown"))&&(t-=1),(ai.has("KeyD")||ai.has("ArrowRight"))&&(e+=1),(ai.has("KeyA")||ai.has("ArrowLeft"))&&(e-=1),t-=Fa[1],e+=Fa[0],Math.abs(t)<.01&&Math.abs(e)<.01)return;let n=ai.has("ShiftLeft")||ai.has("ShiftRight")?9.2:4.6,s=Math.sin(fr),r=Math.cos(fr),o=(s*t+r*e)*n*i,a=(r*t-s*e)*n*i;if(zt[2]>11.5){zt[0]+=o*2.2,zt[1]+=a*2.2,Na();return}let l=zt[0]+o,c=zt[1]+a,h=dp(l,c,zt[2]);h&&(uf("door"),Sf(`Entered ${h}`,3200)),mf(l,c)&&!gf(l,c)?(zt[0]=l,zt[1]=c):mf(l,zt[1])&&!gf(l,zt[1])?zt[0]=l:mf(zt[0],c)&&!gf(zt[0],c)&&(zt[1]=c);let f=ps(zt[0],zt[1],zt[2]-1.72)+1.72;zt[2]+=(f-zt[2])*Math.min(1,i*10),Na()}window.addEventListener("resize",()=>{cf(window.innerWidth,window.innerHeight),Pn&&yf&&zn()});window.trial={three:Te,scene:qe,camera:Cn,PLACES:Mi,ready:()=>yf,go:i=>{sh(i),Pn&&zn()},pose:(i,t,e,n,s)=>{zt=[i,t,e],fr=n,co=s,Na(),Pn&&zn()},mood:i=>gm(i),step:i=>Ia(i),draw:()=>zn(),onlyFar:i=>{im(i),Pn&&zn()},openDoor:(i,t=!0)=>{mp(i,t,!0),Pn&&zn()},openAllDoors:(i=!0)=>{gp(i,!0),Pn&&zn()},openChest:(i,t=!0)=>{xp(i,t,!0),Pn&&zn()},inRoom:()=>Ha(zt[0],zt[1],zt[2])?.name||null,bake:(i=1)=>qu(Te,qe,i),info:()=>({mood:af,place:Mi[xf]?.name,room:Ha(zt[0],zt[1],zt[2])?.id||null,interiorsBuilt:Da.interiorsBuilt,pos:zt,yaw:fr,pitch:co,buildMs:Math.round(Da.ms),...qc()}),work:qc};async function SM(){try{if(cf(window.innerWidth,window.innerHeight),Qc.textContent="Building ~500 BCE Spring & Autumn Wu-Yue Town\u2026",await em((s,r)=>{Qc.textContent=`Building Wu-Yue zones (${s}/${r})\u2026`},()=>new Promise(s=>setTimeout(s,0))),Qc.textContent="Loading textures & Jiangnan marsh sky\u2026",await Qp(),await lf("day"),sh(0),yf=!0,vM.hidden=!0,Pn){Ia(.05),zn();return}let i=performance.now(),t=0,e=i,n=s=>{requestAnimationFrame(n);let r=Math.min(.05,(s-i)/1e3);if(i=s,yM(r),Ia(r),zn(),t++,s-e>750){let o=qc();MM.textContent=`${Math.round(t*1e3/(s-e))} fps \xB7 ${o.calls} draws \xB7 ${(o.tris/1e3).toFixed(0)}k tris`,t=0,e=s}};requestAnimationFrame(n)}catch(i){console.error(i),Qc.textContent="Failed to start WebGL scene",lm.textContent=String(i?.message||i),lm.hidden=!1}}SM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
