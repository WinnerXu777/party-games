(()=>{var Mf=globalThis.fetch.bind(globalThis);function tm(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}globalThis.fetch=async(i,t)=>{let e=i instanceof Request?i.url:String(i);if(!/\.bin(\.gz)?$/.test(e))return Mf(i,t);let n=await Mf(e+".txt",t);return n.ok?new Response(tm((await n.text()).trim())):n};var Jf=0,Yh=1,Kf=2;var $s=1,jf=2,Gr=3,Cs=0,Ln=1,Qn=2,on=0,Vr=1,Zs=2,$h=3,Zh=4,Yl=5;var hi=100,Qf=101,td=102,ed=103,nd=104,Js=200,id=201,sd=202,rd=203,Jh=204,Kh=205,jo=206,od=207,Qo=208,ad=209,ld=210,cd=211,hd=212,ud=213,fd=214,Ml=0,yl=1,Sl=2,Dr=3,bl=4,wl=5,Tl=6,El=7,jh=0,dd=1,pd=2,Tn=0,ta=1,ea=2,na=3,ia=4,sa=5,Ks=6,ra=7;var Qh=300,js=301,Wr=302,Xr=303,$l=304,hn=1e3,oi=1001,Al=1002,Ie=1003,md=1004;var oa=1005;var ce=1006,Zl=1007;var Gn=1008;var En=1009,tu=1010,eu=1011,qr=1012,Jl=1013,Mi=1014,an=1015,ie=1016,Kl=1017,jl=1018,ls=1020,nu=35902,iu=35899,su=1021,ru=1022,Nn=1023,rs=1026,yi=1027,Ql=1028,tc=1029,Ps=1030,ec=1031;var nc=1033,aa=33776,la=33777,ca=33778,ha=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,ua=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,Mc=37815,yc=37816,Sc=37817,bc=37818,wc=37819,Tc=37820,Ec=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,fa=36285,Dc=36286;var Co=2300,Rl=2301,_l=2302,Oh=2303,kh=2400,Bh=2401,zh=2402;var gd=3200;var da=0,xd=1,ti="",He="srgb",Vs="srgb-linear",Po="linear",he="srgb";var vl=7680;var _d=519,vd=512,Md=513,yd=514,ou=515,Sd=516,bd=517,au=518,lu=519,wd=35044;var cu="300 es",ai=2e3,Lr=2001;function em(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=Nr("canvas");return i.style.display="block",i}var yf={},Ur=null;function hu(...i){let t="THREE."+i.shift();Ur?Ur("log",t,...i):console.log(t,...i)}function Ed(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Ed(i);let t="THREE."+i.shift();if(Ur)Ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Ed(i);let t="THREE."+i.shift();if(Ur)Ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gs(...i){let t=i.join(" ");t in yf||(yf[t]=!0,Bt(...i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rd={[Ml]:Ml,[Sl]:Tl,[bl]:bl,[Dr]:wl,[yl]:yl,[Tl]:Sl,[El]:El,[wl]:Dr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,Ao=Math.PI/180,Fr=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function uu(i,t){return(i%t+t)%t}function im(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sm(i,t,e){return i!==t?(e-i)/(t-i):0}function Ro(i,t,e){return(1-e)*i+e*t}function rm(i,t,e,n){return Ro(i,t,1-Math.exp(-e*n))}function om(i,t=1){return t-Math.abs(uu(i,t*2)-t)}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hm(i,t){return i+Math.random()*(t-i)}function um(i){return i*(.5-Math.random())}function fm(i){i!==void 0&&(Sf=i);let t=Sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(i){return i*Ao}function pm(i){return i*Fr}function mm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xm(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*f,a*u,l*c);break;case"YZY":i.set(a*u,l*h,a*f,l*c);break;case"ZXZ":i.set(a*f,a*u,l*h,l*c);break;case"XZX":i.set(l*h,a*g,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*g,l*c);break;case"ZYZ":i.set(a*g,a*p,l*h,l*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function du(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cd(i,t){if(t.constructor===Float32Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pd(i,t){if(t.constructor===Float32Array)return i;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lc={DEG2RAD:Ao,RAD2DEG:Fr,generateUUID:Yr,clamp:jt,euclideanModulo:uu,mapLinear:im,inverseLerp:sm,lerp:Ro,damp:rm,pingpong:om,smoothstep:am,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:fm,degToRad:dm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:fu,setQuaternionFromProperEuler:xm,normalize:Pd,denormalize:Cd},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Di=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||a!==u||c!==p||h!==g){let d=a*u+c*p+h*g+f*x;d<0&&(u=-u,p=-p,g=-g,x=-x,d=-d);let m=1-l;if(d<.9995){let M=Math.acos(d),S=Math.sin(M);m=Math.sin(m*M)/S,l=Math.sin(l*M)/S,a=a*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+x*l}else{a=a*m+u*l,c=c*m+p*l,h=h*m+g*l,f=f*m+x*l;let M=1/Math.sqrt(a*a+c*c+h*h+f*f);a*=M,c*=M,h*=M,f*=M}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=l*g+h*f+a*p-c*u,t[e+1]=a*g+h*u+c*f-l*p,t[e+2]=c*g+h*p+l*u-a*f,t[e+3]=h*g-l*f-a*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=a(n/2),p=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),f=2*(r*n-o*e);return this.x=e+a*c+o*f-l*h,this.y=n+a*h+l*c-r*f,this.z=s+a*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new H,bf=new Di,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],x=s[0],d=s[3],m=s[6],M=s[1],S=s[4],y=s[7],b=s[2],w=s[5],_=s[8];return r[0]=o*x+l*M+a*b,r[3]=o*d+l*S+a*w,r[6]=o*m+l*y+a*_,r[1]=c*x+h*M+f*b,r[4]=c*d+h*S+f*w,r[7]=c*m+h*y+f*_,r[2]=u*x+p*M+g*b,r[5]=u*d+p*S+g*w,r[8]=u*m+p*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=h*o-l*c,u=l*a-h*r,p=c*r-o*a,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*a)*x,t[5]=(s*r-l*e)*x,t[6]=p*x,t[7]=(n*a-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return Gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return Gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return Gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new Vt,wf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:wf,fromXYZ:Tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:he,toXYZ:wf,fromXYZ:Tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var Kt=_m();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Nr("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Mm=0,Mh=new H,rn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=ce,o=Gn,l=Nn,a=En,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Yr(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Qh;rn.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],f=a[8],u=a[1],p=a[5],g=a[9],x=a[2],d=a[6],m=a[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(p+1)/2,b=(m+1)/2,w=(h+u)/4,_=(f+x)/4,v=(g+d)/4;return S>y&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ce,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ge=class extends Pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Li=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Do=class extends ge{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Li(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,f,u,p,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,f,u,p,g,x,d)}set(t,e,n,s,r,o,l,a,c,h,f,u,p,g,x,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=l*h,x=l*f;e[0]=a*h,e[4]=-a*f,e[8]=c,e[1]=p+g*c,e[5]=u-x*c,e[9]=-l*a,e[2]=x-u*c,e[6]=g+p*c,e[10]=o*a}else if(t.order==="YXZ"){let u=a*h,p=a*f,g=c*h,x=c*f;e[0]=u+x*l,e[4]=g*l-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-l,e[2]=p*l-g,e[6]=x+u*l,e[10]=o*a}else if(t.order==="ZXY"){let u=a*h,p=a*f,g=c*h,x=c*f;e[0]=u-x*l,e[4]=-o*f,e[8]=g+p*l,e[1]=p+g*l,e[5]=o*h,e[9]=x-u*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=l*h,x=l*f;e[0]=a*h,e[4]=g*c-p,e[8]=u*c+x,e[1]=a*f,e[5]=x*c+u,e[9]=p*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let u=o*a,p=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=x-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*a,p=o*c,g=l*a,x=l*c;e[0]=a*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=l*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,Sm)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vs.crossVectors(n,Yn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vs.crossVectors(n,Yn)),vs.normalize(),Za.crossVectors(Yn,vs),s[0]=vs.x,s[4]=Za.x,s[8]=Yn.x,s[1]=vs.y,s[5]=Za.y,s[9]=Yn.y,s[2]=vs.z,s[6]=Za.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],M=n[3],S=n[7],y=n[11],b=n[15],w=s[0],_=s[4],v=s[8],A=s[12],T=s[1],C=s[5],D=s[9],L=s[13],P=s[2],U=s[6],O=s[10],B=s[14],Q=s[3],z=s[7],q=s[11],et=s[15];return r[0]=o*w+l*T+a*P+c*Q,r[4]=o*_+l*C+a*U+c*z,r[8]=o*v+l*D+a*O+c*q,r[12]=o*A+l*L+a*B+c*et,r[1]=h*w+f*T+u*P+p*Q,r[5]=h*_+f*C+u*U+p*z,r[9]=h*v+f*D+u*O+p*q,r[13]=h*A+f*L+u*B+p*et,r[2]=g*w+x*T+d*P+m*Q,r[6]=g*_+x*C+d*U+m*z,r[10]=g*v+x*D+d*O+m*q,r[14]=g*A+x*L+d*B+m*et,r[3]=M*w+S*T+y*P+b*Q,r[7]=M*_+S*C+y*U+b*z,r[11]=M*v+S*D+y*O+b*q,r[15]=M*A+S*L+y*B+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],x=t[7],d=t[11],m=t[15],M=a*p-c*u,S=l*p-c*f,y=l*u-a*f,b=o*p-c*h,w=o*u-a*h,_=o*f-l*h;return e*(x*M-d*S+m*y)-n*(g*M-d*b+m*w)+s*(g*S-x*b+m*_)-r*(g*y-x*w+d*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],x=t[13],d=t[14],m=t[15],M=e*l-n*o,S=e*a-s*o,y=e*c-r*o,b=n*a-s*l,w=n*c-r*l,_=s*c-r*a,v=h*x-f*g,A=h*d-u*g,T=h*m-p*g,C=f*d-u*x,D=f*m-p*x,L=u*m-p*d,P=M*L-S*D+y*C+b*T-w*A+_*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(l*L-a*D+c*C)*U,t[1]=(s*D-n*L-r*C)*U,t[2]=(x*_-d*w+m*b)*U,t[3]=(u*w-f*_-p*b)*U,t[4]=(a*T-o*L-c*A)*U,t[5]=(e*L-s*T+r*A)*U,t[6]=(d*y-g*_-m*S)*U,t[7]=(h*_-u*y+p*S)*U,t[8]=(o*D-l*T+c*v)*U,t[9]=(n*T-e*D-r*v)*U,t[10]=(g*w-x*y+m*M)*U,t[11]=(f*y-h*w-p*M)*U,t[12]=(l*A-o*C-a*v)*U,t[13]=(e*C-n*A+s*v)*U,t[14]=(x*S-g*b-d*M)*U,t[15]=(h*b-f*S+u*M)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,f=l+l,u=r*c,p=r*h,g=r*f,x=o*h,d=o*f,m=l*f,M=a*c,S=a*h,y=a*f,b=n.x,w=n.y,_=n.z;return s[0]=(1-(x+m))*b,s[1]=(p+y)*b,s[2]=(g-S)*b,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(u+m))*w,s[6]=(d+M)*w,s[7]=0,s[8]=(g+S)*_,s[9]=(d-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),l=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,h=1/l,f=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=ai,a=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,x;if(a)g=r/(o-r),x=o*r/(o-r);else if(l===ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=ai,a=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,x;if(a)g=1/(o-r),x=o/(o-r);else if(l===ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(l===Lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gr=new H,pi=new Jt,ym=new H(0,0,0),Sm=new H(1,1,1),vs=new H,Za=new H,Yn=new H,Ef=new Jt,Af=new Di,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Af.setFromEuler(this),this.setFromQuaternion(Af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,Rf=new H,xr=new Di,Ki=new Jt,Ja=new H,yo=new H,wm=new H,Tm=new Di,Cf=new H(1,0,0),Pf=new H(0,1,0),If=new H(0,0,1),Df={type:"added"},Em={type:"removed"},_r={type:"childadded",child:null},yh={type:"childremoved",child:null},wn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new os,n=new Di,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Vt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Cf,t)}rotateY(t){return this.rotateOnAxis(Pf,t)}rotateZ(t){return this.rotateOnAxis(If,t)}translateOnAxis(t,e){return Rf.copy(t).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cf,t)}translateY(t){return this.translateOnAxis(Pf,t)}translateZ(t){return this.translateOnAxis(If,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(yo,Ja,this.up):Ki.lookAt(Ja,yo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ki),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Df),_r.child=t,this.dispatchEvent(_r),_r.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Df),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let f=a[c];r(t.shapes,f)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new H(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Am={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Am)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function Sh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=uu(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sh(o,r,t+1/3),this.g=Sh(o,r,t),this.b=Sh(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Kt.workingToColorSpace(Sn.copy(this),t),Math.round(jt(Sn.r*255,0,255))*65536+Math.round(jt(Sn.g*255,0,255))*256+Math.round(jt(Sn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let f=o-l;switch(c=h<=.5?f/(o+l):f/(2-o-l),o){case n:a=(s-r)/f+(s<r?6:0);break;case s:a=(r-n)/f+2;break;case r:a=(n-s)/f+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=He){Kt.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(Ka);let n=Ro(Ms.h,Ka.h,e),s=Ro(Ms.s,Ka.s,e),r=Ro(Ms.l,Ka.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ut;Ut.NAMES=Id;var No=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new H,ji=new H,bh=new H,Qi=new H,vr=new H,Mr=new H,Lf=new H,wh=new H,Th=new H,Eh=new H,Ah=new De,Rh=new De,Ch=new De,ws=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),ji.subVectors(n,e),bh.subVectors(t,e);let o=mi.dot(mi),l=mi.dot(ji),a=mi.dot(bh),c=ji.dot(ji),h=ji.dot(bh),f=o*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*a-l*h)*u,g=(o*h-l*a)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,Qi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Qi.x),a.addScaledVector(o,Qi.y),a.addScaledVector(l,Qi.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(t,e),Rh.fromBufferAttribute(t,n),Ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Rh,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),ji.subVectors(t,e),mi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),mi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;vr.subVectors(s,n),Mr.subVectors(r,n),wh.subVectors(t,n);let a=vr.dot(wh),c=Mr.dot(wh);if(a<=0&&c<=0)return e.copy(n);Th.subVectors(t,s);let h=vr.dot(Th),f=Mr.dot(Th);if(h>=0&&f<=h)return e.copy(s);let u=a*f-h*c;if(u<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(vr,o);Eh.subVectors(t,r);let p=vr.dot(Eh),g=Mr.dot(Eh);if(g>=0&&p<=g)return e.copy(r);let x=p*c-a*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Mr,l);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Lf.subVectors(r,s),l=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Lf,l);let m=1/(d+x+u);return o=x*m,l=u*m,e.copy(n).addScaledVector(vr,o).addScaledVector(Mr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Qa.subVectors(this.max,So),yr.subVectors(t.a,So),Sr.subVectors(t.b,So),br.subVectors(t.c,So),ys.subVectors(Sr,yr),Ss.subVectors(br,Sr),ks.subVectors(yr,br);let e=[0,-ys.z,ys.y,0,-Ss.z,Ss.y,0,-ks.z,ks.y,ys.z,0,-ys.x,Ss.z,0,-Ss.x,ks.z,0,-ks.x,-ys.y,ys.x,0,-Ss.y,Ss.x,0,-ks.y,ks.x,0];return!Ph(e,yr,Sr,br,Qa)||(e=[1,0,0,0,1,0,0,0,1],!Ph(e,yr,Sr,br,Qa))?!1:(tl.crossVectors(ys,Ss),e=[tl.x,tl.y,tl.z],Ph(e,yr,Sr,br,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new H,new H,new H,new H,new H,new H,new H,new H],gi=new H,ja=new un,yr=new H,Sr=new H,br=new H,ys=new H,Ss=new H,ks=new H,So=new H,Qa=new H,tl=new H,Bs=new H;function Ph(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let l=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),a=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var is=Rm();function Rm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function Cm(i){Math.abs(i)>65504&&Bt("DataUtils.toHalfFloat(): Value out of range."),i=jt(i,-65504,65504),is.floatView[0]=i;let t=is.uint32View[0],e=t>>23&511;return is.baseTable[e]+((t&8388607)>>is.shiftTable[e])}function Pm(i){let t=i>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[t]+(i&1023)]+is.exponentTable[t],is.floatView[0]}var xi=class{static toHalfFloat(t){return Cm(t)}static fromHalfFloat(t){return Pm(t)}},Ye=new H,el=new It,Im=0,bn=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wd,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}};var Uo=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dn=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dm=new un,bo=new H,Ih=new H,_i=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Ih)),this.expandByPoint(bo.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lm=0,ri=new Jt,Dh=new wn,wr=new H,$n=new un,wo=new un,sn=new H,Hn=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(em(t)?Fo:Uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];wo.setFromBufferAttribute(l),this.morphTargetsRelative?(sn.addVectors($n.min,wo.min),$n.expandByPoint(sn),sn.addVectors($n.max,wo.max),$n.expandByPoint(sn)):($n.expandByPoint(wo.min),$n.expandByPoint(wo.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)sn.fromBufferAttribute(l,c),a&&(wr.fromBufferAttribute(t,c),sn.add(wr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new H,a[A]=new H;let h=new H,f=new H,u=new H,p=new It,g=new It,x=new It,d=new H,m=new H;function M(A,T,C){c[A]=c[T]=c[C]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),g.sub(p),x.sub(p);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(D),l[A].add(d),l[T].add(d),l[C].add(d),a[A].add(m),a[T].add(m),a[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,T=S.length;A<T;++A){let C=S[A],D=C.start,L=C.count;for(let P=D,U=D+L;P<U;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new H,b=new H,w=new H,_=new H;function v(A){w.fromBufferAttribute(s,A),_.copy(w);let T=l[A];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(_,T);let D=b.dot(a[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,D)}for(let A=0,T=n.count;A<T;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,l=new H,a=new H,c=new H,h=new H,f=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),x=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(a.length*h),p=0,g=0;for(let x=0,d=a.length;x<d;x++){l.isInterleavedBufferAttribute?p=a[x]*l.data.stride+l.offset:p=a[x]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new bn(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lh=new H,Nm=new H,Um=new Vt,Zn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lh.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Lh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),s=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fm=0,Ni=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Vr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Kh,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new H,Nh=new H,nl=new H,il=new H,Oo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nh.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),il.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nl),l=il.dot(this.direction),a=-il.dot(nl),c=il.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*a-l,u=o*l-a,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*l)+u*(o*f+u+2*a)+c}else u=r,f=Math.max(0,-(o*u+l)),p=-f*f+u*(u+2*a)+c;else u=-r,f=Math.max(0,-(o*u+l)),p=-f*f+u*(u+2*a)+c;else u<=-g?(f=Math.max(0,-(-o*r+l)),u=f>0?-r:Math.min(Math.max(-r,-a),r),p=-f*f+u*(u+2*a)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-a),r),p=u*(u+2*a)+c):(f=Math.max(0,-(o*r+l)),u=f>0?r:Math.min(Math.max(-r,-a),r),p=-f*f+u*(u+2*a)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+l)),p=-f*f+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nh).addScaledVector(nl,u),p}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(t.min.z-u.z)*f,a=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,a=(t.min.z-u.z)*f),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,x=e.y-o.y,d=e.z-o.z,m=n.x-o.x,M=n.y-o.y,S=n.z-o.z,y=Math.abs(a),b=Math.abs(c),w=Math.abs(h),_,v,A,T,C,D,L,P,U,O,B,Q;if(y>=b&&y>=w?(A=a,D=f,U=g,Q=m,a>=0?(_=c,v=h,T=u,C=p,L=x,P=d,O=M,B=S):(_=h,v=c,T=p,C=u,L=d,P=x,O=S,B=M)):b>=w?(A=c,D=u,U=x,Q=M,c>=0?(_=h,v=a,T=p,C=f,L=d,P=g,O=S,B=m):(_=a,v=h,T=f,C=p,L=g,P=d,O=m,B=S)):(A=h,D=p,U=d,Q=S,h>=0?(_=a,v=c,T=f,C=u,L=g,P=x,O=m,B=M):(_=c,v=a,T=u,C=f,L=x,P=g,O=M,B=m)),A===0)return null;let z=_/A,q=v/A,et=1/A,ft=T-z*D,Et=C-q*D,$=L-z*U,vt=P-q*U,wt=O-z*Q,Ct=B-q*Q,xt=wt*vt-Ct*$,Ot=ft*Ct-Et*wt,ve=$*Et-vt*ft;if(s){if(xt<0||Ot<0||ve<0)return null}else if((xt<0||Ot<0||ve<0)&&(xt>0||Ot>0||ve>0))return null;let kt=xt+Ot+ve;if(kt===0)return null;let ae=et*(xt*D+Ot*U+ve*Q);return(kt>0?ae<0:ae>0)?null:this.at(ae/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Br=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nf=new Jt,zs=new Oo,sl=new _i,Uf=new H,rl=new H,ol=new H,al=new H,Uh=new H,ll=new H,Ff=new H,cl=new H,Le=class extends wn{constructor(t=new Hn,e=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){ll.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],f=r[a];h!==0&&(Uh.fromBufferAttribute(f,t),o?ll.addScaledVector(Uh,h):ll.addScaledVector(Uh.sub(e),h))}e.add(ll)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(sl.containsPoint(zs.origin)===!1&&(zs.intersectSphere(sl,Uf)===null||zs.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let d=u[g],m=o[d.materialIndex],M=Math.max(d.start,p.start),S=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=M,b=S;y<b;y+=3){let w=l.getX(y),_=l.getX(y+1),v=l.getX(y+2);s=hl(this,m,t,n,c,h,f,w,_,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let M=l.getX(d),S=l.getX(d+1),y=l.getX(d+2);s=hl(this,o,t,n,c,h,f,M,S,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let d=u[g],m=o[d.materialIndex],M=Math.max(d.start,p.start),S=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let y=M,b=S;y<b;y+=3){let w=y,_=y+1,v=y+2;s=hl(this,m,t,n,c,h,f,w,_,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){let M=d,S=d+1,y=d+2;s=hl(this,o,t,n,c,h,f,M,S,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Om(i,t,e,n,s,r,o,l){let a;if(t.side===Ln?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Cs,l),a===null)return null;cl.copy(l),cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:i}}function hl(i,t,e,n,s,r,o,l,a,c){i.getVertexPosition(l,rl),i.getVertexPosition(a,ol),i.getVertexPosition(c,al);let h=Om(i,t,e,n,rl,ol,al,Ff);if(h){let f=new H;ws.getBarycoord(Ff,rl,ol,al,f),s&&(h.uv=ws.getInterpolatedAttribute(s,l,a,c,f,new It)),r&&(h.uv1=ws.getInterpolatedAttribute(r,l,a,c,f,new It)),o&&(h.normal=ws.getInterpolatedAttribute(o,l,a,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new H,materialIndex:0};ws.getNormal(rl,ol,al,u.normal),h.face=u,h.barycoord=f}return h}var Jn=class extends rn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Ie,h=Ie,f,u){super(null,o,l,a,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Jt,Of=new Jt,ul=[],kf=new un,km=new Jt,To=new Le,Eo=new _i,ko=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),kf.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Eo.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Of.multiplyMatrices(n,Tr),To.matrixWorld=Of,To.raycast(t,ul);for(let o=0,l=ul.length;o<l;o++){let a=ul[o];a.instanceId=r,a.object=this,e.push(a)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(s*this.count),s,this.count,Ql,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new _i,Bm=new It(.5,.5),fl=new H,Ui=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],x=r[9],d=r[10],m=r[11],M=r[12],S=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,m-g,b-M).normalize(),s[1].setComponents(c+o,p+h,m+g,b+M).normalize(),s[2].setComponents(c+l,p+f,m+x,b+S).normalize(),s[3].setComponents(c-l,p-f,m-x,b-S).normalize(),n)s[4].setComponents(a,u,d,y).normalize(),s[5].setComponents(c-a,p-u,m-d,b-y).normalize();else if(s[4].setComponents(c-a,p-u,m-d,b-y).normalize(),e===ai)s[5].setComponents(c+a,p+u,m+d,b+y).normalize();else if(e===Lr)s[5].setComponents(a,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Bm.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fl.x=s.normal.x>0?t.max.x:t.min.x,fl.y=s.normal.y>0?t.max.y:t.min.y,fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bf=new Jt,Il=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Bf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Dl=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zf=new Jt,Hh=new Oo,dl=new _i,pl=new H,Bo=class extends wn{constructor(t=new Hn,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;zf.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(zf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let d=c.getX(g);pl.fromBufferAttribute(f,d),Hf(pl,d,a,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,x=p;g<x;g++)pl.fromBufferAttribute(f,g),Hf(pl,g,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Hf(i,t,e,n,s,r,o){let l=Hh.distanceSqToPoint(i);if(l<e){let a=new H;Hh.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends rn{constructor(t=[],e=js,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends rn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends rn{constructor(t,e,n=Mi,s,r,o,l=Ie,a=Ie,c,h=rs,f=1){if(h!==rs&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ho=class extends vi{constructor(t,e=Mi,n=js,s,r,o=Ie,l=Ie,a,c=rs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Go=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zr=class i extends Hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Dn(c,3)),this.setAttribute("normal",new Dn(h,3)),this.setAttribute("uv",new Dn(f,2));function g(x,d,m,M,S,y,b,w,_,v,A){let T=y/_,C=b/v,D=y/2,L=b/2,P=w/2,U=_+1,O=v+1,B=0,Q=0,z=new H;for(let q=0;q<O;q++){let et=q*C-L;for(let ft=0;ft<U;ft++){let Et=ft*T-D;z[x]=Et*M,z[d]=et*S,z[m]=P,c.push(z.x,z.y,z.z),z[x]=0,z[d]=0,z[m]=w>0?1:-1,h.push(z.x,z.y,z.z),f.push(ft/_),f.push(1-q/v),B+=1}}for(let q=0;q<v;q++)for(let et=0;et<_;et++){let ft=u+et+U*q,Et=u+et+U*(q+1),$=u+(et+1)+U*(q+1),vt=u+(et+1)+U*q;a.push(ft,Et,vt),a.push(Et,$,vt),Q+=6}l.addGroup(p,Q,A),p+=Q,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kn=class i extends Hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,f=t/l,u=e/a,p=[],g=[],x=[],d=[];for(let m=0;m<h;m++){let M=m*u-o;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-M,0),x.push(0,0,1),d.push(S/l),d.push(1-m/a)}}for(let m=0;m<a;m++)for(let M=0;M<l;M++){let S=M+c*m,y=M+c*(m+1),b=M+1+c*(m+1),w=M+1+c*m;p.push(S,y,w),p.push(y,b,w)}this.setIndex(p),this.setAttribute("position",new Dn(g,3)),this.setAttribute("normal",new Dn(x,3)),this.setAttribute("uv",new Dn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var fn={clone:Qs,merge:An},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ne=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hr=class extends ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends Fi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Wo=class extends Ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Ll=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ml(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,l=2*e-n;break;case zh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,a=2*n-e;break;case zh:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,d=x*g,m=-u*d+2*u*x-u*g,M=(1+u)*d+(-1.5-2*u)*x+(-.5+u)*g+1,S=(-1-p)*d+(1.5+p)*x+.5*g,y=p*d-p*x;for(let b=0;b!==l;++b)r[b]=m*o[h+b]+M*o[c+b]+S*o[a+b]+y*o[f+b];return r}},Fl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=o[c+u]*f+o[a+u]*h;return r}},Ol=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kl=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),x=1-g;for(let d=0;d!==l;++d)r[d]=o[c+d]*x+o[a+d]*g;return r}let u=l*2,p=t-1;for(let g=0;g!==l;++g){let x=o[c+g],d=o[a+g],m=p*u+g*2,M=f[m],S=f[m+1],y=t*u+g*2,b=h[y],w=h[y+1],_=Wm(n,e,M,b,s);r[g]=Dd(_,x,S,w,d)}return r}};function Dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Dd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Vm(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ml(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ml(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ml(this.settings)&&(Wf(this.settings.inTangents,t),Wf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ht("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Ht("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&nm(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let f=l*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[p+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let f=l*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Rl;var Es=class extends jn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Co;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="color";var zl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="number";var Hl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Di.slerpFlat(r,0,o,c-l,o,c,a);return r}},Xo=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};Xo.prototype.ValueTypeName="quaternion";Xo.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends jn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Co;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="vector";var Ir={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Xf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Xf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new Vl,Rs=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},Gh=class extends Error{constructor(t,e){super(t),this.response=e}},Wl=class extends Rs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ir.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ns[t]!==void 0){ns[t].push({onLoad:e,onProgress:n,onError:s});return}ns[t]=[],ns[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ns[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,x=0,d=new ReadableStream({start(m){M();function M(){f.read().then(({done:S,value:y})=>{if(S)m.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,_=h.length;w<_;w++){let v=h[w];v.onProgress&&v.onProgress(b)}m.enqueue(y),M()}},S=>{m.error(S)})}}});return new Response(d)}else throw new Gh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(l),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ir.add(`file:${t}`,c);let h=ns[t];delete ns[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ns[t];if(h===void 0)throw this.manager.itemError(t),c;delete ns[t];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,Xl=class extends Rs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ir.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ar.get(o);f===void 0&&(f=[],Ar.set(o,f)),f.push({onLoad:e,onError:s})}return o}let l=Nr("img");function a(){h(),e&&e(this);let f=Ar.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}Ar.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ir.remove(`image:${t}`);let u=Ar.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(f)}Ar.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ir.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var qo=class extends Rs{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Jn,l=new Wl(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(a){let c;try{c=r.parse(a)}catch(h){s!==void 0?s(h):Ht(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new Jn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:oi,t.wrapT=e.wrapT!==void 0?e.wrapT:oi,t.magFilter=e.magFilter!==void 0?e.magFilter:ce,t.minFilter=e.minFilter!==void 0?e.minFilter:ce,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Gn),e.mipmapCount===1&&(t.minFilter=ce),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Yo=class extends Rs{constructor(t){super(t)}load(t,e,n,s){let r=new rn,o=new Xl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},qs=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Fh=new Jt,qf=new H,Yf=new H,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(qf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gl=new H,xl=new Di,Pi=new H,Zo=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,xl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(gl,xl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,xl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new H,$f=new It,Zf=new It,cn=class extends Zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,$f,Zf),e.subVectors(Zf,$f)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vh=class extends $o{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Jo=class extends qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},as=class extends Zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends $o{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rr=-90,Cr=1,Oi=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new cn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new cn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let l=new cn(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let a=new cn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let c=new cn(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ql=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ko=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xm(){this._document.hidden===!1&&this.reset()}var mu="\\[\\]\\.:\\/",qm=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",Ym="[^"+mu.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",gu),Zm=/(WCOD+)?/.source.replace("WCOD",Ym),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),jm=new RegExp("^"+$m+Zm+Jm+Km+"$"),Qm=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Xh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function xu(i,t,e,n){let s=tg(n);switch(e){case su:return i*t;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Ps:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case ua:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tg(i){switch(i){case En:case tu:return{byteLength:1,components:1};case qr:case eu:case ie:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case Mi:case Jl:case an:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function e0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ng(i){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(a,u),i.bufferData(a,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,a,c){let h=a.array,f=a.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(i.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,t1=`uniform sampler2D dfgLUT;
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
}`,e1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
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
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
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
#endif`,v1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T1=`#ifdef USE_NORMALMAP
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
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H1=`float getShadowMask() {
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
}`,G1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:og,alphatest_fragment:ag,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:hg,batching_pars_vertex:ug,batching_vertex:fg,begin_vertex:dg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:xg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:yg,color_fragment:Sg,color_pars_fragment:bg,color_pars_vertex:wg,color_vertex:Tg,common:Eg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Rg,displacementmap_vertex:Cg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Ig,colorspace_fragment:Dg,colorspace_pars_fragment:Lg,envmap_fragment:Ng,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Fg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:$g,envmap_vertex:kg,fog_vertex:Bg,fog_pars_vertex:zg,fog_fragment:Hg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Kg,lights_phong_pars_fragment:jg,lights_physical_fragment:Qg,lights_physical_pars_fragment:t1,lights_fragment_begin:e1,lights_fragment_maps:n1,lights_fragment_end:i1,lightprobes_pars_fragment:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:o1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:l1,map_fragment:c1,map_pars_fragment:h1,map_particle_fragment:u1,map_particle_pars_fragment:f1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:x1,morphtarget_pars_vertex:_1,morphtarget_vertex:v1,normal_fragment_begin:M1,normal_fragment_maps:y1,normal_pars_fragment:S1,normal_pars_vertex:b1,normal_vertex:w1,normalmap_pars_fragment:T1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:A1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:C1,opaque_fragment:P1,packing:I1,premultiplied_alpha_fragment:D1,project_vertex:L1,dithering_fragment:N1,dithering_pars_fragment:U1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:B1,shadowmap_vertex:z1,shadowmask_pars_fragment:H1,skinbase_vertex:G1,skinning_pars_vertex:V1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:q1,specularmap_pars_fragment:Y1,tonemapping_fragment:$1,tonemapping_pars_fragment:Z1,transmission_fragment:J1,transmission_pars_fragment:K1,uv_pars_fragment:j1,uv_pars_vertex:Q1,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distance_vert:hx,distance_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:_x,meshlambert_frag:vx,meshmatcap_vert:Mx,meshmatcap_frag:yx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ex,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Ix,shadow_vert:Dx,shadow_frag:Lx,sprite_vert:Nx,sprite_frag:Ux},yt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Bi={basic:{uniforms:An([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:An([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:An([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:An([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:An([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:An([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:An([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:An([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:An([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:An([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:An([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:An([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:An([yt.lights,yt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Bi.physical={uniforms:An([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Nc={r:0,b:0,g:0},Fx=new Jt,n0=new Vt;n0.set(-1,0,0,0,1,0,0,0,1);function Ox(i,t,e,n,s,r){let o=new Ut(0),l=s===!0?0:1,a,c,h=null,f=0,u=null;function p(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let y=M.backgroundBlurriness>0;S=t.get(S,y)}return S}function g(M){let S=!1,y=p(M);y===null?d(o,l):y&&y.isColor&&(d(y,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,S){let y=p(S);y&&y.isCubeTexture?(c===void 0&&(c=new Le(new zr(1,1,1),new ne({name:"BackgroundCubeMaterial",uniforms:Qs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n0),c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==he,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new Le(new Kn(2,2),new ne({name:"BackgroundMaterial",uniforms:Qs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Kt.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),a.layers.enableAll(),M.unshift(a,a.geometry,a.material,0,0,null))}function d(M,S){M.getRGB(Nc,pu(i)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:g,addToRenderList:x,dispose:m}}function kx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(C,D,L,P,U){let O=!1,B=f(C,P,L,D);r!==B&&(r=B,c(r.object)),O=p(C,P,L,U),O&&g(C,P,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(C,D,L,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function a(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,D,L,P){let U=P.wireframe===!0,O=n[D.id];O===void 0&&(O={},n[D.id]=O);let B=C.isInstancedMesh===!0?C.id:0,Q=O[B];Q===void 0&&(Q={},O[B]=Q);let z=Q[L.id];z===void 0&&(z={},Q[L.id]=z);let q=z[U];return q===void 0&&(q=u(a()),z[U]=q),q}function u(C){let D=[],L=[],P=[];for(let U=0;U<e;U++)D[U]=0,L[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,D,L,P){let U=r.attributes,O=D.attributes,B=0,Q=L.getAttributes();for(let z in Q)if(Q[z].location>=0){let et=U[z],ft=O[z];if(ft===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(C,D,L,P){let U={},O=D.attributes,B=0,Q=L.getAttributes();for(let z in Q)if(Q[z].location>=0){let et=O[z];et===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(et=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(et=C.instanceColor));let ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),U[z]=ft,B++}r.attributes=U,r.attributesNum=B,r.index=P}function x(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function d(C){m(C,0)}function m(C,D){let L=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;L[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),U[C]!==D&&(i.vertexAttribDivisor(C,D),U[C]=D)}function M(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,P=D.length;L<P;L++)D[L]!==C[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function S(C,D,L,P,U,O,B){B===!0?i.vertexAttribIPointer(C,D,L,U,O):i.vertexAttribPointer(C,D,L,P,U,O)}function y(C,D,L,P){x();let U=P.attributes,O=L.getAttributes(),B=D.defaultAttributeValues;for(let Q in O){let z=O[Q];if(z.location>=0){let q=U[Q];if(q===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let et=q.normalized,ft=q.itemSize,Et=t.get(q);if(Et===void 0)continue;let $=Et.buffer,vt=Et.type,wt=Et.bytesPerElement,Ct=vt===i.INT||vt===i.UNSIGNED_INT||q.gpuType===Jl;if(q.isInterleavedBufferAttribute){let xt=q.data,Ot=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ve=q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let kt=0;kt<z.locationSize;kt++)m(z.location+kt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<z.locationSize;kt++)d(z.location+kt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let kt=0;kt<z.locationSize;kt++)S(z.location+kt,ft/z.locationSize,vt,et,Ot*wt,(ve+ft/z.locationSize*kt)*wt,Ct)}else{if(q.isInstancedBufferAttribute){for(let xt=0;xt<z.locationSize;xt++)m(z.location+xt,q.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xt=0;xt<z.locationSize;xt++)d(z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<z.locationSize;xt++)S(z.location+xt,ft/z.locationSize,vt,et,ft*wt,ft/z.locationSize*xt*wt,Ct)}}else if(B!==void 0){let et=B[Q];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(z.location,et);break;case 3:i.vertexAttrib3fv(z.location,et);break;case 4:i.vertexAttrib4fv(z.location,et);break;default:i.vertexAttrib1fv(z.location,et)}}}}M()}function b(){A();for(let C in n){let D=n[C];for(let L in D){let P=D[L];for(let U in P){let O=P[U];for(let B in O)h(O[B].object),delete O[B];delete P[U]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let P=D[L];for(let U in P){let O=P[U];for(let B in O)h(O[B].object),delete O[B];delete P[U]}}delete n[C.id]}function _(C){for(let D in n){let L=n[D];for(let P in L){let U=L[P];if(U[C.id]===void 0)continue;let O=U[C.id];for(let B in O)h(O[B].object),delete O[B];delete U[C.id]}}}function v(C){for(let D in n){let L=n[D],P=C.isInstancedMesh===!0?C.id:0,U=L[P];if(U!==void 0){for(let O in U){let B=U[O];for(let Q in B)h(B[Q].object),delete B[Q];delete U[O]}delete L[P],Object.keys(L).length===0&&delete n[D]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:M}}function Bx(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let v=_===ie&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==En&&_!==an&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:b,samples:w}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,l=new Vt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let M=r?0:n,S=M*4,y=m.clippingState||null;a.value=y,y=h(g,u,S,p);for(let b=0;b!==S;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=a.value,g!==!0||d===null){let m=p+x*4,M=u.matrixWorldInverse;l.getNormalMatrix(M),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,y=p;S!==x;++S,y+=4)o.copy(f[S]).applyMatrix4(M,l),o.normal.toArray(d,y),d[y+3]=o.constant}a.value=d,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var cs=class extends ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zr(5,5,5),r=new ne({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:on});r.uniforms.tEquirect.value=e;let o=new Le(s,r),l=e.minFilter;return e.minFilter===Gn&&(e.minFilter=ce),new Oi(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Nd=256,Gx=3,Vx=20,i0=256,s0=16,Wx=3,Xx=new H,qx=new Ut,Zr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oi(1,10,null),this._boxMesh=new Le(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Xx}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,u=a.autoClearColor,p=a.autoClearDepth,g=a.autoClearStencil,x=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(t.background=a.getClearColor(qx));let d=new Oi(n,s,h);return d.position.copy(l),d.update(a,t),a.autoClear=f,a.autoClearColor=u,a.autoClearDepth=p,a.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,fu(t))}_fromTexture(t,e){t.mapping===js||t.mapping===Wr?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ud(t,!1,!1),n=Math.log2(t)-Gx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ud(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===js||t.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=$x());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/s0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(i0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ud(i,t,e){return new cs(i,{minFilter:Gn,generateMipmaps:t,type:ie,colorSpace:Vs,depthBuffer:e})}function ga(i,t,e){return new ne({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ln,blending:on,depthTest:!1,depthWrite:!1})}function Yx(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function $x(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s0}},`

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
	`)}function Zx(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vx}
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
	`)}function Fd(){return ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Od(){return ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Xr||p===$l)if(t.has(u)){let g=t.get(u).texture;return l(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new cs(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),l(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Xr||p===$l,x=p===js||p===Wr;if(g||x){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Zr(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let M=u.image;return g&&M&&M.height>0||x&&M&&a(M)?(n===null&&(n=new Zr(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function l(u,p){return p===Xr?u.mapping=js:p===$l&&(u.mapping=Wr),u}function a(u){let p=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Kx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gs("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){a(g.target)}function a(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],i.ARRAY_BUFFER)}function f(g){let x=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let M=x!==null?x.array.length:d.array.length/3-1,S=d.count>=65535?Fo:Uo,y=new S(Math.ceil(M/3)*6,1),b=y.array;if(x!==null){let _=x.array;m=x.version;for(let v=0,A=0;v<M;v+=3){let T=_[v+0],C=_[v+1],D=_[v+2];b[A++]=T,b[A++]=C,b[A++]=C,b[A++]=D,b[A++]=D,b[A++]=T}}else{m=d.version;for(let _=0,v=0;_<M;_+=3){let A=_+0,T=_+1,C=_+2;b[v++]=A,b[v++]=T,b[v++]=T,b[v++]=C,b[v++]=C,b[v++]=A}}y.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,y)}function u(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();x!==void 0&&a(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Qx(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let d=0;d<p;d++)x+=u[d];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new De;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let A=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=l.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*b*4*f),_=new Io(w,y,b,f);_.type=an,_.needsUpdate=!0;let v=S*4;for(let T=0;T<f;T++){let C=d[T],D=m[T],L=M[T],P=y*b*4*T;for(let U=0;U<C.count;U++){let O=U*v;p===!0&&(s.fromBufferAttribute(C,U),w[P+O+0]=s.x,w[P+O+1]=s.y,w[P+O+2]=s.z,w[P+O+3]=0),g===!0&&(s.fromBufferAttribute(D,U),w[P+O+4]=s.x,w[P+O+5]=s.y,w[P+O+6]=s.z,w[P+O+7]=0),x===!0&&(s.fromBufferAttribute(L,U),w[P+O+8]=s.x,w[P+O+9]=s.y,w[P+O+10]=s.z,w[P+O+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new It(y,b)},n.set(l,u),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var i_={[ta]:"LINEAR_TONE_MAPPING",[ea]:"REINHARD_TONE_MAPPING",[na]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[Ks]:"AGX_TONE_MAPPING",[ra]:"NEUTRAL_TONE_MAPPING",[sa]:"CUSTOM_TONE_MAPPING"};function s_(i,t,e,n,s,r){let o=new ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Hn;h.setAttribute("position",new Dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dn([0,2,0,0,2,0],2));let f=new Hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Le(h,f),p=new as(-1,1,1,-1,0,1),g=null,x=null,d=!1,m,M=null,S=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),l!==null&&l.setSize(b,w),a!==null&&a.setSize(b,w);for(let _=0;_<S.length;_++){let v=S[_];v.setSize&&v.setSize(b,w)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,_=o.height;S.length>0&&l===null&&(l=new ge(w,_,{type:ie,depthBuffer:!1,stencilBuffer:!1}),a=new ge(w,_,{type:ie,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&S.some(A=>A.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new vi(w,_),r===!0&&(c.format=yi,c.type=ls)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let A=0;A<S.length;A++){let T=S[A];T.setSize&&T.setSize(w,_),v&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(d||b.toneMapping===Tn&&S.length===0)return!1;if(M=w,w!==null){let _=w.width,v=w.height;(o.width!==_||o.height!==v)&&this.setSize(_,v)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Tn,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=m,d=!0;let _=o,v=l;for(let A=0;A<S.length;A++){let T=S[A];T.enabled!==!1&&(T.render(b,v,_,w),T.needsSwap!==!1&&(_=v,v=v===l?a:l))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,f.defines={},Kt.getTransfer(g)===he&&(f.defines.SRGB_TRANSFER="");let A=i_[x];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(M),b.render(u,p),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h.dispose(),f.dispose()}}var r0=new rn,o0=new vi(1,1),a0=new Ho(1),l0=new Io,c0=new Li,h0=new zo,kd=[],Bd=[],zd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oc(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),je(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),je(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),je(e,n)}}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function kc(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kc(o0):r=r0,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||c0,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kc(a0):r=h0,e.setTextureCube(t||r,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||l0,s)}function w_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}function T_(i,t){i.uniform1fv(this.addr,t)}function E_(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function A_(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function R_(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P_(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D_(i,t){i.uniform1iv(this.addr,t)}function L_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function B_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kc(o0):o=r0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function H_(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||c0,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kc(a0):o=h0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function V_(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||l0,r[o])}function W_(i){switch(i){case 5126:return T_;case 35664:return E_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return D_;case 35667:case 35671:return L_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return k_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}var Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},Su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},_u=/(\w+)(\])?(\[|\.)?/g;function Vd(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for(_u.lastIndex=0;;){let r=_u.exec(n),o=_u.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Vd(e,c===void 0?new Mu(l,i,t):new yu(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Su(l),Vd(e,f)),e=f}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);X_(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q_=37297,Y_=0;function $_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Xd=new Vt;function Z_(i){Kt._getMatrix(Xd,Kt.workingColorSpace,i);let t=`mat3( ${Xd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$_(i.getShaderSource(t),l)}else return r}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[ta]:"Linear",[ea]:"Reinhard",[na]:"Cineon",[ia]:"ACESFilmic",[Ks]:"AgX",[ra]:"Neutral",[sa]:"Custom"};function j_(i,t){let e=K_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new H;function Q_(){Kt.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function ma(i){return i!==""}function Yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(iv,sv)}function sv(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bu(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(rv,ov)}function ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[$s]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function lv(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[Wr]:"ENVMAP_MODE_REFRACTION"};function hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[jh]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=lv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hv(e),f=fv(e),u=tv(e),p=ev(r),g=s.createProgram(),x,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(x=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Tn?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),o=bu(o),o=Yd(o,e),o=$d(o,e),l=bu(l),l=Yd(l,e),l=$d(l,e),o=Zd(o),l=Zd(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=m+x+o,S=m+d+l,y=Wd(s,s.VERTEX_SHADER,M),b=Wd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(b)||"",P=C.trim(),U=D.trim(),O=L.trim(),B=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,b);else{let z=qd(s,y,"vertex"),q=qd(s,b,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+z+`
`+q)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(Q=!1);Q&&(T.diagnostics={runnable:B,programLog:P,vertexShader:{log:U,prefix:x},fragmentShader:{log:O,prefix:d}})}s.deleteShader(y),s.deleteShader(b),_=new $r(s,g),v=nv(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,q_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var pv=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tu(t),e.set(t,n)),n}},Tu=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(i){return i===Ps||i===ua||i===fa}function gv(i,t,e,n,s,r){let o=new Lo,l=new wu,a=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return a.add(_),_===0?"uv":`uv${_}`}function g(_,v,A,T,C,D){let L=T.fog,P=C.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||U,O),Q=u[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=q!==void 0?q.length:0,ft=0;P.morphAttributes.position!==void 0&&(ft=1),P.morphAttributes.normal!==void 0&&(ft=2),P.morphAttributes.color!==void 0&&(ft=3);let Et,$,vt,wt;if(Q){let St=Bi[Q];Et=St.vertexShader,$=St.fragmentShader}else{Et=_.vertexShader,$=_.fragmentShader;let St=l.getVertexShaderStage(_),Me=l.getFragmentShaderStage(_);l.update(_,St,Me),vt=St.id,wt=Me.id}let Ct=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ot=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,kt=!!_.map,ae=!!_.matcap,de=!!B,$t=de&&B.isPMREMTexture===!0,We=!!_.aoMap,Fe=!!_.lightMap,tn=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,zn=!!_.displacementMap,ze=!!_.emissiveMap,mn=!!_.metalnessMap,gn=!!_.roughnessMap,xn=_.anisotropy>0,k=_.clearcoat>0,_n=_.diffuseRoughness>0,Se=_.dispersion>0,be=_.retroreflectivity>0,pt=_.iridescence>0,Re=_.sheen>0,Lt=_.transmission>0,zt=xn&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,E=k&&!!_.clearcoatNormalMap,G=k&&!!_.clearcoatRoughnessMap,it=_n&&!!_.diffuseRoughnessMap,nt=pt&&!!_.iridescenceMap,ot=pt&&!!_.iridescenceThicknessMap,ht=Re&&!!_.sheenColorMap,Z=Re&&!!_.sheenRoughnessMap,K=!!_.specularMap,at=!!_.specularColorMap,N=!!_.specularIntensityMap,tt=Lt&&!!_.transmissionMap,J=Lt&&!!_.thicknessMap,gt=!!_.gradientMap,ct=!!_.alphaMap,mt=_.alphaTest>0,Nt=!!_.alphaHash,Zt=!!_.extensions,st=Tn;_.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=i.toneMapping);let Ft=$t?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Yt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:$,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&C.instanceColor!==null,instancingMorph:Ot&&C.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:ae,envMap:de,envMapMode:de&&B.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ft.length-1:null,envMapSize:$t?Ft[0].width:null,aoMap:We,lightMap:Fe,bumpMap:tn,normalMap:Te,displacementMap:zn,emissiveMap:ze,normalMapObjectSpace:Te&&_.normalMapType===xd,normalMapTangentSpace:Te&&_.normalMapType===da,packedNormalMap:Te&&_.normalMapType===da&&mv(_.normalMap.format),metalnessMap:mn,roughnessMap:gn,anisotropy:xn,anisotropyMap:zt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:_n,diffuseRoughnessMap:it,dispersion:Se,retroreflection:be,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:ot,sheen:Re,sheenColorMap:ht,sheenRoughnessMap:Z,specularMap:K,specularColorMap:at,specularIntensityMap:N,transmission:Lt,transmissionMap:tt,thicknessMap:J,gradientMap:gt,opaque:_.transparent===!1&&_.blending===Vr&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:Nt,combine:_.combine,mapUv:kt&&p(_.map.channel),aoMapUv:We&&p(_.aoMap.channel),lightMapUv:Fe&&p(_.lightMap.channel),bumpMapUv:tn&&p(_.bumpMap.channel),normalMapUv:Te&&p(_.normalMap.channel),displacementMapUv:zn&&p(_.displacementMap.channel),emissiveMapUv:ze&&p(_.emissiveMap.channel),metalnessMapUv:mn&&p(_.metalnessMap.channel),roughnessMapUv:gn&&p(_.roughnessMap.channel),anisotropyMapUv:zt&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:K&&p(_.specularMap.channel),specularColorMapUv:at&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:tt&&p(_.transmissionMap.channel),thicknessMapUv:J&&p(_.thicknessMap.channel),alphaMapUv:ct&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Te||xn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(kt||ct),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:D.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===he,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===he,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qn,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function x(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)v.push(A),v.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(d(v,_),m(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function d(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let v=u[_.type],A;if(v){let T=Bi[v];A=fn.clone(T.uniforms)}else A=_.uniforms;return A}function S(_,v){let A=h.get(v);return A!==void 0?++A.usedTimes:(A=new dv(i,v,_,s),c.push(A),h.set(v,A)),A}function y(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){l.remove(_)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function xv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,g,x,d,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:d,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=d,M.group=m),t++,M}function a(u,p,g,x,d,m,M){M.reversedDepth===!0&&(d=-d);let S=l(u,p,g,x,d,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,p,g,x,d,m){let M=l(u,p,g,x,d,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(p||Kd),s.length>1&&s.sort(p||Kd)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:h}}function vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jd,i.set(n,[o])):s>=r.length?(o=new jd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ut};break;case"SpotLight":e={position:new H,direction:new H,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sv=0;function bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wv(i){let t=new Mv,e=yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Jt,o=new Jt;function l(c){let h=0,f=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,M=0,S=0,y=0,b=0,w=0,_=0,v=0,A=0,T=0;c.sort(bv);for(let D=0,L=c.length;D<L;D++){let P=c[D],U=P.color,O=P.intensity,B=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ps?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*O,f+=U.g*O,u+=U.b*O;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],O);T++}else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,et=e.get(P);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=Q;let ft=q.getViewportCount();for(let Et=0;Et<ft;Et++)n.sunShadowMatrix[x+Et]=q.getMatrix(Et),n.sunShadowCascade[x+Et]=q._cascadeData[Et];x+=ft,g++}n.sun[p]=z,p++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,et=e.get(P);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=z,d++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(U).multiplyScalar(O),z.distance=B,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[M]=z;let q=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[M]=q.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=Q,_++}M++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(U).multiplyScalar(O),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=z,S++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let q=P.shadow,et=e.get(P);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=z,m++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(O),z.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[y]=z,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==v||C.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=d,n.spot.length=M,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=M,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=v,C.numLightProbes=T,n.version=Sv++)}function a(c,h){let f=0,u=0,p=0,g=0,x=0,d=0,m=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let y=c[M];if(y.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let b=n.hemi[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}}}return{setup:l,setupView:a,state:n}}function Qd(i){let t=new wv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function a(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Qd(i),t.set(s,[l])):r>=o.length?(l=new Qd(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Rv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Cv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],t0=new Jt,pa=new H,vu=new H;function Pv(i,t,e){let n=new Ui,s=new It,r=new It,o=new De,l=new Ll,a=new Nl,c={},h=e.maxTextureSize,f={[Cs]:Ln,[Ln]:Cs,[Qn]:Qn},u=new ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Ev,fragmentShader:Av}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Hn;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let m=this.type;this.render=function(w,_,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===jf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(on),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=w.length;P<U;P++){let O=w[P],B=O.shadow;if(B===void 0){Bt("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Q=B.getFrameExtents();s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Gr){if(O.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ge(s.x,s.y,{format:Ps,type:ie,minFilter:ce,magFilter:ce,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new vi(s.x,s.y,an),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=rs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie}else O.isPointLight?(B.map=new cs(s.x),B.map.depthTexture=new Ho(s.x,Mi)):(B.map=new ge(s.x,s.y),B.map.depthTexture=new vi(s.x,s.y,Mi)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=rs,this.type===$s?(B.map.depthTexture.compareFunction=z?au:ou,B.map.depthTexture.minFilter=ce,B.map.depthTexture.magFilter=ce):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ie,B.map.depthTexture.magFilter=Ie);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,v);let et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let ft=0;ft<q;ft++){let Et=B.getCamera(ft);if(O.isPointLight){let $=B.camera,vt=B.matrix,wt=O.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),pa.setFromMatrixPosition(O.matrixWorld),$.position.copy(pa),vu.copy($.position),vu.add(Rv[ft]),$.up.copy(Cv[ft]),$.lookAt(vu),$.updateMatrixWorld(),vt.makeTranslation(-pa.x,-pa.y,-pa.z),t0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(t0,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(ft);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),D.viewport(o)}n=B.getFrustum(ft),y(_,v,Et,O,et,this.type)}B.isPointLightShadow!==!0&&this.type===Gr&&M(B,v),B.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(A,T,C)};function M(w,_){let v=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ge(s.x,s.y,{format:Ps,type:ie}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,v,u,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,v,p,x,null)}function S(w,_,v,A){let T=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=v.isPointLight===!0?a:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=T.uuid,L=_.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let U=P[L];U===void 0&&(U=T.clone(),P[L]=U,_.addEventListener("dispose",b)),T=U}if(T.visible=_.visible,T.wireframe=_.wireframe,A===Gr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=v}return T}function y(w,_,v,A,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Gr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let P=t.update(w),U=w.material;if(Array.isArray(U)){let O=P.groups;for(let B=0,Q=O.length;B<Q;B++){let z=O[B],q=U[z.materialIndex];if(q&&q.visible){let et=S(w,q,A,C);w.onBeforeShadow(i,w,_,v,P,et,z),i.renderBufferDirect(v,null,P,et,w,z),w.onAfterShadow(i,w,_,v,P,et,z)}}}else if(U.visible){let O=S(w,U,A,C);w.onBeforeShadow(i,w,_,v,P,O,null),i.renderBufferDirect(v,null,P,O,w,null),w.onAfterShadow(i,w,_,v,P,O,null)}}let L=w.children;for(let P=0,U=L.length;P<U;P++)y(L[P],_,v,A,T,C)}function b(w){w.target.removeEventListener("dispose",b);for(let v in c){let A=c[v],T=w.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Iv(i,t){function e(){let N=!1,tt=new De,J=null,gt=new De(0,0,0,0);return{setMask:function(ct){J!==ct&&!N&&(i.colorMask(ct,ct,ct,ct),J=ct)},setLocked:function(ct){N=ct},setClear:function(ct,mt,Nt,Zt,st){st===!0&&(ct*=Zt,mt*=Zt,Nt*=Zt),tt.set(ct,mt,Nt,Zt),gt.equals(tt)===!1&&(i.clearColor(ct,mt,Nt,Zt),gt.copy(tt))},reset:function(){N=!1,J=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,J=null,gt=null,ct=null;return{setReversed:function(mt){if(tt!==mt){let Nt=t.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),tt=mt;let Zt=ct;ct=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(mt){mt?xt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(mt){J!==mt&&!N&&(i.depthMask(mt),J=mt)},setFunc:function(mt){if(tt&&(mt=Rd[mt]),gt!==mt){switch(mt){case Ml:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=mt}},setLocked:function(mt){N=mt},setClear:function(mt){ct!==mt&&(ct=mt,tt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){N=!1,J=null,gt=null,ct=null,tt=!1}}}function s(){let N=!1,tt=null,J=null,gt=null,ct=null,mt=null,Nt=null,Zt=null,st=null;return{setTest:function(Ft){N||(Ft?xt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Ft){tt!==Ft&&!N&&(i.stencilMask(Ft),tt=Ft)},setFunc:function(Ft,Yt,St){(J!==Ft||gt!==Yt||ct!==St)&&(i.stencilFunc(Ft,Yt,St),J=Ft,gt=Yt,ct=St)},setOp:function(Ft,Yt,St){(mt!==Ft||Nt!==Yt||Zt!==St)&&(i.stencilOp(Ft,Yt,St),mt=Ft,Nt=Yt,Zt=St)},setLocked:function(Ft){N=Ft},setClear:function(Ft){st!==Ft&&(i.clearStencil(Ft),st=Ft)},reset:function(){N=!1,tt=null,J=null,gt=null,ct=null,mt=null,Nt=null,Zt=null,st=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],x=null,d=!1,m=null,M=null,S=null,y=null,b=null,w=null,_=null,v=new Ut(0,0,0),A=0,T=!1,C=null,D=null,L=null,P=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Q>=2);let q=null,et={},ft=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),$=new De().fromArray(ft),vt=new De().fromArray(Et);function wt(N,tt,J,gt){let ct=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<J;Nt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(tt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return mt}let Ct={};Ct[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),xt(i.DEPTH_TEST),o.setFunc(Dr),tn(!1),Te(Yh),xt(i.CULL_FACE),We(on);function xt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ve(N,tt){return u[N]!==tt?(i.bindFramebuffer(N,tt),u[N]=tt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function kt(N,tt){let J=g,gt=!1;if(N){J=p.get(tt),J===void 0&&(J=[],p.set(tt,J));let ct=N.textures;if(J.length!==ct.length||J[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Nt=ct.length;mt<Nt;mt++)J[mt]=i.COLOR_ATTACHMENT0+mt;J.length=ct.length,gt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,gt=!0);gt&&i.drawBuffers(J)}function ae(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let de={[hi]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};de[ed]=i.MIN,de[nd]=i.MAX;let $t={[Js]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[Qo]:i.DST_COLOR,[jo]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function We(N,tt,J,gt,ct,mt,Nt,Zt,st,Ft){if(N===on){d===!0&&(Ot(i.BLEND),d=!1);return}if(d===!1&&(xt(i.BLEND),d=!0),N!==Yl){if(N!==m||Ft!==T){if((M!==hi||b!==hi)&&(i.blendEquation(i.FUNC_ADD),M=hi,b=hi),Ft)switch(N){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",N);break}else switch(N){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $h:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",N);break}S=null,y=null,w=null,_=null,v.set(0,0,0),A=0,m=N,T=Ft}return}ct=ct||tt,mt=mt||J,Nt=Nt||gt,(tt!==M||ct!==b)&&(i.blendEquationSeparate(de[tt],de[ct]),M=tt,b=ct),(J!==S||gt!==y||mt!==w||Nt!==_)&&(i.blendFuncSeparate($t[J],$t[gt],$t[mt],$t[Nt]),S=J,y=gt,w=mt,_=Nt),(Zt.equals(v)===!1||st!==A)&&(i.blendColor(Zt.r,Zt.g,Zt.b,st),v.copy(Zt),A=st),m=N,T=!1}function Fe(N,tt){N.side===Qn?Ot(i.CULL_FACE):xt(i.CULL_FACE);let J=N.side===Ln;tt&&(J=!J),tn(J),N.blending===Vr&&N.transparent===!1?We(on):We(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;l.setTest(gt),gt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ze(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function tn(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function Te(N){N!==Jf?(xt(i.CULL_FACE),N!==D&&(N===Yh?i.cullFace(i.BACK):N===Kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),D=N}function zn(N){N!==L&&(B&&i.lineWidth(N),L=N)}function ze(N,tt,J){N?(xt(i.POLYGON_OFFSET_FILL),(P!==tt||U!==J)&&(P=tt,U=J,o.getReversed()&&(tt=-tt,J=-J),i.polygonOffset(tt,J))):Ot(i.POLYGON_OFFSET_FILL)}function mn(N){N?xt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function gn(N){N===void 0&&(N=i.TEXTURE0+O-1),q!==N&&(i.activeTexture(N),q=N)}function xn(N,tt,J){J===void 0&&(q===null?J=i.TEXTURE0+O-1:J=q);let gt=et[J];gt===void 0&&(gt={type:void 0,texture:void 0},et[J]=gt),(gt.type!==N||gt.texture!==tt)&&(q!==J&&(i.activeTexture(J),q=J),i.bindTexture(N,tt||Ct[N]),gt.type=N,gt.texture=tt)}function k(){let N=et[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _n(){try{i.compressedTexImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function be(){try{i.texSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function pt(){try{i.texSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function zt(){try{i.texStorage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function I(){try{i.texStorage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function it(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function nt(N,tt){f[N]!==tt&&(i.pixelStorei(N,tt),f[N]=tt)}function ot(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function ht(N){vt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function Z(N,tt){let J=c.get(tt);J===void 0&&(J=new WeakMap,c.set(tt,J));let gt=J.get(N);gt===void 0&&(gt=i.getUniformBlockIndex(tt,N.name),i.uniformBlockBinding(tt,gt,gt),J.set(N,gt))}function K(N,tt,J){let ct=c.get(tt).get(N);a[ct]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,J),a[ct]=J)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,et={},u={},a={},p=new WeakMap,g=[],x=null,d=!1,m=null,M=null,S=null,y=null,b=null,w=null,_=null,v=new Ut(0,0,0),A=0,T=!1,C=null,D=null,L=null,P=null,U=null,$.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:xt,disable:Ot,bindFramebuffer:ve,drawBuffers:kt,useProgram:ae,setBlending:We,setMaterial:Fe,setFlipSided:tn,setCullFace:Te,setLineWidth:zn,setPolygonOffset:ze,setScissorTest:mn,activeTexture:gn,bindTexture:xn,unbindTexture:k,compressedTexImage2D:_n,compressedTexImage3D:Se,texImage2D:E,texImage3D:G,pixelStorei:nt,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:K,texStorage2D:zt,texStorage3D:I,texSubImage2D:be,texSubImage3D:pt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Lt,scissor:ot,viewport:ht,reset:at}}function Dv(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return d?new OffscreenCanvas(I,E):Nr("canvas")}function M(I,E,G){let it=1,nt=zt(I);if((nt.width>G||nt.height>G)&&(it=G/Math.max(nt.width,nt.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ot=Math.floor(it*nt.width),ht=Math.floor(it*nt.height);u===void 0&&(u=m(ot,ht));let Z=E?m(ot,ht):u;return Z.width=ot,Z.height=ht,Z.getContext("2d").drawImage(I,0,0,ot,ht),Bt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ot+"x"+ht+")."),Z}else return"data"in I&&Bt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function S(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,E,G,it,nt,ot=!1){if(I!==null){if(i[I]!==void 0)return i[I];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ht;it&&(ht=t.get("EXT_texture_norm16"),ht||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&ht&&(Z=ht.R16_EXT),G===i.SHORT&&ht&&(Z=ht.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&ht&&(Z=ht.RG16_EXT),G===i.SHORT&&ht&&(Z=ht.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGB16_EXT),G===i.SHORT&&ht&&(Z=ht.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let K=ot?Po:Kt.getTransfer(nt);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=K===he?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ht&&(Z=ht.RGBA16_EXT),G===i.SHORT&&ht&&(Z=ht.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(I,E){let G;return I?E===null||E===Mi||E===ls?G=i.DEPTH24_STENCIL8:E===an?G=i.DEPTH32F_STENCIL8:E===qr&&(G=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mi||E===ls?G=i.DEPTH_COMPONENT24:E===an?G=i.DEPTH_COMPONENT32F:E===qr&&(G=i.DEPTH_COMPONENT16),G}function v(I,E){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ie&&I.minFilter!==ce?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),x.register(I,E,E)}function T(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function C(I){L(I.target)}function D(I){P(I.target)}function L(I){I.removeEventListener("dispose",C),T(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function P(I){I.removeEventListener("dispose",D),T(I),Q(I)}function U(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):L(E))}g.clear(),f.clear()}function O(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,it=p.get(G);if(it){let nt=it[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(I),Object.keys(it).length===0&&p.delete(G)}n.remove(I)}function B(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,it=p.get(G);delete it[E.__cacheKey],o.memory.textures--}function Q(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let ot=0;ot<E.__webglFramebuffer[nt].length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[nt][ot]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=I.textures;for(let nt=0,ot=it.length;nt<ot;nt++){let ht=n.get(it[nt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(it[nt])}n.remove(I)}let z=0;function q(){z=0}function et(){return z}function ft(I){z=I}function Et(){let I=z;return I>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function $(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function vt(I,E){let G=n.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let it=I.image;if(it===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function wt(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Fe(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Ct(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Fe(G,I,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function xt(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){tn(G,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Ot={[hn]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},ve={[Ie]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[oa]:i.NEAREST_MIPMAP_LINEAR,[ce]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},kt={[vd]:i.NEVER,[lu]:i.ALWAYS,[Md]:i.LESS,[ou]:i.LEQUAL,[yd]:i.EQUAL,[au]:i.GEQUAL,[Sd]:i.GREATER,[bd]:i.NOTEQUAL};function ae(I,E){if(E.type===an&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ce||E.magFilter===Zl||E.magFilter===oa||E.magFilter===Gn||E.minFilter===ce||E.minFilter===Zl||E.minFilter===oa||E.minFilter===Gn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ot[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ot[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ot[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ve[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ie||E.minFilter!==oa&&E.minFilter!==Gn||E.type===an&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function de(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),A(E));let it=E.source,nt=p.get(it);nt===void 0&&(nt={},p.set(it,nt));let ot=$(E);if(ot!==I.__cacheKey){nt[ot]===void 0&&(nt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[ot].usedTimes++;let ht=nt[I.__cacheKey];ht!==void 0&&(nt[I.__cacheKey].usedTimes--,ht.usedTimes===0&&B(E)),I.__cacheKey=ot,I.__webglTexture=nt[ot].texture}return G}function $t(I,E,G){return Math.floor(Math.floor(I/G)/E)}function We(I,E,G,it){let ot=I.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,it,E.data);else{ot.sort((N,tt)=>N.start-tt.start);let ht=0;for(let N=1;N<ot.length;N++){let tt=ot[ht],J=ot[N],gt=tt.start+tt.count,ct=$t(J.start,E.width,4),mt=$t(tt.start,E.width,4);J.start<=gt+1&&ct===mt&&$t(J.start+J.count-1,E.width,4)===ct?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++ht,ot[ht]=J)}ot.length=ht+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,tt=ot.length;N<tt;N++){let J=ot[N],gt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),mt=gt%E.width,Nt=Math.floor(gt/E.width),Zt=ct,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,mt,Nt,Zt,st,G,it,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Fe(I,E,G){let it=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=i.TEXTURE_3D);let nt=de(I,E),ot=E.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+G);let ht=n.get(ot);if(ot.version!==ht.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Ft=E.colorSpace===ti?null:Kt.getPrimaries(E.colorSpace),Yt=E.colorSpace===ti||st===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=M(E.image,!1,s.maxTextureSize);K=Lt(E,K);let at=r.convert(E.format,E.colorSpace),N=r.convert(E.type),tt=w(E.internalFormat,at,N,E.normalized,E.colorSpace,E.isVideoTexture);ae(it,E);let J,gt=E.mipmaps,ct=E.isVideoTexture!==!0,mt=ht.__version===void 0||nt===!0,Nt=ot.dataReady,Zt=v(E,K);if(E.isDepthTexture)tt=_(E.format===yi,E.type),mt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,tt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,tt,K.width,K.height,0,at,N,null));else if(E.isDataTexture)if(gt.length>0){ct&&mt&&e.texStorage2D(i.TEXTURE_2D,Zt,tt,gt[0].width,gt[0].height);for(let st=0,Ft=gt.length;st<Ft;st++)J=gt[st],ct?Nt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,at,N,J.data):e.texImage2D(i.TEXTURE_2D,st,tt,J.width,J.height,0,at,N,J.data);E.generateMipmaps=!1}else ct?(mt&&e.texStorage2D(i.TEXTURE_2D,Zt,tt,K.width,K.height),Nt&&We(E,K,at,N)):e.texImage2D(i.TEXTURE_2D,0,tt,K.width,K.height,0,at,N,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,tt,gt[0].width,gt[0].height,K.depth);for(let st=0,Ft=gt.length;st<Ft;st++)if(J=gt[st],E.format!==Nn)if(at!==null)if(ct){if(Nt)if(E.layerUpdates.size>0){let Yt=xu(J.width,J.height,E.format,E.type);for(let St of E.layerUpdates){let Me=J.data.subarray(St*Yt/J.data.BYTES_PER_ELEMENT,(St+1)*Yt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,St,J.width,J.height,1,at,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,at,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,tt,J.width,J.height,K.depth,0,J.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,K.depth,at,N,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,tt,J.width,J.height,K.depth,0,at,N,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ct&&mt&&e.texStorage2D(i.TEXTURE_2D,Zt,tt,gt[0].width,gt[0].height);for(let st=0,Ft=gt.length;st<Ft;st++)J=gt[st],E.format!==Nn?at!==null?ct?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,at,J.data):e.compressedTexImage2D(i.TEXTURE_2D,st,tt,J.width,J.height,0,J.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Nt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,at,N,J.data):e.texImage2D(i.TEXTURE_2D,st,tt,J.width,J.height,0,at,N,J.data)}else if(E.isDataArrayTexture)if(ct){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,tt,K.width,K.height,K.depth),Nt)if(E.layerUpdates.size>0){let st=xu(K.width,K.height,E.format,E.type);for(let Ft of E.layerUpdates){let Yt=K.data.subarray(Ft*st/K.data.BYTES_PER_ELEMENT,(Ft+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,K.width,K.height,1,at,N,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,N,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,K.width,K.height,K.depth,0,at,N,K.data);else if(E.isData3DTexture)ct?(mt&&e.texStorage3D(i.TEXTURE_3D,Zt,tt,K.width,K.height,K.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,N,K.data)):e.texImage3D(i.TEXTURE_3D,0,tt,K.width,K.height,K.depth,0,at,N,K.data);else if(E.isFramebufferTexture){if(mt)if(ct)e.texStorage2D(i.TEXTURE_2D,Zt,tt,K.width,K.height);else{let st=K.width,Ft=K.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,tt,st,Ft,0,at,N,null),st>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),f.add(E),st.onpaint=Ft=>{let Yt=Ft.changedElements;for(let St of f)Yt.includes(St.image)&&(St.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Yt=i.RGBA,St=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,St,Me,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ct&&mt){let st=zt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,tt,st.width,st.height)}for(let st=0,Ft=gt.length;st<Ft;st++)J=gt[st],ct?Nt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,at,N,J):e.texImage2D(i.TEXTURE_2D,st,tt,at,N,J);E.generateMipmaps=!1}else if(ct){if(mt){let st=zt(K);e.texStorage2D(i.TEXTURE_2D,Zt,tt,st.width,st.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,N,K)}else e.texImage2D(i.TEXTURE_2D,0,tt,at,N,K);S(E)&&E.mipmapsAutoUpdate===!0&&y(it),ht.__version=ot.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function tn(I,E,G){if(E.image.length!==6)return;let it=de(I,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ot=n.get(nt);if(nt.version!==ot.__version||it===!0){e.activeTexture(i.TEXTURE0+G);let ht=Kt.getPrimaries(Kt.workingColorSpace),Z=E.colorSpace===ti?null:Kt.getPrimaries(E.colorSpace),K=E.colorSpace===ti||ht===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,tt=[];for(let St=0;St<6;St++)!at&&!N?tt[St]=M(E.image[St],!0,s.maxCubemapSize):tt[St]=N?E.image[St].image:E.image[St],tt[St]=Lt(E,tt[St]);let J=tt[0],gt=r.convert(E.format,E.colorSpace),ct=r.convert(E.type),mt=w(E.internalFormat,gt,ct,E.normalized,E.colorSpace),Nt=E.isVideoTexture!==!0,Zt=ot.__version===void 0||it===!0,st=nt.dataReady,Ft=v(E,J);ae(i.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(mt=_(E.format===yi,E.type),Zt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,J.width,J.height,0,gt,ct,null)}else if(at){Nt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,mt,J.width,J.height);for(let St=0;St<6;St++){Yt=tt[St].mipmaps;for(let Me=0;Me<Yt.length;Me++){let en=Yt[Me];E.format!==Nn?gt!==null?Nt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me,0,0,en.width,en.height,gt,en.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me,mt,en.width,en.height,0,en.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me,0,0,en.width,en.height,gt,ct,en.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me,mt,en.width,en.height,0,gt,ct,en.data)}}}else{if(Yt=E.mipmaps,Nt&&Zt){Yt.length>0&&Ft++;let St=zt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,mt,St.width,St.height)}for(let St=0;St<6;St++)if(N){Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,tt[St].width,tt[St].height,gt,ct,tt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,tt[St].width,tt[St].height,0,gt,ct,tt[St].data);for(let Me=0;Me<Yt.length;Me++){let xs=Yt[Me].image[St].image;Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me+1,0,0,xs.width,xs.height,gt,ct,xs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me+1,mt,xs.width,xs.height,0,gt,ct,xs.data)}}else{Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,gt,ct,tt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,gt,ct,tt[St]);for(let Me=0;Me<Yt.length;Me++){let en=Yt[Me];Nt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me+1,0,0,gt,ct,en.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Me+1,mt,gt,ct,en.image[St])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=nt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Te(I,E,G,it,nt,ot){let ht=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),K=w(G.internalFormat,ht,Z,G.normalized,G.colorSpace),at=n.get(E),N=n.get(G);if(N.__renderTarget=E,!at.__hasExternalTextures){let tt=Math.max(1,E.width>>ot),J=Math.max(1,E.height>>ot);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ot,K,tt,J,E.depth,0,ht,Z,null):e.texImage2D(nt,ot,K,tt,J,0,ht,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,nt,N.__webglTexture,0,be(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,nt,N.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zn(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let it=E.depthTexture,nt=it&&it.isDepthTexture?it.type:null,ot=_(E.stencilBuffer,nt),ht=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),ot,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ot,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,I)}else{let it=E.textures;for(let nt=0;nt<it.length;nt++){let ot=it[nt],ht=r.convert(ot.format,ot.colorSpace),Z=r.convert(ot.type),K=w(ot.internalFormat,ht,Z,ot.normalized,ot.colorSpace);pt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(E),K,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(I,E,G){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let ot=it?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||ot.width!==E.width||ot.height!==E.height)&&(ot.width=E.width,ot.height=E.height,E.depthTexture.needsUpdate=!0),it?xt(E.depthTexture,0):vt(E.depthTexture,0);let ht=nt.__webglTexture,Z=be(E),K=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,at=E.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===rs)pt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,ht,0);else if(E.depthTexture.format===yi)pt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,ht,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",nt)};it.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=it}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)ze(E.__webglFramebuffer[it],I,it);else I.texture.mipmaps.length>0?ze(E.__webglFramebuffer[0],I,0):ze(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=i.createRenderbuffer(),zn(E.__webglDepthbuffer[it],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),zn(E.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(I,E,G){let it=n.get(I);E!==void 0&&Te(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&mn(I)}function xn(I){let E=I.texture,G=n.get(I),it=n.get(E);I.addEventListener("dispose",D),A(I);let nt=I.textures,ot=I.isWebGLCubeRenderTarget===!0,ht=nt.length>1;if(ht||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=E.version,o.memory.textures++),ot){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[Z][K]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)for(let Z=0,K=nt.length;Z<K;Z++){let at=n.get(nt[Z]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&pt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<nt.length;Z++){let K=nt[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let at=r.convert(K.format,K.colorSpace),N=r.convert(K.type),tt=w(K.internalFormat,at,N,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),J=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),zn(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ae(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Te(G.__webglFramebuffer[Z][K],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Te(G.__webglFramebuffer[Z],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Z=0,K=nt.length;Z<K;Z++){let at=nt[Z],N=n.get(at),tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),ae(tt,at),Te(G.__webglFramebuffer,I,at,i.COLOR_ATTACHMENT0+Z,tt,0),S(at)&&y(tt)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,it.__webglTexture),ae(Z,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Te(G.__webglFramebuffer[K],I,E,i.COLOR_ATTACHMENT0,Z,K);else Te(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Z,0);S(E)?y(Z):E.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&mn(I)}function k(I){let E=I.textures;for(let G=0,it=E.length;G<it;G++){let nt=E[G];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let ot=b(I),ht=n.get(nt).__webglTexture;e.bindTexture(ot,ht),y(ot),e.unbindTexture()}}}let _n=[];function Se(I){if(I.samples>0){if(pt(I)===!1){let E=I.textures,G=I.width,it=I.height,nt=i.COLOR_BUFFER_BIT,ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(I),Z=E.length>1;if(Z)for(let at=0;at<E.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let at=0;at<E.length;at++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let N=n.get(E[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,it,0,0,G,it,nt,i.NEAREST),a===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+at),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_n.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<E.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ht.__webglColorRenderbuffer[at]);let N=n.get(E[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&a){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Lt(I,E){let G=I.colorSpace,it=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Vs&&G!==ti&&(Kt.getTransfer(G)===he?(it!==Nn||nt!==En)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",G)),E}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=q,this.getTextureUnits=et,this.setTextureUnits=ft,this.setTexture2D=vt,this.setTexture2DArray=wt,this.setTexture3D=Ct,this.setTextureCube=xt,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=pt,this.dispose=U}function Lv(i,t){function e(n,s=ti){let r,o=Kt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===ie)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===Nn)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===ua||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===Mc||n===yc||n===Sc||n===bc||n===wc||n===Tc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===fa||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ne({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,f=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",d=new Eu,m={},M=e.getContextAttributes(),S=null,y=null,b=[],w=[],_=new It,v=null,A=null,T=new cn;T.viewport=new De;let C=new cn;C.viewport=new De;let D=[T,C],L=new ql,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let vt=b[$];return vt===void 0&&(vt=new kr,b[$]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function($){let vt=b[$];return vt===void 0&&(vt=new kr,b[$]=vt),vt.getGripSpace()},this.getHand=function($){let vt=b[$];return vt===void 0&&(vt=new kr,b[$]=vt),vt.getHandSpace()};function O($){let vt=w.indexOf($.inputSource);if(vt===-1)return;let wt=b[vt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<b.length;$++){let vt=w[$];vt!==null&&(w[$]=null,b[$].disconnect(vt))}P=null,U=null,d.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(S),p=null,u=null,f=null,s=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),A!==null){let $=A.camera;$.fov=A.fov,$.zoom=A.zoom,$.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ct=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?yi:rs,Ct=M.stencil?ls:Mi);let Ot={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ge(u.textureWidth,u.textureHeight,{format:Nn,type:En,depthTexture:new vi(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ge(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:En,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Q($){for(let vt=0;vt<$.removed.length;vt++){let wt=$.removed[vt],Ct=w.indexOf(wt);Ct>=0&&(w[Ct]=null,b[Ct].disconnect(wt))}for(let vt=0;vt<$.added.length;vt++){let wt=$.added[vt],Ct=w.indexOf(wt);if(Ct===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=w.length){w.push(wt),Ct=Ot;break}else if(w[Ot]===null){w[Ot]=wt,Ct=Ot;break}if(Ct===-1)break}let xt=b[Ct];xt&&xt.connect(wt)}}function z($,vt){vt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(vt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let vt=$.near,wt=$.far;d.texture!==null&&(d.depthNear>0&&(vt=d.depthNear),d.depthFar>0&&(wt=d.depthFar)),L.near=C.near=T.near=vt,L.far=C.far=T.far=wt,(P!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,U=L.far),L.layers.mask=$.layers.mask|6,T.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Ct=$.parent,xt=L.cameras;z(L,Ct);for(let Ot=0;Ot<xt.length;Ot++)z(xt[Ot],Ct);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&$.isPerspectiveCamera&&(A={camera:$,fov:$.fov,zoom:$.zoom}),q($,L,Ct)};function q($,vt,wt){wt===null?$.matrix.copy(vt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(vt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(vt.projectionMatrix),$.projectionMatrixInverse.copy(vt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return a},this.setFoveation=function($){a=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function($){return m[$]};let et=null;function ft($,vt){if(h=vt.getViewerPose(c||o),g=vt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Ct=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let kt=0;kt<wt.length;kt++){let ae=wt[kt],de=null;if(p!==null)de=p.getViewport(ae);else{let We=f.getViewSubImage(u,ae);de=We.viewport,kt===0&&(t.setRenderTargetTextures(y,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(y))}let $t=D[kt];$t===void 0&&($t=new cn,$t.layers.enable(kt),$t.viewport=new De,D[kt]=$t),$t.matrix.fromArray(ae.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ae.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(de.x,de.y,de.width,de.height),kt===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push($t)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let kt=f.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&d.init(kt,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<wt.length;kt++){let ae=wt[kt].camera;if(ae){let de=m[ae];de||(de=new Go,m[ae]=de);let $t=f.getCameraImage(ae);de.sourceTexture=$t}}}}for(let wt=0;wt<b.length;wt++){let Ct=w[wt],xt=b[wt];Ct!==null&&xt!==void 0&&xt.update(Ct,vt,c||o)}et&&et($,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Et=new e0;Et.setAnimationLoop(ft),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},Fv=new Jt,u0=new Vt;u0.set(-1,0,0,0,1,0,0,0,1);function Ov(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,pu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,M,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&l(d,m)):m.isPointsMaterial?a(d,m,M,S):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ln&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ln&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,y=M.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(u0),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function l(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function a(d,m,M,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*M,d.scale.value=S*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,M){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let M=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kv(i,t,e,n){let s={},r={};function o(M,S){let y=S.program;n.uniformBlockBinding(M,y,s[M.id])}function l(M,S){let y=s[M.id];y===void 0&&(g(M),y=a(M),s[M.id]=y,M.addEventListener("dispose",d));let b=S.program;n.updateUBOMapping(M,b);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function a(M){let S=i.createBuffer(),y=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],y=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,_=y.length;w<_;w++){let v=y[w];if(Array.isArray(v))for(let A=0,T=v.length;A<T;A++)h(v[A],w,A,b);else h(v,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,S,y,b){if(u(M,S,y,b)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let v=0;for(let A=0;A<_.length;A++){let T=_[A],C=x(T,!0);f(T,M.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function f(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function u(M,S,y,b){let w=M.value,_=S+"_"+y;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let v=b[_],A=!1;for(let T=0;T<w.length;T++)p(w[T],v,T)===!0&&(A=!0);return A}return p(w,b,_)}function p(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),!0;{let b=S[y];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return S[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function g(M){let S=M.uniforms,y=0,b=16;for(let _=0,v=S.length;_<v;_++){let A=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,C=A.length;T<C;T++){let D=A[T],L=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[_])||Array.isArray(D.value),U=y;for(let B=0,Q=L.length;B<Q;B++){let z=L[B],q=x(z,P),et=y%b,ft=et%q.boundary,Et=et+ft;y+=ft,Et!==0&&b-Et<q.storage&&(y+=b-Et),B===0&&(U=y),y+=q.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((y-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let w=y%b;return w>0&&(y+=b-w),M.__size=y,M.__cache={},this}function x(M,S){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(M){let S=M.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:m}}var Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function zv(){return ki===null&&(ki=new Jn(Bv,16,16,Ps,ie),ki.name="DFG_LUT",ki.minFilter=ce,ki.magFilter=ce,ki.wrapS=oi,ki.wrapT=oi,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Fc=class{constructor(t={}){let{canvas:e=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=En}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=p,d=new Set([nc,ec,tc]),m=new Set([En,Mi,qr,ls,Kl,jl]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,w=null,_=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,D=null,L=null,P=null,U=null;this._outputColorSpace=He;let O=0,B=0,Q=null,z=-1,q=null,et=new De,ft=new De,Et=null,$=new Ut(0),vt=0,wt=e.width,Ct=e.height,xt=1,Ot=null,ve=null,kt=new De(0,0,wt,Ct),ae=new De(0,0,wt,Ct),de=!1,$t=new Ui,We=new Il,Fe=!1,tn=!1,Te=new Jt,zn=new H,ze=new De,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return Q===null?xt:1}let k=n;function _n(R,F){return e.getContext(R,F)}let Se,be,pt,Re,Lt,zt,I,E,G,it,nt,ot,ht,Z,K,at,N,tt,J,gt,ct,mt,Nt;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let F="webgl2";if(k=_n(F,R),k===null)throw _n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(R){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ht("WebGLRenderer: "+R.message),R}function Zt(){Se=new Kx(k),Se.init(),ct=new Lv(k,Se),be=new zx(k,Se,t,ct),pt=new Iv(k,Se),be.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),P=k.createFramebuffer(),U=k.createFramebuffer(),Re=new t_(k),Lt=new xv,zt=new Dv(k,Se,pt,Lt,be,ct,Re),I=new Jx(T),E=new ng(k),mt=new kx(k,E),G=new jx(k,E,Re,mt),it=new n_(k,G,E,mt,Re),tt=new e_(k,be,zt),K=new Hx(Lt),nt=new gv(T,I,Se,be,mt,K),ot=new Ov(T,Lt),ht=new vv,Z=new Tv(Se),N=new Ox(T,I,pt,it,g,a),at=new Pv(T,it,be),Nt=new kv(k,Re,be,pt),J=new Bx(k,Se,Re),gt=new Qx(k,Se,Re),Re.programs=nt.programs,T.capabilities=be,T.extensions=Se,T.properties=Lt,T.renderLists=ht,T.shadowMap=at,T.state=pt,T.info=Re}x!==En&&(A=new s_(x,e.width,e.height,l,s,r));let st=new Au(T,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(R){R!==void 0&&(xt=R,this.setSize(wt,Ct,!1))},this.getSize=function(R){return R.set(wt,Ct)},this.setSize=function(R,F,Y=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=R,Ct=F,e.width=Math.floor(R*xt),e.height=Math.floor(F*xt),Y===!0&&(e.style.width=R+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(wt*xt,Ct*xt).floor()},this.setDrawingBufferSize=function(R,F,Y){wt=R,Ct=F,xt=Y,e.width=Math.floor(R*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(x===En){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(et)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,F,Y,V){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,F,Y,V),pt.viewport(et.copy(kt).multiplyScalar(xn()).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,F,Y,V){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,F,Y,V),pt.scissor(ft.copy(ae).multiplyScalar(xn()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){pt.setScissorTest(de=R)},this.setOpaqueSort=function(R){Ot=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,Y=!0){let V=0;if(R){let W=!1;if(Q!==null){let Mt=Q.texture.format;W=d.has(Mt)}if(W){let Mt=Q.texture.type,Tt=m.has(Mt),_t=N.getClearColor(),bt=N.getClearAlpha(),Pt=_t.r,Xt=_t.g,Qt=_t.b;Tt?(M[0]=Pt,M[1]=Xt,M[2]=Qt,M[3]=bt,k.clearBufferuiv(k.COLOR,0,M)):(S[0]=Pt,S[1]=Xt,S[2]=Qt,S[3]=bt,k.clearBufferiv(k.COLOR,0,S))}else V|=k.COLOR_BUFFER_BIT}F&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),N.dispose(),ht.dispose(),Z.dispose(),zt.dispose(),Lt.dispose(),I.dispose(),it.dispose(),G.dispose(),mt.dispose(),Nt.dispose(),nt.dispose(),st.dispose(),st.removeEventListener("sessionstart",hf),st.removeEventListener("sessionend",uf),Us.stop()};function Ft(R){R.preventDefault(),hu("WebGLRenderer: Context Lost."),C=!0}function Yt(){hu("WebGLRenderer: Context Restored."),C=!1;let R=Re.autoReset,F=at.enabled,Y=at.autoUpdate,V=at.needsUpdate,W=at.type;Zt(),Re.autoReset=R,at.enabled=F,at.autoUpdate=Y,at.needsUpdate=V,at.type=W}function St(R){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let F=R.target;F.removeEventListener("dispose",Me),en(F)}function en(R){xs(R),Lt.remove(R)}function xs(R){let F=Lt.get(R).programs;F!==void 0&&(F.forEach(function(Y){nt.releaseProgram(Y)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,Y,V,W,Mt){F===null&&(F=mn);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,_t=Kp(R,F,Y,V,W);pt.setMaterial(V,Tt);let bt=Y.index,Pt=1;if(V.wireframe===!0){if(bt=G.getWireframeAttribute(Y),bt===void 0)return;Pt=2}let Xt=Y.drawRange,Qt=Y.attributes.position,At=Xt.start*Pt,te=(Xt.start+Xt.count)*Pt;Mt!==null&&(At=Math.max(At,Mt.start*Pt),te=Math.min(te,(Mt.start+Mt.count)*Pt)),bt!==null?(At=Math.max(At,0),te=Math.min(te,bt.count)):Qt!=null&&(At=Math.max(At,0),te=Math.min(te,Qt.count));let qe=te-At;if(qe<0||qe===1/0)return;mt.setup(W,V,_t,Y,bt);let Ae,Ee=J;if(bt!==null&&(Ae=E.get(bt),Ee=gt,Ee.setIndex(Ae)),W.isMesh)V.wireframe===!0?(pt.setLineWidth(V.wireframeLinewidth*xn()),Ee.setMode(k.LINES)):Ee.setMode(k.TRIANGLES);else if(W.isLine){let vn=V.linewidth;vn===void 0&&(vn=1),pt.setLineWidth(vn*xn()),W.isLineSegments?Ee.setMode(k.LINES):W.isLineLoop?Ee.setMode(k.LINE_LOOP):Ee.setMode(k.LINE_STRIP)}else W.isPoints?Ee.setMode(k.POINTS):W.isSprite&&Ee.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let vn=W._multiDrawStarts,Rt=W._multiDrawCounts,In=W._multiDrawCount,pe=bt?E.get(bt).bytesPerElement:1,Fs=Lt.get(V).currentProgram.getUniforms();for(let Mn=0;Mn<In;Mn++)Fs.setValue(k,"_gl_DrawID",Mn),Ee.render(vn[Mn]/pe,Rt[Mn])}else if(W.isInstancedMesh)Ee.renderInstances(At,qe,W.count);else if(Y.isInstancedBufferGeometry){let vn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Rt=Math.min(Y.instanceCount,vn);Ee.renderInstances(At,qe,Rt)}else Ee.render(At,qe)};function cf(R,F,Y,V){D!==null&&R.isNodeMaterial&&D.setObject(V,R),Fe===!0&&K.setState(R,Y,!1),R.transparent===!0&&R.side===Qn&&R.forceSinglePass===!1?(R.side=Ln,R.needsUpdate=!0,Mo(R,F,V),R.side=Cs,R.needsUpdate=!0,Mo(R,F,V),R.side=Qn):Mo(R,F,V)}this.compile=function(R,F,Y=null){Y===null&&(Y=R),D!==null&&D.renderStart(R,F,Y),w=Z.get(Y),w.init(F),v.push(w),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),tn=this.localClippingEnabled,Fe=K.init(this.clippingPlanes,tn),Fe===!0&&K.setGlobalState(this.clippingPlanes,F),D!==null&&at.render(w.state.shadowsArray,Y,F);let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let Tt=0;Tt<Mt.length;Tt++){let _t=Mt[Tt];cf(_t,Y,F,W),V.add(_t)}else cf(Mt,Y,F,W),V.add(Mt)}),w=v.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(R,F,Y=null){let V=this.compile(R,F,Y);return new Promise(W=>{function Mt(){if(V.forEach(function(Tt){let bt=Lt.get(Tt).currentProgram;(bt===void 0||bt.isReady())&&V.delete(Tt)}),V.size===0){W(R);return}setTimeout(Mt,10)}Se.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let mh=null;function Zp(R){mh&&mh(R)}function hf(){Us.stop()}function uf(){Us.start()}let Us=new e0;Us.setAnimationLoop(Zp),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(R){mh=R,st.setAnimationLoop(R),R===null?Us.stop():Us.start()},st.addEventListener("sessionstart",hf),st.addEventListener("sessionend",uf),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,F);let Y=st.enabled===!0&&st.isPresenting===!0,V=A!==null&&(Q===null||Y)&&A.begin(T,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,F,Q),w=Z.get(R,v.length),w.init(F),w.state.textureUnits=zt.getTextureUnits(),v.push(w),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?We.setFromArrayCamera(F):$t.setFromProjectionMatrix(Te,ai,F.reversedDepth),tn=this.localClippingEnabled,Fe=K.init(this.clippingPlanes,tn),b=ht.get(R,_.length),b.init(),_.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Tt=T.xr.getDepthSensingMesh();Tt!==null&&gh(Tt,F,-1/0,T.sortObjects)}gh(R,F,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Ot,ve),gn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,gn&&N.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&K.beginShadows();let W=w.state.shadowsArray;if(at.render(W,R,F),Fe===!0&&K.endShadows(),(V&&A.hasRenderPass())===!1){let Tt=b.opaque,_t=b.transmissive;if(w.setupLights(),F.isArrayCamera){let bt=F.cameras;if(_t.length>0)for(let Pt=0,Xt=bt.length;Pt<Xt;Pt++){let Qt=bt[Pt];df(Tt,_t,R,Qt)}gn&&N.render(R);for(let Pt=0,Xt=bt.length;Pt<Xt;Pt++){let Qt=bt[Pt];ff(b,R,Qt,Qt.viewport)}}else _t.length>0&&df(Tt,_t,R,F),gn&&N.render(R),ff(b,R,F)}Q!==null&&B===0&&(zt.updateMultisampleRenderTarget(Q),zt.updateRenderTargetMipmap(Q)),V&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,F),mt.resetDefaultState(),z=-1,q=null,v.pop(),v.length>0?(w=v[v.length-1],zt.setTextureUnits(w.state.textureUnits),Fe===!0&&K.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,D!==null&&D.renderEnd()};function gh(R,F,Y,V){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let Tt=F.isArrayCamera?We:$t;if(!R.frustumCulled||R.intersectsFrustum(Tt)){V&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);let _t=it.update(R),bt=R.material;bt.visible&&b.push(R,_t,bt,Y,ze.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let Tt=F.isArrayCamera?We:$t;if(!R.frustumCulled||R.intersectsFrustum(Tt)){let _t=it.update(R),bt=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ze.copy(_t.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(bt)){let Pt=_t.groups;for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let At=Pt[Xt],te=bt[At.materialIndex];te&&te.visible&&b.push(R,_t,te,Y,ze.z,At,F)}}else bt.visible&&b.push(R,_t,bt,Y,ze.z,null,F)}}}let Mt=R.children;for(let Tt=0,_t=Mt.length;Tt<_t;Tt++)gh(Mt[Tt],F,Y,V)}function ff(R,F,Y,V){let{opaque:W,transmissive:Mt,transparent:Tt}=R;w.setupLightsView(Y),Fe===!0&&K.setGlobalState(T.clippingPlanes,Y),V&&pt.viewport(et.copy(V)),W.length>0&&Ya(W,F,Y),Mt.length>0&&Ya(Mt,F,Y),Tt.length>0&&Ya(Tt,F,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function df(R,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let At=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ge(1,1,{generateMipmaps:!0,type:At?ie:En,minFilter:Gn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[V.id],Tt=V.viewport||et;Mt.setSize(Tt.z*T.transmissionResolutionScale,Tt.w*T.transmissionResolutionScale);let _t=T.getRenderTarget(),bt=T.getActiveCubeFace(),Pt=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor($),vt=T.getClearAlpha(),vt<1&&T.setClearColor(16777215,.5),T.clear(),gn&&N.render(Y);let Xt=T.toneMapping;T.toneMapping=Tn;let Qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Fe===!0&&K.setGlobalState(T.clippingPlanes,V),Ya(R,Y,V),zt.updateMultisampleRenderTarget(Mt),zt.updateRenderTargetMipmap(Mt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let te=0,qe=F.length;te<qe;te++){let Ae=F[te],{object:Ee,geometry:vn,material:Rt,group:In}=Ae;if(Rt.side===Qn&&Ee.layers.test(V.layers)){let pe=Rt.side;Rt.side=Ln,Rt.needsUpdate=!0,pf(Ee,Y,V,vn,Rt,In),Rt.side=pe,Rt.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(Mt),zt.updateRenderTargetMipmap(Mt))}T.setRenderTarget(_t,bt,Pt),T.setClearColor($,vt),Qt!==void 0&&(V.viewport=Qt),T.toneMapping=Xt}function Ya(R,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Mt=R.length;W<Mt;W++){let Tt=R[W],{object:_t,geometry:bt,group:Pt}=Tt,Xt=Tt.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),_t.layers.test(Y.layers)&&pf(_t,F,Y,bt,Xt,Pt)}}function pf(R,F,Y,V,W,Mt){D!==null&&W.isNodeMaterial&&D.setObject(R,W),R.onBeforeRender(T,F,Y,V,W,Mt),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(T,F,Y,V,R,Mt),W.transparent===!0&&W.side===Qn&&W.forceSinglePass===!1?(W.side=Ln,W.needsUpdate=!0,T.renderBufferDirect(Y,F,V,W,R,Mt),W.side=Cs,W.needsUpdate=!0,T.renderBufferDirect(Y,F,V,W,R,Mt),W.side=Qn):T.renderBufferDirect(Y,F,V,W,R,Mt),R.onAfterRender(T,F,Y,V,W,Mt)}function mf(R){let F=0;for(let Y of R)Y.texture!==null&&F++;return F}function Mo(R,F,Y){F.isScene!==!0&&(F=mn);let V=Lt.get(R),W=w.state.lights,Mt=w.state.shadowsArray,Tt=W.state.version,_t=nt.getParameters(R,W.state,Mt,F,Y,w.state.lightProbeGridArray),bt=nt.getProgramCacheKey(_t),Pt=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Xt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=I.get(R.envMap||V.environment,Xt),V.envMapRotation=V.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Pt===void 0&&(R.addEventListener("dispose",Me),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let Qt=Pt.get(bt);if(Qt!==void 0){if(V.currentProgram===Qt&&V.lightsStateVersion===Tt)return xf(R,_t),Qt}else _t.uniforms=nt.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,Y,_t),R.onBeforeCompile(_t,T),Qt=nt.acquireProgram(_t,bt),Pt.set(bt,Qt),V.uniforms=_t.uniforms;let At=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(At.clippingPlanes=K.uniform),xf(R,_t),V.needsLights=Qp(R),V.lightsStateVersion=Tt,V.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.lightProbe.value=W.state.probe,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=mf(w.state.lightProbeGridArray),V.currentProgram=Qt,V.uniformsList=null,Qt}function Jp(R,F,Y,V,W){let Mt=Lt.get(R),Tt=Mt.currentProgram.id+","+V+","+W,_t=Mt.programVariants.get(Tt);return _t===void 0?(_t=Mo(R,F,Y),Mt.programVariants.set(Tt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=V,Mt.toneMapping=W),_t}function gf(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function xf(R,F){let Y=Lt.get(R);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Kp(R,F,Y,V,W){F.isScene!==!0&&(F=mn),zt.resetTextureUnits();let Mt=F.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,_t=Q===null?T.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Kt.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=I.get(V.envMap||Tt,bt),Xt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,qe=!!Y.morphAttributes.color,Ae=Tn;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ae=T.toneMapping);let Ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vn=Ee!==void 0?Ee.length:0,Rt=Lt.get(V),In=w.state.lights;if(Fe===!0&&(tn===!0||R!==q)){let Oe=R===q&&V.id===z;K.setState(V,R,Oe)}let pe=!1,Fs=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==In.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Pt||V.fog===!0&&Rt.fog!==Mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==Qt||Rt.morphTargets!==At||Rt.morphNormals!==te||Rt.morphColors!==qe||Rt.morphTargetsCount!==vn||Rt.numLightProbeGrids!==mf(w.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==_t||Rt.toneMapping!==Ae)&&(Fs=!0):(pe=!0,Rt.__version=V.version);let Mn=Rt.currentProgram;(pe===!0||Fs===!0)&&(Mn=Fs===!0?Jp(V,F,W,_t,Ae):Mo(V,F,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,Mn,Rt));let $a=!1,_s=!1,Os=!1,le=Mn.getUniforms(),ln=Rt.uniforms;if(pt.useProgram(Mn.program)&&($a=!0,_s=!0,Os=!0),V.id!==z&&(z=V.id,_s=!0),$a||q!==R){pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),le.setValue(k,"projectionMatrix",R.projectionMatrix),le.setValue(k,"viewMatrix",R.matrixWorldInverse);let nn=le.map.cameraPosition;nn!==void 0&&nn.setValue(k,zn.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&le.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,_s=!0,Os=!0)}if(Rt.needsLights&&(In.state.sunShadowMap.length>0&&le.setValue(k,"sunShadowMap",In.state.sunShadowMap,zt),In.state.directionalShadowMap.length>0&&le.setValue(k,"directionalShadowMap",In.state.directionalShadowMap,zt),In.state.spotShadowMap.length>0&&le.setValue(k,"spotShadowMap",In.state.spotShadowMap,zt),In.state.pointShadowMap.length>0&&le.setValue(k,"pointShadowMap",In.state.pointShadowMap,zt)),W.isSkinnedMesh){le.setOptional(k,W,"bindMatrix"),le.setOptional(k,W,"bindMatrixInverse");let Oe=W.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),le.setValue(k,"boneTexture",Oe.boneTexture,zt))}W.isBatchedMesh&&(le.setOptional(k,W,"batchingTexture"),le.setValue(k,"batchingTexture",W._matricesTexture,zt),le.setOptional(k,W,"batchingIdTexture"),le.setValue(k,"batchingIdTexture",W._indirectTexture,zt),le.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&le.setValue(k,"batchingColorTexture",W._colorsTexture,zt));let di=Y.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&tt.update(W,Y,Mn),(_s||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,le.setValue(k,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=zv()),_s){if(le.setValue(k,"toneMappingExposure",T.toneMappingExposure),Rt.needsLights&&jp(ln,Os),Mt&&V.fog===!0&&ot.refreshFogUniforms(ln,Mt),ot.refreshMaterialUniforms(ln,V,xt,Ct,w.state.transmissionRenderTarget[R.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Oe=y,nn=0;for(let Ji of w.state.lightProbeGridArray)Ji.texture!==null&&(Oe.textures[nn]=Ji.texture,Oe.min[nn]=Ji.boundingBox.min,Oe.max[nn]=Ji.boundingBox.max,Oe.resolution[nn]=Ji.resolution,nn++);for(let Ji in Oe)Oe[Ji].length=nn;ln.probesSH.value=Oe.textures,ln.probesMin.value=Oe.min,ln.probesMax.value=Oe.max,ln.probesResolution.value=Oe.resolution}$r.upload(k,gf(Rt),ln,zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($r.upload(k,gf(Rt),ln,zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(k,"center",W.center),le.setValue(k,"modelViewMatrix",W.modelViewMatrix),le.setValue(k,"normalMatrix",W.normalMatrix),le.setValue(k,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Oe=V.uniformsGroups;for(let nn=0,Ji=Oe.length;nn<Ji;nn++){let vf=Oe[nn];Nt.update(vf,Mn),Nt.bind(vf,Mn)}}return Mn}function jp(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Qp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,F,Y){let V=Lt.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(R.texture).__webglTexture=F,Lt.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let Y=Lt.get(R);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,Y=0){Q=R,O=F,B=Y;let V=null,W=!1,Mt=!1;if(R){let _t=Lt.get(R);if(_t.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,_t.__webglFramebuffer),et.copy(R.viewport),ft.copy(R.scissor),Et=R.scissorTest,pt.viewport(et),pt.scissor(ft),pt.setScissorTest(Et),z=-1;return}else if(_t.__webglFramebuffer===void 0)zt.setupRenderTarget(R);else if(_t.__hasExternalTextures)zt.rebindTextures(R,Lt.get(R.texture).__webglTexture,Lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xt=R.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&Lt.has(Xt)&&(R.width!==Xt.image.width||R.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(R)}}let bt=R.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(Mt=!0);let Pt=Lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?V=Pt[F][Y]:V=Pt[F],W=!0):R.samples>0&&zt.useMultisampledRTT(R)===!1?V=Lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[Y]:V=Pt,et.copy(R.viewport),ft.copy(R.scissor),Et=R.scissorTest}else et.copy(kt).multiplyScalar(xt).floor(),ft.copy(ae).multiplyScalar(xt).floor(),Et=de;if(Y!==0&&(V=L),pt.bindFramebuffer(k.FRAMEBUFFER,V)&&pt.drawBuffers(R,V),pt.viewport(et),pt.scissor(ft),pt.setScissorTest(Et),W){let _t=Lt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,Y)}else if(Mt){let _t=F;for(let bt=0;bt<R.textures.length;bt++){let Pt=Lt.get(R.textures[bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+bt,Pt.__webglTexture,Y,_t)}}else if(R!==null&&Y!==0){let _t=Lt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,Y)}z=-1};function _f(R){let F=Lt.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=be.textureFormatReadable(R.format),F.__typeReadable=be.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,Y,V,W,Mt,Tt,_t=0){if(!(R&&R.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt){pt.bindFramebuffer(k.FRAMEBUFFER,bt);try{let Pt=R.textures[_t],Xt=Pt.format,Qt=Pt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let At=_f(Pt);if(At.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-V&&Y>=0&&Y<=R.height-W&&k.readPixels(F,Y,V,W,ct.convert(Xt),ct.convert(Qt),Mt)}finally{let Pt=Q!==null?Lt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(R,F,Y,V,W,Mt,Tt,_t=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(bt=bt[Tt],Array.isArray(bt)&&(bt=bt[0])),bt)if(F>=0&&F<=R.width-V&&Y>=0&&Y<=R.height-W){pt.bindFramebuffer(k.FRAMEBUFFER,bt);let Pt=R.textures[_t],Xt=Pt.format,Qt=Pt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let At=_f(Pt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.bufferData(k.PIXEL_PACK_BUFFER,Mt.byteLength,k.STREAM_READ),k.readPixels(F,Y,V,W,ct.convert(Xt),ct.convert(Qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let qe=Q!==null?Lt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,qe);let Ae=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ad(k,Ae,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(te),k.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(R.image.width*V),Mt=Math.floor(R.image.height*V),Tt=F!==null?F.x:0,_t=F!==null?F.y:0;zt.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Tt,_t,W,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(R,F,Y=null,V=null,W=0,Mt=0){let Tt,_t,bt,Pt,Xt,Qt,At,te,qe,Ae=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(Y!==null)Tt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Pt=Y.min.x,Xt=Y.min.y,Qt=Y.isBox3?Y.min.z:0;else{let le=Math.pow(2,-W);Tt=Math.floor(Ae.width*le),_t=Math.floor(Ae.height*le),R.isDataArrayTexture?bt=Ae.depth:R.isData3DTexture?bt=Math.floor(Ae.depth*le):bt=1,Pt=0,Xt=0,Qt=0}V!==null?(At=V.x,te=V.y,qe=V.z):(At=0,te=0,qe=0);let Ee=ct.convert(F.format),vn=ct.convert(F.type),Rt;F.isData3DTexture?(zt.setTexture3D(F,0),Rt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(zt.setTexture2DArray(F,0),Rt=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(F,0),Rt=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let In=pt.getParameter(k.UNPACK_ROW_LENGTH),pe=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),Fs=pt.getParameter(k.UNPACK_SKIP_PIXELS),Mn=pt.getParameter(k.UNPACK_SKIP_ROWS),$a=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Ae.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ae.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Pt),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Qt);let _s=R.isDataArrayTexture||R.isData3DTexture,Os=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let le=Lt.get(R),ln=Lt.get(F),di=Lt.get(le.__renderTarget),Oe=Lt.get(ln.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,di.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let nn=0;nn<bt;nn++)_s&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(R).__webglTexture,W,Qt+nn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,Mt,qe+nn)),k.blitFramebuffer(Pt,Xt,Pt+Tt,Xt+_t,At,te,At+Tt,te+_t,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Lt.has(R)){let le=Lt.get(R),ln=Lt.get(F);pt.bindFramebuffer(k.READ_FRAMEBUFFER,P),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let di=0;di<bt;di++)_s?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.__webglTexture,W,Qt+di):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,le.__webglTexture,W),Os?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ln.__webglTexture,Mt,qe+di):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ln.__webglTexture,Mt),W!==0?k.blitFramebuffer(Pt,Xt,Pt+Tt,Xt+_t,At,te,At+Tt,te+_t,k.COLOR_BUFFER_BIT,k.NEAREST):Os?k.copyTexSubImage3D(Rt,Mt,At,te,qe+di,Pt,Xt,Tt,_t):k.copyTexSubImage2D(Rt,Mt,At,te,Pt,Xt,Tt,_t);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Os?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Rt,Mt,At,te,qe,Tt,_t,bt,Ee,vn,Ae.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Rt,Mt,At,te,qe,Tt,_t,bt,Ee,Ae.data):k.texSubImage3D(Rt,Mt,At,te,qe,Tt,_t,bt,Ee,vn,Ae):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Mt,At,te,Tt,_t,Ee,vn,Ae.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Mt,At,te,Ae.width,Ae.height,Ee,Ae.data):k.texSubImage2D(k.TEXTURE_2D,Mt,At,te,Tt,_t,Ee,vn,Ae);pt.pixelStorei(k.UNPACK_ROW_LENGTH,In),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Fs),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Mn),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,$a),Mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Rt),pt.unbindTexture()},this.initRenderTarget=function(R){Lt.get(R).__webglFramebuffer===void 0&&zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?zt.setTextureCube(R,0):R.isData3DTexture?zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?zt.setTexture2DArray(R,0):zt.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){O=0,B=0,Q=null,pt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Bc=class extends qo{constructor(t){super(t),this.type=ie}parse(t){let o=function(v,A){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},f=function(v,A,T){A=A||1024;let D=v.pos,L=-1,P=0,U="",O=String.fromCharCode.apply(null,new Uint16Array(v.subarray(D,D+128)));for(;0>(L=O.indexOf(`
`))&&P<A&&D<v.byteLength;)U+=O,P+=O.length,D+=128,O=String.fromCharCode.apply(null,new Uint16Array(v.subarray(D,D+128)));return-1<L?(T!==!1&&(v.pos+=P+L+1),U+O.slice(0,L)):!1},u=function(v){let A=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,O;for((v.pos>=v.byteLength||!(U=f(v)))&&o(1,"no header found"),(O=U.match(A))||o(3,"bad initial token"),P.valid|=1,P.programtype=O[1],P.string+=U+`
`;U=f(v),U!==!1;){if(P.string+=U+`
`,U.charAt(0)==="#"){P.comments+=U+`
`;continue}if((O=U.match(T))&&(P.gamma=parseFloat(O[1])),(O=U.match(C))&&(P.exposure=parseFloat(O[1])),(O=U.match(D))&&(P.valid|=2,P.format=O[1]),(O=U.match(L))&&(P.valid|=4,P.height=parseInt(O[1],10),P.width=parseInt(O[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},p=function(v,A,T){let C=A;if(C<8||C>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);C!==(v[2]<<8|v[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*A*T);D.length||o(4,"unable to allocate buffer space");let L=0,P=0,U=4*C,O=new Uint8Array(4),B=new Uint8Array(U),Q=T;for(;Q>0&&P<v.byteLength;){P+4>v.byteLength&&o(1),O[0]=v[P++],O[1]=v[P++],O[2]=v[P++],O[3]=v[P++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=C)&&o(3,"bad rgbe scanline format");let z=0,q;for(;z<U&&P<v.byteLength;){q=v[P++];let ft=q>128;if(ft&&(q-=128),(q===0||z+q>U)&&o(3,"bad scanline data"),ft){let Et=v[P++];for(let $=0;$<q;$++)B[z++]=Et}else B.set(v.subarray(P,P+q),z),z+=q,P+=q}let et=C;for(let ft=0;ft<et;ft++){let Et=0;D[L]=B[ft+Et],Et+=C,D[L+1]=B[ft+Et],Et+=C,D[L+2]=B[ft+Et],Et+=C,D[L+3]=B[ft+Et],L+=4}Q--}return D},g=function(v,A,T,C){let D=v[A+3],L=Math.pow(2,D-128)/255;T[C+0]=v[A+0]*L,T[C+1]=v[A+1]*L,T[C+2]=v[A+2]*L,T[C+3]=1},x=function(v,A,T,C){let D=v[A+3],L=Math.pow(2,D-128)/255;T[C+0]=xi.toHalfFloat(Math.min(v[A+0]*L,65504)),T[C+1]=xi.toHalfFloat(Math.min(v[A+1]*L,65504)),T[C+2]=xi.toHalfFloat(Math.min(v[A+2]*L,65504)),T[C+3]=xi.toHalfFloat(1)},d=new Uint8Array(t);d.pos=0;let m=u(d),M=m.width,S=m.height,y=p(d.subarray(d.pos),M,S),b,w,_;switch(this.type){case an:_=y.length/4;let v=new Float32Array(_*4);for(let T=0;T<_;T++)g(y,T*4,v,T*4);b=v,w=an;break;case ie:_=y.length/4;let A=new Uint16Array(_*4);for(let T=0;T<_;T++)x(y,T*4,A,T*4);b=A,w=ie;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:S,data:b,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:Vs,minFilter:ce,magFilter:ce,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var zi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Hv=new as(-1,1,1,-1,0,1),Ru=class extends Hn{constructor(){super(),this.setAttribute("position",new Dn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dn([0,2,0,0,2,0],2))}},Gv=new Ru,ei=class{constructor(t){this._mesh=new Le(Gv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var jr=class extends dn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fn.clone(t.uniforms),this.material=new ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ei(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xa=class extends dn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zc=class extends dn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Hc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ie}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jr(zi),this.copyPass.material.blending=on,this.timer=new Ko}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(o instanceof xa?n=!0:o instanceof zc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gc=class extends dn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var _a={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new It},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Jt},cameraProjectionMatrixInverse:{value:new Jt},cameraWorldMatrix:{value:new Jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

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
		}`},va={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Vc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function f0(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Vv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let l=e[o],a=2*Math.PI*l/n,c=new H(Math.cos(a),Math.sin(a),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Jn(s,t,t);return r.wrapS=hn,r.wrapT=hn,r.needsUpdate=!0,r}function Vv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Ma={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Cu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new It},cameraProjectionMatrixInverse:{value:new Jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Cu(i,t,e){let n=Wv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Wv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new H(Math.cos(r),Math.sin(r),o))}return n}var Wc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),l=(t+e)*o,a=Math.floor(t+l),c=Math.floor(e+l),h=(3-Math.sqrt(3))/6,f=(a+c)*h,u=a-f,p=c-f,g=t-u,x=e-p,d,m;g>x?(d=1,m=0):(d=0,m=1);let M=g-d+h,S=x-m+h,y=g-1+2*h,b=x-1+2*h,w=a&255,_=c&255,v=this.perm[w+this.perm[_]]%12,A=this.perm[w+d+this.perm[_+m]]%12,T=this.perm[w+1+this.perm[_+1]]%12,C=.5-g*g-x*x;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[v],g,x));let D=.5-M*M-S*S;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[A],M,S));let L=.5-y*y-b*b;return L<0?r=0:(L*=L,r=L*L*this._dot(this.grad3[T],y,b)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,l,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),f=Math.floor(e+c),u=Math.floor(n+c),p=1/6,g=(h+f+u)*p,x=h-g,d=f-g,m=u-g,M=t-x,S=e-d,y=n-m,b,w,_,v,A,T;M>=S?S>=y?(b=1,w=0,_=0,v=1,A=1,T=0):M>=y?(b=1,w=0,_=0,v=1,A=0,T=1):(b=0,w=0,_=1,v=1,A=0,T=1):S<y?(b=0,w=0,_=1,v=0,A=1,T=1):M<y?(b=0,w=1,_=0,v=0,A=1,T=1):(b=0,w=1,_=0,v=1,A=1,T=0);let C=M-b+p,D=S-w+p,L=y-_+p,P=M-v+2*p,U=S-A+2*p,O=y-T+2*p,B=M-1+3*p,Q=S-1+3*p,z=y-1+3*p,q=h&255,et=f&255,ft=u&255,Et=this.perm[q+this.perm[et+this.perm[ft]]]%12,$=this.perm[q+b+this.perm[et+w+this.perm[ft+_]]]%12,vt=this.perm[q+v+this.perm[et+A+this.perm[ft+T]]]%12,wt=this.perm[q+1+this.perm[et+1+this.perm[ft+1]]]%12,Ct=.6-M*M-S*S-y*y;Ct<0?s=0:(Ct*=Ct,s=Ct*Ct*this._dot3(this.grad3[Et],M,S,y));let xt=.6-C*C-D*D-L*L;xt<0?r=0:(xt*=xt,r=xt*xt*this._dot3(this.grad3[$],C,D,L));let Ot=.6-P*P-U*U-O*O;Ot<0?o=0:(Ot*=Ot,o=Ot*Ot*this._dot3(this.grad3[vt],P,U,O));let ve=.6-B*B-Q*Q-z*z;return ve<0?l=0:(ve*=ve,l=ve*ve*this._dot3(this.grad3[wt],B,Q,z)),32*(s+r+o+l)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,l=this.perm,a=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,f,u,p,g,x=(t+e+n+s)*a,d=Math.floor(t+x),m=Math.floor(e+x),M=Math.floor(n+x),S=Math.floor(s+x),y=(d+m+M+S)*c,b=d-y,w=m-y,_=M-y,v=S-y,A=t-b,T=e-w,C=n-_,D=s-v,L=A>T?32:0,P=A>C?16:0,U=T>C?8:0,O=A>D?4:0,B=T>D?2:0,Q=C>D?1:0,z=L+P+U+O+B+Q,q=o[z][0]>=3?1:0,et=o[z][1]>=3?1:0,ft=o[z][2]>=3?1:0,Et=o[z][3]>=3?1:0,$=o[z][0]>=2?1:0,vt=o[z][1]>=2?1:0,wt=o[z][2]>=2?1:0,Ct=o[z][3]>=2?1:0,xt=o[z][0]>=1?1:0,Ot=o[z][1]>=1?1:0,ve=o[z][2]>=1?1:0,kt=o[z][3]>=1?1:0,ae=A-q+c,de=T-et+c,$t=C-ft+c,We=D-Et+c,Fe=A-$+2*c,tn=T-vt+2*c,Te=C-wt+2*c,zn=D-Ct+2*c,ze=A-xt+3*c,mn=T-Ot+3*c,gn=C-ve+3*c,xn=D-kt+3*c,k=A-1+4*c,_n=T-1+4*c,Se=C-1+4*c,be=D-1+4*c,pt=d&255,Re=m&255,Lt=M&255,zt=S&255,I=l[pt+l[Re+l[Lt+l[zt]]]]%32,E=l[pt+q+l[Re+et+l[Lt+ft+l[zt+Et]]]]%32,G=l[pt+$+l[Re+vt+l[Lt+wt+l[zt+Ct]]]]%32,it=l[pt+xt+l[Re+Ot+l[Lt+ve+l[zt+kt]]]]%32,nt=l[pt+1+l[Re+1+l[Lt+1+l[zt+1]]]]%32,ot=.6-A*A-T*T-C*C-D*D;ot<0?h=0:(ot*=ot,h=ot*ot*this._dot4(r[I],A,T,C,D));let ht=.6-ae*ae-de*de-$t*$t-We*We;ht<0?f=0:(ht*=ht,f=ht*ht*this._dot4(r[E],ae,de,$t,We));let Z=.6-Fe*Fe-tn*tn-Te*Te-zn*zn;Z<0?u=0:(Z*=Z,u=Z*Z*this._dot4(r[G],Fe,tn,Te,zn));let K=.6-ze*ze-mn*mn-gn*gn-xn*xn;K<0?p=0:(K*=K,p=K*K*this._dot4(r[it],ze,mn,gn,xn));let at=.6-k*k-_n*_n-Se*Se-be*be;return at<0?g=0:(at*=at,g=at*at*this._dot4(r[nt],k,_n,Se,be)),27*(h+f+u+p+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ya=class i extends dn{constructor(t,e,n=512,s=512,r,o,l){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=f0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ge(this.width,this.height,{type:ie,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ne({defines:Object.assign({},_a.defines),uniforms:fn.clone(_a.uniforms),vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Wo,this.normalMaterial.blending=on,this.pdMaterial=new ne({defines:Object.assign({},Ma.defines),uniforms:fn.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ne({defines:Object.assign({},va.defines),uniforms:fn.clone(va.uniforms),vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ne({uniforms:fn.clone(zi.uniforms),vertexShader:zi.vertexShader,fragmentShader:zi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Qo,blendDst:Js,blendEquation:hi,blendSrcAlpha:jo,blendDstAlpha:Js,blendEquationAlpha:hi}),this.blendMaterial=new ne({uniforms:fn.clone(Vc.uniforms),vertexShader:Vc.vertexShader,fragmentShader:Vc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Yl,blendSrc:Qo,blendDst:Js,blendEquation:hi,blendSrcAlpha:jo,blendDstAlpha:Js,blendEquationAlpha:hi}),this._fsQuad=new ei(null),this._originalClearColor=new Ut,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),l!==void 0&&this.updatePdMaterial(l)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new vi;s.format=yi,s.type=ls,this.normalRenderTarget=new ge(this.width,this.height,{minFilter:Ie,magFilter:Ie,type:ie,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Cu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Wc,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let a=o,c=l;s[(o*t+l)*4]=(e.noise(a,c)*.5+.5)*255,s[(o*t+l)*4+1]=(e.noise(a+t,c)*.5+.5)*255,s[(o*t+l)*4+2]=(e.noise(a,c+t)*.5+.5)*255,s[(o*t+l)*4+3]=(e.noise(a+t,c+t)*.5+.5)*255}let r=new Jn(s,t,t,Nn,En);return r.wrapS=hn,r.wrapT=hn,r.needsUpdate=!0,r}};ya.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var d0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qr=class i extends dn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ge(r,o,{type:ie,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new ge(r,o,{type:ie,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new ge(r,o,{type:ie,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let l=d0;this.highPassUniforms=fn.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ne({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new It(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fn.clone(zi.uniforms),this.blendMaterial=new ne({uniforms:this.copyUniforms,vertexShader:zi.vertexShader,fragmentShader:zi.fragmentShader,premultipliedAlpha:!0,blending:Zs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Br,this._fsQuad=new ei(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new It(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let l=e[o],a=o+1<t?e[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new ne({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qr.BlurDirectionX=new It(1,0);Qr.BlurDirectionY=new It(0,1);var Sa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xc=class extends dn{constructor(){super(),this.isOutputPass=!0,this.uniforms=fn.clone(Sa.uniforms),this.material=new Hr({name:Sa.name,uniforms:this.uniforms,vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader}),this._fsQuad=new ei(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===na?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var to=4,Pu=i=>{to=i},Qe=()=>{to=to+1831565813|0;let i=Math.imul(to^to>>>15,1|to);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},j=(i=0,t=1)=>i+(t-i)*Qe(),se=(i,t,e)=>Math.min(e,Math.max(t,i)),Dt=(i,t,e)=>i+(t-i)*e,$e=(i,t,e)=>{let n=se((e-i)/(t-i),0,1);return n*n*(3-2*n)},Gt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],p0=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ze=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],re=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},ba=[],m0=[];for(let i=0;i<9;i++)ba.push(re([j(-1,1),j(-1,1),j(-1,1)]).map(t=>t*.6*Math.pow(5/.6,i/8)*2.2)),m0.push(j(0,7));var Xv=ba.map((i,t)=>1/Math.pow(3.2,t/8)/2.6);function Is(i,t,e,n){let s=0;for(let r=0;r<9;r++)s+=Math.sin((i*ba[r][0]+t*ba[r][1]+e*ba[r][2])/n+m0[r])*Xv[r];return s}var ke=(i=0,t=0,e=0)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),l=Math.cos(e),a=Math.sin(e);return[[l*r,a*r,-o],[l*o*s-a*n,a*o*s+l*n,r*s],[l*o*n+a*s,a*o*n-l*s,r*n]]},eo=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],g0=(i,t)=>t.map(e=>eo(i,e));var qv=[];{let i=Math.PI*(3-Math.sqrt(5));for(let t=0;t<26;t++){let e=1-(t+.5)/26,n=Math.sqrt(1-e),s=t*i;qv.push([n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)])}}var v0={at:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],flip:!1},ni=v0,so=i=>Gt(ni.at,eo(ni.R,i)),wa=i=>eo(ni.R,i);function ut([i,t,e=0],{quarter:n=0,mirrored:s=!1,angle:r=0}={},o){let l=ni,a=ke(0,0,n*Math.PI/2+r);s&&(a[0]=a[0].map(c=>-c)),ni={at:so([i,t,e]),R:g0(ni.R,a),flip:ni.flip!==s};try{return o()}finally{ni=l}}var M0=[],Ta=new Map,Iu=new Map,Hi=1.8,no=2,x0=Array.from({length:16},(i,t)=>{let e=1-(t+.5)/16,n=Math.sqrt(1-e),s=t*Math.PI*(3-Math.sqrt(5));return[n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)]}),y0=()=>{M0=[],Ta=new Map,Iu=new Map};function Pe(i,t,e,n,s,r){let o=so([i,e,s]),l=so([t,n,r]),a=[0,1,2].map(c=>Math.min(o[c],l[c])).concat([0,1,2].map(c=>Math.max(o[c],l[c])));M0.push(a);for(let c=Math.floor((a[0]-Hi)/no);c<=Math.floor((a[3]+Hi)/no);c++)for(let h=Math.floor((a[1]-Hi)/no);h<=Math.floor((a[4]+Hi)/no);h++){let f=c*4096+h;Ta.has(f)||Ta.set(f,[]),Ta.get(f).push(a)}}function Lu(i,t){let e=`${Math.round(i[0]/.16)},${Math.round(i[1]/.16)},${Math.round(i[2]/.16)},${Math.round(t[0]*1.3)},${Math.round(t[1]*1.3)},${Math.round(t[2]*1.3)}`,n=Iu.get(e);if(n!==void 0)return n;let s=re(Math.abs(t[2])<.9?[t[1],-t[0],0]:[0,t[2],-t[1]]),r=Ze(t,s),o=Gt(i,t,.03),l=0,a=(Ta.get(Math.floor(o[0]/no)*4096+Math.floor(o[1]/no))||[]).filter(c=>o[2]>c[2]-Hi&&o[2]<c[5]+Hi&&!(o[0]>c[0]&&o[0]<c[3]&&o[1]>c[1]&&o[1]<c[4]&&o[2]>c[2]&&o[2]<c[5]));for(let c of x0){let h=[s[0]*c[0]+r[0]*c[1]+t[0]*c[2],s[1]*c[0]+r[1]*c[1]+t[1]*c[2],s[2]*c[0]+r[2]*c[1]+t[2]*c[2]],f=h[2]<0&&o[2]>0?Math.min(Hi,-o[2]/h[2]):Hi;for(let u of a){let p=0,g=f;for(let x=0;x<3&&p<g;x++){let d=1/(h[x]||1e-9),m=(u[x]-o[x])*d,M=(u[x+3]-o[x])*d;p=Math.max(p,Math.min(m,M)),g=Math.min(g,Math.max(m,M))}p<g&&(f=p)}l+=f>=Hi?1:Math.pow(Math.max(0,f/Hi),.7)*.85}return n=.08+.92*l/x0.length,Iu.set(e,n),n}var Du=class{constructor(){this.k=0,this.p=new Float32Array(3072),this.n=new Int8Array(4096),this.t=new Float32Array(2048),this.c=new Uint8Array(4096),this.f=[]}point(t,e,n,s,r,o=1){if(this.k*3+3>this.p.length)for(let a of"pntc"){let c=new this[a].constructor(this[a].length*2);c.set(this[a]),this[a]=c}let l=this.k++;t=so(t),e=wa(e),this.p.set(t,l*3);for(let a=0;a<3;a++)this.n[l*4+a]=se(Math.round(e[a]*127),-127,127);this.t[l*2]=n,this.t[l*2+1]=s;for(let a=0;a<3;a++)this.c[l*4+a]=se((r.length?r[a]:r)*160,0,255);return this.c[l*4+3]=se(Lu(t,e)*o*255,0,255),l}face(t,e,n){ni.flip?this.f.push(t,n,e):this.f.push(t,e,n)}grid(t,e,n,s,r){for(let o=0;o<e-1;o++)for(let l=0;l<n-1;l++){if(r?.(o,l))continue;let a=t+o*n+l;s?(this.face(a,a+1,a+n),this.face(a+1,a+n+1,a+n)):(this.face(a,a+n,a+1),this.face(a+1,a+n,a+n+1))}}},Gi=null,lt=!0,Un=i=>Gi.shapes[i]||=new Du;function qc(i,t,e){let n=[Gi,lt];Gi={shapes:{},tiles:{pan:[],cover:[],disc:[],drip:[]}},lt=i,Pu(t);try{return e(),Gi}finally{[Gi,lt]=n}}var Vn=(...i)=>Pu(i.reduce((t,e)=>Math.imul(t^Math.round(e*1e3),1540483477)^t>>>13,7)),Yc=i=>i.length?i:[i,i,i],Ea=[[0,.132],[.132,.287],[.287,.422],[.422,.563],[.563,.707],[.707,.851],[.851,1]],Yv=[[1,0,0],[0,1,0],[0,0,1]];function X(i,t,e,{R:n=Yv,r:s=.006,seg:r=1,grain:o=2,scale:l=1,tint:a=1,rough:c=0,lump:h=.15,col:f=null,skip:u="",even:p=!1,keep:g=!1}={}){let x=[j(),j()],d=Qe()<.5,m=p?1:j(.87,1.07),M=[j(-50,50),j(-50,50),j(-50,50)],S=e.map(T=>T/2),y=[...e].sort((T,C)=>T-C);if(!lt&&!g&&y[1]<.07)return;let b=Un(i),w=Yc(a).map(T=>T*m),_=lt&&y[0]>.035;s=_?Math.min(s,Math.min(...S)*.95):0,lt||(c=0);let v=T=>{if(!_)return[-T,T];let C=c?Math.max(1,Math.ceil(2*(T-s)/r)):1,D=[-T];for(let L=0;L<=C;L++)D.push(-T+s+2*(T-s)*L/C);return D.push(T),D},A=S.map(v);for(let T=0;T<3;T++){let[C,D]=[0,1,2].filter(L=>L!==T);for(let L of[-1,1]){if(u.includes("xyz"[T]+(L<0?"-":"+")))continue;let P=T!==o?o:C,U=T!==o?C===o?D:C:D,O=b.k;for(let B of A[C])for(let Q of A[D]){let z=[0,0,0];z[C]=B,z[D]=Q,z[T]=L*S[T];let q=[0,0,0],et=z;if(q[T]=L,_){let $=z.map((vt,wt)=>se(vt,-(S[wt]-s),S[wt]-s));q=re([z[0]-$[0],z[1]-$[1],z[2]-$[2]]),et=Gt($,q,s)}c&&(et=Gt(et,q,c*Is(et[0]+M[0],et[1]+M[1],et[2]+M[2],h)));let ft=z[U]/l+x[0]+T*.37,Et=z[P]/l+x[1];f&&(ft=f[0]+.012+(f[1]-f[0]-.024)*se((z[U]*(d?-1:1)+S[U])/(2*S[U]),0,1)),b.point(Gt(eo(n,et),t),eo(n,q),ft,Et,w)}b.grid(O,A[C].length,A[D].length,L>0==(T===1))}}}function rt(i,t,e,n,{up:s=[0,0,1],mat:r="timber",...o}={}){let l=re(Gt(t,i,-1));Math.abs(p0(l,s))>.95&&(s=[0,1,0]);let a=re(Ze(s,l));X(r,[0,1,2].map(c=>(i[c]+t[c])/2),[e,n,Math.hypot(...Gt(t,i,-1))],{R:[a,Ze(l,a),l],r:.012,seg:.6,...o})}function dt(i,t,e,n,{r1:s=n,sides:r=10,rows:o=1,tint:l=1,scale:a=1,cap:c=!0,bulge:h=null,open:f=1,keep:u=!1}={}){let p=j(.9,1.05),g=[j(),j()];if(!lt){if(Math.max(n,s)<.035&&!u)return;r=Math.min(r,6),o=Math.min(o,5)}let x=Gt(e,t,-1),d=Math.hypot(...x),m=re(x),M=re(Ze(Math.abs(m[1])<.9?[0,1,0]:[1,0,0],m)),S=Ze(m,M),y=Un(i),b=y.k,w=Yc(l).map(v=>v*p),_=v=>h?h(v):n+(s-n)*v;for(let v=0;v<=o;v++){let A=v/o,T=_(A),C=(_(Math.min(1,A+.01))-_(Math.max(0,A-.01)))/(.02*d);for(let D=0;D<=r;D++){let L=D/r*2*Math.PI,P=Gt(Gt([0,0,0],M,Math.cos(L)),S,Math.sin(L));y.point(Gt(Gt(t,m,A*d),P,T),re(Gt(P,m,-C)),L*Math.max(n,s)/a+g[0],A*d/a+g[1],w,f)}}if(y.grid(b,o+1,r+1,!0),!!c)for(let[v,A]of[[0,-1],[1,1]]){let T=m.map(U=>U*A),C=_(v),D=Gt(t,m,v*d),L=y.point(D,T,g[0],g[1],w.map(U=>U*.8),f),P=[];for(let U=0;U<=r;U++){let O=U/r*2*Math.PI;P.push(y.point(Gt(Gt(D,M,C*Math.cos(O)),S,C*Math.sin(O)),T,g[0]+C*Math.cos(O)/a,g[1]+C*Math.sin(O)/a,w.map(B=>B*.8),f))}for(let U=0;U<r;U++)A>0?y.face(L,P[U],P[U+1]):y.face(L,P[U+1],P[U])}}function Si(i,t,e,n,{uv:s=null,tint:r=1,flip:o=!1,both:l=!1,open:a=1,shade:c=null}={}){let h=Un(i),f=Yc(r);lt||(e=Math.max(1,Math.ceil(e/3)),n=Math.max(1,Math.ceil(n/3)));for(let u of l?[1,-1]:[1]){let p=u>0===o,g=h.k;for(let x=0;x<=e;x++)for(let d=0;d<=n;d++){let m=x/e,M=d/n,S=.001,y=t(m,M),b=re(Ze(Gt(t(m,Math.min(1,M+S)),t(m,Math.max(0,M-S)),-1),Gt(t(Math.min(1,m+S),M),t(Math.max(0,m-S),M),-1)));p||(b=b.map(v=>-v));let w=s?s(m,M,y):[y[0],y[2]],_=c?c(m,M):1;h.point(y,b,w[0],w[1],f.map(v=>v*_),a)}h.grid(g,e+1,n+1,p)}}function ue(i,t,e,n,s,r,{holes:o=[],tint:l=1,shift:a=0,wave:c=.007,back:h=!1}={}){let f=typeof s=="function"?s:()=>s,u=Un(i),p=lt?.5:3,g=(_,v,A)=>{let T=[_,...A.filter(D=>D>_+.01&&D<v-.01).sort((D,L)=>D-L),v],C=[_];for(let D=1;D<T.length;D++){let L=Math.max(1,Math.ceil((T[D]-T[D-1])/p));for(let P=1;P<=L;P++)C.push(T[D-1]+(T[D]-T[D-1])*P/L)}return C},x=typeof s=="function",d=x?Math.max(f(t),f(e),f((t+e)/2)):s,m=g(t,e,[...o.flatMap(_=>[_[0],_[1]]),...x?[(t+e)/2]:[]]),M=g(n,d,o.flatMap(_=>[_[2],_[3]])),S=u.k,y=[0,h?1:-1,0],b=Yc(l),w=x?Math.min(f(t),f(e)):d;for(let _ of M)for(let v of m){let A=!x||_<=w?_:n+(_-w)/(d-w)*(f(v)-w)+w-n;u.point([v,r+(c&&lt?c*Is(v+a,A,3,1.3):0),A],y,v+a,so([0,0,A])[2],b)}u.grid(S,M.length,m.length,!h,(_,v)=>{let A=(m[v]+m[v+1])/2,T=(M[_]+M[_+1])/2;return o.some(C=>A>C[0]&&A<C[1]&&T>C[2]&&T<C[3])})}var $v=.22,io=.165;function _0(i,t,e,n,s,r,o=1){ni.flip&&(e=e.map(h=>-h));let l=so(t),a=se(.8+.3*(Qe()+Qe()-1),.4,1.15)*r,c=j(-.05,.07);Gi.tiles[i].push({m:[...wa(e),...wa(n).map(h=>h*o),...wa(s),...l],c:[a*(1+c),a,a*(1-c)],n:wa(s)})}function Vi(i,t,e,n,{keep:s=null,tint:r=.8,slip:o=.01,under:l=!0,rafters:a=.62,ends:c=!0,moss:h=0}={}){let f=Math.max(1,Math.round((e-t)/$v)),u=(e-t)/f,p=Math.floor(n/io),g=(x,d)=>{let m=re(Gt(i(x,d+.05),i(x,d-.05),-1)),M=re(Gt(i(x+.05,d),i(x-.05,d),-1)),S=Ze(M,m);return S[2]<0&&(S=S.map(y=>-y),M=M.map(y=>-y)),[M,m,S]};for(let x=0;x<f;x++)for(let[d,m,M]of[["pan",t+(x+.25)*u,0],["cover",t+(x+.75)*u,.034]]){let S=j(.92,1.06)*r;if(lt){for(let y=0;y<p;y++){let b=y*io;if(s&&!s(m,b+io/2))continue;let[w,_,v]=g(m,b+.08),A=j(-.02,.02)-.1,T=re(Gt(_,v,A)),C=re(Gt(w,_,j(-.03,.03)));_0(d,Gt(Gt(i(m,b-(Qe()<o?j(.01,.05):0)),v,.055+M),w,j(-.004,.004)),C,T,Ze(C,T)[2]<0?Ze(T,C):Ze(C,T),S*(1-h*$e(-.2,.8,Is(m,b,1,.9))*.35))}if(c&&(!s||s(m,.02))){let[y,b,w]=g(m,.05);_0(d==="cover"?"disc":"drip",Gt(i(m,-.006),w,.05+M),y,b,w,S)}}else{let y=0,b=n;if(s){for(;y<n&&!s(m,y);)y+=.1;for(b=y;b<n&&s(m,b);)b+=.1}if(b-y<.1)continue;let w=Un("lane"),_=w.k,v=3,A=d==="cover"?[[-.07,0,-.8],[-.04,.045,-.4],[.04,.045,.4],[.07,0,.8]]:[[-.09,.02,.3],[.09,.02,-.3]];for(let C=0;C<=v;C++){let D=Dt(y,b,C/v),[L,,P]=g(m,se(D,.05,n-.05));for(let[U,O,B]of A)w.point(Gt(Gt(i(m,D),L,U),P,.055+M+O),re(Gt(P,L,B)),m+U,D,[S*.5,S*.5,S*.5])}let[T]=g(m,n/2);w.grid(_,v+1,A.length,T[0]*g(m,n/2)[1][1]-T[1]*g(m,n/2)[1][0]>0)}}if(l){let[x,d]=g((t+e)/2,n/2),m=x[0]*d[1]-x[1]*d[0]>0;for(let[M,S]of[[.012,1],[-.012,-1]]){let y=Un("board"),b=y.k,w=lt?6:3,_=Math.max(2,Math.ceil((e-t)/(lt?.8:2)));for(let T=0;T<=w;T++)for(let C=0;C<=_;C++){let D=Dt(t,e,C/_),L=n*T/w;if(s)for(;L>0&&!s(D,L);)L-=.05;let P=g(D,se(L,.05,n-.05))[2];y.point(Gt(i(D,L),P,M),P.map(U=>U*S),L/2,D/2,.75)}let v=g(t,.1),A=Ze(Gt(i(e,.1),i(t,.1),-1),v[1])[2]>0;y.grid(b,w+1,_+1,A===S>0)}}if(lt&&a)for(let x=0;x<Math.round((e-t)/.24);x++){let d=t+.12+x*.24;if(d>e-.05||s&&!s(d,a*.7))continue;let m=g(d,.1)[2];dt("timber",Gt(i(d,.03),m,-.05),Gt(i(d,a),m,-.05),.034,{sides:5,tint:.8})}}function S0(){let i={},t=[ni,Gi,lt];ni=v0,lt=!0;let e=s=>{Gi={shapes:{}},s(Un("s"));let r=Gi.shapes.s;for(let o=0;o<r.k;o++)r.c[o*4+3]=255;return r},n=(s,r,o,l)=>a=>{let c=(s*s/4+r*r)/(2*r),h=Math.asin(Math.min(1,s/2/c)),f=p=>{let g=h*(p/l*2-1);return[[c*Math.sin(g),o*(c*Math.cos(g)-(c-r))],[Math.sin(g)*o,Math.cos(g)]]},u=a.k;for(let p of[0,io+.045])for(let g=0;g<=l;g++){let[x,d]=f(g);a.point([x[0],p,x[1]],[d[0],0,d[1]],x[0],p,.62)}a.grid(u,2,l+1,!0),u=a.k;for(let p of[0,-.02])for(let g=0;g<=l;g++){let[x]=f(g);a.point([x[0],0,x[1]+p],[0,-1,0],x[0],p,.6)}a.grid(u,2,l+1,!1)};return i.pan=e(n(.19,.036,-1,3)),i.cover=e(n(.145,.05,1,5)),i.disc=e(s=>{let o=s.point([0,-.012,.004],[0,-1,0],.5,.5,.42),l=[];for(let a=0;a<=10;a++){let c=a/10*2*Math.PI,h=Math.cos(c),f=Math.sin(c);l.push(s.point([h*.07,-.01,f*.054],re([h*.5,-1,f*.5]),h*.07,f*.05,.68))}for(let a=0;a<10;a++)s.face(o,l[a],l[a+1])}),i.drip=e(s=>{let r=[[-.088,0],[-.06,-.045],[0,-.08],[.06,-.045],[.088,0],[0,-.03]].map(([o,l])=>s.point([o,-.008,l],[o*3,-.95,l],o,l,.62));for(let[o,l]of[[0,1],[1,2],[2,3],[3,4]])s.face(r[5],r[o],r[l])}),[ni,Gi,lt]=t,i}function bi(i,t,e,n,s){if(!lt)return;let r=Un("grass");for(let o=0;o<s;o++){let l=j(0,6.283),a=n*j(.45,1.15),c=.0022*(1+n*5),h=[Math.cos(l),Math.sin(l),0],f=[-h[1],h[0],0],u=Gt([i,t,e],h,j(0,.02)),p=a*j(.15,.75),g=Qe()**2,x=j(.7,1.25),d=[Dt(.12,.36,g)*x,Dt(.2,.31,g)*x,Dt(.05,.13,g)*x],m=re(Gt([0,0,1],h,.35)),M=r.k;for(let S=0;S<4;S++){let y=S/3,b=Gt(Gt(u,h,y*y*p),[0,0,1],(y-.3*y**3)*a),w=c*(1-y)**.6;r.point(Gt(b,f,-w),m,0,y*n,d.map(_=>_*(.45+.55*y))),r.point(Gt(b,f,w),m,0,y*n,d.map(_=>_*(.45+.55*y)))}r.grid(M,4,2,!1)}}function tr(i,t,e,n,s,r,{dir:o=0,folds:l=3}={}){let a=j(0,6);Si("cloth",(c,h)=>{let f=.03*Math.sin(h*l*6.283+a)*(.4+c);return o?[i+f,t+h*n,e-c*s]:[i+h*n,t+f,e-c*s]},5,Math.max(6,Math.round(l*5)),{uv:(c,h)=>[h*n,c*s],tint:r})}var Ne=3.4,$c=2.2,xe=2,Ds=[0,1,0],On=(i,t)=>i.length?i.map(e=>e*t):[i*t,i*t,i*t],hs=[.95,.92,.87];var Wn=(i,t,e,n,s,r,o,l={})=>X("board",[i,t,e],[n,s,r],{scale:2,col:Ea[Math.floor(Qe()*7)],tint:On(o,j(.85,1.15)),r:.004,...l});function Fn(i,t,e,n,s,r,{w:o=.21,thick:l=.03,loose:a=.004,keep:c=!0}={}){let h=Math.max(1,Math.round((t-i)/o)),f=(t-i)/h;if(!lt){Qe(),X("board",[(i+t)/2,e,(n+s)/2],[t-i,l,s-n],{scale:2,tint:On(r,.9),keep:c,even:!0});return}for(let u=0;u<h;u++)Wn(i+(u+.5)*f,e+j(-1,1)*a,(n+s)/2,f-.006,l,s-n,r)}function we(i,t,e,n,s,r,{long:o=.75,tint:l=hs,rough:a=.004,grown:c=0}={}){let h=Math.max(1,Math.round((t-i)/o)),f=[0];for(let u=0;u<h;u++)f.push(f[u]+j(.7,1.35));for(let u=0;u<h;u++){let p=Dt(i,t,f[u]/f[h]),g=Dt(i,t,f[u+1]/f[h]),x=j(.78,1.05);X("stone",[(p+g)/2,s+r/2+j(-.006,.006),(e+n)/2],[g-p-.008,r,n-e-.006],{grain:0,r:.016,seg:.35,tint:On(l,x),rough:a,scale:1.1,skip:"y+",keep:!0,even:!0}),Qe()<c&&bi(j(p,g),s-.01,n,j(.06,.18),7)}}function Wi(i,t,e,n,s,r,o,{tint:l=1,sides:a="fblr",shift:c=0}={}){let h={tint:l,wave:0};a.includes("f")&&ue(i,t,e,r,o,n,{...h,shift:c}),a.includes("b")&&ut([e,s],{quarter:2},()=>ue(i,0,e-t,r,o,0,{...h,shift:c+3.1})),a.includes("l")&&ut([t,s],{quarter:-1},()=>ue(i,0,s-n,r,o,0,{...h,shift:c+5.3})),a.includes("r")&&ut([e,n],{quarter:1},()=>ue(i,0,s-n,r,o,0,{...h,shift:c+7.7}))}function Rn(i,t,e,n,s,{wood:r=1,kind:o="steps",lit:l=!1,foot:a=.24}={}){let h=e+(n-e)*a,f=i+.045,u=t-.045,p=a?h+.045/2:e+.045,g=n-.045,x={r:.004,tint:r},d={r:0,tint:On(r,.9)};X(l?"lamp":"paper",[(f+u)/2,s+.022,(p+g)/2],[u-f,.004,g-p],{r:0,tint:lt?1:[.62,.58,.52],keep:!0,even:!0,skip:"x-x+z-z+"}),a&&X("board",[(i+t)/2,s+.008,(e+h)/2],[t-i-.045,.016,h-e],{scale:2,col:Ea[1],tint:On(r,.95),keep:!0,skip:"y+"});for(let w of[i+.045/2,t-.045/2])rt([w,s,e],[w,s,n],.045,.045,{...x,up:Ds,keep:!0});for(let w of[e+.045/2,n-.045/2,...a?[h]:[]])rt([f,s,w],[u,s,w],.04,.045,{...x,keep:!0});if(!lt)return;let M=u-f,S=g-p,y=(w,_,v)=>rt([w,s+.004,v],[_,s+.004,v],.014,.013,d),b=(w,_,v)=>rt([w,s+.004,_],[w,s+.004,v],.013,.014,{...d,up:Ds});if(o==="grid"){let w=Math.max(2,Math.round(M/.1)),_=Math.max(3,Math.round(S/.13));for(let v=1;v<w;v++)b(f+M*v/w,p,g);for(let v=1;v<_;v++)y(f,u,p+S*v/_)}else if(o==="long"){let w=Math.max(3,Math.round(M/.065));for(let _=1;_<w;_++)b(f+M*_/w,p,g);for(let _ of[.06,.12,.47,.53,.88,.94])y(f,u,p+S*_)}else{let w=Math.min(M,S)*.17;for(let _ of[1,2]){let v=w*_;for(let A of[f+v,u-v])b(A,p+v,g-v);for(let A of[p+v,g-v])y(f+v,u-v,A)}for(let[_,v]of[[p,p+2*w],[g-2*w,g]])b((f+u)/2,_,v);for(let _ of[.3,.5,.7])for(let[v,A]of[[f,f+2*w],[u-2*w,u]])y(v,A,p+S*_)}}var er=(i,t,e,n,s,r,{sill:o=!0,w:l=.11}={})=>{for(let a of[i,t])rt([a,s,e],[a,s,n],.14,l,{up:Ds,tint:r,keep:!0,rough:.003});rt([i-.12,s-.01,n+.03],[t+.12,s-.01,n+.03],.16,.12,{tint:r,keep:!0,rough:.004}),o&&rt([i-.09,s-.03,e-.02],[t+.09,s-.03,e-.02],.2,.08,{tint:r,keep:!0,rough:.004})},b0=(i,t,e=.13)=>{we(i,t,0,e,-.38,.42,{long:t-i,rough:.006})};function wi(i,t,e,n=.17,s=[1,1,1],r=.25){dt("iron",[i,t,e+n*1.1],[i,t,e+n+r],.006,{sides:4,cap:!1}),dt("glow",[i,t,e-n*.95],[i,t,e+n*.95],n,{sides:14,rows:8,bulge:o=>n*(.45+.55*Math.sqrt(Math.max(0,1-(o*2-1)**4))),tint:s,open:1,keep:!0});for(let o of[-1,1])dt("iron",[i,t,e+o*n*.92],[i,t,e+o*n*1.12],n*.5,{sides:10});if(lt)for(let o=0;o<5;o++)dt("cloth",[i+j(-.01,.01),t+j(-.01,.01),e-n*1.1],[i+j(-.02,.02),t,e-n*1.1-.16],.005,{sides:3,cap:!1,tint:[.5,.08,.05]})}var ro=(i,t=[],e=i.foot)=>{let n=t.find(s=>s[2]<e);ue(i.wall,0,xe,e,Ne,.03,{holes:t,tint:i.tone,shift:i.shift});for(let[s,r]of n?[[0,n[0]],[n[1],xe]]:[[0,xe]])e&&r-s>.05&&(e>.4?(we(s,r,0,.3,-.03,.12,{grown:i.age*.5}),we(s,r,.3,e,-.02,.1)):we(s,r,0,e,-.03,.12,{grown:i.age*.5}))},Zv={blank:i=>ro(i),door(i){let t=[.52,1.48,0,2.2];ro(i,[t]),er(t[0],t[1],0,t[3],.02,i.wood,{sill:!1}),Fn(t[0]+.05,t[1]-.05,.09,.1,t[3],On(i.wood,.95),{w:.18});for(let e of[.5,1.7])Wn(1,.07,e,t[1]-t[0]-.14,.03,.1,i.wood,{grain:0});dt("iron",[1.32,.07,1.1],[1.32,.03,1.1],.035,{sides:8}),b0(.45,1.55)},gate(i){ro(i,[[.2,1.8,0,2.55]]);for(let e of[.11,1.89])X("stone",[e,.02,1.25],[.2,.2,2.5],{tint:hs,r:.012,rough:.003,seg:.5,keep:!0});X("stone",[1,0,2.66],[2,.26,.28],{grain:0,tint:hs,r:.015,rough:.003,seg:.5,keep:!0});for(let[e,n]of[[2.84,.1],[2.9,.16]])X("stone",[1,-.02,e],[2+n,.3+n,.06],{grain:0,tint:hs,keep:!0});b0(.05,1.95,.16);for(let e of[0,1])ut([e?1.8:.2,0,0],{mirrored:!!e},()=>{if(Fn(.02,.795,.1,.14,2.52,i.door,{w:.26,thick:.05,loose:0}),lt)for(let n=0;n<6;n++)for(let s=0;s<5;s++)dt("iron",[.1+s*.15,.08,.3+n*.4],[.1+s*.15,.05,.3+n*.4],.02,{sides:6,tint:1.2});if(dt("iron",[.66,.08,1.15],[.66,.045,1.15],.06,{sides:10}),lt)for(let n=0;n<12;n++){let s=n/12*6.283,r=(n+1)/12*6.283;dt("iron",[.66+.055*Math.sin(s),.035,1.08+.055*Math.cos(s)],[.66+.055*Math.sin(r),.035,1.08+.055*Math.cos(r)],.007,{sides:5,cap:!1,tint:1.6})}})},window(i){let t=[.42,1.58,1,2.4];if(ro(i,[t]),i.wall==="brick")for(let[e,n,s,r,o]of[[.3,1.7,.88,1,-.05],[.32,1.68,2.4,2.56,-.03]])X("stone",[(e+n)/2,o+.1,(s+r)/2],[n-e,.2,r-s],{grain:0,tint:hs,keep:!0,rough:.003});else er(t[0],t[1],t[2],t[3],.02,i.wood);Rn(t[0]+.05,.997,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit}),Rn(1.003,t[1]-.05,t[2]+.02,t[3],.072,{wood:i.leaf,kind:i.lattice,lit:i.lit})},bars(i){let t=[.6,1.4,1.35,2.15];ro(i,[t]),er(t[0],t[1],t[2],t[3],.02,i.wood);for(let e=1;e<6;e++)dt("timber",[t[0]+.8*e/6,.05,t[2]],[t[0]+.8*e/6,.05,t[3]],.02,{sides:7,tint:i.wood});X(i.lit?"lamp":"dark",[1,.12,1.75],[.8,.02,.8],{keep:!0})},boards(i){we(0,xe,0,.16,-.1,.2,{long:1}),rt([0,.03,.21],[xe,.03,.21],.16,.1,{tint:i.wood,keep:!0}),Fn(.08,1.92,.05,.26,2.55,i.wood,{w:.2,loose:.008}),rt([0,.02,2.61],[xe,.02,2.61],.15,.13,{tint:i.wood,keep:!0,rough:.003});for(let t of[0,1,2])Rn(.09+t*.61,.69+t*.61,2.68,3.3,.06,{wood:i.leaf,kind:"grid",lit:i.lit,foot:0});Wn(1,.015,1.35,1.9,.05,.09,i.wood,{grain:0,keep:!0})},leaves(i){we(0,xe,0,.16,-.12,.22,{long:1}),rt([0,.03,.2],[xe,.03,.2],.14,.09,{tint:i.wood,keep:!0});for(let t=0;t<4;t++)Rn(.09+t*.455,.54+t*.455,.25,2.62,.05,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:.36});rt([0,.02,2.68],[xe,.02,2.68],.14,.11,{tint:i.wood,keep:!0});for(let t of[0,1])Rn(.09+t*.91,1+t*.91,2.74,3.3,.06,{wood:i.leaf,kind:"grid",lit:i.lit,foot:0})},shop(i,t){we(0,xe,0,.16,-.1,.2,{long:1}),rt([0,.02,2.61],[xe,.02,2.61],.15,.13,{tint:i.wood,keep:!0});for(let s of[0,1,2])Rn(.09+s*.61,.69+s*.61,2.68,3.3,.06,{wood:i.leaf,kind:"grid",lit:!0,foot:0});let e=2.4,n=On(i.wood,.8);X("dark",[1,e+.03,1.5],[1.9,.02,3],{keep:!0});for(let s of[.045,1.955])X("dark",[s,e/2+.02,1.5],[.01,e,3],{keep:!0});X("board",[1,e/2,.13],[1.9,e,.06],{grain:1,scale:2,tint:n,keep:!0,even:!0}),ut([0,0],{},()=>{Fn(.05,1.95,e,.16,2.9,n,{w:.24}),ut([0,0],{quarter:1},()=>Fn(0,e,-.08,.16,2.9,n,{w:.24})),ut([xe,e],{quarter:-1},()=>Fn(0,e,-.08,.16,2.9,n,{w:.24})),X("board",[1,e/2,2.92],[1.9,e,.04],{grain:1,scale:2,tint:On(n,.7),keep:!0,even:!0})}),X("board",[1,.55,.62],[1.5,.42,.9],{grain:0,scale:2,col:Ea[4],tint:i.wood,keep:!0}),Wn(1,.53,1.1,1.62,.54,.05,On(i.wood,1.2),{grain:0,keep:!0});for(let s of[.95,1.5,2.05])Wn(1,e-.18,s,1.86,.3,.035,i.wood,{grain:0,keep:!0});Kv(i.trade,e);for(let s=0;s<3;s++)Wn(.13+s*.035,.02-s*.035,1.38,.2,.03,2.3,i.wood);wi(1,.9,2.45,.14,[1,.85,.6],.25)},hatch(i){let t=[.3,1.7,.95,2.1];ro(i,[t]),er(t[0],t[1],t[2],t[3],.02,i.wood),Wn(1,-.12,.96,1.6,.42,.05,On(i.wood,1.1),{grain:0,keep:!0}),X("dark",[1,.16,1.5],[1.5,.02,1.3],{keep:!0});let e=ke(-1.05,0,0);X("board",[1,-.42,2.34],[1.38,.03,1],{R:e,scale:2,tint:i.wood,keep:!0});for(let n of[.4,1.6])rt([n,-.78,2.08],[n,-.02,1.35],.025,.025,{tint:i.wood});for(let n=0;n<4;n++)Aa(.5+n*.33,-.13,.985,j(.35,.55),n)}},Jv=[[.62,.42,.26],[.34,.2,.13],[.72,.74,.68],[.3,.36,.34]];function Aa(i,t,e,n,s=0){let r=Jv[s%4].map(l=>l*j(.8,1.1)),o=.5*n;dt("pot",[i,t,e],[i,t,e+o],.2*n,{sides:12,rows:9,bulge:l=>n*(.12+.1*Math.sin(Math.min(1,l*1.15)*2.7)-(l>.86?.02:0)+(l>.94?.02:0)),tint:r,keep:n>.8}),dt("cloth",[i,t,e+o],[i,t,e+o+.03*n],.13*n,{sides:10,tint:[.5,.12,.09],keep:n>.8})}function Kv(i,t){for(let e of[.97,1.52,2.07])for(let n=0;n<6;n++){let s=.28+n*.29;i==="cloth"?X("cloth",[s,t-.18,e+.14],[.24,.22,.28],{r:.03,tint:[[.12,.2,.42],[.55,.12,.1],[.8,.74,.6],[.2,.35,.3],[.55,.42,.16]][Math.floor(Qe()*5)]}):i==="lanterns"?dt("glow",[s,t-.18,e+.02],[s,t-.18,e+.32],.12,{sides:10,rows:6,bulge:r=>.13*Math.sqrt(Math.max(.1,1-(r*2-1)**4)),tint:[[1,.4,.3],[1,.9,.7],[.9,.75,.4]][n%3].map(r=>r*.5)}):i==="baskets"?dt("straw",[s,t-.18,e],[s,t-.18,e+j(.14,.26)],.13,{r1:.15,sides:10,tint:j(.7,1.1)}):Aa(s,t-.18,e,j(.42,.62),Math.floor(Qe()*4))}for(let e=0;e<3;e++){let n=.5+e*.45;i==="cloth"?X("cloth",[n,.55,1.17],[.36,.3,.09],{r:.03,tint:[[.12,.2,.42],[.75,.7,.58],[.5,.12,.1]][e]}):i==="baskets"?dt("straw",[n,.55,1.13],[n,.55,1.2],.15,{r1:.19,sides:12,tint:1}):Aa(n,.55,1.13,.4,e)}}var Nu=(i,t=[])=>ue(i.wallUp,0,xe,0,$c,.03,{holes:t,tint:i.tone,shift:i.shift}),w0={blank:i=>Nu(i),window(i){let t=[.5,1.5,.5,1.7];if(Nu(i,[t]),i.wallUp==="brick")for(let[e,n,s,r]of[[.4,1.6,.4,.5],[.42,1.58,1.7,1.82]])X("stone",[1,.06,(s+r)/2],[n-e,.2,r-s],{grain:0,tint:hs,keep:!0});else er(t[0],t[1],t[2],t[3],.02,i.wood,{w:.08});Rn(t[0]+.03,.997,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0}),Rn(1.003,t[1]-.03,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0})},shutters(i){let t=[.6,1.4,.55,1.65];if(Nu(i,[t]),er(t[0],t[1],t[2],t[3],.02,i.wood,{w:.08}),Qe()<.5?.9:0){X(i.lit?"lamp":"dark",[1,.12,1.1],[.8,.02,1.1],{keep:!0});for(let n of[0,1])ut([n?1.4:.6,-.02,0],{mirrored:!!n,angle:0},()=>ut([0,0,0],{angle:-2.2},()=>Fn(0,.4,0,.57,1.64,i.leaf,{w:.13})))}else Fn(.62,1.38,.06,.57,1.64,i.leaf,{w:.19})},planks(i){Fn(.05,1.95,.04,.05,$c-.1,i.wood,{w:.19,loose:.007})},band(i){Fn(.05,1.95,.05,.05,.75,i.wood,{w:.24}),rt([0,.02,.8],[xe,.02,.8],.14,.08,{tint:i.wood,keep:!0});for(let t=0;t<3;t++)Rn(.09+t*.61,.69+t*.61,.85,2,.05,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0})},balcony(i){w0.band(i);let t=-.62,e=i.wood;rt([0,t,.92],[xe,t,.92],.09,.07,{tint:e,keep:!0}),rt([0,t,.12],[xe,t,.12],.06,.06,{tint:e,keep:!0}),rt([0,t,.7],[xe,t,.7],.04,.045,{tint:e});for(let n=1;n<14;n++){let s=n/7;rt([s,t,.12],[s,t,.7],.022,.03,{up:Ds,tint:e})}lt||X("board",[1,t,.42],[2,.01,.56],{tint:On(e,.55),keep:!0,even:!0}),rt([.02,t,-.12],[.02,t,$c-.1],.1,.1,{up:Ds,tint:e,keep:!0}),X("board",[1,t/2,-.03],[xe,-t+.12,.06],{grain:0,scale:2,tint:e,keep:!0});for(let n of[.05,1.05])rt([n,0,-.12],[n,t-.12,-.12],.1,.13,{tint:e,keep:!0})}};function Xi(i,t,e,n,{kind:s="plain",tint:r=.62}={}){let o=Math.max(2,Math.round((t-i)/.8)),l=c=>n(c)+(s==="plain"?.06:.22)*Math.abs((c-(i+t)/2)/((t-i)/2))**5,a=(c,h,f,u,p=.01)=>{for(let g=0;g<o;g++){let x=Dt(i,t,g/o),d=Dt(i,t,(g+1)/o);rt([x,e,l(x)+f],[d+.004,e,l(d)+f],c,h,{mat:"stone",r:p,tint:u,keep:!0,even:!0,skip:g&&g<o-1?"z-z+":""})}};if(a(.3,.16,.04,On([1,1,1.02],r)),s==="plain"){a(.15,.07,.15,On([1,1,1.02],r*.75));return}a(.2,.05,.145,.42),a(.1,.16,.24,.72),a(.22,.05,.345,.42),a(.13,.08,.41,.6,.03);for(let c of[0,1]){let h=c?t:i,f=c?1:-1;for(let u=0;u<4;u++)X("stone",[h+f*(.03+.1*u),e,l(h)+.36+.02*u+.025*u*u],[.2,.12-.016*u,.15-.02*u],{R:ke(0,-f*.26*u,0),r:.025,tint:.5,keep:!0})}}function jv(i,t,e,{out:n=1.05,drop:s=.5,wood:r=1,props:o=!0,tint:l=.8}={}){let a=Math.hypot(n,s);Vi((u,p)=>[u,-n+p*n/a,e-s+p*s/a+.02*Math.sin((u-i)*1.3)-.02],i,t,a,{tint:l,rafters:a-.08}),X("stone",[(i+t)/2,-.03,e+.09],[t-i,.16,.12],{grain:0,tint:.6,keep:!0});let h=-n+.24,f=e-s+.24*s/n-.14;if(rt([i,h,f],[t,h,f],.09,.12,{tint:r,keep:!0}),o)for(let u=i+.05;u<=t+.01;u+=xe){let p=Math.min(u,t-.05);rt([p,.02,f-.02],[p,h-.12,f-.02],.08,.1,{tint:r,keep:!0}),rt([p,0,f-.62],[p,h+.06,f-.06],.07,.08,{tint:r,keep:!0})}Pe(i,t,-n,0,e-s,e-s+.1)}function Qv(i,t,e,n,{tone:s,front:r=.62,foot:o=.6,shift:l=0,mat:a="lime"}={}){let h=i+2*r,f=(u,p,g)=>{for(let[y,b]of[[.05,.02],[.1,.08]])X("stone",[(u+p)/2,.32/2,g+b],[p-u+2*y,.32+2*y,.058],{grain:0,tint:hs,keep:!0,even:!0});let x=.32/2,d=.38,m=u-.2,M=p+.2,S=Math.hypot(d,.24);for(let y of[-1,1])Vi((b,w)=>[b,x+y*(d-w*d/S),g+.1+w*.24/S],m,M,S,{tint:.72,under:!0,rafters:0,slip:0});Xi(m,M,x,()=>g+.36,{kind:"plain",tint:.5});for(let[y,b]of[[m,-1],[M,1]])for(let w=0;w<3;w++)X("stone",[y+b*(.02+.09*w),x,g+.5+.03*w*w],[.14,.13-.02*w,.11-.015*w],{R:ke(0,-b*.25*w,0),r:.02,tint:.45,keep:!0})};if(n==="round"){let u=x=>t+.35+(e+.25-t)*$e(0,1,1-Math.abs(x-i/2)/(i*.42))**.8,p=lt?26:12,g=x=>-r*.5+(i+r)*x/p;Wi(a,0,i,0,.32,o,t-.4,{tint:s,shift:l});for(let x=0;x<p;x++){let d=g(x),m=g(x+1),M=S=>Dt(u(d),u(m),(S-d)/(m-d));ue(a,d,m,t-.4,M,0,{tint:s,wave:0,shift:l}),ut([m,.32],{quarter:2},()=>ue(a,0,m-d,t-.4,S=>M(m-S),0,{tint:s,wave:0,shift:l})),rt([d,.32/2,u(d)+.04],[m,.32/2,u(m)+.04],.32+.22,.09,{mat:"stone",tint:.62,keep:!0,even:!0,r:.02}),rt([d,.32/2,u(d)+.13],[m,.32/2,u(m)+.13],.24,.1,{mat:"stone",tint:.45,keep:!0,even:!0,r:.03})}for(let[x,d]of[[g(0),-1],[g(p),1]])ut([x,d<0?.32:0],{quarter:d},()=>ue(a,0,.32,t-.4,u(x),0,{tint:s,wave:0}))}else{Wi(a,0,i,0,.32,o,t-.35,{tint:s,shift:l});let u=n==="step5"?2:1,p=h/(2*u+1),g=Array.from({length:u+1},(x,d)=>Dt(e+.42,t+.5,d/u));for(let x=-u;x<=u;x++){let d=-r+(x+u)*p,m=g[Math.abs(x)];if(Wi(a,d,d+p,0,.32,t-.35,m,{tint:s,shift:l+d,sides:"fblr"}),f(d,d+p,m),Math.abs(x)===u)for(let M=0;M<4;M++){let S=r*(M+1)/4;X("stone",[x<0?-S/2:i+S/2,.32/2,t-.7+.09*M],[S,.32+.02,.088],{grain:0,tint:hs,keep:!0,even:!0})}}}we(0,i,0,.3,-.03,.12,{long:.9}),o>.4&&we(0,i,.3,o,-.02,.1);for(let u of[[0,-1],[i,1]])ut([u[0],u[1]<0?.32:0],{quarter:u[1]},()=>we(0,.32,0,o,-.02,.1,{long:.4}))}var ee={plain:[1.25,1.2,1.12],dark:[.72,.62,.56],grey:[1.35,1.36,1.36],green:[.62,.92,.74],blue:[.62,.8,.95],red:[1.1,.58,.44]},t2={white:[1,.985,.95],cream:[1,.93,.78],ochre:[.98,.82,.55],blue:[.8,.9,.98],rose:[1,.84,.74],grey:[.86,.86,.84]},T0=i=>(i.inn?i.upper:i.ground).length*xe+(i.gable&&i.gable!=="timber"?.64:0);function Zc(i,t){let e={depth:8,wall:"lime",wallUp:i.wall||"lime",gable:"timber",tone:"white",wood:"plain",leafs:null,door:[.62,.5,.46],lattice:"steps",slope:.56,sag:.05,ridge:"plain",foot:.3,age:.4,eave:.75,jut:0,lit:!1,trade:"jars",tile:.8,pent:!1,upper:null,...i};e.tone=t2[e.tone]||e.tone,e.leaf=ee[e.leafs||e.wood],e.wood=ee[e.wood]||e.wood,e.inn&&(e.ground=e.upper.map(()=>null));let n=e.ground.length,s=e.gable!=="timber",r=s?.32:0,o=n*xe,l=o+2*r,a=e.depth,c=e.upper?Ne+$c:Ne,h=a/2+e.eave,f=h*e.slope,u=e.eave/h,p=A=>f*(.76*A+.24*A*A),g=c+.16-p(u),x=g+f,d=s?0:.38,m=(A,T)=>-e.sag*Math.sin(Math.PI*T)-e.sag*1.4*T*Math.sin(Math.PI*se(A/l,0,1)),M=A=>g+p(1-Math.abs(A-a/2)/h),S=A=>e.ground[A]==="shop";if(e.ground.forEach((A,T)=>A&&Pe(r+T*xe,r+(T+1)*xe,S(T)?2.4:.05,a,0,Ne)),e.ground.some((A,T)=>S(T))&&Pe(r,r+o,.1,a,2.95,Ne),e.upper&&Pe(r,r+o,.05-e.jut,a,Ne,c),s)for(let A of[0,l-r])Pe(A,A+r,-.1,a+.1,0,c+.6);for(let A=0;A<5;A++)for(let T of[0,1]){let C=-e.eave+h*A/5,D=-e.eave+h*(A+1)/5,L=M(C);Pe(-d,l+d,T?a-D:C,T?a-C:D,L-.06,L+.04)}e.ground.forEach((A,T)=>ut([r+T*xe,0],{},()=>{Vn(t,T,1),e.shift=t*1.7+T*xe,A&&Zv[A](e,T)})),e.upper&&e.upper.forEach((A,T)=>ut([r+T*xe,-e.jut,Ne],{},()=>{Vn(t,T,2),e.shift=t*2.3+T*xe,w0[A](e,T)})),Vn(t,3);let y=e.wall!=="brick";if(y)for(let A=0;A<=n;A++){let T=r+se(A*xe,.08,o-.08);dt("stone",[T,-.02,0],[T,-.02,.2],.15,{r1:.13,tint:hs,sides:12,keep:!0}),rt([T,-.02,.18],[T,-.02,Ne],.17,.17,{up:Ds,tint:e.wood,rough:.005+e.age*.006,keep:!0,r:.02}),e.upper&&rt([T,-.02-e.jut,Ne-.1],[T,-.02-e.jut,c+.05],.15,.15,{up:Ds,tint:e.wood,rough:.005,keep:!0,r:.02})}if((y||e.upper)&&(rt([r,-.03-e.jut,Ne-.06],[r+o,-.03-e.jut,Ne-.06],.18,.2,{tint:e.wood,rough:.005,keep:!0}),rt([r,-.03-e.jut,c+.02],[r+o,-.03-e.jut,c+.02],.17,.18,{tint:e.wood,rough:.005,keep:!0})),e.jut){X("board",[r+o/2,-e.jut/2,Ne-.12],[o,e.jut,.05],{grain:0,scale:2,tint:e.wood,keep:!0,even:!0});for(let A=0;A<=n*2;A++){let T=r+se(A*xe/2,.06,o-.06);rt([T,.2,Ne-.2],[T,-e.jut-.12,Ne-.2],.1,.14,{tint:e.wood,keep:!0})}for(let A=0;A<=n;A++){let T=r+se(A*xe,.08,o-.08);rt([T,0,Ne-.85],[T,-e.jut+.05,Ne-.26],.08,.1,{tint:e.wood,keep:!0})}}e.pent&&jv(r-(s?0:.2),r+o+(s?0:.2),Ne+.12,{wood:e.wood,tint:e.tile});let b=Math.max(0,e.jut);Vn(t,4),ut([l-r,a],{quarter:2},()=>{ue(e.wall==="brick"?"brick":"lime",0,o,0,c,0,{tint:e.tone,shift:t})});for(let A of[0,1])ut(A?[l,0]:[0,a],{quarter:A?1:-1},()=>{if(Vn(t,5,A),s)return Qv(a,c,x,e.gable,{tone:e.tone,shift:t*3.1+A*11,foot:Math.max(.3,e.foot)});let T=e.side||(e.wall==="brick"?"brick":e.wall==="clay"?"clay":"lime"),C=t*3.7+A*13;ue(T,0,a,e.foot,c,.03,{tint:e.tone,shift:C}),we(0,a,0,e.foot,-.03,.12,{long:.9,grown:e.age*.6}),ue(e.plankGable?"board":T,0,a,c,U=>M(U)-.06,.05,{tint:e.plankGable?On(e.wood,.9):e.tone,shift:C});let D=e.wood,L={tint:D,keep:!0,rough:.005},P=Math.round(a/2);for(let U=0;U<=P;U++){let O=se(U*a/P,.08,a-.08);rt([O,0,.1],[O,0,Math.max(c,U&&U<P?M(O)-.12:c)],.13,.15,{up:Ds,...L})}if(rt([0,-.01,c],[a,-.01,c],.14,.17,L),e.upper&&rt([0,-.01,Ne],[a,-.01,Ne],.14,.17,L),rt([a*.25,-.01,M(a*.25)-.35],[a*.75,-.01,M(a*.25)-.35],.12,.14,L),e.jut){let[U,O]=A?[-e.jut,0]:[a,a+e.jut];ue("board",U,O,Ne-.12,B=>M(B)-.06,.03,{tint:On(D,.9),shift:O}),rt([U,-.01,Ne-.06],[O,-.01,Ne-.06],.12,.16,L),rt([U,-.01,c],[O,-.01,c],.12,.16,L)}e.sideWindow&&A===e.sideWindow-1&&ut([a/2-1.2,.02,e.upper?Ne:1],{},()=>{Rn(.7,1.7,.4,1.6,-.03,{wood:e.leaf,kind:"grid",lit:e.lit,foot:0}),er(.7,1.7,.4,1.6,-.02,D)});for(let U of[0,1]){let O=U?a+e.eave:-e.eave,B=5;for(let Q=0;Q<B;Q++){let z=Dt(O,a/2,Q/B),q=Dt(O,a/2,(Q+1)/B);rt([z,-d+.03,M(z)-.12],[q,-d+.03,M(q)-.12],.035,.2,{tint:D,keep:!0,even:!0})}}if(lt)for(let U=0;U<a*e.age*5;U++)bi(j(0,a),-.06,0,j(.06,.24),8)});Vn(t,6);let w=Math.hypot(h,f)*1.004,_=A=>(T,C)=>{let D=se(C/w,0,1.02),L=-e.eave-v(A)+D*(h+v(A));return[T,A?a-L:L,g+p(D)+m(T,D)+.05*Math.abs((T-l/2)/(l/2+d))**6]},v=A=>A?0:b;for(let A of[0,1])Vi(_(A),-d+(s?r:0),l+d-(s?r:0),w,{tint:e.tile,slip:.004+e.age*.03,moss:e.age});if(Xi(-d+(s?r:0),l+d-(s?r:0),a/2,A=>g+f+m(A,1)+.1,{kind:e.ridge}),lt&&e.age>.5)for(let A=0;A<o*4;A++){let T=j(0,l),C=j(.2,w-.3),D=_(0)(T,C);bi(D[0],D[1],D[2]+.1,j(.06,.2),7)}return{X:l,D:a,H:c,top:x,jut:e.jut}}var kn=[0,1,0],Ue=[.92,.89,.84],ye=[.95,.9,.82],_e=[.68,.67,.64],E0=[.6,.65,.5],Xe=[.76,.3,.23],me=[.58,.24,.19],Xn=[.78,.44,.34];var Ls=[.32,.36,.31],Cn=[.46,.4,.3];function e2(i,t,e){return[Dt(i[0],t[0],e),Dt(i[1],t[1],e),Dt(i[2],t[2],e)]}function Ca(i,t){let e=i.length-1,n=se(t,0,1)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,o=r*r,l=o*r,a=i[Math.max(0,s-1)],c=i[s],h=i[Math.min(e,s+1)],f=i[Math.min(e,s+2)];return[0,1,2].map(u=>.5*(2*c[u]+(-a[u]+h[u])*r+(2*a[u]-5*c[u]+4*h[u]-f[u])*o+(-a[u]+3*c[u]-3*h[u]+f[u])*l))}function Ra(i,t,e,{rows:n=18,sides:s=12,scale:r=1,tint:o=1,capEnd:l=!0,capStart:a=!1,twist:c=0}={}){let h=lt?n:Math.max(4,Math.round(n*.42)),f=lt?s:Math.max(6,Math.round(s*.55)),u=Un(i),p=u.k,g=o.length?o:[o,o,o],x=j(0,1),d=j(0,1),m=[],M=[0],S=[],y=[],b=[];for(let v=0;v<=h;v++){let A=Ca(t,v/h);m.push(A),v>0&&M.push(M[v-1]+Math.hypot(A[0]-m[v-1][0],A[1]-m[v-1][1],A[2]-m[v-1][2]))}for(let v=0;v<=h;v++){let A=m[Math.max(0,v-1)],T=m[Math.min(h,v+1)],C=re([T[0]-A[0],T[1]-A[1],T[2]-A[2]]);if(S.push(C),v===0){let D=Math.abs(C[2])<.9?[0,0,1]:[1,0,0],L=re(Ze(D,C));y.push(L),b.push(Ze(C,L))}else{let D=y[v-1],L=D[0]*C[0]+D[1]*C[1]+D[2]*C[2],P=[D[0]-C[0]*L,D[1]-C[1]*L,D[2]-C[2]*L],U=re(Math.hypot(...P)>1e-5?P:Ze([1,0,0],C));y.push(U),b.push(Ze(C,U))}}let w=Math.max(.03,e(.3,0)),_=(v,A)=>{let T=v/h,C=Math.max(.004,e(T,A)),D=Math.cos(A+T*c),L=Math.sin(A+T*c),P=[y[v][0]*D+b[v][0]*L,y[v][1]*D+b[v][1]*L,y[v][2]*D+b[v][2]*L];return[m[v][0]+P[0]*C,m[v][1]+P[1]*C,m[v][2]+P[2]*C]};for(let v=0;v<=h;v++){let A=v/h,T=M[v]/r+d,C=.88+.16*$e(0,.45,A);for(let D=0;D<=f;D++){let L=D/f*6.2831853,P=_(v,L),U=_(v,L+.08),O=_(v,L-.08),B=_(Math.min(h,v+1),L),Q=_(Math.max(0,v-1),L),z=[U[0]-O[0],U[1]-O[1],U[2]-O[2]],q=[B[0]-Q[0],B[1]-Q[1],B[2]-Q[2]],et=re(Ze(z,q)),ft=D/f*(6.2831853*w)/r+x;u.point(P,et,ft,T,g.map(Et=>Et*C))}}if(u.grid(p,h+1,f+1,!0),l){let v=u.point(m[h],S[h],x,d,g.map(T=>T*.85)),A=[];for(let T=0;T<=f;T++)A.push(u.point(_(h,T/f*6.2831853),S[h],x,d,g.map(C=>C*.85)));for(let T=0;T<f;T++)u.face(v,A[T],A[T+1])}if(a){let v=S[0].map(C=>-C),A=u.point(m[0],v,x,d,g.map(C=>C*.75)),T=[];for(let C=0;C<=f;C++)T.push(u.point(_(0,C/f*6.2831853),v,x,d,g.map(D=>D*.75)));for(let C=0;C<f;C++)u.face(A,T[C+1],T[C])}return{P:m,T:S,N:y,B:b,arc:M}}function Uu(i,t,e,n,s,r,o,{cell:l=.032,tint:a=Ue,slopeY:c=null}={}){let h=lt?l:l*2.8,f=Math.max(4,Math.ceil((s-n)/h)+1),u=Math.max(4,Math.ceil((e-t)/h)+1),p=Un(i),g=p.k,x=new Float32Array(f*u),d=1e-4;for(let S=0;S<f;S++)for(let y=0;y<u;y++){let b=y/(u-1),w=S/(f-1),_=o(t+(e-t)*b,n+(s-n)*w,b,w);x[S*u+y]=_,_>d&&(d=_)}let m=(S,y)=>x[se(S,0,f-1)*u+se(y,0,u-1)],M=a.length?a:[a,a,a];for(let S=0;S<f;S++)for(let y=0;y<u;y++){let b=y/(u-1),w=S/(f-1),_=Dt(t,e,b),v=Dt(n,s,w),A=m(S,y),T=(m(S,y+1)-m(S,y-1))/(2*(e-t)/(u-1)),C=(m(S+1,y)-m(S-1,y))/(2*(s-n)/(f-1)),D=.72+.32*se(A/d,0,1);if(c){let L=c(w),P=c(1)-c(0),U=s-n,O=Math.hypot(P,U),B=-U/O,Q=P/O,z=re([-T,B-C*Q,Q+C*B]);p.point([_,L+B*A,v+Q*A],z,_/1.1,w*O/1.1,M.map(q=>q*D))}else{let L=re([-T,-1,-C]);p.point([_,r-A,v],L,_/1.1,v/1.1,M.map(P=>P*D))}}p.grid(g,f,u,!0)}function nr(i,t,e,n,s=n,r=.45){let o=Un("ao"),l=o.k,a=10,c=[r,r,r],h=o.point([i,t,e+.009],[0,0,1],.5,.5,c,1);for(let f=0;f<=a;f++){let u=f/a*6.2831853;o.point([i+Math.cos(u)*n,t+Math.sin(u)*s,e+.009],[0,0,1],.5+.5*Math.cos(u),.5+.5*Math.sin(u),c,1)}for(let f=0;f<a;f++)o.face(h,l+1+f,l+2+f)}function n2(i,t,e,n=.22){let s=n*2.55;X("stone",[i,t,e+.06],[s,s,.12],{r:.018,seg:.3,rough:.004,tint:Ue,keep:!0}),dt("stone",[i,t,e+.11],[i,t,e+.31],n*1.24,{sides:lt?14:8,rows:lt?6:3,tint:ye,keep:!0,bulge:r=>n*(1.22+.14*Math.sin(Math.PI*se(r*1.15,0,1))-.18*$e(.65,1,r))})}function ui(i,t,e,n,s=.19,{tint:r=Xe,base:o=!0}={}){o&&n2(i,t,e,s);let l=o?e+.29:e;dt("redwood",[i,t,l],[i,t,n],s,{r1:s*.91,sides:lt?16:8,rows:lt?4:1,tint:r,keep:!0,scale:1.5}),lt&&dt("timber",[i,t,n-.14],[i,t,n-.04],s*1.04,{sides:12,tint:ee.dark})}function Pa(i,t,e,{dir:n=1,w:s=.52,h:r=.36,tint:o=me}={}){if(!lt)return;let l=n;X("redwood",[i+l*s*.45,t,e-r*.18],[s*.9,.09,r*.36],{grain:0,r:.014,tint:o}),X("timber",[i+l*s*.24,t,e-r*.52],[s*.48,.08,r*.38],{grain:0,r:.016,tint:ee.dark}),X("redwood",[i+l*s*.11,t,e-r*.82],[s*.22,.075,r*.26],{grain:0,r:.015,tint:o})}function ir(i,t,e,{scale:n=1,tint:s=me,beamTint:r=ee.dark}={}){let o=n;if(X("redwood",[i,t,e+.05*o],[.24*o,.24*o,.1*o],{r:.008,tint:s,keep:!0}),X("timber",[i,t,e+.14*o],[.58*o,.12*o,.1*o],{grain:0,r:.006,tint:r,keep:!0}),X("redwood",[i,t-.12*o,e+.16*o],[.13*o,.48*o,.1*o],{grain:1,r:.006,tint:s,keep:!0}),!!lt){for(let l of[-.23*o,.23*o])X("timber",[i+l,t,e+.22*o],[.11*o,.11*o,.07*o],{r:.005,tint:r});X("timber",[i,t-.22*o,e+.27*o],[.84*o,.12*o,.09*o],{grain:0,r:.005,tint:r}),rt([i,t+.18*o,e+.33*o],[i,t-.56*o,e+.21*o],.1*o,.11*o,{mat:"redwood",tint:s});for(let l of[-.34*o,0,.34*o])X("redwood",[i+l,t-.22*o,e+.34*o],[.11*o,.11*o,.07*o],{r:.005,tint:s})}}function A0(i,t,e,n,s,r){let o=(i+t)/2,l=(e+n)/2,a=t-i,c=n-e,h=r-s;if(Pe(i,t,e,n,s,r),X("stone",[o,l,s+h*.13],[a+.28,c+.28,h*.26],{grain:0,r:.022,seg:.6,rough:.006,tint:_e,keep:!0}),X("stone",[o,l,s+h*.29],[a+.14,c+.14,h*.09],{grain:0,r:.02,seg:.6,tint:Ue,keep:!0}),X("stone",[o,l,s+h*.56],[a-.06,c-.06,h*.46],{grain:0,r:.015,seg:.6,rough:.005,tint:_e,keep:!0}),X("stone",[o,l,s+h*.84],[a+.16,c+.16,h*.11],{grain:0,r:.02,seg:.6,tint:Ue,keep:!0}),X("stone",[o,l,r-h*.065],[a+.26,c+.26,h*.13],{grain:0,r:.024,seg:.6,rough:.004,tint:ye,keep:!0}),lt){let f=Math.max(4,Math.round(a/1.9));for(let p=0;p<=f;p++){let g=Dt(i+.1,t-.1,p/f);for(let x of[e-.01,n+.01])X("stone",[g,x,s+h*.56],[.22,.1,h*.45],{r:.012,tint:Ue})}let u=Math.max(3,Math.round(c/1.9));for(let p=1;p<u;p++){let g=Dt(e+.1,n-.1,p/u);for(let x of[i-.01,t+.01])X("stone",[x,g,s+h*.56],[.1,.22,h*.45],{r:.012,tint:Ue})}}}function Ti(i,t,e,{span:n=1.65,h:s=.92,tint:r=Ue}={}){let o=t[0]-i[0],l=t[1]-i[1],a=Math.hypot(o,l);if(a<.2)return;let c=Math.atan2(l,o),h=Math.max(1,Math.round(a/n));ut([i[0],i[1],e],{angle:c},()=>{for(let f=0;f<=h;f++){let u=a*f/h;X("stone",[u,0,s*.52],[.19,.19,s*1.04],{r:.018,seg:.3,rough:.004,tint:r,keep:!0}),X("stone",[u,0,s*1.06],[.23,.23,.06],{r:.015,tint:ye,keep:!0}),dt("stone",[u,0,s*1.09],[u,0,s*1.29],.085,{sides:lt?10:6,rows:lt?6:3,tint:ye,keep:!0,bulge:p=>.085*(.45+.65*Math.sin(Math.PI*Math.pow(p,.72)))*(1-.7*p*p*p)})}for(let f=0;f<h;f++){let u=a*f/h+.09,p=a*(f+1)/h-.09,g=p-u,x=(u+p)/2;if(!(g<.1)){if(X("stone",[x,0,.08],[g+.02,.16,.16],{grain:0,r:.015,tint:_e,keep:!0}),X("stone",[x,0,s*.51],[g,.09,s*.62],{grain:0,r:.01,rough:.003,tint:_e,keep:!0}),lt)for(let d of[-.048,.048])X("stone",[x,d,s*.72],[g*.82,.028,.055],{grain:0,r:.008,tint:r}),X("stone",[x,d,s*.28],[g*.82,.028,.055],{grain:0,r:.008,tint:r}),X("stone",[x,d,s*.5],[g*.26,.032,s*.26],{r:.015,tint:ye});X("stone",[x,0,s*.88],[g+.02,.17,.11],{grain:0,r:.02,rough:.004,tint:ye,keep:!0})}}})}function R0(i,t,e,n,s,r,{arch:o=.18,crossCards:l=2}={}){let a=Un(i),c=re(e),h=re(Ze(c,Math.abs(c[2])<.92?[0,0,1]:[1,0,0])),f=Ze(h,c),u=r.length?r:[r,r,r];for(let p=0;p<l;p++){let g=p===0?j(-.35,.35):p===1?1.15+j(-.25,.25):-1.05+j(-.25,.25),x=Math.cos(g),d=Math.sin(g),m=Gt(h.map(_=>_*x),f.map(_=>_*d)),M=Gt(f.map(_=>_*x),h.map(_=>-_*d)),S=re(Gt(M,[0,0,.65])),y=a.k,b=lt?2:1,w=lt?2:1;for(let _=0;_<=b;_++){let v=_/b,A=-o*v*v*s+.06*Math.sin(v*Math.PI)*s,T=.72+.38*v;for(let C=0;C<=w;C++){let D=C/w,L=(D-.5)*n*(.75+.45*Math.sin(v*Math.PI*.85)),P=-Math.abs(D-.5)*.14*n,U=Gt(Gt(Gt(t,c,v*s),m,L),M,A+P);a.point(U,S,D,1-v,u.map(O=>O*T))}}a.grid(y,b+1,w+1,!1)}}function i2(i=1.48,t=.34){for(let n=0;n<8;n++){let s=(n+.5)/8*6.2831853,r=2*i*Math.tan(Math.PI/8)+.06;X("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.42],[.22,r,t*.84],{R:ke(0,0,s),grain:1,r:.02,rough:.006,tint:_e,keep:!0}),X("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.92],[.3,r+.04,t*.22],{R:ke(0,0,s),grain:1,r:.024,rough:.005,tint:ye,keep:!0})}if(Si("mud",(n,s)=>{let r=n*(i-.06),o=s*6.2831853,l=t*.58+.22*(1-n*n)+.03*Is(Math.cos(o)*r,Math.sin(o)*r,0,.4);return[Math.cos(o)*r,Math.sin(o)*r,l]},lt?5:2,lt?14:8,{uv:(n,s,r)=>[r[0]/1.2,r[1]/1.2],tint:[.52,.54,.44]}),lt)for(let n=0;n<18;n++){let s=j(0,6.283),r=j(.55,i-.22);bi(Math.cos(s)*r,Math.sin(s)*r,t*.65+.14*(1-(r/i)**2),j(.1,.24),7)}}function oo(i=8.2,t=1){Vn(t,41,i),i2(1.48,.34);let e=[.86,.83,.78],n=.22,s=j(-.55,.55),r=j(-.45,.45),o=[[0,0,n-.15],[s*.18,r*.18,n+i*.16],[s*.55+j(-.22,.22),r*.55+j(-.22,.22),n+i*.36],[s*.85+j(-.28,.28),r*.85+j(-.28,.28),n+i*.56],[s*.65+j(-.35,.35),r*.75+j(-.35,.35),n+i*.76],[s*.45+j(-.35,.35),r*.55+j(-.35,.35),n+i*.92]];Ra("bark",o,(p,g)=>{let x=Dt(.34,.055,Math.pow(p,.82)),d=.24*Math.exp(-p*10.5)*(.48+.52*Math.cos(5*g+.4)),m=.095*x*Math.sin(6*g+p*5.5)+.045*x*Math.cos(11*g-p*3);return x+d+m},{rows:24,sides:16,scale:.95,tint:e,twist:.55});let a=5;for(let p=0;p<a;p++){let g=p/a*6.283+.32+j(-.18,.18),x=j(.86,1.22),d=Math.cos(g),m=Math.sin(g),M=[[d*.06,m*.06,n+.36],[d*.34,m*.34,n+.22],[d*(x*.68),m*(x*.68),n+.11],[d*x,m*x,n-.08]];Ra("bark",M,(S,y)=>Dt(.135,.032,S)*(1+.12*Math.sin(4*y)),{rows:9,sides:8,scale:.7,tint:e.map(S=>S*.84)})}let c=[],h=Ca(o,.96);c.push({p:h,dir:[0,0,1],size:1.05});let f=11;for(let p=0;p<f;p++){let g=Dt(.36,.9,p/(f-1))+j(-.025,.025),x=Ca(o,se(g,.34,.93)),d=p*2.39996+j(-.26,.26),m=i*Dt(.42,.2,(g-.34)/.6)*j(.86,1.15),M=m*Dt(.24,.58,(g-.34)/.6),S=Math.cos(d),y=Math.sin(d),b=-y,w=S,_=j(-.34,.34)*m,v=[[x[0],x[1],x[2]-.04],[x[0]+S*m*.34+b*_*.3,x[1]+y*m*.34+w*_*.3,x[2]+M*.16],[x[0]+S*m*.7+b*_*.72,x[1]+y*m*.7+w*_*.72,x[2]+M*.64],[x[0]+S*m+b*_*.38,x[1]+y*m+w*_*.38,x[2]+M+j(.1,.38)]],A=Dt(.108,.052,(g-.34)/.6);Ra("bark",v,(D,L)=>{let P=1+.24*Math.exp(-D*10);return Dt(A,.015,Math.pow(D,.8))*P*(1+.06*Math.sin(5*L+D*4))},{rows:12,sides:10,scale:.72,tint:e});let T=re([v[3][0]-v[2][0],v[3][1]-v[2][1],v[3][2]-v[2][2]+.28]);c.push({p:v[3],dir:T,size:.96});let C=lt?4:2;for(let D=0;D<C;D++){let L=Dt(.28,.84,D/Math.max(1,C-1)),P=Ca(v,L),U=(D%2===0?1:-1)*(p%2===0?1:-1),O=d+U*j(.48,.92),B=m*j(.32,.5),Q=Math.cos(O),z=Math.sin(O),q=[P,[P[0]+Q*B*.52,P[1]+z*B*.52,P[2]+B*j(.12,.32)],[P[0]+Q*B,P[1]+z*B,P[2]+B*j(.28,.58)]];Ra("bark",q,ft=>Dt(A*.46,.011,ft),{rows:6,sides:7,scale:.55,tint:e});let et=re([Q,z,.42]);c.push({p:q[2],dir:et,size:.84}),c.push({p:q[1],dir:re([Q,z,.68]),size:.72})}}let u=lt?9:3;for(let p of c)for(let g=0;g<u;g++){let x=j(0,6.283),d=j(.04,.52)*p.size,m=[Math.cos(x)*d,Math.sin(x)*d,j(-.14,.34)*p.size],M=Gt(p.p,m),S=re([p.dir[0]*.42+Math.cos(x)*.82,p.dir[1]*.42+Math.sin(x)*.82,j(.12,.65)]),y=se((M[2]-i*.32)/(i*.65),0,1),b=j(.68,1.1)*(.68+.42*y),w=j(.48,.78)*p.size,_=j(.6,.94)*p.size;R0("cypress",M,S,w,_,[b*.88,b,b*.82],{arch:j(.08,.22),crossCards:lt?2:1})}}function qi(i=5.6,t=1){Vn(t,71,i);let e=lt?10:5;for(let n=0;n<e;n++){let s=j(0,6.283),r=j(.06,.58),o=Math.cos(s)*r,l=Math.sin(s)*r,a=i*j(.72,1.12),c=s+j(-.5,.5),h=a*j(.1,.24),f=[[o,l,-.05],[o+Math.cos(c)*h*.22,l+Math.sin(c)*h*.22,a*.35],[o+Math.cos(c)*h*.62,l+Math.sin(c)*h*.62,a*.7],[o+Math.cos(c)*h*1.12,l+Math.sin(c)*h*1.12,a]],u=j(.032,.048),p=[.26*j(.85,1.15),.42*j(.85,1.15),.16*j(.85,1.15)];Ra("bambooCulm",f,x=>{let d=Math.exp(-Math.pow((x*11-Math.round(x*11))/.09,2))*.008;return Dt(u,u*.38,x)+d},{rows:14,sides:7,scale:.4,tint:p});let g=lt?5:2;for(let x=0;x<g;x++){let d=Dt(.46,.98,x/Math.max(1,g-1)),m=Ca(f,d),M=c+j(-1.6,1.6),S=j(.8,1.15);R0("bamboo",m,[Math.cos(M),Math.sin(M),j(.08,.45)],j(.58,.88),j(.76,1.12),[S,S,S],{arch:j(.22,.38),crossCards:lt?2:1})}}if(lt)for(let n=0;n<10;n++){let s=j(0,6.283),r=j(.1,.72);bi(Math.cos(s)*r,Math.sin(s)*r,0,j(.12,.28),6)}}function C0(i,t,e,n=.28,s=1){Vn(s,83);let r=j(0,6.283),o=j(.78,1.12),l=[.14*o,.27*o,.12*o],a=[.22*o,.32*o,.14*o],c=Un("lotus"),h=lt?4:2,f=lt?16:8,u=c.k;for(let p=0;p<=h;p++){let g=p/h;for(let x=0;x<=f;x++){let d=r+Dt(.16,6.1231853,x/f),m=Math.sin(d*7+s)*.014*g*g+Math.cos(d*13-s)*.008*g,M=n*g*(1+.06*Math.sin(d*5+s)),S=.012+.024*g*g+m,y=i+Math.cos(d)*M,b=t+Math.sin(d)*M,w=e+S,_=e2(l,a,g);c.point([y,b,w],re([-Math.cos(d)*.15*g,-Math.sin(d)*.15*g,1]),.5+.5*g*Math.cos(d),.5+.5*g*Math.sin(d),_)}}c.grid(u,h+1,f+1,!1),lt&&dt("bambooCulm",[i,t,e-.38],[i,t,e+.012],.01,{sides:5,tint:[.14,.24,.12]})}function Jc(i,t,e=0){ut([i,t,e],{},()=>{if(nr(0,0,0,.92,.92,.55),X("stone",[0,0,.09],[1.28,1.28,.18],{r:.024,rough:.006,tint:_e,keep:!0}),X("stone",[0,0,.22],[1.06,1.06,.1],{r:.02,tint:ye,keep:!0}),dt("bronze",[0,0,.26],[0,0,1.12],.44,{sides:lt?24:10,rows:lt?12:5,tint:Ls,keep:!0,cap:!1,bulge:n=>{let s=.42+.24*Math.sin(Math.PI*Math.pow(n,.68)*.88),r=n>.92?.055*$e(.92,1,n):0,o=Math.abs(n-.42)<.03||Math.abs(n-.72)<.03?.022:0;return s+r+o}}),dt("bronze",[0,0,1.06],[0,0,1.13],.62,{sides:lt?24:10,tint:Cn,keep:!0,cap:!1}),Si("dye",(n,s)=>[.56*n*Math.cos(s*6.2832),.56*n*Math.sin(s*6.2832),1.01],1,16,{flip:!0,tint:[.04,.07,.06]}),lt)for(let n of[-1,1]){dt("bronze",[n*.62,0,.76],[n*.68,0,.76],.075,{sides:10,tint:Cn});for(let s=0;s<10;s++){let r=s/10*6.283,o=(s+1)/10*6.283;dt("bronze",[n*.69,Math.sin(r)*.085,.65+Math.cos(r)*.085],[n*.69,Math.sin(o)*.085,.65+Math.cos(o)*.085],.014,{sides:5,cap:!1,tint:Cn})}}})}function Kc(i,t,e=0,{angle:n=0}={}){ut([i,t,e],{angle:n},()=>{if(nr(0,0,0,.92,.62,.45),X("stone",[0,0,.14],[1.32,.78,.28],{r:.025,rough:.006,tint:_e,keep:!0}),X("stone",[0,0,.35],[1.06,.56,.16],{r:.022,rough:.005,tint:Ue,keep:!0}),X("stone",[0,0,1.32],[.84,.22,1.82],{r:.018,rough:.004,tint:ye,keep:!0}),lt){for(let r of[-.39,.39])X("stone",[r,-.105,1.32],[.065,.036,1.76],{r:.008,tint:Ue});for(let r of[.44,2.18])X("stone",[0,-.105,r],[.82,.036,.065],{grain:0,r:.008,tint:Ue});for(let r=-3;r<=3;r++)X("stone",[r*.088,-.112,1.31],[.014,.01,1.5],{r:.003,tint:_e})}X("stone",[0,0,2.26],[.94,.3,.1],{grain:0,r:.018,tint:Ue,keep:!0});let s=lt?10:5;for(let r=0;r<s;r++){let o=r/s,l=(r+1)/s,a=.88*Math.sqrt(Math.max(.05,1-o*o)),c=2.31+(o+l)*.28;X("stone",[0,0,c],[a,.26,.075],{grain:0,r:.018,rough:.005,tint:ye,keep:!0})}lt&&Uu("stone",-.38,.38,2.32,2.8,-.125,(r,o,l,a)=>{let c=Math.sqrt(Math.max(0,1-Math.pow((l-.5)*2,2)));if(a>c*.96)return 0;let h=$e(0,.14,c-a)*(1-$e(.14,.26,c-a))*.036,f=Math.exp(-((l-.5)**2+(a-.45)**2)/.025)*.045,u=(.5+.5*Math.sin(r*24)*Math.cos(o*22))*.025*$e(.08,.25,c-a);return h+f+u},{cell:.028,tint:ye})})}function ao(i,t,e=0,{lit:n=!0}={}){ut([i,t,e],{},()=>{nr(0,0,0,.48,.48,.42),dt("stone",[0,0,0],[0,0,.22],.36,{r1:.28,sides:6,tint:_e,keep:!0}),dt("stone",[0,0,.2],[0,0,1.12],.13,{r1:.11,sides:6,rows:3,tint:Ue,keep:!0,bulge:s=>.11+.03*Math.sin(s*Math.PI)}),dt("stone",[0,0,1.1],[0,0,1.24],.14,{r1:.3,sides:6,tint:ye,keep:!0});for(let s=0;s<6;s++){let r=s/6*6.283;rt([Math.cos(r)*.2,Math.sin(r)*.2,1.22],[Math.cos(r)*.2,Math.sin(r)*.2,1.62],.045,.045,{mat:"stone",up:kn,tint:Ue,keep:!0})}dt(n?"glow":"paper",[0,0,1.26],[0,0,1.58],.12,{sides:8,tint:[1,.78,.48],keep:!0}),dt("stone",[0,0,1.6],[0,0,1.94],.44,{sides:6,rows:4,tint:_e,keep:!0,bulge:s=>.44*(1-s)*(1-.25*Math.sin(Math.PI*s))+.05}),dt("stone",[0,0,1.92],[0,0,2.08],.07,{r1:.015,sides:6,tint:ye,keep:!0})})}var P0=[0,1,0],s2=[.92,.9,.85];function Yi(i,t,e,n,{long:s=1.1,wide:r=.5,tint:o=1,holes:l=[]}={}){let a=Math.round((t-i)/r),c=(t-i)/a;for(let h=0;h<a;h++)for(let f=e-j(0,s*.7);f<n-.02;){let u=j(.6,1.3)*s,p=Math.max(f,e),g=Math.min(f+u,n),x=j(.62,.95)*o,d=i+(h+.5)*c,m=-.07+j(-.006,.006);f+=u,!(g-p<.06||l.some(M=>d>M[0]&&d<M[1]&&g>M[2]&&p<M[3]))&&(X("stone",[d,(p+g)/2,m],[c-.014,g-p-.014,.14],{R:ke(j(-.006,.006),j(-.008,.008),0),grain:1,r:.018,seg:.4,scale:1.25,tint:[x,x*.985,x*.95],rough:.005,lump:.3,skip:"z-",keep:!0,even:!0}),Qe()<.12&&bi(d-c/2,j(p,g),0,j(.03,.09),6))}Si("mud",(h,f)=>[Dt(i,t,f),Dt(e,n,h),-.05],2,4,{uv:(h,f,u)=>[u[0]/1.4,u[1]/1.4],flip:!0,tint:.8})}function lo(i,t,e,n,s=-.02,r=1){let o=l=>Math.max(2,Math.round(l/.5));Si("mud",(l,a)=>{let c=Dt(i,t,a),h=Dt(e,n,l);return[c,h,s+.014*Is(c,h,0,.7)]},o(n-e),o(t-i),{uv:(l,a,c)=>[c[0]/1.4,c[1]/1.4],flip:!0,tint:r})}function us(i,t,e,n,{lift:s=.55,flat:r=0,tint:o=.72,cut:l=0}={}){let a=c=>n*(.62*c+.38*c*c);for(let c=0;c<4;c++){let h=c%2?t:i,f=c%2?i:t,u=c%2?0:r,p=c%2?f-r:f,g=Math.hypot(p,n),x=m=>Dt(h,u,m),d=(m,M)=>{let S=se(M/g,0,1),y=Math.max(.01,x(S)),b=se(Math.abs(m)/y,0,1)**5*(1-S)**2;return[m*(1+.05*b),-f+S*p-.3*b,e+a(S)+s*b]};ut([0,0],{quarter:c},()=>{let m=l?g*l:g;Vi(d,-h,h,m,{tint:o,slip:.006,rafters:.7,keep:(b,w)=>Math.abs(b)<=x(se(w/g,0,1))});let M=9;for(let b=0;b<M;b++){let w=A=>{let T=g*A,C=d(x(A)*.999,T);return[C[0],C[1],C[2]+.14+(A===0?.1:0)]},_=b/M*(l||1),v=(b+1)/M*(l||1);rt(w(_),w(v),.17,.17,{mat:"stone",tint:.5,r:.04,keep:!0,even:!0})}let S=d(h,0),y=re([1,-1,0]);for(let b=0;b<4;b++)X("stone",[S[0]+y[0]*.09*b,S[1]+y[1]*.09*b,S[2]+.24+.05*b*b*.6],[.14-.02*b,.14-.02*b,.16-.02*b],{R:ke(0,0,Math.PI/4),r:.03,tint:.45,keep:!0})})}}function jc(i,t,e=0,n=.95){let s=[.9,.7,.58];Wn(i,t,e+.45,n,.17,.045,s,{grain:0,keep:!0});for(let r of[-1,1])for(let o of[-1,1])rt([i+r*(n/2-.06),t+o*.11,e],[i+r*(n/2-.13),t+o*.05,e+.43],.045,.045,{up:P0,tint:s,keep:!0})}function Qc(i,t,e=1){rt([i,t,0],[i,t,3.1],.11,.11,{up:P0,tint:ee.dark,keep:!0,r:.02}),rt([i,t,2.95],[i,t+.6*e,3],.07,.08,{tint:ee.dark,keep:!0}),X("stone",[i,t,.08],[.3,.3,.2],{tint:s2,keep:!0}),wi(i,t+.5*e,2.5,.2,[1,.82,.55],.25)}var th=(i,t,e,n)=>Aa(i,t,0,e,n);var Ei=-.32,fe={x0:-5.8,x1:5.8,y0:-17.2,y1:-12.8},sr=1.15;function Ia(i){let t=(fe.y0+fe.y1)/2,e=Math.abs(i-t),n=3,s=.65;return e>n?0:.76*se((n-e)/(n-s),0,1)}function D0(i,t){return t<3.15||t>21.6?0:t>=6.15&&Math.abs(i)<=11.8?sr:(Math.abs(i)<=2.45&&Math.abs(i)>=.58||Math.abs(i)>=6.5&&Math.abs(i)<=8.9)&&t>=3.15&&t<=6.15?sr*se((t-3.15)/3,0,1):0}function Da(i,t,e,n,{holes:s=[]}={}){Yi(i,t,e,n,{long:1.15,wide:.62,tint:.94,holes:s});for(let r=e;r<n-.1;r+=1.05){let o=r,l=Math.min(n,r+1.05),a=(o+l)/2;if(!s.some(c=>0>c[0]&&0<c[1]&&l>c[2]&&o<c[3])){for(let c of[-1.25,0,1.25]){let h=j(.84,1.02);X("stone",[c,a,-.042+j(-.003,.003)],[1.22,l-o-.016,.14],{grain:1,r:.016,seg:.45,rough:.004,tint:ye.map(f=>f*h),skip:"z-",keep:!0,even:!0})}for(let c of[-2.02,2.02])X("stone",[c,a,-.025],[.24,l-o-.014,.16],{grain:1,r:.018,rough:.005,tint:_e,skip:"z-",keep:!0,even:!0})}}}function L0(){let{x0:i,x1:t,y0:e,y1:n}=fe,s=(e+n)/2,r=t-i,o=n-e;Si("mud",(c,h)=>[Dt(i,t,h),Dt(e,n,c),Ei-.55],3,5,{uv:(c,h,f)=>[f[0]/1.6,f[1]/1.6],flip:!0,tint:.45});let l=c=>{for(let h=0;h<3;h++){let f=-.06-(h+1)*.34,u=$e(0,1.4,h),p=[0,1,2].map(g=>Dt(Ue[g],E0[g],u)*(1-.25*u));we(0,c,f,f+.34,-.02,.32,{long:.85,tint:p,rough:.008,grown:h===0?.35:.1})}for(let h=0;h<c-.05;h+=1.45){let f=Math.min(1.45,c-h);X("stone",[h+f/2,.14,.04],[f-.012,.38,.16],{grain:0,r:.022,rough:.005,tint:ye,keep:!0})}};ut([i,n],{},()=>l(r)),ut([t,e],{quarter:2},()=>l(r)),ut([i,e],{quarter:1},()=>l(o)),ut([t,n],{quarter:-1},()=>l(o));for(let c of[e-.18,n+.18])Ti([i-.15,c],[-1.75,c],.08,{span:1.4,h:.68}),Ti([1.75,c],[t+.15,c],.08,{span:1.4,h:.68});if(Ti([i-.18,e-.15],[i-.18,n+.15],.08,{span:1.5,h:.68}),Ti([t+.18,e-.15],[t+.18,n+.15],.08,{span:1.5,h:.68}),[[-4.35,s-.85,.29],[-3.85,s-.45,.22],[-3.45,s+.95,.26],[-2.85,s+1.25,.2],[-4.75,s+.55,.24],[2.85,s+.72,.27],[3.45,s+1.15,.21],[3.95,s-.82,.3],[4.55,s-.42,.23],[4.65,s+.88,.25],[2.65,s-1.18,.22]].forEach(([c,h,f],u)=>C0(c,h,Ei,f,10+u)),lt)for(let[c,h]of[[-5.35,e+.4],[-5.35,n-.4],[5.35,e+.4],[5.35,n-.4]])bi(c,h,Ei-.06,j(.45,.72),14);ut([0,s],{},()=>{let g=Ei-.95,x=7,d=(3.1-.65)/x;for(let m of[-1,1])for(let M=0;M<x;M++){let S=m*(3.1-(M+.5)*d),y=.78*(M+1)/x;for(let b of[-.76,.76])X("stone",[b,S,y-.09],[1.48,d+.04,.18],{grain:0,r:.018,seg:.35,rough:.005,tint:ye.map(w=>w*j(.86,1.02)),keep:!0})}for(let m of[-.95,0,.95])X("stone",[m,0,.78-.08],[.94,.65*2,.2],{grain:1,r:.018,rough:.004,tint:ye,keep:!0});for(let m of[0,1])ut([0,0],{quarter:m?1:-1},()=>{for(let b=0;b<13;b++){let w=Dt(.45,Math.PI-.45,(b+.5)/13);X("stone",[Math.cos(w)*(1.75+.14),-1.55+.14,g+Math.sin(w)*(1.75+.14)],[.28,.34,.32],{R:ke(0,-w,0),grain:2,r:.018,rough:.006,tint:Ue.map(_=>_*(b%2?.93:1.04)),keep:!0})}for(let b of[-1,1])X("stone",[b*2.1,-1.55+.16,.02],[1.7,.28,.72],{grain:0,r:.02,rough:.008,tint:_e,keep:!0});let y=[-3.1,-1.8,-.65,.65,1.8,3.1];for(let b of y){let w=Ia(s+b);X("stone",[b,-1.55+.1,w+.42],[.2,.2,.86],{r:.02,rough:.004,tint:Ue,keep:!0}),dt("stone",[b,-1.55+.1,w+.84],[b,-1.55+.1,w+1.02],.08,{sides:lt?10:6,rows:4,tint:ye,keep:!0,bulge:_=>.08*(.45+.65*Math.sin(Math.PI*Math.pow(_,.7)))*(1-.7*_*_*_)})}for(let b=0;b<y.length-1;b++){let w=y[b],_=y[b+1],v=Ia(s+w),A=Ia(s+_),T=(w+_)/2,C=Math.hypot(_-w,A-v),D=Math.atan2(A-v,_-w);X("stone",[T,-1.55+.1,(v+A)/2+.4],[C-.16,.12,.56],{R:ke(0,-D,0),grain:0,r:.018,rough:.005,tint:_e,keep:!0}),X("stone",[T,-1.55+.1,(v+A)/2+.72],[C-.14,.17,.1],{R:ke(0,-D,0),grain:0,r:.02,rough:.004,tint:ye,keep:!0})}});Si("stone",(m,M)=>{let S=Dt(.45,Math.PI-.45,m);return[Dt(-1.55+.08,1.55-.08,M),Math.cos(S)*1.75,g+Math.sin(S)*1.75]},18,4,{uv:(m,M)=>[m*5,M*2.5],tint:.56,flip:!0})})}function N0(){Pe(-7.8,-2.1,-5.4/2,5.4/2,0,4.6),Pe(2.1,7.8,-5.4/2,5.4/2,0,4.6),Pe(-7.8,7.8,-5.4/2,5.4/2,3.3,4.6+.6);for(let r of[-1,1])we(-7.8,7.8,0,.22,r*(5.4/2+.35),.45,{long:1.1,tint:Ue});X("stone",[0,0,.08],[15.6+.4,5.4+.4,.16],{grain:0,r:.02,tint:_e,keep:!0});for(let[r,o]of[[-7.8,-2.1],[2.1,7.8]]){for(let l of[-5.4/2,5.4/2])ut([r,l],{quarter:l>0?2:0},()=>{let a=o-r;l>0?ut([-a,0],{},()=>{ue("templeWall",0,a,.55,4.6,0,{tint:Xn,shift:r*1.3}),we(0,a,.16,.56,-.05,.16,{long:.9,tint:Ue})}):(ue("templeWall",0,a,.55,4.6,0,{tint:Xn,shift:r*1.7}),we(0,a,.16,.56,-.05,.16,{long:.9,tint:Ue}))});for(let l of[r,o])ut([l,-5.4/2],{quarter:l===r?-1:1},()=>{l===r?ut([-5.4,0],{},()=>ue("templeWall",0,5.4,.16,4.6,0,{tint:Xn,shift:l})):ue("templeWall",0,5.4,.16,4.6,0,{tint:Xn,shift:l})})}for(let r of[-5.4/2,5.4/2])X("templeWall",[0,r,(3.35+4.6)/2],[4.4,.28,4.6-3.35],{tint:Xn,keep:!0});X("board",[0,0,3.36],[4.4,5.4,.08],{grain:1,tint:ee.dark,keep:!0});for(let r=-2.2;r<=2.2;r+=1.1)rt([-2.2,r,3.24],[2.2,r,3.24],.16,.22,{mat:"redwood",tint:me,keep:!0});let s=[-7.8+.25,-4.6,-2.05,2.05,4.6,7.8-.25];for(let r of[-5.4/2-.05,5.4/2+.05]){for(let o of s)ui(o,r,.15,4.6-.1,.19);rt([-7.8-.2,r,4.6-.15],[7.8+.2,r,4.6-.15],.22,.26,{mat:"redwood",tint:me,keep:!0});for(let o=-7.8+.6;o<=7.8-.5;o+=1.45)ut([o,r,4.6-.02],{quarter:r>0?2:0},()=>ir(0,0,0,{scale:.92}))}for(let r of[0,1])ut([r?1.92:-1.92,-.45,.16],{mirrored:!!r,angle:r?.65:-.78},()=>{Fn(0,1.88,0,0,3.12,Xe,{w:.26,thick:.08,loose:0});for(let o of[.22,1.55,2.95])rt([0,-.05,o],[1.88,-.05,o],.05,.11,{mat:"redwood",tint:me,keep:!0});if(lt)for(let o=0;o<5;o++)for(let l=0;l<6;l++)dt("bronze",[.22+l*.28,-.04,.55+o*.48],[.22+l*.28,-.085,.55+o*.48],.028,{sides:8,tint:Cn});dt("bronze",[1.55,-.04,1.48],[1.55,-.09,1.48],.09,{sides:12,tint:Cn,keep:!0})});for(let r of[-2.45,2.45])ut([r,-5.4/2-.65,0],{},()=>{X("stone",[0,0,.24],[.56,1.15,.48],{r:.03,rough:.008,tint:_e,keep:!0}),dt("stone",[-.18,-.08,.86],[.18,-.08,.86],.44,{sides:lt?18:10,tint:ye,keep:!0}),X("stone",[0,.36,.72],[.34,.42,.54],{r:.04,tint:Ue,keep:!0})});X("timber",[0,-5.4/2-.16,3.92],[2.5,.1,.92],{grain:0,r:.015,tint:ee.dark,keep:!0}),X("redwood",[0,-5.4/2-.19,3.92],[2.3,.05,.74],{grain:0,r:.01,tint:[.16,.13,.11],keep:!0}),ut([0,0],{},()=>{us(7.8+1.15,5.4/2+1.25,4.6+.15,2.95,{lift:.62,flat:7.8-1.9,tint:.72}),Xi(-(7.8-1.9),7.8-1.9,0,()=>4.6+3.18,{kind:"fine",tint:.56})}),ut([0,5.4/2],{},()=>{X("stone",[0,3.1/2,1.48/2],[6.2,3.1,1.48],{grain:0,r:.025,rough:.006,tint:_e,keep:!0}),X("board",[0,3.1/2,1.48+.04],[6.2+.16,3.1+.16,.08],{grain:0,scale:2,tint:ee.dark,keep:!0});for(let a of[-6.2/2+.25,6.2/2-.25])ui(a,3.1-.22,1.48+.06,4.6+.2,.15);rt([-6.2/2,3.1-.22,4.6+.12],[6.2/2,3.1-.22,4.6+.12],.18,.22,{mat:"redwood",tint:Xe,keep:!0});for(let a of[-2.2,-1.1,0,1.1,2.2])ut([a,3.1-.22,4.6+.22],{quarter:2},()=>ir(0,0,0,{scale:.78}));for(let a of[1.48+.16,1.48+.78])rt([-6.2/2+.25,3.1-.12,a],[6.2/2-.25,3.1-.12,a],.07,.07,{mat:"redwood",tint:Xe,keep:!0});if(lt)for(let a=1;a<18;a++){let c=Dt(-2.8000000000000003,2.8000000000000003,a/18);rt([c,3.1-.12,1.48+.16],[c,3.1-.12,1.48+.78],.028,.028,{mat:"redwood",up:kn,tint:Xe})}ut([0,3.1/2],{},()=>{us(6.2/2+.85,3.1/2+.75,4.6+.32,1.75,{lift:.45,flat:6.2/2-1.2,tint:.74}),Xi(-(6.2/2-1.2),6.2/2-1.2,0,()=>4.6+2.15,{kind:"fine",tint:.56})});for(let a of[-6.2/2+.55,6.2/2-.55])wi(a,3.1-.2,4.6-.55,.24,[1,.38,.22],.45)});for(let r of[-3.1,3.1])wi(r,-5.4/2-.55,3.35,.24,[1,.38,.22],.45)}function U0(i,t){ut([i,t,0],{},()=>{Pe(-1.1,1.1,-1.1,1.1,0,2.4),dt("stone",[0,0,0],[0,0,.18],1.38,{r1:1.32,sides:8,tint:_e,keep:!0}),dt("stone",[0,0,.18],[0,0,.34],1.12,{r1:1.06,sides:8,tint:ye,keep:!0});for(let e=0;e<3;e++){let n=e/3*6.283+.52;dt("bronze",[Math.cos(n)*.62,Math.sin(n)*.62,.34],[Math.cos(n)*.42,Math.sin(n)*.42,.92],.12,{r1:.09,sides:10,tint:Ls,keep:!0})}dt("bronze",[0,0,.78],[0,0,1.48],.58,{sides:lt?20:10,rows:lt?10:4,tint:Ls,keep:!0,bulge:e=>.48+.22*Math.sin(Math.PI*se(e*1.1,0,1))+(Math.abs(e-.85)<.06?.06:0)});for(let e of[-1,1])rt([e*.66,0,1.25],[e*.78,0,1.56],.08,.08,{mat:"bronze",tint:Cn,keep:!0}),rt([e*.78,0,1.56],[e*.58,0,1.62],.07,.07,{mat:"bronze",tint:Cn,keep:!0});if(dt("dark",[0,0,1.4],[0,0,1.47],.52,{sides:14,tint:.6,keep:!0}),dt("ember",[0,0,1.47],[0,0,1.5],.24,{sides:10,tint:[1,.28,.08],keep:!0}),lt)for(let e=0;e<11;e++){let n=e*1.9,s=j(.03,.28),r=j(-.04,.04),o=j(-.04,.04),l=j(.24,.38);dt("timber",[Math.cos(n)*s,Math.sin(n)*s,1.46],[Math.cos(n)*s+r,Math.sin(n)*s+o,1.46+l],.005,{sides:4,tint:[.5,.35,.2]}),dt("ember",[Math.cos(n)*s+r,Math.sin(n)*s+o,1.46+l],[Math.cos(n)*s+r,Math.sin(n)*s+o,1.475+l],.008,{sides:5,tint:[1,.25,.05]})}for(let e=0;e<8;e++){let n=e/8*6.283;rt([Math.cos(n)*.48,Math.sin(n)*.48,1.46],[Math.cos(n)*.46,Math.sin(n)*.46,2.02],.055,.055,{mat:"bronze",up:kn,tint:Ls,keep:!0})}dt("bronze",[0,0,1.98],[0,0,2.48],.82,{sides:8,rows:6,tint:Ls,keep:!0,bulge:e=>.82*Math.pow(1-e,1.25)+.08*Math.pow(1-e,4)+.06}),dt("bronze",[0,0,2.45],[0,0,2.74],.09,{sides:10,rows:5,tint:Cn,keep:!0,bulge:e=>.08*Math.sin(Math.PI*e)+.025})})}function F0(i){Pe(-2.6+.1,2.6-.1,-2.6+.1,2.6-.1,0,2.45),Pe(-2.6-.9,2.6+.9,-2.6-.9,2.6+.9,5.65,5.65+.4);for(let s=0;s<4;s++)ut([0,0],{quarter:s},()=>{ue("brick",-2.6,2.6,.55,2.45,-2.6,{holes:[[-.75,.75,0,1.85]],tint:.92,shift:s*5});for(let[l,a]of[[-2.6-.04,-.78],[.78,2.6+.04]])we(l,a,0,.56,-2.6-.06,.24,{long:.8,tint:_e,grown:.35});for(let l of[-.82,.82])X("stone",[l,-2.6,.94],[.18,.28,1.88],{tint:Ue,r:.015,keep:!0});X("stone",[0,-2.6,1.94],[1.9,.3,.22],{grain:0,tint:ye,r:.018,keep:!0}),X("dark",[0,-2.6+.35,.95],[1.52,.05,1.85],{keep:!0}),X("stone",[0,-2.6-.06,2.45+.06],[2.6*2+.24,.32,.16],{grain:0,tint:ye,r:.02,keep:!0});for(let l of[-2.05,-.72,.72,2.05])ui(l,-2.05,2.45+.12,5.65+.15,.14);rt([-2.2,-2.05,5.65+.08],[2.2,-2.05,5.65+.08],.18,.22,{mat:"redwood",tint:me,keep:!0});for(let l of[-1.4,0,1.4])ut([l,-2.05,5.65+.18],{},()=>ir(0,0,0,{scale:.8}));for(let l of[2.45+.28,2.45+.98])rt([-2.05,-2.05,l],[2.05,-2.05,l],.08,.08,{mat:"redwood",tint:Xe,keep:!0});if(lt)for(let l=1;l<16;l++){let a=Dt(-2,2,l/16);rt([a,-2.05,2.45+.28],[a,-2.05,2.45+.98],.028,.028,{mat:"redwood",up:kn,tint:Xe})}});if(X("board",[0,0,2.45+.14],[4.3,4.3,.1],{scale:2,tint:ee.dark,keep:!0}),X("dark",[0,0,5.65+.25],[4,4,.06],{keep:!0}),us(3.55,3.55,2.45+.02,2.2,{lift:.46,cut:.44,tint:.72}),us(3.35,3.35,5.65+.15,2.55,{lift:.64,tint:.7}),dt("bronze",[0,0,5.65+2.65],[0,0,5.65+3.62],.18,{sides:12,rows:12,tint:Cn,keep:!0,bulge:s=>.05+.16*Math.max(0,Math.sin(s*9.5))*(1-s*.68)}),i==="bell"){for(let s of[-.95,.95])rt([s,0,2.45+.18],[s,0,5.65-.1],.18,.18,{mat:"timber",up:kn,tint:ee.dark,keep:!0});rt([-1.2,0,5.65-.35],[1.2,0,5.65-.35],.22,.24,{mat:"timber",tint:ee.dark,keep:!0}),dt("bronze",[0,0,2.45+1.18],[0,0,2.45+2.38],.56,{sides:lt?24:12,rows:lt?14:6,tint:Ls,keep:!0,bulge:s=>{let r=.56*(1-.34*Math.pow(s,.72))+(s<.1?.045*(1-s/.1):0),o=Math.abs(s-.28)<.025||Math.abs(s-.62)<.025?.025:0;return s>.92?.22*(1-(s-.92)/.08)+.04:r+o}}),dt("bronze",[0,0,2.45+2.36],[0,0,5.65-.35],.075,{sides:8,tint:Cn,keep:!0}),dt("timber",[0,-1.75,2.45+1.52],[0,-.62,2.45+1.52],.095,{sides:10,tint:ee.plain,keep:!0});for(let s of[-1.52,-.85])dt("straw",[0,s,2.45+1.55],[0,s,5.65-.35],.018,{sides:6,tint:.9,keep:!0})}else{for(let s of[-.58,.58])rt([s,-.58,2.45+.18],[s,.58,2.45+.18],.12,.12,{mat:"redwood",tint:me,keep:!0}),rt([s,-.45,2.45+.22],[s,-.15,2.45+1.55],.1,.1,{mat:"redwood",tint:Xe,keep:!0}),rt([s,.45,2.45+.22],[s,.15,2.45+1.55],.1,.1,{mat:"redwood",tint:Xe,keep:!0});rt([-.62,0,2.45+.78],[.62,0,2.45+.78],.1,.1,{mat:"redwood",tint:Xe,keep:!0}),dt("redwood",[-.52,0,2.45+1.72],[.52,0,2.45+1.72],.62,{sides:lt?24:12,rows:8,tint:Xe,keep:!0,bulge:s=>.58+.12*Math.sin(Math.PI*s)});for(let s of[-.53,.53])dt("straw",[s,0,2.45+1.72],[s+Math.sign(s)*.04,0,2.45+1.72],.57,{sides:lt?22:10,tint:[1.18,1.06,.88],keep:!0})}wi(0,-2.28,5.65-.55,.22,[1,.4,.22],.45)}var O0=(i,t)=>ut([i,t],{},()=>F0("bell")),k0=(i,t)=>ut([i,t],{},()=>F0("drum"));function Fu(i=26,t=10){Pe(0,i,3.6-.35,3.6,0,3.55+.6),Pe(0,i,-.8,3.6+.5,3.55,3.55+.4),we(0,i,0,.22,-.15,.36,{long:1.05,tint:ye}),ut([0,0,.22],{},()=>Yi(.05,i-.05,.05,3.6-.25,{long:.9,wide:.55,tint:.88})),ue("templeWall",0,i,.65,3.55,3.6-.18,{tint:Xn,shift:i}),we(0,i,.22,.68,3.6-.26,.14,{long:.95,tint:_e});for(let c=0;c<=t;c++){let h=i*c/t;if(ui(h,.12,.22,3.55-.08,.15),c>0&&Pa(h-.13,.12,3.55-.22,{dir:-1,w:.46,h:.34}),c<t&&Pa(h+.13,.12,3.55-.22,{dir:1,w:.46,h:.34}),rt([h,.12,3.55-.12],[h,3.6-.2,3.55-.12],.15,.18,{mat:"redwood",tint:me,keep:!0}),c<t&&c!==4&&c!==5){let f=h+.18,u=i*(c+1)/t-.18;Wn((f+u)/2,.24,.22+.46,u-f,.4,.055,me,{grain:0,keep:!0});for(let p of[f+.12,u-.12])rt([p,.22,.22],[p,.22,.22+.44],.07,.07,{mat:"redwood",up:kn,tint:me,keep:!0});if(rt([f,.02,.22+.88],[u,.02,.22+.88],.07,.065,{mat:"redwood",tint:Xe,keep:!0}),lt)for(let p=1;p<8;p++){let g=Dt(f,u,p/8);rt([g,.08,.22+.46],[g,.02,.22+.88],.026,.026,{mat:"redwood",up:kn,tint:Xe})}}c%2===1&&c<t&&wi(h,-.25,3.55-.68,.19,[1,.42,.22],.38)}rt([-.2,.12,3.55-.12],[i+.2,.12,3.55-.12],.18,.22,{mat:"redwood",tint:me,keep:!0});for(let c=.8;c<i-.5;c+=1.65)ir(c,.12,3.55-.02,{scale:.75});for(let c of[i*.2,i*.5,i*.8])ut([c,3.6-.74,.22],{},()=>{nr(0,.14,0,.95,.45,.48),Wn(0,.14,.96,1.56,.64,.065,me,{grain:0,keep:!0});for(let h of[-.66,.66])for(let f of[-.12,.4])rt([h,f,0],[h,f,.94],.085,.085,{mat:"timber",up:kn,tint:ee.dark,keep:!0});X("timber",[0,.18,.48],[1.26,.46,.82],{grain:0,r:.012,tint:[.36,.26,.2],keep:!0}),tr(-.56,-.07,.92,1.12,.72,[.3,.08,.06],{folds:4}),X("timber",[0,.42,1.62],[1.28,.06,1.24],{grain:0,tint:[.24,.18,.15],keep:!0});for(let h of[-.62,.62])X("redwood",[h,.18,1.62],[.08,.52,1.26],{tint:me,keep:!0});X("redwood",[0,.14,2.26],[1.52,.68,.1],{grain:0,r:.014,tint:Xe,keep:!0}),X("stone",[0,.1,2.38],[1.66,.78,.12],{grain:0,r:.02,tint:.48,keep:!0}),X("stone",[0,.14,2.5],[1.42,.32,.12],{grain:0,r:.025,tint:.44,keep:!0});for(let h of[0,1])ut([h?.58:-.58,-.06,1],{mirrored:!!h,angle:h?.95:-1.08},()=>{Rn(0,.56,0,1.18,0,{wood:Xe,kind:"grid",lit:!1,foot:.34})});X("timber",[0,.28,1.04],[.32,.16,.1],{r:.01,tint:ee.dark,keep:!0}),X("redwood",[0,.3,1.38],[.18,.045,.58],{r:.01,tint:[.52,.16,.12],keep:!0}),dt("bronze",[0,.04,.99],[0,.04,1.18],.11,{r1:.13,sides:10,tint:Ls,keep:!0});for(let h of[-.34,.34])dt("bronze",[h,.06,.99],[h,.06,1.15],.04,{r1:.025,sides:8,tint:Cn}),dt("cloth",[h,.06,1.15],[h,.06,1.32],.018,{sides:6,tint:[.62,.14,.1]})});let r=3.6/2+.9,o=1.65,l=Math.hypot(r,o),a=c=>(h,f)=>{let u=se(f/l,0,1),p=-.9+u*r;return[h,c?3.6-p:p,3.55+.18+o*(.72*u+.28*u*u)]};for(let c of[0,1])Vi(a(c),-.35,i+.35,l,{tint:.74,slip:.015,moss:.5,rafters:.65});Xi(-.35,i+.35,3.6/2,()=>3.55+.18+o+.12,{kind:"plain",tint:.54})}function I0(i,t,e,{scale:n=1,role:s="judge",robeTint:r=[.46,.24,.2],trimTint:o=[.58,.46,.3],angle:l=0}={}){ut([i,t,e],{angle:l},()=>{let a=n;X("timber",[0,0,.24*a],[.96*a,.86*a,.48*a],{r:.022,tint:ee.dark,keep:!0}),X("redwood",[0,0,.52*a],[1.04*a,.92*a,.09*a],{r:.016,tint:me,keep:!0});for(let h of[-.44*a,.44*a])rt([h,-.32*a,.55*a],[h,-.32*a,1.08*a],.07*a,.07*a,{mat:"redwood",up:kn,tint:me,keep:!0}),rt([h,.34*a,.55*a],[h,.34*a,1.16*a],.07*a,.07*a,{mat:"redwood",up:kn,tint:me,keep:!0}),rt([h,-.36*a,1.08*a],[h,.36*a,1.12*a],.09*a,.07*a,{mat:"redwood",tint:Xe,keep:!0});s==="god"&&(X("redwood",[0,.37*a,1.44*a],[1.1*a,.11*a,1.72*a],{r:.022,tint:me,keep:!0}),X("timber",[0,.35*a,2.34*a],[1.32*a,.18*a,.18*a],{grain:0,r:.035,tint:o,keep:!0})),Si("redwood",(h,f)=>{let u=(f*2-1)*Math.PI,p=Dt(.56*a,1.24*a,h),g=Dt(.45*a,.3*a,h),x=Math.exp(-Math.pow((h-.52)/.28,2))*.12*a*Math.max(0,-Math.cos(u)),d=.024*a*Math.sin(u*9)*(1-h*.55),m=(g+d)*Math.sin(u),M=-(g*.88+x+d)*Math.cos(u)-.04*a;return[m,M,p]},lt?8:4,lt?20:10,{uv:(h,f)=>[f*2.2,h*1.4],tint:r}),dt("redwood",[0,.02*a,1.18*a],[0,.04*a,1.7*a],.31*a,{r1:.23*a,sides:lt?14:8,rows:5,tint:r,keep:!0,bulge:h=>a*(.31-.08*h+.05*Math.sin(Math.PI*h))});for(let h of[-1,1])dt("redwood",[h*.25*a,.04*a,1.62*a],[h*.31*a,-.22*a,1.18*a],.12*a,{r1:.19*a,sides:lt?12:6,rows:4,tint:r,keep:!0}),dt("cloth",[h*.31*a,-.22*a,1.18*a],[h*.29*a,-.29*a,1.14*a],.15*a,{r1:.12*a,sides:10,cap:!1,tint:o.map(f=>f*.62),keep:!0});X("cloth",[0,-.26*a,1.47*a],[.24*a,.04*a,.22*a],{r:.012,tint:o,keep:!0}),dt("bronze",[0,-.02*a,1.2*a],[0,-.02*a,1.28*a],.33*a,{sides:14,tint:o,keep:!0}),dt("cloth",[0,.02*a,1.66*a],[0,.02*a,1.74*a],.2*a,{r1:.16*a,sides:12,tint:[.82,.78,.7],keep:!0});let c=[.76,.69,.6];dt("timber",[0,.02*a,1.72*a],[0,.01*a,2.04*a],.135*a,{sides:lt?14:8,rows:6,tint:c,keep:!0,bulge:h=>.135*a*(.64+.4*Math.sin(Math.PI*h))}),(s==="god"||Qe()<.7)&&dt("timber",[0,-.11*a,1.76*a],[0,-.15*a,1.44*a],.068*a,{r1:.025*a,sides:8,tint:[.16,.15,.14],keep:!0}),dt("dark",[0,.02*a,1.99*a],[0,.04*a,2.26*a],.155*a,{r1:.125*a,sides:14,rows:4,tint:[.2,.18,.18],keep:!0,bulge:h=>.155*a*(1-.18*h+(h>.55?.03*Math.sin((h-.55)*7):0))});for(let h of[-1,1])X("dark",[h*.29*a,.05*a,2.06*a],[.36*a,.032*a,.072*a],{R:ke(0,0,h*-.08),r:.014,tint:[.22,.2,.2],keep:!0});s==="god"?(dt("bronze",[-.18*a,.02*a,2.05*a],[.18*a,.02*a,2.05*a],.014*a,{sides:6,tint:o,keep:!0}),X("stone",[0,-.35*a,1.45*a],[.105*a,.026*a,.48*a],{r:.008,tint:[.86,.89,.82],keep:!0})):(ut([.28*a,-.34*a,1.24*a],{angle:.18},()=>{X("paper",[-.09*a,0,0],[.18*a,.24*a,.025*a],{R:ke(.25,.22,0),tint:[.88,.82,.7],keep:!0}),X("paper",[.09*a,0,0],[.18*a,.24*a,.025*a],{R:ke(.25,-.22,0),tint:[.88,.82,.7],keep:!0})}),dt("timber",[-.3*a,-.3*a,1.18*a],[-.34*a,-.36*a,1.62*a],.015*a,{sides:6,tint:ee.plain,keep:!0}),dt("dark",[-.34*a,-.36*a,1.62*a],[-.35*a,-.37*a,1.7*a],.02*a,{r1:.004*a,sides:6,keep:!0}))})}function r2(i,t,e){ut([i,t,e],{},()=>{rt([-3.1/2,0,0],[3.1/2,0,0],.11,.11,{mat:"timber",tint:ee.dark,keep:!0}),rt([-3.1/2,0,1.05],[3.1/2,0,1.05],.11,.11,{mat:"timber",tint:ee.dark,keep:!0}),rt([-3.1/2,0,1.05*.67],[3.1/2,0,1.05*.67],.09,.08,{mat:"timber",tint:ee.dark,keep:!0});for(let o of[-3.1/2,3.1/2])rt([o,0,0],[o,0,1.05],.11,.11,{mat:"timber",up:kn,tint:ee.dark,keep:!0});for(let o of[-3.1*.38,3.1*.38])dt("iron",[o,0,1.05],[o,0,1.05+.55],.016,{sides:6,keep:!0});for(let o=0;o<13;o++){let l=Dt(-1.33,1.33,o/12);if(dt("timber",[l,0,.05],[l,0,1.05-.05],.015,{sides:6,tint:ee.plain,keep:!0}),!lt)continue;let a=o%3===0?1:0,c=(o*2+1)%4;for(let h=0;h<2;h++){let f=h<a?.7785000000000001+h*.085:.9500000000000001-(1-h)*.085;dt("timber",[l,0,f-.036],[l,0,f+.036],.068,{sides:10,rows:3,tint:[.85,.64,.42],bulge:u=>.03+.048*Math.sin(Math.PI*u)})}for(let h=0;h<5;h++){let f=h<c?.6235000000000002-h*.085:.1+(4-h)*.085;dt("timber",[l,0,f-.036],[l,0,f+.036],.068,{sides:10,rows:3,tint:[.85,.64,.42],bulge:u=>.03+.048*Math.sin(Math.PI*u)})}}})}function B0(){let n=sr,s=8.4,r=s+12,o=-11.8,l=11.8,a=6.2,c=21.6;A0(o,l,a,c,0,n),Yi(o+.15,l-.15,a+.15,c-.15,{long:1,wide:.6,tint:.9}),Ti([o+.1,a+.12],[-8.95,a+.12],n,{span:1.45}),Ti([-6.45,a+.12],[-2.5,a+.12],n,{span:1.4}),Ti([2.5,a+.12],[6.45,a+.12],n,{span:1.4}),Ti([8.95,a+.12],[l-.1,a+.12],n,{span:1.45}),Ti([o+.12,a+.12],[o+.12,c-.12],n,{span:1.65}),Ti([l-.12,a+.12],[l-.12,c-.12],n,{span:1.65});let h=(d,m)=>{let y=n/8;for(let b=0;b<8;b++){let w=3.2+(b+.5)*.375,_=(b+1)*y;X("stone",[(d+m)/2,w,_/2],[m-d,.375+.04,_],{grain:0,r:.018,seg:.4,rough:.005,tint:ye.map(v=>v*j(.9,1.02)),keep:!0,skip:"z-"})}for(let b of[d-.14,m+.14]){let w=Math.atan2(n,3);X("stone",[b,4.7,n*.52],[.28,Math.hypot(3,n),.38],{R:ke(w,0,0),grain:1,r:.02,tint:Ue,keep:!0}),X("stone",[b,3.16,.34],[.3,.3,.68],{r:.022,tint:ye,keep:!0})}};h(-8.8,-6.6),h(6.6,8.8),h(-2.45,-.68),h(.68,2.45);{let d=Math.atan2(n,3);X("stone",[0,4.7,n*.44-.09],[1.34,Math.hypot(3,n),.4],{R:ke(d,0,0),grain:1,r:.02,tint:_e,keep:!0}),Uu("stone",-.62,.62,.14,n+.08,0,(m,M,S,y)=>{let b=Math.min(S,1-S,y,1-y),w=$e(0,.06,b)*(1-$e(.06,.11,b))*.052,_=Math.exp(-Math.pow((m-.19*Math.sin(y*11))/.14,2))*.068*$e(.1,.25,y)*$e(.95,.78,y),v=Math.exp(-(m*m+Math.pow((y-.84)*2.4,2))/.028)*.072,A=(.5+.5*Math.sin(m*16+Math.cos(y*18)*2.2)*Math.cos(y*15-Math.abs(m)*9))*.036*$e(.08,.18,b),T=(.5+.5*Math.sin(m*24)*Math.sin(y*40))*.032*(1-$e(.08,.24,y));return .012+w+_+v+A+T},{cell:.032,tint:ye,slopeY:m=>Dt(3.22,6.18,m)})}Pe(-20/2,-2.1,s-.1,s+.25,n,n+5.4),Pe(2.1,20/2,s-.1,s+.25,n,n+5.4),Pe(-20/2,20/2,r-.25,r+.1,n,n+5.4),Pe(-20/2-.1,-20/2+.25,s,r,n,n+5.4),Pe(20/2-.25,20/2+.1,s,r,n,n+5.4),Pe(-20/2-1.5,20/2+1.5,s-1.5,r+1.5,n+5.4+.1,n+5.4+.6);let f=[-20/2+.2,-6.2,-2.35,2.35,6.2,20/2-.2];for(let d of f)ui(d,s-1.15,n,n+5.4-.15,.22),ui(d,s,n,n+5.4-.05,.21),ui(d,r,n,n+5.4-.05,.21);for(let d of[s+4,s+8])for(let m of[-20/2+.2,20/2-.2])ui(m,d,n,n+5.4-.05,.21);for(let d of[-6.2,-2.35,2.35,6.2])for(let m of[s+4.2,s+8.6])ui(d,m,n,n+5.4+1.35,.24,{tint:me});rt([-20/2-.3,s-1.15,n+5.4-.18],[20/2+.3,s-1.15,n+5.4-.18],.26,.3,{mat:"redwood",tint:me,keep:!0});for(let d=-20/2+.4;d<=20/2-.3;d+=1.48)ir(d,s-1.15,n+5.4-.02,{scale:1});for(let d of f)rt([d,s-1.15,n+5.4-.22],[d,s,n+5.4-.22],.2,.24,{mat:"redwood",tint:me,keep:!0});ue("templeWall",-2.35,2.35,n+3.35,n+5.4,s,{tint:Xn,shift:11});for(let d of[0,1])ut([d?2.05:-2.05,s+.12,n],{mirrored:!!d,angle:d?1.25:-1.32},()=>{Fn(0,2.02,0,.04,3.28,Xe,{w:.28,thick:.08,loose:0});for(let m of[.25,1.65,3.1])rt([0,-.05,m],[2.02,-.05,m],.05,.11,{mat:"redwood",tint:me,keep:!0});if(lt)for(let m=0;m<5;m++)for(let M=0;M<6;M++)dt("bronze",[.24+M*.3,-.04,.55+m*.52],[.24+M*.3,-.085,.55+m*.52],.028,{sides:8,tint:Cn});dt("bronze",[1.68,-.04,1.56],[1.68,-.09,1.56],.09,{sides:12,tint:Cn,keep:!0})});for(let[d,m]of[[-6,-2.55],[2.55,6]]){we(d,m,n,n+.92,s-.04,.24,{long:.9,tint:_e}),ue("templeWall",d,m,n+3.6,n+5.4,s,{tint:Xn,shift:d});for(let M=0;M<4;M++){let S=Dt(d+.04,m-.04,M/4),y=Dt(d+.04,m-.04,(M+1)/4);Rn(S,y-.02,n+.94,n+3.55,s+.04,{wood:me,kind:"steps",lit:!1,foot:.18})}}for(let[d,m]of[[-20/2+.2,-6.4],[6.4,20/2-.2]])we(d,m,n,n+.92,s-.04,.24,{long:.9,tint:_e}),ue("templeWall",d,m,n+.92,n+5.4,s,{holes:[[(d+m)/2-.9,(d+m)/2+.9,n+2,n+3.5]],tint:Xn,shift:d*2}),Rn((d+m)/2-.9,(d+m)/2+.9,n+2,n+3.5,s+.05,{wood:me,kind:"grid",lit:!1,foot:0});for(let d of[0,1]){let m=d?9.85:-9.85;ut([m,d?s:r],{quarter:d?1:-1},()=>{ue("templeWall",0,12,n+.7,n+5.4,0,{tint:Xn,shift:31+d*17}),we(0,12,n,n+.72,-.05,.18,{long:1,tint:_e})}),ut([m+(d?-.24:.24),d?r:s],{quarter:d?-1:1},()=>{ue("limeOld",0,12,n,n+5.4,0,{tint:[.82,.75,.66],shift:51+d*13,wave:0})})}ue("limeOld",-20/2+.2,20/2-.2,n,n+5.4,r-.24,{holes:[[-.85,.85,n,n+2.55]],tint:[.8,.73,.64],shift:77,wave:0}),ut([20/2,r],{quarter:2},()=>{ue("templeWall",0,20,n+.7,n+5.4,0,{holes:[[20/2-.85,20/2+.85,n,n+2.55]],tint:Xn,shift:83}),we(0,20,n,n+.72,-.05,.18,{long:1,tint:_e})}),X("dark",[0,r+.1,n+1.28],[1.75,.06,2.55],{keep:!0});for(let d of[-6.2,-2.35,2.35,6.2]){rt([d,s,n+5.4-.12],[d,r,n+5.4-.12],.28,.34,{mat:"timber",tint:ee.dark,keep:!0}),rt([d,s+2.2,n+5.4+.95],[d,r-2.2,n+5.4+.95],.24,.28,{mat:"timber",tint:ee.dark,keep:!0});for(let m of[s+2.4,r-2.4])rt([d,m,n+5.4-.02],[d,m,n+5.4+.98],.18,.18,{mat:"redwood",up:kn,tint:me,keep:!0});rt([d,s+4.4,n+5.4+1.85],[d,r-4.4,n+5.4+1.85],.2,.22,{mat:"timber",tint:ee.dark,keep:!0}),rt([d,(s+r)/2,n+5.4+1.85],[d,(s+r)/2,n+5.4+2.7],.16,.16,{mat:"redwood",up:kn,tint:me,keep:!0})}for(let[d,m]of[[s+.5,n+5.4+.2],[s+2.6,n+5.4+1.2],[s+4.8,n+5.4+2.1],[(s+r)/2,n+5.4+2.75],[r-4.8,n+5.4+2.1],[r-2.6,n+5.4+1.2],[r-.5,n+5.4+.2]])rt([-20/2,d,m],[20/2,d,m],.18,.18,{mat:"timber",tint:ee.dark,keep:!0});let u=(s+r)/2;X("board",[0,s+.75,n+5.4+.08],[20+.4,2.2,.1],{grain:0,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),X("board",[0,r-.75,n+5.4+.08],[20+.4,2.2,.1],{grain:0,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),X("board",[-20/2+.85,u,n+5.4+.08],[2.4,12+.4,.1],{grain:1,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),X("board",[20/2-.85,u,n+5.4+.08],[2.4,12+.4,.1],{grain:1,scale:2,tint:[.42,.35,.3],keep:!0,even:!0});{let M=n+5.4+1.15;X("board",[0,u-10.5/2,n+5.4+1.35],[17.9+.4,.16,2.95],{grain:0,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),X("board",[0,u+10.5/2,n+5.4+1.35],[17.9+.4,.16,2.95],{grain:0,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),X("board",[-17.9/2,u,n+5.4+1.55],[.16,10.5+.4,3.45],{grain:1,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),X("board",[17.9/2,u,n+5.4+1.55],[.16,10.5+.4,3.45],{grain:1,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),X("board",[0,u-10.5*.25,M+2.05],[17.9+.6,10.5*.62,.1],{R:ke(.42,0,0),grain:0,scale:2,tint:[.36,.29,.24],keep:!0,even:!0}),X("board",[0,u+10.5*.25,M+2.05],[17.9+.6,10.5*.62,.1],{R:ke(-.42,0,0),grain:0,scale:2,tint:[.36,.29,.24],keep:!0,even:!0})}ut([0,u],{},()=>{us(20/2+1.85,12/2+2.35,n+5.4-.05,3.6,{lift:.65,flat:20/2-2.4,cut:.36,tint:.72});let d=20-2.2,m=12-1.6,M=n+5.4+1.15;Wi("templeWall",-d/2,d/2,-m/2,m/2,n+5.4-.05,M+1.48,{tint:me,shift:19});for(let S=-d/2+.8;S<=d/2-.7;S+=1.6)ir(S,-m/2-.02,M+1.2,{scale:.82});us(d/2+1.75,m/2+1.75,M+1.38,3.75,{lift:.78,flat:d/2-2.2,tint:.68}),Xi(-(d/2-2.2),d/2-2.2,0,()=>M+5.22,{kind:"fine",tint:.52})});for(let d=-9.2;d<9.2;d+=1.15)for(let m=s+.3;m<r-.3;m+=1.15){let M=j(.68,.84);X("stone",[d+.57,m+.57,n+.004],[1.13,1.13,.025],{grain:1,r:.008,seg:.6,tint:_e.map(S=>S*M),skip:"z-",keep:!0,even:!0})}r2(0,s+.36,n+3.55);let p=r-2.15;X("timber",[0,p,n+.55],[4.6,2.4,1.1],{grain:0,r:.02,tint:ee.dark,keep:!0}),X("redwood",[0,p,n+1.14],[4.85,2.6,.12],{grain:0,r:.02,tint:Xe,keep:!0});for(let d of[-2.15,2.15])for(let m of[p-1.05,p+1.05])rt([d,m,n+1.18],[d,m,n+4.95],.14,.14,{mat:"redwood",up:kn,tint:me,keep:!0});rt([-2.3,p-1.05,n+4.88],[2.3,p-1.05,n+4.88],.18,.24,{mat:"redwood",tint:Xe,keep:!0}),X("timber",[0,p+1.08,n+2.95],[4.1,.08,3.5],{grain:0,tint:[.2,.15,.12],keep:!0});for(let d of[-1.78,1.18])tr(d,p-.98,n+4.72,.6,2.85,[.3,.075,.06],{folds:3}),dt("timber",[d-.04,p-.98,n+4.73],[d+.64,p-.98,n+4.73],.03,{sides:8,tint:ee.dark,keep:!0}),dt("timber",[d-.04,p-.98,n+1.86],[d+.64,p-.98,n+1.86],.028,{sides:8,tint:[.58,.44,.2],keep:!0});tr(-1.95,p-1.08,n+4.76,3.9,.44,[.32,.08,.065],{folds:7}),I0(0,p+.1,n+1.18,{scale:1.16,role:"god",robeTint:[.52,.16,.12],trimTint:[.68,.52,.26]});let g=[[.2,.26,.32],[.4,.18,.15],[.22,.3,.22],[.34,.26,.2],[.26,.22,.3]];for(let d of[-1,1]){let m=d*8.85;X("timber",[m,s+6,n+.24],[1.65,9.4,.48],{grain:1,r:.015,tint:ee.dark,keep:!0});for(let M=0;M<5;M++){let S=s+2.15+M*1.92;Vn(d*100+M,91),I0(m+d*.15,S,n+.48,{scale:.78,role:"judge",robeTint:g[M],angle:d<0?-Math.PI/2:Math.PI/2})}}let x=p-2.45;X("timber",[0,x,n+.52],[3.6,.88,1.04],{grain:0,r:.018,tint:ee.dark,keep:!0}),Wn(0,x,n+1.06,3.85,1.02,.07,me,{grain:0,keep:!0}),tr(-1.68,x-.51,n+1,3.36,.86,[.28,.07,.055],{folds:7}),X("timber",[0,x-.55,n+.99],[3.42,.04,.07],{grain:0,r:.008,tint:[.58,.44,.2],keep:!0}),X("timber",[0,x-.55,n+.14],[3.38,.035,.055],{grain:0,r:.008,tint:[.52,.39,.18],keep:!0}),dt("bronze",[0,x,n+1.09],[0,x,n+1.38],.22,{sides:16,rows:5,tint:Cn,keep:!0,bulge:d=>.18+.07*Math.sin(Math.PI*d)}),dt("timber",[0,x,n+1.34],[.02,x-.01,n+1.72],.006,{sides:5,tint:[.55,.36,.22],keep:!0}),dt("ember",[.02,x-.01,n+1.71],[.02,x-.01,n+1.755],.018,{sides:8,tint:[1,.18,.04],keep:!0});for(let d of[-1.28,1.28])dt("bronze",[d,x,n+1.09],[d,x,n+1.56],.09,{sides:10,rows:6,tint:Cn,keep:!0,bulge:m=>m<.15?.12:m>.85?.1:.032+.02*Math.sin(m*14)}),dt("cloth",[d,x,n+1.56],[d,x,n+1.88],.032,{sides:8,tint:[.58,.12,.09],keep:!0}),dt("glow",[d,x,n+1.88],[d,x,n+1.98],.022,{r1:.004,sides:8,tint:[1,.82,.45],keep:!0});nr(0,x,n,2.15,.75,.45);for(let d of[-1.25,0,1.25])nr(d,x-1.35,n,.52,.42,.42),X("timber",[d,x-1.35,n+.05],[.76,.56,.1],{r:.015,tint:ee.dark,keep:!0}),dt("straw",[d,x-1.35,n+.1],[d,x-1.35,n+.22],.27,{r1:.25,sides:14,tint:[.85,.72,.48],keep:!0});for(let d of[-2.35,2.35])Pa(d-.18,s-1.15,n+5.4-.3,{dir:-1,w:.62,h:.42}),Pa(d+.18,s-1.15,n+5.4-.3,{dir:1,w:.62,h:.42}),X("timber",[d,s-1.38,n+2.65],[.28,.055,2.55],{grain:2,r:.012,tint:ee.dark,keep:!0}),X("redwood",[d,s-1.4,n+2.65],[.21,.03,2.38],{grain:2,r:.008,tint:[.16,.13,.11],keep:!0});for(let d of[-4.2,4.2])wi(d,s-1.55,n+5.4-1.05,.26,[1,.36,.2],.55);for(let d of[-4.2,4.2])wi(d,s+2.8,n+5.4-1.25,.24,[1,.55,.28],.75)}function co(i,t=3.5,{shift:e=0,both:n=!0}={}){Wi("templeWall",0,i,0,.34,.45,t,{tint:Xn,shift:e,sides:n?"fblr":"f"}),we(0,i,0,.48,-.05,.22,{long:1,tint:_e,grown:.55}),n&&ut([i,.34],{quarter:2},()=>we(0,i,0,.48,-.05,.14,{long:1,tint:_e,grown:.55}));for(let r=3.2;r<i-2;r+=6.5)X("templeWall",[r,.17,t*.52],[.46,.48,t-.1],{r:.015,tint:Xn.map(o=>o*.94),keep:!0}),X("stone",[r,.17,.25],[.54,.54,.5],{r:.02,tint:_e,keep:!0});let s=Math.hypot(.46,.3);for(let r of[-1,1])Vi((o,l)=>[o,.17+r*.46*(1-l/s),t+.28*l/s],-.06,i+.06,s,{tint:.72,rafters:0,slip:.04});X("stone",[i/2,.17,t+.37],[i+.12,.2,.14],{grain:0,r:.03,tint:.5,keep:!0})}function z0(){for(let[n,s]of[[-68,-6],[6,64]]){let r=s-n;ut([36,s],{quarter:-1},()=>{ue("brick",0,r,0,7,0,{tint:.86,shift:n*.3}),we(0,r,0,1.4,-.08,.32,{long:1.4,tint:_e,grown:.25}),X("brick",[r/2,.35,7+.45],[r,.7,.9],{grain:0,tint:.82,keep:!0});for(let o=.6;o<r-.6;o+=2.2)X("brick",[o,.35,7+1.25],[1.35,.68,.78],{grain:0,tint:.84,keep:!0}),X("stone",[o,.35,7+1.66],[1.44,.76,.1],{grain:0,tint:Ue,keep:!0})})}ut([36,6],{quarter:-1},()=>{ue("brick",0,12,0,7+.5,0,{holes:[[4,8,0,4.6]],tint:.86,shift:11}),X("dark",[6,.5,2.3],[4.1,.2,4.6],{keep:!0}),X("stone",[6,0,4.75],[4.5,.4,.32],{grain:0,tint:ye,keep:!0})}),X("brick",[36+6/2,0,7/2],[6,12.2,7+.5],{tint:.82,keep:!0}),ut([36+6/2,0,7+.5],{quarter:-1},()=>{Wi("brick",-11.4/2+.4,11.4/2-.4,-5.4/2+.4,5.4/2-.4,0,3.2,{tint:.82});for(let l=0;l<=5;l++){let a=Dt(-5.45,5.45,l/5);for(let c of[-5.4/2,5.4/2])ui(a,c,0,3.2,.2,{base:!1,tint:me})}us(11.4/2+1.2,5.4/2+1.2,3.2-.1,2,{lift:.52,flat:11.4/2-2.2,cut:.46,tint:.68}),Wi("templeWall",-11.4/2+1.2,11.4/2-1.2,-5.4/2+.9,5.4/2-.9,3.2+.4,5.8,{tint:me});for(let l=0;l<=4;l++){let a=Dt(-4.6,4.6,l/4);ui(a,-5.4/2+.75,3.2+.4,5.8,.17,{base:!1,tint:Xe})}us(11.4/2+.5,5.4/2+.6,5.8-.05,3.1,{lift:.72,flat:11.4/2-2.4,tint:.66}),Xi(-(11.4/2-2.4),11.4/2-2.4,0,()=>5.8+3.12,{kind:"fine",tint:.5})})}var Ou=new un,ku=new _i,H0=new H,G0=new WeakMap;function V0(i){let t=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;Ou.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Ou.expandByObject(r)}),Ou.getBoundingSphere(ku);let e=ku.center,n=Math.max(ku.radius,1),s=[];for(let r of t){let o=G0.get(r);o===void 0&&(o=new Ys,o.castShadow=!0,G0.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let l=o.shadow.camera;l.left=-n,l.right=n,l.top=n,l.bottom=-n,l.near=n*.5,l.far=n*3.5,l.updateProjectionMatrix(),H0.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(H0,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function W0(i,t){for(let{sunLight:e,bakeLight:n}of t)i.remove(n,n.target),e.visible=!0}var or=null,La=null,Na=null,Ua=null,X0=0,Fa=null,ho=null,zu=null,q0=0,Y0=0,$0=0,ar=null,Z0=0,J0=new H,K0=new H,Bu=new un,rr=null,eh=1,uo=class extends qs{constructor(t=1,e=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=n,this.resolution=new H(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new un,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,n,s){let r=this.position,o=this.resolution,l=this.width,a=this.height,c=this.depth;return s.set(r.x-l/2+(t+.5)*l/o.x,r.y-a/2+(e+.5)*a/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){K0.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,K0)}bake(t,e,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:l=0,count:a=r-l,pass:c=0}=n,h=l+a;if(!Number.isInteger(l)||!Number.isInteger(a)||l<0||a<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&a!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(a===0)return;if(c>0&&l>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),c2(n),h2(r),l2();let f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.autoClear,x=t.xr.enabled,d=t.shadowMap.autoUpdate,m=e.matrixWorldAutoUpdate,M=this.visible,S=this.texture,y=this._renderTarget,b=y.viewport.clone(),w=null;try{this.visible=!0,m===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),w=V0(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let _=c;_<=c+o;_++)this._updateBakeTexture(t,_,l),this._captureProbes(t,e,l,h),this._repackProbes(t,l,h)}finally{y.viewport.copy(b),t.setRenderTarget(f,u,p),t.autoClear=g,t.xr.enabled=x,t.shadowMap.autoUpdate=d,w!==null&&W0(e,w),e.matrixWorldAutoUpdate=m,this.visible=M,this.texture=S}}_updateBakeTexture(t,e,n){if(e===0){this.texture=rr,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),Bu.min.set(0,0,0),Bu.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,Bu),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,n,s){let{x:r,y:o,z:l}=this.resolution,a=r*l;Na.material=Ua,Ua.uniforms.envMap.value=ho.texture;for(let c=n;c<s;c++){let h=c%r,f=Math.floor(c/a),u=Math.floor(c/r)%l;this.getProbePosition(h,f,u,J0),zu.position.copy(J0),t.autoClear=!0,zu.update(t,e);let p=h+f*r+u*r*o;t.autoClear=!1,ar.viewport.set(0,p,9,1),t.setRenderTarget(ar),t.render(or,La)}}_repackProbes(t,e,n){let{x:s,y:r,z:o}=this.resolution,l=s*o,a=Math.floor(e/l),c=Math.floor(n/l),h=o+2*eh,f=this._renderTarget;for(let u of Fa)u.uniforms.batchTexture.value=ar.texture,u.uniforms.resolution.value.copy(this.resolution);for(let u=0;u<o;u++){let p=a*s+Lc.clamp(e%l-u*s,0,s),g=c*s+Lc.clamp(n%l-u*s,0,s);for(let x=p;x<g;){let d=x%s,m=Math.floor(x/s),M=Math.min(s-d,g-x),S=1;M===s&&(S=Math.min(r-m,Math.floor((g-x)/s))),f.viewport.set(d,m,M,S);for(let y=0;y<7;y++){Na.material=Fa[y],Na.material.uniforms.sliceZ.value=u;let b=y*h;t.setRenderTarget(f,b+eh+u),t.render(or,La),u===0&&(t.setRenderTarget(f,b),t.render(or,La)),u===o-1&&(t.setRenderTarget(f,b+eh+o),t.render(or,La))}x+=M*S}}}_ensureTextures(){if(this._renderTarget!==null)return;let t=this.resolution,e=t.x,n=t.y,r=7*(t.z+2*eh),o=new Do(e,n,r,{format:Nn,type:an,minFilter:ce,magFilter:ce,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function j0(){or===null&&(La=new as(-1,1,1,-1,0,1),Na=new Le(new Kn(2,2)),or=new Ws,or.add(Na))}function a2(i){j0(),i!==X0&&(Ua!==null&&Ua.dispose(),Ua=new ne({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),X0=i)}function l2(){if(Fa!==null)return;j0();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;Fa=[];for(let t=0;t<7;t++)Fa[t]=new ne({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new H},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function c2(i){rr===null&&(rr=new Li(new Uint16Array(4),1,1,1),rr.type=ie,rr.minFilter=ce,rr.magFilter=ce,rr.needsUpdate=!0);let{cubemapSize:t=8,near:e=.1,far:n=100}=i;(ho===null||t!==q0||e!==Y0||n!==$0)&&(ho!==null&&ho.dispose(),ho=new cs(t,{type:ie}),zu=new Oi(e,n,ho),q0=t,Y0=e,$0=n),a2(t)}function h2(i){(ar===null||Z0!==i)&&(ar!==null&&ar.dispose(),ar=new ge(9,i,{type:an,minFilter:Ie,magFilter:Ie,depthBuffer:!1}),Z0=i)}var u2=new URLSearchParams(location.search),Je=matchMedia("(pointer: coarse)").matches&&!(matchMedia("(any-pointer: fine)").matches&&Math.min(screen.width,screen.height)>=700),Ge=!Je&&!u2.has("plain"),f2=[[0,4,0,44,10,15.2,22,5,8,1.2],[8,3.4,14.3,16,6.8,13.4,8,4,7,.6],[3,1.75,-9.5,13.6,3.3,4.9,9,3,4,.25]],Kw=Ge?f2.map(([i,t,e,n,s,r,o,l,a],c)=>{let h=new uo(n,s,r,o,l,a);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Hu=qt.lights_fragment_begin,jw=Hu.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),Qw=Hu.indexOf("#endif",Hu.lastIndexOf("getLightProbeGridIrradiance"))+6;var Oa=class extends dn{constructor(t,e,n){super(),Object.assign(this,{camera:t,sun:e,depth:n,amount:.02,target:new ge(4,4,{type:ie,depthBuffer:!1})});let s="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r="uniform sampler2D tDepth; uniform vec2 nf; varying vec2 v; float eyeZ(vec2 p) { float d = texture2D(tDepth, p).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }",o={tDepth:{value:null},nf:{value:new It}};this.march=new ei(new ne({depthTest:!1,depthWrite:!1,uniforms:{...o,tSun:{value:null},toSun:{value:null},back:{value:null},cam:{value:null},dir:{value:new H}},vertexShader:s,fragmentShader:`${r} uniform highp sampler2DShadow tSun; uniform mat4 toSun, back, cam; uniform vec3 dir;
      void main() { vec4 q = back * vec4(v * 2.0 - 1.0, 1.0, 1.0); vec3 ray = q.xyz / -q.z; float z = min(eyeZ(v), 46.0), L = length(ray); vec3 a = cam[3].xyz, r = mat3(cam) * ray; ivec2 c = ivec2(gl_FragCoord.xy) & 3; float j = (float((c.x * 5 + c.y * 7 + ((c.x ^ c.y) & 1) * 4) & 15) + 0.5) / 16.0, sum = 0.0;
        for (int i = 0; i < 28; i++) { float t = (float(i) + j) / 28.0; t = t * t; float w = 2.0 * sqrt(t) / 28.0; vec3 p = a + r * z * t; vec4 s = toSun * vec4(p, 1.0); s.xyz /= s.w; float lit = all(greaterThan(s.xy, vec2(0.0))) && all(lessThan(s.xy, vec2(1.0))) ? texture(tSun, vec3(s.xy, s.z - 0.0006)) : 1.0; sum += lit * w * exp(-max(0.0, p.y) * 0.09) * exp(-z * t * L * 0.012); }
        float m = dot(normalize(r), dir), g = 0.62, hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5); gl_FragColor = vec4(sum * z * L * (0.25 + 0.3 * hg), 0.0, 0.0, 1.0); }`})),this.add=new ei(new ne({depthTest:!1,depthWrite:!1,uniforms:{...o,tDiffuse:{value:null},tAir:{value:this.target.texture},px:{value:new It},sunlight:{value:new Ut}},vertexShader:s,fragmentShader:`${r} uniform sampler2D tDiffuse, tAir; uniform vec2 px; uniform vec3 sunlight;
      void main() { float z = eyeZ(v), s = 0.0, n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 p = v + (vec2(x, y) - 1.5) * px; float w = 1.0 / (0.02 + abs(eyeZ(p) - z) / z); s += texture2D(tAir, p).r * w; n += w; } gl_FragColor = texture2D(tDiffuse, v) + vec4(sunlight * s / n, 0.0); }`}))}setSize(t,e){this.target.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.add.material.uniforms.px.value.set(1/Math.ceil(t/2),1/Math.ceil(e/2))}render(t,e,n){let s=this.march.material.uniforms,r=this.add.material.uniforms,o=this.sun;s.tDepth.value=this.depth(),s.nf.value.set(this.camera.near,this.camera.far),s.tSun.value=o.shadow.map.depthTexture,s.toSun.value=o.shadow.matrix,s.back.value=this.camera.projectionMatrixInverse,s.cam.value=this.camera.matrixWorld,s.dir.value.copy(o.position).sub(o.target.position).normalize(),r.tDepth.value=s.tDepth.value,r.nf.value=s.nf.value,r.tDiffuse.value=n.texture,r.sunlight.value.copy(o.color).multiplyScalar(o.intensity*this.amount),t.setRenderTarget(this.target),this.march.render(t),t.setRenderTarget(this.renderToScreen?null:e),this.add.render(t)}};var d2=new URLSearchParams(location.search),Q0=[[0,5,9.5,48,10,36,6,2,5,2.2,1],[0,4,-14.4,20.6,5.4,12.2,4,2,4,.75,1.7],[0,4,32,40,8,11,4,2,2,1.8,1]],fo=Ge?Q0.map(([i,t,e,n,s,r,o,l,a],c)=>{let h=new uo(n,s,r,o,l,a);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],ka=qt.lights_fragment_begin,p2=ka.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),m2=ka.indexOf("#endif",ka.lastIndexOf("getLightProbeGridIrradiance"))+6,po={value:1},lr={value:0};function tp(i){Ge&&(i.uniforms.gain=po,i.uniforms.uHasGrid=lr,i.fragmentShader=`uniform float gain, uHasGrid;
`+i.fragmentShader.replace("#include <lights_fragment_begin>",ka.slice(0,p2)+ka.slice(m2)).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE; float gW, soft[3], boost[3];
      ${Q0.map((t,e)=>`soft[${e}] = ${t[9].toFixed(2)}; boost[${e}] = ${t[10].toFixed(2)};`).join(" ")}
      #pragma unroll_loop_start
      for (int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i++) {
        gE = min(gP - probesMin[i], probesMax[i] - gP) / soft[i] + 1.0;
        gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
        if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[i], probesMin[i], probesMax[i], probesResolution[i], gP, gN) * gain * boost[i], gW);
      }
      #pragma unroll_loop_end
    }
    #endif`))}var g2={};async function ep(i,t){if(!Ge||d2.has("bake"))return Ge&&(t.add(...fo),lr.value=0),null;try{let e=await(g2[i]||=fetch(`light/${i}.bin`).then(n=>{if(!n.ok)throw new Error("no light");return n.arrayBuffer()}).then(n=>{let s=0;return fo.map(r=>{let{x:o,y:l,z:a}=r.resolution,c=o*l*7*(a+2)*4,h=new Li(new Uint16Array(n,s,c),o,l,7*(a+2));return s+=c*2,Object.assign(h,{type:ie,minFilter:ce,magFilter:ce,unpackAlignment:1,needsUpdate:!0}),h})}));return()=>{fo.forEach((n,s)=>{n.texture=e[s]}),t.add(...fo),lr.value=1}}catch{return lr.value=0,null}}var np=i=>Ge&&Math.abs(i.x)<10.2&&i.z<-8.2&&i.z>-20.6&&i.y<7.2?1:0;function ip(i,t,e,n=1){let s=po.value,r=lr.value;po.value=1;let o=new Le(new Kn(12,5).rotateX(-Math.PI/2),new Fi({color:2239010,roughness:1}));o.position.copy(e.position),e.visible=!1,t.add(o);let l=i.getContext(),a=[],c=i.toneMapping;i.toneMapping=Tn;for(let u=0;u<=n;u++){lr.value=u>0?1:0;for(let p of fo)p.bake(i,t,{cubemapSize:8,near:.1,far:90,pass:u})}let h=fo.map(u=>{let{x:p,y:g,z:x}=u.resolution,d=x+2,m=Array.from({length:7*d},(_,v)=>{i.setRenderTarget(u._renderTarget,v);let A=new Float32Array(p*g*4);return l.readPixels(0,0,p,g,l.RGBA,l.FLOAT,A),A}),M=(_,v,A,T)=>m[(T>>2)*d+1+A][(v*p+_)*4+(T&3)],S=(_,v,A)=>M(_,v,A,0)+M(_,v,A,1)+M(_,v,A,2),y=[],b=0;for(let _=0;_<x;_++)for(let v=0;v<g;v++)for(let A=0;A<p;A++){let T=[];for(let[P,U,O]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])A+P>=0&&A+P<p&&v+U>=0&&v+U<g&&_+O>=0&&_+O<x&&T.push([A+P,v+U,_+O]);let C=Math.max(...T.map(P=>S(...P))),D=S(A,v,_)<C*.16,L=D?T.filter(P=>S(...P)>C*.4):[[A,v,_]];b+=D?1:0,y.push(Array.from({length:28},(P,U)=>L.reduce((O,B)=>O+M(...B,U),0)/L.length))}let w=new Uint16Array(p*g*7*d*4);for(let _=0;_<7;_++)for(let v=0;v<d;v++){let A=Math.min(x-1,Math.max(0,v-1));for(let T=0;T<p*g;T++)for(let C=0;C<4;C++)w[((_*d+v)*p*g+T)*4+C]=xi.toHalfFloat(Math.max(-6e4,Math.min(6e4,y[A*p*g+T][_*4+C])))}return a.push(new Uint8Array(w.buffer)),[b,y.length,Math.max(...y.map(_=>_[0]))]});po.value=s,lr.value=r,i.setRenderTarget(null),i.toneMapping=c,t.remove(o),e.visible=!0;let f="";for(let u of a)for(let p=0;p<u.length;p+=8192)f+=String.fromCharCode(...u.subarray(p,p+8192));return{mended:h,text:btoa(f)}}var fs={value:1},Ba={value:1},Ai=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),sp=(i,t,e)=>(e=Ai((e-i)/(t-i)),e*e*(3-2*e));function Gu(i){let t=i;return()=>(t=Math.imul(t^t>>>15,739982445)+695872825|0,((t^t>>>13)>>>0)/4294967296)}function fi(i,t,e,n,s){let r=new Float32Array(i*i),o=1,l=0;for(let a=0;a<n&&!(t>i/2||e>i/2);a++,t*=2,e*=2,o*=.55){let c=Float32Array.from({length:t*e},()=>s()*2-1),h=Array.from({length:i},(f,u)=>{let p=u/i*t,g=Math.floor(p),x=p-g;return[g,(g+1)%t,x*x*(3-2*x)]});l+=o;for(let f=0;f<i;f++){let u=f/i*e,p=Math.floor(u),g=u-p,x=g*g*(3-2*g),d=p*t,m=(p+1)%e*t;for(let M=0;M<i;M++){let[S,y,b]=h[M];r[f*i+M]+=o*((c[d+S]*(1-b)+c[d+y]*b)*(1-x)+(c[m+S]*(1-b)+c[m+y]*b)*x)}}}for(let a=0;a<r.length;a++)r[a]/=l*.6;return r}function cr(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineCap="round";for(let r of[-i,0,i])for(let o of[-i,0,i])n.save(),n.translate(r,o),t(n),n.restore();let s=n.getImageData(0,0,i,i).data;return Float32Array.from({length:i*i},(r,o)=>s[o*4]/255)}function Vu(i,t,e){let n=l=>{let a=document.createElement("canvas");a.width=a.height=i;let c=a.getContext("2d"),h=c.createImageData(i,i);return{c:a,g:c,d:h,srgb:l}},s=n(!0),r=n(!1),o=l=>255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055);for(let l=0,a=0;l<i*i;l++,a+=4){let c=e(l);for(let h=0;h<3;h++)s.d.data[a+h]=o(Ai(c.tone[h]*.4));r.d.data[a]=c.rough*255,r.d.data[a+1]=c.high*255,r.d.data[a+2]=c.stain*255,s.d.data[a+3]=r.d.data[a+3]=255}return[s,r].map(({c:l,g:a,d:c,srgb:h})=>{a.putImageData(c,0,0);let f=new ci(l);return f.wrapS=f.wrapT=hn,f.anisotropy=t,f.flipY=!1,f.colorSpace=h?He:ti,f})}var x2={stone(i){let e=Gu(11),n=fi(1024,3,3,5,e),s=fi(1024,9,9,5,e),r=fi(1024,4,4,3,e),o=fi(1024,160,160,2,e),l=new Array(900).fill(0).map(()=>[e()*1024,e()*1024,-.95+e()*.5,8+e()*26,e()]),a=new Array(1500).fill(0).map(()=>[e()*1024,e()*1024,.8+e()**3*5,e()]),c=new Array(46).fill(0).map(()=>[e()*1024,e()*1024,5+e()**2*26]),h=cr(1024,p=>{for(let[g,x,d,m,M]of l)p.strokeStyle=`rgba(255,255,255,${.15+.4*M})`,p.lineWidth=1.4+M*1.6,p.beginPath(),p.moveTo(g,x),p.lineTo(g+Math.cos(d)*m,x+Math.sin(d)*m),p.stroke()}),f=cr(1024,p=>{for(let[g,x,d,m]of a)p.fillStyle=`rgba(255,255,255,${.35+.6*m})`,p.beginPath(),p.ellipse(g,x,d,d*.7,m*3,0,7),p.fill()}),u=cr(1024,p=>{for(let[g,x,d]of c){let m=p.createRadialGradient(g,x,0,g,x,d);m.addColorStop(0,"rgba(255,255,255,.9)"),m.addColorStop(.7,"rgba(255,255,255,.6)"),m.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=m,p.beginPath(),p.arc(g,x,d,0,7),p.fill()}});return Vu(1024,i,p=>{let g=sp(.35,.6,u[p]+.35*o[p]+.2*s[p])*.55,x=1+.2*n[p]+.13*s[p]+.1*o[p]-.34*f[p]-.1*h[p],d=.075*r[p];return{tone:[x*(1+d)+g*.42,x+g*.46,x*(1-d*1.2)+g*.34],rough:Ai(.7+.12*s[p]-.1*n[p]+.2*f[p]+.15*g+.05*o[p]),high:Ai(.62+.13*s[p]+.06*o[p]-.4*f[p]-.22*h[p]+.06*g),stain:Ai(.5+.42*n[p]+.25*s[p])}})},wood(i){let e=Gu(23),n=fi(1024,3,4,3,e),s=fi(1024,14,2,3,e),r=fi(1024,72,3,3,e),o=fi(1024,256,10,1,e),l=fi(1024,3,3,4,e),a=new Array(7).fill(0).map(()=>[e()*1024,e()*1024,9+e()*13]),c=new Array(58).fill(0).map(()=>[e()*1024,e()*1024,60+e()**2*520,.7+e()**2*2.6,e()*9]),h=cr(1024,p=>{for(let[g,x,d,m,M]of c){p.strokeStyle="rgba(255,255,255,.9)";for(let S=0;S<12;S++)p.lineWidth=Math.max(.4,m*Math.sin((S+.5)/12*Math.PI)),p.beginPath(),p.moveTo(g+4*Math.sin(M+S*.55),x+S/12*d),p.lineTo(g+4*Math.sin(M+(S+1)*.55),x+(S+1)/12*d),p.stroke()}}),f=cr(1024,p=>{for(let[g,x,d]of a)for(let m=5;m>0;m--)p.fillStyle=m%2?"rgba(255,255,255,.75)":"rgba(70,70,70,.9)",p.beginPath(),p.ellipse(g,x,d*m/5,d*m/5*.75,0,0,7),p.fill()}),u=(p,g)=>{let x=g%1024,d=g-x;return p[d+((x+Math.round(n[g]*16))%1024+1024)%1024]};return Vu(1024,i,p=>{let g=u(r,p),x=u(o,p),d=u(s,p),m=h[p],M=1+.2*g+.11*d+.07*x+.1*l[p]-.62*m-.36*f[p],S=.05*d;return{tone:[M*(1+S),M,M*(1-S)],rough:Ai(.58-.14*g-.13*l[p]+.35*m+.06*x+.1*f[p]),high:Ai(.62+.15*g+.06*x-.55*m+.05*f[p]),stain:Ai(.5+.4*l[p])}})},plaster(i){let e=Gu(37),n=fi(1024,2,2,5,e),s=fi(1024,7,7,4,e),r=fi(1024,200,200,1,e),o=new Array(170).fill(0).map(()=>[e()*1024,e()*1024,50+e()*130,e()*6.3,.5+e()*.9,e()]),l=new Array(15).fill(0).map(()=>{let h=e()*1024,f=e()*1024,u=e()*6.3;return Array.from({length:14+e()*34},()=>(u+=(e()-.5)*.7+(e()<.12?(e()-.5)*2:0),[h+=Math.cos(u)*9,f+=Math.sin(u)*9]))}),a=cr(1024,h=>{for(let[f,u,p,g,x,d]of o)h.strokeStyle=`rgba(255,255,255,${.12+.22*d})`,h.lineWidth=2+d*12,h.beginPath(),h.arc(f,u,p,g,g+x),h.stroke()}),c=cr(1024,h=>{h.strokeStyle="#fff";for(let f of l)f.forEach(([u,p],g)=>{g&&(h.lineWidth=1.7*(1-g/f.length)+.5,h.beginPath(),h.moveTo(...f[g-1]),h.lineTo(u,p),h.stroke())})});return Vu(1024,i,h=>{let f=sp(.1,.9,n[h]+.3*s[h]),u=1+.07*s[h]+.035*r[h]-.17*f-.5*c[h]+.05*a[h];return{tone:[u*(1+.03*f),u*(1-.005*f),u*(1-.09*f)],rough:Ai(.93-.13*a[h]-.08*f+.04*r[h]),high:Ai(.55+.09*s[h]+.16*a[h]+.05*r[h]-.5*c[h]),stain:Ai(.5+.45*n[h])}})}},_2={},rp=(i,t)=>_2[i]||=x2[i](t);var mo=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),op=(i,t,e)=>(e=mo((e-i)/(t-i)),e*e*(3-2*e));function v2(i){let t=i;return()=>(t=Math.imul(t^t>>>15,739982445)+695872825|0,((t^t>>>13)>>>0)/4294967296)}function nh(i,t,e,n,s){let r=new Float32Array(i*i),o=1,l=0;for(let a=0;a<n&&!(t>i/2||e>i/2);a++,t*=2,e*=2,o*=.55){let c=Float32Array.from({length:t*e},()=>s()*2-1),h=Array.from({length:i},(f,u)=>{let p=u/i*t,g=Math.floor(p),x=p-g;return[g,(g+1)%t,x*x*(3-2*x)]});l+=o;for(let f=0;f<i;f++){let u=f/i*e,p=Math.floor(u),g=u-p,x=g*g*(3-2*g),d=p*t,m=(p+1)%e*t;for(let M=0;M<i;M++){let[S,y,b]=h[M];r[f*i+M]+=o*((c[d+S]*(1-b)+c[d+y]*b)*(1-x)+(c[m+S]*(1-b)+c[m+y]*b)*x)}}}for(let a=0;a<r.length;a++)r[a]/=l*.6;return r}function M2(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineCap="round";for(let r of[-i,0,i])for(let o of[-i,0,i])n.save(),n.translate(r,o),t(n),n.restore();let s=n.getImageData(0,0,i,i).data;return Float32Array.from({length:i*i},(r,o)=>s[o*4]/255)}function y2(i,t,e){let n=l=>{let a=document.createElement("canvas");a.width=a.height=i;let c=a.getContext("2d"),h=c.createImageData(i,i);return{c:a,g:c,d:h,srgb:l}},s=n(!0),r=n(!1),o=l=>255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055);for(let l=0,a=0;l<i*i;l++,a+=4){let c=e(l);for(let h=0;h<3;h++)s.d.data[a+h]=o(mo(c.tone[h]*.4));r.d.data[a]=c.rough*255,r.d.data[a+1]=c.high*255,r.d.data[a+2]=c.stain*255,s.d.data[a+3]=r.d.data[a+3]=255}return[s,r].map(({c:l,g:a,d:c,srgb:h})=>{a.putImageData(c,0,0);let f=new ci(l);return f.wrapS=f.wrapT=hn,f.anisotropy=t,f.flipY=!1,f.colorSpace=h?He:ti,f})}var ih=null;function S2(i){if(ih)return ih;let t=1024,e=v2(59),n=nh(t,4,3,3,e),s=nh(t,28,4,4,e),r=nh(t,110,12,2,e),o=nh(t,5,5,4,e),l=Array.from({length:95},()=>[e()*t,e()*t,180+e()*480,2.2+e()*5.2,e()*9]),a=M2(t,h=>{for(let[f,u,p,g,x]of l){h.strokeStyle="rgba(255,255,255,0.92)";for(let d=0;d<14;d++)h.lineWidth=Math.max(.8,g*Math.sin((d+.5)/14*Math.PI)),h.beginPath(),h.moveTo(f+11*Math.sin(x+d*.45),u+d/14*p),h.lineTo(f+11*Math.sin(x+(d+1)*.45),u+(d+1)/14*p),h.stroke()}}),c=(h,f)=>{let u=f%t,p=f-u;return h[p+((u+Math.round(n[f]*24))%t+t)%t]};return ih=y2(t,i,h=>{let f=c(s,h),u=c(r,h),p=a[h],g=o[h],x=op(-.35,.65,f+.35*u),d=mo(.68+.42*x+.14*g-.66*p,.15,1.35),m=op(.55,.92,x)*(1-p),M=d*(1.04-.06*m)+.06*p*.3,S=d*(.98-.02*m),y=d*(.9+.08*m);return{tone:[M,S,y],rough:mo(.88-.08*x+.1*p),high:mo(.52+.32*x+.1*u-.68*p),stain:mo(.5+.45*g)}}),ih}var b2=(i,t)=>i==="bark"?S2(t):rp(i,t),w2="uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.8; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",T2=[0,.132,.287,.422,.563,.707,.851,1],E2={bark:{draw:"bark",at:"vAt / vec2(0.75, 1.45)",deep:.013,look:`
      float up = smoothstep(0.18, 0.72, N.y);
      float rootMoss = (1.0 - smoothstep(0.22, 1.35 + 0.45 * D.b, W.y)) * smoothstep(0.25, 0.70, D.b + 0.3 * pS(W.xz / 1.4).r);
      float boughMoss = up * smoothstep(0.38, 0.75, D.b + 0.35 * pS(W.xz / 1.8).g) * 0.65;
      float moss = clamp(max(rootMoss, boughMoss), 0.0, 1.0);
      diffuseColor.rgb = mix(diffuseColor.rgb * 0.44, vec3(0.20, 0.175, 0.15), 0.52) * T;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.11, 0.18, 0.07) * (0.70 + 0.45 * D.g), moss * 0.70);
      pR = mix(D.r, 0.97, moss * 0.78);
    `},stone:{draw:"stone",at:"vAt / 1.6",deep:.0055,look:`
      vec2 g = W.xz;
      float up = smoothstep(0.55, 0.85, N.y), side = 1.0 - up;
      float m = pS(g / 9.5).r * 0.55 + pS(g / 3.1).g * 0.45;
      float d = W.y + 0.32;
      float reach = 0.34 + 0.18 * D.b + 0.08 * pS(vec2((W.x + W.z) / 1.8, 0.3)).b;
      float wetBasin = (1.0 - smoothstep(reach * 0.3, reach, d)) * step(W.y, 0.08) * step(abs(W.x), 6.6) * step(abs(W.z - 15.0), 3.2);
      float slime = wetBasin * smoothstep(0.36, 0.60, D.b + 0.1 * side);
      float inHall = (1.0 - smoothstep(-8.4, -7.2, W.z)) * step(abs(W.x), 12.2) * step(0.85, W.y);
      float inGallery = smoothstep(20.0, 21.0, abs(W.x)) * step(W.z, 22.0) * step(-7.0, W.z);
      float outdoors = clamp(1.0 - max(inHall, inGallery), 0.0, 1.0);
      float puddleMask = up * outdoors * step(-0.15, W.y) * smoothstep(0.72, 0.98, m + 0.52 * (0.5 - D.g));
      float dampRing = up * outdoors * step(-0.15, W.y) * smoothstep(0.46, 0.80, m + 0.42 * (0.5 - D.g));
      float wet = clamp(max(wetBasin, max(dampRing * 0.68, puddleMask)), 0.0, 1.0);
      diffuseColor.rgb *= T * mix(1.06, 0.56, wet);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.76, 0.40), slime * 0.75);
      float worn = up * smoothstep(2.4, 0.5, abs(W.x));
      pR = mix(D.r, D.r * 0.72, worn);
      pR = mix(pR, 0.16 + 0.20 * (1.0 - D.g), dampRing * 0.82);
      pR = mix(pR, 0.06, puddleMask * 0.94);
    `},redwood:{draw:"wood",at:"vAt / vec2(0.6, 2.4)",deep:.0046,look:`
      float post = 1.0 - smoothstep(0.35, 0.65, abs(N.y));
      float foot = post * step(-0.1, W.y) * (1.0 - smoothstep(0.20, 0.78 + 0.32 * D.b, W.y));
      float hand = post * smoothstep(0.80, 1.15, W.y) * (1.0 - smoothstep(1.45, 1.85, W.y));
      float streak = smoothstep(0.62, 0.92, D.b * 0.55 + 0.45 * pS(vec2((W.x + W.z) * 2.4, W.y * 0.38)).g + foot * 0.42);
      vec3 agedWood = diffuseColor.rgb * vec3(0.72, 0.78, 0.80) + vec3(0.05, 0.04, 0.03);
      diffuseColor.rgb *= mix(vec3(1.0), T, 0.65);
      diffuseColor.rgb = mix(diffuseColor.rgb, agedWood, streak * 0.24);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.56, 0.54), foot * 0.74);
      pR = mix(D.r * 0.78, D.r * 0.46, hand * 0.68);
      pR = mix(pR, 0.90, max(foot * 0.68, streak * 0.35));
    `},templeWall:{draw:"plaster",at:"vAt / 2.2",deep:.0038,look:`
      float foot = exp(-max(0.0, vAt.y - 0.25) / 0.52) * (0.65 + 0.75 * D.b);
      float off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.28, 0.30, 0.36);
      pR = mix(D.r, 0.54, clamp(foot * 0.78, 0.0, 0.72));
      pR = mix(pR, 0.96, off);
    `,rise:"float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);"},bronze:{draw:"stone",at:"vAt / 0.75",deep:.0028,look:`
      float up = smoothstep(0.25, 0.85, N.y);
      float ox = smoothstep(0.48, 0.86, D.b * 0.55 + pS(W.xz / 0.7).r * 0.28 + up * 0.42);
      float soot = smoothstep(1.35, 2.25, W.y) * smoothstep(2.0, 0.5, length(W.xz - vec2(0.0, 6.5))) * 0.62;
      diffuseColor.rgb *= mix(vec3(1.0), T, 0.42) * vec3(0.68, 0.68, 0.64);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.25, 0.20) * (0.75 + 0.35 * D.g), ox * 0.38);
      diffuseColor.rgb *= 1.0 - soot * 0.58;
      pR = mix(0.38 + 0.22 * (1.0 - D.g), 0.82, ox * 0.78);
    `},timber:{draw:"wood",at:"vAt / vec2(0.6, 2.4)",deep:.0045,look:`
      float red = smoothstep(1.5, 2.8, vTint.r / max(vTint.g, 0.02));
      float post = 1.0 - smoothstep(0.3, 0.6, abs(N.y));
      float foot = post * step(-0.1, W.y) * (1.0 - smoothstep(0.1, 0.55 + 0.5 * D.b, W.y));
      float hand = post * smoothstep(0.7, 1.05, W.y) * (1.0 - smoothstep(1.35, 1.7, W.y));
      diffuseColor.rgb *= mix(T, mix(vec3(1.0), T, 0.6), red);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.55, 0.54, 0.52), foot * 0.8);
      pR = mix(D.r, D.r * 0.62, max(red * 0.9, hand * 0.55));
      pR = mix(pR, 0.9, foot * 0.6);
    `},board:{draw:"wood",at:"vAt * 2.0 / vec2(1.2, 2.4)",deep:.004,seam:!0,look:`
      float up = smoothstep(0.7, 0.95, N.y), m = pS(W.xz / 3.3).r * 0.6 + pS(W.xz / 0.9).g * 0.4;
      float path = up * smoothstep(-0.9, 0.9, m), e = seam(vAt.x);
      diffuseColor.rgb *= T * (1.0 - 0.45 * e) * mix(1.0, 1.1, path);
      pR = mix(D.r + 0.14, D.r * 0.62 + 0.1, path);
      pR = mix(pR, 0.95, e * 0.8);
    `},plaster:{draw:"plaster",at:"vAt / 2.2",deep:.0035,look:`
      float foot = exp(-max(0.0, vAt.y - 0.15) / 0.4) * (0.6 + 0.8 * D.b), off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.24, 0.27, 0.36);
      pR = mix(D.r, 0.5, clamp(foot * 0.8, 0.0, 0.75));
      pR = mix(pR, 0.95, off);
    `,rise:"float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);"},brick:{draw:"stone",at:"vAt / 1.1",deep:.003,look:"float foot = exp(-max(0.0, vAt.y - 0.5) / 0.5); diffuseColor.rgb *= mix(vec3(1.0), T, 0.7); pR = mix(D.r + 0.12, 0.5, foot * 0.5); pR = mix(pR, 0.97, gJoint / -0.006);",rise:"vec2 c = vec2(0.25, 0.0666667), q = vec2(p.x / c.x + mod(floor(p.y / c.y), 2.0) * 0.5, p.y / c.y), e = (0.5 - abs(fract(q) - 0.5)) * c; return -0.007 * (1.0 - smoothstep(0.002, 0.0085, min(e.x, e.y) + 0.0016 * pS(p / 0.21).a));"},tile:{draw:"stone",at:"vAt / 0.9",deep:.002,look:"diffuseColor.rgb *= mix(vec3(1.0), T, 0.6); pR = clamp(D.r * 0.78, 0.36, 0.95);"}};function ap(i,t,{bare:e=0,wide:n=8,spots:s,has:r=!1}={}){let o=E2[t],[l,a]=b2(o.draw,n);Object.assign(i.uniforms,{pTone:{value:l},pData:{value:a},uPass:fs,uRelief:Ba,spots:{value:s}});let c=`float own(vec2 p) { ${(o.rise||"return 0.0;").replace("BARE",e.toFixed(3))} } float high(vec2 p) { return texture2D(pData, ${o.at.replace("vAt","p")}).g * ${o.deep.toFixed(4)} + own(p)${o.seam?" - 0.004 * seam(p.x)":""}; }`,h=o.seam?`float seam(float u) { u = fract(u); float d = 1.0; ${T2.map(f=>`d = min(d, abs(u - ${f.toFixed(3)}));`).join(" ")} return 1.0 - smoothstep(0.012, 0.024, d); }`:"";return i.fragmentShader=i.fragmentShader.replace("void main() {",`${r?"":"uniform sampler2D spots;"}
${w2}
${h}
${c}
void main() {`).replace("#include <roughnessmap_fragment>",`if (uPass > 0.5) { vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, N = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), T = texture2D(pTone, ${o.at}).rgb / 0.4; vec4 D = texture2D(pData, ${o.at}); ${o.look} }
#include <roughnessmap_fragment>
if (uPass > 0.5) roughnessFactor = clamp(pR, 0.05, 1.0);`),"if (uRelief > 0.5 && length(vViewPosition) < 28.0) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), h0 = high(vAt), hx = high(vAt + dFdx(vAt)) - h0, hy = high(vAt + dFdy(vAt)) - h0; normal = normalize(normal - sign(det) * (hx * R1 + hy * R2) / max(abs(det), 1e-9) * smoothstep(28.0, 7.0, length(vViewPosition))); }"}var Ga=new URLSearchParams(location.search).has("still"),qn=(i,t,e)=>new H(i,e,-t),oe=new Fc({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Ga});oe.shadowMap.enabled=!0;oe.shadowMap.type=$s;oe.shadowMap.autoUpdate=!1;oe.toneMapping=Ks;oe.info.autoReset=!1;document.body.prepend(oe.domElement);var Be=new Ws,Ve=new cn(62,1,.08,280),_o=new li;_o.rotation.x=-Math.PI/2;Be.add(_o);var Va={value:0},Yu=(255/160).toFixed(4),rh=(()=>{let t=new Uint8Array(262144),e=13,n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);for(let r=0;r<4;r++){let o=new Float32Array(65536);[8,16,32,64,128].forEach((a,c)=>{let h=Float32Array.from({length:a*a},n);for(let f=0;f<256;f++)for(let u=0;u<256;u++){let p=u/256*a,g=f/256*a,x=Math.floor(p),d=Math.floor(g),m=p-x,M=g-d;m=m*m*(3-2*m),M=M*M*(3-2*M);let S=(y,b)=>h[b%a*a+y%a];o[f*256+u]+=((S(x,d)*(1-m)+S(x+1,d)*m)*(1-M)+(S(x,d+1)*(1-m)+S(x+1,d+1)*m)*M-.5)*.55**c}});let l=0;for(let a of o)l+=a*a;l=Math.sqrt(l/o.length);for(let a=0;a<o.length;a++)t[a*4+r]=Math.max(0,Math.min(255,127.5+o[a]/l*42))}let s=new Jn(t,256,256);return s.wrapS=s.wrapT=hn,s.generateMipmaps=!0,s.minFilter=Gn,s.magFilter=ce,s.anisotropy=4,s.needsUpdate=!0,s})(),pp="uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",mp=(i,t={})=>{let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e(n),n.uniforms.spots={value:rh};for(let s in t)n.uniforms[s]={value:t[s]}},i};function Ju(i,{wind:t=!1,head:e="",colour:n="",normal:s="",glow:r=!1,skin:o=null,bare:l=0}={}){return i.onBeforeCompile=a=>{a.uniforms.uTime=Va,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;
#ifdef USE_INSTANCING
attribute vec4 own;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = vec4(tint.rgb * ${Yu}, tint.a); vAt = uv;
#ifdef USE_INSTANCING
vTint.rgb *= own.rgb * ${Yu}; vTint.a *= own.a;
#endif${t?`
        { float k = min(uv.y, 2.5), a = uTime * 1.25 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.4 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${t}; }`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTint; varying vec2 vAt;
${e}`).replace("#include <map_fragment>",`#include <map_fragment>
${n}
diffuseColor.rgb *= vTint.rgb;`).replace("#include <opaque_fragment>",`outgoingLight = min(outgoingLight, vec3(7.0));
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${Ge?.3:.05});
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`),tp(a),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vTint.rgb * vTint.rgb;"));let c=Ge&&o?ap(a,o,{bare:l,wide:Wa,spots:rh,has:e.includes("sampler2D spots")}):"";(s||c)&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${c?`if (uPass > 0.5) { ${c} }${s?" else":""}`:""} ${s?`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), gHigh = ${s}; normal = normalize(normal - sign(det) * (dFdx(gHigh) * R1 + dFdy(gHigh) * R2) / max(abs(det), 1e-9) * smoothstep(20.0, 5.0, length(vViewPosition))); }`:""}`))},i.customProgramCacheKey=()=>JSON.stringify([t,e,n,s,r,o,l]),i}var gp=document.querySelector('meta[name="asset-base"]')?.content||"",A2=new Yo,Wa=Math.min(Je?4:Ge?32:8,oe.capabilities.getMaxAnisotropy()),xp=[],R2=new Set(["plaster_col","plaster_nor","timber_col","timber_nor","board_col","board_nor","stone_col","stone_nor","mud_col","wall_col"]),C2=(i,t)=>{let e=new rn;return e.wrapS=e.wrapT=hn,e.anisotropy=Wa,e.flipY=!1,t&&(e.colorSpace=He),xp.push(A2.loadAsync(gp+(Ge&&R2.has(i)?`fine/${i}.webp`:`code/${i}.jpg`)).then(n=>{e.image=n.image,e.needsUpdate=!0})),e},P2={},za=(i,t)=>P2[i]||=C2(i,t),Ri=(i,{bump:t=1,rough:e=.9,metal:n=0,arm:s=!1,extra:r={},...o}={})=>Ju(new Fi({map:za(`${i}_col`,!0),normalMap:za(`${i}_nor`),normalScale:new It(t,-t),roughness:s?1:e,metalness:n,...s?{aoMap:za(`${i}_arm`),roughnessMap:za(`${i}_arm`)}:{},...r}),o),Bn=(i,t)=>Ju(new Fi({roughness:.9,metalness:0,...i}),t);function sh({bare:i,dirty:t,under:e,core:n,soft:s=.1,skinName:r="plaster"}){let o=a=>a.toFixed(3),l=a=>`vec3(${a.map(o)})`;return mp(Ri("plaster",{skin:r,bare:i,bump:.45,rough:.93,head:`${pp} uniform sampler2D tBrick; float gHole = 0.0;`,colour:`vec2 pw = vAt; vec4 s1 = sp(pw / 8.8 + 0.13), s2 = sp(pw / 2.56 + 0.4), s3 = sp(pw / 0.72), s4 = sp(pw / 0.19);
      float damp = exp(-max(0.0, pw.y - 0.3) / 0.65), mid = s2.g, small = s3.b, hole = s1.r * 0.55 + mid * 0.42 + small * 0.22 + s4.a * 0.09 + damp * 1.35 + ${o(i)} - 1.42, px = max(fwidth(hole), 0.015);
      vec3 a = texture2D(map, pw / 1.9).rgb, mean = textureLod(map, pw, 9.0).rgb, white = mean * 1.12 + clamp(a - mean, -0.05, 0.04); white = mix(white, vec3(dot(white, vec3(0.333))), 0.35) * 0.95;
      vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.45) * ${l(n)}; vec3 gone = vec3(0.2 + 0.035 * small) * ${l(e)};
      float coat = smoothstep(-0.34, -0.34 + ${o(s)} + px, hole + 0.1 * small), edge = smoothstep(-px, px + 0.03, hole); vec3 col = mix(white, gone, coat * 0.9);
      col *= 1.0 - clamp(0.12 * mid + 0.16 * s1.r + 0.2, 0.0, 0.6) * ${o(t)} * vec3(0.4, 0.48, 0.66);
      float streak = 0.6 * sp(vec2(pw.x / 0.5, pw.y / 5.6)).g + 0.4 * sp(vec2(pw.x / 0.15, pw.y / 3.8)).b, run = smoothstep(0.7, 2.0, sp(vec2(pw.x / 3.0, 0.21)).r + 0.2); col *= 1.0 - clamp(smoothstep(0.0, 1.8, streak) * (0.2 + 0.7 * run), 0.0, 0.8) * ${o(t)} * vec3(0.5, 0.5, 0.54);
      float wet = clamp(damp * (0.8 + 0.3 * mid), 0.0, 1.0) * ${o(t)}; col *= 1.0 - wet * vec3(0.5, 0.44, 0.58); col = mix(col, bk * (1.0 - 0.35 * wet), edge); col *= 1.0 - 0.22 * exp(-pow((hole - 0.03) / 0.05, 2.0)); gHole = -0.0025 * coat - 0.012 * edge; diffuseColor.rgb = col;`,normal:"gHole"}),{tBrick:za("wall_col",!0)})}var I2=()=>mp(Ri("brick",{skin:"brick",bump:.72,rough:.92,head:`${pp} float gJoint = 0.0; float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.0); }`,colour:`vec2 pw = vAt, cell = vec2(0.25, 0.0666667); float row = floor(pw.y / cell.y); vec2 q = vec2(pw.x / cell.x + mod(row, 2.0) * 0.5, pw.y / cell.y), id = floor(q), e = (0.5 - abs(fract(q) - 0.5)) * cell; vec2 fw = fwidth(pw); float far = smoothstep(0.02, 0.05, max(fw.x * 0.4, fw.y)), d = min(e.x, e.y) + 0.0016 * sp(pw / 0.21).a, joint = 1.0 - smoothstep(0.003, 0.0075 + fw.y, d), k = h21(id), big = sp(pw / 5.1).r, mid = sp(pw / 1.3).g;
    vec3 col = texture2D(map, pw / 0.9 + k * 7.0).rgb * mix(0.5 + 0.45 * k, 0.74, far); col *= mix(vec3(1.0), vec3(1.05, 0.99, 0.9), step(0.8, h21(id + 9.0)) * (1.0 - far)); col = mix(col, vec3(0.25, 0.245, 0.23), mix(joint * 0.6, 0.12, far)); float damp = exp(-max(0.0, pw.y - 0.5) / 0.5); col *= 1.0 - 0.3 * damp * (0.8 + 0.3 * mid); col *= 0.96 + 0.07 * big; float bloom = smoothstep(0.7, 1.9, mid + 0.5 * big) * 0.22; col = mix(col, vec3(0.5, 0.5, 0.48), bloom); gJoint = -0.006 * joint * (1.0 - far); diffuseColor.rgb = col;`,normal:"gJoint"})),D2="float fw = max(fwidth(vAt.x), fwidth(vAt.y));",Wu=(i,t)=>`{ ${D2} vec2 q = vAt * ${i.toFixed(1)}; vec2 i = floor(q), c = fract(q) - 0.5; float o = mod(i.x + i.y, 2.0), t = o > 0.5 ? c.y : c.x, w = 1.0 - 1.6 * t * t * 4.0 * 0.5; diffuseColor.rgb *= mix(mix(${t.toFixed(2)}, 1.12, clamp(w, 0.0, 1.0)), ${(.5+t/2+.03).toFixed(2)}, smoothstep(0.25, 0.7, fw * ${i.toFixed(1)})); }`,hr={side:Qn};function _p(i,t,e,n=3){let s=i.getImageData(0,0,t,e),r=new Uint8ClampedArray(s.data),o=new Uint8ClampedArray(s.data);for(let l=0;l<n;l++){o.set(r);for(let c=1;c<e-1;c++)for(let h=1;h<t-1;h++){let f=(c*t+h)*4;if(r[f+3]>20)continue;let u=0,p=0,g=0,x=0;for(let d of[-4,4,-t*4,t*4,-t*4-4,-t*4+4,t*4-4,t*4+4]){let m=f+d;r[m+3]>20&&(u+=r[m],p+=r[m+1],g+=r[m+2],x++)}x&&(o[f]=u/x,o[f+1]=p/x,o[f+2]=g/x)}let a=r;r=o,o=a}s.data.set(r),i.putImageData(s,0,0)}var L2=(()=>{let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=307,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296),r=(a,c,h,f,u)=>{for(let g=0;g<9;g++){let x=g/9,d=a+Math.cos(h)*f*x,m=c+Math.sin(h)*f*x,M=(1-x*.54)*f*.44;for(let S of[-1,-.45,.45,1]){let y=h+S*(.36+s()*.28),b=M*(.68+s()*.52),w=.48+.55*u+.42*x,_=.78+s()*.44,v=w*_,A=Math.min(110,Math.round(30*v+18*x*u)),T=Math.min(148,Math.round(58*v+28*x*u)),C=Math.min(64,Math.round(20*v+8*x*u));e.strokeStyle=`rgb(${A},${T},${C})`,e.lineWidth=Math.max(1.1,2.1-x*.85),e.lineCap="round",e.beginPath(),e.moveTo(d,m),e.lineTo(d+Math.cos(y)*b,m+Math.sin(y)*b),e.stroke()}}},o=(a,c,h,f,u,p=.45)=>{let g=a+Math.cos(h)*f,x=c+Math.sin(h)*f;if(u===0){r(a,c,h,f,p);return}e.strokeStyle=u===2?"#452e1d":"#2f3a1c",e.lineWidth=u===2?4.4:2.1,e.lineCap="round",e.beginPath(),e.moveTo(a,c),e.lineTo(g,x),e.stroke();let d=u===2?12:7;for(let m=1;m<=d;m++){let M=m/(d+.25),S=a+(g-a)*M,y=c+(x-c)*M,b=Math.sin(Math.pow(M,.7)*Math.PI*.94),w=f*(u===2?.34:.45)*(.48+.62*b)*(.8+s()*.36);for(let _ of[-1,1]){let v=h+_*(.46+(1-M)*.28+(s()-.5)*.18);o(S,y,v,w,u-1,Math.min(1,p*.55+M*.62))}}o(g,x,h+(s()-.5)*.14,f*.3,u-1,Math.min(1,p+.38))};o(512*.5,512*.97,-Math.PI/2+.02,512*.8,2,.3),o(512*.5,512*.82,-Math.PI/2-.58,512*.4,1,.26),o(512*.5,512*.8,-Math.PI/2+.56,512*.4,1,.26),_p(e,512,512,5);let l=new ci(t);return l.colorSpace=He,l.flipY=!1,l.anisotropy=Wa,l.minFilter=Gn,l.needsUpdate=!0,l})(),N2=(()=>{let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=521,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296),r=(a,c,h,f,u)=>{e.save(),e.translate(a,c),e.rotate(h);let p=.78+s()*.38,g=e.createLinearGradient(0,0,f,0);g.addColorStop(0,`rgb(${Math.round(34*p)},${Math.round(64*p)},${Math.round(24*p)})`),g.addColorStop(.55,`rgb(${Math.round(52*p)},${Math.round(92*p)},${Math.round(32*p)})`),g.addColorStop(1,`rgb(${Math.round(74*p)},${Math.round(112*p)},${Math.round(42*p)})`),e.fillStyle=g,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(f*.32,-u,f,0),e.quadraticCurveTo(f*.32,u,0,0),e.fill(),e.strokeStyle=`rgba(${Math.round(96*p)},${Math.round(134*p)},${Math.round(56*p)},0.55)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(2,0),e.lineTo(f*.88,0),e.stroke(),e.restore()};e.strokeStyle="#3f5226",e.lineWidth=3.2,e.lineCap="round",e.beginPath(),e.moveTo(256,496),e.quadraticCurveTo(248,280,258,70),e.stroke(),[[254,415],[250,330],[252,245],[255,165],[258,92]].forEach(([a,c],h)=>{for(let f of[-1,1]){let u=-Math.PI/2+f*(.48+s()*.35),p=75+(4-h)*14+s()*25,g=a+Math.cos(u)*p,x=c+Math.sin(u)*p;e.strokeStyle="#475e2b",e.lineWidth=2,e.beginPath(),e.moveTo(a,c),e.lineTo(g,x),e.stroke();let d=4+Math.floor(s()*2);for(let m=0;m<d;m++){let M=.45+.55*(m/Math.max(1,d-1)),S=a+(g-a)*M,y=c+(x-c)*M,b=u+(m-(d-1)/2)*.34+(s()-.5)*.16;r(S,y,b,78+s()*48,10+s()*4.5)}}});for(let a=-2;a<=2;a++)r(258,74,-Math.PI/2+a*.32,86+s()*34,11);_p(e,512,512,5);let l=new ci(t);return l.colorSpace=He,l.flipY=!1,l.anisotropy=Wa,l.minFilter=Gn,l.needsUpdate=!0,l})(),U2=(()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,4,n,s,256*.5);r.addColorStop(0,"#a6ba66"),r.addColorStop(.12,"#648543"),r.addColorStop(.65,"#466a35"),r.addColorStop(.92,"#3a582b"),r.addColorStop(1,"#594e2c"),e.fillStyle=r,e.fillRect(0,0,256,256);for(let l=0;l<22;l++){let a=l/22*Math.PI*2;e.strokeStyle="rgba(165,192,108,0.42)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n,s);let c=n+Math.cos(a)*256*.33,h=s+Math.sin(a)*256*.33;e.lineTo(c,h),e.stroke(),e.lineWidth=1;for(let f of[-.14,.14])e.beginPath(),e.moveTo(c,h),e.lineTo(n+Math.cos(a+f)*256*.48,s+Math.sin(a+f)*256*.48),e.stroke()}let o=new ci(t);return o.colorSpace=He,o.anisotropy=Wa,o.needsUpdate=!0,o})(),F2=(()=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let l=(o+.5)/128*2-1,a=(r+.5)/128*2-1,c=Math.min(1,l*l+a*a),h=Math.pow(1-c,2.2),f=(r*128+o)*4;n.data[f]=10,n.data[f+1]=8,n.data[f+2]=6,n.data[f+3]=Math.round(h*255)}e.putImageData(n,0,0);let s=new ci(t);return s.needsUpdate=!0,s})(),vp={value:new H(-.4,.7,.5).normalize()},lp=(i,{rough:t=.94,env:e=.14,spec:n=.1,wind:s=.016,cut:r=.34,sss:o=.28}={})=>{let l=Ju(new Vo({map:i,alphaTest:r,roughness:t,metalness:0,specularIntensity:n,envMapIntensity:e,...hr}),{wind:s,head:"uniform vec3 uSunDir;",colour:`{
      vec3 vDir = normalize(-vViewPosition);
      vec3 sDir = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
      float trans = pow(clamp(dot(vDir, -sDir), 0.0, 1.0), 2.8) * ${o.toFixed(2)};
      diffuseColor.rgb *= (0.86 + 0.24 * (1.0 - vAt.y));
      diffuseColor.rgb += diffuseColor.rgb * vec3(1.15, 1.25, 0.45) * trans;
    }`}),a=l.onBeforeCompile;return l.onBeforeCompile=c=>{a(c),c.uniforms.uSunDir=vp},l},O2=new ne({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{tAO:{value:F2}},vertexShader:`attribute vec4 tint; varying vec2 vUv; varying float vStr;
    void main() { vUv = uv; vStr = tint.r * ${Yu}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tAO; varying vec2 vUv; varying float vStr;
    void main() { float a = texture2D(tAO, vUv).a * vStr; if (a < 0.005) discard; gl_FragColor = vec4(0.03, 0.025, 0.02, a); }`}),ps={lime:sh({bare:-.95,dirty:.75,under:[1.5,1.4,1.2],core:[.9,.86,.78]}),limeOld:sh({bare:-.1,dirty:1,under:[1.6,1.45,1.2],core:[.85,.8,.72]}),clay:sh({bare:-.05,dirty:.9,under:[1.9,1.5,1.05],core:[.95,.78,.58],soft:.25}),templeWall:sh({bare:-.35,dirty:.95,under:[1.45,1.32,1.15],core:[.82,.76,.7],soft:.16,skinName:"templeWall"}),brick:I2(),timber:Ri("timber",{skin:"timber",bump:1.1,arm:!Je}),bark:Ri("timber",{skin:"bark",bump:1.5,rough:.95}),redwood:Ri("timber",{skin:"redwood",bump:.95,rough:.68,arm:!Je}),board:Ri("board",{skin:"board",bump:.6}),stone:Ri("stone",{skin:"stone",bump:1.25,arm:!0}),mud:Ri("mud",{bump:1.1}),tile:Ri("tile",{skin:"tile",bump:.92,rough:.85}),lane:Ri("tile",{skin:"tile",bump:.9,rough:.86,colour:`{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${io.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }`}),bronze:Ri("stone",{skin:"bronze",bump:.65,rough:.46,metal:.72}),iron:Bn({color:2893603,roughness:.52,metalness:.65}),dark:Bn({color:460036,roughness:1}),paper:Bn({color:10653292,emissive:16751176,emissiveIntensity:0}),lamp:Bn({color:12888698,emissive:16749632,emissiveIntensity:0}),glow:Bn({color:14207144,emissive:16749634,emissiveIntensity:.25,roughness:.78},{glow:!0,colour:"{ float r = fract(vAt.x * 11.0); diffuseColor.rgb *= 0.82 + 0.25 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }"}),ember:Bn({color:6296072,emissive:16722438,emissiveIntensity:3.5,roughness:.6},{glow:!0}),grass:Bn({color:16777215,roughness:.84,envMapIntensity:.28,...hr},{wind:.055}),leaf:Bn({color:16777215,roughness:.78,envMapIntensity:.28,...hr},{wind:.04}),cypress:lp(L2,{rough:.96,env:.12,spec:.08,wind:.014,cut:.34,sss:.26}),bamboo:lp(N2,{rough:.86,env:.18,spec:.14,wind:.025,cut:.34,sss:.36}),bambooCulm:Bn({color:16777215,roughness:.42}),lotus:Bn({map:U2,roughness:.62,envMapIntensity:.35,...hr}),ao:O2,cloth:Bn({color:16777215,roughness:.94,...hr},{wind:.016,colour:Wu(260,.8)}),pot:Bn({color:16777215,roughness:.5},{colour:"diffuseColor.rgb *= vTint.rgb * 0.9;"}),straw:Bn({color:9797464,...hr},{colour:Wu(55,.45)}),mat:Bn({color:7299660,...hr},{colour:Wu(22,.4)}),dye:Bn({color:16777215,roughness:.08})},Mp=()=>Promise.all(xp);function Ku(i){let t=new Hn,e=(n,s,r,o)=>t.setAttribute(n,new bn(s.slice(0,i.k*r),r,o));return e("position",i.p,3),e("normal",i.n,4,!0),e("uv",i.t,2),e("tint",i.c,4,!0),t.setIndex(new bn(i.k>65535?new Uint32Array(i.f):new Uint16Array(i.f),1)),t.computeBoundingSphere(),t}var yp={value:new Ut(14473424)},Sp={value:.24};function bp(i,t,e,n,s,{alpha:r=1,speed:o=.14,lean:l=.65}={}){let a=new li,c=new ne({transparent:!0,depthWrite:!1,side:Qn,uniforms:{uTime:Va,spots:{value:rh},uCol:yp,uAlpha:Sp,uMul:{value:r},uSpeed:{value:o},uLean:{value:l}},vertexShader:`
      uniform float uTime, uSpeed, uLean;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        vUv = uv; vH = uv.y;
        vec3 p = position;
        float spread = 0.34 + 1.12 * pow(uv.y, 0.85);
        p.x *= spread;
        float bend = uv.y * uv.y;
        p.x += uLean * bend + sin(uTime * 0.85 + uv.y * 4.2) * 0.18 * bend;
        p.z += cos(uTime * 0.72 + uv.y * 3.6) * 0.14 * bend;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vV = -mv.xyz;
        vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D spots; uniform float uTime, uAlpha, uMul, uSpeed; uniform vec3 uCol;
      varying vec2 vUv; varying float vH; varying vec3 vN, vV;
      void main() {
        float t = uTime * uSpeed;
        float w = abs(vUv.x - 0.5) * 2.0;
        // Strict geometric border & top/bottom fade to EXACT zero before any noise distortion
        float hardMask = smoothstep(0.95, 0.38, w) * smoothstep(0.0, 0.12, vH) * smoothstep(0.98, 0.28, vH);
        if (hardMask < 0.002) discard;
        // Fade grazing-angle cards seamlessly so crossed planes never draw a vertical line
        float fres = pow(abs(dot(normalize(vN), normalize(vV))), 0.65);
        vec2 p = vec2((vUv.x - 0.5) * 1.4, vUv.y * 2.1 - t);
        vec2 warp = (texture2D(spots, p * 0.35 + vec2(0.11, -t * 0.25)).rg - 0.5) * 0.42;
        float n1 = texture2D(spots, p * 0.45 + warp).r;
        float n2 = texture2D(spots, p * 0.95 - warp * 0.7 + vec2(0.37, 0.2)).g;
        float billow = n1 * 0.62 + n2 * 0.38;
        float core = smoothstep(0.86, 0.05, w + (billow - 0.5) * 0.36);
        float wisp = smoothstep(0.36, 0.78, billow);
        float a = hardMask * core * core * fres * wisp * uAlpha * uMul;
        if (a < 0.005) discard;
        gl_FragColor = vec4(uCol * (0.88 + 0.24 * billow), a);
      }`});for(let h=0;h<3;h++){let f=new Kn(n,s,8,22);f.translate(0,s/2,0);let u=new Le(f,c);u.rotation.y=h*Math.PI/3,a.add(u)}return a.position.copy(qn(i,t,e)),Be.add(a),a}var cp=bp(0,-6.5,2.02,1.35,3.8,{alpha:.95,speed:.14,lean:.55}),hp=bp(.02,15.79,2.9,.32,1.65,{alpha:.62,speed:.12,lean:.18}),wp={value:new Ut(16773590)},Tp={value:.28},vT=(()=>{let i=Je?80:240,t=new Float32Array(i*3),e=new Float32Array(i),n=77,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296);for(let a=0;a<i;a++){let c=a<i*.35,h=c?(s()-.5)*16:(s()-.5)*32,f=c?9.5+s()*9.5:-20+s()*26,u=c?1.5+s()*4.2:.4+s()*6.5,p=qn(h,f,u);t.set([p.x,p.y,p.z],a*3),e[a]=s()*6.283}let r=new Hn;r.setAttribute("position",new bn(t,3)),r.setAttribute("aPhase",new bn(e,1));let o=new ne({transparent:!0,depthWrite:!1,blending:Zs,uniforms:{uTime:Va,uCol:wp,uAlpha:Tp},vertexShader:`
      attribute float aPhase; uniform float uTime; varying float vTwinkle;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 0.35 + aPhase) * 0.35;
        p.y += mod(uTime * 0.12 + aPhase, 3.0) * 0.25 - 0.35;
        p.z += cos(uTime * 0.28 + aPhase * 1.3) * 0.35;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(24.0 / max(-mv.z, 1.0), 1.5, 5.5);
        vTwinkle = 0.45 + 0.55 * sin(uTime * 1.4 + aPhase * 3.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uCol; uniform float uAlpha; varying float vTwinkle;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.15, d) * uAlpha * vTwinkle;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uCol, a);
      }`}),l=new Bo(r,o);return Be.add(l),l})(),ii=new Ys(16777215,1),$u=qn(0,-2,0);ii.castShadow=!0;ii.shadow.mapSize.setScalar(Je?2048:4096);Object.assign(ii.shadow.camera,{left:-36,right:36,top:34,bottom:-34,near:1,far:140});ii.shadow.bias=-3e-4;ii.shadow.normalBias=Je?.04:.025;ii.target.position.copy($u);Be.add(ii,ii.target);var go={day:{sky:"day",from:[-28,-32,42],sun:16773336,power:4.4,air:1,exposure:1.1,fog:[11845574,.0044],glow:.35,ember:2.2,lamp:0,paper:0,lamps:.5,turn:1.15,street:1.45,back:.85,bloom:.055,murk:[.045,.058,.042],smoke:[15130836,.22],dust:[16773848,.2],nightTint:0},evening:{sky:"evening",from:[-48,-16,16],sun:16752480,power:2.4,air:.72,exposure:1.04,fog:[8286322,.0085],glow:3.4,ember:4.5,lamp:2,paper:.14,lamps:7.2,turn:-.9,street:1.3,back:.72,bloom:.15,murk:[.022,.026,.024],smoke:[14467754,.26],dust:[16764832,.26],nightTint:0},night:{sky:"evening",from:[26,-34,34],sun:8103132,power:1.15,air:.24,exposure:.94,fog:[1186086,.0155],glow:4.2,ember:7.5,lamp:1.8,paper:.08,lamps:8.5,turn:2.2,street:.42,back:.1,bloom:.24,murk:[.008,.014,.02],smoke:[9086146,.3],dust:[9482966,.15],nightTint:1}};Ge&&(Object.assign(go.day,{power:6.2,exposure:1.04,inside:2.1,fog:[11845832,.0028],back:.95,air:1,street:1.05,gain:1.6,rays:55e-5,bloom:.06}),Object.assign(go.evening,{sun:16757368,power:3.2,inside:1.35,exposure:1.04,back:.42,air:.42,street:1,gain:.9,fog:[4999254,.0062],glow:1.8,lamp:1.6,lamps:8.5,rays:.004,bloom:.13}),Object.assign(go.night,{sun:8563940,power:1.35,inside:1.35,exposure:.96,back:.07,air:.18,street:.36,gain:.55,fog:[988706,.0135],glow:2.8,ember:8.5,lamps:9,rays:.0032,bloom:.24}));var Ha=[];function Zi(i,t,e,n=9,s=1,{color:r=16753752,shadow:o=!1,nightOnly:l=!1,hall:a=!1}={}){if(Ha.length>=(Je?4:9))return;let c=new Jo(r,0,n,1.55);c.position.copy(qn(i,t,e)),c.k=s,c.baseIntensity=0,c.nightOnly=l,c.hall=a,c.phase=Ha.length*1.9,Ge&&o&&(c.castShadow=!0,c.shadow.mapSize.setScalar(512),c.shadow.camera.near=.35,c.shadow.bias=-.004,c.shadow.normalBias=.03,c.shadow.radius=3),Be.add(c),Ha.push(c)}var k2={},Ep=new Zr(oe),B2=i=>k2[i]||=new Bc().loadAsync(`${gp}sky/${i}.bin`).then(t=>(t.mapping=Xr,{t,env:Ep.fromEquirectangular(t).texture})),Ap=new cs(Je?128:256,{type:ie}),up=new Oi(.1,220,Ap),ur,Xu;async function ju(i){ur=i;let t=go[i],[e,n]=await Promise.all([B2(t.sky),ep(i,Be)]);if(ur!==i)return;n?.(),xo&&(xo.amount=t.rays||0),po.value=t.gain||1,Be.background=e.t,Be.environment=e.env,Be.backgroundIntensity=t.back,Be.environmentIntensity=t.air,Be.backgroundRotation.y=Be.environmentRotation.y=t.turn,Be.fog=new No(...t.fog),ii.position.copy($u).add(qn(...t.from)),vp.value.copy(ii.position).sub($u).normalize(),ii.color.set(t.sun),ii.intensity=t.power,oe.toneMappingExposure=t.exposure,Cp.strength=t.bloom,ps.glow.emissiveIntensity=t.glow,ps.ember.emissiveIntensity=t.ember,ps.lamp.emissiveIntensity=t.lamp,ps.paper.emissiveIntensity=t.paper,yp.value.set(t.smoke[0]),Sp.value=t.smoke[1],wp.value.set(t.dust[0]),Tp.value=t.dust[1];for(let r of Ha){let o=i==="night"&&r.hall?.14:1;r.baseIntensity=r.nightOnly&&i==="day"?0:t.lamps*r.k*o,r.intensity=r.baseIntensity}$i.material.uniforms.murk.value.set(...t.murk),Pp.uniforms.uNight.value=t.nightTint,Xa(),up.position.copy(qn(0,-10,2.8));let s=oe.toneMapping;oe.toneMapping=Tn,$i.visible=!1,cp.visible=!1,hp.visible=!1,up.update(oe,Be),$i.visible=!0,cp.visible=!0,hp.visible=!0,oe.toneMapping=s,Xu?.dispose(),Xu=Ep.fromCubemap(Ap.texture),Be.environment=Xu.texture,Be.environmentIntensity=t.street,Be.environmentRotation.y=0}var Xa=()=>{oe.shadowMap.needsUpdate=!0},Qu=new ge(4,4,{type:ie,samples:0}),ds=new cn,Zu=new Zn(new H(0,1,0),1e3);oe.clippingPlanes=[Zu];var z2=fe.x1-fe.x0+.2,H2=fe.y1-fe.y0+.2,G2=(fe.y0+fe.y1)/2,$i=new Le(new Kn(z2,H2),new ne({uniforms:{...fn.clone(yt.fog),tMirror:{value:Qu.texture},at:{value:new Jt},uTime:Va,spots:{value:rh},murk:{value:new Ut}},fog:!0,vertexShader:"uniform mat4 at; varying vec4 vM; varying vec3 vW; varying float vFogDepth; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vM = at * w; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform sampler2D tMirror, spots; uniform float uTime; uniform vec3 murk, fogColor; uniform float fogDensity; varying vec4 vM; varying vec3 vW; varying float vFogDepth;
      vec2 slope(vec2 p) { return (texture2D(spots, p / 2.6 + vec2(uTime * 0.009, uTime * 0.003)).rg + texture2D(spots, p / 1.1 - vec2(uTime * 0.015, -uTime * 0.008)).ba - 1.0) + 0.4 * (texture2D(spots, p / 0.42 + uTime * 0.02).rb - 0.5); }
      void main() {
        vec3 v = normalize(cameraPosition - vW); float d = length(cameraPosition - vW);
        vec2 n = slope(vW.xz) * mix(0.055, 0.022, smoothstep(3.0, 26.0, d));
        vec3 N = normalize(vec3(n.x, 1.0, n.y));
        float f = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(N, v)), 4.0);
        vec2 q = vM.xy / vM.w + n * vec2(0.32, 0.7) / (1.0 + d * 0.12);
        vec3 m = min(texture2D(tMirror, q).rgb, vec3(5.5));
        vec3 c = mix(murk * (1.0 + 0.45 * (texture2D(spots, vW.xz / 4.5).r - 0.5)) * 1.55, m, clamp(f * 1.18 + 0.16, 0.0, 1.0));
        gl_FragColor = vec4(mix(c, fogColor, 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth)), 1.0);
      }`}));$i.rotation.x=-Math.PI/2;$i.position.copy(qn(0,G2,Ei));Be.add($i);var fr={mirror:1,frame:0};function V2(){if(Ve.position.y<Ei)return;Ve.updateMatrixWorld();let i=Ve.matrixWorld.elements,t=2*Ei;ds.position.set(i[12],t-i[13],i[14]),ds.up.set(i[4],-i[5],i[6]),ds.lookAt(i[12]-i[8],t-(i[13]-i[9]),i[14]-i[10]),ds.projectionMatrix.copy(Ve.projectionMatrix),ds.projectionMatrixInverse.copy(Ve.projectionMatrixInverse),ds.updateMatrixWorld(),$i.material.uniforms.at.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(ds.projectionMatrix).multiply(ds.matrixWorldInverse);let e=oe.toneMapping;$i.visible=!1,Zu.constant=-Ei,oe.toneMapping=Tn,oe.setRenderTarget(Qu),oe.clear(),Ba.value=0,oe.render(Be,ds),Ba.value=1,oe.setRenderTarget(null),oe.toneMapping=e,Zu.constant=1e3,$i.visible=!0}var W2=new un(qn(fe.x0-.5,fe.y1+.5,Ei-.1),qn(fe.x1+.5,fe.y0-.5,Ei+.1)),fp=new Ui,X2=new Jt,ms=new Hc(oe,new ge(4,4,{type:ie,samples:Je?2:4}));ms.addPass(new Gc(Be,Ve));var Ci=new ya(Be,Ve,4,4);Ci.updateGtaoMaterial({radius:.34,distanceExponent:1.5,thickness:.65,scale:1,samples:10});Ci.blendIntensity=.78;Ci.enabled=!Je;var q2=Ci._overrideVisibility.bind(Ci);Ci._overrideVisibility=()=>{q2(),Be.traverse(i=>{i.isMesh&&i.visible&&(i.material?.transparent||i.material?.alphaTest>0)&&(i.visible=!1,Ci._visibilityCache.push(i))})};ms.addPass(Ci);var xo=Ge?new Oa(Ve,ii,()=>Ci.normalRenderTarget.depthTexture):null;xo&&ms.addPass(xo);var Rp=()=>ip(oe,Be,$i),Cp=new Qr(new It(4,4),.1,.6,1.45);ms.addPass(Cp);ms.addPass(new Xc);var Pp=new jr({uniforms:{tDiffuse:{value:null},uNight:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uNight; varying vec2 v;
    float r(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, v);
      vec2 q = v - .5;
      c.rgb *= 1. - dot(q, q) * mix(.30, .48, uNight);
      float g = dot(c.rgb, vec3(.2126, .7152, .0722));
      c.rgb = mix(vec3(g), c.rgb, mix(1.13, 0.96, uNight));
      c.rgb = mix(c.rgb, c.rgb * vec3(0.86, 0.94, 1.12), uNight * 0.25 * (1.0 - smoothstep(0.35, 0.85, g)));
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3. - 2. * c.rgb), .40);
      c.rgb += (r(gl_FragCoord.xy) - .5) * .014;
      gl_FragColor = c;
    }`});ms.addPass(Pp);var dr=Math.min(devicePixelRatio,Je?1.5:2);function oh(){let i=innerWidth,t=innerHeight,e=Je?.4:Ge?.85:.6;oe.setPixelRatio(dr),oe.setSize(i,t),ms.setPixelRatio(dr),ms.setSize(i,t),Qu.setSize(Math.round(i*dr*e),Math.round(t*dr*e)),Ve.aspect=i/t,Ve.fov=i>t?62:74,Ve.updateProjectionMatrix()}addEventListener("resize",oh);var qu=0;function Ip(i,t){if(Va.value=i,ur&&ur!=="day"){for(let e of Ha)if(e.baseIntensity>0){let n=1+.06*Math.sin(i*5.7+e.phase)+.04*Math.sin(i*11.3+e.phase*2.1);e.intensity=e.baseIntensity*n}}Ge&&ur&&(qu+=(np(Ve.position)-qu)*(Ga?1:.04),oe.toneMappingExposure=go[ur].exposure*(1+((go[ur].inside||1)-1)*qu)),oe.info.reset(),Ve.updateMatrixWorld(),fp.setFromProjectionMatrix(X2.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse)),fr.mirror&&fr.frame++%fr.mirror===0&&fp.intersectsBox(W2)&&(t(!0),V2(),t(!1)),ms.render()}var dp=0;function Dp(){return dp++,xo?.enabled?xo.enabled=!1:Ci.enabled?Ci.enabled=!1:fr.mirror<2?fr.mirror=2:dr>.8?(dr=Math.max(.8,dr*.82),oh()):fr.mirror=Math.min(4,fr.mirror+1),dp}var ah=(i,t,e)=>({x:i,y:7,side:"north",seed:e,spec:t}),lh=(i,t,e)=>({x:i,y:-7,side:"south",seed:e,spec:t}),yT={pawnshop:ah(-20.3,{ground:["window","gate","blank","window"],upper:["window","window","window","window"],wall:"brick",gable:"step5",ridge:"fine",foot:.6,depth:9,tile:.68,wood:"dark",lattice:"steps",age:.1,sign:["coin",4.6,3.2]},11),tea:ah(-11.2,{ground:["shop","leaves","shop"],upper:["balcony","balcony","balcony"],wall:"lime",wood:"red",leafs:"dark",jut:0,lit:!0,trade:"jars",ridge:"fine",lattice:"long",age:.3,sign:["gourd",.1,3]},12),inn:ah(-4,{ground:[],inn:!0,upper:["band","band","balcony","balcony","balcony","band","band"],wood:"dark",leafs:"plain",lit:!0,jut:.55,ridge:"fine",lattice:"grid",age:.2,depth:9,slope:.6},13),cloth:ah(17.5,{ground:["shop","boards"],upper:["shutters","window"],tone:"cream",gable:"round",trade:"cloth",pent:!0,age:.4,leafs:"green",sign:["flag",2.1,3]},14),paper:lh(-20,{ground:["shop","leaves","boards"],upper:null,wall:"lime",tone:"rose",trade:"lanterns",gable:"step3",wood:"plain",age:.4,lattice:"grid",lit:!0,sign:["lanterns",2.4,2.9]},21),narrow:lh(-13.2,{ground:["door","window"],upper:["shutters","window"],wall:"limeOld",gable:"step5",pent:!0,age:.7,leafs:"blue"},22),basket:lh(-8.3,{ground:["shop","hatch","door"],upper:["planks","shutters","planks"],wall:"clay",wallUp:"board",tone:"ochre",wood:"grey",trade:"baskets",jut:.4,age:.95,sag:.14,slope:.5,plankGable:!0},23),last:lh(19.4,{ground:["boards","bars"],upper:null,wall:"clay",tone:"ochre",wood:"grey",age:1,sag:.16,slope:.5,plankGable:!0,depth:7},24)};var Pn=(i,t)=>t[Math.floor(i()*t.length)];function Lp(i,t){let e=Pn(i,["poor","middle","middle","rich"]),n={poor:Pn(i,["clay","limeOld"]),middle:Pn(i,["lime","limeOld"]),rich:Pn(i,["brick","lime"])}[e],s=e==="poor"?i()<.4:i()<.85,r=Pn(i,["shop","leaves","boards","hatch"]),o={poor:["door","bars","boards","hatch"],middle:["shop","door","window","boards","leaves"],rich:["window","gate","window","leaves"]}[e],l=Array.from({length:t},()=>Pn(i,o));e!=="rich"&&(l[Math.floor(i()*t)]=r),l.some(f=>["door","gate","shop","leaves","boards"].includes(f))||(l[0]="door");let a={poor:["planks","shutters","blank"],middle:["window","shutters","band","window"],rich:["window","window","window"]}[e],c=e!=="poor"&&i()<.35&&n!=="brick"?Pn(i,["balcony","band"]):null,h={poor:"timber",middle:Pn(i,["timber","timber","step3","round"]),rich:Pn(i,["step5","round","step5"])}[e];return{ground:l,upper:s?l.map(()=>c||Pn(i,a)):null,wall:n,wallUp:n==="clay"?"limeOld":n,tone:Pn(i,{poor:["ochre","grey","cream"],middle:["white","cream","rose","blue","ochre"],rich:["white","white","cream"]}[e]),wood:Pn(i,{poor:["grey","plain"],middle:["plain","dark","red"],rich:["dark","red"]}[e]),leafs:Pn(i,[null,null,"green","blue","dark"]),lattice:Pn(i,["steps","grid","long"]),gable:h,ridge:e==="rich"||i()<.4?"fine":"plain",foot:e==="rich"?.6:.3,age:{poor:.95,middle:.45,rich:.1}[e],sag:e==="poor"?.14:.05,slope:.48+.14*i(),pent:s&&!c&&e!=="rich"&&i()<.5,jut:s&&!c&&h==="timber"&&i()<.4?.45:0,plankGable:e==="poor"&&i()<.6,lit:i()<.5,trade:Pn(i,["jars","cloth","baskets","lanterns"]),tile:.68+.16*i(),sign:i()<.7?[Pn(i,["gourd","flag","lanterns"]),.15,s?3:2.8]:null}}var Np=S0(),Y2=new Set(["mud","dye","ember","ao"]),Ns=[],tf={ms:0};function Up(i){let t=new li;t.tri=0;for(let[e,n]of Object.entries(i.shapes)){if(!n.f.length)continue;let s=ps[e];if(!s)continue;let r=new Le(Ku(n),s);r.castShadow=!Y2.has(e),r.receiveShadow=e!=="ember"&&e!=="ao",e==="ao"&&(r.renderOrder=2),r.name=e,t.add(r),t.tri+=n.f.length/3}for(let[e,n]of Object.entries(i.tiles)){if(!n.length)continue;let s=Ku(Np[e]),r=new ko(s,ps.tile,n.length),o=new Uint8Array(n.length*4),l=new Jt;n.forEach(({m:a,c,n:h},f)=>{l.set(a[0],a[3],a[6],a[9],a[1],a[4],a[7],a[10],a[2],a[5],a[8],a[11],0,0,0,1),r.setMatrixAt(f,l),o.set([c[0]*160,c[1]*160,c[2]*160,Lu([a[9],a[10],a[11]+.04],h)*255].map(u=>Math.min(255,u)),f*4)}),s.setAttribute("own",new Xs(o,4,!0)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),t.add(r),t.tri+=Np[e].f.length/3*n.length}return t}var ch=i=>{i&&(_o.remove(i),i.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}))};function $2(i){ch(i.near),ch(i.far),i.far=Up(qc(!1,i.seed,i.make)),i.near=i.back?null:Up(qc(!0,i.seed,i.make)),_o.add(i.far),i.near&&(_o.add(i.near),i.near.visible=!1)}var Z2=[[-28,-40,2,4,201],[-19,-40,2,4,202],[-10,-40,2,3,203],[4,-40,2,4,204],[13,-40,2,4,205],[22,-40,2,4,206],[-29,-24,1,4,211],[-29,-14,1,4,212],[-29,-4,1,4,213],[-29,6,1,4,214],[-29,16,1,4,215],[-29,26,1,3,216],[-41,-22,1,4,231],[-41,-11,1,4,232],[-41,0,1,4,233],[-41,11,1,4,234],[-41,22,1,4,235],[-24,28,0,4,221],[-14,28,0,4,222],[-4,28,0,4,223],[6,28,0,4,224],[16,28,0,4,225],[24,28,0,3,226],[-20,40,0,4,241],[-9,40,0,4,242],[2,40,0,4,243],[13,40,0,4,244]];function J2(){let i=[],t=(n,s,r,o,l={})=>i.push({name:n,box:s,seed:r,make:o,...l});t("mainHall",[-12,3,12,22],101,()=>B0()),t("mountainGate",[-9,-30,9,-20],102,()=>ut([0,-26.5],{},()=>N0())),t("bellPavilion",[-17.5,-12,-10.5,-5],103,()=>O0(-13.8,-8.5)),t("drumPavilion",[10.5,-12,17.5,-5],104,()=>k0(13.8,-8.5)),t("westGallery",[-25.5,-22,-19.5,6.5],105,()=>ut([-20.6,-21],{quarter:1},()=>Fu(26.5,10))),t("eastGallery",[19.5,-22,25.5,6.5],106,()=>ut([20.6,5.5],{quarter:-1},()=>Fu(26.5,10))),t("basin",[-6.5,-18,6.5,-12],110,()=>L0()),t("burner",[-2,-8.5,2,-4.5],111,()=>U0(0,-6.5)),t("cypressW",[-12,-5,-4,3],112,()=>ut([-8.4,-1.2],{},()=>oo(8.4,31))),t("cypressE",[4,-5,12,3],113,()=>ut([8.4,-1.2],{},()=>oo(7.9,53))),t("courtyardProps",[-20,-22,20,5.5],114,()=>{Jc(-5.2,4.3,0),Jc(5.2,4.3,0),Kc(-7.2,-10.8,0,{angle:-.25}),Kc(7.2,-10.8,0,{angle:.25}),ao(-3.2,-9.8,0,{lit:!0}),ao(3.2,-9.8,0,{lit:!0}),ao(-3.5,1.8,0,{lit:!0}),ao(3.5,1.8,0,{lit:!0}),jc(-18.2,-14.5,0,1.4),jc(18.2,-14.5,0,1.4),th(-19.4,2.2,1.3,1),th(19.4,2.2,1.3,2)}),t("gardenW",[-26,5.5,-11.5,25],115,()=>{Yi(-25.2,-12,5.6,24.4,{long:1.1,wide:.62,tint:.88}),ut([-18.2,11.8],{},()=>oo(7.2,71)),ut([-23.2,8.8],{},()=>qi(5.4,11)),ut([-23.4,14.5],{},()=>qi(5.8,12)),ut([-22.8,20.6],{},()=>qi(5.2,13)),ut([-16.4,22.8],{},()=>qi(5,14))}),t("gardenE",[11.5,5.5,26,25],116,()=>{Yi(12,25.2,5.6,24.4,{long:1.1,wide:.62,tint:.88}),ut([18.2,11.8],{},()=>oo(7,83)),ut([23.2,8.8],{},()=>qi(5.4,21)),ut([23.4,14.5],{},()=>qi(5.8,22)),ut([22.8,20.6],{},()=>qi(5.2,23)),ut([16.4,22.8],{},()=>qi(5,24))});let e=[[-2.6,2.6,3.1,6.2],[-9,-6.4,3.1,6.2],[6.4,9,3.1,6.2]];return t("paveSouth",[-21,-24,21,-11],120,()=>{Da(-20.6,20.6,-23.6,fe.y0-.05),Da(-20.6,20.6,fe.y1+.05,-11),Yi(-20.6,fe.x0-.05,fe.y0-.05,fe.y1+.05,{long:1.15,wide:.62,tint:.94}),Yi(fe.x1+.05,20.6,fe.y0-.05,fe.y1+.05,{long:1.15,wide:.62,tint:.94})}),t("paveNorth",[-21,-11,21,6.2],121,()=>{Da(-20.6,20.6,-11,6.1,{holes:e}),Yi(-12.2,12.2,21.6,24.4,{long:1.1,wide:.62,tint:.86})}),t("pavePlaza",[-26,-37,26,-25],122,()=>{Da(-25,25,-36,-25.2),Qc(-5.8,-31.2,1),Qc(5.8,-31.2,1)}),t("wallsSouth",[-27,-28,27,-25],130,()=>{ut([-25.6,-26.7],{},()=>co(17.8,3.6,{shift:1})),ut([7.8,-26.7],{},()=>co(17.8,3.6,{shift:17}))}),t("wallsSides",[-26,-27,26,26],131,()=>{ut([-25.6,24.8],{},()=>co(51.2,3.8,{shift:33})),ut([-25.6,24.8],{quarter:-1},()=>co(51.5,3.6,{shift:49})),ut([25.6,-26.7],{quarter:1},()=>co(51.5,3.6,{shift:67}))}),t("cityWall",[30,-68,46,64],140,()=>z0()),t("cornerHouseW",[-28,-35,-18,-26],150,()=>{ut([-25.6,-27.2],{},()=>Zc({ground:["shop","leaves","boards"],upper:["window","balcony","window"],wall:"lime",wood:"dark",leafs:"green",gable:"step5",ridge:"fine",trade:"lanterns",lit:!0,age:.35},150))}),t("cornerHouseE",[18,-35,28,-26],151,()=>{ut([19.4,-27.2],{},()=>Zc({ground:["door","window","shop"],upper:["shutters","window","shutters"],wall:"limeOld",tone:"cream",wood:"plain",gable:"round",ridge:"plain",trade:"jars",lit:!0,age:.55},151))}),Z2.forEach(([n,s,r,o,l])=>{t(`town${l}`,[n-4,s-4,n+10,s+10],l,()=>{let a=l*7919,c=()=>(a=Math.imul(a^a>>>15,739982445)+695872825|0,((a^a>>>13)>>>0)/4294967296);c();let h=Lp(c,o),f=T0(h);ut(r===2?[n+f,s]:[n,s],{quarter:r},()=>Zc(h,l))},{back:!0})}),t("earthApron",[-80,-80,80,80],190,()=>{lo(-68,-20.2,-68,64,-.08,.72),lo(20.2,42,-68,64,-.08,.72),lo(-20.4,20.4,6,64,-.08,.72),lo(-20.4,20.4,-68,-23.4,-.08,.72)},{back:!0}),i}async function Fp(i,t){let e=performance.now(),n=J2();y0();for(let s of n)qc(!1,s.seed,s.make);for(let[s,r]of n.entries()){let o=Ns.find(l=>l.name===r.name);o&&(ch(o.near),ch(o.far),Ns.splice(Ns.indexOf(o),1)),$2(r),Ns.push(r),i?.(s+1,n.length),await t?.()}tf.ms=performance.now()-e,Xa()}var ef=Je?18:Ge?54:32,nf=i=>{ef=i},Op=()=>ef;function kp(i,t,e){for(let n of Ns){if(!n.near)continue;let[s,r,o,l]=n.box,a=Math.hypot(Math.max(s-i,0,i-o),Math.max(r-t,0,t-l),Math.max(0,e-12)),c=n.close;n.close=a<ef+(c?2:0),n.near.visible=n.close,n.far.visible=!n.close}}var vo=i=>{for(let t of Ns)t.near&&(t.near.visible=!i&&t.close,t.far.visible=i||!t.close)};var pn=i=>document.getElementById(i),rf=(i,t,e)=>Math.min(e,Math.max(t,i)),Wt={x:0,y:-15.5,z:.78,a:0,look:.08,over:null},Bp=1.62,Gp=0,K2=[[-24,-35.5,24,-29.2],[-1.7,-29.6,1.7,-22.5],[-19.8,-23,19.8,3.2],[-23.2,-20.6,-19.8,5.2],[19.8,-20.6,23.2,5.2],[-2.35,3,-.72,6.4],[.72,3,2.35,6.4],[-8.7,3,-6.7,6.4],[6.7,3,8.7,6.4],[-11.4,6.3,11.4,8.2],[-1.95,7.8,1.95,9],[-8.6,8.8,8.6,19.6]],j2=[[fe.x0-.35,fe.y0-.35,-1.48,fe.y1+.35],[1.48,fe.y0-.35,fe.x1+.35,fe.y1+.35],[-1.55,-8.05,1.55,-4.95],[-10.1,-2.9,-6.7,.5],[6.7,-2.9,10.1,.5],[-6,3.5,-4.4,5.1],[4.4,3.5,6,5.1],[-16.8,-11.5,-10.8,-5.5],[10.8,-11.5,16.8,-5.5],[-2.1,15.1,2.1,16.5],[-2.6,17,2.6,19.6]],zp=(i,t,e)=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3],fh=(i,t)=>K2.some(e=>zp(e,i,t))&&!j2.some(e=>zp(e,i,t)),Vp=(i,t)=>Math.abs(i)<1.6&&t>fe.y0-1.2&&t<fe.y1+1.2?Ia(t):t>3.1&&t<21.6?D0(i,t):Math.abs(i)>20.1&&t>-21.5&&t<6?.22:0;function Wp(i,t,e){let n=Math.sin(Wt.a),s=Math.cos(Wt.a),r=(n*t+s*i)*e,o=(s*t-n*i)*e;fh(Wt.x+r,Wt.y+o)?(Wt.x+=r,Wt.y+=o):fh(Wt.x+r,Wt.y)?Wt.x+=r:fh(Wt.x,Wt.y+o)&&(Wt.y+=o)}var dh=[["Forecourt",-4.2,-19,.2,.08],["Bridge",0,-15,0,.09],["Incense Burner",-3.6,-11,.36,.08],["Cypress Close-up",-4.5,-4.5,-.62,.06],["Main Hall",0,1,0,.14],["Inside Hall",0,9.6,0,.02],["Altar & Judges",-4.2,11.4,.56,.03],["Spirit Ramp",-2.6,2.6,.58,-.08],["Bell Pavilion",-6.2,-13.2,-.72,.18],["Drum & Gate",6.2,-13.2,.72,.18],["Mountain Gate",0,-33.5,0,.12],["West Gallery",-21.9,-13.8,-.14,.04],["East Gallery",21.9,-13.8,.14,.04],["From above",null]];function ph(i){let[t,e,n,s,r]=i;e===null?Wt.over={a:.56,r:44,h:.64}:(Object.assign(Wt,{x:e,y:n,a:s,look:r,over:null}),Wt.z=Vp(e,n));for(let o of pn("places").children)o.setAttribute("aria-pressed",o.textContent===t)}for(let i of dh){let t=document.createElement("button");t.textContent=i[0],t.onclick=()=>{ph(i),lf()},pn("places").append(t)}var pr={},si={id:null,x:0,y:0},gs={id:null},Hp=!1,lf=()=>{Hp||(Hp=!0,pn("hint").style.opacity=0)};addEventListener("keydown",i=>{(i.target.tagName!=="BUTTON"||!["Space","Enter"].includes(i.code))&&(pr[i.code]=!0),i.code.startsWith("Arrow")&&i.preventDefault()});addEventListener("keyup",i=>{pr[i.code]=!1});addEventListener("blur",()=>{for(let i in pr)pr[i]=!1});var qa=oe.domElement;qa.addEventListener("pointerdown",i=>{qa.setPointerCapture(i.pointerId),i.pointerType!=="mouse"&&i.clientX<innerWidth*.45&&si.id===null&&!Wt.over?(Object.assign(si,{id:i.pointerId,x0:i.clientX,y0:i.clientY,x:0,y:0}),pn("stick").hidden=!1,pn("stick").style.transform=`translate(${i.clientX-48}px,${i.clientY-48}px)`):gs.id===null&&Object.assign(gs,{id:i.pointerId,x:i.clientX,y:i.clientY})});qa.addEventListener("pointermove",i=>{if(i.pointerId===si.id){let t=(i.clientX-si.x0)/44,e=(i.clientY-si.y0)/44,n=Math.max(1,Math.hypot(t,e));si.x=t/n,si.y=e/n,pn("knob").style.transform=`translate(${si.x*34}px,${si.y*34}px)`,lf()}else if(i.pointerId===gs.id){let t=i.clientX-gs.x,e=i.clientY-gs.y,n=2.6/Math.min(innerWidth,900);Wt.over?(Wt.over.a-=t*n,Wt.over.h=rf(Wt.over.h+e*n,.18,1.42)):(Wt.a-=t*n,Wt.look=rf(Wt.look+e*n,-1.2,1.2)),gs.x=i.clientX,gs.y=i.clientY}});for(let i of["pointerup","pointercancel"])qa.addEventListener(i,t=>{t.pointerId===si.id&&(Object.assign(si,{id:null,x:0,y:0}),pn("stick").hidden=!0,pn("knob").style.transform=""),t.pointerId===gs.id&&(gs.id=null)});qa.addEventListener("wheel",i=>{Wt.over&&(Wt.over.r=rf(Wt.over.r+i.deltaY*.025,16,75))},{passive:!0});function Xp(i){Gp+=i;let t=(r,o)=>pr[r]||pr[o]?1:0,e=t("KeyD","KeyE")-t("KeyA","KeyQ")+si.x,n=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-si.y;Wt.a+=(t("ArrowRight")-t("ArrowLeft"))*i*1.6;let s=Math.hypot(e,n);if(s>1&&(e/=s,n/=s),s>.05){Wt.over&&ph(dh[0]);let r=(pr.ShiftLeft?5:2.8)*i;for(let o=0;o<4;o++)Wp(e,n,r/4);for(let o of pn("places").children)o.setAttribute("aria-pressed",!1);lf()}Wt.z+=(Vp(Wt.x,Wt.y)-Wt.z)*Math.min(1,i*9),of()}function of(){if(Wt.over){let{a:t,r:e,h:n}=Wt.over;Ve.position.copy(qn(-e*Math.sin(t)*Math.cos(n),-4-e*Math.cos(t)*Math.cos(n),2+e*Math.sin(n))),Ve.lookAt(qn(0,-2,2.5))}else Ve.position.copy(qn(Wt.x,Wt.y,Wt.z+Bp)),Ve.lookAt(qn(Wt.x+Math.sin(Wt.a)*Math.cos(Wt.look),Wt.y+Math.cos(Wt.a)*Math.cos(Wt.look),Wt.z+Bp+Math.sin(Wt.look)));let i=Ve.position;kp(i.x,-i.z,i.y)}var qp=()=>Ip(Gp,vo),af=0,hh=0,sf=0,Q2=0,uh=0;function Yp(i){requestAnimationFrame(Yp);let t=Math.min(.1,(i-af)/1e3);if(af=i,!document.hidden&&(Xp(t),qp(),hh+=t,sf++,hh>1.5)){let e=sf/hh;pn("count").textContent=`${Math.round(e)} pictures a second`,hh=sf=0,Q2++>1&&(uh=e<27?uh+1:0,uh>1&&(uh=0,Dp()%2===0&&nf(Math.max(10,Op()*.78))))}}var tM=()=>new Promise(i=>Ga?i():setTimeout(i)),$p=async i=>{for(let t of document.querySelectorAll("[data-mood]"))t.setAttribute("aria-pressed",t.dataset.mood===i);vo(!0),await ju(i),vo(!1)};for(let i of document.querySelectorAll("[data-mood]"))i.onclick=()=>$p(i.dataset.mood);pn("why").hidden=Ge;pn("why").textContent=Je?"Pass 1+ surfaces are for computers; phones show the lighter build.":"Ended with ?plain, so Pass 1+ surfaces are off.";if(Ge){let i=pn("pass");i.hidden=!1,i.onclick=()=>{fs.value=1-fs.value,i.textContent=`Pass 1+: ${fs.value?"on":"off"}`,i.setAttribute("aria-pressed",!!fs.value)}}(async()=>{oh(),ph(dh[0]),await Promise.all([Mp(),Fp((i,t)=>{pn("say").textContent=`Building Temple of the City God, ${Math.round(i/t*100)} %`},tM)]),of(),Zi(-4.2,6.8,sr+4,12,1.35,{shadow:!0}),Zi(4.2,6.8,sr+4,12,1.35,{shadow:!0}),Zi(0,15.6,sr+2.4,11,1.25,{color:16747068,hall:!0}),Zi(0,-6.5,1.85,8.5,.95,{color:16739116,shadow:!0}),Zi(-17.8,-8.5,2.9,10,.95),Zi(17.8,-8.5,2.9,10,.95),Zi(0,-21.2,3.9,11,1.15),Zi(-3.2,-9.8,1.6,7.5,.55),Zi(3.2,-9.8,1.6,7.5,.55),vo(!0),await ju("day"),vo(!1),pn("hint").textContent=Je?"Left side: walk. Right side: look around.":"W A S D to walk, drag to look around.",window.trial={ready:!0,step:Xp,draw:qp,go:i=>ph(dh.find(t=>t[0]===i)),me:Wt,eye:of,mood:$p,parts:Ns,facts:tf,free:fh,info:()=>({tri:oe.info.render.triangles,calls:oe.info.render.calls,geo:oe.info.memory}),three:oe,camera:Ve,M:ps,setReach:nf,shade:Xa,walk:Wp,work:Rp,pass:fs},pn("wait").hidden=!0,Ga||requestAnimationFrame(i=>{af=i,Yp(i)})})().catch(i=>{pn("say").textContent=`This did not load: ${i.message}`,console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
