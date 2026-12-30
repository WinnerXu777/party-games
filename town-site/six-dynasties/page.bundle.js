(()=>{var sr=4,Mi=i=>{sr=i},dn=()=>{sr=sr+1831565813|0;let i=Math.imul(sr^sr>>>15,1|sr);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},$=(i=0,t=1)=>i+(t-i)*dn(),De=(i,t,e)=>Math.min(e,Math.max(t,i)),it=(i,t,e)=>i+(t-i)*e,Ps=(i,t,e)=>{let n=De((e-i)/(t-i),0,1);return n*n*(3-2*n)},kt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],$c=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ke=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ae=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},io=[],uf=[];for(let i=0;i<9;i++)io.push(ae([$(-1,1),$(-1,1),$(-1,1)]).map(t=>t*.6*Math.pow(5/.6,i/8)*2.2)),uf.push($(0,7));var Np=io.map((i,t)=>1/Math.pow(3.2,t/8)/2.6);function so(i,t,e,n){let s=0;for(let r=0;r<9;r++)s+=Math.sin((i*io[r][0]+t*io[r][1]+e*io[r][2])/n+uf[r])*Np[r];return s}var is=(i=0,t=0,e=0)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),a=Math.cos(e),l=Math.sin(e);return[[a*r,l*r,-o],[a*o*s-l*n,l*o*s+a*n,r*s],[a*o*n+l*s,l*o*n-a*s,r*n]]},Is=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],ff=(i,t)=>t.map(e=>Is(i,e));var Up=[];{let i=Math.PI*(3-Math.sqrt(5));for(let t=0;t<26;t++){let e=1-(t+.5)/26,n=Math.sqrt(1-e),s=t*i;Up.push([n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)])}}var gf={at:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],flip:!1},Fn=gf,jc=i=>kt(Fn.at,Is(Fn.R,i)),ro=i=>Is(Fn.R,i);function Ft([i,t,e=0],{quarter:n=0,mirrored:s=!1,angle:r=0}={},o){let a=Fn,l=is(0,0,n*Math.PI/2+r);s&&(l[0]=l[0].map(c=>-c)),Fn={at:jc([i,t,e]),R:ff(Fn.R,l),flip:Fn.flip!==s};try{return o()}finally{Fn=a}}var Fp=[],xf=new Map,Jc=new Map,rr=1.8,df=2,pf=Array.from({length:16},(i,t)=>{let e=1-(t+.5)/16,n=Math.sqrt(1-e),s=t*Math.PI*(3-Math.sqrt(5));return[n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)]}),_f=()=>{Fp=[],xf=new Map,Jc=new Map};function Qc(i,t){let e=`${Math.round(i[0]/.16)},${Math.round(i[1]/.16)},${Math.round(i[2]/.16)},${Math.round(t[0]*1.3)},${Math.round(t[1]*1.3)},${Math.round(t[2]*1.3)}`,n=Jc.get(e);if(n!==void 0)return n;let s=ae(Math.abs(t[2])<.9?[t[1],-t[0],0]:[0,t[2],-t[1]]),r=ke(t,s),o=kt(i,t,.03),a=0,l=(xf.get(Math.floor(o[0]/df)*4096+Math.floor(o[1]/df))||[]).filter(c=>o[2]>c[2]-rr&&o[2]<c[5]+rr&&!(o[0]>c[0]&&o[0]<c[3]&&o[1]>c[1]&&o[1]<c[4]&&o[2]>c[2]&&o[2]<c[5]));for(let c of pf){let h=[s[0]*c[0]+r[0]*c[1]+t[0]*c[2],s[1]*c[0]+r[1]*c[1]+t[1]*c[2],s[2]*c[0]+r[2]*c[1]+t[2]*c[2]],f=h[2]<0&&o[2]>0?Math.min(rr,-o[2]/h[2]):rr;for(let u of l){let p=0,g=f;for(let v=0;v<3&&p<g;v++){let m=1/(h[v]||1e-9),d=(u[v]-o[v])*m,_=(u[v+3]-o[v])*m;p=Math.max(p,Math.min(d,_)),g=Math.min(g,Math.max(d,_))}p<g&&(f=p)}a+=f>=rr?1:Math.pow(Math.max(0,f/rr),.7)*.85}return n=.08+.92*a/pf.length,Jc.set(e,n),n}var Kc=class{constructor(){this.k=0,this.p=new Float32Array(3072),this.n=new Int8Array(4096),this.t=new Float32Array(2048),this.c=new Uint8Array(4096),this.f=[]}point(t,e,n,s,r,o=1){if(this.k*3+3>this.p.length)for(let l of"pntc"){let c=new this[l].constructor(this[l].length*2);c.set(this[l]),this[l]=c}let a=this.k++;t=jc(t),e=ro(e),this.p.set(t,a*3);for(let l=0;l<3;l++)this.n[a*4+l]=De(Math.round(e[l]*127),-127,127);this.t[a*2]=n,this.t[a*2+1]=s;for(let l=0;l<3;l++)this.c[a*4+l]=De((r.length?r[l]:r)*160,0,255);return this.c[a*4+3]=De(Qc(t,e)*o*255,0,255),a}face(t,e,n){Fn.flip?this.f.push(t,n,e):this.f.push(t,e,n)}grid(t,e,n,s,r){for(let o=0;o<e-1;o++)for(let a=0;a<n-1;a++){if(r?.(o,a))continue;let l=t+o*n+a;s?(this.face(l,l+1,l+n),this.face(l+1,l+n+1,l+n)):(this.face(l,l+n,l+1),this.face(l+1,l+n,l+n+1))}}},yi=null,Xt=!0,Dn=i=>yi.shapes[i]||=new Kc;function or(i,t,e){let n=[yi,Xt];yi={shapes:{},tiles:{pan:[],cover:[],disc:[],drip:[]}},Xt=i,Mi(t);try{return e(),yi}finally{[yi,Xt]=n}}var ar=(...i)=>Mi(i.reduce((t,e)=>Math.imul(t^Math.round(e*1e3),1540483477)^t>>>13,7)),th=i=>i.length?i:[i,i,i];var Op=[[1,0,0],[0,1,0],[0,0,1]];function N(i,t,e,{R:n=Op,r:s=.006,seg:r=1,grain:o=2,scale:a=1,tint:l=1,rough:c=0,lump:h=.15,col:f=null,skip:u="",even:p=!1,keep:g=!1}={}){let v=[$(),$()],m=dn()<.5,d=p?1:$(.87,1.07),_=[$(-50,50),$(-50,50),$(-50,50)],S=e.map(A=>A/2),M=[...e].sort((A,R)=>A-R);if(!Xt&&!g&&M[1]<.07)return;let w=Dn(i),E=th(l).map(A=>A*d),x=Xt&&M[0]>.035;s=x?Math.min(s,Math.min(...S)*.95):0,Xt||(c=0);let y=A=>{if(!x)return[-A,A];let R=c?Math.max(1,Math.ceil(2*(A-s)/r)):1,D=[-A];for(let U=0;U<=R;U++)D.push(-A+s+2*(A-s)*U/R);return D.push(A),D},I=S.map(y);for(let A=0;A<3;A++){let[R,D]=[0,1,2].filter(U=>U!==A);for(let U of[-1,1]){if(u.includes("xyz"[A]+(U<0?"-":"+")))continue;let P=A!==o?o:R,O=A!==o?R===o?D:R:D,k=w.k;for(let z of I[R])for(let nt of I[D]){let G=[0,0,0];G[R]=z,G[D]=nt,G[A]=U*S[A];let Y=[0,0,0],Q=G;if(Y[A]=U,x){let Z=G.map((dt,St)=>De(dt,-(S[St]-s),S[St]-s));Y=ae([G[0]-Z[0],G[1]-Z[1],G[2]-Z[2]]),Q=kt(Z,Y,s)}c&&(Q=kt(Q,Y,c*so(Q[0]+_[0],Q[1]+_[1],Q[2]+_[2],h)));let lt=G[O]/a+v[0]+A*.37,bt=G[P]/a+v[1];f&&(lt=f[0]+.012+(f[1]-f[0]-.024)*De((G[O]*(m?-1:1)+S[O])/(2*S[O]),0,1)),w.point(kt(Is(n,Q),t),Is(n,Y),lt,bt,E)}w.grid(k,I[R].length,I[D].length,U>0==(A===1))}}}function ee(i,t,e,n,{up:s=[0,0,1],mat:r="timber",...o}={}){let a=ae(kt(t,i,-1));Math.abs($c(a,s))>.95&&(s=[0,1,0]);let l=ae(ke(s,a));N(r,[0,1,2].map(c=>(i[c]+t[c])/2),[e,n,Math.hypot(...kt(t,i,-1))],{R:[l,ke(a,l),a],r:.012,seg:.6,...o})}function mt(i,t,e,n,{r1:s=n,sides:r=10,rows:o=1,tint:a=1,scale:l=1,cap:c=!0,bulge:h=null,open:f=1,keep:u=!1}={}){let p=$(.9,1.05),g=[$(),$()];if(!Xt){if(Math.max(n,s)<.035&&!u)return;r=Math.min(r,6),o=Math.min(o,5)}let v=kt(e,t,-1),m=Math.hypot(...v),d=ae(v),_=ae(ke(Math.abs(d[1])<.9?[0,1,0]:[1,0,0],d)),S=ke(d,_),M=Dn(i),w=M.k,E=th(a).map(y=>y*p),x=y=>h?h(y):n+(s-n)*y;for(let y=0;y<=o;y++){let I=y/o,A=x(I),R=(x(Math.min(1,I+.01))-x(Math.max(0,I-.01)))/(.02*m);for(let D=0;D<=r;D++){let U=D/r*2*Math.PI,P=kt(kt([0,0,0],_,Math.cos(U)),S,Math.sin(U));M.point(kt(kt(t,d,I*m),P,A),ae(kt(P,d,-R)),U*Math.max(n,s)/l+g[0],I*m/l+g[1],E,f)}}if(M.grid(w,o+1,r+1,!0),!!c)for(let[y,I]of[[0,-1],[1,1]]){let A=d.map(O=>O*I),R=x(y),D=kt(t,d,y*m),U=M.point(D,A,g[0],g[1],E.map(O=>O*.8),f),P=[];for(let O=0;O<=r;O++){let k=O/r*2*Math.PI;P.push(M.point(kt(kt(D,_,R*Math.cos(k)),S,R*Math.sin(k)),A,g[0]+R*Math.cos(k)/l,g[1]+R*Math.sin(k)/l,E.map(z=>z*.8),f))}for(let O=0;O<r;O++)I>0?M.face(U,P[O],P[O+1]):M.face(U,P[O+1],P[O])}}function ue(i,t,e,n,{uv:s=null,tint:r=1,flip:o=!1,both:a=!1,open:l=1,shade:c=null}={}){let h=Dn(i),f=th(r);Xt||(e=Math.max(1,Math.ceil(e/3)),n=Math.max(1,Math.ceil(n/3)));for(let u of a?[1,-1]:[1]){let p=u>0===o,g=h.k;for(let v=0;v<=e;v++)for(let m=0;m<=n;m++){let d=v/e,_=m/n,S=.001,M=t(d,_),w=ae(ke(kt(t(d,Math.min(1,_+S)),t(d,Math.max(0,_-S)),-1),kt(t(Math.min(1,d+S),_),t(Math.max(0,d-S),_),-1)));p||(w=w.map(y=>-y));let E=s?s(d,_,M):[M[0],M[2]],x=c?c(d,_):1;h.point(M,w,E[0],E[1],f.map(y=>y*x),l)}h.grid(g,e+1,n+1,p)}}var Bp=.22,Ea=.165;function mf(i,t,e,n,s,r,o=1){Fn.flip&&(e=e.map(h=>-h));let a=jc(t),l=De(.8+.3*(dn()+dn()-1),.4,1.15)*r,c=$(-.05,.07);yi.tiles[i].push({m:[...ro(e),...ro(n).map(h=>h*o),...ro(s),...a],c:[l*(1+c),l,l*(1-c)],n:ro(s)})}function oi(i,t,e,n,{keep:s=null,tint:r=.8,slip:o=.01,under:a=!0,rafters:l=.62,ends:c=!0,moss:h=0}={}){let f=Math.max(1,Math.round((e-t)/Bp)),u=(e-t)/f,p=Math.floor(n/Ea),g=(v,m)=>{let d=ae(kt(i(v,m+.05),i(v,m-.05),-1)),_=ae(kt(i(v+.05,m),i(v-.05,m),-1)),S=ke(_,d);return S[2]<0&&(S=S.map(M=>-M),_=_.map(M=>-M)),[_,d,S]};for(let v=0;v<f;v++)for(let[m,d,_]of[["pan",t+(v+.25)*u,0],["cover",t+(v+.75)*u,.034]]){let S=$(.92,1.06)*r;if(Xt){for(let M=0;M<p;M++){let w=M*Ea;if(s&&!s(d,w+Ea/2))continue;let[E,x,y]=g(d,w+.08),I=$(-.02,.02)-.1,A=ae(kt(x,y,I)),R=ae(kt(E,x,$(-.03,.03)));mf(m,kt(kt(i(d,w-(dn()<o?$(.01,.05):0)),y,.055+_),E,$(-.004,.004)),R,A,ke(R,A)[2]<0?ke(A,R):ke(R,A),S*(1-h*Ps(-.2,.8,so(d,w,1,.9))*.35))}if(c&&(!s||s(d,.02))){let[M,w,E]=g(d,.05);mf(m==="cover"?"disc":"drip",kt(i(d,-.006),E,.05+_),M,w,E,S)}}else{let M=0,w=n;if(s){for(;M<n&&!s(d,M);)M+=.1;for(w=M;w<n&&s(d,w);)w+=.1}if(w-M<.1)continue;let E=Dn("lane"),x=E.k,y=3,I=m==="cover"?[[-.07,0,-.8],[-.04,.045,-.4],[.04,.045,.4],[.07,0,.8]]:[[-.09,.02,.3],[.09,.02,-.3]];for(let R=0;R<=y;R++){let D=it(M,w,R/y),[U,,P]=g(d,De(D,.05,n-.05));for(let[O,k,z]of I)E.point(kt(kt(i(d,D),U,O),P,.055+_+k),ae(kt(P,U,z)),d+O,D,[S*.5,S*.5,S*.5])}let[A]=g(d,n/2);E.grid(x,y+1,I.length,A[0]*g(d,n/2)[1][1]-A[1]*g(d,n/2)[1][0]>0)}}if(a){let[v,m]=g((t+e)/2,n/2),d=v[0]*m[1]-v[1]*m[0]>0;for(let[_,S]of[[.012,1],[-.012,-1]]){let M=Dn("board"),w=M.k,E=Xt?6:3,x=Math.max(2,Math.ceil((e-t)/(Xt?.8:2)));for(let A=0;A<=E;A++)for(let R=0;R<=x;R++){let D=it(t,e,R/x),U=n*A/E;if(s)for(;U>0&&!s(D,U);)U-=.05;let P=g(D,De(U,.05,n-.05))[2];M.point(kt(i(D,U),P,_),P.map(O=>O*S),U/2,D/2,.75)}let y=g(t,.1),I=ke(kt(i(e,.1),i(t,.1),-1),y[1])[2]>0;M.grid(w,E+1,x+1,I===S>0)}}if(Xt&&l)for(let v=0;v<Math.round((e-t)/.24);v++){let m=t+.12+v*.24;if(m>e-.05||s&&!s(m,l*.7))continue;let d=g(m,.1)[2];mt("timber",kt(i(m,.03),d,-.05),kt(i(m,l),d,-.05),.034,{sides:5,tint:.8})}}function vf(){let i={},t=[Fn,yi,Xt];Fn=gf,Xt=!0;let e=s=>{yi={shapes:{}},s(Dn("s"));let r=yi.shapes.s;for(let o=0;o<r.k;o++)r.c[o*4+3]=255;return r},n=(s,r,o,a)=>l=>{let c=(s*s/4+r*r)/(2*r),h=Math.asin(Math.min(1,s/2/c)),f=p=>{let g=h*(p/a*2-1);return[[c*Math.sin(g),o*(c*Math.cos(g)-(c-r))],[Math.sin(g)*o,Math.cos(g)]]},u=l.k;for(let p of[0,Ea+.045])for(let g=0;g<=a;g++){let[v,m]=f(g);l.point([v[0],p,v[1]],[m[0],0,m[1]],v[0],p,.62)}l.grid(u,2,a+1,!0),u=l.k;for(let p of[0,-.02])for(let g=0;g<=a;g++){let[v]=f(g);l.point([v[0],0,v[1]+p],[0,-1,0],v[0],p,.6)}l.grid(u,2,a+1,!1)};return i.pan=e(n(.19,.036,-1,3)),i.cover=e(n(.145,.05,1,5)),i.disc=e(s=>{let o=s.point([0,-.012,.004],[0,-1,0],.5,.5,.42),a=[];for(let l=0;l<=10;l++){let c=l/10*2*Math.PI,h=Math.cos(c),f=Math.sin(c);a.push(s.point([h*.07,-.01,f*.054],ae([h*.5,-1,f*.5]),h*.07,f*.05,.68))}for(let l=0;l<10;l++)s.face(o,a[l],a[l+1])}),i.drip=e(s=>{let r=[[-.088,0],[-.06,-.045],[0,-.08],[.06,-.045],[.088,0],[0,-.03]].map(([o,a])=>s.point([o,-.008,a],[o*3,-.95,a],o,a,.62));for(let[o,a]of[[0,1],[1,2],[2,3],[3,4]])s.face(r[5],r[o],r[a])}),[Fn,yi,Xt]=t,i}function ss(i,t,e,n,s){if(!Xt)return;let r=Dn("grass");for(let o=0;o<s;o++){let a=$(0,6.283),l=n*$(.45,1.15),c=.0022*(1+n*5),h=[Math.cos(a),Math.sin(a),0],f=[-h[1],h[0],0],u=kt([i,t,e],h,$(0,.02)),p=l*$(.15,.75),g=dn()**2,v=$(.7,1.25),m=[it(.12,.36,g)*v,it(.2,.31,g)*v,it(.05,.13,g)*v],d=ae(kt([0,0,1],h,.35)),_=r.k;for(let S=0;S<4;S++){let M=S/3,w=kt(kt(u,h,M*M*p),[0,0,1],(M-.3*M**3)*l),E=c*(1-M)**.6;r.point(kt(w,f,-E),d,0,M*n,m.map(x=>x*(.45+.55*M))),r.point(kt(w,f,E),d,0,M*n,m.map(x=>x*(.45+.55*M)))}r.grid(_,4,2,!1)}}function Ds(i,t,e,n,s,r,{dir:o=0,folds:a=3}={}){let l=$(0,6);ue("cloth",(c,h)=>{let f=.03*Math.sin(h*a*6.283+l)*(.4+c);return o?[i+f,t+h*n,e-c*s]:[i+h*n,t+f,e-c*s]},5,Math.max(6,Math.round(a*5)),{uv:(c,h)=>[h*n,c*s],tint:r})}var yf=[.95,.9,.82],Sf=[.68,.67,.64];var Gp=[.32,.36,.31],oo=[.46,.4,.3];function Vp(i,t,e){return[it(i[0],t[0],e),it(i[1],t[1],e),it(i[2],t[2],e)]}function rs(i,t){let e=i.length-1,n=De(t,0,1)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,o=r*r,a=o*r,l=i[Math.max(0,s-1)],c=i[s],h=i[Math.min(e,s+1)],f=i[Math.min(e,s+2)];return[0,1,2].map(u=>.5*(2*c[u]+(-l[u]+h[u])*r+(2*l[u]-5*c[u]+4*h[u]-f[u])*o+(-l[u]+3*c[u]-3*h[u]+f[u])*a))}function ai(i,t,e,{rows:n=18,sides:s=12,scale:r=1,tint:o=1,capEnd:a=!0,capStart:l=!1,twist:c=0}={}){let h=Xt?n:Math.max(4,Math.round(n*.42)),f=Xt?s:Math.max(6,Math.round(s*.55)),u=Dn(i),p=u.k,g=o.length?o:[o,o,o],v=$(0,1),m=$(0,1),d=[],_=[0],S=[],M=[],w=[];for(let y=0;y<=h;y++){let I=rs(t,y/h);d.push(I),y>0&&_.push(_[y-1]+Math.hypot(I[0]-d[y-1][0],I[1]-d[y-1][1],I[2]-d[y-1][2]))}for(let y=0;y<=h;y++){let I=d[Math.max(0,y-1)],A=d[Math.min(h,y+1)],R=ae([A[0]-I[0],A[1]-I[1],A[2]-I[2]]);if(S.push(R),y===0){let D=Math.abs(R[2])<.9?[0,0,1]:[1,0,0],U=ae(ke(D,R));M.push(U),w.push(ke(R,U))}else{let D=M[y-1],U=D[0]*R[0]+D[1]*R[1]+D[2]*R[2],P=[D[0]-R[0]*U,D[1]-R[1]*U,D[2]-R[2]*U],O=ae(Math.hypot(...P)>1e-5?P:ke([1,0,0],R));M.push(O),w.push(ke(R,O))}}let E=Math.max(.03,e(.3,0)),x=(y,I)=>{let A=y/h,R=Math.max(.004,e(A,I)),D=Math.cos(I+A*c),U=Math.sin(I+A*c),P=[M[y][0]*D+w[y][0]*U,M[y][1]*D+w[y][1]*U,M[y][2]*D+w[y][2]*U];return[d[y][0]+P[0]*R,d[y][1]+P[1]*R,d[y][2]+P[2]*R]};for(let y=0;y<=h;y++){let I=y/h,A=_[y]/r+m,R=.88+.16*Ps(0,.45,I);for(let D=0;D<=f;D++){let U=D/f*6.2831853,P=x(y,U),O=x(y,U+.08),k=x(y,U-.08),z=x(Math.min(h,y+1),U),nt=x(Math.max(0,y-1),U),G=[O[0]-k[0],O[1]-k[1],O[2]-k[2]],Y=[z[0]-nt[0],z[1]-nt[1],z[2]-nt[2]],Q=ae(ke(G,Y)),lt=D/f*(6.2831853*E)/r+v;u.point(P,Q,lt,A,g.map(bt=>bt*R))}}if(u.grid(p,h+1,f+1,!0),a){let y=u.point(d[h],S[h],v,m,g.map(A=>A*.85)),I=[];for(let A=0;A<=f;A++)I.push(u.point(x(h,A/f*6.2831853),S[h],v,m,g.map(R=>R*.85)));for(let A=0;A<f;A++)u.face(y,I[A],I[A+1])}if(l){let y=S[0].map(R=>-R),I=u.point(d[0],y,v,m,g.map(R=>R*.75)),A=[];for(let R=0;R<=f;R++)A.push(u.point(x(0,R/f*6.2831853),y,v,m,g.map(D=>D*.75)));for(let R=0;R<f;R++)u.face(I,A[R+1],A[R])}return{P:d,T:S,N:M,B:w,arc:_}}function pn(i,t,e,n,s=n,r=.45){let o=Dn("ao"),a=o.k,l=10,c=[r,r,r],h=o.point([i,t,e+.009],[0,0,1],.5,.5,c,1);for(let f=0;f<=l;f++){let u=f/l*6.2831853;o.point([i+Math.cos(u)*n,t+Math.sin(u)*s,e+.009],[0,0,1],.5+.5*Math.cos(u),.5+.5*Math.sin(u),c,1)}for(let f=0;f<l;f++)o.face(h,a+1+f,a+2+f)}function Hn(i,t,e,n,s,r,{tint:o=1,u0:a=0,v0:l=0,u1:c=1,v1:h=1,open:f=1}={}){let u=Dn(i),p=o.length?o:[o,o,o],g=u.point(t,r,a,h,p,f),v=u.point(e,r,c,h,p,f),m=u.point(n,r,c,l,p,f),d=u.point(s,r,a,l,p,f);u.face(g,v,m),u.face(g,m,d)}function bf(i,t,e,n=1){if(!Xt)return;let s=n;mt("iron",[i,t,e],[i,t,e-.18*s],.008*s,{sides:5}),mt("bronze",[i,t,e-.17*s],[i,t,e-.36*s],.045*s,{r1:.075*s,sides:10,rows:3,tint:oo,bulge:r=>s*(.042+.036*r*r)}),Ds(i-.025*s,t,e-.36*s,.05*s,.16*s,oo,{folds:1})}function eh(i,t,e,n=1){if(!Xt)return;ar(n,97);let s=$(.14,.3),r=$(-.04,.04),o=$(-.04,.04),a=i+r,l=t+o,c=e+s;mt("bambooCulm",[i,t,e-.25],[a,l,c],.009,{sides:5,tint:[.18,.3,.14]});let h=dn()<.38,f=h?6:10,u=Dn("lotusFlower");for(let p=0;p<(h?1:2);p++){let g=p===0?f:7,v=h?.28:p===0?.92:.48,m=(h?.085:p===0?.105:.082)*$(.9,1.15),d=m*.48;for(let _=0;_<g;_++){let S=(_+p*.5)/g*6.2831853+$(-.1,.1),M=Math.cos(S),w=Math.sin(S),E=-w,x=M,y=[a+M*Math.sin(v)*m,l+w*Math.sin(v)*m,c+Math.cos(v)*m],I=[a+M*Math.sin(v*.72)*m*.54,l+w*Math.sin(v*.72)*m*.54,c+Math.cos(v*.72)*m*.54],A=ae([M*Math.cos(v),w*Math.cos(v),Math.sin(v)+.35]),R=h?[1,.74,.8]:[1,.82+p*.08,.86+p*.06],D=u.point([a,l,c],A,.5,1,R),U=u.point([I[0]-E*d,I[1]-x*d,I[2]],A,.05,.45,R),P=u.point(y,A,.5,0,R),O=u.point([I[0]+E*d,I[1]+x*d,I[2]],A,.95,.45,R);u.face(D,U,P),u.face(D,P,O)}}h||mt("lotusFlower",[a,l,c],[a,l,c+.032],.024,{r1:.018,sides:8,tint:[1.05,.86,.28]})}function Tf(i,t,e,n,s,r,{arch:o=.18,crossCards:a=2}={}){let l=Dn(i),c=ae(e),h=ae(ke(c,Math.abs(c[2])<.92?[0,0,1]:[1,0,0])),f=ke(h,c),u=r.length?r:[r,r,r];for(let p=0;p<a;p++){let g=p===0?$(-.35,.35):p===1?1.15+$(-.25,.25):-1.05+$(-.25,.25),v=Math.cos(g),m=Math.sin(g),d=kt(h.map(x=>x*v),f.map(x=>x*m)),_=kt(f.map(x=>x*v),h.map(x=>-x*m)),S=ae(kt(_,[0,0,.65])),M=l.k,w=Xt?2:1,E=Xt?2:1;for(let x=0;x<=w;x++){let y=x/w,I=-o*y*y*s+.06*Math.sin(y*Math.PI)*s,A=.72+.38*y;for(let R=0;R<=E;R++){let D=R/E,U=(D-.5)*n*(.75+.45*Math.sin(y*Math.PI*.85)),P=-Math.abs(D-.5)*.14*n,O=kt(kt(kt(t,c,y*s),d,U),_,I+P);l.point(O,S,D,1-y,u.map(k=>k*A))}}l.grid(M,w+1,E+1,!1)}}function Hp(i=1.48,t=.34){pn(0,0,0,i*1.24,i*1.24,.48);let e=8;for(let n=0;n<e;n++){let s=(n+.5)/e*6.2831853,r=2*i*Math.tan(Math.PI/e)+.06;N("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.42],[.22,r,t*.84],{R:is(0,0,s),grain:1,r:.02,rough:.006,tint:Sf,keep:!0}),N("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.92],[.3,r+.04,t*.22],{R:is(0,0,s),grain:1,r:.024,rough:.005,tint:yf,keep:!0})}if(ue("mud",(n,s)=>{let r=n*(i-.06),o=s*6.2831853,a=t*.56+.24*(1-n*n)+.03*so(Math.cos(o)*r,Math.sin(o)*r,0,.4);return[Math.cos(o)*r,Math.sin(o)*r,a]},Xt?6:2,Xt?16:8,{uv:(n,s,r)=>[r[0]/1.1,r[1]/1.1],tint:[.36,.39,.3]}),pn(0,0,t*.72,.78,.78,.55),Xt){for(let n=0;n<24;n++){let s=$(0,6.283),r=$(.46,i-.18);ss(Math.cos(s)*r,Math.sin(s)*r,t*.62+.15*(1-(r/i)**2),$(.11,.26),8)}for(let n=0;n<14;n++){let s=$(0,6.283),r=i+$(.18,.72),o=Math.cos(s)*r,a=Math.sin(s)*r;N("leaf",[o,a,.008],[$(.08,.16),$(.06,.12),.006],{R:is(0,0,$(0,6.28)),r:.002,tint:[$(.28,.44),$(.26,.36),$(.14,.22)],even:!0})}}}function Aa(i=8.2,t=1,{ribbons:e=!0}={}){ar(t,41,i),Hp(1.48,.34);let n=[.84,.81,.76],s=.22,r=$(-.55,.55),o=$(-.45,.45),a=[[0,0,s-.15],[r*.18,o*.18,s+i*.16],[r*.55+$(-.22,.22),o*.55+$(-.22,.22),s+i*.36],[r*.85+$(-.28,.28),o*.85+$(-.28,.28),s+i*.56],[r*.65+$(-.35,.35),o*.75+$(-.35,.35),s+i*.76],[r*.45+$(-.35,.35),o*.55+$(-.35,.35),s+i*.92]];ai("bark",a,(m,d)=>{let _=it(.35,.055,Math.pow(m,.82)),S=.25*Math.exp(-m*10.5)*(.48+.52*Math.cos(5*d+.4)),M=.1*_*Math.sin(6*d+m*5.5)+.048*_*Math.cos(11*d-m*3);return _+S+M},{rows:24,sides:16,scale:.95,tint:n,twist:.55});let c=5;for(let m=0;m<c;m++){let d=m/c*6.283+.32+$(-.18,.18),_=$(.86,1.24),S=Math.cos(d),M=Math.sin(d),w=[[S*.06,M*.06,s+.36],[S*.34,M*.34,s+.22],[S*(_*.68),M*(_*.68),s+.11],[S*_,M*_,s-.08]];ai("bark",w,(E,x)=>it(.138,.032,E)*(1+.12*Math.sin(4*x)),{rows:9,sides:8,scale:.7,tint:n.map(E=>E*.8)})}let h=[],f=[],u=rs(a,.96);h.push({p:u,dir:[0,0,1],size:1.05,outer:1});let p=12;for(let m=0;m<p;m++){let d=it(.35,.91,m/(p-1))+$(-.025,.025),_=rs(a,De(d,.33,.93)),S=m*2.39996+$(-.26,.26),M=i*it(.42,.2,(d-.33)/.6)*$(.86,1.15),w=M*it(.24,.58,(d-.33)/.6),E=Math.cos(S),x=Math.sin(S),y=-x,I=E,A=$(-.34,.34)*M,R=[[_[0],_[1],_[2]-.04],[_[0]+E*M*.34+y*A*.3,_[1]+x*M*.34+I*A*.3,_[2]+w*.16],[_[0]+E*M*.7+y*A*.72,_[1]+x*M*.7+I*A*.72,_[2]+w*.64],[_[0]+E*M+y*A*.38,_[1]+x*M+I*A*.38,_[2]+w+$(.1,.38)]],D=it(.108,.052,(d-.33)/.6);ai("bark",R,(O,k)=>{let z=1+.24*Math.exp(-O*10);return it(D,.015,Math.pow(O,.8))*z*(1+.06*Math.sin(5*k+O*4))},{rows:12,sides:10,scale:.72,tint:n}),m<4&&f.push(rs(R,.52),rs(R,.74));let U=ae([R[3][0]-R[2][0],R[3][1]-R[2][1],R[3][2]-R[2][2]+.28]);h.push({p:R[3],dir:U,size:.96,outer:.92});let P=Xt?4:2;for(let O=0;O<P;O++){let k=it(.28,.84,O/Math.max(1,P-1)),z=rs(R,k),nt=(O%2===0?1:-1)*(m%2===0?1:-1),G=S+nt*$(.48,.92),Y=M*$(.32,.5),Q=Math.cos(G),lt=Math.sin(G),bt=[z,[z[0]+Q*Y*.52,z[1]+lt*Y*.52,z[2]+Y*$(.12,.32)],[z[0]+Q*Y,z[1]+lt*Y,z[2]+Y*$(.28,.58)]];ai("bark",bt,dt=>it(D*.46,.011,dt),{rows:6,sides:7,scale:.55,tint:n});let Z=ae([Q,lt,.42]);h.push({p:bt[2],dir:Z,size:.84,outer:.65+.35*k}),h.push({p:bt[1],dir:ae([Q,lt,.68]),size:.72,outer:.28+.35*k})}}let g=rs(a,.66),v=Xt?10:3;for(let m of h)for(let d=0;d<v;d++){let _=$(0,6.283),S=$(.03,.5)*m.size,M=[Math.cos(_)*S,Math.sin(_)*S,$(-.14,.34)*m.size],w=kt(m.p,M),E=ae([m.dir[0]*.42+Math.cos(_)*.82,m.dir[1]*.42+Math.sin(_)*.82,$(.08,.62)]),x=De((w[2]-i*.3)/(i*.66),0,1),y=De(Math.hypot(w[0]-g[0],w[1]-g[1])/(i*.42),0,1),I=De(.38+.44*x+.32*y*m.outer,.34,1.16),A=$(.82,1.14),R=Ps(.55,1,x*.65+y*.35),D=I*A*it(.7,.96,R),U=I*A*it(.84,1.04,R),P=I*A*it(.74,.72,R),O=$(.46,.76)*m.size,k=$(.58,.92)*m.size;Tf("cypress",w,E,O,k,[D,U,P],{arch:$(.1,.24),crossCards:Xt?2:1})}if(Xt&&e&&f.length)for(let m=0;m<Math.min(5,f.length);m++){let d=f[m],_=$(.42,.68),S=$(.045,.068),M=[$(.68,.84),$(.11,.17),$(.09,.13)];Ft([d[0],d[1],d[2]-.02],{angle:$(0,6.283)},()=>{Ds(-S/2,0,0,S,_,M,{folds:2}),Ft([.015,.01,-.02],{angle:$(.4,1.1)},()=>{Ds(-S*.4,0,0,S*.8,_*.78,M.map(w=>w*.9),{folds:1})})})}}function nh(i=5.6,t=1){ar(t,71,i);let e=Xt?10:5;for(let n=0;n<e;n++){let s=$(0,6.283),r=$(.06,.58),o=Math.cos(s)*r,a=Math.sin(s)*r,l=i*$(.72,1.12),c=s+$(-.5,.5),h=l*$(.1,.24),f=[[o,a,-.05],[o+Math.cos(c)*h*.22,a+Math.sin(c)*h*.22,l*.35],[o+Math.cos(c)*h*.62,a+Math.sin(c)*h*.62,l*.7],[o+Math.cos(c)*h*1.12,a+Math.sin(c)*h*1.12,l]],u=$(.032,.048),p=[.26*$(.85,1.15),.42*$(.85,1.15),.16*$(.85,1.15)];ai("bambooCulm",f,v=>{let m=Math.exp(-Math.pow((v*11-Math.round(v*11))/.09,2))*.008;return it(u,u*.38,v)+m},{rows:14,sides:7,scale:.4,tint:p});let g=Xt?5:2;for(let v=0;v<g;v++){let m=it(.46,.98,v/Math.max(1,g-1)),d=rs(f,m),_=c+$(-1.6,1.6),S=$(.8,1.15);Tf("bamboo",d,[Math.cos(_),Math.sin(_),$(.08,.45)],$(.58,.88),$(.76,1.12),[S,S,S],{arch:$(.22,.38),crossCards:Xt?2:1})}}if(Xt)for(let n=0;n<10;n++){let s=$(0,6.283),r=$(.1,.72);ss(Math.cos(s)*r,Math.sin(s)*r,0,$(.12,.28),6)}}function Ra(i,t,e,n=.28,s=1){ar(s,83);let r=$(0,6.283),o=$(.78,1.12),a=[.14*o,.27*o,.12*o],l=[.22*o,.32*o,.14*o],c=Dn("lotus"),h=Xt?4:2,f=Xt?16:8,u=c.k;for(let p=0;p<=h;p++){let g=p/h;for(let v=0;v<=f;v++){let m=r+it(.16,6.1231853,v/f),d=Math.sin(m*7+s)*.014*g*g+Math.cos(m*13-s)*.008*g,_=n*g*(1+.06*Math.sin(m*5+s)),S=.012+.024*g*g+d,M=i+Math.cos(m)*_,w=t+Math.sin(m)*_,E=e+S,x=Vp(a,l,g);c.point([M,w,E],ae([-Math.cos(m)*.15*g,-Math.sin(m)*.15*g,1]),.5+.5*g*Math.cos(m),.5+.5*g*Math.sin(m),x)}}c.grid(u,h+1,f+1,!1),Xt&&mt("bambooCulm",[i,t,e-.38],[i,t,e+.012],.01,{sides:5,tint:[.14,.24,.12]})}function ih(i,t,e=0){Ft([i,t,e],{},()=>{if(pn(0,0,0,.92,.92,.55),N("stone",[0,0,.09],[1.28,1.28,.18],{r:.024,rough:.006,tint:Sf,keep:!0}),N("stone",[0,0,.22],[1.06,1.06,.1],{r:.02,tint:yf,keep:!0}),mt("bronze",[0,0,.26],[0,0,1.12],.44,{sides:Xt?24:10,rows:Xt?12:5,tint:Gp,keep:!0,cap:!1,bulge:n=>{let s=.42+.24*Math.sin(Math.PI*Math.pow(n,.68)*.88),r=n>.92?.055*Ps(.92,1,n):0,o=Math.abs(n-.42)<.03||Math.abs(n-.72)<.03?.022:0;return s+r+o}}),mt("bronze",[0,0,1.06],[0,0,1.13],.62,{sides:Xt?24:10,tint:oo,keep:!0,cap:!1}),ue("dye",(n,s)=>[.56*n*Math.cos(s*6.2832),.56*n*Math.sin(s*6.2832),1.01],1,16,{flip:!0,tint:[.04,.07,.06]}),Xt)for(let n of[-1,1]){mt("bronze",[n*.62,0,.76],[n*.68,0,.76],.075,{sides:10,tint:oo});for(let s=0;s<10;s++){let r=s/10*6.283,o=(s+1)/10*6.283;mt("bronze",[n*.69,Math.sin(r)*.085,.65+Math.cos(r)*.085],[n*.69,Math.sin(o)*.085,.65+Math.cos(o)*.085],.014,{sides:5,cap:!1,tint:oo})}}})}var cr=-1.1,qn=-.56,Le=[.88,.76,.59],Sn=[.82,.69,.52],bn=[.92,.83,.68],hr=[.76,.67,.53],fe=[.74,.27,.19],qt=[.54,.21,.15],Te=[.68,.58,.46],zt=[.42,.34,.26],Wn=[.22,.19,.17],li=[.78,.68,.48],Ca=[.64,.56,.42],we=[.8,.78,.74],Ln=[.88,.82,.73],Fi=[.58,.57,.54],ao=[.66,.78,.69],Oi=[.36,.41,.33],Yn=[.88,.71,.35],Ls=[.9,.84,.72],sh=[.3,.39,.5],lo=[.84,.62,.3];function Fe(i,t,e,n,s,r=.72,o=.48,{coping:a=!0,tieBeams:l=!0,tint:c=Le,segX:h=null}={}){let f=Math.abs(t-i),u=h||Math.max(2,Math.round(f/2.2)),p=r/2,g=o/2,v=Math.min(i,t),m=Math.max(i,t);ue("rammed",(d,_)=>{let S=it(v,m,d),M=n+_*s,w=it(p,g,_);return[S,e-w,M]},u,3,{uv:(d,_)=>[d*f*.45,_*s*.45],tint:c,flip:!1}),ue("rammed",(d,_)=>{let S=it(v,m,d),M=n+_*s,w=it(p,g,_);return[S,e+w,M]},u,3,{uv:(d,_)=>[d*f*.45,_*s*.45],tint:c,flip:!0}),ue("rammed",(d,_)=>[it(v,m,d),it(e-g,e+g,_),n+s],u,1,{uv:(d,_)=>[d*f*.4,_*o*.4],tint:Sn});for(let[d,_]of[[v,!0],[m,!1]])ue("rammed",(S,M)=>{let w=it(p,g,M);return[d,e+it(-w,w,S),n+M*s]},1,2,{uv:(S,M)=>[S*r*.5,M*s*.45],tint:c,flip:_});if(N("stone",[(v+m)/2,e,n+.14],[f+.04,r+.1,.28],{tint:we,r:.015}),l&&s>=2.8){let d=Math.max(2.4,f/Math.max(2,Math.floor(f/2.8)));for(let _=v+1.2;_<=m-1;_+=d)for(let S of[.38,.72]){let M=n+s*S,w=it(p,g,S);N("timber",[_,e,M],[.13,w*2+.14,.13],{tint:zt,r:.01})}}if(a){let d=o*.78+.24,_=.22;ue("tile",(S,M)=>[it(v-.06,m+.06,S),e-it(.02,d,M),n+s+it(_,-.02,M)],Math.max(2,Math.round(f/2)),2,{uv:(S,M)=>[S*f*1.4,M*1.2],tint:[.58,.58,.6],flip:!1}),ue("tile",(S,M)=>[it(v-.06,m+.06,S),e+it(.02,d,M),n+s+it(_,-.02,M)],Math.max(2,Math.round(f/2)),2,{uv:(S,M)=>[S*f*1.4,M*1.2],tint:[.58,.58,.6],flip:!0}),N("tile",[(v+m)/2,e,n+s+_+.04],[f+.16,.16,.12],{tint:[.52,.52,.54],r:.02})}}function ze(i,t,e,{span:n=.84,h:s=.44,axis:r="x",tint:o=fe,capTint:a=qt}={}){let l=n/2;r==="x"?(ee([i-l,t,e],[i,t,e+s-.05],.11,.09,{mat:"cinnabar",tint:o}),ee([i+l,t,e],[i,t,e+s-.05],.11,.09,{mat:"cinnabar",tint:o}),N("cinnabar",[i,t,e+s],[.22,.18,.12],{tint:a,r:.01})):(ee([i,t-l,e],[i,t,e+s-.05],.11,.09,{mat:"cinnabar",tint:o}),ee([i,t+l,e],[i,t,e+s-.05],.11,.09,{mat:"cinnabar",tint:o}),N("cinnabar",[i,t,e+s],[.18,.22,.12],{tint:a,r:.01}))}function Si(i,t,e,{axis:n="x",scale:s=1,tint:r=fe,capTint:o=qt}={}){let a=s;if(N("cinnabar",[i,t,e+.08*a],[.28*a,.28*a,.16*a],{tint:o,r:.01}),n==="x"){N("cinnabar",[i,t,e+.22*a],[.88*a,.16*a,.14*a],{tint:r,r:.01}),N("cinnabar",[i,t,e+.26*a],[.16*a,.68*a,.14*a],{tint:r,r:.01});for(let l of[-.34*a,0,.34*a])N("cinnabar",[i+l,t,e+.34*a],[.15*a,.15*a,.11*a],{tint:o,r:.008});for(let l of[-.26*a,.26*a])N("cinnabar",[i,t+l,e+.38*a],[.15*a,.15*a,.11*a],{tint:o,r:.008})}else{N("cinnabar",[i,t,e+.22*a],[.16*a,.88*a,.14*a],{tint:r,r:.01}),N("cinnabar",[i,t,e+.26*a],[.68*a,.16*a,.14*a],{tint:r,r:.01});for(let l of[-.34*a,0,.34*a])N("cinnabar",[i,t+l,e+.34*a],[.15*a,.15*a,.11*a],{tint:o,r:.008});for(let l of[-.26*a,.26*a])N("cinnabar",[i+l,t,e+.38*a],[.15*a,.15*a,.11*a],{tint:o,r:.008})}}function lr(i,t,e,{dir:n=1,axis:s="x",scale:r=1,tint:o=Fi}={}){let a=r,l=[[0,0,-.02],[.06*n,0,.24],[.14*n,0,.56],[.04*n,0,.88],[-.14*n,0,1.02],[-.24*n,0,.9]].map(h=>s==="x"?[i+h[0]*a,t+h[1]*a,e+h[2]*a]:[i+h[1]*a,t+h[0]*a,e+h[2]*a]);ai("tile",l,h=>(.14-.055*h)*a,{rows:10,sides:8,tint:o}),N("tile",[i,t,e+.06*a],[.26*a,.24*a,.18*a],{tint:o,r:.02});let c=s==="x"?[i+.2*n*a,t,e+.44*a]:[i,t+.2*n*a,e+.44*a];N("tile",c,s==="x"?[.16*a,.08*a,.34*a]:[.08*a,.16*a,.34*a],{tint:o,r:.015})}function os(i,t,e,n,{overX:s=1.05,overY:r=1.05,ridgeRatio:o=.42,chiweiScale:a=.9,bells:l=!0,tint:c=.72}={}){let h=i/2+s,f=t/2+r,u=i>=t,p=u?Math.max(.08,h*o):.04,g=u?.04:Math.max(.08,f*o),v=n*.06,m=Math.hypot(f-g,n),d=Math.hypot(h-p,n);oi((_,S)=>{let M=S/m;return[_,it(-f,-g,M),e+n*M-v*Math.sin(M*Math.PI)]},-h,h,m,{keep:(_,S)=>Math.abs(_)<=it(h,p,S/m)+.08,tint:c,under:!0,rafters:.52,ends:!0}),oi((_,S)=>{let M=S/m;return[-_,it(f,g,M),e+n*M-v*Math.sin(M*Math.PI)]},-h,h,m,{keep:(_,S)=>Math.abs(_)<=it(h,p,S/m)+.08,tint:c,under:!0,rafters:.52,ends:!0}),oi((_,S)=>{let M=S/d;return[it(-h,-p,M),-_,e+n*M-v*Math.sin(M*Math.PI)]},-f,f,d,{keep:(_,S)=>Math.abs(_)<=it(f,g,S/d)+.08,tint:c,under:!0,rafters:.52,ends:!0}),oi((_,S)=>{let M=S/d;return[it(h,p,M),_,e+n*M-v*Math.sin(M*Math.PI)]},-f,f,d,{keep:(_,S)=>Math.abs(_)<=it(f,g,S/d)+.08,tint:c,under:!0,rafters:.52,ends:!0}),u?(N("tile",[0,0,e+n+.08],[p*2+.24,.24,.22],{tint:Fi,r:.02}),a>0&&(lr(-p-.04,0,e+n+.14,{dir:-1,axis:"x",scale:a}),lr(p+.04,0,e+n+.14,{dir:1,axis:"x",scale:a}))):(N("tile",[0,0,e+n+.08],[.24,g*2+.24,.22],{tint:Fi,r:.02}),a>0&&(lr(0,-g-.04,e+n+.14,{dir:-1,axis:"y",scale:a}),lr(0,g+.04,e+n+.14,{dir:1,axis:"y",scale:a})));for(let _ of[-1,1])for(let S of[-1,1]){let M=[_*p,S*g,e+n+.05],w=[_*h,S*f,e+.04];ee(M,w,.16,.16,{mat:"tile",tint:Fi}),l&&bf(_*(h-.14),S*(f-.14),e-.06,.92)}N("timber",[0,0,e+.06],[h*1.9,f*1.9,.1],{tint:zt})}function co(i,t,e,n,{overX:s=.68,overY:r=.82,chiweiScale:o=.55,tint:a=.72}={}){let l=i/2+s,c=t/2+r,h=n*.05,f=Math.hypot(c,n);oi((u,p)=>{let g=p/f;return[u,-c*(1-g),e+n*g-h*Math.sin(g*Math.PI)]},-l,l,f,{tint:a,under:!0,rafters:.52,ends:!0}),oi((u,p)=>{let g=p/f;return[-u,c*(1-g),e+n*g-h*Math.sin(g*Math.PI)]},-l,l,f,{tint:a,under:!0,rafters:.52,ends:!0}),N("tile",[0,0,e+n+.07],[l*2+.16,.22,.2],{tint:Fi,r:.02}),o>0&&(lr(-l+.04,0,e+n+.12,{dir:-1,axis:"x",scale:o}),lr(l-.04,0,e+n+.12,{dir:1,axis:"x",scale:o}));for(let u of[-1,1]){ee([u*l,0,e+n+.02],[u*l,-c,e],.12,.15,{mat:"timber",tint:zt}),ee([u*l,0,e+n+.02],[u*l,c,e],.12,.15,{mat:"timber",tint:zt});for(let p of[0,.45,.88]){let g=c*p,v=e+n*(1-p)-.14;mt("timber",[u*(i/2-.1),g,v],[u*(l+.08),g,v],.075,{sides:8,tint:Te}),p>0&&mt("timber",[u*(i/2-.1),-g,v],[u*(l+.08),-g,v],.075,{sides:8,tint:Te})}ue("rammed",(p,g)=>{let v=it(-t/2,t/2,p),m=e+n*(1-Math.abs(v)/c);return[u*(i/2),v,it(e-.05,m,g)]},4,2,{uv:(p,g)=>[p*t*.4,g*n*.4],tint:Le,flip:u<0})}}function ho(i,t,e,n,{overX:s=.55,overY:r=.65,tint:o=li}={}){let a=i/2+s,l=t/2+r,c=.24;for(let h of[-1,1])ue("thatch",(f,u)=>{let p=it(-a,a,f),g=h*u*l,v=.1*Math.sin(u*Math.PI),m=Math.sin(u*14)*.015,d=e+n*(1-u)+v+m;return[p,g,d]},8,6,{uv:(f,u)=>[f*a*1.2,u*l*1.4],tint:o,flip:h>0,both:!0}),ue("thatch",(f,u)=>[it(-a,a,f),h*l,e-u*c],8,2,{uv:(f,u)=>[f*a*1.2,u*.4],tint:Ca,flip:h<0});mt("timber",[-a-.08,0,e+n+.06],[a+.08,0,e+n+.06],.09,{sides:8,tint:zt});for(let h=-a+.4;h<=a-.3;h+=.95)ee([h,-.32,e+n-.06],[h,.32,e+n-.06],.05,.05,{mat:"timber",tint:zt});for(let h of[-1,1])ue("rammed",(f,u)=>{let p=it(-t/2,t/2,f),g=e+n*(1-Math.abs(p)/l);return[h*(i/2),p,it(e-.06,g,u)]},4,2,{uv:(f,u)=>[f*t*.4,u*n*.4],tint:Sn,flip:h<0})}function Ke(i,t,e,n=1.25,s=1.15,{axis:r="x",facing:o=-1,frameMat:a="cinnabar",tint:l=qt}={}){let c=o,h=Math.max(5,Math.round(n/.14));if(r==="x"){N("dark",[i,t+c*.03,e],[n-.06,.04,s-.06],{tint:.25}),N(a,[i,t+c*.08,e+s/2],[n+.14,.15,.11],{tint:l,r:.01}),N(a,[i,t+c*.1,e-s/2],[n+.2,.19,.12],{tint:l,r:.01}),N(a,[i-n/2,t+c*.08,e],[.11,.15,s],{tint:l,r:.01}),N(a,[i+n/2,t+c*.08,e],[.11,.15,s],{tint:l,r:.01});for(let f=1;f<h;f++){let u=i-n/2+n*f/h;N("timber",[u,t+c*.075,e],[.046,.055,s-.08],{tint:Te})}N("timber",[i,t+c*.065,e],[n-.08,.045,.05],{tint:zt})}else{N("dark",[i+c*.03,t,e],[.04,n-.06,s-.06],{tint:.25}),N(a,[i+c*.08,t,e+s/2],[.15,n+.14,.11],{tint:l,r:.01}),N(a,[i+c*.1,t,e-s/2],[.19,n+.2,.12],{tint:l,r:.01}),N(a,[i+c*.08,t-n/2,e],[.15,.11,s],{tint:l,r:.01}),N(a,[i+c*.08,t+n/2,e],[.15,.11,s],{tint:l,r:.01});for(let f=1;f<h;f++){let u=t-n/2+n*f/h;N("timber",[i+c*.075,u,e],[.055,.046,s-.08],{tint:Te})}N("timber",[i+c*.065,t,e],[.045,n-.08,.05],{tint:zt})}}function Ge(i,t,e,{h:n=.88,span:s=1.6,mat:r="cinnabar",tint:o=fe,latticeTint:a=Te}={}){let l=t[0]-i[0],c=t[1]-i[1],h=Math.hypot(l,c);if(h<.25)return;let f=Math.max(1,Math.round(h/s));for(let u=0;u<=f;u++){let p=u/f,g=i[0]+l*p,v=i[1]+c*p;N(r,[g,v,e+n/2+.04],[.12,.12,n+.08],{tint:o,r:.015}),mt(r,[g,v,e+n+.08],[g,v,e+n+.22],.075,{r1:.02,sides:8,tint:o})}ee([i[0],i[1],e+n],[t[0],t[1],e+n],.1,.09,{mat:r,tint:o}),ee([i[0],i[1],e+.14],[t[0],t[1],e+.14],.09,.09,{mat:r,tint:o}),ee([i[0],i[1],e+n*.56],[t[0],t[1],e+n*.56],.07,.07,{mat:r,tint:o});for(let u=0;u<f;u++){let p=(u+.06)/f,g=(u+.94)/f,v=[i[0]+l*p,i[1]+c*p],m=[i[0]+l*g,i[1]+c*g];ee([v[0],v[1],e+.16],[m[0],m[1],e+n-.04],.048,.048,{mat:"timber",tint:a}),ee([m[0],m[1],e+.16],[v[0],v[1],e+n-.04],.048,.048,{mat:"timber",tint:a})}}function rh(i,t,e=0,{side:n=1}={}){Ft([i,t,e],{},()=>{let s=(r,o,a,l,c,h,f)=>{N("stone",[r,0,.28],[o+.44,a+.44,.56],{tint:we,r:.02}),N("stone",[r,0,.68],[o+.2,a+.2,.26],{tint:Ln,r:.02}),pn(r,0,.02,o*.85,a*.85,.48);let u=o*.84,p=a*.84,g=.8,v=g+l;for(let _ of[-1,1])ue("rammed",(S,M)=>[r+it(-o/2,o/2,S)*it(1,u/o,M),_*it(a/2,p/2,M),it(g,v,M)],3,4,{uv:(S,M)=>[S*o*.5,M*l*.5],tint:Le,flip:_>0});for(let _ of[-1,1])ue("rammed",(S,M)=>[r+_*it(o/2,u/2,M),it(-a/2,a/2,S)*it(1,p/a,M),it(g,v,M)],3,4,{uv:(S,M)=>[S*a*.5,M*l*.5],tint:Le,flip:_<0});for(let _ of[-1,1])for(let S of[-1,1])ee([r+_*o*.48,S*a*.48,g],[r+_*u*.48,S*p*.48,v],.16,.16,{mat:"cinnabar",tint:qt});N("stone",[r,0,v+.12],[u+.28,p+.28,.24],{tint:Ln,r:.02});let m=v+.24,d=m+c;N("rammed",[r,0,(m+d)/2],[u*.88,p*.88,c],{tint:bn});for(let _ of[-1,1])for(let S of[-1,1])mt("cinnabar",[r+_*u*.46,S*p*.46,m],[r+_*u*.46,S*p*.46,d],.11,{sides:8,tint:fe}),Si(r+_*u*.46,S*p*.46,d-.18,{scale:.72});ze(r,-p*.47,d-.28,{span:u*.55,h:.34,axis:"x"}),ze(r,p*.47,d-.28,{span:u*.55,h:.34,axis:"x"}),ze(r-u*.47,0,d-.28,{span:p*.55,h:.34,axis:"y"}),ze(r+u*.47,0,d-.28,{span:p*.55,h:.34,axis:"y"}),Ke(r,-p*.45,(m+d)/2-.08,u*.48,c*.48,{axis:"x",facing:-1}),Ke(r,p*.45,(m+d)/2-.08,u*.48,c*.48,{axis:"x",facing:1}),N("cinnabar",[r,0,d+.12],[u+.24,p+.24,.18],{tint:qt}),Ft([r,0,d+.2],{},()=>{os(u,p,0,h,{overX:.88,overY:.88,ridgeRatio:.46,chiweiScale:f,bells:!0})})};s(0,2.75,2.35,3.85,1.55,1.35,.92),s(n*2.15,1.85,1.75,2.45,1.1,.95,.62),N("stone",[n*1.1,0,.26],[1.6,2.2,.52],{tint:we,r:.02})})}function Pa(i,t,e=0,{yaw:n=0,width:s=4.6,height:r=4.6,plaqueMat:o=null,openAngle:a=.58}={}){Ft([i,t,e],{angle:n},()=>{let l=s/2;N("stone",[0,0,.07],[s+1.2,.72,.14],{tint:we,r:.02});for(let u of[-1,1])N("stone",[u*l,0,.48],[.58,.78,.96],{tint:Ln,r:.025}),pn(u*l,0,.02,.65,.65,.45),mt("cinnabar",[u*l,0,.4],[u*l,0,r+1.35],.18,{r1:.155,sides:12,tint:fe}),mt("lacquer",[u*l,0,r+1.2],[u*l,0,r+1.72],.17,{r1:.14,sides:12,tint:Wn}),mt("lacquer",[u*l,0,r+1.72],[u*l,0,r+1.94],.15,{r1:.03,sides:10,tint:Wn}),ee([u*(l+.85),-.35,.1],[u*l,-.08,r*.62],.12,.12,{mat:"cinnabar",tint:qt}),ee([u*(l+.85),.35,.1],[u*l,.08,r*.62],.12,.12,{mat:"cinnabar",tint:qt});N("cinnabar",[0,0,r-.55],[s+.65,.24,.28],{tint:fe,r:.015}),N("cinnabar",[0,0,r+.18],[s+.85,.26,.26],{tint:qt,r:.015});for(let u of[-l*.56,0,l*.56])ze(u,0,r-.41,{span:.92,h:.48,axis:"x"});let c=.74;if(oi((u,p)=>[u,-.68*(1-p/c),r+.32+p/c*.26],-l-.65,l+.65,c,{tint:.72,rafters:.42,ends:!1}),oi((u,p)=>[-u,.68*(1-p/c),r+.32+p/c*.26],-l-.65,l+.65,c,{tint:.72,rafters:.42,ends:!1}),N("tile",[0,0,r+.62],[s+1.35,.16,.14],{tint:Fi,r:.02}),o){let g=r-.18;N("lacquer",[0,0,g],[1.75+.16,.14,.7+.14],{tint:Wn,r:.015}),Hn(o,[-1.75/2,-.095,g-.7/2],[1.75/2,-.095,g-.7/2],[1.75/2,-.095,g+.7/2],[-1.75/2,-.095,g+.7/2],[0,-1,0],{tint:1}),Hn(o,[1.75/2,.095,g-.7/2],[-1.75/2,.095,g-.7/2],[-1.75/2,.095,g+.7/2],[1.75/2,.095,g+.7/2],[0,1,0],{tint:1})}let h=l-.18,f=r-.92;for(let u of[-1,1])Ft([u*(l-.14),0,.14],{angle:u*a},()=>{let p=-u*h/2;N("cinnabar",[p,0,f*.28],[h,.09,f*.56],{tint:qt,r:.01}),N("cinnabar",[p,0,f-.07],[h,.1,.14],{tint:fe,r:.01}),N("cinnabar",[p,0,f*.56],[h,.1,.12],{tint:fe,r:.01});for(let g=1;g<6;g++){let v=-u*(h*g)/6;N("timber",[v,0,f*.78],[.055,.06,f*.42],{tint:Te})}N("iron",[p-u*.18,-.06,f*.44],[.1,.04,.1],{tint:.42})})})}function Ns(i=6.4,t=4.6,{thatch:e=!1,height:n=3.15,seed:s=1,porch:r=!0,tint:o=Le,postMat:a="timber",postTint:l=zt}={}){Mi(s);let c=i/2,h=t/2,f=.26;N("stone",[0,0,f/2],[i+.36,t+(r?1.1:.32),f],{tint:we,r:.02}),pn(0,0,.02,c+.6,h+.8,.36);let u=n-f,p=f+u/2;N("rammed",[0,h-.18,p],[i,.36,u],{tint:o,r:.015}),N("rammed",[-c+.18,0,p],[.36,t,u],{tint:o,r:.015}),N("rammed",[c-.18,0,p],[.36,t,u],{tint:o,r:.015});let g=1.24,v=2.08,m=(i-g)/2;N("rammed",[-c+m/2,-h+.2,p],[m,.36,u],{tint:o,r:.015}),N("rammed",[c-m/2,-h+.2,p],[m,.36,u],{tint:o,r:.015}),N("rammed",[0,-h+.2,f+v+(u-v)/2],[g+.1,.36,u-v],{tint:o,r:.015}),N("dark",[0,-h+.92,f+v/2],[g+.24,.14,v+.1],{tint:.22}),N("timber",[-g/2,-h+.45,f+v/2],[.14,.72,v],{tint:l}),N("timber",[g/2,-h+.45,f+v/2],[.14,.72,v],{tint:l}),N("timber",[0,-h+.36,f+v+.06],[g+.3,.46,.14],{tint:l}),N("timber",[0,-h+.24,f+.08],[g,.18,.16],{tint:zt}),N("board",[-g*.25,-h+.36,f+v/2],[g*.46,.07,v-.12],{tint:Te}),Ft([g*.46,-h+.36,f],{angle:.48},()=>{N("board",[-g*.24,0,v/2],[g*.46,.07,v-.12],{tint:Te})}),m>=1.55&&(Ke(-c+m/2,-h+.04,f+1.48,Math.min(1.18,m*.62),.96,{axis:"x",facing:-1,frameMat:a,tint:l}),Ke(c-m/2,-h+.04,f+1.48,Math.min(1.18,m*.62),.96,{axis:"x",facing:-1,frameMat:a,tint:l}));let d=i>=7?[-c+.16,-c*.32,c*.32,c-.16]:[-c+.16,-g*.56,g*.56,c-.16],_=r?-h-.55:-h+.06;for(let w of d)mt(a,[w,_,f],[w,_,n],.1,{sides:8,tint:l}),r&&ee([w,_,n-.12],[w,-h+.18,n-.12],.11,.13,{mat:a,tint:l});if(N(a,[0,_,n-.08],[i+.3,.16,.18],{tint:l}),!e)for(let w=0;w<d.length-1;w++){let E=(d[w]+d[w+1])/2;ze(E,_,n,{span:.62,h:.3,axis:"x",tint:l,capTint:l})}let S=n+(e?.06:.28),M=t*(e?.42:.34);e?ho(i,t+(r?.7:0),S,M,{overX:.52,overY:.62,tint:dn()<.5?li:Ca}):co(i,t+(r?.7:0),S,M,{overX:.62,overY:.76,chiweiScale:i>=6.8?.45:0})}function oh(i,t,e=0,{lit:n=!0}={}){Ft([i,t,e],{},()=>{pn(0,0,.02,.65,.65,.4),mt("stone",[0,0,0],[0,0,.14],.46,{r1:.4,sides:8,tint:Fi});for(let s=0;s<3;s++){let r=s*Math.PI*2/3;ee([Math.cos(r)*.34,Math.sin(r)*.34,.12],[Math.cos(r)*.16,Math.sin(r)*.16,1.38],.06,.06,{mat:"bronze",tint:Oi})}mt("bronze",[0,0,.72],[0,0,.78],.24,{sides:10,tint:Oi}),mt("bronze",[0,0,1.28],[0,0,1.66],.22,{r1:.44,sides:12,tint:Oi}),n&&(mt("ember",[0,0,1.5],[0,0,1.68],.34,{r1:.22,sides:10,tint:[1,.56,.18]}),mt("flame",[0,0,1.64],[0,0,2.08],.16,{r1:.02,sides:8,tint:[1,.72,.26]}))})}function ah(i,t,e=0,{height:n=8.4,yaw:s=0,mat:r="banner",tint:o=1}={}){Ft([i,t,e],{angle:s},()=>{pn(0,0,.02,.78,.78,.42),N("stone",[0,0,.52],[.58,.64,1.04],{tint:we,r:.02}),N("stone",[0,0,.16],[.92,.92,.32],{tint:Ln,r:.02}),mt("cinnabar",[0,0,.45],[0,0,n],.11,{r1:.06,sides:10,tint:fe}),mt("bronze",[0,0,n],[0,0,n+.55],.05,{r1:.015,sides:8,tint:Yn}),ee([-.68,0,n-.35],[.68,0,n-.35],.06,.06,{mat:"cinnabar",tint:qt});let a=.88,l=5.2,c=n-.4;ue(r,(h,f)=>{let u=.16*Math.sin(f*5.2)*(.2+f),p=1-.16*f;return[(h-.5)*a*p,.14+u,c-f*l]},4,12,{uv:(h,f)=>[h,f],tint:o,both:!0});for(let h of[-.2,.2])ue(r,(f,u)=>[h+(f-.5)*.22*(1-.5*u),.18+.24*Math.sin(u*4+h*4)*u,c-l-u*1.15],2,5,{uv:(f,u)=>[f,.85+u*.15],tint:o,both:!0})})}function wf(i,t,e=0,{yaw:n=0,tabletMat:s="stele"}={}){Ft([i,t,e],{angle:n},()=>{pn(0,0,.02,1.45,1.85,.48),N("stone",[0,0,.12],[1.95,2.55,.24],{tint:we,r:.02}),ue("stone",(l,c)=>{let h=l*Math.PI*2,f=Math.sin(c*Math.PI);return[Math.cos(h)*f*.72,Math.sin(h)*f*1.02,.22+Math.sin(c*Math.PI*.85)*.58]},12,6,{tint:Ln}),mt("stone",[0,-.88,.42],[0,-1.36,.56],.2,{r1:.15,sides:8,tint:Ln});for(let l of[-.56,.56])for(let c of[-.66,.66])N("stone",[l,c,.3],[.28,.34,.22],{tint:we,r:.04});let r=1.18,o=2.55,a=.74;N("stone",[0,0,a+o/2],[r,.28,o],{tint:we,r:.02}),ue("stone",(l,c)=>{let h=l*Math.PI,f=.62*(1-.15*c);return[Math.cos(h)*f,(c-.5)*.34,a+o+Math.sin(h)*.54]},10,3,{tint:Ln,both:!0}),Hn(s,[-r*.44,-.16,a+.16],[r*.44,-.16,a+.16],[r*.44,-.16,a+o-.14],[-r*.44,-.16,a+o-.14],[0,-1,0],{tint:1}),Hn(s,[r*.44,.16,a+.16],[-r*.44,.16,a+.16],[-r*.44,.16,a+o-.14],[r*.44,.16,a+o-.14],[0,1,0],{tint:1})})}function Xn(i,t,e=0,{scale:n=1,tint:s=ao}={}){let r=n,o=[[0,0,0],[0,0,.14*r],[0,0,.36*r],[0,0,.52*r],[0,0,.62*r]],a=[.12,.21,.24,.14,.16];for(let l=0;l<o.length-1;l++)mt("celadon",[i,t,e+o[l][2]],[i,t,e+o[l+1][2]],a[l]*r,{r1:a[l+1]*r,sides:12,tint:s})}function Ef(i,t,e=0,{w:n=2.1,d:s=1.15,yaw:r=0}={}){Ft([i,t,e],{angle:r},()=>{N("lacquer",[0,0,.34],[n,s,.1],{tint:qt,r:.015}),N("thatch",[0,0,.34+.06],[n-.12,s-.12,.03],{tint:li});for(let a of[-1,1])for(let l of[-1,1])N("lacquer",[a*(n/2-.12),l*(s/2-.12),.34/2],[.14,.14,.34],{tint:Wn,r:.01});N("lacquer",[0,s/2-.04,.34+.26],[n,.07,.42],{tint:qt,r:.01}),N("lacquer",[-n/2+.04,.08,.34+.22],[.07,s*.78,.34],{tint:qt,r:.01}),N("lacquer",[n/2-.04,.08,.34+.22],[.07,s*.78,.34],{tint:qt,r:.01}),mt("cloth",[-.45,.18,.34+.16],[.22,.18,.34+.16],.11,{sides:10,tint:lo})})}function Af(i,t,e=0,{w:n=1.25,d:s=.68,yaw:r=0}={}){Ft([i,t,e],{angle:r},()=>{N("lacquer",[0,0,.3],[n,s,.055],{tint:Wn,r:.01}),N("cinnabar",[0,0,.3+.01],[n+.02,s+.02,.025],{tint:fe,r:.008});for(let a of[-1,1])N("lacquer",[a*(n/2-.16),0,.3/2],[.06,s-.14,.3],{tint:Wn,r:.01});Xn(-.24,.04,.3+.025,{scale:.42});for(let[a,l]of[[.06,-.1],[.18,.08],[-.04,.14]])mt("celadon",[a,l,.3+.03],[a,l,.3+.08],.055,{r1:.075,sides:10,tint:ao});N("thatch",[.34,-.04,.3+.042],[.34,.24,.016],{tint:[.84,.75,.54]}),mt("timber",[.51,-.16,.3+.055],[.51,.08,.3+.055],.025,{sides:8,tint:zt}),mt("bronze",[-.44,-.12,.3+.03],[-.44,-.12,.3+.14],.055,{r1:.025,sides:8,tint:Oi}),mt("bronze",[-.44,-.12,.3+.14],[-.44,-.12,.3+.27],.08,{r1:.015,sides:8,tint:Yn})})}function Rf(i,t,e=0,{yaw:n=0,mat:s="screen"}={}){Ft([i,t,e],{angle:n},()=>{let a=[.22,-.18,.18,-.22],l=-.8*1.88,c=0;for(let h=0;h<4;h++){let f=a[h],u=Math.cos(f)*.8,p=Math.sin(f)*.8,g=l+u/2,v=c+p/2;Ft([g,v,0],{angle:f},()=>{N("lacquer",[0,0,1.92/2+.08],[.8,.05,1.92],{tint:Wn,r:.008});let m=h/4,d=(h+1)/4;Hn(s,[-.8*.45,-.04,.14],[.8*.45,-.04,.14],[.8*.45,-.04,1.92+.02],[-.8*.45,-.04,1.92+.02],[0,-1,0],{tint:1,u0:m,u1:d}),Hn(s,[.8*.45,.04,.14],[-.8*.45,.04,.14],[-.8*.45,.04,1.92+.02],[.8*.45,.04,1.92+.02],[0,1,0],{tint:1,u0:m,u1:d})}),l+=u,c+=p}})}function Cf(i=7.4,t=1.95,{covered:e=!0,cargo:n=!0}={}){let s=i/2,r=t/2;ue("timber",(o,a)=>{let l=o*2-1,c=Math.pow(Math.max(.06,1-Math.pow(Math.abs(l),2.3)),.55),h=Math.pow(Math.abs(l),2.4)*.56,f=(a-.5)*Math.PI,u=Math.sin(f)*r*c,p=-.34*Math.cos(f)+h+.24;return[l*s,u,p]},14,7,{uv:(o,a)=>[o*i*.6,a*2.2],tint:zt,both:!0}),N("board",[0,0,.18],[i*.72,t*.72,.06],{tint:Te});for(let o of[-.55,-.2,.2,.55])N("timber",[o*s,0,.36],[.16,t*.84,.06],{tint:zt});if(e){ue("thatch",(o,a)=>{let l=it(-s*.38,s*.22,o),c=(a-.5)*Math.PI*.96;return[l,Math.sin(c)*r*.84,.3+Math.cos(c)*.98]},6,8,{uv:(o,a)=>[o*2.5,a*2.5],tint:li,both:!0});for(let o of[-s*.36,-s*.16,s*.04,s*.2]){let a=[];for(let l=0;l<=8;l++){let c=(l/8-.5)*Math.PI*.96;a.push([o,Math.sin(c)*r*.86,.31+Math.cos(c)*1])}ai("timber",a,()=>.032,{rows:8,sides:6,tint:zt})}}n&&(Xn(s*.42,-.24,.21,{scale:.72}),Xn(s*.46,.22,.21,{scale:.64}),N("cloth",[s*.32,.06,.34],[.64,.48,.32],{tint:Ls,r:.08})),ee([-s*.72,.18,.55],[-s-1.45,-.1,-.24],.06,.06,{mat:"timber",tint:Te}),N("timber",[-s-1.38,-.09,-.2],[.58,.16,.03],{tint:Te})}function lh(i,t,e=0,{count:n=14,height:s=1.85,seed:r=1}={}){Mi(r);for(let o=0;o<n;o++){let a=$(0,Math.PI*2),l=Math.sqrt(dn())*.65,c=i+Math.cos(a)*l,h=t+Math.sin(a)*l,f=s*$(.65,1.18),u=Math.cos(a)*$(.12,.36),p=Math.sin(a)*$(.12,.36),g=[[c,h,e-.15],[c+u*.35,h+p*.35,e+f*.48],[c+u,h+p,e+f]];ai("bark",g,v=>.022*(1-.6*v),{rows:4,sides:5,tint:[.46,.5,.3]}),mt("thatch",[c+u*.85,h+p*.85,e+f*.84],[c+u*1.12,h+p*1.12,e+f+.24],.038,{r1:.012,sides:5,tint:[.84,.78,.64]})}}function uo(i=7.4,t=1){Mi(t),pn(0,0,.03,1.9,1.9,.42);let e=$(-.55,.55),n=$(-.55,.55),s=i*.46,r=[[0,0,-.18],[e*.25,n*.25,s*.36],[e*.65,n*.65,s*.72],[e,n,s]];ai("bark",r,a=>it(.42,.2,a)*(1+.25*Math.pow(1-a,3)),{rows:10,sides:10,tint:[.58,.54,.46]});let o=5;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+$(-.32,.32),c=i*$(.32,.48),h=s+i*$(.28,.46),f=[e+Math.cos(l)*c*.55,n+Math.sin(l)*c*.55,s+(h-s)*.65],u=[e+Math.cos(l)*c,n+Math.sin(l)*c,h];ai("bark",[[e,n,s-.1],f,u],p=>it(.18,.045,p),{rows:7,sides:7,tint:[.56,.52,.44]});for(let p=0;p<7;p++){let g=l+$(-.9,.9),v=c*$(.42,1.12),m=e+Math.cos(g)*v,d=n+Math.sin(g)*v,_=it(s+.4,h+.7,dn()),S=De((v/c-.3)*1.1,0,1),M=[it(.42,.84,S),it(.54,.92,S),it(.32,.56,S)],w=$(1.5,2.3),E=$(1.9,3),x=$(0,Math.PI),y=Math.cos(x),I=Math.sin(x);Hn("leaf",[m-y*w/2,d-I*w/2,_+E*.35],[m+y*w/2,d+I*w/2,_+E*.35],[m+y*w/2,d+I*w/2,_-E*.65],[m-y*w/2,d-I*w/2,_-E*.65],[-I,y,.25],{tint:M,open:.75+.25*S})}}}function as(i,t){if(Math.abs(i)<=3.5&&t>=-42.2&&t<=-24.8){let e=De((t- -42)/17,0,1);return Math.sin(e*Math.PI)*.92}return i<=-25.8&&i>=-32.2&&t>=.8&&t<=6.2?De((-25.8-i)/6,0,1)*.88:i<=-32.2&&i>=-42.5&&t>=3.2&&t<=11.2?.88:i>=20.2&&i<=23&&t>=2.5&&t<=6.5?De((i-20.2)/2.2,0,1)*1.35:i>=22.2&&i<=33.8&&t>=-1.3&&t<=10.3?1.35:0}var Pf=[[-20,-48,20,-41.2],[-3.2,-42.5,3.2,-24],[-38,-26.2,38,-17.8],[-3.3,-18.5,3.3,-11],[-5.2,-13,5.2,25.5],[4.5,-.4,21.5,4.4],[9.5,-9.5,41.2,17.5],[21.8,-1,33.6,10],[-21,25,21,43.5],[-26.5,-.2,-4.5,4.2],[-32.5,1,-25.5,6.2],[-41.5,3.6,-32,10.6]],If=[[-11.2,-22.6,-6.2,-19.6],[6.2,-22.6,11.2,-19.6],[-56,-17.8,-3.5,-13.2],[3.5,-17.8,56,-13.2],[24.2,.7,31.8,8.3],[17.3,3.6,19.1,5.4],[13,8.4,15.4,10.8],[-4.8,37.6,4.8,44.4],[-17.2,27,-12,42.5],[12,27,17.2,42.5],[-40.5,8.2,-34.5,10.4]],bi=[{name:"River Gate & Piers (\u53CC\u9619)",at:[5.4,-38.4,2.4],yaw:-.17,pitch:.08,hint:"Timber beam bridge crossing the misty river to the rammed-earth River Gate and twin watch-piers (\u53CC\u9619)"},{name:"Wooden Pagoda (\u5357\u671D\u6728\u5854)",at:[9.4,2.4,1.95],yaw:1.46,pitch:.28,hint:"3-storey square timber Buddhist pagoda with inverted-V \u4EBA\u5B57\u62F1 brackets, 9-ring bronze spire & silk banners"},{name:"Grand Avenue (\u6731\u96C0\u571F\u9053)",at:[-1.8,-9.8,1.85],yaw:.08,pitch:.04,hint:"Packed-earth avenue with drainage ditches, avenue willows, and black-capped Ward Gates (\u4E4C\u5934\u95E8)"},{name:"Bamboo Villa (\u7AF9\u6797\u522B\u9662)",at:[-27.2,1.5,2.15],yaw:-1.04,pitch:-.05,hint:"Aristocratic Six Dynasties winding-stream villa \u2014 the 1,500-year-old ancestor of Midnight Manor"},{name:"Walled Market (\u53E4\u5E02 \xB7 \u5E02\u697C)",at:[-7,26.8,2.1],yaw:.3,pitch:.06,hint:"Walled official river market overseen by the 2-storey Market Drum Tower (\u5E02\u697C)"},{name:"Ward Alley (\u767D\u864E\u574A\u5DF7)",at:[-10.2,2,1.72],yaw:-1.56,pitch:.02,hint:"Inside the West Ward: rammed-earth courtyard homes with vertical-slat windows (\u76F4\u68C2\u7A97) and reed thatch"},{name:"Bird\u2019s-Eye (\u53E4\u57CE\u4FEF\u77B0)",at:[-42,-48,32],yaw:.64,pitch:-.44,hint:"Aerial view of the ~450 CE Six Dynasties Jiangnan river town"}],Df=[{at:[-4.6,-21.2,2.05],color:16747574,power:14,dist:14,flicker:.22},{at:[4.6,-21.2,2.05],color:16747574,power:14,dist:14,flicker:.22},{at:[0,-15.2,3.65],color:16753740,power:10,dist:12,flicker:.12},{at:[25.6,4.5,3.35],color:16757328,power:16,dist:16,flicker:.14},{at:[18.2,4.5,1.95],color:16745006,power:8,dist:10,flicker:.2},{at:[7.2,2,4.05],color:16755277,power:9,dist:12,flicker:.1},{at:[-7.2,2,4.05],color:16755277,power:9,dist:12,flicker:.1},{at:[0,38.6,6.45],color:16752706,power:15,dist:18,flicker:.12},{at:[-37.2,6.8,2.35],color:16758370,power:11,dist:13,flicker:.1},{at:[-14.2,33,2.6],color:16752196,power:8,dist:11,flicker:.14},{at:[14.2,33,2.6],color:16752196,power:8,dist:11,flicker:.14}],Lf=[{x:-16,y:-30.6,yaw:.08,length:7.4,width:1.95,covered:!0,phase:.2},{x:15.8,y:-31.2,yaw:Math.PI-.1,length:7.8,width:2.05,covered:!0,phase:1.9},{x:-30.5,y:-36,yaw:-.06,length:6.2,width:1.65,covered:!1,phase:3.4},{x:29,y:-35.4,yaw:Math.PI+.07,length:6.8,width:1.8,covered:!0,phase:4.8}],Nf=[[18.2,4.5,1.85,1.15],[-4.6,-21.2,2.05,.72],[4.6,-21.2,2.05,.72]];function Uf(){N("mud",[0,-34,-2.35],[140,18,.4],{tint:[.34,.31,.24]}),N("earthRoad",[0,-49.5,-.18],[130,17,.36],{tint:hr}),ue("mud",(s,r)=>[it(-65,65,s),it(-41,-39.2,r),it(0,-1.65,r)],20,3,{uv:(s,r)=>[s*26,r*2],tint:[.54,.47,.36]}),N("earthRoad",[0,-21.5,-.18],[130,11.4,.36],{tint:hr}),ue("mud",(s,r)=>[it(-65,65,s),it(-26.8,-28.4,r),it(-.08,-1.7,r)],20,3,{uv:(s,r)=>[s*26,r*2],tint:[.5,.44,.34]});for(let s=-44;s<=44;s+=.58){if(Math.abs(s)<3.4)continue;let r=Math.sin(s*1.9)*.08;mt("timber",[s,-26.85,-1.85],[s,-26.85,.1+r],.11,{sides:7,tint:zt})}for(let[s,r]of[[-44,-3.5],[3.5,44]]){let o=(s+r)/2,a=r-s;N("timber",[o,-26.72,-.04],[a,.24,.22],{tint:zt}),N("board",[o,-25.85,-.01],[a,1.85,.12],{tint:Te})}for(let s of[-15.5,15.5]){N("board",[s,-28.1,-.32],[5.8,2.5,.12],{tint:Te});for(let r of[-2.6,0,2.6])for(let o of[-27.2,-29.2])mt("timber",[s+r,o,-1.95],[s+r,o,.45],.13,{sides:8,tint:zt});for(let r=0;r<3;r++)N("timber",[s,-26.6-r*.34,-.08-r*.1],[2.4,.34,.1],{tint:Te});Xn(s-1.7,-27.8,-.26,{scale:.95}),Xn(s-1.1,-28.1,-.26,{scale:.85}),Xn(s-1.5,-28.5,-.26,{scale:.78}),N("cloth",[s+1.5,-27.9,-.02],[1.1,.78,.48],{tint:Ls,r:.08}),N("cloth",[s+1.4,-27.9,.42],[.95,.65,.4],{tint:li,r:.08})}for(let s=0;s<4;s++)mt("timber",[-23.5,-24.5+s*.28,.14],[-19.5,-24.5+s*.28,.14],.14,{sides:8,tint:Te});for(let s=0;s<3;s++)mt("timber",[-23.4,-24.36+s*.28,.38],[-19.6,-24.36+s*.28,.38],.13,{sides:8,tint:Te});let i=18,t=6.2;for(let s=1;s<=5;s++){let r=it(-41.2,-25.8,s/6),o=as(0,r)-.18;for(let a of[-2.85,-1,1,2.85])mt("timber",[a,r,-2.1],[a,r,o],.16,{sides:8,tint:zt});N("timber",[0,r,o-.04],[t+.3,.28,.26],{tint:zt}),ee([-2.8,r,-1.05],[2.8,r,o-.22],.1,.1,{mat:"timber",tint:zt}),ee([2.8,r,-1.05],[-2.8,r,o-.22],.1,.1,{mat:"timber",tint:zt})}ue("board",(s,r)=>{let o=it(-t/2,t/2,s),a=it(-42,-25,r);return[o,a,as(0,a)]},6,i,{uv:(s,r)=>[s*3,r*12],tint:Te});for(let s of[-2.85,-1,1,2.85])for(let r=0;r<i;r++){let o=it(-42,-25,r/i),a=it(-42,-25,(r+1)/i);ee([s,o,as(0,o)-.14],[s,a,as(0,a)-.14],.2,.22,{mat:"timber",tint:zt})}let e=8;for(let s of[-t/2+.12,t/2-.12])for(let r=0;r<e;r++){let o=it(-41.8,-25.2,r/e),a=it(-41.8,-25.2,(r+1)/e),l=as(0,o),c=as(0,a),h=(l+c)/2;N("cinnabar",[s,o,l+.48],[.14,.14,.96],{tint:fe,r:.015}),mt("cinnabar",[s,o,l+.96],[s,o,l+1.12],.08,{r1:.02,sides:8,tint:fe}),r===e-1&&(N("cinnabar",[s,a,c+.48],[.14,.14,.96],{tint:fe,r:.015}),mt("cinnabar",[s,a,c+.96],[s,a,c+1.12],.08,{r1:.02,sides:8,tint:fe})),ee([s,o,l+.9],[s,a,c+.9],.11,.09,{mat:"cinnabar",tint:fe}),ee([s,o,l+.16],[s,a,c+.16],.09,.09,{mat:"cinnabar",tint:qt}),ee([s,o+.1,l+.18],[s,a-.1,c+.86],.048,.048,{mat:"timber",tint:Te}),ee([s,a-.1,c+.18],[s,o+.1,l+.86],.048,.048,{mat:"timber",tint:Te})}Ft([-27.5,-23,0],{angle:.04},()=>{Ns(6.6,4.4,{thatch:!0,height:2.85,seed:11,porch:!0,tint:Sn})}),Ft([27.5,-23,0],{angle:-.05},()=>{Ns(6.8,4.4,{thatch:!0,height:2.9,seed:12,porch:!0,tint:Le})}),Ft([-11.2,-44.2,0],{angle:.16},()=>{N("stone",[0,0,.14],[4.4,4.4,.28],{tint:we,r:.02}),pn(0,0,.02,2.8,2.8,.36);for(let s of[-1.75,1.75])for(let r of[-1.75,1.75])mt("timber",[s,r,.26],[s,r,2.95],.11,{sides:8,tint:zt});N("timber",[0,-1.75,2.88],[3.8,.15,.16],{tint:zt}),N("timber",[0,1.75,2.88],[3.8,.15,.16],{tint:zt}),N("timber",[-1.75,0,2.88],[.15,3.8,.16],{tint:zt}),N("timber",[1.75,0,2.88],[.15,3.8,.16],{tint:zt}),ho(3.8,3.8,2.96,1.75,{overX:.65,overY:.65,tint:li}),N("board",[0,.9,.66],[2.4,.45,.08],{tint:Te}),N("timber",[-.9,.9,.46],[.12,.38,.38],{tint:zt}),N("timber",[.9,.9,.46],[.12,.38,.38],{tint:zt})}),[[-7.5,-40.2],[-14.2,-39.8],[-22.5,-40.1],[7.8,-40],[16.5,-39.9],[25,-40.2],[-8.5,-27.4],[-21.5,-27.5],[-34,-27.6],[8.5,-27.5],[22,-27.5],[34.5,-27.6]].forEach(([s,r],o)=>lh(s,r,-1.15,{count:13,height:1.95,seed:200+o*7}));for(let[s,r,o,a]of[[-19.2,-43.5,7.6,31],[11.8,-43.2,7.2,32],[24,-43.8,7.8,33],[-35,-24.5,7.4,34],[35.5,-24.2,7.5,35]])Ft([s,r,0],{},()=>uo(o,a))}function Ff(){Fe(-58,-3.7,-15.5,0,5.6,4.6,2.8,{coping:!1,tieBeams:!0,tint:Le}),Fe(3.7,58,-15.5,0,5.6,4.6,2.8,{coping:!1,tieBeams:!0,tint:Le});for(let[n,s]of[[-56,-4],[4,56]]){let r=(n+s)/2,o=s-n;Fe(n,s,-16.65,5.55,1.05,.56,.44,{coping:!0,tieBeams:!1,tint:Sn}),N("board",[r,-15.2,5.62],[o,2.1,.1],{tint:zt}),Ge([n+1,-14.2],[s-1,-14.2],5.62,{h:.85,span:2.2,mat:"timber",tint:zt,latticeTint:Te})}let i=7.4,t=5.4,e=4.45;N("stone",[0,-15.5,.02],[i+.6,t+2.4,.08],{tint:we});for(let n of[-18,-16.4,-14.6,-13]){for(let s of[-3.55,3.55])mt("cinnabar",[s,n,0],[s,n,e],.24,{sides:10,tint:qt}),N("stone",[s,n,.2],[.64,.64,.4],{tint:Ln,r:.02});N("cinnabar",[0,n,e+.12],[i+.4,.36,.42],{tint:qt,r:.015})}N("rammed",[0,-15.5,5.1],[i+.6,3.6,1.15],{tint:Le}),N("timber",[0,-15.5,e+.32],[i+.4,t+.2,.18],{tint:zt});for(let n of[-1,1])Ft([n*3.32,-16.3,.05],{angle:n*1.25},()=>{N("cinnabar",[-n*3.15/2,0,4.15/2],[3.15,.16,4.15],{tint:qt,r:.015});for(let o of[.85,2.05,3.25])N("iron",[-n*3.15/2,-.09,o],[3.15-.18,.04,.12],{tint:.36}),N("iron",[-n*3.15/2,.09,o],[3.15-.18,.04,.12],{tint:.36});mt("bronze",[-n*3.15*.72,-.11,1.85],[-n*3.15*.72,-.16,1.85],.16,{sides:10,tint:Yn})});Ft([0,-15.5,5.65],{},()=>{N("stone",[0,0,.12],[12.6+1.8,5.6+1.2,.24],{tint:we}),Ge([-12.6/2-.7,-5.6/2-.45],[12.6/2+.7,-5.6/2-.45],.24,{h:.88,span:1.75}),Ge([-12.6/2-.7,5.6/2+.45],[12.6/2+.7,5.6/2+.45],.24,{h:.88,span:1.75}),N("rammed",[0,0,.24+3.45/2],[12.6-1.2,5.6-1,3.45],{tint:bn});let o=[-5.8,-3.5,-1.15,1.15,3.5,5.8];for(let h of o)for(let f of[-5.6/2+.22,5.6/2-.22])mt("cinnabar",[h,f,.24],[h,f,.24+3.45],.17,{sides:10,tint:fe}),Si(h,f,.24+3.45-.2,{scale:.88});for(let h=0;h<o.length-1;h++){let f=(o[h]+o[h+1])/2;ze(f,-5.6/2+.22,.24+3.45-.28,{span:.96,h:.44,axis:"x"}),ze(f,5.6/2-.22,.24+3.45-.28,{span:.96,h:.44,axis:"x"})}N("cinnabar",[0,-5.6/2+.22,.24+3.45+.14],[12.6+.5,.24,.24],{tint:qt}),N("cinnabar",[0,5.6/2-.22,.24+3.45+.14],[12.6+.5,.24,.24],{tint:qt});for(let h of[-4.65,-2.32,0,2.32,4.65])Ke(h,-(5.6-1)/2,.24+3.45*.48,1.32,1.24,{axis:"x",facing:-1}),Ke(h,(5.6-1)/2,.24+3.45*.48,1.32,1.24,{axis:"x",facing:1});let a=2.85,l=.96,c=.24+3.45-.88;N("lacquer",[0,-5.6/2+.04,c],[a+.2,.16,l+.18],{tint:Wn,r:.02}),Hn("plaqueGate",[-a/2,-5.6/2-.06,c-l/2],[a/2,-5.6/2-.06,c-l/2],[a/2,-5.6/2-.06,c+l/2],[-a/2,-5.6/2-.06,c+l/2],[0,-1,0],{tint:1}),os(12.6,5.6,.24+3.45+.22,2.35,{overX:1.35,overY:1.25,ridgeRatio:.48,chiweiScale:1.15,bells:!0})}),rh(-8,-21.2,0,{side:-1}),rh(8,-21.2,0,{side:1}),oh(-4.6,-21.2,0,{lit:!0}),oh(4.6,-21.2,0,{lit:!0})}function Of(){N("earthRoad",[0,6,-.18],[15,39,.36],{tint:hr});for(let i of[-1.25,1.25])N("stone",[i,6,.01],[.72,37.5,.04],{tint:we});for(let i of[-5.45,5.45])N("stone",[i-.32,6,.02],[.22,36.5,.14],{tint:we}),N("stone",[i+.32,6,.02],[.22,36.5,.14],{tint:we}),N("mud",[i,6,-.12],[.46,36.5,.1],{tint:[.36,.34,.28]}),N("stone",[i,2,.04],[1.15,4.4,.14],{tint:Ln,r:.02});Ft([7.2,-6.8,0],{angle:Math.PI/2},()=>{Fe(-5.8,6,0,0,3.35,.72,.5,{coping:!0,tieBeams:!0,tint:Le})}),Ft([7.2,14.8,0],{angle:Math.PI/2},()=>{Fe(-9.8,9.6,0,0,3.35,.72,.5,{coping:!0,tieBeams:!0,tint:Le})}),Ft([-7.2,-6.8,0],{angle:Math.PI/2},()=>{Fe(-5.8,6,0,0,3.35,.72,.5,{coping:!0,tieBeams:!0,tint:Sn})}),Ft([-7.2,14.8,0],{angle:Math.PI/2},()=>{Fe(-9.8,9.6,0,0,3.35,.72,.5,{coping:!0,tieBeams:!0,tint:Sn})}),Pa(7.2,2,0,{yaw:-Math.PI/2,width:4.5,height:4.55,plaqueMat:"plaqueEast",openAngle:.65}),Pa(-7.2,2,0,{yaw:Math.PI/2,width:4.5,height:4.55,plaqueMat:"plaqueWest",openAngle:.62});for(let i of[-8.2,9.2,18.2])Ft([-4.45,i,0],{},()=>uo(6.8,50+Math.round(i*3))),Ft([4.45,i,0],{},()=>uo(6.8,80+Math.round(i*3)));for(let i of[-5,5.5,14,21.5])for(let t of[-4.6,4.6])Ft([t,i,0],{},()=>{N("stone",[0,0,.16],[.44,.44,.32],{tint:we}),mt("timber",[0,0,.28],[0,0,3.15],.08,{sides:8,tint:zt}),N("cinnabar",[0,0,3.12],[.48,.48,.08],{tint:qt}),N("paperLit",[0,0,3.38],[.3,.3,.42],{tint:[1,.84,.56]}),os(.42,.42,3.6,.24,{overX:.16,overY:.16,chiweiScale:0,bells:!1})});Mi(99);for(let i=0;i<24;i++){let t=$(-11,22),e=(dn()<.5?-1:1)*$(5.8,6.9);Math.abs(t-2)<3||ss(e,t,.02,$(.28,.48),5)}}function Bf(){N("earthRoad",[27.5,5.2,-.18],[41,37,.36],{tint:[.8,.75,.65]}),N("stone",[15.5,4.5,.01],[14.5,3.2,.05],{tint:we}),N("stone",[10,3.2,.01],[5.4,4.8,.05],{tint:we}),Ft([28,4.5,0],{},()=>{pn(0,0,.02,7.6,7.6,.5),N("stone",[0,0,.38],[12,12,.76],{tint:we,r:.02}),N("rammed",[0,0,.96],[11.2,11.2,.52],{tint:bn,r:.015}),N("stone",[0,0,1.28],[11.6,11.6,.16],{tint:Ln,r:.02});for(let n=0;n<6;n++){let s=-6-(5-n)*.36,r=(n+1)*(1.35/6);N("stone",[s,0,r/2],[.42,3.4,r],{tint:we,r:.015})}for(let n of[-1.82,1.82])ee([-8,n,.45],[-5.8,n,1.85],.24,.34,{mat:"stone",tint:Ln});let i=5.55;Ge([-i,-i],[i,-i],1.35,{h:.86,span:1.8}),Ge([-i,i],[i,i],1.35,{h:.86,span:1.8}),Ge([i,-i],[i,i],1.35,{h:.86,span:1.8}),Ge([-i,-i],[-i,-1.9],1.35,{h:.86,span:1.7}),Ge([-i,1.9],[-i,i],1.35,{h:.86,span:1.7});let t=(n,s,r,o,a,{isGround:l=!1,isTop:c=!1}={})=>{let h=n/2;if(l){N("rammed",[h-.35,0,s+r/2],[.55,n-.3,r],{tint:bn}),N("rammed",[0,-h+.35,s+r/2],[n-.3,.55,r],{tint:bn}),N("rammed",[0,h-.35,s+r/2],[n-.3,.55,r],{tint:bn});let d=(n-2.35)/2;N("rammed",[-h+.35,-h+d/2,s+r/2],[.55,d,r],{tint:bn}),N("rammed",[-h+.35,h-d/2,s+r/2],[.55,d,r],{tint:bn}),N("rammed",[-h+.35,0,s+3.25+(r-3.25)/2],[.55,2.5,r-3.25],{tint:bn}),N("dark",[h-.85,0,s+r/2],[.16,n-1.4,r-.4],{tint:.18}),N("stone",[.2,0,s+.04],[n-1.2,n-1.2,.08],{tint:Fi}),N("stone",[.15,0,s+.45],[2.1,2.3,.9],{tint:Ln}),mt("bronze",[.15,0,s+.9],[.15,0,s+1.28],.85,{r1:.66,sides:12,tint:Yn}),mt("bronze",[.15,0,s+1.28],[.15,0,s+2.42],.6,{r1:.34,sides:12,tint:Yn}),mt("bronze",[.15,0,s+2.42],[.15,0,s+2.94],.26,{r1:.21,sides:12,tint:Yn}),N("paperLit",[.95,0,s+2.15],[.08,1.85,2.15],{tint:[1,.78,.36],r:.04}),N("cinnabar",[-h+.32,-1.2,s+1.62],[.22,.18,3.24],{tint:qt}),N("cinnabar",[-h+.32,1.2,s+1.62],[.22,.18,3.24],{tint:qt}),N("cinnabar",[-h+.32,0,s+3.28],[.28,2.65,.22],{tint:qt});let _=2.05,S=.76,M=s+3.78;N("lacquer",[-h-.04,0,M],[.14,_+.18,S+.16],{tint:Wn,r:.015}),Hn("plaquePagoda",[-h-.135,_/2,M-S/2],[-h-.135,-_/2,M-S/2],[-h-.135,-_/2,M+S/2],[-h-.135,_/2,M+S/2],[-1,0,0],{tint:1})}else{N("rammed",[0,0,s+r/2],[n-.35,n-.35,r],{tint:bn});let d=h+.56;N("board",[0,0,s+.06],[d*2+.16,d*2+.16,.14],{tint:zt}),Ge([-d,-d],[d,-d],s+.12,{h:.78,span:1.55}),Ge([-d,d],[d,d],s+.12,{h:.78,span:1.55}),Ge([-d,-d],[-d,d],s+.12,{h:.78,span:1.55}),Ge([d,-d],[d,d],s+.12,{h:.78,span:1.55})}let f=3,u=[];for(let d=0;d<=f;d++)u.push(it(-h,h,d/f));for(let d=0;d<=f;d++){let _=u[d];for(let S of[-h,h])mt("cinnabar",[_,S,s],[_,S,s+r],l?.19:.15,{sides:10,tint:fe}),Si(_,S,s+r-.22,{axis:"x",scale:l?.92:.74});if(d>0&&d<f)for(let S of[-h,h])mt("cinnabar",[S,_,s],[S,_,s+r],l?.19:.15,{sides:10,tint:fe}),Si(S,_,s+r-.22,{axis:"y",scale:l?.92:.74})}for(let d=0;d<f;d++){let _=(u[d]+u[d+1])/2,S=s+r-.3,M=n/f*.46;ze(_,-h,S,{span:M,h:.4,axis:"x"}),ze(_,h,S,{span:M,h:.4,axis:"x"}),ze(-h,_,S,{span:M,h:.4,axis:"y"}),ze(h,_,S,{span:M,h:.4,axis:"y"})}let p=s+r*.5,g=n*.24,v=r*.36,m=l?h-.08:h-.175;l?(Ke(-m,-h*.64,p,g,v,{axis:"y",facing:-1}),Ke(-m,h*.64,p,g,v,{axis:"y",facing:-1}),Ke(0,-m,p,g*1.15,v,{axis:"x",facing:-1}),Ke(0,m,p,g*1.15,v,{axis:"x",facing:1}),Ke(m,0,p,g*1.15,v,{axis:"y",facing:1})):(Ke(-m,0,p,g*1.25,v,{axis:"y",facing:-1}),Ke(m,0,p,g*1.25,v,{axis:"y",facing:1}),Ke(0,-m,p,g*1.25,v,{axis:"x",facing:-1}),Ke(0,m,p,g*1.25,v,{axis:"x",facing:1})),N("cinnabar",[0,-h,s+r+.12],[n+.4,.24,.22],{tint:qt}),N("cinnabar",[0,h,s+r+.12],[n+.4,.24,.22],{tint:qt}),N("cinnabar",[-h,0,s+r+.12],[.24,n+.4,.22],{tint:qt}),N("cinnabar",[h,0,s+r+.12],[.24,n+.4,.22],{tint:qt}),os(n,n,s+r+.2,a,{overX:o,overY:o,ridgeRatio:c?.04:.44,chiweiScale:0,bells:!0})};t(7.8,1.35,4.55,2.05,1.55,{isGround:!0}),t(6,6.2,3.85,1.85,1.4,{}),t(4.3,10.35,3.35,1.65,2.55,{isTop:!0});let e=16.25;N("bronze",[0,0,e+.18],[1.28,1.28,.36],{tint:Oi,r:.02}),mt("bronze",[0,0,e+.34],[0,0,e+.88],.56,{r1:.34,sides:12,tint:Oi}),mt("bronze",[0,0,e+.8],[0,0,e+6.05],.1,{r1:.04,sides:10,tint:Yn});for(let n=0;n<9;n++){let s=e+1.15+n*.42,r=it(.46,.22,n/8);mt("bronze",[0,0,s],[0,0,s+.09],r,{r1:r*.96,sides:12,tint:Yn})}mt("bronze",[0,0,e+5.15],[0,0,e+5.75],.22,{r1:.24,sides:10,tint:Yn}),mt("bronze",[0,0,e+5.75],[0,0,e+6.25],.22,{r1:.02,sides:10,tint:Yn})}),ih(18.2,4.5,0),ah(17.2,-1.2,0,{height:8.6,yaw:-.25,mat:"banner"}),ah(17.2,10.2,0,{height:8.6,yaw:.25,mat:"banner"}),wf(14.2,10.2,0,{yaw:-.45,tabletMat:"stele"}),Ft([43.2,4.5,0],{angle:Math.PI/2},()=>{N("stone",[0,0,.22],[26+.6,3.8+.6,.44],{tint:we}),N("rammed",[0,3.8/2-.22,.44+3.35/2],[26,.44,3.35],{tint:Le});for(let n=-12;n<=12;n+=3)mt("cinnabar",[n,-3.8/2+.22,.44],[n,-3.8/2+.22,.44+3.35],.14,{sides:8,tint:fe}),Si(n,-3.8/2+.22,.44+3.35-.16,{scale:.68}),n<12&&ze(n+1.5,-3.8/2+.22,.44+3.35-.22,{span:.72,h:.34});N("cinnabar",[0,-3.8/2+.22,.44+3.35+.08],[26+.4,.2,.2],{tint:qt}),co(26,3.8,.44+3.35+.18,1.35,{overX:.65,overY:.85,chiweiScale:.65})}),Ft([26,19.8,0],{},()=>{N("stone",[0,0,.22],[28+.6,3.8+.6,.44],{tint:we}),N("rammed",[0,3.8/2-.22,.44+3.35/2],[28,.44,3.35],{tint:Le});for(let n=-12;n<=12;n+=3)mt("cinnabar",[n,-3.8/2+.22,.44],[n,-3.8/2+.22,.44+3.35],.14,{sides:8,tint:fe}),Si(n,-3.8/2+.22,.44+3.35-.16,{scale:.68}),n<12&&ze(n+1.5,-3.8/2+.22,.44+3.35-.22,{span:.72,h:.34});N("cinnabar",[0,-3.8/2+.22,.44+3.35+.08],[28+.4,.2,.2],{tint:qt}),co(28,3.8,.44+3.35+.18,1.35,{overX:.65,overY:.85,chiweiScale:.65})});for(let[i,t,e,n]of[[36.5,-5.8,8.8,401],[36.5,14.5,8.4,402],[12.8,-6.8,7.6,403]])Ft([i,t,0],{},()=>Aa(e,n,{ribbons:!1}))}function kf(){N("earthRoad",[0,37,-.18],[50,27,.36],{tint:hr}),Fe(-24,-3.4,24.6,0,3.4,.72,.5,{coping:!0,tint:Le}),Fe(3.4,24,24.6,0,3.4,.72,.5,{coping:!0,tint:Le}),Fe(-24,24,48,0,3.6,.76,.52,{coping:!0,tint:Sn}),Ft([-24,36.3,0],{angle:Math.PI/2},()=>{Fe(-11.7,11.7,0,0,3.5,.72,.5,{coping:!0,tint:Le})}),Ft([24,36.3,0],{angle:Math.PI/2},()=>{Fe(-11.7,11.7,0,0,3.5,.72,.5,{coping:!0,tint:Le})}),Pa(0,24.6,0,{yaw:0,width:6.2,height:4.9,plaqueMat:"plaqueMarket",openAngle:.92}),Ft([0,41.2,0],{},()=>{pn(0,0,.02,6.2,4.8,.48),N("stone",[0,0,.35],[10,7.2,.7],{tint:we,r:.02}),N("rammed",[0,0,1.42],[9.4,6.6,1.48],{tint:Le,r:.02}),N("stone",[0,0,2.22],[9.7,6.9,.16],{tint:Ln,r:.02});for(let f=0;f<6;f++){let u=(f+1)*.375;N("stone",[0,-3.5-(5-f)*.36,u/2],[3.2,.4,u],{tint:we})}let t=8.4,e=5.4,n=3.1;N("rammed",[0,0,2.3+n/2],[t-.6,e-.6,n],{tint:bn});for(let f of[-4,-1.4,1.4,4])for(let u of[-2.5,2.5])mt("cinnabar",[f,u,2.3],[f,u,2.3+n],.16,{sides:8,tint:fe}),Si(f,u,2.3+n-.18,{scale:.78});N("dark",[0,-2.42,2.3+1.22],[1.92,.06,2.4],{tint:.22}),N("cinnabar",[-1.02,-2.46,2.3+1.25],[.16,.2,2.5],{tint:qt}),N("cinnabar",[1.02,-2.46,2.3+1.25],[.16,.2,2.5],{tint:qt}),N("cinnabar",[0,-2.46,2.3+2.52],[2.25,.24,.18],{tint:qt}),N("cinnabar",[-.48,-2.43,2.3+1.2],[.88,.06,2.36],{tint:fe}),N("cinnabar",[.48,-2.43,2.3+1.2],[.88,.06,2.36],{tint:fe}),Ke(-2.7,-2.4,3.85,1.25,1.15,{axis:"x",facing:-1}),Ke(2.7,-2.4,3.85,1.25,1.15,{axis:"x",facing:-1}),os(t,e,2.3+n+.16,1.25,{overX:1.2,overY:1.1,ridgeRatio:.55,chiweiScale:0,bells:!0});let s=6.4,r=4.2,o=3,a=5.75;N("board",[0,0,a],[s+1,r+1,.16],{tint:zt}),Ge([-3.6,-2.5],[3.6,-2.5],a+.08,{h:.8,span:1.44}),Ge([-3.6,2.5],[3.6,2.5],a+.08,{h:.8,span:1.44}),Ge([-3.6,-2.5],[-3.6,2.5],a+.08,{h:.8,span:1.44}),Ge([3.6,-2.5],[3.6,2.5],a+.08,{h:.8,span:1.44});for(let f of[-3,-1,1,3])for(let u of[-1.95,1.95])mt("cinnabar",[f,u,a],[f,u,a+o],.14,{sides:8,tint:fe}),Si(f,u,a+o-.16,{scale:.72});for(let f of[-2,0,2])ze(f,-1.95,a+o-.24,{span:.78,h:.36}),ze(f,1.95,a+o-.24,{span:.78,h:.36});N("timber",[-.95,0,a+.85],[.16,.95,1.65],{tint:zt}),N("timber",[.95,0,a+.85],[.16,.95,1.65],{tint:zt}),mt("cinnabar",[0,-.78,a+1.35],[0,.78,a+1.35],.82,{sides:14,tint:fe}),mt("cloth",[0,-.8,a+1.35],[0,-.83,a+1.35],.72,{sides:14,tint:Ls}),mt("cloth",[0,.8,a+1.35],[0,.83,a+1.35],.72,{sides:14,tint:Ls});let l=2.05,c=.78,h=a+o-.65;N("lacquer",[0,-2.02,h],[l+.18,.14,c+.16],{tint:Wn,r:.015}),Hn("plaqueTower",[-l/2,-2.11,h-c/2],[l/2,-2.11,h-c/2],[l/2,-2.11,h+c/2],[-l/2,-2.11,h+c/2],[0,-1,0],{tint:1}),os(s,r,a+o+.16,1.85,{overX:1.25,overY:1.15,ridgeRatio:.44,chiweiScale:.95,bells:!0})});let i=(t,e,n,s)=>{Ft([t,e,0],{angle:n<0?-Math.PI/2:Math.PI/2},()=>{pn(0,0,.02,2.2,1.6,.32);for(let l of[-3.4/2,3.4/2])for(let c of[-2.4/2,2.4/2])mt("timber",[l,c,0],[l,c,c<0?2.75:2.75-.45],.09,{sides:7,tint:zt});if(s%2===0?ue("thatch",(l,c)=>[it(-3.4/2-.35,3.4/2+.35,l),it(-2.4/2-.45,2.4/2+.25,c),it(2.75+.15,2.75-.55,c)],5,4,{uv:(l,c)=>[l*2.5,c*2],tint:li,both:!0}):ue("cloth",(c,h)=>[it(-3.4/2-.3,3.4/2+.3,c),it(-2.4/2-.45,2.4/2+.2,h),it(2.75+.12,2.75-.52,h)-.05*Math.sin(c*Math.PI)],5,4,{uv:(c,h)=>[c*2,h*1.5],tint:s===1?sh:lo,both:!0}),N("board",[0,-.45,.82],[3.4-.25,.92,.08],{tint:Te}),N("timber",[-3.4/2+.25,-.45,.4],[.12,.78,.8],{tint:zt}),N("timber",[3.4/2-.25,-.45,.4],[.12,.78,.8],{tint:zt}),s===0){for(let[l,c,h]of[[-1,-.45,.78],[-.35,-.4,.9],[.35,-.5,.72],[.95,-.42,.84]])Xn(l,c,.86,{scale:h});Xn(-1.2,.45,0,{scale:1.15}),Xn(1.1,.45,0,{scale:1.05})}else if(s===1){let l=[sh,lo,fe,Ls,ao];for(let c=0;c<5;c++)mt("cloth",[-1.15+c*.56,-.78,.98],[-1.15+c*.56,-.1,.98],.14,{sides:10,tint:l[c]});Ds(-.85,.55,2.35,1.7,1.45,lo,{folds:4})}else if(s===2){for(let l=0;l<3;l++)N("lacquer",[-.95+l*.62,-.45,.98],[.46,.36,.24],{tint:l%2?qt:Wn,r:.015});for(let l=0;l<4;l++)mt("thatch",[.45+l*.22,-.72,.94],[.45+l*.22,-.18,.94],.08,{sides:8,tint:[.84,.74,.52]})}else for(let l of[-.95,0,.95])mt("thatch",[l,-.45,.86],[l,-.45,1.24],.32,{r1:.38,sides:10,tint:li}),N("cloth",[l,.45,.34],[.76,.62,.68],{tint:Ls,r:.1})})};[29,33.2,37.4,41.6].forEach((t,e)=>{i(-14.6,t,-1,e),i(14.6,t,1,(e+2)%4)})}function zf(){N("earthRoad",[-17,5.2,-.18],[20,37,.36],{tint:hr}),N("earthRoad",[-38,-9.8,-.18],[28,8.2,.36],{tint:[.64,.58,.46]}),N("earthRoad",[-38,19.6,-.18],[28,8.2,.36],{tint:[.64,.58,.46]}),N("earthRoad",[-49.5,5.2,-.18],[9.5,37,.36],{tint:[.62,.56,.44]}),Ft([-12.5,-4.6,0],{angle:Math.PI},()=>{Ns(6.6,4.6,{thatch:!1,height:3.15,seed:601,porch:!0,tint:Le,postMat:"cinnabar",postTint:qt})}),Ft([-20.2,-4.6,0],{angle:Math.PI},()=>{Ns(6.4,4.4,{thatch:!0,height:2.9,seed:602,porch:!0,tint:Sn})}),Ft([-12.8,8.8,0],{},()=>{Ns(6.8,4.8,{thatch:!1,height:3.25,seed:603,porch:!0,tint:bn,postMat:"cinnabar",postTint:qt})}),Ft([-20.4,8.6,0],{},()=>{Ns(6.2,4.4,{thatch:!1,height:3.05,seed:604,porch:!0,tint:Le})}),Fe(-25,-8.5,-1.6,0,1.55,.42,.34,{coping:!0,tieBeams:!1,tint:Sn}),Fe(-25,-8.5,5.4,0,1.55,.42,.34,{coping:!0,tieBeams:!1,tint:Le}),Xn(-11.2,-.9,0,{scale:.92}),Xn(-18.5,4.6,0,{scale:.85}),Ft([-25.8,2,0],{angle:Math.PI/2},()=>{Fe(-8.5,-1.8,0,0,2.55,.56,.42,{coping:!0,tieBeams:!1,tint:bn}),Fe(1.8,12,0,0,2.55,.56,.42,{coping:!0,tieBeams:!1,tint:bn});for(let s of[-1.65,1.65])mt("timber",[s,0,0],[s,0,3.15],.12,{sides:8,tint:zt});N("timber",[0,0,3.05],[3.8,.22,.2],{tint:zt}),ho(3.5,1.65,3.18,.92,{overX:.45,overY:.48,tint:li})}),N("mud",[-36,4.8,-1.42],[20,23,.35],{tint:[.2,.25,.18]}),Mi(707);let i=[[-27,-5.2],[-31,-5.6],[-36,-5.5],[-41.5,-5.2],[-44.8,-3],[-45,2.5],[-44.8,9],[-44,14.8],[-39,15.5],[-33,15.2],[-28,14.2],[-27,9.5],[-27,-1.2]];for(let[s,r]of i){for(let o=0;o<2;o++){let a=s+(o?$(-.7,.7):0),l=r+(o?$(-.7,.7):0),c=$(.45,.85),h=$(.42,.92);mt("stone",[a,l,-.78],[a+$(-.18,.18),l+$(-.18,.18),-.78+h],c,{r1:c*$(.35,.65),sides:7,tint:[.46,.49,.42]})}ss(s+$(-.5,.5),r+$(-.5,.5),-.15,$(.32,.55),6)}for(let[s,r]of[[-28.5,-4.2],[-43.2,-3.2],[-43.5,13.5],[-29,13.2]])lh(s,r,qn-.1,{count:9,height:1.55,seed:Math.round(Math.abs(s*13+r*7))});[[-29.5,-1.8],[-32.2,-2.5],[-35.8,-1.5],[-39.5,-.8],[-41.2,2],[-31,11.8],[-34.5,13.2],[-40.2,12.6],[-29.2,7.6],[-32,1.2],[-30.2,3.8],[-33.5,-.6],[-37.8,-2.2]].forEach(([s,r],o)=>{Ra(s,r,qn+.02,$(.32,.46),750+o*3),Ra(s+.52,r-.36,qn+.02,$(.24,.38),780+o*3),o%2===0&&eh(s+.18,r+.18,qn+.03,790+o)});for(let[s,r]of[[-30.6,.4],[-33.2,1.5],[-35.8,.6]])mt("lacquer",[s,r,qn+.01],[s,r,qn+.06],.16,{r1:.18,sides:10,tint:fe}),mt("celadon",[s,r,qn+.04],[s,r,qn+.12],.07,{r1:.09,sides:8,tint:ao});let e=[[-25.8,2,.04],[-28.8,2.2,.46],[-32.4,5.2,.88]];for(let s=0;s<e.length-1;s++){let r=e[s],o=e[s+1],a=o[0]-r[0],l=o[1]-r[1],c=Math.hypot(a,l),h=-l/c,f=a/c,u=.96;ue("board",(p,g)=>{let v=(p-.5)*2*u;return[it(r[0],o[0],g)+h*v,it(r[1],o[1],g)+f*v,it(r[2],o[2],g)]},3,6,{uv:(p,g)=>[p*1.4,g*c*.8],tint:Te,both:!0});for(let p of[-u,u])ee([r[0]+h*p,r[1]+f*p,r[2]-.07],[o[0]+h*p,o[1]+f*p,o[2]-.07],.12,.14,{mat:"timber",tint:zt});for(let p of[.25,.75]){let g=it(r[0],o[0],p),v=it(r[1],o[1],p),m=it(r[2],o[2],p);mt("timber",[g+h*.74,v+f*.74,-1.4],[g+h*.74,v+f*.74,m-.05],.09,{sides:7,tint:zt}),mt("timber",[g-h*.74,v-f*.74,-1.4],[g-h*.74,v-f*.74,m-.05],.09,{sides:7,tint:zt})}for(let p of[-.88,.88]){ee([r[0]+h*p,r[1]+f*p,r[2]+.72],[o[0]+h*p,o[1]+f*p,o[2]+.72],.08,.07,{mat:"cinnabar",tint:fe});for(let g of[0,.5,1]){let v=it(r[0],o[0],g)+h*p,m=it(r[1],o[1],g)+f*p,d=it(r[2],o[2],g);N("cinnabar",[v,m,d+.38],[.09,.09,.78],{tint:qt})}}}Ft([-37.2,7.2,.88],{},()=>{for(let f of[-4,-1.35,1.35,4])for(let u of[-3,0,3])mt("timber",[f,u,-2.25],[f,u,.02],.14,{sides:8,tint:zt});N("timber",[0,0,-.14],[8.6+1,6.6+1,.22],{tint:zt}),N("board",[0,0,.02],[8.6+.8,6.6+.8,.1],{tint:Te});let a=8.6/2+.28,l=6.6/2+.28;Ge([-a,-l],[a,-l],.06,{h:.78,span:1.75}),Ge([-a,l],[a,l],.06,{h:.78,span:1.75}),Ge([-a,-l],[-a,l],.06,{h:.78,span:1.75}),Ge([a,.5],[a,l],.06,{h:.78,span:1.6});let c=[-3.9,-1.3,1.3,3.9],h=[-2.9,2.9];for(let f of c)for(let u of h)mt("cinnabar",[f,u,.06],[f,u,3.55],.16,{sides:10,tint:fe}),Si(f,u,3.55-.18,{scale:.82});for(let f=0;f<c.length-1;f++){let u=(c[f]+c[f+1])/2;ze(u,-2.9,3.55-.26,{span:.88,h:.4,axis:"x"}),ze(u,2.9,3.55-.26,{span:.88,h:.4,axis:"x"})}ze(-3.9,0,3.55-.26,{span:1.15,h:.42,axis:"y"}),ze(3.9,0,3.55-.26,{span:1.15,h:.42,axis:"y"}),N("cinnabar",[0,-2.9,3.55+.12],[8.6+.2,.2,.22],{tint:qt}),N("cinnabar",[0,2.9,3.55+.12],[8.6+.2,.2,.22],{tint:qt}),N("cinnabar",[-3.9,0,3.55+.12],[.2,6.6-.2,.22],{tint:qt}),N("cinnabar",[3.9,0,3.55+.12],[.2,6.6-.2,.22],{tint:qt}),os(8.6,6.6,3.55+.22,2.05,{overX:1.35,overY:1.25,ridgeRatio:.42,chiweiScale:.92,bells:!0}),Rf(-.3,1.55,.06,{yaw:-.32,mat:"screen"}),Ef(-.35,.52,.06,{w:2.35,d:1.2,yaw:-.18}),Af(-.15,-.88,.06,{w:1.45,d:.74,yaw:-.1}),N("thatch",[2.15,-.55,.08],[1.45,1.25,.03],{tint:li}),mt("bronze",[-2.05,.45,.06],[-2.05,.45,1.48],.045,{r1:.03,sides:8,tint:Oi}),mt("bronze",[-2.05,.45,.06],[-2.05,.45,.16],.26,{r1:.12,sides:10,tint:Oi}),mt("bronze",[-2.05,.45,1.46],[-2.05,.45,1.56],.16,{r1:.2,sides:10,tint:Yn}),mt("flame",[-2.05,.45,1.56],[-2.05,.45,1.78],.06,{r1:.015,sides:8,tint:[1,.74,.3]})}),[[-46.2,12.5,6.8],[-46.8,5.2,7.2],[-46,-2.5,6.4],[-41.8,-7.8,6.2],[-35,-8.2,5.8],[-29,-7.8,6],[-42.2,17.5,7],[-34,17.8,6.8],[-28.5,16.5,6.4],[-48.2,9,7.4]].forEach(([s,r,o],a)=>{Ft([s,r,0],{},()=>nh(o,801+a*11))}),Ft([-46.5,16.5,0],{},()=>Aa(8.6,851,{ribbons:!1})),Ft([-29.8,-7,0],{},()=>uo(7.2,852))}function Gf(){N("mud",[0,78,-.35],[240,62,.4],{tint:[.54,.5,.38]}),N("mud",[0,-74,-.35],[240,56,.4],{tint:[.48,.46,.36]}),N("mud",[86,12,-.35],[78,76,.4],{tint:[.54,.5,.38]}),N("mud",[-88,12,-.35],[76,76,.4],{tint:[.54,.5,.38]}),N("mud",[-37,36,-.35],[27,26,.4],{tint:[.58,.53,.41]}),N("mud",[37,36,-.35],[27,26,.4],{tint:[.58,.53,.41]}),N("mud",[0,-34,-2.4],[240,18,.3],{tint:[.28,.27,.21]}),Fe(-96,-56,-15.5,0,5.4,4.4,2.7,{coping:!1,tieBeams:!1,tint:Sn}),Fe(56,96,-15.5,0,5.4,4.4,2.7,{coping:!1,tieBeams:!1,tint:Sn}),Fe(-68,68,62,0,5.2,4.2,2.6,{coping:!1,tieBeams:!1,tint:Le}),Ft([-62,23,0],{angle:Math.PI/2},()=>{Fe(-39,39,0,0,5.2,4.2,2.6,{coping:!1,tieBeams:!1,tint:Sn})}),Ft([62,23,0],{angle:Math.PI/2},()=>{Fe(-39,39,0,0,5.2,4.2,2.6,{coping:!1,tieBeams:!1,tint:Sn})}),[[-46,36,9,5,!1],[-34,40,8,5,!1],[-44,48,10,5.5,!1],[34,34,9,5,!1],[46,38,8.5,5,!1],[38,48,10,5.5,!1],[-34,-48,7.5,4.5,!0],[-22,-52,8,4.5,!0],[24,-50,7.5,4.5,!0],[38,-48,8,4.5,!0],[-54,-24,7,4.4,!0],[52,-24,7,4.4,!0]].forEach(([e,n,s,r,o],a)=>{Ft([e,n,0],{angle:(a%3-1)*.08},()=>{N("rammed",[0,0,1.45],[s,r,2.9],{tint:Sn}),o?ho(s,r,2.92,1.75,{overX:.45,overY:.5,tint:Ca}):co(s,r,2.92,1.55,{overX:.45,overY:.5,chiweiScale:0})})});let t=(e,n,s,r,o,a,l,c,h)=>{let f=n-e,u=r-s,p=Math.hypot(f,u),g=-u/p,v=f/p;ue("mud",(m,d)=>{let _=it(e,n,m),S=it(s,r,m),M=Math.sin(d*Math.PI),w=Math.sin(m*Math.PI),E=.55+.28*Math.sin(m*l+c)+.17*Math.cos(m*l*1.9-c*.7),x=a*M*M*Math.pow(w,.35)*E;return[_+g*(d-.5)*o,S+v*(d-.5)*o,-.5+x]},28,7,{tint:h,both:!0})};t(-135,135,92,92,34,14.5,9.5,.6,[.42,.49,.43]),t(-145,145,114,114,42,21,7.2,2.1,[.48,.55,.52]),t(112,112,-90,105,34,13,8,1.4,[.44,.5,.45]),t(-112,-112,-90,105,34,13,8.5,3,[.44,.5,.45]),t(-130,130,-96,-96,32,10.5,8.2,.9,[.44,.5,.44])}var Vf=globalThis.fetch.bind(globalThis);function Wp(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}globalThis.fetch=async(i,t)=>{let e=i instanceof Request?i.url:String(i);if(!/\.bin(\.gz)?$/.test(e))return Vf(i,t);let n=await Vf(e+".txt",t);return n.ok?new Response(Wp((await n.text()).trim())):n};var gd=0,Bh=1,xd=2;var Hs=1,_d=2,Or=3,Ss=0,En=1,An=2,tn=0,Br=1,Ho=2,kh=3,zh=4,Al=5;var ti=100,vd=101,Md=102,yd=103,Sd=104,Ws=200,bd=201,Td=202,wd=203,Gh=204,Vh=205,Wo=206,Ed=207,Xo=208,Ad=209,Rd=210,Cd=211,Pd=212,Id=213,Dd=214,tl=0,el=1,nl=2,Rr=3,il=4,sl=5,rl=6,ol=7,Hh=0,Ld=1,Nd=2,Rn=0,qo=1,Yo=2,Zo=3,$o=4,Jo=5,Xs=6,Ko=7;var Wh=300,qs=301,kr=302,zr=303,Rl=304,kn=1e3,$n=1001,al=1002,Re=1003,Ud=1004;var jo=1005;var ne=1006,Cl=1007;var ei=1008;var _n=1009,Xh=1010,qh=1011,Gr=1012,Pl=1013,xi=1014,en=1015,ie=1016,Il=1017,Dl=1018,Ji=1020,Yh=35902,Zh=35899,$h=1021,Jh=1022,Cn=1023,qi=1026,_i=1027,Ll=1028,Nl=1029,bs=1030,Ul=1031;var Fl=1033,Qo=33776,ta=33777,ea=33778,na=33779,Ol=35840,Bl=35841,kl=35842,zl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,Xl=37489,ia=37490,ql=37491,Yl=37808,Zl=37809,$l=37810,Jl=37811,Kl=37812,jl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,sa=36285,fc=36286;var So=2300,ll=2301,ja=2302,Ch=2303,Ph=2400,Ih=2401,Dh=2402;var Fd=3200;var ra=0,Od=1,Ki="",Oe="srgb",ks="srgb-linear",bo="linear",le="srgb";var Qa=7680;var Bd=519,kd=512,zd=513,Gd=514,Kh=515,Vd=516,Hd=517,jh=518,Qh=519,Wd=35044;var tu="300 es",Jn=2e3,Cr=2001;function Xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=Pr("canvas");return i.style.display="block",i}var Hf={},Ir=null;function eu(...i){let t="THREE."+i.shift();Ir?Ir("log",t,...i):console.log(t,...i)}function qd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=qd(i);let t="THREE."+i.shift();if(Ir)Ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=qd(i);let t="THREE."+i.shift();if(Ir)Ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vo(...i){let t=i.join(" ");t in Hf||(Hf[t]=!0,Ot(...i))}function Yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zd={[tl]:tl,[nl]:rl,[il]:il,[Rr]:sl,[el]:el,[rl]:nl,[ol]:ol,[sl]:Rr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,Mo=Math.PI/180,Dr=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function nu(i,t){return(i%t+t)%t}function Yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zp(i,t,e){return i!==t?(e-i)/(t-i):0}function yo(i,t,e){return(1-e)*i+e*t}function $p(i,t,e,n){return yo(i,t,1-Math.exp(-e*n))}function Jp(i,t=1){return t-Math.abs(nu(i,t*2)-t)}function Kp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tm(i,t){return i+Math.random()*(t-i)}function em(i){return i*(.5-Math.random())}function nm(i){i!==void 0&&(Wf=i);let t=Wf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function im(i){return i*Mo}function sm(i){return i*Dr}function rm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function am(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,t){if(t.constructor===Float32Array)return i;let e=su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jd(i,t){if(t.constructor===Float32Array)return i;let e=su(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dc={DEG2RAD:Mo,RAD2DEG:Dr,generateUUID:Vr,clamp:jt,euclideanModulo:nu,mapLinear:Yp,inverseLerp:Zp,lerp:yo,damp:$p,pingpong:Jp,smoothstep:Kp,smootherstep:jp,randInt:Qp,randFloat:tm,randFloatSpread:em,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:om,floorPowerOfTwo:iu,setQuaternionFromProperEuler:am,normalize:Jd,denormalize:$d},Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let d=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);d=Math.sin(d*_)/S,a=Math.sin(a*_)/S,l=l*d+u*a,c=c*d+p*a,h=h*d+g*a,f=f*d+v*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+g*a,f=f*d+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-a*p,t[e+2]=c*g+h*p+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new V,Xf=new Ei,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],S=s[4],M=s[7],w=s[2],E=s[5],x=s[8];return r[0]=o*v+a*_+l*w,r[3]=o*m+a*S+l*E,r[6]=o*d+a*M+l*x,r[1]=c*v+h*_+f*w,r[4]=c*m+h*S+f*E,r[7]=c*d+h*M+f*x,r[2]=u*v+p*_+g*w,r[5]=u*m+p*S+g*E,r[8]=u*d+p*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new Vt,qf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:bo,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var Jt=lm();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=Pr("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,Lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var hm=0,fh=new V,Qe=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=ne,o=ei,a=Cn,l=_n,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Vr(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Wh;Qe.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(p+1)/2,w=(d+1)/2,E=(h+u)/4,x=(f+v)/4,y=(g+m)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},de=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},To=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ai=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},wo=class extends de{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ai(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,fm)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ls.crossVectors(n,On),ls.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ls.crossVectors(n,On)),ls.normalize(),Ia.crossVectors(On,ls),s[0]=ls.x,s[4]=Ia.x,s[8]=On.x,s[1]=ls.y,s[5]=Ia.y,s[9]=On.y,s[2]=ls.z,s[6]=Ia.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],S=n[7],M=n[11],w=n[15],E=s[0],x=s[4],y=s[8],I=s[12],A=s[1],R=s[5],D=s[9],U=s[13],P=s[2],O=s[6],k=s[10],z=s[14],nt=s[3],G=s[7],Y=s[11],Q=s[15];return r[0]=o*E+a*A+l*P+c*nt,r[4]=o*x+a*R+l*O+c*G,r[8]=o*y+a*D+l*k+c*Y,r[12]=o*I+a*U+l*z+c*Q,r[1]=h*E+f*A+u*P+p*nt,r[5]=h*x+f*R+u*O+p*G,r[9]=h*y+f*D+u*k+p*Y,r[13]=h*I+f*U+u*z+p*Q,r[2]=g*E+v*A+m*P+d*nt,r[6]=g*x+v*R+m*O+d*G,r[10]=g*y+v*D+m*k+d*Y,r[14]=g*I+v*U+m*z+d*Q,r[3]=_*E+S*A+M*P+w*nt,r[7]=_*x+S*R+M*O+w*G,r[11]=_*y+S*D+M*k+w*Y,r[15]=_*I+S*U+M*z+w*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15],_=l*p-c*u,S=a*p-c*f,M=a*u-l*f,w=o*p-c*h,E=o*u-l*h,x=o*f-a*h;return e*(v*_-m*S+d*M)-n*(g*_-m*w+d*E)+s*(g*S-v*w+d*x)-r*(g*M-v*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=e*a-n*o,S=e*l-s*o,M=e*c-r*o,w=n*l-s*a,E=n*c-r*a,x=s*c-r*l,y=h*v-f*g,I=h*m-u*g,A=h*d-p*g,R=f*m-u*v,D=f*d-p*v,U=u*d-p*m,P=_*U-S*D+M*R+w*A-E*I+x*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(a*U-l*D+c*R)*O,t[1]=(s*D-n*U-r*R)*O,t[2]=(v*x-m*E+d*w)*O,t[3]=(u*E-f*x-p*w)*O,t[4]=(l*A-o*U-c*I)*O,t[5]=(e*U-s*A+r*I)*O,t[6]=(m*M-g*x-d*S)*O,t[7]=(h*x-u*M+p*S)*O,t[8]=(o*D-a*A+c*y)*O,t[9]=(n*A-e*D-r*y)*O,t[10]=(g*E-v*M+d*_)*O,t[11]=(f*M-h*E-p*_)*O,t[12]=(a*I-o*R-l*y)*O,t[13]=(e*R-n*I+s*y)*O,t[14]=(v*S-g*w-m*_)*O,t[15]=(h*w-f*S+u*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,g=r*f,v=o*h,m=o*f,d=a*f,_=l*c,S=l*h,M=l*f,w=n.x,E=n.y,x=n.z;return s[0]=(1-(v+d))*w,s[1]=(p+M)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(p-M)*E,s[5]=(1-(u+d))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+S)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),a=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let c=1/o,h=1/a,f=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Cr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Jn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Cr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fr=new V,ci=new Kt,um=new V(0,0,0),fm=new V(1,1,1),ls=new V,Ia=new V,On=new V,Zf=new Kt,$f=new Ei,Yi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dm=0,Jf=new V,dr=new Ei,Bi=new Kt,Da=new V,fo=new V,pm=new V,mm=new Ei,Kf=new V(1,0,0),jf=new V(0,1,0),Qf=new V(0,0,1),td={type:"added"},gm={type:"removed"},pr={type:"childadded",child:null},dh={type:"childremoved",child:null},xn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Yi,n=new Ei,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Vt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Kf,t)}rotateY(t){return this.rotateOnAxis(jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kf,t)}translateY(t){return this.translateOnAxis(jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Da.copy(t):Da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(fo,Da,this.up):Bi.lookAt(Da,fo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Bi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),pr.child=t,this.dispatchEvent(pr),pr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xn.DEFAULT_UP=new V(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},La={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=nu(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Jt.workingToColorSpace(gn.copy(this),t),Math.round(jt(gn.r*255,0,255))*65536+Math.round(jt(gn.g*255,0,255))*256+Math.round(jt(gn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Oe){Jt.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(La);let n=yo(cs.h,La.h,e),s=yo(cs.s,La.s,e),r=yo(cs.l,La.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Lt;Lt.NAMES=Kd;var Ao=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new V,ki=new V,mh=new V,zi=new V,mr=new V,gr=new V,ed=new V,gh=new V,xh=new V,_h=new V,vh=new Ce,Mh=new Ce,yh=new Ce,ds=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),ki.subVectors(n,e),mh.subVectors(t,e);let o=hi.dot(hi),a=hi.dot(ki),l=hi.dot(mh),c=ki.dot(ki),h=ki.dot(mh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return vh.setScalar(0),Mh.setScalar(0),yh.setScalar(0),vh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(yh,r.z),o}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),ki.subVectors(t,e),hi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),hi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,n),gr.subVectors(r,n),gh.subVectors(t,n);let l=mr.dot(gh),c=gr.dot(gh);if(l<=0&&c<=0)return e.copy(n);xh.subVectors(t,s);let h=mr.dot(xh),f=gr.dot(xh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(mr,o);_h.subVectors(t,r);let p=mr.dot(_h),g=gr.dot(_h);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gr,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return ed.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(ed,a);let d=1/(m+v+u);return o=v*d,a=u*d,e.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(po),Ua.subVectors(this.max,po),xr.subVectors(t.a,po),_r.subVectors(t.b,po),vr.subVectors(t.c,po),hs.subVectors(_r,xr),us.subVectors(vr,_r),Us.subVectors(xr,vr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Us.z,Us.y,hs.z,0,-hs.x,us.z,0,-us.x,Us.z,0,-Us.x,-hs.y,hs.x,0,-us.y,us.x,0,-Us.y,Us.x,0];return!Sh(e,xr,_r,vr,Ua)||(e=[1,0,0,0,1,0,0,0,1],!Sh(e,xr,_r,vr,Ua))?!1:(Fa.crossVectors(hs,us),e=[Fa.x,Fa.y,Fa.z],Sh(e,xr,_r,vr,Ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new V,new V,new V,new V,new V,new V,new V,new V],ui=new V,Na=new wn,xr=new V,_r=new V,vr=new V,hs=new V,us=new V,Us=new V,po=new V,Ua=new V,Fa=new V,Fs=new V;function Sh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wi=_m();function _m(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function vm(i){Math.abs(i)>65504&&Ot("DataUtils.toHalfFloat(): Value out of range."),i=jt(i,-65504,65504),Wi.floatView[0]=i;let t=Wi.uint32View[0],e=t>>23&511;return Wi.baseTable[e]+((t&8388607)>>Wi.shiftTable[e])}function Mm(i){let t=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[t]+(i&1023)]+Wi.exponentTable[t],Wi.floatView[0]}var di=class{static toHalfFloat(t){return vm(t)}static fromHalfFloat(t){return Mm(t)}},He=new V,Oa=new Ct,ym=0,Nn=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wd,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=t!==void 0?su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jd(t,this.array)}};var Ro=class extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Tn=class extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sm=new wn,mo=new V,bh=new V,Ri=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(bh)),this.expandByPoint(mo.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bm=0,Zn=new Kt,Th=new xn,Mr=new V,Bn=new wn,go=new wn,je=new V,jn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Bn.min,go.min),Bn.expandByPoint(je),je.addVectors(Bn.max,go.max),Bn.expandByPoint(je)):(Bn.expandByPoint(go.min),Bn.expandByPoint(go.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(t,c),je.add(Mr)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new V,l[I]=new V;let h=new V,f=new V,u=new V,p=new Ct,g=new Ct,v=new Ct,m=new V,d=new V;function _(I,A,R){c[I]=c[A]=c[R]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),g.sub(p),v.sub(p);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(D),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(D),a[I].add(m),a[A].add(m),a[R].add(m),l[I].add(d),l[A].add(d),l[R].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,A=S.length;I<A;++I){let R=S[I],D=R.start,U=R.count;for(let P=D,O=D+U;P<O;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new V,w=new V,E=new V,x=new V;function y(I){E.fromBufferAttribute(s,I),x.copy(E);let A=a[I];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(x,A);let D=w.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,D)}for(let I=0,A=n.count;I<A;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new Nn(u,h,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wh=new V,Tm=new V,wm=new Vt,fi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(Tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wm.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Em=0,Zi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Br,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new V,Eh=new V,Ba=new V,ka=new V,ul=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eh.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(Eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=ka.dot(this.direction),l=-ka.dot(Ba),c=ka.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eh).addScaledVector(Ba,u),p}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,d=n.x-o.x,_=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(h),x,y,I,A,R,D,U,P,O,k,z,nt;if(M>=w&&M>=E?(I=l,D=f,O=g,nt=d,l>=0?(x=c,y=h,A=u,R=p,U=v,P=m,k=_,z=S):(x=h,y=c,A=p,R=u,U=m,P=v,k=S,z=_)):w>=E?(I=c,D=u,O=v,nt=_,c>=0?(x=h,y=l,A=p,R=f,U=m,P=g,k=S,z=d):(x=l,y=h,A=f,R=p,U=g,P=m,k=d,z=S)):(I=h,D=p,O=m,nt=S,h>=0?(x=l,y=c,A=f,R=u,U=g,P=v,k=d,z=_):(x=c,y=l,A=u,R=f,U=v,P=g,k=_,z=d)),I===0)return null;let G=x/I,Y=y/I,Q=1/I,lt=A-G*D,bt=R-Y*D,Z=U-G*O,dt=P-Y*O,St=k-G*nt,At=z-Y*nt,gt=St*dt-At*Z,Nt=lt*At-bt*St,pe=Z*bt-dt*lt;if(s){if(gt<0||Nt<0||pe<0)return null}else if((gt<0||Nt<0||pe<0)&&(gt>0||Nt>0||pe>0))return null;let Ut=gt+Nt+pe;if(Ut===0)return null;let se=Q*(gt*D+Nt*O+pe*nt);return(Ut>0?se<0:se>0)?null:this.at(se/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new Kt,Os=new ul,za=new Ri,id=new V,Ga=new V,Va=new V,Ha=new V,Ah=new V,Wa=new V,sd=new V,Xa=new V,Ne=class extends xn{constructor(t=new jn,e=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ah.fromBufferAttribute(f,t),o?Wa.addScaledVector(Ah,h):Wa.addScaledVector(Ah.sub(e),h))}e.add(Wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(za.containsPoint(Os.origin)===!1&&(Os.intersectSphere(za,id)===null||Os.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(nd.copy(r).invert(),Os.copy(t.ray).applyMatrix4(nd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,w=S;M<w;M+=3){let E=a.getX(M),x=a.getX(M+1),y=a.getX(M+2);s=qa(this,d,t,n,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=qa(this,o,t,n,c,h,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,w=S;M<w;M+=3){let E=M,x=M+1,y=M+2;s=qa(this,d,t,n,c,h,f,E,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let _=m,S=m+1,M=m+2;s=qa(this,o,t,n,c,h,f,_,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Am(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ss,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xa);return c<e.near||c>e.far?null:{distance:c,point:Xa.clone(),object:i}}function qa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ga),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ha);let h=Am(i,t,e,n,Ga,Va,Ha,sd);if(h){let f=new V;ds.getBarycoord(sd,Ga,Va,Ha,f),s&&(h.uv=ds.getInterpolatedAttribute(s,a,l,c,f,new Ct)),r&&(h.uv1=ds.getInterpolatedAttribute(r,a,l,c,f,new Ct)),o&&(h.normal=ds.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};ds.getNormal(Ga,Va,Ha,u.normal),h.face=u,h.barycoord=f}return h}var zn=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Re,h=Re,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends Nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new Kt,rd=new Kt,Ya=[],od=new wn,Rm=new Kt,xo=new Ne,_o=new Ri,Po=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),od.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),_o.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),t.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),rd.multiplyMatrices(n,yr),xo.matrixWorld=rd,xo.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(s*this.count),s,this.count,Ll,en));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new Ri,Cm=new Ct(.5,.5),Za=new V,ms=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],_=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,d-g,w-_).normalize(),s[1].setComponents(c+o,p+h,d+g,w+_).normalize(),s[2].setComponents(c+a,p+f,d+v,w+S).normalize(),s[3].setComponents(c-a,p-f,d-v,w-S).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,d-m,w-M).normalize();else if(s[4].setComponents(c-l,p-u,d-m,w-M).normalize(),e===Jn)s[5].setComponents(c+l,p+u,d+m,w+M).normalize();else if(e===Cr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=Cm.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new Kt,fl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Io=class extends Qe{constructor(t=[],e=qs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Qe{constructor(t,e,n=xi,s,r,o,a=Re,l=Re,c,h=qi,f=1){if(h!==qi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Do=class extends mi{constructor(t,e=xi,n=qs,s,r,o=Re,a=Re,l,c=qi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lo=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ur=class i extends jn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(f,2));function g(v,m,d,_,S,M,w,E,x,y,I){let A=M/x,R=w/y,D=M/2,U=w/2,P=E/2,O=x+1,k=y+1,z=0,nt=0,G=new V;for(let Y=0;Y<k;Y++){let Q=Y*R-U;for(let lt=0;lt<O;lt++){let bt=lt*A-D;G[v]=bt*_,G[m]=Q*S,G[d]=P,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[d]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(lt/x),f.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let Q=0;Q<x;Q++){let lt=u+Q+O*Y,bt=u+Q+O*(Y+1),Z=u+(Q+1)+O*(Y+1),dt=u+(Q+1)+O*Y;l.push(lt,bt,dt),l.push(bt,Z,dt),nt+=6}a.addGroup(p,nt,I),p+=nt,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends jn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let _=d*u-o;for(let S=0;S<c;S++){let M=S*f-r;g.push(M,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let S=_+c*d,M=_+c*(d+1),w=_+1+c*(d+1),E=_+1+c*d;p.push(S,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new Tn(g,3)),this.setAttribute("normal",new Tn(v,3)),this.setAttribute("uv",new Tn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ld(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Pn={clone:Ys,merge:vn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oe=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fr=class extends oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var No=class extends Zi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var dl=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Dh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*n-e;break;case Dh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,d=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+_*o[c+w]+S*o[l+w]+M*o[f+w];return r}},gl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},xl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],d=p*u+g*2,_=f[d],S=f[d+1],M=t*u+g*2,w=h[M],E=h[M+1],x=Nm(n,e,_,w,s);r[g]=jd(x,v,S,E,m)}return r}};function jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Nm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=jd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Lm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case So:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case Ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(cd(this.settings.inTangents,t),cd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=ll;var xs=class extends Gn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=So;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="color";var Ml=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="number";var yl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},Uo=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Gn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=So;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="vector";var Ar={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ud(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ud(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ud(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new bl,vs=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},Lh=class extends Error{constructor(t,e){super(t),this.response=e}},Tl=class extends vs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ar.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Hi[t]!==void 0){Hi[t].push({onLoad:e,onProgress:n,onError:s});return}Hi[t]=[],Hi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,v=0,m=new ReadableStream({start(d){_();function _(){f.read().then(({done:S,value:M})=>{if(S)d.close();else{v+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let E=0,x=h.length;E<x;E++){let y=h[E];y.onProgress&&y.onProgress(w)}d.enqueue(M),_()}},S=>{d.error(S)})}}});return new Response(m)}else throw new Lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ar.add(`file:${t}`,c);let h=Hi[t];delete Hi[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Hi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Hi[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var br=new WeakMap,wl=class extends vs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ar.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=br.get(o);f===void 0&&(f=[],br.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Pr("img");function l(){h(),e&&e(this);let f=br.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}br.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ar.remove(`image:${t}`);let u=br.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}br.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ar.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Fo=class extends vs{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new zn,a=new Tl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):Gt(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new zn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:$n,t.wrapT=e.wrapT!==void 0?e.wrapT:$n,t.magFilter=e.magFilter!==void 0?e.magFilter:ne,t.minFilter=e.minFilter!==void 0?e.minFilter:ne,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ei),e.mipmapCount===1&&(t.minFilter=ne),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Oo=class extends vs{constructor(t){super(t)}load(t,e,n,s){let r=new Qe,o=new wl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ms=class extends xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bo=class extends Ms{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rh=new Kt,fd=new V,dd=new V,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),dd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new V,Ka=new Ei,Ti=new V,zo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Ka,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ja,Ka,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new V,pd=new Ct,md=new Ct,sn=class extends zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,pd,md),e.subVectors(md,pd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nh=class extends ko{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},Go=class extends Ms{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$i=class extends zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends ko{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Ms{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,wr=1,ys=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Tr,wr,t,e);s.layers=this.layers,this.add(s);let r=new sn(Tr,wr,t,e);r.layers=this.layers,this.add(r);let o=new sn(Tr,wr,t,e);o.layers=this.layers,this.add(o);let a=new sn(Tr,wr,t,e);a.layers=this.layers,this.add(a);let l=new sn(Tr,wr,t,e);l.layers=this.layers,this.add(l);let c=new sn(Tr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},El=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Vo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Um.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Um(){this._document.hidden===!1&&this.reset()}var ou="\\[\\]\\.:\\/",Fm=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",Om="[^"+ou.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",au),km=/(WCOD+)?/.source.replace("WCOD",Om),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Vm=new RegExp("^"+Bm+km+zm+Gm+"$"),Hm=["material","materials","bones","map"],Fh=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Fh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var Oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function lu(i,t,e,n){let s=Wm(n);switch(e){case $h:return i*t;case Ll:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:case zl:return Math.max(i,16)*Math.max(t,8)/4;case Ol:case kl:return Math.max(i,8)*Math.max(t,8)/2;case Gl:case Vl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:case ia:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ac:case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(i){switch(i){case _n:case Xh:return{byteLength:1,components:1};case Gr:case qh:case ie:return{byteLength:2,components:1};case Il:case Dl:return{byteLength:2,components:4};case xi:case Pl:case en:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function y0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Wg=`uniform sampler2D dfgLUT;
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
}`,Xg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n1=`#if defined( USE_POINTS_UV )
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
#endif`,i1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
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
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,g1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,F1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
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
}`,Q1=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,vx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Ym,alphahash_pars_fragment:Zm,alphamap_fragment:$m,alphamap_pars_fragment:Jm,alphatest_fragment:Km,alphatest_pars_fragment:jm,aomap_fragment:Qm,aomap_pars_fragment:tg,batching_pars_vertex:eg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:fg,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,defaultnormal_vertex:xg,displacementmap_pars_vertex:_g,displacementmap_vertex:vg,emissivemap_fragment:Mg,emissivemap_pars_fragment:yg,colorspace_fragment:Sg,colorspace_pars_fragment:bg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Eg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Bg,envmap_vertex:Rg,fog_vertex:Cg,fog_pars_vertex:Pg,fog_fragment:Ig,fog_pars_fragment:Dg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Og,lights_toon_fragment:kg,lights_toon_pars_fragment:zg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:Yg,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:jg,map_fragment:Qg,map_pars_fragment:t1,map_particle_fragment:e1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:s1,morphinstance_vertex:r1,morphcolor_vertex:o1,morphnormal_vertex:a1,morphtarget_pars_vertex:l1,morphtarget_vertex:c1,normal_fragment_begin:h1,normal_fragment_maps:u1,normal_pars_fragment:f1,normal_pars_vertex:d1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:g1,clearcoat_normal_fragment_maps:x1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:v1,opaque_fragment:M1,packing:y1,premultiplied_alpha_fragment:S1,project_vertex:b1,dithering_fragment:T1,dithering_pars_fragment:w1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:C1,shadowmap_vertex:P1,shadowmask_pars_fragment:I1,skinbase_vertex:D1,skinning_pars_vertex:L1,skinning_vertex:N1,skinnormal_vertex:U1,specularmap_fragment:F1,specularmap_pars_fragment:O1,tonemapping_fragment:B1,tonemapping_pars_fragment:k1,transmission_fragment:z1,transmission_pars_fragment:G1,uv_pars_fragment:V1,uv_pars_vertex:H1,uv_vertex:W1,worldpos_vertex:X1,background_vert:q1,background_frag:Y1,backgroundCube_vert:Z1,backgroundCube_frag:$1,cube_vert:J1,cube_frag:K1,depth_vert:j1,depth_frag:Q1,distance_vert:tx,distance_frag:ex,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:dx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:xx,meshtoon_vert:_x,meshtoon_frag:vx,points_vert:Mx,points_frag:yx,shadow_vert:Sx,shadow_frag:bx,sprite_vert:Tx,sprite_frag:wx},Mt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Pi={basic:{uniforms:vn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:vn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:vn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:vn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:vn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:vn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:vn([Mt.points,Mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:vn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:vn([Mt.common,Mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:vn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:vn([Mt.sprite,Mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:vn([Mt.common,Mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:vn([Mt.lights,Mt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Pi.physical={uniforms:vn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var pc={r:0,b:0,g:0},Ex=new Kt,S0=new Vt;S0.set(-1,0,0,0,1,0,0,0,1);function Ax(i,t,e,n,s,r){let o=new Lt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let M=_.backgroundBlurriness>0;S=t.get(S,M)}return S}function g(_){let S=!1,M=p(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){let M=p(S);M&&M.isCubeTexture?(c===void 0&&(c=new Ne(new Ur(1,1,1),new oe({name:"BackgroundCubeMaterial",uniforms:Ys(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(S0),c.material.toneMapped=Jt.getTransfer(M.colorSpace)!==le,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ne(new gi(2,2),new oe({name:"BackgroundMaterial",uniforms:Ys(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(pc,ru(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,S,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:v,dispose:d}}function Rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,D,U,P,O){let k=!1,z=f(R,P,U,D);r!==z&&(r=z,c(r.object)),k=p(R,P,U,O),k&&g(R,P,U,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(R,D,U,P),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,D,U,P){let O=P.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let z=R.isInstancedMesh===!0?R.id:0,nt=k[z];nt===void 0&&(nt={},k[z]=nt);let G=nt[U.id];G===void 0&&(G={},nt[U.id]=G);let Y=G[O];return Y===void 0&&(Y=u(l()),G[O]=Y),Y}function u(R){let D=[],U=[],P=[];for(let O=0;O<e;O++)D[O]=0,U[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:P,object:R,attributes:{},index:null}}function p(R,D,U,P){let O=r.attributes,k=D.attributes,z=0,nt=U.getAttributes();for(let G in nt)if(nt[G].location>=0){let Q=O[G],lt=k[G];if(lt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor)),Q===void 0||Q.attribute!==lt||lt&&Q.data!==lt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(R,D,U,P){let O={},k=D.attributes,z=0,nt=U.getAttributes();for(let G in nt)if(nt[G].location>=0){let Q=k[G];Q===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let lt={};lt.attribute=Q,Q&&Q.data&&(lt.data=Q.data),O[G]=lt,z++}r.attributes=O,r.attributesNum=z,r.index=P}function v(){let R=r.newAttributes;for(let D=0,U=R.length;D<U;D++)R[D]=0}function m(R){d(R,0)}function d(R,D){let U=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;U[R]=1,P[R]===0&&(i.enableVertexAttribArray(R),P[R]=1),O[R]!==D&&(i.vertexAttribDivisor(R,D),O[R]=D)}function _(){let R=r.newAttributes,D=r.enabledAttributes;for(let U=0,P=D.length;U<P;U++)D[U]!==R[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function S(R,D,U,P,O,k,z){z===!0?i.vertexAttribIPointer(R,D,U,O,k):i.vertexAttribPointer(R,D,U,P,O,k)}function M(R,D,U,P){v();let O=P.attributes,k=U.getAttributes(),z=D.defaultAttributeValues;for(let nt in k){let G=k[nt];if(G.location>=0){let Y=O[nt];if(Y===void 0&&(nt==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),nt==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let Q=Y.normalized,lt=Y.itemSize,bt=t.get(Y);if(bt===void 0)continue;let Z=bt.buffer,dt=bt.type,St=bt.bytesPerElement,At=dt===i.INT||dt===i.UNSIGNED_INT||Y.gpuType===Pl;if(Y.isInterleavedBufferAttribute){let gt=Y.data,Nt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,pe=Y.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Ut=0;Ut<G.locationSize;Ut++)d(G.location+Ut,gt.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)m(G.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ut=0;Ut<G.locationSize;Ut++)S(G.location+Ut,lt/G.locationSize,dt,Q,Nt*St,(pe+lt/G.locationSize*Ut)*St,At)}else{if(Y.isInstancedBufferAttribute){for(let gt=0;gt<G.locationSize;gt++)d(G.location+gt,Y.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let gt=0;gt<G.locationSize;gt++)m(G.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let gt=0;gt<G.locationSize;gt++)S(G.location+gt,lt/G.locationSize,dt,Q,lt*St,lt/G.locationSize*gt*St,At)}}else if(z!==void 0){let Q=z[nt];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}_()}function w(){I();for(let R in n){let D=n[R];for(let U in D){let P=D[U];for(let O in P){let k=P[O];for(let z in k)h(k[z].object),delete k[z];delete P[O]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let U in D){let P=D[U];for(let O in P){let k=P[O];for(let z in k)h(k[z].object),delete k[z];delete P[O]}}delete n[R.id]}function x(R){for(let D in n){let U=n[D];for(let P in U){let O=U[P];if(O[R.id]===void 0)continue;let k=O[R.id];for(let z in k)h(k[z].object),delete k[z];delete O[R.id]}}}function y(R){for(let D in n){let U=n[D],P=R.isInstancedMesh===!0?R.id:0,O=U[P];if(O!==void 0){for(let k in O){let z=O[k];for(let nt in z)h(z[nt].object),delete z[nt];delete O[k]}delete U[P],Object.keys(U).length===0&&delete n[D]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Cx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Px(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===ie&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==en&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:E}}function Ix(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fi,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,S=_*4,M=d.clippingState||null;l.value=M,M=h(g,u,S,p);for(let w=0;w!==S;++w)M[w]=e[w];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,M=p;S!==v;++S,M+=4)o.copy(f[S]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Zs=class extends de{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ur(5,5,5),r=new oe({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:tn});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=ne),new ys(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},t0=256,Dx=3,Lx=20,b0=256,T0=16,Nx=3,Ux=new V,Fx=new Lt,Wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ys(1,10,null),this._boxMesh=new Ne(new Ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Fx));let m=new ys(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(t0,iu(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===kr?this._setSize(t.image.length===0?t0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=e0(t,!1,!1),n=Math.log2(t)-Dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ox(),this._integrationMaterial=Bx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/T0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Nx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(b0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function e0(i,t,e){return new Zs(i,{minFilter:ei,generateMipmaps:t,type:ie,colorSpace:ks,depthBuffer:e})}function la(i,t,e){return new oe({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:En,blending:tn,depthTest:!1,depthWrite:!1})}function Ox(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function Bx(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function kx(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lx}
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
	`)}function n0(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function i0(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===zr||p===Rl)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Zs(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===zr||p===Rl,v=p===qs||p===kr;if(g||v){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Wr(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Wr(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===zr?u.mapping=qs:p===Rl&&(u.mapping=kr),u}function l(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vo("WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Co:Ro,M=new S(Math.ceil(_/3)*6,1),w=M.array;if(v!==null){let x=v.array;d=v.version;for(let y=0,I=0;y<_;y+=3){let A=x[y+0],R=x[y+1],D=x[y+2];w[I++]=A,w[I++]=R,w[I++]=R,w[I++]=D,w[I++]=D,w[I++]=A}}else{d=m.version;for(let x=0,y=0;x<_;x+=3){let I=x+0,A=x+1,R=x+2;w[y++]=I,w[y++]=A,w[y++]=A,w[y++]=R,w[y++]=R,w[y++]=I}}M.version=d;let E=r.get(g);E&&t.remove(E),r.set(g,M)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Hx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xx(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*w*4*f),x=new To(E,M,w,f);x.type=en,x.needsUpdate=!0;let y=S*4;for(let A=0;A<f;A++){let R=m[A],D=d[A],U=_[A],P=M*w*4*A;for(let O=0;O<R.count;O++){let k=O*y;p===!0&&(s.fromBufferAttribute(R,O),E[P+k+0]=s.x,E[P+k+1]=s.y,E[P+k+2]=s.z,E[P+k+3]=0),g===!0&&(s.fromBufferAttribute(D,O),E[P+k+4]=s.x,E[P+k+5]=s.y,E[P+k+6]=s.z,E[P+k+7]=0),v===!0&&(s.fromBufferAttribute(U,O),E[P+k+8]=s.x,E[P+k+9]=s.y,E[P+k+10]=s.z,E[P+k+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Ct(M,w)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function qx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Yx={[qo]:"LINEAR_TONE_MAPPING",[Yo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[Xs]:"AGX_TONE_MAPPING",[Ko]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};function Zx(i,t,e,n,s,r){let o=new de(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new jn;h.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tn([0,2,0,0,2,0],2));let f=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,f),p=new $i(-1,1,1,-1,0,1),g=null,v=null,m=!1,d,_=null,S=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let x=0;x<S.length;x++){let y=S[x];y.setSize&&y.setSize(w,E)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let E=o.width,x=o.height;S.length>0&&a===null&&(a=new de(E,x,{type:ie,depthBuffer:!1,stencilBuffer:!1}),l=new de(E,x,{type:ie,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(I=>I.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new mi(E,x),r===!0&&(c.format=_i,c.type=Ji)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let I=0;I<S.length;I++){let A=S[I];A.setSize&&A.setSize(E,x),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===Rn&&S.length===0)return!1;if(_=E,E!==null){let x=E.width,y=E.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Rn,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,m=!0;let x=o,y=a;for(let I=0;I<S.length;I++){let A=S[I];A.enabled!==!1&&(A.render(w,y,x,E),A.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,f.defines={},Jt.getTransfer(g)===le&&(f.defines.SRGB_TRANSFER="");let I=Yx[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(_),w.render(u,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var w0=new Qe,E0=new mi(1,1),A0=new Do(1),R0=new To,C0=new Ai,P0=new Io,s0=[],r0=[],o0=new Float32Array(16),a0=new Float32Array(9),l0=new Float32Array(4);function Xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=s0[s];if(r===void 0&&(r=new Float32Array(s),s0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=r0[t];e===void 0&&(e=new Int32Array(t),r0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;l0.set(n),i.uniformMatrix2fv(this.addr,!1,l0),qe(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),qe(e,n)}}function e_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;o0.set(n),i.uniformMatrix4fv(this.addr,!1,o0),qe(e,n)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function _c(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(E0):r=w0,e.setTexture2D(t||r,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||C0,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(A0):r=P0,e.setTextureCube(t||r,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||R0,s)}function p_(i){switch(i){case 5126:return $x;case 35664:return Jx;case 35665:return Kx;case 35666:return jx;case 35674:return Qx;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(i,t){i.uniform1fv(this.addr,t)}function g_(i,t){let e=Xr(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=Xr(t,this.size,3);i.uniform3fv(this.addr,e)}function __(i,t){let e=Xr(t,this.size,4);i.uniform4fv(this.addr,e)}function v_(i,t){let e=Xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M_(i,t){let e=Xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y_(i,t){let e=Xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S_(i,t){i.uniform1iv(this.addr,t)}function b_(i,t){i.uniform2iv(this.addr,t)}function T_(i,t){i.uniform3iv(this.addr,t)}function w_(i,t){i.uniform4iv(this.addr,t)}function E_(i,t){i.uniform1uiv(this.addr,t)}function A_(i,t){i.uniform2uiv(this.addr,t)}function R_(i,t){i.uniform3uiv(this.addr,t)}function C_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_c(E0):o=w0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||C0,r[o])}function D_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_c(A0):o=P0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function L_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||R0,r[o])}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return __;case 35674:return v_;case 35675:return M_;case 35676:return y_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return T_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return L_}}var uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N_(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function c0(i,t){i.seq.push(t),i.map[t.id]=t}function U_(i,t,e){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),o=cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){c0(e,c===void 0?new uu(a,i,t):new fu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new du(a),c0(e,f)),e=f}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);U_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function h0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F_=37297,O_=0;function B_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var u0=new Vt;function k_(i){Jt._getMatrix(u0,Jt.workingColorSpace,i);let t=`mat3( ${u0.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case bo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function f0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B_(i.getShaderSource(t),a)}else return r}function z_(i,t){let e=k_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G_={[qo]:"Linear",[Yo]:"Reinhard",[Zo]:"Cineon",[$o]:"ACESFilmic",[Xs]:"AgX",[Ko]:"Neutral",[Jo]:"Custom"};function V_(i,t){let e=G_[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new V;function H_(){Jt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function X_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function aa(i){return i!==""}function d0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(Y_,Z_)}function Z_(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(e)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m0(i){return i.replace($_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var K_={[Hs]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function j_(i){return K_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q_={[kr]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=j_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tv(e),f=nv(e),u=W_(e),p=X_(r),g=s.createProgram(),v,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(aa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(aa).join(`
`),m.length>0&&(m+=`
`)):(v=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),m=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Rn?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,z_("linearToOutputTexel",e.outputColorSpace),H_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),o=pu(o),o=d0(o,e),o=p0(o,e),a=pu(a),a=d0(a,e),a=p0(a,e),o=m0(o),a=m0(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=d+v+o,S=d+m+a,M=h0(s,s.VERTEX_SHADER,_),w=h0(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",P=R.trim(),O=D.trim(),k=U.trim(),z=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let G=f0(s,M,"vertex"),Y=f0(s,w,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+G+`
`+Y)}else P!==""?Ot("WebGLProgram: Program Info Log:",P):(O===""||k==="")&&(nt=!1);nt&&(A.diagnostics={runnable:z,programLog:P,vertexShader:{log:O,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(w),x=new Hr(s,g),y=q_(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,F_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var sv=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gu(t),e.set(t,n)),n}},gu=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i){return i===bs||i===ia||i===sa}function ov(i,t,e,n,s,r){let o=new Eo,a=new mu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,I,A,R,D){let U=A.fog,P=R.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||O,k),nt=u[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Ot("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=Y!==void 0?Y.length:0,lt=0;P.morphAttributes.position!==void 0&&(lt=1),P.morphAttributes.normal!==void 0&&(lt=2),P.morphAttributes.color!==void 0&&(lt=3);let bt,Z,dt,St;if(nt){let vt=Pi[nt];bt=vt.vertexShader,Z=vt.fragmentShader}else{bt=x.vertexShader,Z=x.fragmentShader;let vt=a.getVertexShaderStage(x),me=a.getFragmentShaderStage(x);a.update(x,vt,me),dt=vt.id,St=me.id}let At=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Nt=R.isInstancedMesh===!0,pe=R.isBatchedMesh===!0,Ut=!!x.map,se=!!x.matcap,ce=!!z,Zt=ce&&z.isPMREMTexture===!0,Be=!!x.aoMap,Pe=!!x.lightMap,Ze=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,In=!!x.displacementMap,Ue=!!x.emissiveMap,an=!!x.metalnessMap,ln=!!x.roughnessMap,cn=x.anisotropy>0,B=x.clearcoat>0,hn=x.diffuseRoughness>0,xe=x.dispersion>0,_e=x.retroreflectivity>0,ut=x.iridescence>0,be=x.sheen>0,Pt=x.transmission>0,Bt=cn&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,H=B&&!!x.clearcoatRoughnessMap,st=hn&&!!x.diffuseRoughnessMap,et=ut&&!!x.iridescenceMap,ot=ut&&!!x.iridescenceThicknessMap,ht=be&&!!x.sheenColorMap,J=be&&!!x.sheenRoughnessMap,j=!!x.specularMap,at=!!x.specularColorMap,L=!!x.specularIntensityMap,tt=Pt&&!!x.transmissionMap,K=Pt&&!!x.thicknessMap,pt=!!x.gradientMap,ct=!!x.alphaMap,ft=x.alphaTest>0,It=!!x.alphaHash,$t=!!x.extensions,rt=Rn;x.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Dt=Zt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:Z,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:pe,batchingColor:pe&&R._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&R.instanceColor!==null,instancingMorph:Nt&&R.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:se,envMap:ce,envMapMode:ce&&z.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Dt.length-1:null,envMapSize:Zt?Dt[0].width:null,aoMap:Be,lightMap:Pe,bumpMap:Ze,normalMap:Me,displacementMap:In,emissiveMap:Ue,normalMapObjectSpace:Me&&x.normalMapType===Od,normalMapTangentSpace:Me&&x.normalMapType===ra,packedNormalMap:Me&&x.normalMapType===ra&&rv(x.normalMap.format),metalnessMap:an,roughnessMap:ln,anisotropy:cn,anisotropyMap:Bt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:H,diffuseRoughness:hn,diffuseRoughnessMap:st,dispersion:xe,retroreflection:_e,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:ot,sheen:be,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:j,specularColorMap:at,specularIntensityMap:L,transmission:Pt,transmissionMap:tt,thicknessMap:K,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Br&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:It,combine:x.combine,mapUv:Ut&&p(x.map.channel),aoMapUv:Be&&p(x.aoMap.channel),lightMapUv:Pe&&p(x.lightMap.channel),bumpMapUv:Ze&&p(x.bumpMap.channel),normalMapUv:Me&&p(x.normalMap.channel),displacementMapUv:In&&p(x.displacementMap.channel),emissiveMapUv:Ue&&p(x.emissiveMap.channel),metalnessMapUv:an&&p(x.metalnessMap.channel),roughnessMapUv:ln&&p(x.roughnessMap.channel),anisotropyMapUv:Bt&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:at&&p(x.specularColorMap.channel),specularIntensityMapUv:L&&p(x.specularIntensityMap.channel),transmissionMapUv:tt&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:ct&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Me||cn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Ut||ct),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:lt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===An,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(y,x),d(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function d(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let y=u[x.type],I;if(y){let A=Pi[y];I=Pn.clone(A.uniforms)}else I=x.uniforms;return I}function S(x,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new iv(i,y,x,s),c.push(I),h.set(y,I)),I}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function av(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function x0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,v,m,d){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:d},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=g,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=d),t++,_}function l(u,p,g,v,m,d,_){_.reversedDepth===!0&&(m=-m);let S=a(u,p,g,v,m,d);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,p,g,v,m,d){let _=a(u,p,g,v,m,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||lv),n.length>1&&n.sort(p||x0),s.length>1&&s.sort(p||x0)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _0,i.set(n,[o])):s>=r.length?(o=new _0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Lt};break;case"SpotLight":e={position:new V,direction:new V,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fv=0;function dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){let t=new hv,e=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Kt,o=new Kt;function a(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,S=0,M=0,w=0,E=0,x=0,y=0,I=0,A=0;c.sort(dv);for(let D=0,U=c.length;D<U;D++){let P=c[D],O=P.color,k=P.intensity,z=P.distance,nt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===bs?nt=P.shadow.map.texture:nt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*k,f+=O.g*k,u+=O.b*k;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],k);A++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=nt;let lt=Y.getViewportCount();for(let bt=0;bt<lt;bt++)n.sunShadowMatrix[v+bt]=Y.getMatrix(bt),n.sunShadowCascade[v+bt]=Y._cascadeData[bt];v+=lt,g++}n.sun[p]=G,p++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;let Y=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,Y.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=nt,x++}_++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=G,S++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=nt,n.pointShadowMatrix[d]=P.shadow.matrix,E++}n.point[d]=G,d++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(k),G.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[M]=G,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==d||R.spotLength!==_||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==y||R.numLightProbes!==A)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=d,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=A,R.sunLength=p,R.directionalLength=m,R.pointLength=d,R.spotLength=_,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=y,R.numLightProbes=A,n.version=fv++)}function l(c,h){let f=0,u=0,p=0,g=0,v=0,m=0,d=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let M=c[_];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),u++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function v0(i){let t=new pv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new v0(i),t.set(s,[a])):r>=o.length?(a=new v0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`,_v=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],vv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],M0=new Kt,oa=new V,hu=new V;function Mv(i,t,e){let n=new ms,s=new Ct,r=new Ct,o=new Ce,a=new dl,l=new pl,c={},h=e.maxTextureSize,f={[Ss]:En,[En]:Ss,[An]:An},u=new oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new jn;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let d=this.type;this.render=function(E,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===_d&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(tn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=d!==this.type;U&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=E.length;P<O;P++){let k=E[P],z=k.shadow;if(z===void 0){Ot("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let nt=z.getFrameExtents();s.multiply(nt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Or){if(k.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new de(s.x,s.y,{format:bs,type:ie,minFilter:ne,magFilter:ne,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new mi(s.x,s.y,en),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=qi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re}else k.isPointLight?(z.map=new Zs(s.x),z.map.depthTexture=new Do(s.x,xi)):(z.map=new de(s.x,s.y),z.map.depthTexture=new mi(s.x,s.y,xi)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=qi,this.type===Hs?(z.map.depthTexture.compareFunction=G?jh:Kh,z.map.depthTexture.minFilter=ne,z.map.depthTexture.magFilter=ne):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,y);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let lt=0;lt<Y;lt++){let bt=z.getCamera(lt);if(k.isPointLight){let Z=z.camera,dt=z.matrix,St=k.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),oa.setFromMatrixPosition(k.matrixWorld),Z.position.copy(oa),hu.copy(Z.position),hu.add(_v[lt]),Z.up.copy(vv[lt]),Z.lookAt(hu),Z.updateMatrixWorld(),dt.makeTranslation(-oa.x,-oa.y,-oa.z),M0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(M0,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(lt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}n=z.getFrustum(lt),M(x,y,bt,k,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Or&&_(z,y),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,R)};function _(E,x){let y=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new de(s.x,s.y,{format:bs,type:ie}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,y,p,v,null)}function S(E,x,y,I){let A=null,R=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)A=R;else if(A=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,U=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let O=P[U];O===void 0&&(O=A.clone(),P[U]=O,x.addEventListener("dispose",w)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,I===Or?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=y}return A}function M(E,x,y,I,A,R){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Or)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let P=t.update(E),O=E.material;if(Array.isArray(O)){let k=P.groups;for(let z=0,nt=k.length;z<nt;z++){let G=k[z],Y=O[G.materialIndex];if(Y&&Y.visible){let Q=S(E,Y,I,R);E.onBeforeShadow(i,E,x,y,P,Q,G),i.renderBufferDirect(y,null,P,Q,E,G),E.onAfterShadow(i,E,x,y,P,Q,G)}}}else if(O.visible){let k=S(E,O,I,R);E.onBeforeShadow(i,E,x,y,P,k,null),i.renderBufferDirect(y,null,P,k,E,null),E.onAfterShadow(i,E,x,y,P,k,null)}}let U=E.children;for(let P=0,O=U.length;P<O;P++)M(U[P],x,y,I,A,R)}function w(E){E.target.removeEventListener("dispose",w);for(let y in c){let I=c[y],A=E.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function yv(i,t){function e(){let L=!1,tt=new Ce,K=null,pt=new Ce(0,0,0,0);return{setMask:function(ct){K!==ct&&!L&&(i.colorMask(ct,ct,ct,ct),K=ct)},setLocked:function(ct){L=ct},setClear:function(ct,ft,It,$t,rt){rt===!0&&(ct*=$t,ft*=$t,It*=$t),tt.set(ct,ft,It,$t),pt.equals(tt)===!1&&(i.clearColor(ct,ft,It,$t),pt.copy(tt))},reset:function(){L=!1,K=null,pt.set(-1,0,0,0)}}}function n(){let L=!1,tt=!1,K=null,pt=null,ct=null;return{setReversed:function(ft){if(tt!==ft){let It=t.get("EXT_clip_control");ft?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),tt=ft;let $t=ct;ct=null,this.setClear($t)}},getReversed:function(){return tt},setTest:function(ft){ft?gt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ft){K!==ft&&!L&&(i.depthMask(ft),K=ft)},setFunc:function(ft){if(tt&&(ft=Zd[ft]),pt!==ft){switch(ft){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=ft}},setLocked:function(ft){L=ft},setClear:function(ft){ct!==ft&&(ct=ft,tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,K=null,pt=null,ct=null,tt=!1}}}function s(){let L=!1,tt=null,K=null,pt=null,ct=null,ft=null,It=null,$t=null,rt=null;return{setTest:function(Dt){L||(Dt?gt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Dt){tt!==Dt&&!L&&(i.stencilMask(Dt),tt=Dt)},setFunc:function(Dt,Yt,vt){(K!==Dt||pt!==Yt||ct!==vt)&&(i.stencilFunc(Dt,Yt,vt),K=Dt,pt=Yt,ct=vt)},setOp:function(Dt,Yt,vt){(ft!==Dt||It!==Yt||$t!==vt)&&(i.stencilOp(Dt,Yt,vt),ft=Dt,It=Yt,$t=vt)},setLocked:function(Dt){L=Dt},setClear:function(Dt){rt!==Dt&&(i.clearStencil(Dt),rt=Dt)},reset:function(){L=!1,tt=null,K=null,pt=null,ct=null,ft=null,It=null,$t=null,rt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],v=null,m=!1,d=null,_=null,S=null,M=null,w=null,E=null,x=null,y=new Lt(0,0,0),I=0,A=!1,R=null,D=null,U=null,P=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,nt=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=nt>=1):G.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=nt>=2);let Y=null,Q={},lt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Z=new Ce().fromArray(lt),dt=new Ce().fromArray(bt);function St(L,tt,K,pt){let ct=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<K;It++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(tt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ft}let At={};At[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Rr),Ze(!1),Me(Bh),gt(i.CULL_FACE),Be(tn);function gt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Nt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function pe(L,tt){return u[L]!==tt?(i.bindFramebuffer(L,tt),u[L]=tt,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ut(L,tt){let K=g,pt=!1;if(L){K=p.get(tt),K===void 0&&(K=[],p.set(tt,K));let ct=L.textures;if(K.length!==ct.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,It=ct.length;ft<It;ft++)K[ft]=i.COLOR_ATTACHMENT0+ft;K.length=ct.length,pt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,pt=!0);pt&&i.drawBuffers(K)}function se(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let ce={[ti]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[Md]:i.FUNC_REVERSE_SUBTRACT};ce[yd]=i.MIN,ce[Sd]=i.MAX;let Zt={[Ws]:i.ZERO,[bd]:i.ONE,[Td]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Xo]:i.DST_COLOR,[Wo]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(L,tt,K,pt,ct,ft,It,$t,rt,Dt){if(L===tn){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),L!==Al){if(L!==d||Dt!==A){if((_!==ti||w!==ti)&&(i.blendEquation(i.FUNC_ADD),_=ti,w=ti),Dt)switch(L){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}S=null,M=null,E=null,x=null,y.set(0,0,0),I=0,d=L,A=Dt}return}ct=ct||tt,ft=ft||K,It=It||pt,(tt!==_||ct!==w)&&(i.blendEquationSeparate(ce[tt],ce[ct]),_=tt,w=ct),(K!==S||pt!==M||ft!==E||It!==x)&&(i.blendFuncSeparate(Zt[K],Zt[pt],Zt[ft],Zt[It]),S=K,M=pt,E=ft,x=It),($t.equals(y)===!1||rt!==I)&&(i.blendColor($t.r,$t.g,$t.b,rt),y.copy($t),I=rt),d=L,A=!1}function Pe(L,tt){L.side===An?Nt(i.CULL_FACE):gt(i.CULL_FACE);let K=L.side===En;tt&&(K=!K),Ze(K),L.blending===Br&&L.transparent===!1?Be(tn):Be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pt=L.stencilWrite;a.setTest(pt),pt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){R!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),R=L)}function Me(L){L!==gd?(gt(i.CULL_FACE),L!==D&&(L===Bh?i.cullFace(i.BACK):L===xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),D=L}function In(L){L!==U&&(z&&i.lineWidth(L),U=L)}function Ue(L,tt,K){L?(gt(i.POLYGON_OFFSET_FILL),(P!==tt||O!==K)&&(P=tt,O=K,o.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Nt(i.POLYGON_OFFSET_FILL)}function an(L){L?gt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function ln(L){L===void 0&&(L=i.TEXTURE0+k-1),Y!==L&&(i.activeTexture(L),Y=L)}function cn(L,tt,K){K===void 0&&(Y===null?K=i.TEXTURE0+k-1:K=Y);let pt=Q[K];pt===void 0&&(pt={type:void 0,texture:void 0},Q[K]=pt),(pt.type!==L||pt.texture!==tt)&&(Y!==K&&(i.activeTexture(K),Y=K),i.bindTexture(L,tt||At[L]),pt.type=L,pt.texture=tt)}function B(){let L=Q[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function hn(){try{i.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function _e(){try{i.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function ut(){try{i.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Bt(){try{i.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function st(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function et(L,tt){f[L]!==tt&&(i.pixelStorei(L,tt),f[L]=tt)}function ot(L){Z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function ht(L){dt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),dt.copy(L))}function J(L,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let pt=K.get(L);pt===void 0&&(pt=i.getUniformBlockIndex(tt,L.name),i.uniformBlockBinding(tt,pt,pt),K.set(L,pt))}function j(L,tt,K){let ct=c.get(tt).get(L);l[ct]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,K),l[ct]=K)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,Q={},u={},l={},p=new WeakMap,g=[],v=null,m=!1,d=null,_=null,S=null,M=null,w=null,E=null,x=null,y=new Lt(0,0,0),I=0,A=!1,R=null,D=null,U=null,P=null,O=null,Z.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Nt,bindFramebuffer:pe,drawBuffers:Ut,useProgram:se,setBlending:Be,setMaterial:Pe,setFlipSided:Ze,setCullFace:Me,setLineWidth:In,setPolygonOffset:Ue,setScissorTest:an,activeTexture:ln,bindTexture:cn,unbindTexture:B,compressedTexImage2D:hn,compressedTexImage3D:xe,texImage2D:b,texImage3D:H,pixelStorei:et,getParameter:st,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Bt,texStorage3D:C,texSubImage2D:_e,texSubImage3D:ut,compressedTexSubImage2D:be,compressedTexSubImage3D:Pt,scissor:ot,viewport:ht,reset:at}}function Sv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,b){return m?new OffscreenCanvas(C,b):Pr("canvas")}function _(C,b,H){let st=1,et=Bt(C);if((et.width>H||et.height>H)&&(st=H/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(st*et.width),ht=Math.floor(st*et.height);u===void 0&&(u=d(ot,ht));let J=b?d(ot,ht):u;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(C,0,0,ot,ht),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ot+"x"+ht+")."),J}else return"data"in C&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,H,st,et,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;st&&(ht=t.get("EXT_texture_norm16"),ht||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),H===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),b===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),H===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),H===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let j=ot?bo:Jt.getTransfer(et);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=j===le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),H===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(C,b){let H;return C?b===null||b===xi||b===Ji?H=i.DEPTH24_STENCIL8:b===en?H=i.DEPTH32F_STENCIL8:b===Gr&&(H=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===Ji?H=i.DEPTH_COMPONENT24:b===en?H=i.DEPTH_COMPONENT32F:b===Gr&&(H=i.DEPTH_COMPONENT16),H}function y(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Re&&C.minFilter!==ne?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){let b=new WeakRef(C);n.get(C).__ref=b,g.add(b),v.register(C,b,b)}function A(C){let b=n.get(C).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function R(C){U(C.target)}function D(C){P(C.target)}function U(C){C.removeEventListener("dispose",R),A(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",D),A(C),nt(C)}function O(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):U(b))}g.clear(),f.clear()}function k(C){let b=n.get(C);if(b.__webglInit===void 0)return;let H=C.source,st=p.get(H);if(st){let et=st[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(C),Object.keys(st).length===0&&p.delete(H)}n.remove(C)}function z(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let H=C.source,st=p.get(H);delete st[b.__cacheKey],o.memory.textures--}function nt(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&U(H),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ot=0;ot<b.__webglFramebuffer[et].length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[et][ot]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=C.textures;for(let et=0,ot=st.length;et<ot;et++){let ht=n.get(st[et]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(C)}let G=0;function Y(){G=0}function Q(){return G}function lt(C){G=C}function bt(){let C=G;return C>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function dt(C,b){let H=n.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let st=C.image;if(st===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(H,C,b);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function St(C,b){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Pe(H,C,b);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function At(C,b){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Pe(H,C,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function gt(C,b){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Ze(H,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let Nt={[kn]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},pe={[Re]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[ne]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Ut={[kd]:i.NEVER,[Qh]:i.ALWAYS,[zd]:i.LESS,[Kh]:i.LEQUAL,[Gd]:i.EQUAL,[jh]:i.GEQUAL,[Vd]:i.GREATER,[Hd]:i.NOTEQUAL};function se(C,b){if(b.type===en&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ne||b.magFilter===Cl||b.magFilter===jo||b.magFilter===ei||b.minFilter===ne||b.minFilter===Cl||b.minFilter===jo||b.minFilter===ei)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Nt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Nt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Nt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Re||b.minFilter!==jo&&b.minFilter!==ei||b.type===en&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R),I(b));let st=b.source,et=p.get(st);et===void 0&&(et={},p.set(st,et));let ot=Z(b);if(ot!==C.__cacheKey){et[ot]===void 0&&(et[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[ot].usedTimes++;let ht=et[C.__cacheKey];ht!==void 0&&(et[C.__cacheKey].usedTimes--,ht.usedTimes===0&&z(b)),C.__cacheKey=ot,C.__webglTexture=et[ot].texture}return H}function Zt(C,b,H){return Math.floor(Math.floor(C/H)/b)}function Be(C,b,H,st){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,st,b.data);else{ot.sort((L,tt)=>L.start-tt.start);let ht=0;for(let L=1;L<ot.length;L++){let tt=ot[ht],K=ot[L],pt=tt.start+tt.count,ct=Zt(K.start,b.width,4),ft=Zt(tt.start,b.width,4);K.start<=pt+1&&ct===ft&&Zt(K.start+K.count-1,b.width,4)===ct?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++ht,ot[ht]=K)}ot.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,tt=ot.length;L<tt;L++){let K=ot[L],pt=Math.floor(K.start/4),ct=Math.ceil(K.count/4),ft=pt%b.width,It=Math.floor(pt/b.width),$t=ct,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,ft,It,$t,rt,H,st,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Pe(C,b,H){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);let et=ce(C,b),ot=b.source;e.bindTexture(st,C.__webglTexture,i.TEXTURE0+H);let ht=n.get(ot);if(ot.version!==ht.__version||et===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let rt=Jt.getPrimaries(Jt.workingColorSpace),Dt=b.colorSpace===Ki?null:Jt.getPrimaries(b.colorSpace),Yt=b.colorSpace===Ki||rt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let j=_(b.image,!1,s.maxTextureSize);j=Pt(b,j);let at=r.convert(b.format,b.colorSpace),L=r.convert(b.type),tt=E(b.internalFormat,at,L,b.normalized,b.colorSpace,b.isVideoTexture);se(st,b);let K,pt=b.mipmaps,ct=b.isVideoTexture!==!0,ft=ht.__version===void 0||et===!0,It=ot.dataReady,$t=y(b,j);if(b.isDepthTexture)tt=x(b.format===_i,b.type),ft&&(ct?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,at,L,null));else if(b.isDataTexture)if(pt.length>0){ct&&ft&&e.texStorage2D(i.TEXTURE_2D,$t,tt,pt[0].width,pt[0].height);for(let rt=0,Dt=pt.length;rt<Dt;rt++)K=pt[rt],ct?It&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,at,L,K.data):e.texImage2D(i.TEXTURE_2D,rt,tt,K.width,K.height,0,at,L,K.data);b.generateMipmaps=!1}else ct?(ft&&e.texStorage2D(i.TEXTURE_2D,$t,tt,j.width,j.height),It&&Be(b,j,at,L)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,at,L,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,tt,pt[0].width,pt[0].height,j.depth);for(let rt=0,Dt=pt.length;rt<Dt;rt++)if(K=pt[rt],b.format!==Cn)if(at!==null)if(ct){if(It)if(b.layerUpdates.size>0){let Yt=lu(K.width,K.height,b.format,b.type);for(let vt of b.layerUpdates){let me=K.data.subarray(vt*Yt/K.data.BYTES_PER_ELEMENT,(vt+1)*Yt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,vt,K.width,K.height,1,at,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,at,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,tt,K.width,K.height,j.depth,0,K.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,K.width,K.height,j.depth,at,L,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,tt,K.width,K.height,j.depth,0,at,L,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&ft&&e.texStorage2D(i.TEXTURE_2D,$t,tt,pt[0].width,pt[0].height);for(let rt=0,Dt=pt.length;rt<Dt;rt++)K=pt[rt],b.format!==Cn?at!==null?ct?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,at,K.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,tt,K.width,K.height,0,K.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?It&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,K.width,K.height,at,L,K.data):e.texImage2D(i.TEXTURE_2D,rt,tt,K.width,K.height,0,at,L,K.data)}else if(b.isDataArrayTexture)if(ct){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,tt,j.width,j.height,j.depth),It)if(b.layerUpdates.size>0){let rt=lu(j.width,j.height,b.format,b.type);for(let Dt of b.layerUpdates){let Yt=j.data.subarray(Dt*rt/j.data.BYTES_PER_ELEMENT,(Dt+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,j.width,j.height,1,at,L,Yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,at,L,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,at,L,j.data);else if(b.isData3DTexture)ct?(ft&&e.texStorage3D(i.TEXTURE_3D,$t,tt,j.width,j.height,j.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,at,L,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,at,L,j.data);else if(b.isFramebufferTexture){if(ft)if(ct)e.texStorage2D(i.TEXTURE_2D,$t,tt,j.width,j.height);else{let rt=j.width,Dt=j.height;for(let Yt=0;Yt<$t;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,tt,rt,Dt,0,at,L,null),rt>>=1,Dt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let rt=i.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),j.parentNode!==rt){rt.appendChild(j),f.add(b),rt.onpaint=Dt=>{let Yt=Dt.changedElements;for(let vt of f)Yt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Yt=i.RGBA,vt=i.RGBA,me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,vt,me,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&ft){let rt=Bt(pt[0]);e.texStorage2D(i.TEXTURE_2D,$t,tt,rt.width,rt.height)}for(let rt=0,Dt=pt.length;rt<Dt;rt++)K=pt[rt],ct?It&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,at,L,K):e.texImage2D(i.TEXTURE_2D,rt,tt,at,L,K);b.generateMipmaps=!1}else if(ct){if(ft){let rt=Bt(j);e.texStorage2D(i.TEXTURE_2D,$t,tt,rt.width,rt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,L,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,at,L,j);S(b)&&b.mipmapsAutoUpdate===!0&&M(st),ht.__version=ot.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ze(C,b,H){if(b.image.length!==6)return;let st=ce(C,b),et=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let ot=n.get(et);if(et.version!==ot.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let ht=Jt.getPrimaries(Jt.workingColorSpace),J=b.colorSpace===Ki?null:Jt.getPrimaries(b.colorSpace),j=b.colorSpace===Ki||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let at=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!at&&!L?tt[vt]=_(b.image[vt],!0,s.maxCubemapSize):tt[vt]=L?b.image[vt].image:b.image[vt],tt[vt]=Pt(b,tt[vt]);let K=tt[0],pt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),ft=E(b.internalFormat,pt,ct,b.normalized,b.colorSpace),It=b.isVideoTexture!==!0,$t=ot.__version===void 0||st===!0,rt=et.dataReady,Dt=y(b,K);se(i.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(ft=x(b.format===_i,b.type),$t)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,K.width,K.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,K.width,K.height,0,pt,ct,null)}else if(at){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ft,K.width,K.height);for(let vt=0;vt<6;vt++){Yt=tt[vt].mipmaps;for(let me=0;me<Yt.length;me++){let $e=Yt[me];b.format!==Cn?pt!==null?It?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,0,0,$e.width,$e.height,pt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,ft,$e.width,$e.height,0,$e.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,0,0,$e.width,$e.height,pt,ct,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me,ft,$e.width,$e.height,0,pt,ct,$e.data)}}}else{if(Yt=b.mipmaps,It&&$t){Yt.length>0&&Dt++;let vt=Bt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ft,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(L){It?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,pt,ct,tt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,tt[vt].width,tt[vt].height,0,pt,ct,tt[vt].data);for(let me=0;me<Yt.length;me++){let es=Yt[me].image[vt].image;It?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,0,0,es.width,es.height,pt,ct,es.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,ft,es.width,es.height,0,pt,ct,es.data)}}else{It?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,pt,ct,tt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,pt,ct,tt[vt]);for(let me=0;me<Yt.length;me++){let $e=Yt[me];It?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,0,0,pt,ct,$e.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,me+1,ft,pt,ct,$e.image[vt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ot.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Me(C,b,H,st,et,ot){let ht=r.convert(H.format,H.colorSpace),J=r.convert(H.type),j=E(H.internalFormat,ht,J,H.normalized,H.colorSpace),at=n.get(b),L=n.get(H);if(L.__renderTarget=b,!at.__hasExternalTextures){let tt=Math.max(1,b.width>>ot),K=Math.max(1,b.height>>ot);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ot,j,tt,K,b.depth,0,ht,J,null):e.texImage2D(et,ot,j,tt,K,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,L.__webglTexture,0,_e(b)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,L.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(C,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let st=b.depthTexture,et=st&&st.isDepthTexture?st.type:null,ot=x(b.stencilBuffer,et),ht=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),ot,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,C)}else{let st=b.textures;for(let et=0;et<st.length;et++){let ot=st[et],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),j=E(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);ut(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(b),j,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,b,H){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(b.depthTexture);et.__renderTarget=b;let ot=st?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),st?gt(b.depthTexture,0):dt(b.depthTexture,0);let ht=et.__webglTexture,J=_e(b),j=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,at=b.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===qi)ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,j,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,j,ht,0);else if(b.depthTexture.format===_i)ut(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,j,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,j,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(C){let b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)Ue(b.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Ue(b.__webglFramebuffer[0],C,0):Ue(b.__webglFramebuffer,C,0);else if(H){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),In(b.__webglDepthbuffer[st],C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),In(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(C,b,H){let st=n.get(C);b!==void 0&&Me(st.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&an(C)}function cn(C){let b=C.texture,H=n.get(C),st=n.get(b);C.addEventListener("dispose",D),I(C);let et=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ht=et.length>1;if(ht||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),ot){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let j=0;j<b.mipmaps.length;j++)H.__webglFramebuffer[J][j]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,j=et.length;J<j;J++){let at=n.get(et[J]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ut(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let j=et[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let at=r.convert(j.format,j.colorSpace),L=r.convert(j.type),tt=E(j.internalFormat,at,L,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),K=_e(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),In(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),se(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Me(H.__webglFramebuffer[J][j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Me(H.__webglFramebuffer[J],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,j=et.length;J<j;J++){let at=et[J],L=n.get(at),tt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,L.__webglTexture),se(tt,at),Me(H.__webglFramebuffer,C,at,i.COLOR_ATTACHMENT0+J,tt,0),S(at)&&M(tt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),se(J,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)Me(H.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,J,j);else Me(H.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,J,0);S(b)?M(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&an(C)}function B(C){let b=C.textures;for(let H=0,st=b.length;H<st;H++){let et=b[H];if(S(et)&&et.mipmapsAutoUpdate===!0){let ot=w(C),ht=n.get(et).__webglTexture;e.bindTexture(ot,ht),M(ot),e.unbindTexture()}}}let hn=[];function xe(C){if(C.samples>0){if(ut(C)===!1){let b=C.textures,H=C.width,st=C.height,et=i.COLOR_BUFFER_BIT,ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(C),J=b.length>1;if(J)for(let at=0;at<b.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let at=0;at<b.length;at++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let L=n.get(b[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,et,i.NEAREST),l===!0&&(hn.length=0,hn.push(i.COLOR_ATTACHMENT0+at),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&hn.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let at=0;at<b.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let L=n.get(b[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function _e(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Pt(C,b){let H=C.colorSpace,st=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ks&&H!==Ki&&(Jt.getTransfer(H)===le?(st!==Cn||et!==_n)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",H)),b}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=lt,this.setTexture2D=dt,this.setTexture2DArray=St,this.setTexture3D=At,this.setTextureCube=gt,this.rebindTextures=ln,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ut,this.dispose=O}function bv(i,t){function e(n,s=Ki){let r,o=Jt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===ie)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Cn)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===kl||n===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ia||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===sa||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oe({vertexShader:Tv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new xu,d={},_=e.getContextAttributes(),S=null,M=null,w=[],E=[],x=new Ct,y=null,I=null,A=new sn;A.viewport=new Ce;let R=new sn;R.viewport=new Ce;let D=[A,R],U=new El,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=w[Z];return dt===void 0&&(dt=new Nr,w[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=w[Z];return dt===void 0&&(dt=new Nr,w[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=w[Z];return dt===void 0&&(dt=new Nr,w[Z]=dt),dt.getHandSpace()};function k(Z){let dt=E.indexOf(Z.inputSource);if(dt===-1)return;let St=w[dt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<w.length;Z++){let dt=E[Z];dt!==null&&(E[Z]=null,w[Z].disconnect(dt))}P=null,O=null,m.reset();for(let Z in d)delete d[Z];if(t.setRenderTarget(S),p=null,u=null,f=null,s=null,M=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,At=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?_i:qi,At=_.stencil?Ji:xi);let Nt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new de(u.textureWidth,u.textureHeight,{format:Cn,type:_n,depthTexture:new mi(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new de(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Z){for(let dt=0;dt<Z.removed.length;dt++){let St=Z.removed[dt],At=E.indexOf(St);At>=0&&(E[At]=null,w[At].disconnect(St))}for(let dt=0;dt<Z.added.length;dt++){let St=Z.added[dt],At=E.indexOf(St);if(At===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=E.length){E.push(St),At=Nt;break}else if(E[Nt]===null){E[Nt]=St,At=Nt;break}if(At===-1)break}let gt=w[At];gt&&gt.connect(St)}}function G(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let dt=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),U.near=R.near=A.near=dt,U.far=R.far=A.far=St,(P!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,O=U.far),U.layers.mask=Z.layers.mask|6,A.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let At=Z.parent,gt=U.cameras;G(U,At);for(let Nt=0;Nt<gt.length;Nt++)G(gt[Nt],At);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,U,At)};function Y(Z,dt,St){St===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return d[Z]};let Q=null;function lt(Z,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let At=!1;St.length!==U.cameras.length&&(U.cameras.length=0,At=!0);for(let Ut=0;Ut<St.length;Ut++){let se=St[Ut],ce=null;if(p!==null)ce=p.getViewport(se);else{let Be=f.getViewSubImage(u,se);ce=Be.viewport,Ut===0&&(t.setRenderTargetTextures(M,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(M))}let Zt=D[Ut];Zt===void 0&&(Zt=new sn,Zt.layers.enable(Ut),Zt.viewport=new Ce,D[Ut]=Zt),Zt.matrix.fromArray(se.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(se.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ce.x,ce.y,ce.width,ce.height),Ut===0&&(U.matrix.copy(Zt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),At===!0&&U.cameras.push(Zt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ut=f.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<St.length;Ut++){let se=St[Ut].camera;if(se){let ce=d[se];ce||(ce=new Lo,d[se]=ce);let Zt=f.getCameraImage(se);ce.sourceTexture=Zt}}}}for(let St=0;St<w.length;St++){let At=E[St],gt=w[St];At!==null&&gt!==void 0&&gt.update(At,dt,c||o)}Q&&Q(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let bt=new y0;bt.setAnimationLoop(lt),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},Ev=new Kt,I0=new Vt;I0.set(-1,0,0,0,1,0,0,0,1);function Av(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ru(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===En&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===En&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(I0),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function o(_,S){let M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,S){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(_,w);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let S=i.createBuffer(),M=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,x=M.length;E<x;E++){let y=M[E];if(Array.isArray(y))for(let I=0,A=y.length;I<A;I++)h(y[I],E,I,w);else h(y,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,M,w){if(u(_,S,M,w)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){let A=x[I],R=v(A,!0);f(A,_.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function f(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function u(_,S,M,w){let E=_.value,x=S+"_"+M;if(Array.isArray(E)){w[x]===void 0&&(w[x]=[]);let y=w[x],I=!1;for(let A=0;A<E.length;A++)p(E[A],y,A)===!0&&(I=!0);return I}return p(E,w,x)}function p(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let w=S[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){let S=_.uniforms,M=0,w=16;for(let x=0,y=S.length;x<y;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,R=I.length;A<R;A++){let D=I[A],U=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[x])||Array.isArray(D.value),O=M;for(let z=0,nt=U.length;z<nt;z++){let G=U[z],Y=v(G,P),Q=M%w,lt=Q%Y.boundary,bt=Q+lt;M+=lt,bt!==0&&w-bt<Y.storage&&(M+=w-bt),z===0&&(O=M),M+=Y.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((M-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let E=M%w;return E>0&&(M+=w-E),_.__size=M,_.__cache={},this}function v(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Pv(){return Ci===null&&(Ci=new zn(Cv,16,16,bs,ie),Ci.name="DFG_LUT",Ci.minFilter=ne,Ci.magFilter=ne,Ci.wrapS=$n,Ci.wrapT=$n,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var gc=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=_n}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,m=new Set([Fl,Ul,Nl]),d=new Set([_n,xi,Gr,Ji,Il,Dl]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,E=null,x=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,D=null,U=null,P=null,O=null;this._outputColorSpace=Oe;let k=0,z=0,nt=null,G=-1,Y=null,Q=new Ce,lt=new Ce,bt=null,Z=new Lt(0),dt=0,St=e.width,At=e.height,gt=1,Nt=null,pe=null,Ut=new Ce(0,0,St,At),se=new Ce(0,0,St,At),ce=!1,Zt=new ms,Be=new fl,Pe=!1,Ze=!1,Me=new Kt,In=new V,Ue=new Ce,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function cn(){return nt===null?gt:1}let B=n;function hn(T,F){return e.getContext(T,F)}let xe,_e,ut,be,Pt,Bt,C,b,H,st,et,ot,ht,J,j,at,L,tt,K,pt,ct,ft,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),B===null){let F="webgl2";if(B=hn(F,T),B===null)throw hn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Gt("WebGLRenderer: "+T.message),T}function $t(){xe=new Gx(B),xe.init(),ct=new bv(B,xe),_e=new Px(B,xe,t,ct),ut=new yv(B,xe),_e.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),U=B.createFramebuffer(),P=B.createFramebuffer(),O=B.createFramebuffer(),be=new Wx(B),Pt=new av,Bt=new Sv(B,xe,ut,Pt,_e,ct,be),C=new zx(A),b=new qm(B),ft=new Rx(B,b),H=new Vx(B,b,be,ft),st=new qx(B,H,b,ft,be),tt=new Xx(B,_e,Bt),j=new Ix(Pt),et=new ov(A,C,xe,_e,ft,j),ot=new Av(A,Pt),ht=new cv,J=new mv(xe),L=new Ax(A,C,ut,st,g,l),at=new Mv(A,st,_e),It=new Rv(B,be,_e,ut),K=new Cx(B,xe,be),pt=new Hx(B,xe,be),be.programs=et.programs,A.capabilities=_e,A.extensions=xe,A.properties=Pt,A.renderLists=ht,A.shadowMap=at,A.state=ut,A.info=be}v!==_n&&(I=new Zx(v,e.width,e.height,a,s,r));let rt=new _u(A,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(St,At,!1))},this.getSize=function(T){return T.set(St,At)},this.setSize=function(T,F,q=!0){if(rt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,At=F,e.width=Math.floor(T*gt),e.height=Math.floor(F*gt),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(St*gt,At*gt).floor()},this.setDrawingBufferSize=function(T,F,q){St=T,At=F,gt=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(v===_n){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,F,q,W){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,F,q,W),ut.viewport(Q.copy(Ut).multiplyScalar(cn()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,F,q,W){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,F,q,W),ut.scissor(lt.copy(se).multiplyScalar(cn()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){ut.setScissorTest(ce=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let W=0;if(T){let X=!1;if(nt!==null){let _t=nt.texture.format;X=m.has(_t)}if(X){let _t=nt.texture.type,Tt=d.has(_t),xt=L.getClearColor(),yt=L.getClearAlpha(),Rt=xt.r,Ht=xt.g,Qt=xt.b;Tt?(_[0]=Rt,_[1]=Ht,_[2]=Qt,_[3]=yt,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=Rt,S[1]=Ht,S[2]=Qt,S[3]=yt,B.clearBufferiv(B.COLOR,0,S))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),L.dispose(),ht.dispose(),J.dispose(),Bt.dispose(),Pt.dispose(),C.dispose(),st.dispose(),H.dispose(),ft.dispose(),It.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",tf),rt.removeEventListener("sessionend",ef),As.stop()};function Dt(T){T.preventDefault(),eu("WebGLRenderer: Context Lost."),R=!0}function Yt(){eu("WebGLRenderer: Context Restored."),R=!1;let T=be.autoReset,F=at.enabled,q=at.autoUpdate,W=at.needsUpdate,X=at.type;$t(),be.autoReset=T,at.enabled=F,at.autoUpdate=q,at.needsUpdate=W,at.type=X}function vt(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function me(T){let F=T.target;F.removeEventListener("dispose",me),$e(F)}function $e(T){es(T),Pt.remove(T)}function es(T){let F=Pt.get(T).programs;F!==void 0&&(F.forEach(function(q){et.releaseProgram(q)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,W,X,_t){F===null&&(F=an);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=Ip(T,F,q,W,X);ut.setMaterial(W,Tt);let yt=q.index,Rt=1;if(W.wireframe===!0){if(yt=H.getWireframeAttribute(q),yt===void 0)return;Rt=2}let Ht=q.drawRange,Qt=q.attributes.position,wt=Ht.start*Rt,te=(Ht.start+Ht.count)*Rt;_t!==null&&(wt=Math.max(wt,_t.start*Rt),te=Math.min(te,(_t.start+_t.count)*Rt)),yt!==null?(wt=Math.max(wt,0),te=Math.min(te,yt.count)):Qt!=null&&(wt=Math.max(wt,0),te=Math.min(te,Qt.count));let Ve=te-wt;if(Ve<0||Ve===1/0)return;ft.setup(X,W,xt,q,yt);let Se,ye=K;if(yt!==null&&(Se=b.get(yt),ye=pt,ye.setIndex(Se)),X.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*cn()),ye.setMode(B.LINES)):ye.setMode(B.TRIANGLES);else if(X.isLine){let un=W.linewidth;un===void 0&&(un=1),ut.setLineWidth(un*cn()),X.isLineSegments?ye.setMode(B.LINES):X.isLineLoop?ye.setMode(B.LINE_LOOP):ye.setMode(B.LINE_STRIP)}else X.isPoints?ye.setMode(B.POINTS):X.isSprite&&ye.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let un=X._multiDrawStarts,Et=X._multiDrawCounts,yn=X._multiDrawCount,he=yt?b.get(yt).bytesPerElement:1,Rs=Pt.get(W).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)Rs.setValue(B,"_gl_DrawID",fn),ye.render(un[fn]/he,Et[fn])}else if(X.isInstancedMesh)ye.renderInstances(wt,Ve,X.count);else if(q.isInstancedBufferGeometry){let un=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,un);ye.renderInstances(wt,Ve,Et)}else ye.render(wt,Ve)};function Qu(T,F,q,W){D!==null&&T.isNodeMaterial&&D.setObject(W,T),Pe===!0&&j.setState(T,q,!1),T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,no(T,F,W),T.side=Ss,T.needsUpdate=!0,no(T,F,W),T.side=An):no(T,F,W)}this.compile=function(T,F,q=null){q===null&&(q=T),D!==null&&D.renderStart(T,F,q),E=J.get(q),E.init(F),y.push(E),q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ze=this.localClippingEnabled,Pe=j.init(this.clippingPlanes,Ze),Pe===!0&&j.setGlobalState(this.clippingPlanes,F),D!==null&&at.render(E.state.shadowsArray,q,F);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){let xt=_t[Tt];Qu(xt,q,F,X),W.add(xt)}else Qu(_t,q,F,X),W.add(_t)}),E=y.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(T,F,q=null){let W=this.compile(T,F,q);return new Promise(X=>{function _t(){if(W.forEach(function(Tt){let yt=Pt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&W.delete(Tt)}),W.size===0){X(T);return}setTimeout(_t,10)}xe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Yc=null;function Cp(T){Yc&&Yc(T)}function tf(){As.stop()}function ef(){As.start()}let As=new y0;As.setAnimationLoop(Cp),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(T){Yc=T,rt.setAnimationLoop(T),T===null?As.stop():As.start()},rt.addEventListener("sessionstart",tf),rt.addEventListener("sessionend",ef),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,F);let q=rt.enabled===!0&&rt.isPresenting===!0,W=I!==null&&(nt===null||q)&&I.begin(A,nt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(F),F=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,nt),E=J.get(T,y.length),E.init(F),E.state.textureUnits=Bt.getTextureUnits(),y.push(E),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Be.setFromArrayCamera(F):Zt.setFromProjectionMatrix(Me,Jn,F.reversedDepth),Ze=this.localClippingEnabled,Pe=j.init(this.clippingPlanes,Ze),w=ht.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&Zc(Tt,F,-1/0,A.sortObjects)}Zc(T,F,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(Nt,pe),ln=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ln&&L.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&j.beginShadows();let X=E.state.shadowsArray;if(at.render(X,T,F),Pe===!0&&j.endShadows(),(W&&I.hasRenderPass())===!1){let Tt=w.opaque,xt=w.transmissive;if(E.setupLights(),F.isArrayCamera){let yt=F.cameras;if(xt.length>0)for(let Rt=0,Ht=yt.length;Rt<Ht;Rt++){let Qt=yt[Rt];sf(Tt,xt,T,Qt)}ln&&L.render(T);for(let Rt=0,Ht=yt.length;Rt<Ht;Rt++){let Qt=yt[Rt];nf(w,T,Qt,Qt.viewport)}}else xt.length>0&&sf(Tt,xt,T,F),ln&&L.render(T),nf(w,T,F)}nt!==null&&z===0&&(Bt.updateMultisampleRenderTarget(nt),Bt.updateRenderTargetMipmap(nt)),W&&I.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),ft.resetDefaultState(),G=-1,Y=null,y.pop(),y.length>0?(E=y[y.length-1],Bt.setTextureUnits(E.state.textureUnits),Pe===!0&&j.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function Zc(T,F,q,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Tt=F.isArrayCamera?Be:Zt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){W&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let xt=st.update(T),yt=T.material;yt.visible&&w.push(T,xt,yt,q,Ue.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=F.isArrayCamera?Be:Zt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let xt=st.update(T),yt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ue.copy(xt.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(yt)){let Rt=xt.groups;for(let Ht=0,Qt=Rt.length;Ht<Qt;Ht++){let wt=Rt[Ht],te=yt[wt.materialIndex];te&&te.visible&&w.push(T,xt,te,q,Ue.z,wt,F)}}else yt.visible&&w.push(T,xt,yt,q,Ue.z,null,F)}}}let _t=T.children;for(let Tt=0,xt=_t.length;Tt<xt;Tt++)Zc(_t[Tt],F,q,W)}function nf(T,F,q,W){let{opaque:X,transmissive:_t,transparent:Tt}=T;E.setupLightsView(q),Pe===!0&&j.setGlobalState(A.clippingPlanes,q),W&&ut.viewport(Q.copy(W)),X.length>0&&Ta(X,F,q),_t.length>0&&Ta(_t,F,q),Tt.length>0&&Ta(Tt,F,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function sf(T,F,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let wt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new de(1,1,{generateMipmaps:!0,type:wt?ie:_n,minFilter:ei,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let _t=E.state.transmissionRenderTarget[W.id],Tt=W.viewport||Q;_t.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let xt=A.getRenderTarget(),yt=A.getActiveCubeFace(),Rt=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(Z),dt=A.getClearAlpha(),dt<1&&A.setClearColor(16777215,.5),A.clear(),ln&&L.render(q);let Ht=A.toneMapping;A.toneMapping=Rn;let Qt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Pe===!0&&j.setGlobalState(A.clippingPlanes,W),Ta(T,q,W),Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t),xe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let te=0,Ve=F.length;te<Ve;te++){let Se=F[te],{object:ye,geometry:un,material:Et,group:yn}=Se;if(Et.side===An&&ye.layers.test(W.layers)){let he=Et.side;Et.side=En,Et.needsUpdate=!0,rf(ye,q,W,un,Et,yn),Et.side=he,Et.needsUpdate=!0,wt=!0}}wt===!0&&(Bt.updateMultisampleRenderTarget(_t),Bt.updateRenderTargetMipmap(_t))}A.setRenderTarget(xt,yt,Rt),A.setClearColor(Z,dt),Qt!==void 0&&(W.viewport=Qt),A.toneMapping=Ht}function Ta(T,F,q){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_t=T.length;X<_t;X++){let Tt=T[X],{object:xt,geometry:yt,group:Rt}=Tt,Ht=Tt.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),xt.layers.test(q.layers)&&rf(xt,F,q,yt,Ht,Rt)}}function rf(T,F,q,W,X,_t){D!==null&&X.isNodeMaterial&&D.setObject(T,X),T.onBeforeRender(A,F,q,W,X,_t),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,F,q,W,T,_t),X.transparent===!0&&X.side===An&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,A.renderBufferDirect(q,F,W,X,T,_t),X.side=Ss,X.needsUpdate=!0,A.renderBufferDirect(q,F,W,X,T,_t),X.side=An):A.renderBufferDirect(q,F,W,X,T,_t),T.onAfterRender(A,F,q,W,X,_t)}function of(T){let F=0;for(let q of T)q.texture!==null&&F++;return F}function no(T,F,q){F.isScene!==!0&&(F=an);let W=Pt.get(T),X=E.state.lights,_t=E.state.shadowsArray,Tt=X.state.version,xt=et.getParameters(T,X.state,_t,F,q,E.state.lightProbeGridArray),yt=et.getProgramCacheKey(xt),Rt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=C.get(T.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",me),Rt=new Map,W.programs=Rt,W.programVariants=new Map);let Qt=Rt.get(yt);if(Qt!==void 0){if(W.currentProgram===Qt&&W.lightsStateVersion===Tt)return lf(T,xt),Qt}else xt.uniforms=et.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,q,xt),T.onBeforeCompile(xt,A),Qt=et.acquireProgram(xt,yt),Rt.set(yt,Qt),W.uniforms=xt.uniforms;let wt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=j.uniform),lf(T,xt),W.needsLights=Lp(T),W.lightsStateVersion=Tt,W.needsLights&&(wt.ambientLightColor.value=X.state.ambient,wt.lightProbe.value=X.state.probe,wt.sunLights.value=X.state.sun,wt.sunLightShadows.value=X.state.sunShadow,wt.directionalLights.value=X.state.directional,wt.directionalLightShadows.value=X.state.directionalShadow,wt.spotLights.value=X.state.spot,wt.spotLightShadows.value=X.state.spotShadow,wt.rectAreaLights.value=X.state.rectArea,wt.ltc_1.value=X.state.rectAreaLTC1,wt.ltc_2.value=X.state.rectAreaLTC2,wt.pointLights.value=X.state.point,wt.pointLightShadows.value=X.state.pointShadow,wt.hemisphereLights.value=X.state.hemi,wt.sunShadowMatrix.value=X.state.sunShadowMatrix,wt.sunShadowCascade.value=X.state.sunShadowCascade,wt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,wt.spotLightMatrix.value=X.state.spotLightMatrix,wt.spotLightMap.value=X.state.spotLightMap,wt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=of(E.state.lightProbeGridArray),W.currentProgram=Qt,W.uniformsList=null,Qt}function Pp(T,F,q,W,X){let _t=Pt.get(T),Tt=_t.currentProgram.id+","+W+","+X,xt=_t.programVariants.get(Tt);return xt===void 0?(xt=no(T,F,q),_t.programVariants.set(Tt,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=W,_t.toneMapping=X),xt}function af(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Hr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function lf(T,F){let q=Pt.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Ip(T,F,q,W,X){F.isScene!==!0&&(F=an),Bt.resetTextureUnits();let _t=F.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,xt=nt===null?A.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Jt.workingColorSpace,yt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=C.get(W.envMap||Tt,yt),Ht=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,Ve=!!q.morphAttributes.color,Se=Rn;W.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Se=A.toneMapping);let ye=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,un=ye!==void 0?ye.length:0,Et=Pt.get(W),yn=E.state.lights;if(Pe===!0&&(Ze===!0||T!==Y)){let Ie=T===Y&&W.id===G;j.setState(W,T,Ie)}let he=!1,Rs=!1;W.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==yn.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Rt||W.fog===!0&&Et.fog!==_t||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==j.numPlanes||Et.numIntersection!==j.numIntersection)||Et.vertexAlphas!==Ht||Et.vertexTangents!==Qt||Et.morphTargets!==wt||Et.morphNormals!==te||Et.morphColors!==Ve||Et.morphTargetsCount!==un||Et.numLightProbeGrids!==of(E.state.lightProbeGridArray)?he=!0:(Et.outputColorSpace!==xt||Et.toneMapping!==Se)&&(Rs=!0):(he=!0,Et.__version=W.version);let fn=Et.currentProgram;(he===!0||Rs===!0)&&(fn=Rs===!0?Pp(W,F,X,xt,Se):no(W,F,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,fn,Et));let wa=!1,ns=!1,Cs=!1,re=fn.getUniforms(),nn=Et.uniforms;if(ut.useProgram(fn.program)&&(wa=!0,ns=!0,Cs=!0),W.id!==G&&(G=W.id,ns=!0),wa||Y!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),re.setValue(B,"projectionMatrix",T.projectionMatrix),re.setValue(B,"viewMatrix",T.matrixWorldInverse);let Je=re.map.cameraPosition;Je!==void 0&&Je.setValue(B,In.setFromMatrixPosition(T.matrixWorld)),_e.logarithmicDepthBuffer&&re.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&re.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,ns=!0,Cs=!0)}if(Et.needsLights&&(yn.state.sunShadowMap.length>0&&re.setValue(B,"sunShadowMap",yn.state.sunShadowMap,Bt),yn.state.directionalShadowMap.length>0&&re.setValue(B,"directionalShadowMap",yn.state.directionalShadowMap,Bt),yn.state.spotShadowMap.length>0&&re.setValue(B,"spotShadowMap",yn.state.spotShadowMap,Bt),yn.state.pointShadowMap.length>0&&re.setValue(B,"pointShadowMap",yn.state.pointShadowMap,Bt)),X.isSkinnedMesh){re.setOptional(B,X,"bindMatrix"),re.setOptional(B,X,"bindMatrixInverse");let Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),re.setValue(B,"boneTexture",Ie.boneTexture,Bt))}X.isBatchedMesh&&(re.setOptional(B,X,"batchingTexture"),re.setValue(B,"batchingTexture",X._matricesTexture,Bt),re.setOptional(B,X,"batchingIdTexture"),re.setValue(B,"batchingIdTexture",X._indirectTexture,Bt),re.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&re.setValue(B,"batchingColorTexture",X._colorsTexture,Bt));let ri=q.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&tt.update(X,q,fn),(ns||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,re.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Pv()),ns){if(re.setValue(B,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&Dp(nn,Cs),_t&&W.fog===!0&&ot.refreshFogUniforms(nn,_t),ot.refreshMaterialUniforms(nn,W,gt,At,E.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ie=M,Je=0;for(let Ui of E.state.lightProbeGridArray)Ui.texture!==null&&(Ie.textures[Je]=Ui.texture,Ie.min[Je]=Ui.boundingBox.min,Ie.max[Je]=Ui.boundingBox.max,Ie.resolution[Je]=Ui.resolution,Je++);for(let Ui in Ie)Ie[Ui].length=Je;nn.probesSH.value=Ie.textures,nn.probesMin.value=Ie.min,nn.probesMax.value=Ie.max,nn.probesResolution.value=Ie.resolution}Hr.upload(B,af(Et),nn,Bt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Hr.upload(B,af(Et),nn,Bt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&re.setValue(B,"center",X.center),re.setValue(B,"modelViewMatrix",X.modelViewMatrix),re.setValue(B,"normalMatrix",X.normalMatrix),re.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ie=W.uniformsGroups;for(let Je=0,Ui=Ie.length;Je<Ui;Je++){let hf=Ie[Je];It.update(hf,fn),It.bind(hf,fn)}}return fn}function Dp(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Lp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(T,F,q){let W=Pt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pt.get(T.texture).__webglTexture=F,Pt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=Pt.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){nt=T,k=F,z=q;let W=null,X=!1,_t=!1;if(T){let xt=Pt.get(T);if(xt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(B.FRAMEBUFFER,xt.__webglFramebuffer),Q.copy(T.viewport),lt.copy(T.scissor),bt=T.scissorTest,ut.viewport(Q),ut.scissor(lt),ut.setScissorTest(bt),G=-1;return}else if(xt.__webglFramebuffer===void 0)Bt.setupRenderTarget(T);else if(xt.__hasExternalTextures)Bt.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&Pt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(T)}}let yt=T.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(_t=!0);let Rt=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[F])?W=Rt[F][q]:W=Rt[F],X=!0):T.samples>0&&Bt.useMultisampledRTT(T)===!1?W=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[q]:W=Rt,Q.copy(T.viewport),lt.copy(T.scissor),bt=T.scissorTest}else Q.copy(Ut).multiplyScalar(gt).floor(),lt.copy(se).multiplyScalar(gt).floor(),bt=ce;if(q!==0&&(W=U),ut.bindFramebuffer(B.FRAMEBUFFER,W)&&ut.drawBuffers(T,W),ut.viewport(Q),ut.scissor(lt),ut.setScissorTest(bt),X){let xt=Pt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,q)}else if(_t){let xt=F;for(let yt=0;yt<T.textures.length;yt++){let Rt=Pt.get(T.textures[yt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+yt,Rt.__webglTexture,q,xt)}}else if(T!==null&&q!==0){let xt=Pt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,q)}G=-1};function cf(T){let F=Pt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=_e.textureFormatReadable(T.format),F.__typeReadable=_e.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,W,X,_t,Tt,xt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt],Array.isArray(yt)&&(yt=yt[0])),yt){ut.bindFramebuffer(B.FRAMEBUFFER,yt);try{let Rt=T.textures[xt],Ht=Rt.format,Qt=Rt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xt);let wt=cf(Rt);if(wt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&q>=0&&q<=T.height-X&&B.readPixels(F,q,W,X,ct.convert(Ht),ct.convert(Qt),_t)}finally{let Rt=nt!==null?Pt.get(nt).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,W,X,_t,Tt,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt],Array.isArray(yt)&&(yt=yt[0])),yt)if(F>=0&&F<=T.width-W&&q>=0&&q<=T.height-X){ut.bindFramebuffer(B.FRAMEBUFFER,yt);let Rt=T.textures[xt],Ht=Rt.format,Qt=Rt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xt);let wt=cf(Rt);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,te),B.bufferData(B.PIXEL_PACK_BUFFER,_t.byteLength,B.STREAM_READ),B.readPixels(F,q,W,X,ct.convert(Ht),ct.convert(Qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ve=nt!==null?Pt.get(nt).__webglFramebuffer:null;ut.bindFramebuffer(B.FRAMEBUFFER,Ve);let Se=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yd(B,Se,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,te),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_t),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(te),B.deleteSync(Se),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let W=Math.pow(2,-q),X=Math.floor(T.image.width*W),_t=Math.floor(T.image.height*W),Tt=F!==null?F.x:0,xt=F!==null?F.y:0;Bt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Tt,xt,X,_t),ut.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,W=null,X=0,_t=0){let Tt,xt,yt,Rt,Ht,Qt,wt,te,Ve,Se=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(q!==null)Tt=q.max.x-q.min.x,xt=q.max.y-q.min.y,yt=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,Ht=q.min.y,Qt=q.isBox3?q.min.z:0;else{let re=Math.pow(2,-X);Tt=Math.floor(Se.width*re),xt=Math.floor(Se.height*re),T.isDataArrayTexture?yt=Se.depth:T.isData3DTexture?yt=Math.floor(Se.depth*re):yt=1,Rt=0,Ht=0,Qt=0}W!==null?(wt=W.x,te=W.y,Ve=W.z):(wt=0,te=0,Ve=0);let ye=ct.convert(F.format),un=ct.convert(F.type),Et;F.isData3DTexture?(Bt.setTexture3D(F,0),Et=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Bt.setTexture2DArray(F,0),Et=B.TEXTURE_2D_ARRAY):(Bt.setTexture2D(F,0),Et=B.TEXTURE_2D),ut.activeTexture(B.TEXTURE0),ut.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let yn=ut.getParameter(B.UNPACK_ROW_LENGTH),he=ut.getParameter(B.UNPACK_IMAGE_HEIGHT),Rs=ut.getParameter(B.UNPACK_SKIP_PIXELS),fn=ut.getParameter(B.UNPACK_SKIP_ROWS),wa=ut.getParameter(B.UNPACK_SKIP_IMAGES);ut.pixelStorei(B.UNPACK_ROW_LENGTH,Se.width),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se.height),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Rt),ut.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,Qt);let ns=T.isDataArrayTexture||T.isData3DTexture,Cs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let re=Pt.get(T),nn=Pt.get(F),ri=Pt.get(re.__renderTarget),Ie=Pt.get(nn.__renderTarget);ut.bindFramebuffer(B.READ_FRAMEBUFFER,ri.__webglFramebuffer),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Je=0;Je<yt;Je++)ns&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,X,Qt+Je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(F).__webglTexture,_t,Ve+Je)),B.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+xt,wt,te,wt+Tt,te+xt,B.DEPTH_BUFFER_BIT,B.NEAREST);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Pt.has(T)){let re=Pt.get(T),nn=Pt.get(F);ut.bindFramebuffer(B.READ_FRAMEBUFFER,P),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ri=0;ri<yt;ri++)ns?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.__webglTexture,X,Qt+ri):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,re.__webglTexture,X),Cs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nn.__webglTexture,_t,Ve+ri):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,nn.__webglTexture,_t),X!==0?B.blitFramebuffer(Rt,Ht,Rt+Tt,Ht+xt,wt,te,wt+Tt,te+xt,B.COLOR_BUFFER_BIT,B.NEAREST):Cs?B.copyTexSubImage3D(Et,_t,wt,te,Ve+ri,Rt,Ht,Tt,xt):B.copyTexSubImage2D(Et,_t,wt,te,Rt,Ht,Tt,xt);ut.bindFramebuffer(B.READ_FRAMEBUFFER,null),ut.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Et,_t,wt,te,Ve,Tt,xt,yt,ye,un,Se.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,_t,wt,te,Ve,Tt,xt,yt,ye,Se.data):B.texSubImage3D(Et,_t,wt,te,Ve,Tt,xt,yt,ye,un,Se):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_t,wt,te,Tt,xt,ye,un,Se.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_t,wt,te,Se.width,Se.height,ye,Se.data):B.texSubImage2D(B.TEXTURE_2D,_t,wt,te,Tt,xt,ye,un,Se);ut.pixelStorei(B.UNPACK_ROW_LENGTH,yn),ut.pixelStorei(B.UNPACK_IMAGE_HEIGHT,he),ut.pixelStorei(B.UNPACK_SKIP_PIXELS,Rs),ut.pixelStorei(B.UNPACK_SKIP_ROWS,fn),ut.pixelStorei(B.UNPACK_SKIP_IMAGES,wa),_t===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Et),ut.unbindTexture()},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&Bt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Bt.setTextureCube(T,0):T.isData3DTexture?Bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Bt.setTexture2DArray(T,0):Bt.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){k=0,z=0,nt=null,ut.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Mc=class extends Fo{constructor(t){super(t),this.type=ie}parse(t){let o=function(y,I){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},f=function(y,I,A){I=I||1024;let D=y.pos,U=-1,P=0,O="",k=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));for(;0>(U=k.indexOf(`
`))&&P<I&&D<y.byteLength;)O+=k,P+=k.length,D+=128,k=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));return-1<U?(A!==!1&&(y.pos+=P+U+1),O+k.slice(0,U)):!1},u=function(y){let I=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},O,k;for((y.pos>=y.byteLength||!(O=f(y)))&&o(1,"no header found"),(k=O.match(I))||o(3,"bad initial token"),P.valid|=1,P.programtype=k[1],P.string+=O+`
`;O=f(y),O!==!1;){if(P.string+=O+`
`,O.charAt(0)==="#"){P.comments+=O+`
`;continue}if((k=O.match(A))&&(P.gamma=parseFloat(k[1])),(k=O.match(R))&&(P.exposure=parseFloat(k[1])),(k=O.match(D))&&(P.valid|=2,P.format=k[1]),(k=O.match(U))&&(P.valid|=4,P.height=parseInt(k[1],10),P.width=parseInt(k[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},p=function(y,I,A){let R=I;if(R<8||R>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);R!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*I*A);D.length||o(4,"unable to allocate buffer space");let U=0,P=0,O=4*R,k=new Uint8Array(4),z=new Uint8Array(O),nt=A;for(;nt>0&&P<y.byteLength;){P+4>y.byteLength&&o(1),k[0]=y[P++],k[1]=y[P++],k[2]=y[P++],k[3]=y[P++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=R)&&o(3,"bad rgbe scanline format");let G=0,Y;for(;G<O&&P<y.byteLength;){Y=y[P++];let lt=Y>128;if(lt&&(Y-=128),(Y===0||G+Y>O)&&o(3,"bad scanline data"),lt){let bt=y[P++];for(let Z=0;Z<Y;Z++)z[G++]=bt}else z.set(y.subarray(P,P+Y),G),G+=Y,P+=Y}let Q=R;for(let lt=0;lt<Q;lt++){let bt=0;D[U]=z[lt+bt],bt+=R,D[U+1]=z[lt+bt],bt+=R,D[U+2]=z[lt+bt],bt+=R,D[U+3]=z[lt+bt],U+=4}nt--}return D},g=function(y,I,A,R){let D=y[I+3],U=Math.pow(2,D-128)/255;A[R+0]=y[I+0]*U,A[R+1]=y[I+1]*U,A[R+2]=y[I+2]*U,A[R+3]=1},v=function(y,I,A,R){let D=y[I+3],U=Math.pow(2,D-128)/255;A[R+0]=di.toHalfFloat(Math.min(y[I+0]*U,65504)),A[R+1]=di.toHalfFloat(Math.min(y[I+1]*U,65504)),A[R+2]=di.toHalfFloat(Math.min(y[I+2]*U,65504)),A[R+3]=di.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;let d=u(m),_=d.width,S=d.height,M=p(m.subarray(m.pos),_,S),w,E,x;switch(this.type){case en:x=M.length/4;let y=new Float32Array(x*4);for(let A=0;A<x;A++)g(M,A*4,y,A*4);w=y,E=en;break;case ie:x=M.length/4;let I=new Uint16Array(x*4);for(let A=0;A<x;A++)v(M,A*4,I,A*4);w=I,E=ie;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:S,data:w,header:d.string,gamma:d.gamma,exposure:d.exposure,type:E,colorSpace:ks,minFilter:ne,magFilter:ne,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Ii={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Iv=new $i(-1,1,1,-1,0,1),vu=class extends jn{constructor(){super(),this.setAttribute("position",new Tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tn([0,2,0,0,2,0],2))}},Dv=new vu,Vn=class{constructor(t){this._mesh=new Ne(Dv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Iv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qr=class extends rn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pn.clone(t.uniforms),this.material=new oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Vn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ca=class extends rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yc=class extends rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new de(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ie}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qr(Ii),this.copyPass.material.blending=tn,this.timer=new Vo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ca!==void 0&&(o instanceof ca?n=!0:o instanceof yc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bc=class extends rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Lt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var ha={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ct},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Kt},cameraProjectionMatrixInverse:{value:new Kt},cameraWorldMatrix:{value:new Kt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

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
		}`},ua={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Tc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function D0(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Lv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new V(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new zn(s,t,t);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}function Lv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var fa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Mu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ct},cameraProjectionMatrixInverse:{value:new Kt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Mu(i,t,e){let n=Nv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Nv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new V(Math.cos(r),Math.sin(r),o))}return n}var wc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,p=c-f,g=t-u,v=e-p,m,d;g>v?(m=1,d=0):(m=0,d=1);let _=g-m+h,S=v-d+h,M=g-1+2*h,w=v-1+2*h,E=l&255,x=c&255,y=this.perm[E+this.perm[x]]%12,I=this.perm[E+m+this.perm[x+d]]%12,A=this.perm[E+1+this.perm[x+1]]%12,R=.5-g*g-v*v;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[y],g,v));let D=.5-_*_-S*S;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[I],_,S));let U=.5-M*M-w*w;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[A],M,w)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),f=Math.floor(e+c),u=Math.floor(n+c),p=1/6,g=(h+f+u)*p,v=h-g,m=f-g,d=u-g,_=t-v,S=e-m,M=n-d,w,E,x,y,I,A;_>=S?S>=M?(w=1,E=0,x=0,y=1,I=1,A=0):_>=M?(w=1,E=0,x=0,y=1,I=0,A=1):(w=0,E=0,x=1,y=1,I=0,A=1):S<M?(w=0,E=0,x=1,y=0,I=1,A=1):_<M?(w=0,E=1,x=0,y=0,I=1,A=1):(w=0,E=1,x=0,y=1,I=1,A=0);let R=_-w+p,D=S-E+p,U=M-x+p,P=_-y+2*p,O=S-I+2*p,k=M-A+2*p,z=_-1+3*p,nt=S-1+3*p,G=M-1+3*p,Y=h&255,Q=f&255,lt=u&255,bt=this.perm[Y+this.perm[Q+this.perm[lt]]]%12,Z=this.perm[Y+w+this.perm[Q+E+this.perm[lt+x]]]%12,dt=this.perm[Y+y+this.perm[Q+I+this.perm[lt+A]]]%12,St=this.perm[Y+1+this.perm[Q+1+this.perm[lt+1]]]%12,At=.6-_*_-S*S-M*M;At<0?s=0:(At*=At,s=At*At*this._dot3(this.grad3[bt],_,S,M));let gt=.6-R*R-D*D-U*U;gt<0?r=0:(gt*=gt,r=gt*gt*this._dot3(this.grad3[Z],R,D,U));let Nt=.6-P*P-O*O-k*k;Nt<0?o=0:(Nt*=Nt,o=Nt*Nt*this._dot3(this.grad3[dt],P,O,k));let pe=.6-z*z-nt*nt-G*G;return pe<0?a=0:(pe*=pe,a=pe*pe*this._dot3(this.grad3[St],z,nt,G)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,p,g,v=(t+e+n+s)*l,m=Math.floor(t+v),d=Math.floor(e+v),_=Math.floor(n+v),S=Math.floor(s+v),M=(m+d+_+S)*c,w=m-M,E=d-M,x=_-M,y=S-M,I=t-w,A=e-E,R=n-x,D=s-y,U=I>A?32:0,P=I>R?16:0,O=A>R?8:0,k=I>D?4:0,z=A>D?2:0,nt=R>D?1:0,G=U+P+O+k+z+nt,Y=o[G][0]>=3?1:0,Q=o[G][1]>=3?1:0,lt=o[G][2]>=3?1:0,bt=o[G][3]>=3?1:0,Z=o[G][0]>=2?1:0,dt=o[G][1]>=2?1:0,St=o[G][2]>=2?1:0,At=o[G][3]>=2?1:0,gt=o[G][0]>=1?1:0,Nt=o[G][1]>=1?1:0,pe=o[G][2]>=1?1:0,Ut=o[G][3]>=1?1:0,se=I-Y+c,ce=A-Q+c,Zt=R-lt+c,Be=D-bt+c,Pe=I-Z+2*c,Ze=A-dt+2*c,Me=R-St+2*c,In=D-At+2*c,Ue=I-gt+3*c,an=A-Nt+3*c,ln=R-pe+3*c,cn=D-Ut+3*c,B=I-1+4*c,hn=A-1+4*c,xe=R-1+4*c,_e=D-1+4*c,ut=m&255,be=d&255,Pt=_&255,Bt=S&255,C=a[ut+a[be+a[Pt+a[Bt]]]]%32,b=a[ut+Y+a[be+Q+a[Pt+lt+a[Bt+bt]]]]%32,H=a[ut+Z+a[be+dt+a[Pt+St+a[Bt+At]]]]%32,st=a[ut+gt+a[be+Nt+a[Pt+pe+a[Bt+Ut]]]]%32,et=a[ut+1+a[be+1+a[Pt+1+a[Bt+1]]]]%32,ot=.6-I*I-A*A-R*R-D*D;ot<0?h=0:(ot*=ot,h=ot*ot*this._dot4(r[C],I,A,R,D));let ht=.6-se*se-ce*ce-Zt*Zt-Be*Be;ht<0?f=0:(ht*=ht,f=ht*ht*this._dot4(r[b],se,ce,Zt,Be));let J=.6-Pe*Pe-Ze*Ze-Me*Me-In*In;J<0?u=0:(J*=J,u=J*J*this._dot4(r[H],Pe,Ze,Me,In));let j=.6-Ue*Ue-an*an-ln*ln-cn*cn;j<0?p=0:(j*=j,p=j*j*this._dot4(r[st],Ue,an,ln,cn));let at=.6-B*B-hn*hn-xe*xe-_e*_e;return at<0?g=0:(at*=at,g=at*at*this._dot4(r[et],B,hn,xe,_e)),27*(h+f+u+p+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var da=class i extends rn{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=D0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new de(this.width,this.height,{type:ie,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new oe({defines:Object.assign({},ha.defines),uniforms:Pn.clone(ha.uniforms),vertexShader:ha.vertexShader,fragmentShader:ha.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new No,this.normalMaterial.blending=tn,this.pdMaterial=new oe({defines:Object.assign({},fa.defines),uniforms:Pn.clone(fa.uniforms),vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new oe({defines:Object.assign({},ua.defines),uniforms:Pn.clone(ua.uniforms),vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new oe({uniforms:Pn.clone(Ii.uniforms),vertexShader:Ii.vertexShader,fragmentShader:Ii.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Xo,blendDst:Ws,blendEquation:ti,blendSrcAlpha:Wo,blendDstAlpha:Ws,blendEquationAlpha:ti}),this.blendMaterial=new oe({uniforms:Pn.clone(Tc.uniforms),vertexShader:Tc.vertexShader,fragmentShader:Tc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Al,blendSrc:Xo,blendDst:Ws,blendEquation:ti,blendSrcAlpha:Wo,blendDstAlpha:Ws,blendEquationAlpha:ti}),this._fsQuad=new Vn(null),this._originalClearColor=new Lt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new mi;s.format=_i,s.type=Ji,this.normalRenderTarget=new de(this.width,this.height,{minFilter:Re,magFilter:Re,type:ie,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Mu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new wc,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new zn(s,t,t,Cn,_n);return r.wrapS=kn,r.wrapT=kn,r.needsUpdate=!0,r}};da.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var L0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yr=class i extends rn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new de(r,o,{type:ie,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new de(r,o,{type:ie,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new de(r,o,{type:ie,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=L0;this.highPassUniforms=Pn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pn.clone(Ii.uniforms),this.blendMaterial=new oe({uniforms:this.copyUniforms,vertexShader:Ii.vertexShader,fragmentShader:Ii.fragmentShader,premultipliedAlpha:!0,blending:Ho,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new ps,this._fsQuad=new Vn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new oe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Yr.BlurDirectionX=new Ct(1,0);Yr.BlurDirectionY=new Ct(0,1);var pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ec=class extends rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pn.clone(pa.uniforms),this.material=new Fr({name:pa.name,uniforms:this.uniforms,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader}),this._fsQuad=new Vn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yu=new wn,Su=new Ri,N0=new V,U0=new WeakMap;function F0(i){let t=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;yu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&yu.expandByObject(r)}),yu.getBoundingSphere(Su);let e=Su.center,n=Math.max(Su.radius,1),s=[];for(let r of t){let o=U0.get(r);o===void 0&&(o=new Vs,o.castShadow=!0,U0.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let a=o.shadow.camera;a.left=-n,a.right=n,a.top=n,a.bottom=-n,a.near=n*.5,a.far=n*3.5,a.updateProjectionMatrix(),N0.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(N0,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function O0(i,t){for(let{sunLight:e,bakeLight:n}of t)i.remove(n,n.target),e.visible=!0}var Js=null,ma=null,ga=null,xa=null,B0=0,_a=null,Zr=null,Tu=null,k0=0,z0=0,G0=0,Ks=null,V0=0,H0=new V,W0=new V,bu=new wn,$s=null,Ac=1,$r=class extends Ms{constructor(t=1,e=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=n,this.resolution=new V(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new wn,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,n,s){let r=this.position,o=this.resolution,a=this.width,l=this.height,c=this.depth;return s.set(r.x-a/2+(t+.5)*a/o.x,r.y-l/2+(e+.5)*l/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){W0.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,W0)}bake(t,e,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:a=0,count:l=r-a,pass:c=0}=n,h=a+l;if(!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&l!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(l===0)return;if(c>0&&a>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),Ov(n),Bv(r),Fv();let f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.autoClear,v=t.xr.enabled,m=t.shadowMap.autoUpdate,d=e.matrixWorldAutoUpdate,_=this.visible,S=this.texture,M=this._renderTarget,w=M.viewport.clone(),E=null;try{this.visible=!0,d===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),E=F0(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let x=c;x<=c+o;x++)this._updateBakeTexture(t,x,a),this._captureProbes(t,e,a,h),this._repackProbes(t,a,h)}finally{M.viewport.copy(w),t.setRenderTarget(f,u,p),t.autoClear=g,t.xr.enabled=v,t.shadowMap.autoUpdate=m,E!==null&&O0(e,E),e.matrixWorldAutoUpdate=d,this.visible=_,this.texture=S}}_updateBakeTexture(t,e,n){if(e===0){this.texture=$s,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),bu.min.set(0,0,0),bu.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,bu),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,n,s){let{x:r,y:o,z:a}=this.resolution,l=r*a;ga.material=xa,xa.uniforms.envMap.value=Zr.texture;for(let c=n;c<s;c++){let h=c%r,f=Math.floor(c/l),u=Math.floor(c/r)%a;this.getProbePosition(h,f,u,H0),Tu.position.copy(H0),t.autoClear=!0,Tu.update(t,e);let p=h+f*r+u*r*o;t.autoClear=!1,Ks.viewport.set(0,p,9,1),t.setRenderTarget(Ks),t.render(Js,ma)}}_repackProbes(t,e,n){let{x:s,y:r,z:o}=this.resolution,a=s*o,l=Math.floor(e/a),c=Math.floor(n/a),h=o+2*Ac,f=this._renderTarget;for(let u of _a)u.uniforms.batchTexture.value=Ks.texture,u.uniforms.resolution.value.copy(this.resolution);for(let u=0;u<o;u++){let p=l*s+dc.clamp(e%a-u*s,0,s),g=c*s+dc.clamp(n%a-u*s,0,s);for(let v=p;v<g;){let m=v%s,d=Math.floor(v/s),_=Math.min(s-m,g-v),S=1;_===s&&(S=Math.min(r-d,Math.floor((g-v)/s))),f.viewport.set(m,d,_,S);for(let M=0;M<7;M++){ga.material=_a[M],ga.material.uniforms.sliceZ.value=u;let w=M*h;t.setRenderTarget(f,w+Ac+u),t.render(Js,ma),u===0&&(t.setRenderTarget(f,w),t.render(Js,ma)),u===o-1&&(t.setRenderTarget(f,w+Ac+o),t.render(Js,ma))}v+=_*S}}}_ensureTextures(){if(this._renderTarget!==null)return;let t=this.resolution,e=t.x,n=t.y,r=7*(t.z+2*Ac),o=new wo(e,n,r,{format:Cn,type:en,minFilter:ne,magFilter:ne,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function X0(){Js===null&&(ma=new $i(-1,1,1,-1,0,1),ga=new Ne(new gi(2,2)),Js=new zs,Js.add(ga))}function Uv(i){X0(),i!==B0&&(xa!==null&&xa.dispose(),xa=new oe({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),B0=i)}function Fv(){if(_a!==null)return;X0();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;_a=[];for(let t=0;t<7;t++)_a[t]=new oe({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new V},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function Ov(i){$s===null&&($s=new Ai(new Uint16Array(4),1,1,1),$s.type=ie,$s.minFilter=ne,$s.magFilter=ne,$s.needsUpdate=!0);let{cubemapSize:t=8,near:e=.1,far:n=100}=i;(Zr===null||t!==k0||e!==z0||n!==G0)&&(Zr!==null&&Zr.dispose(),Zr=new Zs(t,{type:ie}),Tu=new ys(e,n,Zr),k0=t,z0=e,G0=n),Uv(t)}function Bv(i){(Ks===null||V0!==i)&&(Ks!==null&&Ks.dispose(),Ks=new de(9,i,{type:en,minFilter:Re,magFilter:Re,depthBuffer:!1}),V0=i)}var kv=new URLSearchParams(location.search),ni=matchMedia("(pointer: coarse)").matches&&!(matchMedia("(any-pointer: fine)").matches&&Math.min(screen.width,screen.height)>=700),Mn=!ni&&!kv.has("plain"),zv=[[0,4,0,44,10,15.2,22,5,8,1.2],[8,3.4,14.3,16,6.8,13.4,8,4,7,.6],[3,1.75,-9.5,13.6,3.3,4.9,9,3,4,.25]],vT=Mn?zv.map(([i,t,e,n,s,r,o,a,l],c)=>{let h=new $r(n,s,r,o,a,l);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],wu=Wt.lights_fragment_begin,MT=wu.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),yT=wu.indexOf("#endif",wu.lastIndexOf("getLightProbeGridIrradiance"))+6;var va=class extends rn{constructor(t,e,n){super(),Object.assign(this,{camera:t,sun:e,depth:n,amount:.02,target:new de(4,4,{type:ie,depthBuffer:!1})});let s="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r="uniform sampler2D tDepth; uniform vec2 nf; varying vec2 v; float eyeZ(vec2 p) { float d = texture2D(tDepth, p).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }",o={tDepth:{value:null},nf:{value:new Ct}};this.march=new Vn(new oe({depthTest:!1,depthWrite:!1,uniforms:{...o,tSun:{value:null},toSun:{value:null},back:{value:null},cam:{value:null},dir:{value:new V}},vertexShader:s,fragmentShader:`${r} uniform highp sampler2DShadow tSun; uniform mat4 toSun, back, cam; uniform vec3 dir;
      void main() { vec4 q = back * vec4(v * 2.0 - 1.0, 1.0, 1.0); vec3 ray = q.xyz / -q.z; float z = min(eyeZ(v), 46.0), L = length(ray); vec3 a = cam[3].xyz, r = mat3(cam) * ray; ivec2 c = ivec2(gl_FragCoord.xy) & 3; float j = (float((c.x * 5 + c.y * 7 + ((c.x ^ c.y) & 1) * 4) & 15) + 0.5) / 16.0, sum = 0.0;
        for (int i = 0; i < 28; i++) { float t = (float(i) + j) / 28.0; t = t * t; float w = 2.0 * sqrt(t) / 28.0; vec3 p = a + r * z * t; vec4 s = toSun * vec4(p, 1.0); s.xyz /= s.w; float lit = all(greaterThan(s.xy, vec2(0.0))) && all(lessThan(s.xy, vec2(1.0))) ? texture(tSun, vec3(s.xy, s.z - 0.0006)) : 1.0; sum += lit * w * exp(-max(0.0, p.y) * 0.09) * exp(-z * t * L * 0.012); }
        float m = dot(normalize(r), dir), g = 0.62, hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5); gl_FragColor = vec4(sum * z * L * (0.25 + 0.3 * hg), 0.0, 0.0, 1.0); }`})),this.add=new Vn(new oe({depthTest:!1,depthWrite:!1,uniforms:{...o,tDiffuse:{value:null},tAir:{value:this.target.texture},px:{value:new Ct},sunlight:{value:new Lt}},vertexShader:s,fragmentShader:`${r} uniform sampler2D tDiffuse, tAir; uniform vec2 px; uniform vec3 sunlight;
      void main() { float z = eyeZ(v), s = 0.0, n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 p = v + (vec2(x, y) - 1.5) * px; float w = 1.0 / (0.02 + abs(eyeZ(p) - z) / z); s += texture2D(tAir, p).r * w; n += w; } gl_FragColor = texture2D(tDiffuse, v) + vec4(sunlight * s / n, 0.0); }`}))}setSize(t,e){this.target.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.add.material.uniforms.px.value.set(1/Math.ceil(t/2),1/Math.ceil(e/2))}render(t,e,n){let s=this.march.material.uniforms,r=this.add.material.uniforms,o=this.sun;s.tDepth.value=this.depth(),s.nf.value.set(this.camera.near,this.camera.far),s.tSun.value=o.shadow.map.depthTexture,s.toSun.value=o.shadow.matrix,s.back.value=this.camera.projectionMatrixInverse,s.cam.value=this.camera.matrixWorld,s.dir.value.copy(o.position).sub(o.target.position).normalize(),r.tDepth.value=s.tDepth.value,r.nf.value=s.nf.value,r.tDiffuse.value=n.texture,r.sunlight.value.copy(o.color).multiplyScalar(o.intensity*this.amount),t.setRenderTarget(this.target),this.march.render(t),t.setRenderTarget(this.renderToScreen?null:e),this.add.render(t)}};var Gv=new URLSearchParams(location.search),Vv=[[0,6,2,110,14,96,5,2,5,4,1]],Jr=Mn?Vv.map(([i,t,e,n,s,r,o,a,l],c)=>{let h=new $r(n,s,r,o,a,l);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Ma=Wt.lights_fragment_begin,Hv=Ma.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),Wv=Ma.indexOf("#endif",Ma.lastIndexOf("getLightProbeGridIrradiance"))+6,Rc={value:1},js={value:0};function q0(i){Mn&&(i.uniforms.gain=Rc,i.uniforms.uHasGrid=js,i.fragmentShader=`uniform float gain, uHasGrid;
`+i.fragmentShader.replace("#include <lights_fragment_begin>",Ma.slice(0,Hv)+Ma.slice(Wv)).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE = min(gP - probesMin[0], probesMax[0] - gP) / 4.00 + 1.0;
      float gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
      if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[0], probesMin[0], probesMax[0], probesResolution[0], gP, gN) * gain, gW);
    }
    #endif`))}var Xv={},qv=!!document.querySelector('meta[name="has-light-grid"]');async function Y0(i,t){if(!Mn||Gv.has("bake")||!qv)return Mn&&(t.add(...Jr),js.value=0),null;try{let e=await(Xv[i]||=fetch(`light/${i}.bin`).then(n=>{if(!n.ok)throw new Error("no light");return n.arrayBuffer()}).then(n=>{let s=0;return Jr.map(r=>{let{x:o,y:a,z:l}=r.resolution,c=o*a*7*(l+2)*4,h=new Ai(new Uint16Array(n,s,c),o,a,7*(l+2));return s+=c*2,Object.assign(h,{type:ie,minFilter:ne,magFilter:ne,unpackAlignment:1,needsUpdate:!0}),h})}));return()=>{Jr.forEach((n,s)=>{n.texture=e[s]}),t.add(...Jr),js.value=1}}catch{return js.value=0,null}}function Eu(i,t,e=1){let n=Rc.value,s=js.value;Rc.value=1;let r=i.getContext(),o=[],a=i.toneMapping;i.toneMapping=Rn;for(let h=0;h<=e;h++){js.value=h>0?1:0;for(let f of Jr)f.bake(i,t,{cubemapSize:8,near:.1,far:110,pass:h})}let l=Jr.map(h=>{let{x:f,y:u,z:p}=h.resolution,g=p+2,v=Array.from({length:7*g},(S,M)=>{i.setRenderTarget(h._renderTarget,M);let w=new Float32Array(f*u*4);return r.readPixels(0,0,f,u,r.RGBA,r.FLOAT,w),w}),m=(S,M,w,E)=>v[(E>>2)*g+1+w][(M*f+S)*4+(E&3)],d=[];for(let S=0;S<p;S++)for(let M=0;M<u;M++)for(let w=0;w<f;w++)d.push(Array.from({length:28},(E,x)=>m(w,M,S,x)));let _=new Uint16Array(f*u*7*g*4);for(let S=0;S<7;S++)for(let M=0;M<g;M++){let w=Math.min(p-1,Math.max(0,M-1));for(let E=0;E<f*u;E++)for(let x=0;x<4;x++)_[((S*g+M)*f*u+E)*4+x]=di.toHalfFloat(Math.max(-6e4,Math.min(6e4,d[w*f*u+E][S*4+x])))}return o.push(new Uint8Array(_.buffer)),[0,d.length]});Rc.value=n,js.value=s,i.setRenderTarget(null),i.toneMapping=a;let c="";for(let h of o)for(let f=0;f<h.length;f+=8192)c+=String.fromCharCode(...h.subarray(f,f+8192));return{mended:l,text:btoa(c)}}var Qs={value:1},Z0=`vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
  vec3 N = normalize(transformNormalByInverseViewMatrix(normalize(vNormal), viewMatrix));`,Yv={rammed:{colour:`
      vec4 r0 = sp(vec2(W.x + W.z, W.y * 0.6) * 0.16);
      vec4 r1 = sp(vec2(W.x * 0.4 - W.z * 0.4, W.y * 2.8));
      float strata = sin(W.y * 19.0 + r0.r * 2.2) * 0.5 + 0.5;
      float band = smoothstep(0.18, 0.85, strata);
      float damp = exp(-max(0.0, W.y) / 0.88) * 0.34;
      float rain = smoothstep(0.28, 0.84, r0.g) * 0.12;
      float moss = smoothstep(0.32, 0.86, r0.b) * exp(-max(0.0, W.y) / 1.15) * 0.24;
      vec3 lightEarth = vec3(1.06, 0.99, 0.88);
      vec3 darkEarth = vec3(0.84, 0.74, 0.60);
      diffuseColor.rgb *= mix(darkEarth, lightEarth, band) * (0.94 + 0.14 * r1.r) * (1.0 - damp - rain);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.29, 0.17), moss);
    `,rough:"roughnessFactor = clamp(roughnessFactor + 0.06, 0.90, 0.98);"},earthRoad:{colour:`
      vec4 e0 = sp(W.xz * 0.16), e1 = sp(W.xz * 0.85);
      float isGround = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFace = smoothstep(0.78, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.32, 0.82, e0.r * 0.55 + e1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.64, 0.86, e0.r * 0.62 + e1.g * 0.38);
      float grit = 0.88 + 0.18 * e1.b;
      diffuseColor.rgb *= grit * (1.0 - 0.12 * damp - 0.14 * puddle);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.76, 0.80, 0.62), smoothstep(0.30, 0.85, e0.b) * 0.18);
    `,rough:`
      float isGroundR = step(-0.18, W.y) * (1.0 - smoothstep(0.06, 0.15, W.y));
      float upFaceR = smoothstep(0.78, 0.96, N.y);
      vec4 er0 = sp(W.xz * 0.16), er1 = sp(W.xz * 0.85);
      float puddleR = isGroundR * upFaceR * smoothstep(0.64, 0.86, er0.r * 0.62 + er1.g * 0.38);
      float dampR = isGroundR * upFaceR * smoothstep(0.32, 0.82, er0.r * 0.55 + er1.g * 0.45);
      roughnessFactor = mix(clamp(roughnessFactor, 0.88, 0.97), 0.24, puddleR * 0.48);
      roughnessFactor = mix(roughnessFactor, 0.62, dampR * (1.0 - puddleR) * 0.36);
    `},stone:{colour:`
      vec4 s0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 s1 = sp(W.xz * 1.05 - W.zy * 0.60);
      float isGround = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFace = smoothstep(0.76, 0.96, N.y);
      float damp = isGround * upFace * smoothstep(0.18, 0.76, s0.r * 0.55 + s1.g * 0.45);
      float puddle = isGround * upFace * smoothstep(0.46, 0.72, s0.r * 0.6 + s1.g * 0.4);
      float waterLine = smoothstep(-0.35, -1.10, W.y);
      float tideMoss = smoothstep(-0.20, -1.05, W.y) * smoothstep(0.08, 0.76, s1.b);
      diffuseColor.rgb *= 1.0 - 0.34 * waterLine - 0.15 * damp - 0.12 * puddle;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.22, 0.13), tideMoss * 0.50);
    `,rough:`
      float isGroundR = step(-0.14, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float upFaceR = smoothstep(0.76, 0.96, N.y);
      vec4 sr0 = sp(W.xz * 0.22 + W.xy * 0.14);
      vec4 sr1 = sp(W.xz * 1.05 - W.zy * 0.60);
      float puddleR = isGroundR * upFaceR * smoothstep(0.46, 0.72, sr0.r * 0.6 + sr1.g * 0.4);
      float dampR = isGroundR * upFaceR * smoothstep(0.18, 0.76, sr0.r * 0.55 + sr1.g * 0.45);
      float waterLineR = smoothstep(-0.48, -1.10, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.84, 0.96), 0.16, puddleR * 0.76);
      roughnessFactor = mix(roughnessFactor, 0.46, dampR * (1.0 - puddleR) * 0.50);
      roughnessFactor = mix(roughnessFactor, 0.28, waterLineR * 0.72);
    `},cinnabar:{colour:`
      vec4 cn = sp(W.xy * 0.48 + W.zy * 0.48);
      float wear = exp(-max(0.0, W.y) / 0.68) * 0.28;
      float sunFade = smoothstep(0.20, 0.88, cn.g) * 0.14;
      diffuseColor.rgb *= (0.90 + 0.16 * cn.r - wear);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.44, 0.28, 0.19), sunFade);
    `,rough:"roughnessFactor = clamp(0.58 + 0.22 * sp(W.xy * 0.6 + W.zy * 0.6).g, 0.46, 0.84);"},timber:{colour:`
      vec4 t0 = sp(W.xy * 0.45 + W.zy * 0.45);
      float damp = exp(-max(0.0, W.y) / 0.62) * 0.24;
      float waterLine = smoothstep(-0.40, -1.10, W.y);
      diffuseColor.rgb *= (0.88 + 0.18 * t0.r - damp - 0.30 * waterLine);
    `,rough:`
      float waterLineR = smoothstep(-0.48, -1.10, W.y);
      roughnessFactor = mix(clamp(roughnessFactor, 0.70, 0.92), 0.30, waterLineR * 0.70);
    `},thatch:{colour:`
      vec4 th0 = sp(vec2((W.x + W.z) * 2.2, W.y * 0.55));
      vec4 th1 = sp(W.xz * 0.32);
      float streak = 0.82 + 0.28 * th0.r;
      float weather = smoothstep(0.22, 0.86, th1.g) * 0.22;
      diffuseColor.rgb *= streak * (1.0 - weather);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.26, 0.27, 0.17), smoothstep(0.38, 0.88, th1.b) * 0.24);
    `,rough:"roughnessFactor = 0.96;"},tile:{colour:`
      vec4 tl = sp(W.xz * 0.55);
      float moss = smoothstep(0.30, 0.86, tl.g) * 0.26;
      diffuseColor.rgb *= (0.88 + 0.18 * tl.r);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.32, 0.20), moss);
    `,rough:"roughnessFactor = clamp(roughnessFactor, 0.78, 0.93);"},mud:{colour:`
      vec4 m0 = sp(W.xz * 0.20), m1 = sp(W.xz * 0.95);
      diffuseColor.rgb *= (0.82 + 0.22 * m1.b);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.68, 0.46), smoothstep(0.0, 0.7, m0.r) * 0.40);
    `,rough:"roughnessFactor = clamp(roughnessFactor, 0.88, 0.98);"},bark:{colour:"diffuseColor.rgb *= (0.82 + 0.26 * sp(vec2(W.x + W.z, W.y * 0.4) * 1.4).r);",rough:"roughnessFactor = 0.96;"},board:{colour:"diffuseColor.rgb *= (0.88 + 0.18 * sp(W.xz * 0.75 + W.xy * 0.75).r);",rough:"roughnessFactor = clamp(roughnessFactor, 0.68, 0.92);"},bronze:{colour:`
      vec4 br = sp(W.xy * 0.9 + W.zy * 0.9);
      float patina = smoothstep(0.25, 0.85, br.g) * 0.36;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.38, 0.31), patina);
    `,rough:"roughnessFactor = clamp(0.36 + 0.30 * sp(W.xy * 1.1 + W.zy * 1.1).g, 0.30, 0.72);"}};function $0(i,t,{spots:e,has:n}={}){let s=Yv[t];if(!s)return"";i.uniforms.uPass=Qs,n||(i.uniforms.spots={value:e});let r=`${n?"":`uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }
`}uniform float uPass;
`;return i.fragmentShader=r+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (uPass > 0.5) { ${Z0} ${s.colour} }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (uPass > 0.5) { ${Z0} ${s.rough} }`),""}var ii=new URLSearchParams(location.search).has("still"),Ts=(i,t,e)=>new V(i,e,-t),ve=new gc({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:ii});ve.shadowMap.enabled=!0;ve.shadowMap.type=Hs;ve.shadowMap.autoUpdate=!1;ve.toneMapping=Xs;ve.info.autoReset=!1;document.body.prepend(ve.domElement);var We=new zs,Ye=new sn(58,1,.08,340),er=new Kn;er.rotation.x=-Math.PI/2;We.add(er);var tr={value:0},J0=(255/160).toFixed(4),Dc={value:new V(.55,.65,.52).normalize()},Nc=(()=>{let t=new Uint8Array(262144),e=137,n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);for(let r=0;r<4;r++){let o=new Float32Array(65536);[8,16,32,64,128].forEach((l,c)=>{let h=Float32Array.from({length:l*l},n);for(let f=0;f<256;f++)for(let u=0;u<256;u++){let p=u/256*l,g=f/256*l,v=Math.floor(p),m=Math.floor(g),d=p-v,_=g-m;d=d*d*(3-2*d),_=_*_*(3-2*_);let S=(M,w)=>h[w%l*l+M%l];o[f*256+u]+=((S(v,m)*(1-d)+S(v+1,m)*d)*(1-_)+(S(v,m+1)*(1-d)+S(v+1,m+1)*d)*_-.5)*.55**c}});let a=0;for(let l of o)a+=l*l;a=Math.sqrt(a/o.length);for(let l=0;l<o.length;l++)t[l*4+r]=Math.max(0,Math.min(255,127.5+o[l]/a*42))}let s=new zn(t,256,256);return s.wrapS=s.wrapT=kn,s.generateMipmaps=!0,s.minFilter=ei,s.magFilter=ne,s.anisotropy=4,s.needsUpdate=!0,s})(),Cu="uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",Pu=(i,t={})=>{let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e(n),n.uniforms.spots={value:Nc};for(let s in t)n.uniforms[s]={value:t[s]}},i};function ws(i,{wind:t=!1,head:e="",colour:n="",glow:s=!1,skin:r=null,bare:o=0}={}){return i.onBeforeCompile=a=>{a.uniforms.uTime=tr,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;
#ifdef USE_INSTANCING
attribute vec4 own;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = vec4(tint.rgb * ${J0}, tint.a); vAt = uv;
#ifdef USE_INSTANCING
vTint.rgb *= own.rgb * ${J0}; vTint.a *= own.a;
#endif${t?`
        { float k = min(uv.y, 2.5), a = uTime * 1.45 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.45 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${t}; }`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTint; varying vec2 vAt;
${e}`).replace("#include <map_fragment>",`#include <map_fragment>
${n}
diffuseColor.rgb *= vTint.rgb;`).replace("#include <opaque_fragment>",`outgoingLight = min(outgoingLight, vec3(7.0));
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${Mn?.3:.05});
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`),q0(a),s&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vTint.rgb * vTint.rgb;")),Mn&&r&&$0(a,r,{bare:o,wide:ts,spots:Nc,has:e.includes("sampler2D spots")})},i.customProgramCacheKey=()=>JSON.stringify([t,e,n,s,r,o]),i}var j0=document.querySelector('meta[name="asset-base"]')?.content||"",Zv=new Oo,ts=Math.min(ni?4:Mn?32:8,ve.capabilities.getMaxAnisotropy()),Q0=[],$v=new Set(["plaster_col","plaster_nor","timber_col","timber_nor","board_col","board_nor","stone_col","stone_nor","mud_col","wall_col"]),Jv=(i,t)=>{let e=new Qe;return e.wrapS=e.wrapT=kn,e.anisotropy=ts,e.flipY=!1,t&&(e.colorSpace=Oe),Q0.push(Zv.loadAsync(j0+(Mn&&$v.has(i)?`fine/${i}.webp`:`code/${i}.jpg`)).then(n=>{e.image=n.image,e.needsUpdate=!0})),e},Kv={},Cc=(i,t)=>Kv[i]||=Jv(i,t),Un=(i,{bump:t=1,rough:e=.9,metal:n=0,arm:s=!1,extra:r={},...o}={})=>ws(new Qn({map:Cc(`${i}_col`,!0),normalMap:Cc(`${i}_nor`),normalScale:new Ct(t,t),roughnessMap:s?Cc(`${i}_arm`):null,roughness:s?1:e,metalness:n,...r}),o),Di=(i,t)=>ws(new Qn({roughness:.9,...i}),t),Kr={side:An};function Fu(i,t,e=10){let n=i.getImageData(0,0,t,t),s=n.data;for(let r=0;r<e;r++){let o=new Uint8ClampedArray(s);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;if(o[c+3]>20)continue;let h=0,f=0,u=0,p=0;for(let[g,v]of[[-1,0],[1,0],[0,-1],[0,1]]){let m=l+g,d=a+v;if(m<0||m>=t||d<0||d>=t)continue;let _=(d*t+m)*4;o[_+3]>20&&(h+=o[_],f+=o[_+1],u+=o[_+2],p++)}p&&(s[c]=h/p,s[c+1]=f/p,s[c+2]=u/p)}}i.putImageData(n,0,0)}function jv(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=42,s=()=>(n=Math.imul(n^n>>>15,739982445)+1|0,((n^n>>>13)>>>0)/4294967296),r=(a,l,c,h,f,u)=>{let p=a+Math.cos(h)*c,g=l+Math.sin(h)*c;e.strokeStyle=u>1?"#3b4a26":"#2d3c1e",e.lineWidth=f,e.lineCap="round",e.beginPath(),e.moveTo(a,l),e.lineTo(p,g),e.stroke();let v=u===0?12:7;for(let m=1;m<=v;m++){let d=m/v,_=a+(p-a)*d,S=l+(g-l)*d;for(let M of[-1,1]){let w=h+M*(.48+s()*.25);if(u>0&&m>1)r(_,S,c*(.58-d*.26),w,f*.65,u-1);else{let E=15+s()*14,x=46+Math.floor(s()*34),y=74+Math.floor(s()*42),I=34+Math.floor(s()*20);e.strokeStyle=`rgb(${x},${y},${I})`,e.lineWidth=4.2,e.beginPath(),e.moveTo(_,S),e.lineTo(_+Math.cos(w)*E,S+Math.sin(w)*E),e.stroke()}}}};r(512/2,488,512*.82,-Math.PI/2,7.5,2),Fu(e,512,10);let o=new pi(t);return o.colorSpace=Oe,o.anisotropy=ts,o.needsUpdate=!0,o}function Qv(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=91,s=()=>(n=Math.imul(n^n>>>15,739982445)+1|0,((n^n>>>13)>>>0)/4294967296);e.strokeStyle="#3d5827",e.lineWidth=4,e.beginPath(),e.moveTo(512/2,496),e.lineTo(512/2,85),e.stroke();for(let o=0;o<24;o++){let a=70+s()*362,l=o%2?1:-1,c=512/2+l*(4+s()*24),h=-Math.PI/2+l*(.45+s()*.85),f=92+s()*78,u=13+s()*8;e.save(),e.translate(c,a),e.rotate(h);let p=e.createLinearGradient(0,0,f,0);p.addColorStop(0,"#365624"),p.addColorStop(.55,"#527834"),p.addColorStop(1,"#6f9446"),e.fillStyle=p,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(f*.35,-u,f,0),e.quadraticCurveTo(f*.35,u,0,0),e.fill(),e.restore()}Fu(e,512,10);let r=new pi(t);return r.colorSpace=Oe,r.anisotropy=ts,r.needsUpdate=!0,r}function tM(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.clearRect(0,0,512,512);let n=173,s=()=>(n=Math.imul(n^n>>>15,739982445)+1|0,((n^n>>>13)>>>0)/4294967296);for(let o=0;o<11;o++){let a=46+o*42+(s()-.5)*18,l=16+s()*48,c=340+s()*120;e.strokeStyle="#576833",e.lineWidth=2.6,e.beginPath(),e.moveTo(a,l),e.quadraticCurveTo(a+(s()-.5)*32,l+c*.5,a+(s()-.5)*26,l+c),e.stroke();for(let h=0;h<22;h++){let f=h/22,u=a+Math.sin(f*3.1+o)*12,p=l+f*c,g=h%2?1:-1;e.save(),e.translate(u,p),e.rotate(Math.PI*.5+g*(.45+s()*.45));let v=64+Math.floor(s()*34),m=94+Math.floor(s()*44),d=40+Math.floor(s()*20);e.fillStyle=`rgb(${v},${m},${d})`,e.beginPath(),e.ellipse(16,0,18,4.6,0,0,Math.PI*2),e.fill(),e.restore()}}Fu(e,512,10);let r=new pi(t);return r.colorSpace=Oe,r.anisotropy=ts,r.needsUpdate=!0,r}function jr(i,{bg:t="#1b1410",border:e="#c89b44",fg:n="#e8c770",sub:s=""}={}){let r=document.createElement("canvas");r.width=512,r.height=200;let o=r.getContext("2d");o.fillStyle=t,o.fillRect(0,0,512,200),o.fillStyle="rgba(255,230,180,0.035)";for(let c=0;c<200;c+=6)o.fillRect(0,c,512,2);o.strokeStyle=e,o.lineWidth=7,o.strokeRect(12,12,488,176),o.lineWidth=2.5,o.strokeRect(23,23,466,154);for(let[c,h]of[[24,24],[488,24],[24,176],[488,176]])o.fillStyle=e,o.fillRect(c-8,h-8,16,16);o.fillStyle=n,o.textAlign="center",o.textBaseline="middle";let a=i.length>=4?76:i.length===3?90:106;o.font=`700 ${a}px "Songti SC","Noto Serif CJK SC","STSong",Georgia,serif`,o.fillText(i,256,s?90:104),s&&(o.font='500 22px "Songti SC",Georgia,serif',o.fillStyle="rgba(232,199,112,0.75)",o.fillText(s,256,152));let l=new pi(r);return l.colorSpace=Oe,l.flipY=!1,l.anisotropy=ts,l.needsUpdate=!0,ws(new Qn({map:l,roughness:.44,metalness:.18}))}function eM(){let i=document.createElement("canvas");i.width=384,i.height=768;let t=i.getContext("2d");t.fillStyle="#9e998d",t.fillRect(0,0,384,768);for(let s=0;s<900;s++)t.fillStyle=s%2?"rgba(60,55,48,0.08)":"rgba(220,214,200,0.08)",t.fillRect(s*73%384,s*197%768,12,5);t.strokeStyle="#5e5a50",t.lineWidth=6,t.strokeRect(18,18,348,732),t.lineWidth=2,t.strokeRect(30,30,324,708),t.fillStyle="#3f3c35",t.textAlign="center",t.textBaseline="middle",t.font='700 42px "Songti SC","STSong",serif',t.fillText("\u666F\u660E\u53E4\u5BFA\u7891",192,82);let e=["\u5357\u671D\u56DB\u767E\u516B\u5341\u5BFA\u70DF\u96E8\u697C\u53F0","\u5EFA\u5EB7\u6C34\u9A7F\u53CC\u9619\u4E34\u6C5F\u592F\u571F\u6210","\u6728\u5854\u4E09\u5C42\u4EBA\u5B57\u627F\u6881\u98CE\u94CE\u9E23","\u9752\u9F99\u767D\u864E\u4E4C\u5934\u542F\u95ED\u91CC\u574A\u5B81","\u7AF9\u6797\u66F2\u6C34\u7FBD\u89DE\u6D41\u548F\u6E05\u98CE\u751F","\u5143\u5609\u5C81\u6B21\u7ACB\u77F3\u4EE5\u7EAA\u6C5F\u5357\u9091"];t.font='600 24px "Songti SC","STSong",serif',e.forEach((s,r)=>{let o=318-r*50;for(let a=0;a<s.length;a++)t.fillText(s[a],o,155+a*44)});let n=new pi(i);return n.colorSpace=Oe,n.flipY=!1,n.anisotropy=ts,n.needsUpdate=!0,ws(new Qn({map:n,roughness:.88}))}function nM(){let i=document.createElement("canvas");i.width=256,i.height=768;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,768);e.addColorStop(0,"#c69240"),e.addColorStop(.5,"#b67d34"),e.addColorStop(1,"#8c5a24"),t.fillStyle=e,t.fillRect(0,0,256,768),t.fillStyle="#8b2d22",t.fillRect(0,0,26,768),t.fillRect(230,0,26,768),t.fillStyle="#2d445c",t.fillRect(26,0,12,768),t.fillRect(218,0,12,768);for(let s of[155,384,610]){t.save(),t.translate(128,s),t.fillStyle="#8b2d22",t.beginPath(),t.arc(0,0,62,0,Math.PI*2),t.fill(),t.strokeStyle="#ebd08a",t.lineWidth=4,t.stroke();for(let r=0;r<8;r++)t.save(),t.rotate(r*Math.PI/4),t.fillStyle=r%2?"#e6c57a":"#4a7066",t.beginPath(),t.ellipse(0,-34,14,24,0,0,Math.PI*2),t.fill(),t.restore();t.fillStyle="#e8cc7c",t.beginPath(),t.arc(0,0,16,0,Math.PI*2),t.fill(),t.restore()}let n=new pi(i);return n.colorSpace=Oe,n.flipY=!1,n.anisotropy=ts,n.needsUpdate=!0,ws(new Qn({map:n,roughness:.78,side:An}),{wind:.048})}function iM(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#c8b48c"),e.addColorStop(.65,"#baa47b"),e.addColorStop(1,"#9e8962"),t.fillStyle=e,t.fillRect(0,0,1024,512);let n=(r,o,a)=>{t.fillStyle=o,t.beginPath(),t.moveTo(0,512);for(let[l,c]of r)t.lineTo(l,c);t.lineTo(1024,512),t.closePath(),t.fill(),t.strokeStyle=a,t.lineWidth=3,t.stroke()};n([[0,290],[160,150],[320,240],[500,118],[690,225],[860,145],[1024,250]],"rgba(62,102,94,0.52)","rgba(42,68,64,0.65)"),n([[0,355],[220,245],[410,325],[610,215],[810,310],[1024,260]],"rgba(72,112,78,0.68)","rgba(38,58,42,0.75)"),t.fillStyle="rgba(210,204,178,0.55)",t.beginPath(),t.moveTo(0,390),t.bezierCurveTo(280,330,620,440,1024,370),t.lineTo(1024,445),t.bezierCurveTo(620,495,280,405,0,455),t.closePath(),t.fill(),t.strokeStyle="#2d4728",t.lineWidth=5;for(let r of[82,118,286,745,782,932]){t.beginPath(),t.moveTo(r,500),t.quadraticCurveTo(r+18,260,r-10,42),t.stroke();for(let o=0;o<6;o++){let a=90+o*56;t.fillStyle="#33522b",t.beginPath(),t.ellipse(r+(o%2?22:-22),a,24,6,o%2?-.4:.4,0,Math.PI*2),t.fill()}}for(let[r,o,a]of[[395,388,"#8a392b"],[520,376,"#39526a"],[635,392,"#d4c39a"]])t.fillStyle=a,t.beginPath(),t.moveTo(r-28,o+28),t.quadraticCurveTo(r,o-38,r+28,o+28),t.closePath(),t.fill(),t.fillStyle="#2b241d",t.beginPath(),t.arc(r,o-24,11,0,Math.PI*2),t.fill();t.fillStyle="#342920",t.font='700 32px "Songti SC",serif',t.fillText("\u7AF9\u6797\u6E05\u53D9",860,74),t.fillStyle="#9c2c22",t.fillRect(894,90,26,26);let s=new pi(i);return s.colorSpace=Oe,s.flipY=!1,s.anisotropy=ts,s.needsUpdate=!0,ws(new Qn({map:s,roughness:.72}))}var sM=jv(),rM=Qv(),oM=tM(),Au=(i,{sss:t=[.22,.34,.1],wind:e=.022}={})=>Pu(ws(new Qn({map:i,alphaTest:.36,roughness:.78,side:An}),{wind:e,head:`${Cu} uniform vec3 uSunDir, uSSS;`,colour:`{
      vec3 Wp = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec4 spf = sp(Wp.xz * 0.25 + Wp.xy * 0.22);
      diffuseColor.rgb *= (0.88 + 0.20 * spf.r);
      vec3 Vd = normalize(cameraPosition - Wp);
      float backlit = pow(clamp(dot(-uSunDir, Vd), 0.0, 1.0), 3.0);
      diffuseColor.rgb += uSSS * backlit * 0.65;
    }`}),{uSunDir:Dc.value,uSSS:new V(...t)}),ji={rammed:Pu(Un("plaster",{bump:1.45,rough:.94,skin:"rammed",head:Cu,colour:"{ vec4 a = sp(vAt * 0.22); diffuseColor.rgb *= 0.92 + 0.16 * a.r; }"})),earthRoad:Pu(Un("stone",{bump:.95,rough:.92,skin:"earthRoad",extra:{map:Cc("mud_col",!0)},head:Cu,colour:"{ vec4 a = sp(vAt * 0.18); diffuseColor.rgb *= 0.96 + 0.14 * a.g; }"})),stone:Un("stone",{bump:1.25,rough:.88,skin:"stone"}),cinnabar:Un("timber",{bump:.92,rough:.66,skin:"cinnabar"}),timber:Un("timber",{bump:1.15,rough:.84,skin:"timber"}),board:Un("board",{bump:1.05,rough:.82,skin:"board"}),lacquer:Un("timber",{bump:.35,rough:.36}),thatch:Un("timber",{bump:1.65,rough:.96,skin:"thatch",extra:Kr}),tile:Un("tile",{bump:1.25,rough:.84,skin:"tile"}),lane:Un("tile",{bump:1.25,rough:.84,skin:"tile"}),mud:Un("mud",{bump:1.1,rough:.95,skin:"mud"}),bark:Un("timber",{bump:1.45,rough:.96,skin:"bark"}),iron:Di({color:3685440,roughness:.56,metalness:.72}),bronze:Un("stone",{bump:.45,rough:.44,metal:.74,skin:"bronze"}),celadon:Di({color:10139812,roughness:.24,metalness:.06}),cloth:Di({roughness:.92,...Kr},{wind:.028}),dark:Di({color:1446415,roughness:.98}),ember:Di({color:16740384,emissive:16734744,emissiveIntensity:3.4,roughness:.9},{glow:!0}),flame:Di({color:16762468,emissive:16749098,emissiveIntensity:4.2,roughness:.3},{glow:!0,wind:.032}),paperLit:Di({color:16048052,emissive:16756044,emissiveIntensity:1.4,roughness:.85,...Kr},{glow:!0}),grass:Di({color:6058552,roughness:.88,...Kr},{wind:.026}),leaf:Au(oM,{sss:[.24,.36,.1],wind:.026}),cypress:Au(sM,{sss:[.16,.28,.09],wind:.015}),bamboo:Au(rM,{sss:[.22,.38,.11],wind:.03}),bambooCulm:Un("timber",{bump:.45,rough:.58}),lotus:Di({color:4417847,roughness:.72,...Kr}),lotusFlower:Di({color:15911118,roughness:.62,...Kr}),ao:ws(new ps({color:591878,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),banner:nM(),stele:eM(),screen:iM(),plaqueGate:jr("\u6731\u96C0\u95E8",{sub:"\u5EFA\u5EB7\u6C34\u9A7F"}),plaqueEast:jr("\u9752\u9F99\u574A"),plaqueWest:jr("\u767D\u864E\u574A"),plaquePagoda:jr("\u666F\u660E\u5854"),plaqueMarket:jr("\u5EFA\u5EB7\u53E4\u5E02"),plaqueTower:jr("\u5E02\u697C")};function Uc(i){let t=new jn,e=(n,s,r,o)=>t.setAttribute(n,new Nn(s.slice(0,i.k*r),r,o));return e("position",i.p,3),e("normal",i.n,4,!0),e("uv",i.t,2),e("tint",i.c,4,!0),t.setIndex(new Nn(i.k>65535?new Uint32Array(i.f):new Uint16Array(i.f),1)),t.computeBoundingSphere(),t}var aM=Lf.map((i,t)=>{let e=or(!0,900+t*17,()=>{Cf(i.length,i.width,{covered:i.covered,cargo:!0})}),n=new Kn;for(let[s,r]of Object.entries(e.shapes)){if(!r.f.length||!ji[s])continue;let o=new Ne(Uc(r),ji[s]);o.castShadow=o.receiveShadow=!0,n.add(o)}return n.position.set(i.x,i.y,cr+.06),n.rotation.z=i.yaw,n.userData=i,er.add(n),n}),Iu=new oe({transparent:!0,depthWrite:!1,side:An,uniforms:{spots:{value:Nc},uTime:tr,uColor:{value:new Lt(14209734)},uAlpha:{value:.4}},vertexShader:`
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    uniform float uTime;
    void main() {
      vUv = uv;
      vec3 p = position;
      float h = uv.y;
      p.x += sin(uTime * 1.1 + h * 5.2) * 0.24 * h;
      p.z += cos(uTime * 0.9 + h * 4.4) * 0.18 * h;
      vec4 w = modelMatrix * vec4(p, 1.0);
      vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`
    uniform sampler2D spots; uniform float uTime, uAlpha; uniform vec3 uColor;
    varying vec2 vUv; varying vec3 vW; varying vec3 vN;
    void main() {
      float edgeX = smoothstep(0.0, 0.34, vUv.x) * smoothstep(1.0, 0.66, vUv.x);
      float edgeY = smoothstep(0.0, 0.20, vUv.y) * smoothstep(1.0, 0.38, vUv.y);
      vec4 n1 = texture2D(spots, vec2(vUv.x * 1.5, vUv.y * 1.2 - uTime * 0.22));
      vec4 n2 = texture2D(spots, vec2(vUv.x * 2.8 + 0.3, vUv.y * 2.4 - uTime * 0.38));
      float wisp = smoothstep(0.28, 0.78, n1.r * 0.6 + n2.g * 0.4);
      vec3 V = normalize(cameraPosition - vW);
      float graze = smoothstep(0.06, 0.42, abs(dot(normalize(vN), V)));
      float a = edgeX * edgeY * wisp * graze * uAlpha;
      if (a < 0.01) discard;
      gl_FragColor = vec4(uColor, a);
    }`}),Du=[];for(let[i,t,e,n]of Nf)for(let s=0;s<2;s++){let r=new gi(.82*n,3.8*n,4,14);r.translate(0,1.9*n,0),r.rotateY(s*Math.PI*.5+.4);let o=new Ne(r,Iu);o.position.copy(Ts(i,t,e)),We.add(o),Du.push(o)}var tp=()=>new de(ni?256:512,ni?256:512,{type:ie,minFilter:ne,magFilter:ne}),ep=tp(),np=tp(),Li=new sn,ip=new Kt,sp=new Kt,rp={value:new Lt(1451039)},op={value:new Lt(8162708)},ap={value:new Lt(16771010)},lp={value:1};function cp(i,t,e,n,s,r=!1){let o=new gi(i,t,1,1);o.rotateX(-Math.PI/2);let a=new oe({transparent:!1,uniforms:{tMirror:{value:n.texture},uMirrorMat:{value:s},spots:{value:Nc},uTime:tr,uDeep:rp,uSky:op,uSunDir:Dc,uSunCol:ap,uSunSpec:lp},vertexShader:`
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
        vec2 p = vW.xz * ${r?"0.32":"0.20"};
        float t = uTime * ${r?"0.07":"0.14"};
        vec2 n1 = (texture2D(spots, p * 1.1 + vec2(t, t * 0.42)).rg - 0.5);
        vec2 n2 = (texture2D(spots, p * 2.5 - vec2(t * 0.72, -t * 1.0)).rg - 0.5);
        vec2 rip = (n1 * 0.6 + n2 * 0.4) * ${r?"0.026":"0.052"};
        vec3 N = normalize(vec3(rip.x * 2.0, 1.0, rip.y * 2.0));
        vec3 V = normalize(cameraPosition - vW);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.08 + 0.86 * pow(1.0 - ndv, 3.3);
        vec2 uv = vRefl.xy / max(0.001, vRefl.w) + rip * 0.36;
        vec3 refl = texture2D(tMirror, clamp(uv, 0.004, 0.996)).rgb;
        vec3 body = uDeep * ${r?"vec3(0.88, 1.12, 0.90)":"vec3(1.04, 1.02, 0.92)"};
        vec3 col = mix(body, refl * 0.92 + uSky * 0.07, fresnel);
        vec3 H = normalize(uSunDir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 160.0) * 1.20 * uSunSpec;
        col += uSunCol * spec;
        gl_FragColor = vec4(col, 1.0);
      }`}),l=new Ne(o,a);return l.position.copy(e),We.add(l),l}var Lu=cp(230,15.6,Ts(0,-34,cr),ep,ip,!1),Nu=cp(19.5,22.5,Ts(-36,4.8,qn),np,sp,!0);function K0(i,t,e){Li.copy(Ye),Li.position.y=2*i-Ye.position.y;let n=new V(0,0,-1).applyQuaternion(Ye.quaternion);n.y=-n.y;let s=Li.position.clone().add(n),r=new V(0,1,0).applyQuaternion(Ye.quaternion);r.y=-r.y,Li.up.copy(r),Li.lookAt(s),Li.updateMatrixWorld(),Li.updateProjectionMatrix(),e.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Li.projectionMatrix).multiply(Li.matrixWorldInverse);let o=ve.getRenderTarget(),a=ve.toneMapping;ve.toneMapping=Rn,Lu.visible=!1,Nu.visible=!1;for(let l of Du)l.visible=!1;ve.setRenderTarget(t),ve.clear(),ve.render(We,Li),ve.setRenderTarget(o),ve.toneMapping=a,Lu.visible=!0,Nu.visible=!0;for(let l of Du)l.visible=!0}var on=new Vs(16771266,3.2);on.castShadow=!0;on.shadow.mapSize.setScalar(ni?1024:4096);on.shadow.camera.near=2;on.shadow.camera.far=210;on.shadow.camera.left=-64;on.shadow.camera.right=64;on.shadow.camera.top=64;on.shadow.camera.bottom=-64;on.shadow.bias=-5e-4;on.shadow.normalBias=.045;on.target.position.copy(Ts(0,4,0));We.add(on);We.add(on.target);var Pc=new Bo(12372434,4931634,.42);We.add(Pc);var hp=[];for(let i of Df){let t=new Go(i.color,0,i.dist,2);t.position.copy(Ts(...i.at)),t.userData={base:i.power,flicker:i.flicker,phase:(i.at[0]*1.7+i.at[1]*2.1)%6.28},We.add(t),hp.push(t)}var Ru={},lM=new Mc,up=new Wr(ve);up.compileEquirectangularShader();async function cM(i){if(!Ru[i]){let t=await lM.loadAsync(j0+`sky/${i}.bin`);t.mapping=zr,Ru[i]={back:t,env:up.fromEquirectangular(t).texture}}return Ru[i]}var Uu={day:{sky:"day",sun:[.56,.62,.54],sunCol:16771266,sunInt:3.35,hemiSky:12767444,hemiGround:5391668,hemiInt:.42,envInt:.78,backInt:.88,fog:12832456,fogD:.0044,exp:1.02,lamp:.24,glow:.95,paperGlow:.72,deep:1452066,wSky:8032914,spec:1.05,smokeAlpha:.22,smokeCol:14472906,rays:8e-4,bloom:.07,grade:{con:1.05,sat:.98,vig:.14}},evening:{sky:"evening",sun:[-.66,.28,-.58],sunCol:16754264,sunInt:2.55,hemiSky:9468802,hemiGround:3483676,hemiInt:.28,envInt:.48,backInt:.52,fog:6443084,fogD:.0068,exp:1.02,lamp:1.65,glow:2.8,paperGlow:1.45,deep:923414,wSky:6048326,spec:.95,smokeAlpha:.26,smokeCol:12100240,rays:.0032,bloom:.16,grade:{con:1.07,sat:1.02,vig:.2}},night:{sky:"evening",sun:[-.36,.58,-.66],sunCol:9351392,sunInt:.76,hemiSky:2767702,hemiGround:1053464,hemiInt:.22,envInt:.19,backInt:.045,fog:923170,fogD:.0115,exp:.98,lamp:3.1,glow:4.4,paperGlow:1.95,deep:396304,wSky:1846333,spec:.62,smokeAlpha:.24,smokeCol:7498856,rays:.0022,bloom:.24,grade:{con:1.1,sat:.92,vig:.28}}},Qi=new Sc(ve,new de(4,4,{type:ie,samples:ni?2:4}));Qi.addPass(new bc(We,Ye));var Ni=new da(We,Ye,4,4);Ni.updateGtaoMaterial({radius:.42,distanceExponent:1.5,thickness:.72,scale:1,samples:10});Ni.blendIntensity=.72;Ni.enabled=!ni;var hM=Ni._overrideVisibility.bind(Ni);Ni._overrideVisibility=()=>{hM(),We.traverse(i=>{i.isMesh&&i.visible&&(i===Lu||i===Nu||i.material?.transparent||i.material?.alphaTest>0)&&(i.visible=!1,Ni._visibilityCache.push(i))})};Qi.addPass(Ni);var Lc=Mn?new va(Ye,on,()=>Ni.normalRenderTarget.depthTexture):null;Lc&&Qi.addPass(Lc);var Ou=new Yr(new Ct(4,4),.1,.55,1.38);Qi.addPass(Ou);Qi.addPass(new Ec);var Ic=new qr({uniforms:{tDiffuse:{value:null},uCon:{value:1.05},uSat:{value:.98},uVig:{value:.14}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = (c.rgb - 0.5) * uCon + 0.5;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      float d = distance(vUv, vec2(0.5));
      col *= 1.0 - smoothstep(0.38, 0.92, d) * uVig;
      gl_FragColor = vec4(max(col, 0.0), c.a);
    }`});Qi.addPass(Ic);var Bu="day",fp=Uu.day;async function ku(i){let t=Uu[i]||Uu.day;Bu=i,fp=t;let e=await cM(t.sky);We.background=e.back,We.environment=e.env,We.environmentIntensity=t.envInt,We.backgroundIntensity=t.backInt,We.fog=new Ao(t.fog,t.fogD),Dc.value.set(...t.sun).normalize(),on.position.copy(Ts(0,4,0)).addScaledVector(Dc.value,95),on.color.setHex(t.sunCol),on.intensity=t.sunInt,Pc.color.setHex(t.hemiSky),Pc.groundColor.setHex(t.hemiGround),Pc.intensity=t.hemiInt,ve.toneMappingExposure=t.exp,rp.value.setHex(t.deep),op.value.setHex(t.wSky),ap.value.setHex(t.sunCol),lp.value=t.spec,ji.ember.emissiveIntensity=t.glow*1.1,ji.flame.emissiveIntensity=t.glow*1.35,ji.paperLit.emissiveIntensity=t.paperGlow,Iu.uniforms.uAlpha.value=t.smokeAlpha,Iu.uniforms.uColor.value.setHex(t.smokeCol),Lc&&(Lc.amount=t.rays||0),Ou.strength=t.bloom,Ic.uniforms.uCon.value=t.grade.con,Ic.uniforms.uSat.value=t.grade.sat,Ic.uniforms.uVig.value=t.grade.vig;let n=await Y0(i,We);n&&n(),zu()}function zu(){ve.shadowMap.needsUpdate=!0}function Gu(i,t){let e=Math.min(window.devicePixelRatio||1,ni?1.5:2);ve.setPixelRatio(e),ve.setSize(i,t,!1),Ye.aspect=i/t,Ye.updateProjectionMatrix(),Qi.setPixelRatio(e),Qi.setSize(i,t),Ni.setSize(Math.round(i*e),Math.round(t*e)),Ou.setSize(Math.round(i*e),Math.round(t*e))}function Fc(i){tr.value+=i;let t=fp.lamp;for(let e of hp){let n=1+Math.sin(tr.value*5.2+e.userData.phase)*e.userData.flicker+Math.sin(tr.value*11.7+e.userData.phase*1.7)*e.userData.flicker*.4;e.intensity=e.userData.base*t*n}for(let e of aM){let n=e.userData,s=tr.value*.9+n.phase;e.position.z=cr+.06+Math.sin(s)*.045,e.rotation.x=Math.sin(s*.8+1)*.022,e.rotation.y=Math.cos(s*.6)*.015}}function vi(){ve.info.reset(),(!ii||Ye.position.z>-15)&&K0(cr,ep,ip),(Ye.position.x<-12||Ye.position.y>16)&&K0(qn,np,sp),Qi.render()}function dp(){return Promise.all(Q0)}var Oc=()=>({calls:ve.info.render.calls,tris:ve.info.render.triangles});var pp=vf(),uM=new Set(["mud","ao","earthRoad"]),Qr=[],Vu={ms:0};function mp(i){let t=new Kn;t.tri=0;for(let[e,n]of Object.entries(i.shapes)){if(!n.f.length||!ji[e])continue;let s=new Ne(Uc(n),ji[e]);s.castShadow=!uM.has(e),s.receiveShadow=e!=="ao",s.name=e,t.add(s),t.tri+=n.f.length/3}for(let[e,n]of Object.entries(i.tiles)){if(!n.length)continue;let s=Uc(pp[e]),r=new Po(s,ji.tile,n.length),o=new Uint8Array(n.length*4),a=new Kt;n.forEach(({m:l,c,n:h},f)=>{a.set(l[0],l[3],l[6],l[9],l[1],l[4],l[7],l[10],l[2],l[5],l[8],l[11],0,0,0,1),r.setMatrixAt(f,a),o.set([c[0]*160,c[1]*160,c[2]*160,Qc([l[9],l[10],l[11]+.04],h)*255].map(u=>Math.min(255,u)),f*4)}),s.setAttribute("own",new Gs(o,4,!0)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),t.add(r),t.tri+=pp[e].f.length/3*n.length}return t}var Bc=i=>{i&&(er.remove(i),i.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}))};function fM(i){Bc(i.near),Bc(i.far),i.far=mp(or(!1,i.seed,i.make)),i.near=i.back?null:mp(or(!0,i.seed,i.make)),er.add(i.far),i.near&&(er.add(i.near),i.near.visible=!1)}function dM(){return[{name:"wharf",box:[-46,-50,46,-20],seed:101,make:Uf},{name:"gate",box:[-58,-24,58,-12],seed:201,make:Ff},{name:"avenue",box:[-9,-13,9,25],seed:301,make:Of},{name:"pagoda",box:[8,-12,46,23],seed:401,make:Bf},{name:"market",box:[-25,24,25,50],seed:501,make:kf},{name:"villa",box:[-52,-12,-8,23],seed:601,make:zf},{name:"perimeter",box:[-120,-100,120,110],seed:701,make:Gf,back:!0}]}async function gp(i,t){let e=performance.now(),n=dM();_f();for(let s of n)or(!1,s.seed,s.make);for(let[s,r]of n.entries()){let o=Qr.find(a=>a.name===r.name);o&&(Bc(o.near),Bc(o.far),Qr.splice(Qr.indexOf(o),1)),fM(r),Qr.push(r),i?.(s+1,n.length),await t?.()}Vu.ms=performance.now()-e,zu()}var pM=ni?15:Mn?22:18;function xp(i,t,e){for(let n of Qr)if(n.near){let[s,r,o,a]=n.box,l=Math.hypot(Math.max(s-i,0,i-o),Math.max(r-t,0,t-a),Math.max(0,e-12)),c=n.close;n.close=l<pM+(c?2:0),n.near.visible=n.close,n.far.visible=!n.close}}var _p=i=>{for(let t of Qr)t.near&&(t.near.visible=!i&&t.close,t.far.visible=i||!t.close)};var Ae=null,Es=null,zc=null,Gc=null,kc=null,nr=!1,Hu=[0,-30,2];function mM(i,t=2.5){let e=Math.floor(i.sampleRate*t),n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0),r=0;for(let o=0;o<e;o++){let a=Math.random()*2-1;r=(r+.04*a)/1.04,s[o]=r*3.2}return n}function vp(){if(!Ae||!nr||Ae.state!=="running")return;let i=Hu[0]-28,t=Hu[1]-4.5,e=Math.hypot(i,t),n=Math.max(.015,Math.min(.14,2.2/(e+14))),s=Ae.currentTime;for(let[r,o,a]of[[196,1,5.2],[394,.35,3.6],[587,.14,2.2]]){let l=Ae.createOscillator(),c=Ae.createGain();l.type="sine",l.frequency.setValueAtTime(r,s),c.gain.setValueAtTime(1e-4,s),c.gain.exponentialRampToValueAtTime(n*o,s+.04),c.gain.exponentialRampToValueAtTime(1e-4,s+a),l.connect(c).connect(Es),l.start(s),l.stop(s+a+.08)}}function Mp(){if(!Ae){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;Ae=new i,Es=Ae.createGain(),Es.gain.value=0,Es.connect(Ae.destination);let t=mM(Ae,3),e=Ae.createBufferSource();e.buffer=t,e.loop=!0;let n=Ae.createBiquadFilter();n.type="bandpass",n.frequency.value=340,n.Q.value=.8,zc=Ae.createGain(),zc.gain.value=.08,e.connect(n).connect(zc).connect(Es),e.start();let s=Ae.createBufferSource();s.buffer=t,s.loop=!0;let r=Ae.createBiquadFilter();r.type="bandpass",r.frequency.value=680,r.Q.value=1.6,Gc=Ae.createGain(),Gc.gain.value=.05,s.connect(r).connect(Gc).connect(Es),s.start(),document.addEventListener("visibilitychange",()=>{Ae&&(document.hidden?Ae.suspend():nr&&Ae.resume())})}return nr=!nr,nr?(Ae.resume(),Es.gain.setTargetAtTime(.55,Ae.currentTime,.25),vp(),kc=setInterval(vp,14e3)):(Es.gain.setTargetAtTime(0,Ae.currentTime,.2),kc&&(clearInterval(kc),kc=null)),nr}function yp(i,t,e){if(Hu=[i,t,e],!Ae||!nr)return;let n=Math.abs(t- -34),s=Math.hypot(i- -36,t-5),r=Math.max(Math.max(0,1-n/26),Math.max(0,1-s/20)*.7),o=Math.max(0,1-Math.hypot(i- -40,t-6)/24);zc.gain.setTargetAtTime(.03+r*.14,Ae.currentTime,.25),Gc.gain.setTargetAtTime(.035+o*.08,Ae.currentTime,.25)}var Vc=document.getElementById("say"),gM=document.getElementById("wait"),Wu=document.getElementById("hint"),xM=document.getElementById("count"),Sp=document.getElementById("why"),Tp=document.getElementById("places"),Hc=document.getElementById("pass"),Xu=document.getElementById("sound"),Wc=document.getElementById("stick"),wp=document.getElementById("knob"),ge=[...bi[0].at],ir=bi[0].yaw,eo=bi[0].pitch,Zu=0,bp=null,ju=!1;function qu(i,t){for(let[e,n,s,r]of Pf)if(i>=e&&i<=s&&t>=n&&t<=r)return!0;return!1}function Yu(i,t,e=.42){for(let[n,s,r,o]of If)if(i>=n-e&&i<=r+e&&t>=s-e&&t<=o+e)return!0;return!1}function ya(){Ye.position.copy(Ts(ge[0],ge[1],ge[2])),Ye.rotation.order="YXZ",Ye.rotation.y=-ir,Ye.rotation.x=eo,Ye.rotation.z=0,xp(ge[0],ge[1],ge[2]),yp(ge[0],ge[1],ge[2])}function _M(i){Wu.textContent=i||"",Wu.style.opacity=i?"1":"0",clearTimeout(bp),i&&!ii&&(bp=setTimeout(()=>{Wu.style.opacity="0"},6500))}function qc(i){let t=typeof i=="number"?i:bi.findIndex(n=>n.name.toLowerCase().includes(String(i).toLowerCase())),e=bi[t>=0?t:0];Zu=t>=0?t:0,ge=[...e.at],ir=e.yaw,eo=e.pitch,ya(),_M(e.hint),[...Tp.children].forEach((n,s)=>n.setAttribute("aria-pressed",s===Zu?"true":"false"))}bi.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i.name,e.setAttribute("aria-pressed",t===0?"true":"false"),e.onclick=()=>qc(t),Tp.append(e)});var Ep=[...document.querySelectorAll("[data-mood]")];async function Ap(i){Ep.forEach(t=>t.setAttribute("aria-pressed",t.dataset.mood===i?"true":"false")),await ku(i),ii&&vi()}Ep.forEach(i=>{i.onclick=()=>Ap(i.dataset.mood)});Mn&&(Hc.hidden=!1,Hc.onclick=()=>{Qs.value=Qs.value>.5?0:1,Hc.setAttribute("aria-pressed",Qs.value>.5?"true":"false"),Hc.textContent=`Pass 1+: ${Qs.value>.5?"on":"off"}`,ii&&vi()});Xu.onclick=()=>{let i=Mp();Xu.setAttribute("aria-pressed",i?"true":"false"),Xu.textContent=`Sound: ${i?"on":"off"}`};var si=new Set;window.addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||(si.add(i.code),i.key>="1"&&i.key<=String(bi.length)&&qc(Number(i.key)-1))});window.addEventListener("keyup",i=>si.delete(i.code));var Xc=null,$u=0,Ju=0,Sa=null,Ku=[0,0],ba=[0,0],to=ve.domElement;to.addEventListener("pointerdown",i=>{if(i.pointerType==="touch"&&i.clientX<window.innerWidth*.42&&Sa===null){Sa=i.pointerId,Ku=[i.clientX,i.clientY],ba=[0,0],Wc.style.left=`${i.clientX-48}px`,Wc.style.top=`${i.clientY-48}px`,wp.style.transform="translate(0,0)",Wc.hidden=!1,to.setPointerCapture(i.pointerId);return}Xc=i.pointerId,$u=i.clientX,Ju=i.clientY,to.setPointerCapture(i.pointerId)});to.addEventListener("pointermove",i=>{if(i.pointerId===Sa){let t=i.clientX-Ku[0],e=i.clientY-Ku[1],n=Math.hypot(t,e),s=36,r=n>s?s/n:1;ba=[t*r/s,e*r/s],wp.style.transform=`translate(${t*r}px,${e*r}px)`}else i.pointerId===Xc&&(ir+=(i.clientX-$u)*.0042,eo=Math.max(-1.25,Math.min(1.25,eo-(i.clientY-Ju)*.0038)),$u=i.clientX,Ju=i.clientY,ya(),ii&&vi())});var Rp=i=>{i.pointerId===Sa&&(Sa=null,ba=[0,0],Wc.hidden=!0),i.pointerId===Xc&&(Xc=null)};to.addEventListener("pointerup",Rp);to.addEventListener("pointercancel",Rp);function vM(i){let t=0,e=0;if((si.has("KeyW")||si.has("ArrowUp"))&&(t+=1),(si.has("KeyS")||si.has("ArrowDown"))&&(t-=1),(si.has("KeyD")||si.has("ArrowRight"))&&(e+=1),(si.has("KeyA")||si.has("ArrowLeft"))&&(e-=1),t-=ba[1],e+=ba[0],Math.abs(t)<.01&&Math.abs(e)<.01)return;let n=si.has("ShiftLeft")||si.has("ShiftRight")?9.5:4.8,s=Math.sin(ir),r=Math.cos(ir),o=(s*t+r*e)*n*i,a=(r*t-s*e)*n*i;if(ge[2]>6.5){ge[0]+=o*2.2,ge[1]+=a*2.2,ya();return}let l=ge[0]+o,c=ge[1]+a;qu(l,c)&&!Yu(l,c)?(ge[0]=l,ge[1]=c):qu(l,ge[1])&&!Yu(l,ge[1])?ge[0]=l:qu(ge[0],c)&&!Yu(ge[0],c)&&(ge[1]=c);let h=as(ge[0],ge[1])+1.72;ge[2]+=(h-ge[2])*Math.min(1,i*10),ya()}window.addEventListener("resize",()=>{Gu(window.innerWidth,window.innerHeight),ii&&ju&&vi()});window.trial={three:ve,scene:We,camera:Ye,PLACES:bi,ready:()=>ju,go:i=>{qc(i),ii&&vi()},pose:(i,t,e,n,s)=>{ge=[i,t,e],ir=n,eo=s,ya(),ii&&vi()},mood:i=>Ap(i),step:i=>Fc(i),draw:()=>vi(),onlyFar:i=>{_p(i),ii&&vi()},bake:(i=1)=>Eu(ve,We,i),info:()=>({mood:Bu,place:bi[Zu]?.name,pos:ge,yaw:ir,pitch:eo,buildMs:Math.round(Vu.ms),...Oc()}),work:Oc};async function MM(){try{if(Gu(window.innerWidth,window.innerHeight),Vc.textContent="Building ~450 CE Six Dynasties River Town\u2026",await gp((s,r)=>{Vc.textContent=`Building six-dynasties zones (${s}/${r})\u2026`},()=>new Promise(s=>setTimeout(s,0))),Vc.textContent="Loading textures & Jiangnan sky\u2026",await dp(),await ku("day"),qc(0),ju=!0,gM.hidden=!0,ii){Fc(.05),vi();return}let i=performance.now(),t=0,e=i,n=s=>{requestAnimationFrame(n);let r=Math.min(.05,(s-i)/1e3);if(i=s,vM(r),Fc(r),vi(),t++,s-e>750){let o=Oc();xM.textContent=`${Math.round(t*1e3/(s-e))} fps \xB7 ${o.calls} draws \xB7 ${(o.tris/1e3).toFixed(0)}k tris`,t=0,e=s}};requestAnimationFrame(n)}catch(i){console.error(i),Vc.textContent="Failed to start WebGL scene",Sp.textContent=String(i?.message||i),Sp.hidden=!1}}MM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
