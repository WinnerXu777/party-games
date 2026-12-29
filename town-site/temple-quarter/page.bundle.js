(()=>{var N0=globalThis.fetch.bind(globalThis);function _m(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}globalThis.fetch=async(i,t)=>{let e=i instanceof Request?i.url:String(i);if(!/\.bin(\.gz)?$/.test(e))return N0(i,t);let n=await N0(e+".txt",t);return n.ok?new Response(_m((await n.text()).trim())):n};var uf=0,su=1,ff=2;var sr=1,df=2,Jr=3,Fs=0,kn=1,$n=2,un=0,Kr=1,rr=2,ru=3,ou=4,nc=5;var pi=100,pf=101,mf=102,gf=103,xf=104,or=200,vf=201,_f=202,Mf=203,au=204,lu=205,la=206,yf=207,ca=208,Sf=209,bf=210,wf=211,Tf=212,Ef=213,Af=214,Cl=0,Pl=1,Il=2,zr=3,Dl=4,Ll=5,Nl=6,Ul=7,cu=0,Rf=1,Cf=2,Pn=0,ha=1,ua=2,fa=3,da=4,pa=5,ar=6,ma=7;var hu=300,lr=301,jr=302,Qr=303,ic=304,cn=1e3,fi=1001,Fl=1002,Fe=1003,Pf=1004;var ga=1005;var ue=1006,sc=1007;var Zn=1008;var In=1009,uu=1010,fu=1011,to=1012,rc=1013,Ti=1014,fn=1015,re=1016,oc=1017,ac=1018,ps=1020,du=35902,pu=35899,mu=1021,gu=1022,Bn=1023,us=1026,Ei=1027,lc=1028,cc=1029,Os=1030,hc=1031;var uc=1033,xa=33776,va=33777,_a=33778,Ma=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,vc=37496,_c=37488,Mc=37489,ya=37490,yc=37491,Sc=37808,bc=37809,wc=37810,Tc=37811,Ec=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Dc=37818,Lc=37819,Nc=37820,Uc=37821,Fc=36492,Oc=36494,kc=36495,Bc=36283,zc=36284,Sa=36285,Hc=36286;var Bo=2300,Ol=2301,Al=2302,$h=2303,Zh=2400,Jh=2401,Kh=2402;var If=3200;var ba=0,Df=1,si="",Pe="srgb",Qs="srgb-linear",zo="linear",fe="srgb";var Rl=7680;var Lf=519,Nf=512,Uf=513,Ff=514,xu=515,Of=516,kf=517,vu=518,_u=519,Bf=35044;var Mu="300 es",di=2e3,Hr=2001;function Mm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=Gr("canvas");return i.style.display="block",i}var U0={},Vr=null;function yu(...i){let t="THREE."+i.shift();Vr?Vr("log",t,...i):console.log(t,...i)}function Hf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Hf(i);let t="THREE."+i.shift();if(Vr)Vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Hf(i);let t="THREE."+i.shift();if(Vr)Vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function js(...i){let t=i.join(" ");t in U0||(U0[t]=!0,Bt(...i))}function Gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vf={[Cl]:Cl,[Il]:Nl,[Dl]:Dl,[zr]:Ll,[Pl]:Pl,[Nl]:Il,[Ul]:Ul,[Ll]:zr},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],F0=1234567,Oo=Math.PI/180,Wr=180/Math.PI;function eo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Su(i,t){return(i%t+t)%t}function Sm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bm(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function wm(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function Tm(i,t=1){return t-Math.abs(Su(i,t*2)-t)}function Em(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cm(i,t){return i+Math.random()*(t-i)}function Pm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(F0=i);let t=F0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dm(i){return i*Oo}function Lm(i){return i*Wr}function Nm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*d,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*d,l*c);break;case"ZXZ":i.set(a*d,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*g,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*g,l*c);break;case"ZYZ":i.set(a*g,a*p,l*h,l*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,t){if(t.constructor===Float32Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xf(i,t){if(t.constructor===Float32Array)return i;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gc={DEG2RAD:Oo,RAD2DEG:Wr,generateUUID:eo,clamp:Qt,euclideanModulo:Su,mapLinear:Sm,inverseLerp:bm,lerp:ko,damp:wm,pingpong:Tm,smoothstep:Em,smootherstep:Am,randInt:Rm,randFloat:Cm,randFloatSpread:Pm,seededRandom:Im,degToRad:Dm,radToDeg:Lm,isPowerOfTwo:Nm,ceilPowerOfTwo:Um,floorPowerOfTwo:bu,setQuaternionFromProperEuler:Fm,normalize:Xf,denormalize:Wf},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||a!==f||c!==p||h!==g){let u=a*f+c*p+h*g+d*v;u<0&&(f=-f,p=-p,g=-g,v=-v,u=-u);let m=1-l;if(u<.9995){let _=Math.acos(u),S=Math.sin(_);m=Math.sin(m*_)/S,l=Math.sin(l*_)/S,a=a*m+f*l,c=c*m+p*l,h=h*m+g*l,d=d*m+v*l}else{a=a*m+f*l,c=c*m+p*l,h=h*m+g*l,d=d*m+v*l;let _=1/Math.sqrt(a*a+c*c+h*h+d*d);a*=_,c*=_,h*=_,d*=_}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=l*g+h*d+a*p-c*f,t[e+1]=a*g+h*f+c*d-l*p,t[e+2]=c*g+h*p+l*f-a*d,t[e+3]=h*g-l*d-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),f=a(n/2),p=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],d=e[10],f=n+l+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>d){let p=2*Math.sqrt(1+n-l-d);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>d){let p=2*Math.sqrt(1+l-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+d-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(O0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(O0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),d=2*(r*n-o*e);return this.x=e+a*c+o*d-l*h,this.y=n+a*h+l*c-r*d,this.z=s+a*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new H,O0=new Fi,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],u=s[3],m=s[6],_=s[1],S=s[4],y=s[7],T=s[2],w=s[5],x=s[8];return r[0]=o*v+l*_+a*T,r[3]=o*u+l*S+a*w,r[6]=o*m+l*y+a*x,r[1]=c*v+h*_+d*T,r[4]=c*u+h*S+d*w,r[7]=c*m+h*y+d*x,r[2]=f*v+p*_+g*T,r[5]=f*u+p*S+g*w,r[8]=f*m+p*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],d=h*o-l*c,f=l*a-h*r,p=c*r-o*a,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(l*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*a)*v,t[5]=(s*r-l*e)*v,t[6]=p*v,t[7]=(n*a-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Vt,k0=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B0=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:k0,fromXYZ:B0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:k0,fromXYZ:B0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var jt=Om();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Gr("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},km=0,Xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=eo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Bm=0,Ih=new H,hn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=ue,o=Zn,l=Bn,a=In,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=eo(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cn:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cn:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=hu;hn.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],d=a[8],f=a[1],p=a[5],g=a[9],v=a[2],u=a[6],m=a[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+u)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(p+1)/2,T=(m+1)/2,w=(h+f)/4,x=(d+v)/4,M=(g+u)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((u-g)*(u-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(u-g)/_,this.y=(d-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ve=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ho=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oi=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Go=class extends ve{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Oi(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,d,f,p,g,v,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,d,f,p,g,v,u)}set(t,e,n,s,r,o,l,a,c,h,d,f,p,g,v,u){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=p,m[7]=g,m[11]=v,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,g=l*h,v=l*d;e[0]=a*h,e[4]=-a*d,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-l*a,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*d,g=c*h,v=c*d;e[0]=f+v*l,e[4]=g*l-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-l,e[2]=p*l-g,e[6]=v+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*d,g=c*h,v=c*d;e[0]=f-v*l,e[4]=-o*d,e[8]=g+p*l,e[1]=p+g*l,e[5]=o*h,e[9]=v-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*d,g=l*h,v=l*d;e[0]=a*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=a*d,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,g=l*a,v=l*c;e[0]=a*h,e[4]=v-f*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=o*a,p=o*c,g=l*a,v=l*c;e[0]=a*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=l*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zm,t,Hm)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Es.crossVectors(n,jn),Es.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Es.crossVectors(n,jn)),Es.normalize(),sl.crossVectors(jn,Es),s[0]=Es.x,s[4]=sl.x,s[8]=jn.x,s[1]=Es.y,s[5]=sl.y,s[9]=jn.y,s[2]=Es.z,s[6]=sl.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],u=n[10],m=n[14],_=n[3],S=n[7],y=n[11],T=n[15],w=s[0],x=s[4],M=s[8],E=s[12],b=s[1],C=s[5],I=s[9],L=s[13],P=s[2],N=s[6],O=s[10],B=s[14],et=s[3],z=s[7],Y=s[11],Q=s[15];return r[0]=o*w+l*b+a*P+c*et,r[4]=o*x+l*C+a*N+c*z,r[8]=o*M+l*I+a*O+c*Y,r[12]=o*E+l*L+a*B+c*Q,r[1]=h*w+d*b+f*P+p*et,r[5]=h*x+d*C+f*N+p*z,r[9]=h*M+d*I+f*O+p*Y,r[13]=h*E+d*L+f*B+p*Q,r[2]=g*w+v*b+u*P+m*et,r[6]=g*x+v*C+u*N+m*z,r[10]=g*M+v*I+u*O+m*Y,r[14]=g*E+v*L+u*B+m*Q,r[3]=_*w+S*b+y*P+T*et,r[7]=_*x+S*C+y*N+T*z,r[11]=_*M+S*I+y*O+T*Y,r[15]=_*E+S*L+y*B+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],v=t[7],u=t[11],m=t[15],_=a*p-c*f,S=l*p-c*d,y=l*f-a*d,T=o*p-c*h,w=o*f-a*h,x=o*d-l*h;return e*(v*_-u*S+m*y)-n*(g*_-u*T+m*w)+s*(g*S-v*T+m*x)-r*(g*y-v*w+u*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],v=t[13],u=t[14],m=t[15],_=e*l-n*o,S=e*a-s*o,y=e*c-r*o,T=n*a-s*l,w=n*c-r*l,x=s*c-r*a,M=h*v-d*g,E=h*u-f*g,b=h*m-p*g,C=d*u-f*v,I=d*m-p*v,L=f*m-p*u,P=_*L-S*I+y*C+T*b-w*E+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=(l*L-a*I+c*C)*N,t[1]=(s*I-n*L-r*C)*N,t[2]=(v*x-u*w+m*T)*N,t[3]=(f*w-d*x-p*T)*N,t[4]=(a*b-o*L-c*E)*N,t[5]=(e*L-s*b+r*E)*N,t[6]=(u*y-g*x-m*S)*N,t[7]=(h*x-f*y+p*S)*N,t[8]=(o*I-l*b+c*M)*N,t[9]=(n*b-e*I-r*M)*N,t[10]=(g*w-v*y+m*_)*N,t[11]=(d*y-h*w-p*_)*N,t[12]=(l*E-o*C-a*M)*N,t[13]=(e*C-n*E+s*M)*N,t[14]=(v*S-g*T-u*_)*N,t[15]=(h*T-d*S+f*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,d=l+l,f=r*c,p=r*h,g=r*d,v=o*h,u=o*d,m=l*d,_=a*c,S=a*h,y=a*d,T=n.x,w=n.y,x=n.z;return s[0]=(1-(v+m))*T,s[1]=(p+y)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(f+m))*w,s[6]=(u+_)*w,s[7]=0,s[8]=(g+S)*x,s[9]=(u-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),l=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);let c=1/o,h=1/l,d=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,e.setFromRotationMatrix(_i),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=di,a=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(a)g=r/(o-r),v=o*r/(o-r);else if(l===di)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===Hr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=di,a=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(a)g=1/(o-r),v=o/(o-r);else if(l===di)g=-2/(o-r),v=-(o+r)/(o-r);else if(l===Hr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new H,_i=new Kt,zm=new H(0,0,0),Hm=new H(1,1,1),Es=new H,sl=new H,jn=new H,z0=new Kt,H0=new Fi,fs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return z0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(z0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return H0.setFromEuler(this),this.setFromQuaternion(H0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gm=0,G0=new H,Tr=new Fi,is=new Kt,rl=new H,Io=new H,Vm=new H,Wm=new Fi,V0=new H(1,0,0),W0=new H(0,1,0),X0=new H(0,0,1),q0={type:"added"},Xm={type:"removed"},Er={type:"childadded",child:null},Dh={type:"childremoved",child:null},Rn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new fs,n=new Fi,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Vt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(V0,t)}rotateY(t){return this.rotateOnAxis(W0,t)}rotateZ(t){return this.rotateOnAxis(X0,t)}translateOnAxis(t,e){return G0.copy(t).applyQuaternion(this.quaternion),this.position.add(G0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(V0,t)}translateY(t){return this.translateOnAxis(W0,t)}translateZ(t){return this.translateOnAxis(X0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rl.copy(t):rl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Io,rl,this.up):is.lookAt(rl,Io,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(is),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(q0),Er.child=t,this.dispatchEvent(Er),Er.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xm),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(q0),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let d=a[c];r(t.shapes,d)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rn.DEFAULT_UP=new H(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,n),m=this._getHandJoint(c,v);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},ol={h:0,s:0,l:0};function Lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Su(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lh(o,r,t+1/3),this.g=Lh(o,r,t),this.b=Lh(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return jt.workingToColorSpace(En.copy(this),t),Math.round(Qt(En.r*255,0,255))*65536+Math.round(Qt(En.g*255,0,255))*256+Math.round(Qt(En.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let d=o-l;switch(c=h<=.5?d/(o+l):d/(2-o-l),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Pe){jt.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(ol);let n=ko(As.h,ol.h,e),s=ko(As.s,ol.s,e),r=ko(As.l,ol.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Lt;Lt.NAMES=qf;var Wo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var tr=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new H,ss=new H,Nh=new H,rs=new H,Ar=new H,Rr=new H,Y0=new H,Uh=new H,Fh=new H,Oh=new H,kh=new Ie,Bh=new Ie,zh=new Ie,Is=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),ss.subVectors(n,e),Nh.subVectors(t,e);let o=Mi.dot(Mi),l=Mi.dot(ss),a=Mi.dot(Nh),c=ss.dot(ss),h=ss.dot(Nh),d=o*c-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*a-l*h)*f,g=(o*h-l*a)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,rs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,rs.x),a.addScaledVector(o,rs.y),a.addScaledVector(l,rs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return kh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),kh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),ss.subVectors(t,e),Mi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Ar.subVectors(s,n),Rr.subVectors(r,n),Uh.subVectors(t,n);let a=Ar.dot(Uh),c=Rr.dot(Uh);if(a<=0&&c<=0)return e.copy(n);Fh.subVectors(t,s);let h=Ar.dot(Fh),d=Rr.dot(Fh);if(h>=0&&d<=h)return e.copy(s);let f=a*d-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Ar,o);Oh.subVectors(t,r);let p=Ar.dot(Oh),g=Rr.dot(Oh);if(g>=0&&p<=g)return e.copy(r);let v=p*c-a*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Rr,l);let u=h*g-p*d;if(u<=0&&d-h>=0&&p-g>=0)return Y0.subVectors(r,s),l=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Y0,l);let m=1/(u+v+f);return o=v*m,l=f*m,e.copy(n).addScaledVector(Ar,o).addScaledVector(Rr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),al.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(t.matrixWorld),this.union(al)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Do),ll.subVectors(this.max,Do),Cr.subVectors(t.a,Do),Pr.subVectors(t.b,Do),Ir.subVectors(t.c,Do),Rs.subVectors(Pr,Cr),Cs.subVectors(Ir,Pr),$s.subVectors(Cr,Ir);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-$s.z,$s.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,$s.z,0,-$s.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-$s.y,$s.x,0];return!Hh(e,Cr,Pr,Ir,ll)||(e=[1,0,0,0,1,0,0,0,1],!Hh(e,Cr,Pr,Ir,ll))?!1:(cl.crossVectors(Rs,Cs),e=[cl.x,cl.y,cl.z],Hh(e,Cr,Pr,Ir,ll))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new H,new H,new H,new H,new H,new H,new H,new H],yi=new H,al=new mn,Cr=new H,Pr=new H,Ir=new H,Rs=new H,Cs=new H,$s=new H,Do=new H,ll=new H,cl=new H,Zs=new H;function Hh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let l=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),a=t.dot(Zs),c=e.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var cs=Ym();function Ym(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function $m(i){Math.abs(i)>65504&&Bt("DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),cs.floatView[0]=i;let t=cs.uint32View[0],e=t>>23&511;return cs.baseTable[e]+((t&8388607)>>cs.shiftTable[e])}function Zm(i){let t=i>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[t]+(i&1023)]+cs.exponentTable[t],cs.floatView[0]}var Si=class{static toHalfFloat(t){return $m(t)}static fromHalfFloat(t){return Zm(t)}},Je=new H,hl=new Dt,Jm=0,An=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xf(t,this.array)}};var Xo=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qo=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var On=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},Km=new mn,Lo=new H,Gh=new H,bi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Gh)),this.expandByPoint(Lo.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jm=0,ui=new Kt,Vh=new Rn,Dr=new H,Qn=new mn,No=new mn,ln=new H,qn=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mm(t)?qo:Xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new On(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];No.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Qn.min,No.min),Qn.expandByPoint(ln),ln.addVectors(Qn.max,No.max),Qn.expandByPoint(ln)):(Qn.expandByPoint(No.min),Qn.expandByPoint(No.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ln.fromBufferAttribute(l,c),a&&(Dr.fromBufferAttribute(t,c),ln.add(Dr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)l[E]=new H,a[E]=new H;let h=new H,d=new H,f=new H,p=new Dt,g=new Dt,v=new Dt,u=new H,m=new H;function _(E,b,C){c[E]=c[b]=c[C]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),v.fromBufferAttribute(r,C),d.sub(h),f.sub(h),g.sub(p),v.sub(p);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(u.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(I),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(I),l[E].add(u),l[b].add(u),l[C].add(u),a[E].add(m),a[b].add(m),a[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,b=S.length;E<b;++E){let C=S[E],I=C.start,L=C.count;for(let P=I,N=I+L;P<N;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new H,T=new H,w=new H,x=new H;function M(E){w.fromBufferAttribute(s,E),x.copy(w);let b=l[E];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),T.crossVectors(x,b);let I=T.dot(a[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,I)}for(let E=0,b=n.count;E<b;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,l=new H,a=new H,c=new H,h=new H,d=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),u=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,u),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,u),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,d=l.normalized,f=new c.constructor(a.length*h),p=0,g=0;for(let v=0,u=a.length;v<u;v++){l.isInterleavedBufferAttribute?p=a[v]*l.data.stride+l.offset:p=a[v]*h;for(let m=0;m<h;m++)f[g++]=c[p++]}return new An(f,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wh=new H,Qm=new H,tg=new Vt,ti=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wh.subVectors(n,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tg.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eg=0,ki=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=Kr,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new H,Xh=new H,ul=new H,fl=new H,Yo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),ul.copy(e).sub(t).normalize(),fl.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ul),l=fl.dot(this.direction),a=-fl.dot(ul),c=fl.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*a-l,f=o*l-a,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+o*f+2*l)+f*(o*d+f+2*a)+c}else f=r,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*a)+c;else f=-r,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*a)+c;else f<=-g?(d=Math.max(0,-(-o*r+l)),f=d>0?-r:Math.min(Math.max(-r,-a),r),p=-d*d+f*(f+2*a)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(d=Math.max(0,-(o*r+l)),f=d>0?r:Math.min(Math.max(-r,-a),r),p=-d*d+f*(f+2*a)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+l)),p=-d*d+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xh).addScaledVector(ul,f),p}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(t.min.z-f.z)*d,a=(t.max.z-f.z)*d):(l=(t.max.z-f.z)*d,a=(t.min.z-f.z)*d),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,d=t.x-o.x,f=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,u=e.z-o.z,m=n.x-o.x,_=n.y-o.y,S=n.z-o.z,y=Math.abs(a),T=Math.abs(c),w=Math.abs(h),x,M,E,b,C,I,L,P,N,O,B,et;if(y>=T&&y>=w?(E=a,I=d,N=g,et=m,a>=0?(x=c,M=h,b=f,C=p,L=v,P=u,O=_,B=S):(x=h,M=c,b=p,C=f,L=u,P=v,O=S,B=_)):T>=w?(E=c,I=f,N=v,et=_,c>=0?(x=h,M=a,b=p,C=d,L=u,P=g,O=S,B=m):(x=a,M=h,b=d,C=p,L=g,P=u,O=m,B=S)):(E=h,I=p,N=u,et=S,h>=0?(x=a,M=c,b=d,C=f,L=g,P=v,O=m,B=_):(x=c,M=a,b=f,C=d,L=v,P=g,O=_,B=m)),E===0)return null;let z=x/E,Y=M/E,Q=1/E,ut=b-z*I,Tt=C-Y*I,Z=L-z*N,gt=P-Y*N,wt=O-z*et,Pt=B-Y*et,vt=wt*gt-Pt*Z,Ot=ut*Pt-Tt*wt,Me=Z*Tt-gt*ut;if(s){if(vt<0||Ot<0||Me<0)return null}else if((vt<0||Ot<0||Me<0)&&(vt>0||Ot>0||Me>0))return null;let kt=vt+Ot+Me;if(kt===0)return null;let ce=Q*(vt*I+Ot*N+Me*et);return(kt>0?ce<0:ce>0)?null:this.at(ce/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yr=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$0=new Kt,Js=new Yo,dl=new bi,Z0=new H,pl=new H,ml=new H,gl=new H,qh=new H,xl=new H,J0=new H,vl=new H,Ne=class extends Rn{constructor(t=new qn,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){xl.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],d=r[a];h!==0&&(qh.fromBufferAttribute(d,t),o?xl.addScaledVector(qh,h):xl.addScaledVector(qh.sub(e),h))}e.add(xl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(dl.containsPoint(Js.origin)===!1&&(Js.intersectSphere(dl,Z0)===null||Js.origin.distanceToSquared(Z0)>(t.far-t.near)**2))&&($0.copy(r).invert(),Js.copy(t.ray).applyMatrix4($0),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let u=f[g],m=o[u.materialIndex],_=Math.max(u.start,p.start),S=Math.min(l.count,Math.min(u.start+u.count,p.start+p.count));for(let y=_,T=S;y<T;y+=3){let w=l.getX(y),x=l.getX(y+1),M=l.getX(y+2);s=_l(this,m,t,n,c,h,d,w,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let u=g,m=v;u<m;u+=3){let _=l.getX(u),S=l.getX(u+1),y=l.getX(u+2);s=_l(this,o,t,n,c,h,d,_,S,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let u=f[g],m=o[u.materialIndex],_=Math.max(u.start,p.start),S=Math.min(a.count,Math.min(u.start+u.count,p.start+p.count));for(let y=_,T=S;y<T;y+=3){let w=y,x=y+1,M=y+2;s=_l(this,m,t,n,c,h,d,w,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let u=g,m=v;u<m;u+=3){let _=u,S=u+1,y=u+2;s=_l(this,o,t,n,c,h,d,_,S,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function ng(i,t,e,n,s,r,o,l){let a;if(t.side===kn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Fs,l),a===null)return null;vl.copy(l),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function _l(i,t,e,n,s,r,o,l,a,c){i.getVertexPosition(l,pl),i.getVertexPosition(a,ml),i.getVertexPosition(c,gl);let h=ng(i,t,e,n,pl,ml,gl,J0);if(h){let d=new H;Is.getBarycoord(J0,pl,ml,gl,d),s&&(h.uv=Is.getInterpolatedAttribute(s,l,a,c,d,new Dt)),r&&(h.uv1=Is.getInterpolatedAttribute(r,l,a,c,d,new Dt)),o&&(h.normal=Is.getInterpolatedAttribute(o,l,a,c,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new H,materialIndex:0};Is.getNormal(pl,ml,gl,f.normal),h.face=f,h.barycoord=d}return h}var ni=class extends hn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Fe,h=Fe,d,f){super(null,o,l,a,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new Kt,K0=new Kt,Ml=[],j0=new mn,ig=new Kt,Uo=new Ne,Fo=new bi,$o=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),j0.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(j0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Fo.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),K0.multiplyMatrices(n,Lr),Uo.matrixWorld=K0,Uo.raycast(t,Ml);for(let o=0,l=Ml.length;o<l;o++){let a=Ml[o];a.instanceId=r,a.object=this,e.push(a)}Ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,lc,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new bi,sg=new Dt(.5,.5),yl=new H,Bi=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],g=r[8],v=r[9],u=r[10],m=r[11],_=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,m-g,T-_).normalize(),s[1].setComponents(c+o,p+h,m+g,T+_).normalize(),s[2].setComponents(c+l,p+d,m+v,T+S).normalize(),s[3].setComponents(c-l,p-d,m-v,T-S).normalize(),n)s[4].setComponents(a,f,u,y).normalize(),s[5].setComponents(c-a,p-f,m-u,T-y).normalize();else if(s[4].setComponents(c-a,p-f,m-u,T-y).normalize(),e===di)s[5].setComponents(c+a,p+f,m+u,T+y).normalize();else if(e===Hr)s[5].setComponents(a,f,u,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=sg.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Q0=new Kt,zl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Q0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(Q0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hl=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tf=new Kt,jh=new Yo,Sl=new bi,bl=new H,Zo=class extends Rn{constructor(t=new qn,e=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;tf.copy(s).invert(),jh.copy(t.ray).applyMatrix4(tf);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let u=c.getX(g);bl.fromBufferAttribute(d,u),ef(bl,u,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,v=p;g<v;g++)bl.fromBufferAttribute(d,g),ef(bl,g,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function ef(i,t,e,n,s,r,o){let l=jh.distanceSqToPoint(i);if(l<e){let a=new H;jh.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends hn{constructor(t=[],e=lr,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends hn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends hn{constructor(t,e,n=Ti,s,r,o,l=Fe,a=Fe,c,h=us,d=1){if(h!==us&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends wi{constructor(t,e=Ti,n=lr,s,r,o=Fe,l=Fe,a,c=us){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jo=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$r=class i extends qn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new On(c,3)),this.setAttribute("normal",new On(h,3)),this.setAttribute("uv",new On(d,2));function g(v,u,m,_,S,y,T,w,x,M,E){let b=y/x,C=T/M,I=y/2,L=T/2,P=w/2,N=x+1,O=M+1,B=0,et=0,z=new H;for(let Y=0;Y<O;Y++){let Q=Y*C-L;for(let ut=0;ut<N;ut++){let Tt=ut*b-I;z[v]=Tt*_,z[u]=Q*S,z[m]=P,c.push(z.x,z.y,z.z),z[v]=0,z[u]=0,z[m]=w>0?1:-1,h.push(z.x,z.y,z.z),d.push(ut/x),d.push(1-Y/M),B+=1}}for(let Y=0;Y<M;Y++)for(let Q=0;Q<x;Q++){let ut=f+Q+N*Y,Tt=f+Q+N*(Y+1),Z=f+(Q+1)+N*(Y+1),gt=f+(Q+1)+N*Y;a.push(ut,Tt,gt),a.push(Tt,Z,gt),et+=6}l.addGroup(p,et,E),p+=et,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yn=class i extends qn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,d=t/l,f=e/a,p=[],g=[],v=[],u=[];for(let m=0;m<h;m++){let _=m*f-o;for(let S=0;S<c;S++){let y=S*d-r;g.push(y,-_,0),v.push(0,0,1),u.push(S/l),u.push(1-m/a)}}for(let m=0;m<a;m++)for(let _=0;_<l;_++){let S=_+c*m,y=_+c*(m+1),T=_+1+c*(m+1),w=_+1+c*m;p.push(S,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new On(g,3)),this.setAttribute("normal",new On(v,3)),this.setAttribute("uv",new On(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nf(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var gn={clone:cr,merge:Dn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ie=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zr=class extends ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zi=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends zi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ta=class extends ki{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Gl=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,l=2*e-n;break;case Kh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,a=2*n-e;break;case Kh:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,u=v*g,m=-f*u+2*f*v-f*g,_=(1+f)*u+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-p)*u+(1.5+p)*v+.5*g,y=p*u-p*v;for(let T=0;T!==l;++T)r[T]=m*o[h+T]+_*o[c+T]+S*o[a+T]+y*o[d+T];return r}},Xl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*d+o[a+f]*h;return r}},ql=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yl=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),v=1-g;for(let u=0;u!==l;++u)r[u]=o[c+u]*v+o[a+u]*g;return r}let f=l*2,p=t-1;for(let g=0;g!==l;++g){let v=o[c+g],u=o[a+g],m=p*f+g*2,_=d[m],S=d[m+1],y=t*f+g*2,T=h[y],w=h[y+1],x=cg(n,e,_,T,s);r[g]=Yf(x,v,S,w,u)}return r}};function Yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function lg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function cg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Yf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=lg(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wl(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bo:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break;case $h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wl(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wl(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ht("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Ht("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&ym(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let d=l*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[p+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let d=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Ol;var Ls=class extends ii{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Bo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="color";var Zl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var Jl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Fi.slerpFlat(r,0,o,c-l,o,c,a);return r}},ea=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ii{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Bo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="vector";var Br={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(of(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!of(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function of(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var jl=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new jl,Us=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls={},Qh=class extends Error{constructor(t,e){super(t),this.response=e}},Ql=class extends Us{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Br.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ls[t]!==void 0){ls[t].push({onLoad:e,onProgress:n,onError:s});return}ls[t]=[],ls[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,v=0,u=new ReadableStream({start(m){_();function _(){d.read().then(({done:S,value:y})=>{if(S)m.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let w=0,x=h.length;w<x;w++){let M=h[w];M.onProgress&&M.onProgress(T)}m.enqueue(y),_()}},S=>{m.error(S)})}}});return new Response(u)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(l),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Br.add(`file:${t}`,c);let h=ls[t];delete ls[t];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ls[t];if(h===void 0)throw this.manager.itemError(t),c;delete ls[t];for(let d=0,f=h.length;d<f;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=new WeakMap,tc=class extends Us{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Br.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Ur.get(o);d===void 0&&(d=[],Ur.set(o,d)),d.push({onLoad:e,onError:s})}return o}let l=Gr("img");function a(){h(),e&&e(this);let d=Ur.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onLoad&&p.onLoad(this)}Ur.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Br.remove(`image:${t}`);let f=Ur.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(d)}Ur.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Br.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var na=class extends Us{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new ni,l=new Ql(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(a){let c;try{c=r.parse(a)}catch(h){s!==void 0?s(h):Ht(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new ni;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:fi,t.wrapT=e.wrapT!==void 0?e.wrapT:fi,t.magFilter=e.magFilter!==void 0?e.magFilter:ue,t.minFilter=e.minFilter!==void 0?e.minFilter:ue,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Zn),e.mipmapCount===1&&(t.minFilter=ue),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},ia=class extends Us{constructor(t){super(t)}load(t,e,n,s){let r=new hn,o=new tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},nr=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Yh=new Kt,af=new H,lf=new H,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;af.setFromMatrixPosition(t.matrixWorld),e.position.copy(af),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=new H,El=new Fi,Ni=new H,ra=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tl,El,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Tl,El,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,El,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new H,cf=new Dt,hf=new Dt,pn=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,cf,hf),e.subVectors(hf,cf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tu=class extends sa{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},oa=class extends nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ds=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends sa{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fr=-90,Or=1,Hi=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new pn(Fr,Or,t,e);r.layers=this.layers,this.add(r);let o=new pn(Fr,Or,t,e);o.layers=this.layers,this.add(o);let l=new pn(Fr,Or,t,e);l.layers=this.layers,this.add(l);let a=new pn(Fr,Or,t,e);a.layers=this.layers,this.add(a);let c=new pn(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ec=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},aa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hg(){this._document.hidden===!1&&this.reset()}var Eu="\\[\\]\\.:\\/",ug=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",fg="[^"+Eu.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",Au),pg=/(WCOD+)?/.source.replace("WCOD",fg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),xg=new RegExp("^"+dg+pg+mg+gg+"$"),vg=["material","materials","bones","map"],nu=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=nu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AM=new Float32Array(1);var iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ru(i,t,e,n){let s=_g(n);switch(e){case mu:return i*t;case lc:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case gu:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case xc:case _c:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:case ya:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Oc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(i){switch(i){case In:case uu:return{byteLength:1,components:1};case to:case fu:case re:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Ti:case rc:case fn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yg(i){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(a,f),i.bufferData(a,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,a,c){let h=a.array,d=a.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(i.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Fg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,_1=`uniform sampler2D dfgLUT;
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
}`,M1=`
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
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
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,k1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,Qx=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Sg,alphahash_pars_fragment:bg,alphamap_fragment:wg,alphamap_pars_fragment:Tg,alphatest_fragment:Eg,alphatest_pars_fragment:Ag,aomap_fragment:Rg,aomap_pars_fragment:Cg,batching_pars_vertex:Pg,batching_vertex:Ig,begin_vertex:Dg,beginnormal_vertex:Lg,bsdfs:Ng,iridescence_fragment:Ug,bumpmap_pars_fragment:Fg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:Hg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Wg,common:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:$g,emissivemap_fragment:Zg,emissivemap_pars_fragment:Jg,colorspace_fragment:Kg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:_1,lights_fragment_begin:M1,lights_fragment_maps:y1,lights_fragment_end:S1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:A1,map_fragment:R1,map_pars_fragment:C1,map_particle_fragment:P1,map_particle_pars_fragment:I1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:L1,morphinstance_vertex:N1,morphcolor_vertex:U1,morphnormal_vertex:F1,morphtarget_pars_vertex:O1,morphtarget_vertex:k1,normal_fragment_begin:B1,normal_fragment_maps:z1,normal_pars_fragment:H1,normal_pars_vertex:G1,normal_vertex:V1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:$1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:tx,roughnessmap_fragment:ex,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:fx,tonemapping_fragment:dx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:_x,worldpos_vertex:Mx,background_vert:yx,background_frag:Sx,backgroundCube_vert:bx,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:Ex,depth_vert:Ax,depth_frag:Rx,distance_vert:Cx,distance_frag:Px,equirect_vert:Ix,equirect_frag:Dx,linedashed_vert:Lx,linedashed_frag:Nx,meshbasic_vert:Ux,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:kx,meshmatcap_vert:Bx,meshmatcap_frag:zx,meshnormal_vert:Hx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:$x,points_vert:Zx,points_frag:Jx,shadow_vert:Kx,shadow_frag:jx,sprite_vert:Qx,sprite_frag:tv},yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Vi={basic:{uniforms:Dn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Dn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Dn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Dn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Dn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Dn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Dn([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Dn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Dn([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Dn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Dn([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Dn([yt.common,yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Dn([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Vi.physical={uniforms:Dn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Vc={r:0,b:0,g:0},ev=new Kt,xd=new Vt;xd.set(-1,0,0,0,1,0,0,0,1);function nv(i,t,e,n,s,r){let o=new Lt(0),l=s===!0?0:1,a,c,h=null,d=0,f=null;function p(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=t.get(S,y)}return S}function g(_){let S=!1,y=p(_);y===null?u(o,l):y&&y.isColor&&(u(y,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,S){let y=p(S);y&&y.isCubeTexture?(c===void 0&&(c=new Ne(new $r(1,1,1),new ie({name:"BackgroundCubeMaterial",uniforms:cr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xd),c.material.toneMapped=jt.getTransfer(y.colorSpace)!==fe,(h!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new Ne(new Yn(2,2),new ie({name:"BackgroundMaterial",uniforms:cr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=jt.getTransfer(y.colorSpace)!==fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),a.layers.enableAll(),_.unshift(a,a.geometry,a.material,0,0,null))}function u(_,S){_.getRGB(Vc,Tu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(o,l)},render:g,addToRenderList:v,dispose:m}}function iv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(C,I,L,P,N){let O=!1,B=d(C,P,L,I);r!==B&&(r=B,c(r.object)),O=p(C,P,L,N),O&&g(C,P,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(C,I,L,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,I,L,P){let N=P.wireframe===!0,O=n[I.id];O===void 0&&(O={},n[I.id]=O);let B=C.isInstancedMesh===!0?C.id:0,et=O[B];et===void 0&&(et={},O[B]=et);let z=et[L.id];z===void 0&&(z={},et[L.id]=z);let Y=z[N];return Y===void 0&&(Y=f(a()),z[N]=Y),Y}function f(C){let I=[],L=[],P=[];for(let N=0;N<e;N++)I[N]=0,L[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,I,L,P){let N=r.attributes,O=I.attributes,B=0,et=L.getAttributes();for(let z in et)if(et[z].location>=0){let Q=N[z],ut=O[z];if(ut===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),Q===void 0||Q.attribute!==ut||ut&&Q.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(C,I,L,P){let N={},O=I.attributes,B=0,et=L.getAttributes();for(let z in et)if(et[z].location>=0){let Q=O[z];Q===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let ut={};ut.attribute=Q,Q&&Q.data&&(ut.data=Q.data),N[z]=ut,B++}r.attributes=N,r.attributesNum=B,r.index=P}function v(){let C=r.newAttributes;for(let I=0,L=C.length;I<L;I++)C[I]=0}function u(C){m(C,0)}function m(C,I){let L=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;L[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),N[C]!==I&&(i.vertexAttribDivisor(C,I),N[C]=I)}function _(){let C=r.newAttributes,I=r.enabledAttributes;for(let L=0,P=I.length;L<P;L++)I[L]!==C[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function S(C,I,L,P,N,O,B){B===!0?i.vertexAttribIPointer(C,I,L,N,O):i.vertexAttribPointer(C,I,L,P,N,O)}function y(C,I,L,P){v();let N=P.attributes,O=L.getAttributes(),B=I.defaultAttributeValues;for(let et in O){let z=O[et];if(z.location>=0){let Y=N[et];if(Y===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let Q=Y.normalized,ut=Y.itemSize,Tt=t.get(Y);if(Tt===void 0)continue;let Z=Tt.buffer,gt=Tt.type,wt=Tt.bytesPerElement,Pt=gt===i.INT||gt===i.UNSIGNED_INT||Y.gpuType===rc;if(Y.isInterleavedBufferAttribute){let vt=Y.data,Ot=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Me=Y.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let kt=0;kt<z.locationSize;kt++)m(z.location+kt,vt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let kt=0;kt<z.locationSize;kt++)u(z.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let kt=0;kt<z.locationSize;kt++)S(z.location+kt,ut/z.locationSize,gt,Q,Ot*wt,(Me+ut/z.locationSize*kt)*wt,Pt)}else{if(Y.isInstancedBufferAttribute){for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt,Y.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let vt=0;vt<z.locationSize;vt++)u(z.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let vt=0;vt<z.locationSize;vt++)S(z.location+vt,ut/z.locationSize,gt,Q,ut*wt,ut/z.locationSize*vt*wt,Pt)}}else if(B!==void 0){let Q=B[et];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}_()}function T(){E();for(let C in n){let I=n[C];for(let L in I){let P=I[L];for(let N in P){let O=P[N];for(let B in O)h(O[B].object),delete O[B];delete P[N]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let L in I){let P=I[L];for(let N in P){let O=P[N];for(let B in O)h(O[B].object),delete O[B];delete P[N]}}delete n[C.id]}function x(C){for(let I in n){let L=n[I];for(let P in L){let N=L[P];if(N[C.id]===void 0)continue;let O=N[C.id];for(let B in O)h(O[B].object),delete O[B];delete N[C.id]}}}function M(C){for(let I in n){let L=n[I],P=C.isInstancedMesh===!0?C.id:0,N=L[P];if(N!==void 0){for(let O in N){let B=N[O];for(let et in B)h(B[et].object),delete B[et];delete N[O]}delete L[P],Object.keys(L).length===0&&delete n[I]}}}function E(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:u,disableUnusedAttributes:_}}function sv(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function rv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===re&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==In&&x!==fn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:w}}function ov(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,l=new Vt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,u=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let _=r?0:n,S=_*4,y=m.clippingState||null;a.value=y,y=h(g,f,S,p);for(let T=0;T!==S;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,u=null;if(v!==0){if(u=a.value,g!==!0||u===null){let m=p+v*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(u===null||u.length<m)&&(u=new Float32Array(m));for(let S=0,y=p;S!==v;++S,y+=4)o.copy(d[S]).applyMatrix4(_,l),o.normal.toArray(u,y),u[y+3]=o.constant}a.value=u,a.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}var ms=class extends ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $r(5,5,5),r=new ie({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:un});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),l=e.minFilter;return e.minFilter===Zn&&(e.minFilter=ue),new Hi(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Zf=256,av=3,lv=20,vd=256,_d=16,cv=3,hv=new H,uv=new Lt,io=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hi(1,10,null),this._boxMesh=new Ne(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=hv}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,g=a.autoClearStencil,v=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,v===null&&(t.background=a.getClearColor(uv));let u=new Hi(n,s,h);return u.position.copy(l),u.update(a,t),a.autoClear=d,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zf,bu(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===jr?this._setSize(t.image.length===0?Zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jf(t,!1,!1),n=Math.log2(t)-av;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=dv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-cv)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=pv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Jf(i,t,e){return new ms(i,{minFilter:Zn,generateMipmaps:t,type:re,colorSpace:Qs,depthBuffer:e})}function Ea(i,t,e){return new ie({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:kn,blending:un,depthTest:!1,depthWrite:!1})}function fv(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function dv(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function pv(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function Kf(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jf(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Qr||p===ic)if(t.has(f)){let g=t.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new ms(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Qr||p===ic,v=p===lr||p===jr;if(g||v){let u=e.get(f),m=u!==void 0?u.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new io(i)),u=g?n.fromEquirectangular(f,u):n.fromCubemap(f,u),u.texture.pmremVersion=f.pmremVersion,e.set(f,u),u.texture;if(u!==void 0)return u.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&a(_)?(n===null&&(n=new io(i)),u=g?n.fromEquirectangular(f):n.fromCubemap(f),u.texture.pmremVersion=f.pmremVersion,e.set(f,u),f.addEventListener("dispose",h),u.texture):null}}}return f}function l(f,p){return p===Qr?f.mapping=lr:p===ic&&(f.mapping=jr),f}function a(f){let p=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function gv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){a(g.target)}function a(g){g.index!==null&&t.remove(g.index);for(let u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let u in v)t.update(v[u],i.ARRAY_BUFFER)}function d(g){let v=g.index,u=g.attributes.position,m=0;if(u===void 0)return;let _=v!==null?v.array.length:u.array.length/3-1,S=u.count>=65535?qo:Xo,y=new S(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,E=0;M<_;M+=3){let b=x[M+0],C=x[M+1],I=x[M+2];T[E++]=b,T[E++]=C,T[E++]=C,T[E++]=I,T[E++]=I,T[E++]=b}}else{m=u.version;for(let x=0,M=0;x<_;x+=3){let E=x+0,b=x+1,C=x+2;T[M++]=E,T[M++]=b,T[M++]=b,T[M++]=C,T[M++]=C,T[M++]=E}}y.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,y)}function f(g){let v=r.get(g);if(v){let u=g.index;u!==null&&v.version<u.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&a(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function vv(i,t,e){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let v=0;for(let u=0;u<p;u++)v+=f[u];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function _v(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mv(i,t,e){let n=new WeakMap,s=new Ie;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==d){let E=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=l.attributes.position.count*S,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*d),x=new Ho(w,y,T,d);x.type=fn,x.needsUpdate=!0;let M=S*4;for(let b=0;b<d;b++){let C=u[b],I=m[b],L=_[b],P=y*T*4*b;for(let N=0;N<C.count;N++){let O=N*M;p===!0&&(s.fromBufferAttribute(C,N),w[P+O+0]=s.x,w[P+O+1]=s.y,w[P+O+2]=s.z,w[P+O+3]=0),g===!0&&(s.fromBufferAttribute(I,N),w[P+O+4]=s.x,w[P+O+5]=s.y,w[P+O+6]=s.z,w[P+O+7]=0),v===!0&&(s.fromBufferAttribute(L,N),w[P+O+8]=s.x,w[P+O+9]=s.y,w[P+O+10]=s.z,w[P+O+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new Dt(y,T)},n.set(l,f),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Sv={[ha]:"LINEAR_TONE_MAPPING",[ua]:"REINHARD_TONE_MAPPING",[fa]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[ar]:"AGX_TONE_MAPPING",[ma]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};function bv(i,t,e,n,s,r){let o=new ve(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new qn;h.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new On([0,2,0,0,2,0],2));let d=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ne(h,d),p=new ds(-1,1,1,-1,0,1),g=null,v=null,u=!1,m,_=null,S=[],y=!1;this.setSize=function(T,w){o.setSize(T,w),l!==null&&l.setSize(T,w),a!==null&&a.setSize(T,w);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,x=o.height;S.length>0&&l===null&&(l=new ve(w,x,{type:re,depthBuffer:!1,stencilBuffer:!1}),a=new ve(w,x,{type:re,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(E=>E.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new wi(w,x),r===!0&&(c.format=Ei,c.type=ps)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let E=0;E<S.length;E++){let b=S[E];b.setSize&&b.setSize(w,x),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(T,w){if(u||T.toneMapping===Pn&&S.length===0)return!1;if(_=w,w!==null){let x=w.width,M=w.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=Pn,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=m,u=!0;let x=o,M=l;for(let E=0;E<S.length;E++){let b=S[E];b.enabled!==!1&&(b.render(T,M,x,w),b.needsSwap!==!1&&(x=M,M=M===l?a:l))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,d.defines={},jt.getTransfer(g)===fe&&(d.defines.SRGB_TRANSFER="");let E=Sv[v];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(f,p),_=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h.dispose(),d.dispose()}}var Md=new hn,yd=new wi(1,1),Sd=new Ko(1),bd=new Ho,wd=new Oi,Td=new Jo,Qf=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function so(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),nn(e,n)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),nn(e,n)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),nn(e,n)}}function Iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Yc(i){return i.version===0&&(i.compareFunction=_u,i.needsUpdate=!0),i}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yc(yd):r=Md,e.setTexture2D(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yc(Sd):r=Td,e.setTextureCube(t||r,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bd,s)}function Vv(i){switch(i){case 5126:return wv;case 35664:return Tv;case 35665:return Ev;case 35666:return Av;case 35674:return Rv;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Dv;case 35668:case 35672:return Lv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Ov;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(i,t){i.uniform1fv(this.addr,t)}function Xv(i,t){let e=so(t,this.size,2);i.uniform2fv(this.addr,e)}function qv(i,t){let e=so(t,this.size,3);i.uniform3fv(this.addr,e)}function Yv(i,t){let e=so(t,this.size,4);i.uniform4fv(this.addr,e)}function $v(i,t){let e=so(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=so(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jv(i,t){let e=so(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kv(i,t){i.uniform1iv(this.addr,t)}function jv(i,t){i.uniform2iv(this.addr,t)}function Qv(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yc(yd):o=Md;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function o_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wd,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yc(Sd):o=Td;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function l_(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bd,r[o])}function c_(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return $v;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Kv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}var Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vv(e.type)}},Du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function sd(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),o=Cu.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){sd(e,c===void 0?new Iu(l,i,t):new Du(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new Lu(l),sd(e,d)),e=d}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);h_(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u_=37297,f_=0;function d_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var od=new Vt;function p_(i){jt._getMatrix(od,jt.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(t),l)}else return r}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[ha]:"Linear",[ua]:"Reinhard",[fa]:"Cineon",[da]:"ACESFilmic",[ar]:"AgX",[ma]:"Neutral",[pa]:"Custom"};function x_(i,t){let e=g_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new H;function v_(){jt.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function M_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ta(i){return i!==""}function ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(S_,b_)}function b_(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(w_,T_)}function T_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var E_={[sr]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function A_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[jr]:"ENVMAP_MODE_REFRACTION"};function C_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[cu]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=A_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C_(e),d=I_(e),f=__(e),p=M_(r),g=s.createProgram(),v,u,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ta).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ta).join(`
`),u.length>0&&(u+=`
`)):(v=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),u=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Pn?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Nu(o),o=ld(o,e),o=cd(o,e),l=Nu(l),l=ld(l,e),l=cd(l,e),o=hd(o),l=hd(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=m+v+o,S=m+u+l,y=rd(s,s.VERTEX_SHADER,_),T=rd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",P=C.trim(),N=I.trim(),O=L.trim(),B=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let z=ad(s,y,"vertex"),Y=ad(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+z+`
`+Y)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(N===""||O==="")&&(et=!1);et&&(b.diagnostics={runnable:B,programLog:P,vertexShader:{log:N,prefix:v},fragmentShader:{log:O,prefix:u}})}s.deleteShader(y),s.deleteShader(T),x=new no(s,g),M=y_(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,u_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var L_=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function N_(i){return i===Os||i===ya||i===Sa}function U_(i,t,e,n,s,r){let o=new Vo,l=new Uu,a=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function g(x,M,E,b,C,I){let L=b.fog,P=C.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||N,O),et=f[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=Y!==void 0?Y.length:0,ut=0;P.morphAttributes.position!==void 0&&(ut=1),P.morphAttributes.normal!==void 0&&(ut=2),P.morphAttributes.color!==void 0&&(ut=3);let Tt,Z,gt,wt;if(et){let St=Vi[et];Tt=St.vertexShader,Z=St.fragmentShader}else{Tt=x.vertexShader,Z=x.fragmentShader;let St=l.getVertexShaderStage(x),ye=l.getFragmentShaderStage(x);l.update(x,St,ye),gt=St.id,wt=ye.id}let Pt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ot=C.isInstancedMesh===!0,Me=C.isBatchedMesh===!0,kt=!!x.map,ce=!!x.matcap,ge=!!B,$t=ge&&B.isPMREMTexture===!0,Ye=!!x.aoMap,ze=!!x.lightMap,rn=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Xn=!!x.displacementMap,Ve=!!x.emissiveMap,_n=!!x.metalnessMap,Mn=!!x.roughnessMap,yn=x.anisotropy>0,k=x.clearcoat>0,Sn=x.diffuseRoughness>0,Se=x.dispersion>0,be=x.retroreflectivity>0,pt=x.iridescence>0,De=x.sheen>0,Nt=x.transmission>0,zt=yn&&!!x.anisotropyMap,D=k&&!!x.clearcoatMap,A=k&&!!x.clearcoatNormalMap,V=k&&!!x.clearcoatRoughnessMap,st=Sn&&!!x.diffuseRoughnessMap,nt=pt&&!!x.iridescenceMap,ct=pt&&!!x.iridescenceThicknessMap,dt=De&&!!x.sheenColorMap,J=De&&!!x.sheenRoughnessMap,j=!!x.specularMap,ht=!!x.specularColorMap,U=!!x.specularIntensityMap,tt=Nt&&!!x.transmissionMap,K=Nt&&!!x.thicknessMap,xt=!!x.gradientMap,ft=!!x.alphaMap,mt=x.alphaTest>0,Ut=!!x.alphaHash,Zt=!!x.extensions,lt=Pn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Ft=$t?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Yt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:Z,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Me,batchingColor:Me&&C._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&C.instanceColor!==null,instancingMorph:Ot&&C.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:ce,envMap:ge,envMapMode:ge&&B.mapping,envMapPMREM:$t,envMapMaxLod:$t?Ft.length-1:null,envMapSize:$t?Ft[0].width:null,aoMap:Ye,lightMap:ze,bumpMap:rn,normalMap:Ee,displacementMap:Xn,emissiveMap:Ve,normalMapObjectSpace:Ee&&x.normalMapType===Df,normalMapTangentSpace:Ee&&x.normalMapType===ba,packedNormalMap:Ee&&x.normalMapType===ba&&N_(x.normalMap.format),metalnessMap:_n,roughnessMap:Mn,anisotropy:yn,anisotropyMap:zt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:Sn,diffuseRoughnessMap:st,dispersion:Se,retroreflection:be,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:ct,sheen:De,sheenColorMap:dt,sheenRoughnessMap:J,specularMap:j,specularColorMap:ht,specularIntensityMap:U,transmission:Nt,transmissionMap:tt,thicknessMap:K,gradientMap:xt,opaque:x.transparent===!1&&x.blending===Kr&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:Ut,combine:x.combine,mapUv:kt&&p(x.map.channel),aoMapUv:Ye&&p(x.aoMap.channel),lightMapUv:ze&&p(x.lightMap.channel),bumpMapUv:rn&&p(x.bumpMap.channel),normalMapUv:Ee&&p(x.normalMap.channel),displacementMapUv:Xn&&p(x.displacementMap.channel),emissiveMapUv:Ve&&p(x.emissiveMap.channel),metalnessMapUv:_n&&p(x.metalnessMap.channel),roughnessMapUv:Mn&&p(x.roughnessMap.channel),anisotropyMapUv:zt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:ht&&p(x.specularColorMap.channel),specularIntensityMapUv:U&&p(x.specularIntensityMap.channel),transmissionMapUv:tt&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:ft&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ee||yn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(kt||ft),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ut,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&jt.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&jt.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(u(M,x),m(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function u(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let M=f[x.type],E;if(M){let b=Vi[M];E=gn.clone(b.uniforms)}else E=x.uniforms;return E}function S(x,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new D_(i,M,x,s),c.push(E),h.set(M,E)),E}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function F_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,g,v,u,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:u,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=u,_.group=m),t++,_}function a(f,p,g,v,u,m,_){_.reversedDepth===!0&&(u=-u);let S=l(f,p,g,v,u,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(f,p,g,v,u,m){let _=l(f,p,g,v,u,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||O_),n.length>1&&n.sort(p||fd),s.length>1&&s.sort(p||fd)}function d(){for(let f=t,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function k_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dd,i.set(n,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H_=0;function G_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new B_,e=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Kt,o=new Kt;function l(c){let h=0,d=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,g=0,v=0,u=0,m=0,_=0,S=0,y=0,T=0,w=0,x=0,M=0,E=0,b=0;c.sort(G_);for(let I=0,L=c.length;I<L;I++){let P=c[I],N=P.color,O=P.intensity,B=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Os?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*O,d+=N.g*O,f+=N.b*O;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],O);b++}else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=et;let ut=Y.getViewportCount();for(let Tt=0;Tt<ut;Tt++)n.sunShadowMatrix[v+Tt]=Y.getMatrix(Tt),n.sunShadowCascade[v+Tt]=Y._cascadeData[Tt];v+=ut,g++}n.sun[p]=z,p++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=et,n.directionalShadowMatrix[u]=P.shadow.matrix,T++}n.directional[u]=z,u++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(N).multiplyScalar(O),z.distance=B,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[_]=z;let Y=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,Y.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=Y.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=et,x++}_++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(N).multiplyScalar(O),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=z,S++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=z,m++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(O),z.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[y]=z,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==u||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==M||C.numLightProbes!==b)&&(n.sun.length=p,n.directional.length=u,n.spot.length=_,n.rectArea.length=S,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,C.sunLength=p,C.directionalLength=u,C.pointLength=m,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=M,C.numLightProbes=b,n.version=H_++)}function a(c,h){let d=0,f=0,p=0,g=0,v=0,u=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let T=n.hemi[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),u++}}}return{setup:l,setupView:a,state:n}}function pd(i){let t=new V_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){n.push(d)}function a(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function W_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new pd(i),t.set(s,[l])):r>=o.length?(l=new pd(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],$_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],md=new Kt,wa=new H,Pu=new H;function Z_(i,t,e){let n=new Bi,s=new Dt,r=new Dt,o=new Ie,l=new Gl,a=new Vl,c={},h=e.maxTextureSize,d={[Fs]:kn,[kn]:Fs,[$n]:$n},f=new ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new qn;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(w,x,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===df&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let E=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(un),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=w.length;P<N;P++){let O=w[P],B=O.shadow;if(B===void 0){Bt("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let et=B.getFrameExtents();s.multiply(et),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,B.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Jr){if(O.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ve(s.x,s.y,{format:Os,type:re,minFilter:ue,magFilter:ue,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new wi(s.x,s.y,fn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=us,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe}else O.isPointLight?(B.map=new ms(s.x),B.map.depthTexture=new Ko(s.x,Ti)):(B.map=new ve(s.x,s.y),B.map.depthTexture=new wi(s.x,s.y,Ti)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=us,this.type===sr?(B.map.depthTexture.compareFunction=z?vu:xu,B.map.depthTexture.minFilter=ue,B.map.depthTexture.magFilter=ue):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,M);let Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ut=0;ut<Y;ut++){let Tt=B.getCamera(ut);if(O.isPointLight){let Z=B.camera,gt=B.matrix,wt=O.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),wa.setFromMatrixPosition(O.matrixWorld),Z.position.copy(wa),Pu.copy(Z.position),Pu.add(Y_[ut]),Z.up.copy($_[ut]),Z.lookAt(Pu),Z.updateMatrixWorld(),gt.makeTranslation(-wa.x,-wa.y,-wa.z),md.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(md,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(ut);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),I.viewport(o)}n=B.getFrustum(ut),y(x,M,Tt,O,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Jr&&_(B,M),B.needsUpdate=!1}m=this.type,u.needsUpdate=!1,i.setRenderTarget(E,b,C)};function _(w,x){let M=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ve(s.x,s.y,{format:Os,type:re}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,p,v,null)}function S(w,x,M,E){let b=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=b.uuid,L=x.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let N=P[L];N===void 0&&(N=b.clone(),P[L]=N,x.addEventListener("dispose",T)),b=N}if(b.visible=x.visible,b.wireframe=x.wireframe,E===Jr?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:d[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=M}return b}function y(w,x,M,E,b,C){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Jr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let P=t.update(w),N=w.material;if(Array.isArray(N)){let O=P.groups;for(let B=0,et=O.length;B<et;B++){let z=O[B],Y=N[z.materialIndex];if(Y&&Y.visible){let Q=S(w,Y,E,C);w.onBeforeShadow(i,w,x,M,P,Q,z),i.renderBufferDirect(M,null,P,Q,w,z),w.onAfterShadow(i,w,x,M,P,Q,z)}}}else if(N.visible){let O=S(w,N,E,C);w.onBeforeShadow(i,w,x,M,P,O,null),i.renderBufferDirect(M,null,P,O,w,null),w.onAfterShadow(i,w,x,M,P,O,null)}}let L=w.children;for(let P=0,N=L.length;P<N;P++)y(L[P],x,M,E,b,C)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let E=c[M],b=w.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function J_(i,t){function e(){let U=!1,tt=new Ie,K=null,xt=new Ie(0,0,0,0);return{setMask:function(ft){K!==ft&&!U&&(i.colorMask(ft,ft,ft,ft),K=ft)},setLocked:function(ft){U=ft},setClear:function(ft,mt,Ut,Zt,lt){lt===!0&&(ft*=Zt,mt*=Zt,Ut*=Zt),tt.set(ft,mt,Ut,Zt),xt.equals(tt)===!1&&(i.clearColor(ft,mt,Ut,Zt),xt.copy(tt))},reset:function(){U=!1,K=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,K=null,xt=null,ft=null;return{setReversed:function(mt){if(tt!==mt){let Ut=t.get("EXT_clip_control");mt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),tt=mt;let Zt=ft;ft=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(mt){mt?vt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(mt){K!==mt&&!U&&(i.depthMask(mt),K=mt)},setFunc:function(mt){if(tt&&(mt=Vf[mt]),xt!==mt){switch(mt){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Nl:i.depthFunc(i.GREATER);break;case Ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=mt}},setLocked:function(mt){U=mt},setClear:function(mt){ft!==mt&&(ft=mt,tt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){U=!1,K=null,xt=null,ft=null,tt=!1}}}function s(){let U=!1,tt=null,K=null,xt=null,ft=null,mt=null,Ut=null,Zt=null,lt=null;return{setTest:function(Ft){U||(Ft?vt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Ft){tt!==Ft&&!U&&(i.stencilMask(Ft),tt=Ft)},setFunc:function(Ft,Yt,St){(K!==Ft||xt!==Yt||ft!==St)&&(i.stencilFunc(Ft,Yt,St),K=Ft,xt=Yt,ft=St)},setOp:function(Ft,Yt,St){(mt!==Ft||Ut!==Yt||Zt!==St)&&(i.stencilOp(Ft,Yt,St),mt=Ft,Ut=Yt,Zt=St)},setLocked:function(Ft){U=Ft},setClear:function(Ft){lt!==Ft&&(i.clearStencil(Ft),lt=Ft)},reset:function(){U=!1,tt=null,K=null,xt=null,ft=null,mt=null,Ut=null,Zt=null,lt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},d={},f={},p=new WeakMap,g=[],v=null,u=!1,m=null,_=null,S=null,y=null,T=null,w=null,x=null,M=new Lt(0,0,0),E=0,b=!1,C=null,I=null,L=null,P=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,et=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=et>=1):z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=et>=2);let Y=null,Q={},ut=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Z=new Ie().fromArray(ut),gt=new Ie().fromArray(Tt);function wt(U,tt,K,xt){let ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(U,mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<K;Ut++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(tt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}let Pt={};Pt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),vt(i.DEPTH_TEST),o.setFunc(zr),rn(!1),Ee(su),vt(i.CULL_FACE),Ye(un);function vt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ot(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Me(U,tt){return f[U]!==tt?(i.bindFramebuffer(U,tt),f[U]=tt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function kt(U,tt){let K=g,xt=!1;if(U){K=p.get(tt),K===void 0&&(K=[],p.set(tt,K));let ft=U.textures;if(K.length!==ft.length||K[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ut=ft.length;mt<Ut;mt++)K[mt]=i.COLOR_ATTACHMENT0+mt;K.length=ft.length,xt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,xt=!0);xt&&i.drawBuffers(K)}function ce(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let ge={[pi]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};ge[gf]=i.MIN,ge[xf]=i.MAX;let $t={[or]:i.ZERO,[vf]:i.ONE,[_f]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[ca]:i.DST_COLOR,[la]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function Ye(U,tt,K,xt,ft,mt,Ut,Zt,lt,Ft){if(U===un){u===!0&&(Ot(i.BLEND),u=!1);return}if(u===!1&&(vt(i.BLEND),u=!0),U!==nc){if(U!==m||Ft!==b){if((_!==pi||T!==pi)&&(i.blendEquation(i.FUNC_ADD),_=pi,T=pi),Ft)switch(U){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",U);break}else switch(U){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",U);break}S=null,y=null,w=null,x=null,M.set(0,0,0),E=0,m=U,b=Ft}return}ft=ft||tt,mt=mt||K,Ut=Ut||xt,(tt!==_||ft!==T)&&(i.blendEquationSeparate(ge[tt],ge[ft]),_=tt,T=ft),(K!==S||xt!==y||mt!==w||Ut!==x)&&(i.blendFuncSeparate($t[K],$t[xt],$t[mt],$t[Ut]),S=K,y=xt,w=mt,x=Ut),(Zt.equals(M)===!1||lt!==E)&&(i.blendColor(Zt.r,Zt.g,Zt.b,lt),M.copy(Zt),E=lt),m=U,b=!1}function ze(U,tt){U.side===$n?Ot(i.CULL_FACE):vt(i.CULL_FACE);let K=U.side===kn;tt&&(K=!K),rn(K),U.blending===Kr&&U.transparent===!1?Ye(un):Ye(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;l.setTest(xt),xt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function rn(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function Ee(U){U!==uf?(vt(i.CULL_FACE),U!==I&&(U===su?i.cullFace(i.BACK):U===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),I=U}function Xn(U){U!==L&&(B&&i.lineWidth(U),L=U)}function Ve(U,tt,K){U?(vt(i.POLYGON_OFFSET_FILL),(P!==tt||N!==K)&&(P=tt,N=K,o.getReversed()&&(tt=-tt,K=-K),i.polygonOffset(tt,K))):Ot(i.POLYGON_OFFSET_FILL)}function _n(U){U?vt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function Mn(U){U===void 0&&(U=i.TEXTURE0+O-1),Y!==U&&(i.activeTexture(U),Y=U)}function yn(U,tt,K){K===void 0&&(Y===null?K=i.TEXTURE0+O-1:K=Y);let xt=Q[K];xt===void 0&&(xt={type:void 0,texture:void 0},Q[K]=xt),(xt.type!==U||xt.texture!==tt)&&(Y!==K&&(i.activeTexture(K),Y=K),i.bindTexture(U,tt||Pt[U]),xt.type=U,xt.texture=tt)}function k(){let U=Q[Y];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Sn(){try{i.compressedTexImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function be(){try{i.texSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function pt(){try{i.texSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function zt(){try{i.texStorage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function D(){try{i.texStorage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function A(){try{i.texImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function V(){try{i.texImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function st(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function nt(U,tt){d[U]!==tt&&(i.pixelStorei(U,tt),d[U]=tt)}function ct(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function dt(U){gt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function J(U,tt){let K=c.get(tt);K===void 0&&(K=new WeakMap,c.set(tt,K));let xt=K.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(tt,U.name),i.uniformBlockBinding(tt,xt,xt),K.set(U,xt))}function j(U,tt,K){let ft=c.get(tt).get(U);a[ft]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,K),a[ft]=K)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,Q={},f={},a={},p=new WeakMap,g=[],v=null,u=!1,m=null,_=null,S=null,y=null,T=null,w=null,x=null,M=new Lt(0,0,0),E=0,b=!1,C=null,I=null,L=null,P=null,N=null,Z.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:vt,disable:Ot,bindFramebuffer:Me,drawBuffers:kt,useProgram:ce,setBlending:Ye,setMaterial:ze,setFlipSided:rn,setCullFace:Ee,setLineWidth:Xn,setPolygonOffset:Ve,setScissorTest:_n,activeTexture:Mn,bindTexture:yn,unbindTexture:k,compressedTexImage2D:Sn,compressedTexImage3D:Se,texImage2D:A,texImage3D:V,pixelStorei:nt,getParameter:st,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:zt,texStorage3D:D,texSubImage2D:be,texSubImage3D:pt,compressedTexSubImage2D:De,compressedTexSubImage3D:Nt,scissor:ct,viewport:dt,reset:ht}}function K_(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,d=new Set,f,p=new WeakMap,g=new Set,v=new FinalizationRegistry(D=>g.delete(D)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return u?new OffscreenCanvas(D,A):Gr("canvas")}function _(D,A,V){let st=1,nt=zt(D);if((nt.width>V||nt.height>V)&&(st=V/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ct=Math.floor(st*nt.width),dt=Math.floor(st*nt.height);f===void 0&&(f=m(ct,dt));let J=A?m(ct,dt):f;return J.width=ct,J.height=dt,J.getContext("2d").drawImage(D,0,0,ct,dt),Bt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ct+"x"+dt+")."),J}else return"data"in D&&Bt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function S(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,A,V,st,nt,ct=!1){if(D!==null){if(i[D]!==void 0)return i[D];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&dt&&(J=dt.R16_EXT),V===i.SHORT&&dt&&(J=dt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),A===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&dt&&(J=dt.RG16_EXT),V===i.SHORT&&dt&&(J=dt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_SHORT&&dt&&(J=dt.RGB16_EXT),V===i.SHORT&&dt&&(J=dt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),A===i.RGBA){let j=ct?zo:jt.getTransfer(nt);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=j===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&dt&&(J=dt.RGBA16_EXT),V===i.SHORT&&dt&&(J=dt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(D,A){let V;return D?A===null||A===Ti||A===ps?V=i.DEPTH24_STENCIL8:A===fn?V=i.DEPTH32F_STENCIL8:A===to&&(V=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ti||A===ps?V=i.DEPTH_COMPONENT24:A===fn?V=i.DEPTH_COMPONENT32F:A===to&&(V=i.DEPTH_COMPONENT16),V}function M(D,A){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Fe&&D.minFilter!==ue?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){let A=new WeakRef(D);n.get(D).__ref=A,g.add(A),v.register(D,A,A)}function b(D){let A=n.get(D).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function C(D){L(D.target)}function I(D){P(D.target)}function L(D){D.removeEventListener("dispose",C),b(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function P(D){D.removeEventListener("dispose",I),b(D),et(D)}function N(){for(let D of g){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):L(A))}g.clear(),d.clear()}function O(D){let A=n.get(D);if(A.__webglInit===void 0)return;let V=D.source,st=p.get(V);if(st){let nt=st[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(D),Object.keys(st).length===0&&p.delete(V)}n.remove(D)}function B(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let V=D.source,st=p.get(V);delete st[A.__cacheKey],o.memory.textures--}function et(D){let A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&L(V),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let ct=0;ct<A.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)i.deleteFramebuffer(A.__webglFramebuffer[nt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let st=D.textures;for(let nt=0,ct=st.length;nt<ct;nt++){let dt=n.get(st[nt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(st[nt])}n.remove(D)}let z=0;function Y(){z=0}function Q(){return z}function ut(D){z=D}function Tt(){let D=z;return D>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function Z(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function gt(D,A){let V=n.get(D);if(D.isVideoTexture&&De(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let st=D.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(V,D,A);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function wt(D,A){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){ze(V,D,A);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function Pt(D,A){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){ze(V,D,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function vt(D,A){let V=n.get(D);if(D.version>0&&V.__version!==D.version){rn(V,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let Ot={[cn]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Fl]:i.MIRRORED_REPEAT},Me={[Fe]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[ue]:i.LINEAR,[sc]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},kt={[Nf]:i.NEVER,[_u]:i.ALWAYS,[Uf]:i.LESS,[xu]:i.LEQUAL,[Ff]:i.EQUAL,[vu]:i.GEQUAL,[Of]:i.GREATER,[kf]:i.NOTEQUAL};function ce(D,A){if(A.type===fn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ue||A.magFilter===sc||A.magFilter===ga||A.magFilter===Zn||A.minFilter===ue||A.minFilter===sc||A.minFilter===ga||A.minFilter===Zn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ot[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ot[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ot[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Me[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Me[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,kt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Fe||A.minFilter!==ga&&A.minFilter!==Zn||A.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ge(D,A){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),E(A));let st=A.source,nt=p.get(st);nt===void 0&&(nt={},p.set(st,nt));let ct=Z(A);if(ct!==D.__cacheKey){nt[ct]===void 0&&(nt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[ct].usedTimes++;let dt=nt[D.__cacheKey];dt!==void 0&&(nt[D.__cacheKey].usedTimes--,dt.usedTimes===0&&B(A)),D.__cacheKey=ct,D.__webglTexture=nt[ct].texture}return V}function $t(D,A,V){return Math.floor(Math.floor(D/V)/A)}function Ye(D,A,V,st){let ct=D.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,st,A.data);else{ct.sort((U,tt)=>U.start-tt.start);let dt=0;for(let U=1;U<ct.length;U++){let tt=ct[dt],K=ct[U],xt=tt.start+tt.count,ft=$t(K.start,A.width,4),mt=$t(tt.start,A.width,4);K.start<=xt+1&&ft===mt&&$t(K.start+K.count-1,A.width,4)===ft?tt.count=Math.max(tt.count,K.start+K.count-tt.start):(++dt,ct[dt]=K)}ct.length=dt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let U=0,tt=ct.length;U<tt;U++){let K=ct[U],xt=Math.floor(K.start/4),ft=Math.ceil(K.count/4),mt=xt%A.width,Ut=Math.floor(xt/A.width),Zt=ft,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,mt,Ut,Zt,lt,V,st,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function ze(D,A,V){let st=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=i.TEXTURE_3D);let nt=ge(D,A),ct=A.source;e.bindTexture(st,D.__webglTexture,i.TEXTURE0+V);let dt=n.get(ct);if(ct.version!==dt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let lt=jt.getPrimaries(jt.workingColorSpace),Ft=A.colorSpace===si?null:jt.getPrimaries(A.colorSpace),Yt=A.colorSpace===si||lt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let j=_(A.image,!1,s.maxTextureSize);j=Nt(A,j);let ht=r.convert(A.format,A.colorSpace),U=r.convert(A.type),tt=w(A.internalFormat,ht,U,A.normalized,A.colorSpace,A.isVideoTexture);ce(st,A);let K,xt=A.mipmaps,ft=A.isVideoTexture!==!0,mt=dt.__version===void 0||nt===!0,Ut=ct.dataReady,Zt=M(A,j);if(A.isDepthTexture)tt=x(A.format===Ei,A.type),mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,tt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,ht,U,null));else if(A.isDataTexture)if(xt.length>0){ft&&mt&&e.texStorage2D(i.TEXTURE_2D,Zt,tt,xt[0].width,xt[0].height);for(let lt=0,Ft=xt.length;lt<Ft;lt++)K=xt[lt],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,ht,U,K.data):e.texImage2D(i.TEXTURE_2D,lt,tt,K.width,K.height,0,ht,U,K.data);A.generateMipmaps=!1}else ft?(mt&&e.texStorage2D(i.TEXTURE_2D,Zt,tt,j.width,j.height),Ut&&Ye(A,j,ht,U)):e.texImage2D(i.TEXTURE_2D,0,tt,j.width,j.height,0,ht,U,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,tt,xt[0].width,xt[0].height,j.depth);for(let lt=0,Ft=xt.length;lt<Ft;lt++)if(K=xt[lt],A.format!==Bn)if(ht!==null)if(ft){if(Ut)if(A.layerUpdates.size>0){let Yt=Ru(K.width,K.height,A.format,A.type);for(let St of A.layerUpdates){let ye=K.data.subarray(St*Yt/K.data.BYTES_PER_ELEMENT,(St+1)*Yt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,K.width,K.height,1,ht,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,j.depth,ht,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,tt,K.width,K.height,j.depth,0,K.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,j.depth,ht,U,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,tt,K.width,K.height,j.depth,0,ht,U,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ft&&mt&&e.texStorage2D(i.TEXTURE_2D,Zt,tt,xt[0].width,xt[0].height);for(let lt=0,Ft=xt.length;lt<Ft;lt++)K=xt[lt],A.format!==Bn?ht!==null?ft?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,tt,K.width,K.height,0,K.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,K.width,K.height,ht,U,K.data):e.texImage2D(i.TEXTURE_2D,lt,tt,K.width,K.height,0,ht,U,K.data)}else if(A.isDataArrayTexture)if(ft){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,tt,j.width,j.height,j.depth),Ut)if(A.layerUpdates.size>0){let lt=Ru(j.width,j.height,A.format,A.type);for(let Ft of A.layerUpdates){let Yt=j.data.subarray(Ft*lt/j.data.BYTES_PER_ELEMENT,(Ft+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,j.width,j.height,1,ht,U,Yt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,U,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,j.width,j.height,j.depth,0,ht,U,j.data);else if(A.isData3DTexture)ft?(mt&&e.texStorage3D(i.TEXTURE_3D,Zt,tt,j.width,j.height,j.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,U,j.data)):e.texImage3D(i.TEXTURE_3D,0,tt,j.width,j.height,j.depth,0,ht,U,j.data);else if(A.isFramebufferTexture){if(mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Zt,tt,j.width,j.height);else{let lt=j.width,Ft=j.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,tt,lt,Ft,0,ht,U,null),lt>>=1,Ft>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let lt=i.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),j.parentNode!==lt){lt.appendChild(j),d.add(A),lt.onpaint=Ft=>{let Yt=Ft.changedElements;for(let St of d)Yt.includes(St.image)&&(St.needsUpdate=!0)},lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Yt=i.RGBA,St=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,St,ye,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ft&&mt){let lt=zt(xt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,tt,lt.width,lt.height)}for(let lt=0,Ft=xt.length;lt<Ft;lt++)K=xt[lt],ft?Ut&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ht,U,K):e.texImage2D(i.TEXTURE_2D,lt,tt,ht,U,K);A.generateMipmaps=!1}else if(ft){if(mt){let lt=zt(j);e.texStorage2D(i.TEXTURE_2D,Zt,tt,lt.width,lt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,U,j)}else e.texImage2D(i.TEXTURE_2D,0,tt,ht,U,j);S(A)&&A.mipmapsAutoUpdate===!0&&y(st),dt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function rn(D,A,V){if(A.image.length!==6)return;let st=ge(D,A),nt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let ct=n.get(nt);if(nt.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+V);let dt=jt.getPrimaries(jt.workingColorSpace),J=A.colorSpace===si?null:jt.getPrimaries(A.colorSpace),j=A.colorSpace===si||dt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ht=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,tt=[];for(let St=0;St<6;St++)!ht&&!U?tt[St]=_(A.image[St],!0,s.maxCubemapSize):tt[St]=U?A.image[St].image:A.image[St],tt[St]=Nt(A,tt[St]);let K=tt[0],xt=r.convert(A.format,A.colorSpace),ft=r.convert(A.type),mt=w(A.internalFormat,xt,ft,A.normalized,A.colorSpace),Ut=A.isVideoTexture!==!0,Zt=ct.__version===void 0||st===!0,lt=nt.dataReady,Ft=M(A,K);ce(i.TEXTURE_CUBE_MAP,A);let Yt;if(A.isDepthTexture){if(mt=x(A.format===Ei,A.type),Zt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,K.width,K.height,0,xt,ft,null)}else if(ht){Ut&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,mt,K.width,K.height);for(let St=0;St<6;St++){Yt=tt[St].mipmaps;for(let ye=0;ye<Yt.length;ye++){let on=Yt[ye];A.format!==Bn?xt!==null?Ut?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye,0,0,on.width,on.height,xt,on.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye,mt,on.width,on.height,0,on.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye,0,0,on.width,on.height,xt,ft,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye,mt,on.width,on.height,0,xt,ft,on.data)}}}else{if(Yt=A.mipmaps,Ut&&Zt){Yt.length>0&&Ft++;let St=zt(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,mt,St.width,St.height)}for(let St=0;St<6;St++)if(U){Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,tt[St].width,tt[St].height,xt,ft,tt[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,tt[St].width,tt[St].height,0,xt,ft,tt[St].data);for(let ye=0;ye<Yt.length;ye++){let ws=Yt[ye].image[St].image;Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye+1,0,0,ws.width,ws.height,xt,ft,ws.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye+1,mt,ws.width,ws.height,0,xt,ft,ws.data)}}else{Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,xt,ft,tt[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,mt,xt,ft,tt[St]);for(let ye=0;ye<Yt.length;ye++){let on=Yt[ye];Ut?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye+1,0,0,xt,ft,on.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ye+1,mt,xt,ft,on.image[St])}}}S(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ct.__version=nt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Ee(D,A,V,st,nt,ct){let dt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),j=w(V.internalFormat,dt,J,V.normalized,V.colorSpace),ht=n.get(A),U=n.get(V);if(U.__renderTarget=A,!ht.__hasExternalTextures){let tt=Math.max(1,A.width>>ct),K=Math.max(1,A.height>>ct);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ct,j,tt,K,A.depth,0,dt,J,null):e.texImage2D(nt,ct,j,tt,K,0,dt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),pt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,nt,U.__webglTexture,0,be(A)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,nt,U.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(D,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let st=A.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ct=x(A.stencilBuffer,nt),dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),ct,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),ct,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,D)}else{let st=A.textures;for(let nt=0;nt<st.length;nt++){let ct=st[nt],dt=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),j=w(ct.internalFormat,dt,J,ct.normalized,ct.colorSpace);pt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(A),j,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(A),j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(D,A,V){let st=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(A.depthTexture);nt.__renderTarget=A;let ct=st?A.depthTexture.image[0]:A.depthTexture.image;(!nt.__webglTexture||ct.width!==A.width||ct.height!==A.height)&&(ct.width=A.width,ct.height=A.height,A.depthTexture.needsUpdate=!0),st?vt(A.depthTexture,0):gt(A.depthTexture,0);let dt=nt.__webglTexture,J=be(A),j=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ht=A.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===us)pt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,dt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,dt,0);else if(A.depthTexture.format===Ei)pt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,dt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(D){let A=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=st}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)Ve(A.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?Ve(A.__webglFramebuffer[0],D,0):Ve(A.__webglFramebuffer,D,0);else if(V){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=i.createRenderbuffer(),Xn(A.__webglDepthbuffer[st],D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Xn(A.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(D,A,V){let st=n.get(D);A!==void 0&&Ee(st.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&_n(D)}function yn(D){let A=D.texture,V=n.get(D),st=n.get(A);D.addEventListener("dispose",I),E(D);let nt=D.textures,ct=D.isWebGLCubeRenderTarget===!0,dt=nt.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=A.version,o.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let j=0;j<A.mipmaps.length;j++)V.__webglFramebuffer[J][j]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(dt)for(let J=0,j=nt.length;J<j;J++){let ht=n.get(nt[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&pt(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<nt.length;J++){let j=nt[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ht=r.convert(j.format,j.colorSpace),U=r.convert(j.type),tt=w(j.internalFormat,ht,U,j.normalized,j.colorSpace,D.isXRRenderTarget===!0),K=be(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,tt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ce(i.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Ee(V.__webglFramebuffer[J][j],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Ee(V.__webglFramebuffer[J],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let J=0,j=nt.length;J<j;J++){let ht=nt[J],U=n.get(ht),tt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),ce(tt,ht),Ee(V.__webglFramebuffer,D,ht,i.COLOR_ATTACHMENT0+J,tt,0),S(ht)&&y(tt)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),ce(J,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)Ee(V.__webglFramebuffer[j],D,A,i.COLOR_ATTACHMENT0,J,j);else Ee(V.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,J,0);S(A)?y(J):A.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&_n(D)}function k(D){let A=D.textures;for(let V=0,st=A.length;V<st;V++){let nt=A[V];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let ct=T(D),dt=n.get(nt).__webglTexture;e.bindTexture(ct,dt),y(ct),e.unbindTexture()}}}let Sn=[];function Se(D){if(D.samples>0){if(pt(D)===!1){let A=D.textures,V=D.width,st=D.height,nt=i.COLOR_BUFFER_BIT,ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(D),J=A.length>1;if(J)for(let ht=0;ht<A.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<A.length;ht++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let U=n.get(A[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,V,st,0,0,V,st,nt,i.NEAREST),a===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+ht),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Sn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<A.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let U=n.get(A[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function be(D){return Math.min(s.maxSamples,D.samples)}function pt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Nt(D,A){let V=D.colorSpace,st=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==Qs&&V!==si&&(jt.getTransfer(V)===fe?(st!==Bn||nt!==In)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),A}function zt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=ut,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=Mn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=pt,this.dispose=N}function j_(i,t){function e(n,s=si){let r,o=jt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return i.BYTE;if(n===fu)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===re)return i.HALF_FLOAT;if(n===mu)return i.ALPHA;if(n===gu)return i.RGB;if(n===Bn)return i.RGBA;if(n===us)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===xa||n===va||n===_a||n===Ma)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===vc||n===_c||n===Mc||n===ya||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===xc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Nc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Oc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===zc||n===Sa||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t2=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ie({vertexShader:Q_,fragmentShader:t2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,d=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",u=new Ou,m={},_=e.getContextAttributes(),S=null,y=null,T=[],w=[],x=new Dt,M=null,E=null,b=new pn;b.viewport=new Ie;let C=new pn;C.viewport=new Ie;let I=[b,C],L=new ec,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=T[Z];return gt===void 0&&(gt=new qr,T[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=T[Z];return gt===void 0&&(gt=new qr,T[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=T[Z];return gt===void 0&&(gt=new qr,T[Z]=gt),gt.getHandSpace()};function O(Z){let gt=w.indexOf(Z.inputSource);if(gt===-1)return;let wt=T[gt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",et);for(let Z=0;Z<T.length;Z++){let gt=w[Z];gt!==null&&(w[Z]=null,T[Z].disconnect(gt))}P=null,N=null,u.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(S),p=null,f=null,d=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Ei:us,Pt=_.stencil?ps:Ti);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ve(f.textureWidth,f.textureHeight,{format:Bn,type:In,depthTexture:new wi(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ve(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function et(Z){for(let gt=0;gt<Z.removed.length;gt++){let wt=Z.removed[gt],Pt=w.indexOf(wt);Pt>=0&&(w[Pt]=null,T[Pt].disconnect(wt))}for(let gt=0;gt<Z.added.length;gt++){let wt=Z.added[gt],Pt=w.indexOf(wt);if(Pt===-1){for(let Ot=0;Ot<T.length;Ot++)if(Ot>=w.length){w.push(wt),Pt=Ot;break}else if(w[Ot]===null){w[Ot]=wt,Pt=Ot;break}if(Pt===-1)break}let vt=T[Pt];vt&&vt.connect(wt)}}function z(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let gt=Z.near,wt=Z.far;u.texture!==null&&(u.depthNear>0&&(gt=u.depthNear),u.depthFar>0&&(wt=u.depthFar)),L.near=C.near=b.near=gt,L.far=C.far=b.far=wt,(P!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,N=L.far),L.layers.mask=Z.layers.mask|6,b.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Pt=Z.parent,vt=L.cameras;z(L,Pt);for(let Ot=0;Ot<vt.length;Ot++)z(vt[Ot],Pt);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,L,Pt)};function Y(Z,gt,wt){wt===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(Z){a=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let Q=null;function ut(Z,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Pt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let kt=0;kt<wt.length;kt++){let ce=wt[kt],ge=null;if(p!==null)ge=p.getViewport(ce);else{let Ye=d.getViewSubImage(f,ce);ge=Ye.viewport,kt===0&&(t.setRenderTargetTextures(y,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(y))}let $t=I[kt];$t===void 0&&($t=new pn,$t.layers.enable(kt),$t.viewport=new Ie,I[kt]=$t),$t.matrix.fromArray(ce.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ce.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ge.x,ge.y,ge.width,ge.height),kt===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push($t)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let kt=d.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&u.init(kt,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let kt=0;kt<wt.length;kt++){let ce=wt[kt].camera;if(ce){let ge=m[ce];ge||(ge=new jo,m[ce]=ge);let $t=d.getCameraImage(ce);ge.sourceTexture=$t}}}}for(let wt=0;wt<T.length;wt++){let Pt=w[wt],vt=T[wt];Pt!==null&&vt!==void 0&&vt.update(Pt,gt,c||o)}Q&&Q(Z,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Tt=new gd;Tt.setAnimationLoop(ut),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},e2=new Kt,Ed=new Vt;Ed.set(-1,0,0,0,1,0,0,0,1);function n2(i,t){function e(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function n(u,m){m.color.getRGB(u.fogColor.value,Tu(i)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,_,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),d(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),f(u,m),m.isMeshPhysicalMaterial&&p(u,m,y)):m.isMeshMatcapMaterial?(r(u,m),g(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),v(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(o(u,m),m.isLineDashedMaterial&&l(u,m)):m.isPointsMaterial?a(u,m,_,S):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,e(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===kn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,e(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===kn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,e(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,e(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,y=_.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(e2.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Ed),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,u.aoMapTransform))}function o(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform))}function l(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function a(u,m,_,S){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*_,u.scale.value=S*.5,m.map&&(u.map.value=m.map,e(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function d(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function f(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function p(u,m,_){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function v(u,m){let _=t.get(m).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i2(i,t,e,n){let s={},r={};function o(_,S){let y=S.program;n.uniformBlockBinding(_,y,s[_.id])}function l(_,S){let y=s[_.id];y===void 0&&(g(_),y=a(_),s[_.id]=y,_.addEventListener("dispose",u));let T=S.program;n.updateUBOMapping(_,T);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function a(_){let S=i.createBuffer(),y=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],y=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let M=y[w];if(Array.isArray(M))for(let E=0,b=M.length;E<b;E++)h(M[E],w,E,T);else h(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,y,T){if(f(_,S,y,T)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let E=0;E<x.length;E++){let b=x[E],C=v(b,!0);d(b,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function f(_,S,y,T){let w=_.value,x=S+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let M=T[x],E=!1;for(let b=0;b<w.length;b++)p(w[b],M,b)===!0&&(E=!0);return E}return p(w,T,x)}function p(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let T=S[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let S=_.uniforms,y=0,T=16;for(let x=0,M=S.length;x<M;x++){let E=Array.isArray(S[x])?S[x]:[S[x]];for(let b=0,C=E.length;b<C;b++){let I=E[b],L=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(S[x])||Array.isArray(I.value),N=y;for(let B=0,et=L.length;B<et;B++){let z=L[B],Y=v(z,P),Q=y%T,ut=Q%Y.boundary,Tt=Q+ut;y+=ut,Tt!==0&&T-Tt<Y.storage&&(y+=T-Tt),B===0&&(N=y),y+=Y.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((y-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let w=y%T;return w>0&&(y+=T-w),_.__size=y,_.__cache={},this}function v(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function u(_){let S=_.target;S.removeEventListener("dispose",u),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:l,dispose:m}}var s2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function r2(){return Gi===null&&(Gi=new ni(s2,16,16,Os,re),Gi.name="DFG_LUT",Gi.minFilter=ue,Gi.magFilter=ue,Gi.wrapS=fi,Gi.wrapT=fi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Xc=class{constructor(t={}){let{canvas:e=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=In}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,u=new Set([uc,hc,cc]),m=new Set([In,Ti,to,ps,oc,ac]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,I=null,L=null,P=null,N=null;this._outputColorSpace=Pe;let O=0,B=0,et=null,z=-1,Y=null,Q=new Ie,ut=new Ie,Tt=null,Z=new Lt(0),gt=0,wt=e.width,Pt=e.height,vt=1,Ot=null,Me=null,kt=new Ie(0,0,wt,Pt),ce=new Ie(0,0,wt,Pt),ge=!1,$t=new Bi,Ye=new zl,ze=!1,rn=!1,Ee=new Kt,Xn=new H,Ve=new Ie,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mn=!1;function yn(){return et===null?vt:1}let k=n;function Sn(R,F){return e.getContext(R,F)}let Se,be,pt,De,Nt,zt,D,A,V,st,nt,ct,dt,J,j,ht,U,tt,K,xt,ft,mt,Ut;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",St,!1),k===null){let F="webgl2";if(k=Sn(F,R),k===null)throw Sn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(R){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ht("WebGLRenderer: "+R.message),R}function Zt(){Se=new gv(k),Se.init(),ft=new j_(k,Se),be=new rv(k,Se,t,ft),pt=new J_(k,Se),be.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),P=k.createFramebuffer(),N=k.createFramebuffer(),De=new _v(k),Nt=new F_,zt=new K_(k,Se,pt,Nt,be,ft,De),D=new mv(b),A=new yg(k),mt=new iv(k,A),V=new xv(k,A,De,mt),st=new yv(k,V,A,mt,De),tt=new Mv(k,be,zt),j=new ov(Nt),nt=new U_(b,D,Se,be,mt,j),ct=new n2(b,Nt),dt=new k_,J=new W_(Se),U=new nv(b,D,pt,st,g,a),ht=new Z_(b,st,be),Ut=new i2(k,De,be,pt),K=new sv(k,Se,De),xt=new vv(k,Se,De),De.programs=nt.programs,b.capabilities=be,b.extensions=Se,b.properties=Nt,b.renderLists=dt,b.shadowMap=ht,b.state=pt,b.info=De}v!==In&&(E=new bv(v,e.width,e.height,l,s,r));let lt=new ku(b,k);this.xr=lt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=Se.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Se.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(R){R!==void 0&&(vt=R,this.setSize(wt,Pt,!1))},this.getSize=function(R){return R.set(wt,Pt)},this.setSize=function(R,F,$=!0){if(lt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=R,Pt=F,e.width=Math.floor(R*vt),e.height=Math.floor(F*vt),$===!0&&(e.style.width=R+"px",e.style.height=F+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(wt*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(R,F,$){wt=R,Pt=F,vt=$,e.width=Math.floor(R*$),e.height=Math.floor(F*$),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(v===In){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(kt)},this.setViewport=function(R,F,$,W){R.isVector4?kt.set(R.x,R.y,R.z,R.w):kt.set(R,F,$,W),pt.viewport(Q.copy(kt).multiplyScalar(yn()).round())},this.getScissor=function(R){return R.copy(ce)},this.setScissor=function(R,F,$,W){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,F,$,W),pt.scissor(ut.copy(ce).multiplyScalar(yn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){pt.setScissorTest(ge=R)},this.setOpaqueSort=function(R){Ot=R},this.setTransparentSort=function(R){Me=R},this.getClearColor=function(R){return R.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,$=!0){let W=0;if(R){let X=!1;if(et!==null){let Mt=et.texture.format;X=u.has(Mt)}if(X){let Mt=et.texture.type,At=m.has(Mt),_t=U.getClearColor(),bt=U.getClearAlpha(),It=_t.r,Xt=_t.g,ee=_t.b;At?(_[0]=It,_[1]=Xt,_[2]=ee,_[3]=bt,k.clearBufferuiv(k.COLOR,0,_)):(S[0]=It,S[1]=Xt,S[2]=ee,S[3]=bt,k.clearBufferiv(k.COLOR,0,S))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),U.dispose(),dt.dispose(),J.dispose(),zt.dispose(),Nt.dispose(),D.dispose(),st.dispose(),V.dispose(),mt.dispose(),Ut.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",w0),lt.removeEventListener("sessionend",T0),Xs.stop()};function Ft(R){R.preventDefault(),yu("WebGLRenderer: Context Lost."),C=!0}function Yt(){yu("WebGLRenderer: Context Restored."),C=!1;let R=De.autoReset,F=ht.enabled,$=ht.autoUpdate,W=ht.needsUpdate,X=ht.type;Zt(),De.autoReset=R,ht.enabled=F,ht.autoUpdate=$,ht.needsUpdate=W,ht.type=X}function St(R){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){let F=R.target;F.removeEventListener("dispose",ye),on(F)}function on(R){ws(R),Nt.remove(R)}function ws(R){let F=Nt.get(R).programs;F!==void 0&&(F.forEach(function($){nt.releaseProgram($)}),R.isShaderMaterial&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,$,W,X,Mt){F===null&&(F=_n);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=gm(R,F,$,W,X);pt.setMaterial(W,At);let bt=$.index,It=1;if(W.wireframe===!0){if(bt=V.getWireframeAttribute($),bt===void 0)return;It=2}let Xt=$.drawRange,ee=$.attributes.position,Rt=Xt.start*It,ne=(Xt.start+Xt.count)*It;Mt!==null&&(Rt=Math.max(Rt,Mt.start*It),ne=Math.min(ne,(Mt.start+Mt.count)*It)),bt!==null?(Rt=Math.max(Rt,0),ne=Math.min(ne,bt.count)):ee!=null&&(Rt=Math.max(Rt,0),ne=Math.min(ne,ee.count));let Ze=ne-Rt;if(Ze<0||Ze===1/0)return;mt.setup(X,W,_t,$,bt);let Ce,Ae=K;if(bt!==null&&(Ce=A.get(bt),Ae=xt,Ae.setIndex(Ce)),X.isMesh)W.wireframe===!0?(pt.setLineWidth(W.wireframeLinewidth*yn()),Ae.setMode(k.LINES)):Ae.setMode(k.TRIANGLES);else if(X.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),pt.setLineWidth(bn*yn()),X.isLineSegments?Ae.setMode(k.LINES):X.isLineLoop?Ae.setMode(k.LINE_LOOP):Ae.setMode(k.LINE_STRIP)}else X.isPoints?Ae.setMode(k.POINTS):X.isSprite&&Ae.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,Ct=X._multiDrawCounts,Fn=X._multiDrawCount,xe=bt?A.get(bt).bytesPerElement:1,qs=Nt.get(W).currentProgram.getUniforms();for(let wn=0;wn<Fn;wn++)qs.setValue(k,"_gl_DrawID",wn),Ae.render(bn[wn]/xe,Ct[wn])}else if(X.isInstancedMesh)Ae.renderInstances(Rt,Ze,X.count);else if($.isInstancedBufferGeometry){let bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ct=Math.min($.instanceCount,bn);Ae.renderInstances(Rt,Ze,Ct)}else Ae.render(Rt,Ze)};function b0(R,F,$,W){I!==null&&R.isNodeMaterial&&I.setObject(W,R),ze===!0&&j.setState(R,$,!1),R.transparent===!0&&R.side===$n&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,Po(R,F,W),R.side=Fs,R.needsUpdate=!0,Po(R,F,W),R.side=$n):Po(R,F,W)}this.compile=function(R,F,$=null){$===null&&($=R),I!==null&&I.renderStart(R,F,$),w=J.get($),w.init(F),M.push(w),$.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),rn=this.localClippingEnabled,ze=j.init(this.clippingPlanes,rn),ze===!0&&j.setGlobalState(this.clippingPlanes,F),I!==null&&ht.render(w.state.shadowsArray,$,F);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){let _t=Mt[At];b0(_t,$,F,X),W.add(_t)}else b0(Mt,$,F,X),W.add(Mt)}),w=M.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(R,F,$=null){let W=this.compile(R,F,$);return new Promise(X=>{function Mt(){if(W.forEach(function(At){let bt=Nt.get(At).currentProgram;(bt===void 0||bt.isReady())&&W.delete(At)}),W.size===0){X(R);return}setTimeout(Mt,10)}Se.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Eh=null;function pm(R){Eh&&Eh(R)}function w0(){Xs.stop()}function T0(){Xs.start()}let Xs=new gd;Xs.setAnimationLoop(pm),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(R){Eh=R,lt.setAnimationLoop(R),R===null?Xs.stop():Xs.start()},lt.addEventListener("sessionstart",w0),lt.addEventListener("sessionend",T0),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,F);let $=lt.enabled===!0&&lt.isPresenting===!0,W=E!==null&&(et===null||$)&&E.begin(b,et);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,F,et),w=J.get(R,M.length),w.init(F),w.state.textureUnits=zt.getTextureUnits(),M.push(w),Ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ye.setFromArrayCamera(F):$t.setFromProjectionMatrix(Ee,di,F.reversedDepth),rn=this.localClippingEnabled,ze=j.init(this.clippingPlanes,rn),T=dt.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let At=b.xr.getDepthSensingMesh();At!==null&&Ah(At,F,-1/0,b.sortObjects)}Ah(R,F,0,b.sortObjects),T.finish(),I!==null&&I.updateLights(w.state.lightsArray),b.sortObjects===!0&&T.sort(Ot,Me),Mn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Mn&&U.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ze===!0&&j.beginShadows();let X=w.state.shadowsArray;if(ht.render(X,R,F),ze===!0&&j.endShadows(),(W&&E.hasRenderPass())===!1){let At=T.opaque,_t=T.transmissive;if(w.setupLights(),F.isArrayCamera){let bt=F.cameras;if(_t.length>0)for(let It=0,Xt=bt.length;It<Xt;It++){let ee=bt[It];A0(At,_t,R,ee)}Mn&&U.render(R);for(let It=0,Xt=bt.length;It<Xt;It++){let ee=bt[It];E0(T,R,ee,ee.viewport)}}else _t.length>0&&A0(At,_t,R,F),Mn&&U.render(R),E0(T,R,F)}et!==null&&B===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),W&&E.end(b),R.isScene===!0&&R.onAfterRender(b,R,F),mt.resetDefaultState(),z=-1,Y=null,M.pop(),M.length>0?(w=M[M.length-1],zt.setTextureUnits(w.state.textureUnits),ze===!0&&j.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,I!==null&&I.renderEnd()};function Ah(R,F,$,W){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let At=F.isArrayCamera?Ye:$t;if(!R.frustumCulled||R.intersectsFrustum(At)){W&&Ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);let _t=st.update(R),bt=R.material;bt.visible&&T.push(R,_t,bt,$,Ve.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let At=F.isArrayCamera?Ye:$t;if(!R.frustumCulled||R.intersectsFrustum(At)){let _t=st.update(R),bt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ve.copy(R.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ve.copy(_t.boundingSphere.center)),Ve.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(bt)){let It=_t.groups;for(let Xt=0,ee=It.length;Xt<ee;Xt++){let Rt=It[Xt],ne=bt[Rt.materialIndex];ne&&ne.visible&&T.push(R,_t,ne,$,Ve.z,Rt,F)}}else bt.visible&&T.push(R,_t,bt,$,Ve.z,null,F)}}}let Mt=R.children;for(let At=0,_t=Mt.length;At<_t;At++)Ah(Mt[At],F,$,W)}function E0(R,F,$,W){let{opaque:X,transmissive:Mt,transparent:At}=R;w.setupLightsView($),ze===!0&&j.setGlobalState(b.clippingPlanes,$),W&&pt.viewport(Q.copy(W)),X.length>0&&nl(X,F,$),Mt.length>0&&nl(Mt,F,$),At.length>0&&nl(At,F,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function A0(R,F,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Rt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new ve(1,1,{generateMipmaps:!0,type:Rt?re:In,minFilter:Zn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let Mt=w.state.transmissionRenderTarget[W.id],At=W.viewport||Q;Mt.setSize(At.z*b.transmissionResolutionScale,At.w*b.transmissionResolutionScale);let _t=b.getRenderTarget(),bt=b.getActiveCubeFace(),It=b.getActiveMipmapLevel();b.setRenderTarget(Mt),b.getClearColor(Z),gt=b.getClearAlpha(),gt<1&&b.setClearColor(16777215,.5),b.clear(),Mn&&U.render($);let Xt=b.toneMapping;b.toneMapping=Pn;let ee=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),ze===!0&&j.setGlobalState(b.clippingPlanes,W),nl(R,$,W),zt.updateMultisampleRenderTarget(Mt),zt.updateRenderTargetMipmap(Mt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ne=0,Ze=F.length;ne<Ze;ne++){let Ce=F[ne],{object:Ae,geometry:bn,material:Ct,group:Fn}=Ce;if(Ct.side===$n&&Ae.layers.test(W.layers)){let xe=Ct.side;Ct.side=kn,Ct.needsUpdate=!0,R0(Ae,$,W,bn,Ct,Fn),Ct.side=xe,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(zt.updateMultisampleRenderTarget(Mt),zt.updateRenderTargetMipmap(Mt))}b.setRenderTarget(_t,bt,It),b.setClearColor(Z,gt),ee!==void 0&&(W.viewport=ee),b.toneMapping=Xt}function nl(R,F,$){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Mt=R.length;X<Mt;X++){let At=R[X],{object:_t,geometry:bt,group:It}=At,Xt=At.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),_t.layers.test($.layers)&&R0(_t,F,$,bt,Xt,It)}}function R0(R,F,$,W,X,Mt){I!==null&&X.isNodeMaterial&&I.setObject(R,X),R.onBeforeRender(b,F,$,W,X,Mt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(b,F,$,W,R,Mt),X.transparent===!0&&X.side===$n&&X.forceSinglePass===!1?(X.side=kn,X.needsUpdate=!0,b.renderBufferDirect($,F,W,X,R,Mt),X.side=Fs,X.needsUpdate=!0,b.renderBufferDirect($,F,W,X,R,Mt),X.side=$n):b.renderBufferDirect($,F,W,X,R,Mt),R.onAfterRender(b,F,$,W,X,Mt)}function C0(R){let F=0;for(let $ of R)$.texture!==null&&F++;return F}function Po(R,F,$){F.isScene!==!0&&(F=_n);let W=Nt.get(R),X=w.state.lights,Mt=w.state.shadowsArray,At=X.state.version,_t=nt.getParameters(R,X.state,Mt,F,$,w.state.lightProbeGridArray),bt=nt.getProgramCacheKey(_t),It=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Xt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=D.get(R.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,It===void 0&&(R.addEventListener("dispose",ye),It=new Map,W.programs=It,W.programVariants=new Map);let ee=It.get(bt);if(ee!==void 0){if(W.currentProgram===ee&&W.lightsStateVersion===At)return I0(R,_t),ee}else _t.uniforms=nt.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,$,_t),R.onBeforeCompile(_t,b),ee=nt.acquireProgram(_t,bt),It.set(bt,ee),W.uniforms=_t.uniforms;let Rt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Rt.clippingPlanes=j.uniform),I0(R,_t),W.needsLights=vm(R),W.lightsStateVersion=At,W.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=C0(w.state.lightProbeGridArray),W.currentProgram=ee,W.uniformsList=null,ee}function mm(R,F,$,W,X){let Mt=Nt.get(R),At=Mt.currentProgram.id+","+W+","+X,_t=Mt.programVariants.get(At);return _t===void 0?(_t=Po(R,F,$),Mt.programVariants.set(At,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=W,Mt.toneMapping=X),_t}function P0(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=no.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function I0(R,F){let $=Nt.get(R);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function gm(R,F,$,W,X){F.isScene!==!0&&(F=_n),zt.resetTextureUnits();let Mt=F.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,_t=et===null?b.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:jt.workingColorSpace,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,It=D.get(W.envMap||At,bt),Xt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ee=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!$.morphAttributes.position,ne=!!$.morphAttributes.normal,Ze=!!$.morphAttributes.color,Ce=Pn;W.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ce=b.toneMapping);let Ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=Ae!==void 0?Ae.length:0,Ct=Nt.get(W),Fn=w.state.lights;if(ze===!0&&(rn===!0||R!==Y)){let He=R===Y&&W.id===z;j.setState(W,R,He)}let xe=!1,qs=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Fn.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==It||W.fog===!0&&Ct.fog!==Mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==j.numPlanes||Ct.numIntersection!==j.numIntersection)||Ct.vertexAlphas!==Xt||Ct.vertexTangents!==ee||Ct.morphTargets!==Rt||Ct.morphNormals!==ne||Ct.morphColors!==Ze||Ct.morphTargetsCount!==bn||Ct.numLightProbeGrids!==C0(w.state.lightProbeGridArray)?xe=!0:(Ct.outputColorSpace!==_t||Ct.toneMapping!==Ce)&&(qs=!0):(xe=!0,Ct.__version=W.version);let wn=Ct.currentProgram;(xe===!0||qs===!0)&&(wn=qs===!0?mm(W,F,X,_t,Ce):Po(W,F,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,wn,Ct));let il=!1,Ts=!1,Ys=!1,he=wn.getUniforms(),dn=Ct.uniforms;if(pt.useProgram(wn.program)&&(il=!0,Ts=!0,Ys=!0),W.id!==z&&(z=W.id,Ts=!0),il||Y!==R){pt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),he.setValue(k,"projectionMatrix",R.projectionMatrix),he.setValue(k,"viewMatrix",R.matrixWorldInverse);let an=he.map.cameraPosition;an!==void 0&&an.setValue(k,Xn.setFromMatrixPosition(R.matrixWorld)),be.logarithmicDepthBuffer&&he.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Ts=!0,Ys=!0)}if(Ct.needsLights&&(Fn.state.sunShadowMap.length>0&&he.setValue(k,"sunShadowMap",Fn.state.sunShadowMap,zt),Fn.state.directionalShadowMap.length>0&&he.setValue(k,"directionalShadowMap",Fn.state.directionalShadowMap,zt),Fn.state.spotShadowMap.length>0&&he.setValue(k,"spotShadowMap",Fn.state.spotShadowMap,zt),Fn.state.pointShadowMap.length>0&&he.setValue(k,"pointShadowMap",Fn.state.pointShadowMap,zt)),X.isSkinnedMesh){he.setOptional(k,X,"bindMatrix"),he.setOptional(k,X,"bindMatrixInverse");let He=X.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),he.setValue(k,"boneTexture",He.boneTexture,zt))}X.isBatchedMesh&&(he.setOptional(k,X,"batchingTexture"),he.setValue(k,"batchingTexture",X._matricesTexture,zt),he.setOptional(k,X,"batchingIdTexture"),he.setValue(k,"batchingIdTexture",X._indirectTexture,zt),he.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(k,"batchingColorTexture",X._colorsTexture,zt));let vi=$.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&tt.update(X,$,wn),(Ts||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,he.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(dn.envMapIntensity.value=F.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=r2()),Ts){if(he.setValue(k,"toneMappingExposure",b.toneMappingExposure),Ct.needsLights&&xm(dn,Ys),Mt&&W.fog===!0&&ct.refreshFogUniforms(dn,Mt),ct.refreshMaterialUniforms(dn,W,vt,Pt,w.state.transmissionRenderTarget[R.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let He=y,an=0;for(let ns of w.state.lightProbeGridArray)ns.texture!==null&&(He.textures[an]=ns.texture,He.min[an]=ns.boundingBox.min,He.max[an]=ns.boundingBox.max,He.resolution[an]=ns.resolution,an++);for(let ns in He)He[ns].length=an;dn.probesSH.value=He.textures,dn.probesMin.value=He.min,dn.probesMax.value=He.max,dn.probesResolution.value=He.resolution}no.upload(k,P0(Ct),dn,zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(no.upload(k,P0(Ct),dn,zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(k,"center",X.center),he.setValue(k,"modelViewMatrix",X.modelViewMatrix),he.setValue(k,"normalMatrix",X.normalMatrix),he.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let He=W.uniformsGroups;for(let an=0,ns=He.length;an<ns;an++){let L0=He[an];Ut.update(L0,wn),Ut.bind(L0,wn)}}return wn}function xm(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function vm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(R,F,$){let W=Nt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Nt.get(R.texture).__webglTexture=F,Nt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let $=Nt.get(R);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,$=0){et=R,O=F,B=$;let W=null,X=!1,Mt=!1;if(R){let _t=Nt.get(R);if(_t.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,_t.__webglFramebuffer),Q.copy(R.viewport),ut.copy(R.scissor),Tt=R.scissorTest,pt.viewport(Q),pt.scissor(ut),pt.setScissorTest(Tt),z=-1;return}else if(_t.__webglFramebuffer===void 0)zt.setupRenderTarget(R);else if(_t.__hasExternalTextures)zt.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xt=R.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&Nt.has(Xt)&&(R.width!==Xt.image.width||R.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(R)}}let bt=R.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(Mt=!0);let It=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(It[F])?W=It[F][$]:W=It[F],X=!0):R.samples>0&&zt.useMultisampledRTT(R)===!1?W=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(It)?W=It[$]:W=It,Q.copy(R.viewport),ut.copy(R.scissor),Tt=R.scissorTest}else Q.copy(kt).multiplyScalar(vt).floor(),ut.copy(ce).multiplyScalar(vt).floor(),Tt=ge;if($!==0&&(W=L),pt.bindFramebuffer(k.FRAMEBUFFER,W)&&pt.drawBuffers(R,W),pt.viewport(Q),pt.scissor(ut),pt.setScissorTest(Tt),X){let _t=Nt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,$)}else if(Mt){let _t=F;for(let bt=0;bt<R.textures.length;bt++){let It=Nt.get(R.textures[bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+bt,It.__webglTexture,$,_t)}}else if(R!==null&&$!==0){let _t=Nt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_t.__webglTexture,$)}z=-1};function D0(R){let F=Nt.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=be.textureFormatReadable(R.format),F.__typeReadable=be.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,$,W,X,Mt,At,_t=0){if(!(R&&R.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At],Array.isArray(bt)&&(bt=bt[0])),bt){pt.bindFramebuffer(k.FRAMEBUFFER,bt);try{let It=R.textures[_t],Xt=It.format,ee=It.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let Rt=D0(It);if(Rt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-W&&$>=0&&$<=R.height-X&&k.readPixels(F,$,W,X,ft.convert(Xt),ft.convert(ee),Mt)}finally{let It=et!==null?Nt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,F,$,W,X,Mt,At,_t=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At],Array.isArray(bt)&&(bt=bt[0])),bt)if(F>=0&&F<=R.width-W&&$>=0&&$<=R.height-X){pt.bindFramebuffer(k.FRAMEBUFFER,bt);let It=R.textures[_t],Xt=It.format,ee=It.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_t);let Rt=D0(It);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.bufferData(k.PIXEL_PACK_BUFFER,Mt.byteLength,k.STREAM_READ),k.readPixels(F,$,W,X,ft.convert(Xt),ft.convert(ee),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ze=et!==null?Nt.get(et).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,Ze);let Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Gf(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ne),k.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,$=0){let W=Math.pow(2,-$),X=Math.floor(R.image.width*W),Mt=Math.floor(R.image.height*W),At=F!==null?F.x:0,_t=F!==null?F.y:0;zt.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,At,_t,X,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(R,F,$=null,W=null,X=0,Mt=0){let At,_t,bt,It,Xt,ee,Rt,ne,Ze,Ce=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if($!==null)At=$.max.x-$.min.x,_t=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Xt=$.min.y,ee=$.isBox3?$.min.z:0;else{let he=Math.pow(2,-X);At=Math.floor(Ce.width*he),_t=Math.floor(Ce.height*he),R.isDataArrayTexture?bt=Ce.depth:R.isData3DTexture?bt=Math.floor(Ce.depth*he):bt=1,It=0,Xt=0,ee=0}W!==null?(Rt=W.x,ne=W.y,Ze=W.z):(Rt=0,ne=0,Ze=0);let Ae=ft.convert(F.format),bn=ft.convert(F.type),Ct;F.isData3DTexture?(zt.setTexture3D(F,0),Ct=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(zt.setTexture2DArray(F,0),Ct=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(F,0),Ct=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Fn=pt.getParameter(k.UNPACK_ROW_LENGTH),xe=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),qs=pt.getParameter(k.UNPACK_SKIP_PIXELS),wn=pt.getParameter(k.UNPACK_SKIP_ROWS),il=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,It),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,ee);let Ts=R.isDataArrayTexture||R.isData3DTexture,Ys=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let he=Nt.get(R),dn=Nt.get(F),vi=Nt.get(he.__renderTarget),He=Nt.get(dn.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,vi.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let an=0;an<bt;an++)Ts&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,X,ee+an),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(F).__webglTexture,Mt,Ze+an)),k.blitFramebuffer(It,Xt,It+At,Xt+_t,Rt,ne,Rt+At,ne+_t,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Nt.has(R)){let he=Nt.get(R),dn=Nt.get(F);pt.bindFramebuffer(k.READ_FRAMEBUFFER,P),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let vi=0;vi<bt;vi++)Ts?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.__webglTexture,X,ee+vi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,he.__webglTexture,X),Ys?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,Mt,Ze+vi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,Mt),X!==0?k.blitFramebuffer(It,Xt,It+At,Xt+_t,Rt,ne,Rt+At,ne+_t,k.COLOR_BUFFER_BIT,k.NEAREST):Ys?k.copyTexSubImage3D(Ct,Mt,Rt,ne,Ze+vi,It,Xt,At,_t):k.copyTexSubImage2D(Ct,Mt,Rt,ne,It,Xt,At,_t);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ys?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Ct,Mt,Rt,ne,Ze,At,_t,bt,Ae,bn,Ce.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ct,Mt,Rt,ne,Ze,At,_t,bt,Ae,Ce.data):k.texSubImage3D(Ct,Mt,Rt,ne,Ze,At,_t,bt,Ae,bn,Ce):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Mt,Rt,ne,At,_t,Ae,bn,Ce.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Mt,Rt,ne,Ce.width,Ce.height,Ae,Ce.data):k.texSubImage2D(k.TEXTURE_2D,Mt,Rt,ne,At,_t,Ae,bn,Ce);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Fn),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,qs),pt.pixelStorei(k.UNPACK_SKIP_ROWS,wn),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,il),Mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Ct),pt.unbindTexture()},this.initRenderTarget=function(R){Nt.get(R).__webglFramebuffer===void 0&&zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?zt.setTextureCube(R,0):R.isData3DTexture?zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?zt.setTexture2DArray(R,0):zt.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){O=0,B=0,et=null,pt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var $c=class extends na{constructor(t){super(t),this.type=re}parse(t){let o=function(M,E){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},d=function(M,E,b){E=E||1024;let I=M.pos,L=-1,P=0,N="",O=String.fromCharCode.apply(null,new Uint16Array(M.subarray(I,I+128)));for(;0>(L=O.indexOf(`
`))&&P<E&&I<M.byteLength;)N+=O,P+=O.length,I+=128,O=String.fromCharCode.apply(null,new Uint16Array(M.subarray(I,I+128)));return-1<L?(b!==!1&&(M.pos+=P+L+1),N+O.slice(0,L)):!1},f=function(M){let E=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,O;for((M.pos>=M.byteLength||!(N=d(M)))&&o(1,"no header found"),(O=N.match(E))||o(3,"bad initial token"),P.valid|=1,P.programtype=O[1],P.string+=N+`
`;N=d(M),N!==!1;){if(P.string+=N+`
`,N.charAt(0)==="#"){P.comments+=N+`
`;continue}if((O=N.match(b))&&(P.gamma=parseFloat(O[1])),(O=N.match(C))&&(P.exposure=parseFloat(O[1])),(O=N.match(I))&&(P.valid|=2,P.format=O[1]),(O=N.match(L))&&(P.valid|=4,P.height=parseInt(O[1],10),P.width=parseInt(O[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},p=function(M,E,b){let C=E;if(C<8||C>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);C!==(M[2]<<8|M[3])&&o(3,"wrong scanline width");let I=new Uint8Array(4*E*b);I.length||o(4,"unable to allocate buffer space");let L=0,P=0,N=4*C,O=new Uint8Array(4),B=new Uint8Array(N),et=b;for(;et>0&&P<M.byteLength;){P+4>M.byteLength&&o(1),O[0]=M[P++],O[1]=M[P++],O[2]=M[P++],O[3]=M[P++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=C)&&o(3,"bad rgbe scanline format");let z=0,Y;for(;z<N&&P<M.byteLength;){Y=M[P++];let ut=Y>128;if(ut&&(Y-=128),(Y===0||z+Y>N)&&o(3,"bad scanline data"),ut){let Tt=M[P++];for(let Z=0;Z<Y;Z++)B[z++]=Tt}else B.set(M.subarray(P,P+Y),z),z+=Y,P+=Y}let Q=C;for(let ut=0;ut<Q;ut++){let Tt=0;I[L]=B[ut+Tt],Tt+=C,I[L+1]=B[ut+Tt],Tt+=C,I[L+2]=B[ut+Tt],Tt+=C,I[L+3]=B[ut+Tt],L+=4}et--}return I},g=function(M,E,b,C){let I=M[E+3],L=Math.pow(2,I-128)/255;b[C+0]=M[E+0]*L,b[C+1]=M[E+1]*L,b[C+2]=M[E+2]*L,b[C+3]=1},v=function(M,E,b,C){let I=M[E+3],L=Math.pow(2,I-128)/255;b[C+0]=Si.toHalfFloat(Math.min(M[E+0]*L,65504)),b[C+1]=Si.toHalfFloat(Math.min(M[E+1]*L,65504)),b[C+2]=Si.toHalfFloat(Math.min(M[E+2]*L,65504)),b[C+3]=Si.toHalfFloat(1)},u=new Uint8Array(t);u.pos=0;let m=f(u),_=m.width,S=m.height,y=p(u.subarray(u.pos),_,S),T,w,x;switch(this.type){case fn:x=y.length/4;let M=new Float32Array(x*4);for(let b=0;b<x;b++)g(y,b*4,M,b*4);T=M,w=fn;break;case re:x=y.length/4;let E=new Uint16Array(x*4);for(let b=0;b<x;b++)v(y,b*4,E,b*4);T=E,w=re;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:S,data:T,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:Qs,minFilter:ue,magFilter:ue,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Wi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},o2=new ds(-1,1,1,-1,0,1),Bu=class extends qn{constructor(){super(),this.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new On([0,2,0,0,2,0],2))}},a2=new Bu,ri=class{constructor(t){this._mesh=new Ne(a2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,o2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var oo=class extends xn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=gn.clone(t.uniforms),this.material=new ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ri(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zc=class extends xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Jc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:re}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oo(Wi),this.copyPass.material.blending=un,this.timer=new aa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(o instanceof Aa?n=!0:o instanceof Zc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends xn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Lt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Ra={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Dt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Kt},cameraProjectionMatrixInverse:{value:new Kt},cameraWorldMatrix:{value:new Kt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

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
		}`},Ca={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},jc={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Ad(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=l2(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let l=e[o],a=2*Math.PI*l/n,c=new H(Math.cos(a),Math.sin(a),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ni(s,t,t);return r.wrapS=cn,r.wrapT=cn,r.needsUpdate=!0,r}function l2(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var Pa={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:zu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Dt},cameraProjectionMatrixInverse:{value:new Kt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function zu(i,t,e){let n=c2(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function c2(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new H(Math.cos(r),Math.sin(r),o))}return n}var Qc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),l=(t+e)*o,a=Math.floor(t+l),c=Math.floor(e+l),h=(3-Math.sqrt(3))/6,d=(a+c)*h,f=a-d,p=c-d,g=t-f,v=e-p,u,m;g>v?(u=1,m=0):(u=0,m=1);let _=g-u+h,S=v-m+h,y=g-1+2*h,T=v-1+2*h,w=a&255,x=c&255,M=this.perm[w+this.perm[x]]%12,E=this.perm[w+u+this.perm[x+m]]%12,b=this.perm[w+1+this.perm[x+1]]%12,C=.5-g*g-v*v;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[M],g,v));let I=.5-_*_-S*S;I<0?s=0:(I*=I,s=I*I*this._dot(this.grad3[E],_,S));let L=.5-y*y-T*T;return L<0?r=0:(L*=L,r=L*L*this._dot(this.grad3[b],y,T)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,l,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),f=Math.floor(n+c),p=1/6,g=(h+d+f)*p,v=h-g,u=d-g,m=f-g,_=t-v,S=e-u,y=n-m,T,w,x,M,E,b;_>=S?S>=y?(T=1,w=0,x=0,M=1,E=1,b=0):_>=y?(T=1,w=0,x=0,M=1,E=0,b=1):(T=0,w=0,x=1,M=1,E=0,b=1):S<y?(T=0,w=0,x=1,M=0,E=1,b=1):_<y?(T=0,w=1,x=0,M=0,E=1,b=1):(T=0,w=1,x=0,M=1,E=1,b=0);let C=_-T+p,I=S-w+p,L=y-x+p,P=_-M+2*p,N=S-E+2*p,O=y-b+2*p,B=_-1+3*p,et=S-1+3*p,z=y-1+3*p,Y=h&255,Q=d&255,ut=f&255,Tt=this.perm[Y+this.perm[Q+this.perm[ut]]]%12,Z=this.perm[Y+T+this.perm[Q+w+this.perm[ut+x]]]%12,gt=this.perm[Y+M+this.perm[Q+E+this.perm[ut+b]]]%12,wt=this.perm[Y+1+this.perm[Q+1+this.perm[ut+1]]]%12,Pt=.6-_*_-S*S-y*y;Pt<0?s=0:(Pt*=Pt,s=Pt*Pt*this._dot3(this.grad3[Tt],_,S,y));let vt=.6-C*C-I*I-L*L;vt<0?r=0:(vt*=vt,r=vt*vt*this._dot3(this.grad3[Z],C,I,L));let Ot=.6-P*P-N*N-O*O;Ot<0?o=0:(Ot*=Ot,o=Ot*Ot*this._dot3(this.grad3[gt],P,N,O));let Me=.6-B*B-et*et-z*z;return Me<0?l=0:(Me*=Me,l=Me*Me*this._dot3(this.grad3[wt],B,et,z)),32*(s+r+o+l)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,l=this.perm,a=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,d,f,p,g,v=(t+e+n+s)*a,u=Math.floor(t+v),m=Math.floor(e+v),_=Math.floor(n+v),S=Math.floor(s+v),y=(u+m+_+S)*c,T=u-y,w=m-y,x=_-y,M=S-y,E=t-T,b=e-w,C=n-x,I=s-M,L=E>b?32:0,P=E>C?16:0,N=b>C?8:0,O=E>I?4:0,B=b>I?2:0,et=C>I?1:0,z=L+P+N+O+B+et,Y=o[z][0]>=3?1:0,Q=o[z][1]>=3?1:0,ut=o[z][2]>=3?1:0,Tt=o[z][3]>=3?1:0,Z=o[z][0]>=2?1:0,gt=o[z][1]>=2?1:0,wt=o[z][2]>=2?1:0,Pt=o[z][3]>=2?1:0,vt=o[z][0]>=1?1:0,Ot=o[z][1]>=1?1:0,Me=o[z][2]>=1?1:0,kt=o[z][3]>=1?1:0,ce=E-Y+c,ge=b-Q+c,$t=C-ut+c,Ye=I-Tt+c,ze=E-Z+2*c,rn=b-gt+2*c,Ee=C-wt+2*c,Xn=I-Pt+2*c,Ve=E-vt+3*c,_n=b-Ot+3*c,Mn=C-Me+3*c,yn=I-kt+3*c,k=E-1+4*c,Sn=b-1+4*c,Se=C-1+4*c,be=I-1+4*c,pt=u&255,De=m&255,Nt=_&255,zt=S&255,D=l[pt+l[De+l[Nt+l[zt]]]]%32,A=l[pt+Y+l[De+Q+l[Nt+ut+l[zt+Tt]]]]%32,V=l[pt+Z+l[De+gt+l[Nt+wt+l[zt+Pt]]]]%32,st=l[pt+vt+l[De+Ot+l[Nt+Me+l[zt+kt]]]]%32,nt=l[pt+1+l[De+1+l[Nt+1+l[zt+1]]]]%32,ct=.6-E*E-b*b-C*C-I*I;ct<0?h=0:(ct*=ct,h=ct*ct*this._dot4(r[D],E,b,C,I));let dt=.6-ce*ce-ge*ge-$t*$t-Ye*Ye;dt<0?d=0:(dt*=dt,d=dt*dt*this._dot4(r[A],ce,ge,$t,Ye));let J=.6-ze*ze-rn*rn-Ee*Ee-Xn*Xn;J<0?f=0:(J*=J,f=J*J*this._dot4(r[V],ze,rn,Ee,Xn));let j=.6-Ve*Ve-_n*_n-Mn*Mn-yn*yn;j<0?p=0:(j*=j,p=j*j*this._dot4(r[st],Ve,_n,Mn,yn));let ht=.6-k*k-Sn*Sn-Se*Se-be*be;return ht<0?g=0:(ht*=ht,g=ht*ht*this._dot4(r[nt],k,Sn,Se,be)),27*(h+d+f+p+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Ia=class i extends xn{constructor(t,e,n=512,s=512,r,o,l){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ad(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ve(this.width,this.height,{type:re,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ie({defines:Object.assign({},Ra.defines),uniforms:gn.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,blending:un,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ta,this.normalMaterial.blending=un,this.pdMaterial=new ie({defines:Object.assign({},Pa.defines),uniforms:gn.clone(Pa.uniforms),vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ie({defines:Object.assign({},Ca.defines),uniforms:gn.clone(Ca.uniforms),vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,blending:un}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ie({uniforms:gn.clone(Wi.uniforms),vertexShader:Wi.vertexShader,fragmentShader:Wi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ca,blendDst:or,blendEquation:pi,blendSrcAlpha:la,blendDstAlpha:or,blendEquationAlpha:pi}),this.blendMaterial=new ie({uniforms:gn.clone(jc.uniforms),vertexShader:jc.vertexShader,fragmentShader:jc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:nc,blendSrc:ca,blendDst:or,blendEquation:pi,blendSrcAlpha:la,blendDstAlpha:or,blendEquationAlpha:pi}),this._fsQuad=new ri(null),this._originalClearColor=new Lt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),l!==void 0&&this.updatePdMaterial(l)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new wi;s.format=Ei,s.type=ps,this.normalRenderTarget=new ve(this.width,this.height,{minFilter:Fe,magFilter:Fe,type:re,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=zu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=un,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=un,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=un,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Qc,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let a=o,c=l;s[(o*t+l)*4]=(e.noise(a,c)*.5+.5)*255,s[(o*t+l)*4+1]=(e.noise(a+t,c)*.5+.5)*255,s[(o*t+l)*4+2]=(e.noise(a,c+t)*.5+.5)*255,s[(o*t+l)*4+3]=(e.noise(a+t,c+t)*.5+.5)*255}let r=new ni(s,t,t,Bn,In);return r.wrapS=cn,r.wrapT=cn,r.needsUpdate=!0,r}};Ia.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Rd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ao=class i extends xn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ve(r,o,{type:re,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new ve(r,o,{type:re,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ve(r,o,{type:re,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let l=Rd;this.highPassUniforms=gn.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ie({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gn.clone(Wi.uniforms),this.blendMaterial=new ie({uniforms:this.copyUniforms,vertexShader:Wi.vertexShader,fragmentShader:Wi.fragmentShader,premultipliedAlpha:!0,blending:rr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new Yr,this._fsQuad=new ri(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let l=e[o],a=o+1<t?e[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new ie({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ao.BlurDirectionX=new Dt(1,0);ao.BlurDirectionY=new Dt(0,1);var Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var th=class extends xn{constructor(){super(),this.isOutputPass=!0,this.uniforms=gn.clone(Da.uniforms),this.material=new Zr({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lo=4,Hu=i=>{lo=i},Ke=()=>{lo=lo+1831565813|0;let i=Math.imul(lo^lo>>>15,1|lo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},q=(i=0,t=1)=>i+(t-i)*Ke(),te=(i,t,e)=>Math.min(e,Math.max(t,i)),Et=(i,t,e)=>i+(t-i)*e,Ge=(i,t,e)=>{let n=te((e-i)/(t-i),0,1);return n*n*(3-2*n)},Gt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Cd=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],je=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],oe=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},La=[],Pd=[];for(let i=0;i<9;i++)La.push(oe([q(-1,1),q(-1,1),q(-1,1)]).map(t=>t*.6*Math.pow(5/.6,i/8)*2.2)),Pd.push(q(0,7));var h2=La.map((i,t)=>1/Math.pow(3.2,t/8)/2.6);function ks(i,t,e,n){let s=0;for(let r=0;r<9;r++)s+=Math.sin((i*La[r][0]+t*La[r][1]+e*La[r][2])/n+Pd[r])*h2[r];return s}var Re=(i=0,t=0,e=0)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),l=Math.cos(e),a=Math.sin(e);return[[l*r,a*r,-o],[l*o*s-a*n,a*o*s+l*n,r*s],[l*o*n+a*s,a*o*n-l*s,r*n]]},co=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],Id=(i,t)=>t.map(e=>co(i,e));var u2=[];{let i=Math.PI*(3-Math.sqrt(5));for(let t=0;t<26;t++){let e=1-(t+.5)/26,n=Math.sqrt(1-e),s=t*i;u2.push([n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)])}}var Nd={at:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],flip:!1},oi=Nd,fo=i=>Gt(oi.at,co(oi.R,i)),Na=i=>co(oi.R,i);function ot([i,t,e=0],{quarter:n=0,mirrored:s=!1,angle:r=0}={},o){let l=oi,a=Re(0,0,n*Math.PI/2+r);s&&(a[0]=a[0].map(c=>-c)),oi={at:fo([i,t,e]),R:Id(oi.R,a),flip:oi.flip!==s};try{return o()}finally{oi=l}}var Ud=[],Ua=new Map,Gu=new Map,Xi=1.8,ho=2,Dd=Array.from({length:16},(i,t)=>{let e=1-(t+.5)/16,n=Math.sqrt(1-e),s=t*Math.PI*(3-Math.sqrt(5));return[n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)]}),Fd=()=>{Ud=[],Ua=new Map,Gu=new Map};function Ue(i,t,e,n,s,r){let o=fo([i,e,s]),l=fo([t,n,r]),a=[0,1,2].map(c=>Math.min(o[c],l[c])).concat([0,1,2].map(c=>Math.max(o[c],l[c])));Ud.push(a);for(let c=Math.floor((a[0]-Xi)/ho);c<=Math.floor((a[3]+Xi)/ho);c++)for(let h=Math.floor((a[1]-Xi)/ho);h<=Math.floor((a[4]+Xi)/ho);h++){let d=c*4096+h;Ua.has(d)||Ua.set(d,[]),Ua.get(d).push(a)}}function Wu(i,t){let e=`${Math.round(i[0]/.16)},${Math.round(i[1]/.16)},${Math.round(i[2]/.16)},${Math.round(t[0]*1.3)},${Math.round(t[1]*1.3)},${Math.round(t[2]*1.3)}`,n=Gu.get(e);if(n!==void 0)return n;let s=oe(Math.abs(t[2])<.9?[t[1],-t[0],0]:[0,t[2],-t[1]]),r=je(t,s),o=Gt(i,t,.03),l=0,a=(Ua.get(Math.floor(o[0]/ho)*4096+Math.floor(o[1]/ho))||[]).filter(c=>o[2]>c[2]-Xi&&o[2]<c[5]+Xi&&!(o[0]>c[0]&&o[0]<c[3]&&o[1]>c[1]&&o[1]<c[4]&&o[2]>c[2]&&o[2]<c[5]));for(let c of Dd){let h=[s[0]*c[0]+r[0]*c[1]+t[0]*c[2],s[1]*c[0]+r[1]*c[1]+t[1]*c[2],s[2]*c[0]+r[2]*c[1]+t[2]*c[2]],d=h[2]<0&&o[2]>0?Math.min(Xi,-o[2]/h[2]):Xi;for(let f of a){let p=0,g=d;for(let v=0;v<3&&p<g;v++){let u=1/(h[v]||1e-9),m=(f[v]-o[v])*u,_=(f[v+3]-o[v])*u;p=Math.max(p,Math.min(m,_)),g=Math.min(g,Math.max(m,_))}p<g&&(d=p)}l+=d>=Xi?1:Math.pow(Math.max(0,d/Xi),.7)*.85}return n=.08+.92*l/Dd.length,Gu.set(e,n),n}var Vu=class{constructor(){this.k=0,this.p=new Float32Array(3072),this.n=new Int8Array(4096),this.t=new Float32Array(2048),this.c=new Uint8Array(4096),this.f=[]}point(t,e,n,s,r,o=1){if(this.k*3+3>this.p.length)for(let a of"pntc"){let c=new this[a].constructor(this[a].length*2);c.set(this[a]),this[a]=c}let l=this.k++;t=fo(t),e=Na(e),this.p.set(t,l*3);for(let a=0;a<3;a++)this.n[l*4+a]=te(Math.round(e[a]*127),-127,127);this.t[l*2]=n,this.t[l*2+1]=s;for(let a=0;a<3;a++)this.c[l*4+a]=te((r.length?r[a]:r)*160,0,255);return this.c[l*4+3]=te(Wu(t,e)*o*255,0,255),l}face(t,e,n){oi.flip?this.f.push(t,n,e):this.f.push(t,e,n)}grid(t,e,n,s,r){for(let o=0;o<e-1;o++)for(let l=0;l<n-1;l++){if(r?.(o,l))continue;let a=t+o*n+l;s?(this.face(a,a+1,a+n),this.face(a+1,a+n+1,a+n)):(this.face(a,a+n,a+1),this.face(a+1,a+n,a+n+1))}}},qi=null,it=!0,vn=i=>qi.shapes[i]||=new Vu;function eh(i,t,e){let n=[qi,it];qi={shapes:{},tiles:{pan:[],cover:[],disc:[],drip:[]}},it=i,Hu(t);try{return e(),qi}finally{[qi,it]=n}}var zn=(...i)=>Hu(i.reduce((t,e)=>Math.imul(t^Math.round(e*1e3),1540483477)^t>>>13,7)),nh=i=>i.length?i:[i,i,i],Fa=[[0,.132],[.132,.287],[.287,.422],[.422,.563],[.563,.707],[.707,.851],[.851,1]],f2=[[1,0,0],[0,1,0],[0,0,1]];function G(i,t,e,{R:n=f2,r:s=.006,seg:r=1,grain:o=2,scale:l=1,tint:a=1,rough:c=0,lump:h=.15,col:d=null,skip:f="",even:p=!1,keep:g=!1}={}){let v=[q(),q()],u=Ke()<.5,m=p?1:q(.87,1.07),_=[q(-50,50),q(-50,50),q(-50,50)],S=e.map(b=>b/2),y=[...e].sort((b,C)=>b-C);if(!it&&!g&&y[1]<.07)return;let T=vn(i),w=nh(a).map(b=>b*m),x=it&&y[0]>.035;s=x?Math.min(s,Math.min(...S)*.95):0,it||(c=0);let M=b=>{if(!x)return[-b,b];let C=c?Math.max(1,Math.ceil(2*(b-s)/r)):1,I=[-b];for(let L=0;L<=C;L++)I.push(-b+s+2*(b-s)*L/C);return I.push(b),I},E=S.map(M);for(let b=0;b<3;b++){let[C,I]=[0,1,2].filter(L=>L!==b);for(let L of[-1,1]){if(f.includes("xyz"[b]+(L<0?"-":"+")))continue;let P=b!==o?o:C,N=b!==o?C===o?I:C:I,O=T.k;for(let B of E[C])for(let et of E[I]){let z=[0,0,0];z[C]=B,z[I]=et,z[b]=L*S[b];let Y=[0,0,0],Q=z;if(Y[b]=L,x){let Z=z.map((gt,wt)=>te(gt,-(S[wt]-s),S[wt]-s));Y=oe([z[0]-Z[0],z[1]-Z[1],z[2]-Z[2]]),Q=Gt(Z,Y,s)}c&&(Q=Gt(Q,Y,c*ks(Q[0]+_[0],Q[1]+_[1],Q[2]+_[2],h)));let ut=z[N]/l+v[0]+b*.37,Tt=z[P]/l+v[1];d&&(ut=d[0]+.012+(d[1]-d[0]-.024)*te((z[N]*(u?-1:1)+S[N])/(2*S[N]),0,1)),T.point(Gt(co(n,Q),t),co(n,Y),ut,Tt,w)}T.grid(O,E[C].length,E[I].length,L>0==(b===1))}}}function at(i,t,e,n,{up:s=[0,0,1],mat:r="timber",...o}={}){let l=oe(Gt(t,i,-1));Math.abs(Cd(l,s))>.95&&(s=[0,1,0]);let a=oe(je(s,l));G(r,[0,1,2].map(c=>(i[c]+t[c])/2),[e,n,Math.hypot(...Gt(t,i,-1))],{R:[a,je(l,a),l],r:.012,seg:.6,...o})}function rt(i,t,e,n,{r1:s=n,sides:r=10,rows:o=1,tint:l=1,scale:a=1,cap:c=!0,bulge:h=null,open:d=1,keep:f=!1}={}){let p=q(.9,1.05),g=[q(),q()];if(!it){if(Math.max(n,s)<.035&&!f)return;r=Math.min(r,6),o=Math.min(o,5)}let v=Gt(e,t,-1),u=Math.hypot(...v),m=oe(v),_=oe(je(Math.abs(m[1])<.9?[0,1,0]:[1,0,0],m)),S=je(m,_),y=vn(i),T=y.k,w=nh(l).map(M=>M*p),x=M=>h?h(M):n+(s-n)*M;for(let M=0;M<=o;M++){let E=M/o,b=x(E),C=(x(Math.min(1,E+.01))-x(Math.max(0,E-.01)))/(.02*u);for(let I=0;I<=r;I++){let L=I/r*2*Math.PI,P=Gt(Gt([0,0,0],_,Math.cos(L)),S,Math.sin(L));y.point(Gt(Gt(t,m,E*u),P,b),oe(Gt(P,m,-C)),L*Math.max(n,s)/a+g[0],E*u/a+g[1],w,d)}}if(y.grid(T,o+1,r+1,!0),!!c)for(let[M,E]of[[0,-1],[1,1]]){let b=m.map(N=>N*E),C=x(M),I=Gt(t,m,M*u),L=y.point(I,b,g[0],g[1],w.map(N=>N*.8),d),P=[];for(let N=0;N<=r;N++){let O=N/r*2*Math.PI;P.push(y.point(Gt(Gt(I,_,C*Math.cos(O)),S,C*Math.sin(O)),b,g[0]+C*Math.cos(O)/a,g[1]+C*Math.sin(O)/a,w.map(B=>B*.8),d))}for(let N=0;N<r;N++)E>0?y.face(L,P[N],P[N+1]):y.face(L,P[N+1],P[N])}}function Ai(i,t,e,n,{uv:s=null,tint:r=1,flip:o=!1,both:l=!1,open:a=1,shade:c=null}={}){let h=vn(i),d=nh(r);it||(e=Math.max(1,Math.ceil(e/3)),n=Math.max(1,Math.ceil(n/3)));for(let f of l?[1,-1]:[1]){let p=f>0===o,g=h.k;for(let v=0;v<=e;v++)for(let u=0;u<=n;u++){let m=v/e,_=u/n,S=.001,y=t(m,_),T=oe(je(Gt(t(m,Math.min(1,_+S)),t(m,Math.max(0,_-S)),-1),Gt(t(Math.min(1,m+S),_),t(Math.max(0,m-S),_),-1)));p||(T=T.map(M=>-M));let w=s?s(m,_,y):[y[0],y[2]],x=c?c(m,_):1;h.point(y,T,w[0],w[1],d.map(M=>M*x),a)}h.grid(g,e+1,n+1,p)}}function de(i,t,e,n,s,r,{holes:o=[],tint:l=1,shift:a=0,wave:c=.007,back:h=!1}={}){let d=typeof s=="function"?s:()=>s,f=vn(i),p=it?.5:3,g=(x,M,E)=>{let b=[x,...E.filter(I=>I>x+.01&&I<M-.01).sort((I,L)=>I-L),M],C=[x];for(let I=1;I<b.length;I++){let L=Math.max(1,Math.ceil((b[I]-b[I-1])/p));for(let P=1;P<=L;P++)C.push(b[I-1]+(b[I]-b[I-1])*P/L)}return C},v=typeof s=="function",u=v?Math.max(d(t),d(e),d((t+e)/2)):s,m=g(t,e,[...o.flatMap(x=>[x[0],x[1]]),...v?[(t+e)/2]:[]]),_=g(n,u,o.flatMap(x=>[x[2],x[3]])),S=f.k,y=[0,h?1:-1,0],T=nh(l),w=v?Math.min(d(t),d(e)):u;for(let x of _)for(let M of m){let E=!v||x<=w?x:n+(x-w)/(u-w)*(d(M)-w)+w-n;f.point([M,r+(c&&it?c*ks(M+a,E,3,1.3):0),E],y,M+a,fo([0,0,E])[2],T)}f.grid(S,_.length,m.length,!h,(x,M)=>{let E=(m[M]+m[M+1])/2,b=(_[x]+_[x+1])/2;return o.some(C=>E>C[0]&&E<C[1]&&b>C[2]&&b<C[3])})}var d2=.22,uo=.165;function Ld(i,t,e,n,s,r,o=1){oi.flip&&(e=e.map(h=>-h));let l=fo(t),a=te(.8+.3*(Ke()+Ke()-1),.4,1.15)*r,c=q(-.05,.07);qi.tiles[i].push({m:[...Na(e),...Na(n).map(h=>h*o),...Na(s),...l],c:[a*(1+c),a,a*(1-c)],n:Na(s)})}function Yi(i,t,e,n,{keep:s=null,tint:r=.8,slip:o=.01,under:l=!0,rafters:a=.62,ends:c=!0,moss:h=0}={}){let d=Math.max(1,Math.round((e-t)/d2)),f=(e-t)/d,p=Math.floor(n/uo),g=(v,u)=>{let m=oe(Gt(i(v,u+.05),i(v,u-.05),-1)),_=oe(Gt(i(v+.05,u),i(v-.05,u),-1)),S=je(_,m);return S[2]<0&&(S=S.map(y=>-y),_=_.map(y=>-y)),[_,m,S]};for(let v=0;v<d;v++)for(let[u,m,_]of[["pan",t+(v+.25)*f,0],["cover",t+(v+.75)*f,.034]]){let S=q(.92,1.06)*r;if(it){for(let y=0;y<p;y++){let T=y*uo;if(s&&!s(m,T+uo/2))continue;let[w,x,M]=g(m,T+.08),E=q(-.02,.02)-.1,b=oe(Gt(x,M,E)),C=oe(Gt(w,x,q(-.03,.03)));Ld(u,Gt(Gt(i(m,T-(Ke()<o?q(.01,.05):0)),M,.055+_),w,q(-.004,.004)),C,b,je(C,b)[2]<0?je(b,C):je(C,b),S*(1-h*Ge(-.2,.8,ks(m,T,1,.9))*.35))}if(c&&(!s||s(m,.02))){let[y,T,w]=g(m,.05);Ld(u==="cover"?"disc":"drip",Gt(i(m,-.006),w,.05+_),y,T,w,S)}}else{let y=0,T=n;if(s){for(;y<n&&!s(m,y);)y+=.1;for(T=y;T<n&&s(m,T);)T+=.1}if(T-y<.1)continue;let w=vn("lane"),x=w.k,M=3,E=u==="cover"?[[-.07,0,-.8],[-.04,.045,-.4],[.04,.045,.4],[.07,0,.8]]:[[-.09,.02,.3],[.09,.02,-.3]];for(let C=0;C<=M;C++){let I=Et(y,T,C/M),[L,,P]=g(m,te(I,.05,n-.05));for(let[N,O,B]of E)w.point(Gt(Gt(i(m,I),L,N),P,.055+_+O),oe(Gt(P,L,B)),m+N,I,[S*.5,S*.5,S*.5])}let[b]=g(m,n/2);w.grid(x,M+1,E.length,b[0]*g(m,n/2)[1][1]-b[1]*g(m,n/2)[1][0]>0)}}if(l){let[v,u]=g((t+e)/2,n/2),m=v[0]*u[1]-v[1]*u[0]>0;for(let[_,S]of[[.012,1],[-.012,-1]]){let y=vn("board"),T=y.k,w=it?6:3,x=Math.max(2,Math.ceil((e-t)/(it?.8:2)));for(let b=0;b<=w;b++)for(let C=0;C<=x;C++){let I=Et(t,e,C/x),L=n*b/w;if(s)for(;L>0&&!s(I,L);)L-=.05;let P=g(I,te(L,.05,n-.05))[2];y.point(Gt(i(I,L),P,_),P.map(N=>N*S),L/2,I/2,.75)}let M=g(t,.1),E=je(Gt(i(e,.1),i(t,.1),-1),M[1])[2]>0;y.grid(T,w+1,x+1,E===S>0)}}if(it&&a)for(let v=0;v<Math.round((e-t)/.24);v++){let u=t+.12+v*.24;if(u>e-.05||s&&!s(u,a*.7))continue;let m=g(u,.1)[2];rt("timber",Gt(i(u,.03),m,-.05),Gt(i(u,a),m,-.05),.034,{sides:5,tint:.8})}}function Od(){let i={},t=[oi,qi,it];oi=Nd,it=!0;let e=s=>{qi={shapes:{}},s(vn("s"));let r=qi.shapes.s;for(let o=0;o<r.k;o++)r.c[o*4+3]=255;return r},n=(s,r,o,l)=>a=>{let c=(s*s/4+r*r)/(2*r),h=Math.asin(Math.min(1,s/2/c)),d=p=>{let g=h*(p/l*2-1);return[[c*Math.sin(g),o*(c*Math.cos(g)-(c-r))],[Math.sin(g)*o,Math.cos(g)]]},f=a.k;for(let p of[0,uo+.045])for(let g=0;g<=l;g++){let[v,u]=d(g);a.point([v[0],p,v[1]],[u[0],0,u[1]],v[0],p,.62)}a.grid(f,2,l+1,!0),f=a.k;for(let p of[0,-.02])for(let g=0;g<=l;g++){let[v]=d(g);a.point([v[0],0,v[1]+p],[0,-1,0],v[0],p,.6)}a.grid(f,2,l+1,!1)};return i.pan=e(n(.19,.036,-1,3)),i.cover=e(n(.145,.05,1,5)),i.disc=e(s=>{let o=s.point([0,-.012,.004],[0,-1,0],.5,.5,.42),l=[];for(let a=0;a<=10;a++){let c=a/10*2*Math.PI,h=Math.cos(c),d=Math.sin(c);l.push(s.point([h*.07,-.01,d*.054],oe([h*.5,-1,d*.5]),h*.07,d*.05,.68))}for(let a=0;a<10;a++)s.face(o,l[a],l[a+1])}),i.drip=e(s=>{let r=[[-.088,0],[-.06,-.045],[0,-.08],[.06,-.045],[.088,0],[0,-.03]].map(([o,l])=>s.point([o,-.008,l],[o*3,-.95,l],o,l,.62));for(let[o,l]of[[0,1],[1,2],[2,3],[3,4]])s.face(r[5],r[o],r[l])}),[oi,qi,it]=t,i}function ai(i,t,e,n,s){if(!it)return;let r=vn("grass");for(let o=0;o<s;o++){let l=q(0,6.283),a=n*q(.45,1.15),c=.0022*(1+n*5),h=[Math.cos(l),Math.sin(l),0],d=[-h[1],h[0],0],f=Gt([i,t,e],h,q(0,.02)),p=a*q(.15,.75),g=Ke()**2,v=q(.7,1.25),u=[Et(.12,.36,g)*v,Et(.2,.31,g)*v,Et(.05,.13,g)*v],m=oe(Gt([0,0,1],h,.35)),_=r.k;for(let S=0;S<4;S++){let y=S/3,T=Gt(Gt(f,h,y*y*p),[0,0,1],(y-.3*y**3)*a),w=c*(1-y)**.6;r.point(Gt(T,d,-w),m,0,y*n,u.map(x=>x*(.45+.55*y))),r.point(Gt(T,d,w),m,0,y*n,u.map(x=>x*(.45+.55*y)))}r.grid(_,4,2,!1)}}function $i(i,t,e,n,s,r,{dir:o=0,folds:l=3}={}){let a=q(0,6);Ai("cloth",(c,h)=>{let d=.03*Math.sin(h*l*6.283+a)*(.4+c);return o?[i+d,t+h*n,e-c*s]:[i+h*n,t+d,e-c*s]},5,Math.max(6,Math.round(l*5)),{uv:(c,h)=>[h*n,c*s],tint:r})}var Oe=3.4,ih=2.2,_e=2,Bs=[0,1,0],Hn=(i,t)=>i.length?i.map(e=>e*t):[i*t,i*t,i*t],gs=[.95,.92,.87];var Jn=(i,t,e,n,s,r,o,l={})=>G("board",[i,t,e],[n,s,r],{scale:2,col:Fa[Math.floor(Ke()*7)],tint:Hn(o,q(.85,1.15)),r:.004,...l});function Ln(i,t,e,n,s,r,{w:o=.21,thick:l=.03,loose:a=.004,keep:c=!0}={}){let h=Math.max(1,Math.round((t-i)/o)),d=(t-i)/h;if(!it){Ke(),G("board",[(i+t)/2,e,(n+s)/2],[t-i,l,s-n],{scale:2,tint:Hn(r,.9),keep:c,even:!0});return}for(let f=0;f<h;f++)Jn(i+(f+.5)*d,e+q(-1,1)*a,(n+s)/2,d-.006,l,s-n,r)}function we(i,t,e,n,s,r,{long:o=.75,tint:l=gs,rough:a=.004,grown:c=0}={}){let h=Math.max(1,Math.round((t-i)/o)),d=[0];for(let f=0;f<h;f++)d.push(d[f]+q(.7,1.35));for(let f=0;f<h;f++){let p=Et(i,t,d[f]/d[h]),g=Et(i,t,d[f+1]/d[h]),v=q(.78,1.05);G("stone",[(p+g)/2,s+r/2+q(-.006,.006),(e+n)/2],[g-p-.008,r,n-e-.006],{grain:0,r:.016,seg:.35,tint:Hn(l,v),rough:a,scale:1.1,skip:"y+",keep:!0,even:!0}),Ke()<c&&ai(q(p,g),s-.01,n,q(.06,.18),7)}}function Zi(i,t,e,n,s,r,o,{tint:l=1,sides:a="fblr",shift:c=0}={}){let h={tint:l,wave:0};a.includes("f")&&de(i,t,e,r,o,n,{...h,shift:c}),a.includes("b")&&ot([e,s],{quarter:2},()=>de(i,0,e-t,r,o,0,{...h,shift:c+3.1})),a.includes("l")&&ot([t,s],{quarter:-1},()=>de(i,0,s-n,r,o,0,{...h,shift:c+5.3})),a.includes("r")&&ot([e,n],{quarter:1},()=>de(i,0,s-n,r,o,0,{...h,shift:c+7.7}))}function Nn(i,t,e,n,s,{wood:r=1,kind:o="steps",lit:l=!1,foot:a=.24}={}){let h=e+(n-e)*a,d=i+.045,f=t-.045,p=a?h+.045/2:e+.045,g=n-.045,v={r:.004,tint:r},u={r:0,tint:Hn(r,.9)};G(l?"lamp":"paper",[(d+f)/2,s+.022,(p+g)/2],[f-d,.004,g-p],{r:0,tint:it?1:[.62,.58,.52],keep:!0,even:!0,skip:"x-x+z-z+"}),a&&G("board",[(i+t)/2,s+.008,(e+h)/2],[t-i-.045,.016,h-e],{scale:2,col:Fa[1],tint:Hn(r,.95),keep:!0,skip:"y+"});for(let w of[i+.045/2,t-.045/2])at([w,s,e],[w,s,n],.045,.045,{...v,up:Bs,keep:!0});for(let w of[e+.045/2,n-.045/2,...a?[h]:[]])at([d,s,w],[f,s,w],.04,.045,{...v,keep:!0});if(!it)return;let _=f-d,S=g-p,y=(w,x,M)=>at([w,s+.004,M],[x,s+.004,M],.014,.013,u),T=(w,x,M)=>at([w,s+.004,x],[w,s+.004,M],.013,.014,{...u,up:Bs});if(o==="grid"){let w=Math.max(2,Math.round(_/.1)),x=Math.max(3,Math.round(S/.13));for(let M=1;M<w;M++)T(d+_*M/w,p,g);for(let M=1;M<x;M++)y(d,f,p+S*M/x)}else if(o==="long"){let w=Math.max(3,Math.round(_/.065));for(let x=1;x<w;x++)T(d+_*x/w,p,g);for(let x of[.06,.12,.47,.53,.88,.94])y(d,f,p+S*x)}else{let w=Math.min(_,S)*.17;for(let x of[1,2]){let M=w*x;for(let E of[d+M,f-M])T(E,p+M,g-M);for(let E of[p+M,g-M])y(d+M,f-M,E)}for(let[x,M]of[[p,p+2*w],[g-2*w,g]])T((d+f)/2,x,M);for(let x of[.3,.5,.7])for(let[M,E]of[[d,d+2*w],[f-2*w,f]])y(M,E,p+S*x)}}var hr=(i,t,e,n,s,r,{sill:o=!0,w:l=.11}={})=>{for(let a of[i,t])at([a,s,e],[a,s,n],.14,l,{up:Bs,tint:r,keep:!0,rough:.003});at([i-.12,s-.01,n+.03],[t+.12,s-.01,n+.03],.16,.12,{tint:r,keep:!0,rough:.004}),o&&at([i-.09,s-.03,e-.02],[t+.09,s-.03,e-.02],.2,.08,{tint:r,keep:!0,rough:.004})},kd=(i,t,e=.13)=>{we(i,t,0,e,-.38,.42,{long:t-i,rough:.006})};function Ri(i,t,e,n=.17,s=[1,1,1],r=.25){rt("iron",[i,t,e+n*1.1],[i,t,e+n+r],.006,{sides:4,cap:!1}),rt("glow",[i,t,e-n*.95],[i,t,e+n*.95],n,{sides:14,rows:8,bulge:o=>n*(.45+.55*Math.sqrt(Math.max(0,1-(o*2-1)**4))),tint:s,open:1,keep:!0});for(let o of[-1,1])rt("iron",[i,t,e+o*n*.92],[i,t,e+o*n*1.12],n*.5,{sides:10});if(it)for(let o=0;o<5;o++)rt("cloth",[i+q(-.01,.01),t+q(-.01,.01),e-n*1.1],[i+q(-.02,.02),t,e-n*1.1-.16],.005,{sides:3,cap:!1,tint:[.5,.08,.05]})}var po=(i,t=[],e=i.foot)=>{let n=t.find(s=>s[2]<e);de(i.wall,0,_e,e,Oe,.03,{holes:t,tint:i.tone,shift:i.shift});for(let[s,r]of n?[[0,n[0]],[n[1],_e]]:[[0,_e]])e&&r-s>.05&&(e>.4?(we(s,r,0,.3,-.03,.12,{grown:i.age*.5}),we(s,r,.3,e,-.02,.1)):we(s,r,0,e,-.03,.12,{grown:i.age*.5}))},p2={blank:i=>po(i),door(i){let t=[.52,1.48,0,2.2];po(i,[t]),hr(t[0],t[1],0,t[3],.02,i.wood,{sill:!1}),Ln(t[0]+.05,t[1]-.05,.09,.1,t[3],Hn(i.wood,.95),{w:.18});for(let e of[.5,1.7])Jn(1,.07,e,t[1]-t[0]-.14,.03,.1,i.wood,{grain:0});rt("iron",[1.32,.07,1.1],[1.32,.03,1.1],.035,{sides:8}),kd(.45,1.55)},gate(i){po(i,[[.2,1.8,0,2.55]]);for(let e of[.11,1.89])G("stone",[e,.02,1.25],[.2,.2,2.5],{tint:gs,r:.012,rough:.003,seg:.5,keep:!0});G("stone",[1,0,2.66],[2,.26,.28],{grain:0,tint:gs,r:.015,rough:.003,seg:.5,keep:!0});for(let[e,n]of[[2.84,.1],[2.9,.16]])G("stone",[1,-.02,e],[2+n,.3+n,.06],{grain:0,tint:gs,keep:!0});kd(.05,1.95,.16);for(let e of[0,1])ot([e?1.8:.2,0,0],{mirrored:!!e},()=>{if(Ln(.02,.795,.1,.14,2.52,i.door,{w:.26,thick:.05,loose:0}),it)for(let n=0;n<6;n++)for(let s=0;s<5;s++)rt("iron",[.1+s*.15,.08,.3+n*.4],[.1+s*.15,.05,.3+n*.4],.02,{sides:6,tint:1.2});if(rt("iron",[.66,.08,1.15],[.66,.045,1.15],.06,{sides:10}),it)for(let n=0;n<12;n++){let s=n/12*6.283,r=(n+1)/12*6.283;rt("iron",[.66+.055*Math.sin(s),.035,1.08+.055*Math.cos(s)],[.66+.055*Math.sin(r),.035,1.08+.055*Math.cos(r)],.007,{sides:5,cap:!1,tint:1.6})}})},window(i){let t=[.42,1.58,1,2.4];if(po(i,[t]),i.wall==="brick")for(let[e,n,s,r,o]of[[.3,1.7,.88,1,-.05],[.32,1.68,2.4,2.56,-.03]])G("stone",[(e+n)/2,o+.1,(s+r)/2],[n-e,.2,r-s],{grain:0,tint:gs,keep:!0,rough:.003});else hr(t[0],t[1],t[2],t[3],.02,i.wood);Nn(t[0]+.05,.997,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit}),Nn(1.003,t[1]-.05,t[2]+.02,t[3],.072,{wood:i.leaf,kind:i.lattice,lit:i.lit})},bars(i){let t=[.6,1.4,1.35,2.15];po(i,[t]),hr(t[0],t[1],t[2],t[3],.02,i.wood);for(let e=1;e<6;e++)rt("timber",[t[0]+.8*e/6,.05,t[2]],[t[0]+.8*e/6,.05,t[3]],.02,{sides:7,tint:i.wood});G(i.lit?"lamp":"dark",[1,.12,1.75],[.8,.02,.8],{keep:!0})},boards(i){we(0,_e,0,.16,-.1,.2,{long:1}),at([0,.03,.21],[_e,.03,.21],.16,.1,{tint:i.wood,keep:!0}),Ln(.08,1.92,.05,.26,2.55,i.wood,{w:.2,loose:.008}),at([0,.02,2.61],[_e,.02,2.61],.15,.13,{tint:i.wood,keep:!0,rough:.003});for(let t of[0,1,2])Nn(.09+t*.61,.69+t*.61,2.68,3.3,.06,{wood:i.leaf,kind:"grid",lit:i.lit,foot:0});Jn(1,.015,1.35,1.9,.05,.09,i.wood,{grain:0,keep:!0})},leaves(i){we(0,_e,0,.16,-.12,.22,{long:1}),at([0,.03,.2],[_e,.03,.2],.14,.09,{tint:i.wood,keep:!0});for(let t=0;t<4;t++)Nn(.09+t*.455,.54+t*.455,.25,2.62,.05,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:.36});at([0,.02,2.68],[_e,.02,2.68],.14,.11,{tint:i.wood,keep:!0});for(let t of[0,1])Nn(.09+t*.91,1+t*.91,2.74,3.3,.06,{wood:i.leaf,kind:"grid",lit:i.lit,foot:0})},shop(i,t){we(0,_e,0,.16,-.1,.2,{long:1}),at([0,.02,2.61],[_e,.02,2.61],.15,.13,{tint:i.wood,keep:!0});for(let s of[0,1,2])Nn(.09+s*.61,.69+s*.61,2.68,3.3,.06,{wood:i.leaf,kind:"grid",lit:!0,foot:0});let e=2.4,n=Hn(i.wood,.8);G("dark",[1,e+.03,1.5],[1.9,.02,3],{keep:!0});for(let s of[.045,1.955])G("dark",[s,e/2+.02,1.5],[.01,e,3],{keep:!0});G("board",[1,e/2,.13],[1.9,e,.06],{grain:1,scale:2,tint:n,keep:!0,even:!0}),ot([0,0],{},()=>{Ln(.05,1.95,e,.16,2.9,n,{w:.24}),ot([0,0],{quarter:1},()=>Ln(0,e,-.08,.16,2.9,n,{w:.24})),ot([_e,e],{quarter:-1},()=>Ln(0,e,-.08,.16,2.9,n,{w:.24})),G("board",[1,e/2,2.92],[1.9,e,.04],{grain:1,scale:2,tint:Hn(n,.7),keep:!0,even:!0})}),G("board",[1,.55,.62],[1.5,.42,.9],{grain:0,scale:2,col:Fa[4],tint:i.wood,keep:!0}),Jn(1,.53,1.1,1.62,.54,.05,Hn(i.wood,1.2),{grain:0,keep:!0});for(let s of[.95,1.5,2.05])Jn(1,e-.18,s,1.86,.3,.035,i.wood,{grain:0,keep:!0});g2(i.trade,e);for(let s=0;s<3;s++)Jn(.13+s*.035,.02-s*.035,1.38,.2,.03,2.3,i.wood);Ri(1,.9,2.45,.14,[1,.85,.6],.25)},hatch(i){let t=[.3,1.7,.95,2.1];po(i,[t]),hr(t[0],t[1],t[2],t[3],.02,i.wood),Jn(1,-.12,.96,1.6,.42,.05,Hn(i.wood,1.1),{grain:0,keep:!0}),G("dark",[1,.16,1.5],[1.5,.02,1.3],{keep:!0});let e=Re(-1.05,0,0);G("board",[1,-.42,2.34],[1.38,.03,1],{R:e,scale:2,tint:i.wood,keep:!0});for(let n of[.4,1.6])at([n,-.78,2.08],[n,-.02,1.35],.025,.025,{tint:i.wood});for(let n=0;n<4;n++)Oa(.5+n*.33,-.13,.985,q(.35,.55),n)}},m2=[[.62,.42,.26],[.34,.2,.13],[.72,.74,.68],[.3,.36,.34]];function Oa(i,t,e,n,s=0){let r=m2[s%4].map(l=>l*q(.8,1.1)),o=.5*n;rt("pot",[i,t,e],[i,t,e+o],.2*n,{sides:12,rows:9,bulge:l=>n*(.12+.1*Math.sin(Math.min(1,l*1.15)*2.7)-(l>.86?.02:0)+(l>.94?.02:0)),tint:r,keep:n>.8}),rt("cloth",[i,t,e+o],[i,t,e+o+.03*n],.13*n,{sides:10,tint:[.5,.12,.09],keep:n>.8})}function g2(i,t){for(let e of[.97,1.52,2.07])for(let n=0;n<6;n++){let s=.28+n*.29;i==="cloth"?G("cloth",[s,t-.18,e+.14],[.24,.22,.28],{r:.03,tint:[[.12,.2,.42],[.55,.12,.1],[.8,.74,.6],[.2,.35,.3],[.55,.42,.16]][Math.floor(Ke()*5)]}):i==="lanterns"?rt("glow",[s,t-.18,e+.02],[s,t-.18,e+.32],.12,{sides:10,rows:6,bulge:r=>.13*Math.sqrt(Math.max(.1,1-(r*2-1)**4)),tint:[[1,.4,.3],[1,.9,.7],[.9,.75,.4]][n%3].map(r=>r*.5)}):i==="baskets"?rt("straw",[s,t-.18,e],[s,t-.18,e+q(.14,.26)],.13,{r1:.15,sides:10,tint:q(.7,1.1)}):Oa(s,t-.18,e,q(.42,.62),Math.floor(Ke()*4))}for(let e=0;e<3;e++){let n=.5+e*.45;i==="cloth"?G("cloth",[n,.55,1.17],[.36,.3,.09],{r:.03,tint:[[.12,.2,.42],[.75,.7,.58],[.5,.12,.1]][e]}):i==="baskets"?rt("straw",[n,.55,1.13],[n,.55,1.2],.15,{r1:.19,sides:12,tint:1}):Oa(n,.55,1.13,.4,e)}}var Xu=(i,t=[])=>de(i.wallUp,0,_e,0,ih,.03,{holes:t,tint:i.tone,shift:i.shift}),Bd={blank:i=>Xu(i),window(i){let t=[.5,1.5,.5,1.7];if(Xu(i,[t]),i.wallUp==="brick")for(let[e,n,s,r]of[[.4,1.6,.4,.5],[.42,1.58,1.7,1.82]])G("stone",[1,.06,(s+r)/2],[n-e,.2,r-s],{grain:0,tint:gs,keep:!0});else hr(t[0],t[1],t[2],t[3],.02,i.wood,{w:.08});Nn(t[0]+.03,.997,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0}),Nn(1.003,t[1]-.03,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0})},shutters(i){let t=[.6,1.4,.55,1.65];if(Xu(i,[t]),hr(t[0],t[1],t[2],t[3],.02,i.wood,{w:.08}),Ke()<.5?.9:0){G(i.lit?"lamp":"dark",[1,.12,1.1],[.8,.02,1.1],{keep:!0});for(let n of[0,1])ot([n?1.4:.6,-.02,0],{mirrored:!!n,angle:0},()=>ot([0,0,0],{angle:-2.2},()=>Ln(0,.4,0,.57,1.64,i.leaf,{w:.13})))}else Ln(.62,1.38,.06,.57,1.64,i.leaf,{w:.19})},planks(i){Ln(.05,1.95,.04,.05,ih-.1,i.wood,{w:.19,loose:.007})},band(i){Ln(.05,1.95,.05,.05,.75,i.wood,{w:.24}),at([0,.02,.8],[_e,.02,.8],.14,.08,{tint:i.wood,keep:!0});for(let t=0;t<3;t++)Nn(.09+t*.61,.69+t*.61,.85,2,.05,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0})},balcony(i){Bd.band(i);let t=-.62,e=i.wood;at([0,t,.92],[_e,t,.92],.09,.07,{tint:e,keep:!0}),at([0,t,.12],[_e,t,.12],.06,.06,{tint:e,keep:!0}),at([0,t,.7],[_e,t,.7],.04,.045,{tint:e});for(let n=1;n<14;n++){let s=n/7;at([s,t,.12],[s,t,.7],.022,.03,{up:Bs,tint:e})}it||G("board",[1,t,.42],[2,.01,.56],{tint:Hn(e,.55),keep:!0,even:!0}),at([.02,t,-.12],[.02,t,ih-.1],.1,.1,{up:Bs,tint:e,keep:!0}),G("board",[1,t/2,-.03],[_e,-t+.12,.06],{grain:0,scale:2,tint:e,keep:!0});for(let n of[.05,1.05])at([n,0,-.12],[n,t-.12,-.12],.1,.13,{tint:e,keep:!0})}};function Ji(i,t,e,n,{kind:s="plain",tint:r=.62}={}){let o=Math.max(2,Math.round((t-i)/.8)),l=c=>n(c)+(s==="plain"?.06:.22)*Math.abs((c-(i+t)/2)/((t-i)/2))**5,a=(c,h,d,f,p=.01)=>{for(let g=0;g<o;g++){let v=Et(i,t,g/o),u=Et(i,t,(g+1)/o);at([v,e,l(v)+d],[u+.004,e,l(u)+d],c,h,{mat:"stone",r:p,tint:f,keep:!0,even:!0,skip:g&&g<o-1?"z-z+":""})}};if(a(.3,.16,.04,Hn([1,1,1.02],r)),s==="plain"){a(.15,.07,.15,Hn([1,1,1.02],r*.75));return}a(.2,.05,.145,.42),a(.1,.16,.24,.72),a(.22,.05,.345,.42),a(.13,.08,.41,.6,.03);for(let c of[0,1]){let h=c?t:i,d=c?1:-1;for(let f=0;f<4;f++)G("stone",[h+d*(.03+.1*f),e,l(h)+.36+.02*f+.025*f*f],[.2,.12-.016*f,.15-.02*f],{R:Re(0,-d*.26*f,0),r:.025,tint:.5,keep:!0})}}function x2(i,t,e,{out:n=1.05,drop:s=.5,wood:r=1,props:o=!0,tint:l=.8}={}){let a=Math.hypot(n,s);Yi((f,p)=>[f,-n+p*n/a,e-s+p*s/a+.02*Math.sin((f-i)*1.3)-.02],i,t,a,{tint:l,rafters:a-.08}),G("stone",[(i+t)/2,-.03,e+.09],[t-i,.16,.12],{grain:0,tint:.6,keep:!0});let h=-n+.24,d=e-s+.24*s/n-.14;if(at([i,h,d],[t,h,d],.09,.12,{tint:r,keep:!0}),o)for(let f=i+.05;f<=t+.01;f+=_e){let p=Math.min(f,t-.05);at([p,.02,d-.02],[p,h-.12,d-.02],.08,.1,{tint:r,keep:!0}),at([p,0,d-.62],[p,h+.06,d-.06],.07,.08,{tint:r,keep:!0})}Ue(i,t,-n,0,e-s,e-s+.1)}function v2(i,t,e,n,{tone:s,front:r=.62,foot:o=.6,shift:l=0,mat:a="lime"}={}){let h=i+2*r,d=(f,p,g)=>{for(let[y,T]of[[.05,.02],[.1,.08]])G("stone",[(f+p)/2,.32/2,g+T],[p-f+2*y,.32+2*y,.058],{grain:0,tint:gs,keep:!0,even:!0});let v=.32/2,u=.38,m=f-.2,_=p+.2,S=Math.hypot(u,.24);for(let y of[-1,1])Yi((T,w)=>[T,v+y*(u-w*u/S),g+.1+w*.24/S],m,_,S,{tint:.72,under:!0,rafters:0,slip:0});Ji(m,_,v,()=>g+.36,{kind:"plain",tint:.5});for(let[y,T]of[[m,-1],[_,1]])for(let w=0;w<3;w++)G("stone",[y+T*(.02+.09*w),v,g+.5+.03*w*w],[.14,.13-.02*w,.11-.015*w],{R:Re(0,-T*.25*w,0),r:.02,tint:.45,keep:!0})};if(n==="round"){let f=v=>t+.35+(e+.25-t)*Ge(0,1,1-Math.abs(v-i/2)/(i*.42))**.8,p=it?26:12,g=v=>-r*.5+(i+r)*v/p;Zi(a,0,i,0,.32,o,t-.4,{tint:s,shift:l});for(let v=0;v<p;v++){let u=g(v),m=g(v+1),_=S=>Et(f(u),f(m),(S-u)/(m-u));de(a,u,m,t-.4,_,0,{tint:s,wave:0,shift:l}),ot([m,.32],{quarter:2},()=>de(a,0,m-u,t-.4,S=>_(m-S),0,{tint:s,wave:0,shift:l})),at([u,.32/2,f(u)+.04],[m,.32/2,f(m)+.04],.32+.22,.09,{mat:"stone",tint:.62,keep:!0,even:!0,r:.02}),at([u,.32/2,f(u)+.13],[m,.32/2,f(m)+.13],.24,.1,{mat:"stone",tint:.45,keep:!0,even:!0,r:.03})}for(let[v,u]of[[g(0),-1],[g(p),1]])ot([v,u<0?.32:0],{quarter:u},()=>de(a,0,.32,t-.4,f(v),0,{tint:s,wave:0}))}else{Zi(a,0,i,0,.32,o,t-.35,{tint:s,shift:l});let f=n==="step5"?2:1,p=h/(2*f+1),g=Array.from({length:f+1},(v,u)=>Et(e+.42,t+.5,u/f));for(let v=-f;v<=f;v++){let u=-r+(v+f)*p,m=g[Math.abs(v)];if(Zi(a,u,u+p,0,.32,t-.35,m,{tint:s,shift:l+u,sides:"fblr"}),d(u,u+p,m),Math.abs(v)===f)for(let _=0;_<4;_++){let S=r*(_+1)/4;G("stone",[v<0?-S/2:i+S/2,.32/2,t-.7+.09*_],[S,.32+.02,.088],{grain:0,tint:gs,keep:!0,even:!0})}}}we(0,i,0,.3,-.03,.12,{long:.9}),o>.4&&we(0,i,.3,o,-.02,.1);for(let f of[[0,-1],[i,1]])ot([f[0],f[1]<0?.32:0],{quarter:f[1]},()=>we(0,.32,0,o,-.02,.1,{long:.4}))}var Jt={plain:[1.25,1.2,1.12],dark:[.72,.62,.56],grey:[1.35,1.36,1.36],green:[.62,.92,.74],blue:[.62,.8,.95],red:[1.1,.58,.44]},_2={white:[1,.985,.95],cream:[1,.93,.78],ochre:[.98,.82,.55],blue:[.8,.9,.98],rose:[1,.84,.74],grey:[.86,.86,.84]},zd=i=>(i.inn?i.upper:i.ground).length*_e+(i.gable&&i.gable!=="timber"?.64:0);function sh(i,t){let e={depth:8,wall:"lime",wallUp:i.wall||"lime",gable:"timber",tone:"white",wood:"plain",leafs:null,door:[.62,.5,.46],lattice:"steps",slope:.56,sag:.05,ridge:"plain",foot:.3,age:.4,eave:.75,jut:0,lit:!1,trade:"jars",tile:.8,pent:!1,upper:null,...i};e.tone=_2[e.tone]||e.tone,e.leaf=Jt[e.leafs||e.wood],e.wood=Jt[e.wood]||e.wood,e.inn&&(e.ground=e.upper.map(()=>null));let n=e.ground.length,s=e.gable!=="timber",r=s?.32:0,o=n*_e,l=o+2*r,a=e.depth,c=e.upper?Oe+ih:Oe,h=a/2+e.eave,d=h*e.slope,f=e.eave/h,p=E=>d*(.76*E+.24*E*E),g=c+.16-p(f),v=g+d,u=s?0:.38,m=(E,b)=>-e.sag*Math.sin(Math.PI*b)-e.sag*1.4*b*Math.sin(Math.PI*te(E/l,0,1)),_=E=>g+p(1-Math.abs(E-a/2)/h),S=E=>e.ground[E]==="shop";if(e.ground.forEach((E,b)=>E&&Ue(r+b*_e,r+(b+1)*_e,S(b)?2.4:.05,a,0,Oe)),e.ground.some((E,b)=>S(b))&&Ue(r,r+o,.1,a,2.95,Oe),e.upper&&Ue(r,r+o,.05-e.jut,a,Oe,c),s)for(let E of[0,l-r])Ue(E,E+r,-.1,a+.1,0,c+.6);for(let E=0;E<5;E++)for(let b of[0,1]){let C=-e.eave+h*E/5,I=-e.eave+h*(E+1)/5,L=_(C);Ue(-u,l+u,b?a-I:C,b?a-C:I,L-.06,L+.04)}e.ground.forEach((E,b)=>ot([r+b*_e,0],{},()=>{zn(t,b,1),e.shift=t*1.7+b*_e,E&&p2[E](e,b)})),e.upper&&e.upper.forEach((E,b)=>ot([r+b*_e,-e.jut,Oe],{},()=>{zn(t,b,2),e.shift=t*2.3+b*_e,Bd[E](e,b)})),zn(t,3);let y=e.wall!=="brick";if(y)for(let E=0;E<=n;E++){let b=r+te(E*_e,.08,o-.08);rt("stone",[b,-.02,0],[b,-.02,.2],.15,{r1:.13,tint:gs,sides:12,keep:!0}),at([b,-.02,.18],[b,-.02,Oe],.17,.17,{up:Bs,tint:e.wood,rough:.005+e.age*.006,keep:!0,r:.02}),e.upper&&at([b,-.02-e.jut,Oe-.1],[b,-.02-e.jut,c+.05],.15,.15,{up:Bs,tint:e.wood,rough:.005,keep:!0,r:.02})}if((y||e.upper)&&(at([r,-.03-e.jut,Oe-.06],[r+o,-.03-e.jut,Oe-.06],.18,.2,{tint:e.wood,rough:.005,keep:!0}),at([r,-.03-e.jut,c+.02],[r+o,-.03-e.jut,c+.02],.17,.18,{tint:e.wood,rough:.005,keep:!0})),e.jut){G("board",[r+o/2,-e.jut/2,Oe-.12],[o,e.jut,.05],{grain:0,scale:2,tint:e.wood,keep:!0,even:!0});for(let E=0;E<=n*2;E++){let b=r+te(E*_e/2,.06,o-.06);at([b,.2,Oe-.2],[b,-e.jut-.12,Oe-.2],.1,.14,{tint:e.wood,keep:!0})}for(let E=0;E<=n;E++){let b=r+te(E*_e,.08,o-.08);at([b,0,Oe-.85],[b,-e.jut+.05,Oe-.26],.08,.1,{tint:e.wood,keep:!0})}}e.pent&&x2(r-(s?0:.2),r+o+(s?0:.2),Oe+.12,{wood:e.wood,tint:e.tile});let T=Math.max(0,e.jut);zn(t,4),ot([l-r,a],{quarter:2},()=>{de(e.wall==="brick"?"brick":"lime",0,o,0,c,0,{tint:e.tone,shift:t})});for(let E of[0,1])ot(E?[l,0]:[0,a],{quarter:E?1:-1},()=>{if(zn(t,5,E),s)return v2(a,c,v,e.gable,{tone:e.tone,shift:t*3.1+E*11,foot:Math.max(.3,e.foot)});let b=e.side||(e.wall==="brick"?"brick":e.wall==="clay"?"clay":"lime"),C=t*3.7+E*13;de(b,0,a,e.foot,c,.03,{tint:e.tone,shift:C}),we(0,a,0,e.foot,-.03,.12,{long:.9,grown:e.age*.6}),de(e.plankGable?"board":b,0,a,c,N=>_(N)-.06,.05,{tint:e.plankGable?Hn(e.wood,.9):e.tone,shift:C});let I=e.wood,L={tint:I,keep:!0,rough:.005},P=Math.round(a/2);for(let N=0;N<=P;N++){let O=te(N*a/P,.08,a-.08);at([O,0,.1],[O,0,Math.max(c,N&&N<P?_(O)-.12:c)],.13,.15,{up:Bs,...L})}if(at([0,-.01,c],[a,-.01,c],.14,.17,L),e.upper&&at([0,-.01,Oe],[a,-.01,Oe],.14,.17,L),at([a*.25,-.01,_(a*.25)-.35],[a*.75,-.01,_(a*.25)-.35],.12,.14,L),e.jut){let[N,O]=E?[-e.jut,0]:[a,a+e.jut];de("board",N,O,Oe-.12,B=>_(B)-.06,.03,{tint:Hn(I,.9),shift:O}),at([N,-.01,Oe-.06],[O,-.01,Oe-.06],.12,.16,L),at([N,-.01,c],[O,-.01,c],.12,.16,L)}e.sideWindow&&E===e.sideWindow-1&&ot([a/2-1.2,.02,e.upper?Oe:1],{},()=>{Nn(.7,1.7,.4,1.6,-.03,{wood:e.leaf,kind:"grid",lit:e.lit,foot:0}),hr(.7,1.7,.4,1.6,-.02,I)});for(let N of[0,1]){let O=N?a+e.eave:-e.eave,B=5;for(let et=0;et<B;et++){let z=Et(O,a/2,et/B),Y=Et(O,a/2,(et+1)/B);at([z,-u+.03,_(z)-.12],[Y,-u+.03,_(Y)-.12],.035,.2,{tint:I,keep:!0,even:!0})}}if(it)for(let N=0;N<a*e.age*5;N++)ai(q(0,a),-.06,0,q(.06,.24),8)});zn(t,6);let w=Math.hypot(h,d)*1.004,x=E=>(b,C)=>{let I=te(C/w,0,1.02),L=-e.eave-M(E)+I*(h+M(E));return[b,E?a-L:L,g+p(I)+m(b,I)+.05*Math.abs((b-l/2)/(l/2+u))**6]},M=E=>E?0:T;for(let E of[0,1])Yi(x(E),-u+(s?r:0),l+u-(s?r:0),w,{tint:e.tile,slip:.004+e.age*.03,moss:e.age});if(Ji(-u+(s?r:0),l+u-(s?r:0),a/2,E=>g+d+m(E,1)+.1,{kind:e.ridge}),it&&e.age>.5)for(let E=0;E<o*4;E++){let b=q(0,l),C=q(.2,w-.3),I=x(0)(b,C);ai(I[0],I[1],I[2]+.1,q(.06,.2),7)}return{X:l,D:a,H:c,top:v,jut:e.jut}}var Gn=[0,1,0],ke=[.92,.89,.84],pe=[.95,.9,.82],me=[.68,.67,.64],Hd=[.6,.65,.5],We=[.76,.3,.23],ae=[.58,.24,.19],Kn=[.78,.44,.34];var Hs=[.32,.36,.31],sn=[.46,.4,.3];function M2(i,t,e){return[Et(i[0],t[0],e),Et(i[1],t[1],e),Et(i[2],t[2],e)]}function zs(i,t){let e=i.length-1,n=te(t,0,1)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,o=r*r,l=o*r,a=i[Math.max(0,s-1)],c=i[s],h=i[Math.min(e,s+1)],d=i[Math.min(e,s+2)];return[0,1,2].map(f=>.5*(2*c[f]+(-a[f]+h[f])*r+(2*a[f]-5*c[f]+4*h[f]-d[f])*o+(-a[f]+3*c[f]-3*h[f]+d[f])*l))}function mo(i,t,e,{rows:n=18,sides:s=12,scale:r=1,tint:o=1,capEnd:l=!0,capStart:a=!1,twist:c=0}={}){let h=it?n:Math.max(4,Math.round(n*.42)),d=it?s:Math.max(6,Math.round(s*.55)),f=vn(i),p=f.k,g=o.length?o:[o,o,o],v=q(0,1),u=q(0,1),m=[],_=[0],S=[],y=[],T=[];for(let M=0;M<=h;M++){let E=zs(t,M/h);m.push(E),M>0&&_.push(_[M-1]+Math.hypot(E[0]-m[M-1][0],E[1]-m[M-1][1],E[2]-m[M-1][2]))}for(let M=0;M<=h;M++){let E=m[Math.max(0,M-1)],b=m[Math.min(h,M+1)],C=oe([b[0]-E[0],b[1]-E[1],b[2]-E[2]]);if(S.push(C),M===0){let I=Math.abs(C[2])<.9?[0,0,1]:[1,0,0],L=oe(je(I,C));y.push(L),T.push(je(C,L))}else{let I=y[M-1],L=I[0]*C[0]+I[1]*C[1]+I[2]*C[2],P=[I[0]-C[0]*L,I[1]-C[1]*L,I[2]-C[2]*L],N=oe(Math.hypot(...P)>1e-5?P:je([1,0,0],C));y.push(N),T.push(je(C,N))}}let w=Math.max(.03,e(.3,0)),x=(M,E)=>{let b=M/h,C=Math.max(.004,e(b,E)),I=Math.cos(E+b*c),L=Math.sin(E+b*c),P=[y[M][0]*I+T[M][0]*L,y[M][1]*I+T[M][1]*L,y[M][2]*I+T[M][2]*L];return[m[M][0]+P[0]*C,m[M][1]+P[1]*C,m[M][2]+P[2]*C]};for(let M=0;M<=h;M++){let E=M/h,b=_[M]/r+u,C=.88+.16*Ge(0,.45,E);for(let I=0;I<=d;I++){let L=I/d*6.2831853,P=x(M,L),N=x(M,L+.08),O=x(M,L-.08),B=x(Math.min(h,M+1),L),et=x(Math.max(0,M-1),L),z=[N[0]-O[0],N[1]-O[1],N[2]-O[2]],Y=[B[0]-et[0],B[1]-et[1],B[2]-et[2]],Q=oe(je(z,Y)),ut=I/d*(6.2831853*w)/r+v;f.point(P,Q,ut,b,g.map(Tt=>Tt*C))}}if(f.grid(p,h+1,d+1,!0),l){let M=f.point(m[h],S[h],v,u,g.map(b=>b*.85)),E=[];for(let b=0;b<=d;b++)E.push(f.point(x(h,b/d*6.2831853),S[h],v,u,g.map(C=>C*.85)));for(let b=0;b<d;b++)f.face(M,E[b],E[b+1])}if(a){let M=S[0].map(C=>-C),E=f.point(m[0],M,v,u,g.map(C=>C*.75)),b=[];for(let C=0;C<=d;C++)b.push(f.point(x(0,C/d*6.2831853),M,v,u,g.map(I=>I*.75)));for(let C=0;C<d;C++)f.face(E,b[C+1],b[C])}return{P:m,T:S,N:y,B:T,arc:_}}function qu(i,t,e,n,s,r,o,{cell:l=.032,tint:a=ke,slopeY:c=null}={}){let h=it?l:l*2.8,d=Math.max(4,Math.ceil((s-n)/h)+1),f=Math.max(4,Math.ceil((e-t)/h)+1),p=vn(i),g=p.k,v=new Float32Array(d*f),u=1e-4;for(let S=0;S<d;S++)for(let y=0;y<f;y++){let T=y/(f-1),w=S/(d-1),x=o(t+(e-t)*T,n+(s-n)*w,T,w);v[S*f+y]=x,x>u&&(u=x)}let m=(S,y)=>v[te(S,0,d-1)*f+te(y,0,f-1)],_=a.length?a:[a,a,a];for(let S=0;S<d;S++)for(let y=0;y<f;y++){let T=y/(f-1),w=S/(d-1),x=Et(t,e,T),M=Et(n,s,w),E=m(S,y),b=(m(S,y+1)-m(S,y-1))/(2*(e-t)/(f-1)),C=(m(S+1,y)-m(S-1,y))/(2*(s-n)/(d-1)),I=.72+.32*te(E/u,0,1);if(c){let L=c(w),P=c(1)-c(0),N=s-n,O=Math.hypot(P,N),B=-N/O,et=P/O,z=oe([-b,B-C*et,et+C*B]);p.point([x,L+B*E,M+et*E],z,x/1.1,w*O/1.1,_.map(Y=>Y*I))}else{let L=oe([-b,-1,-C]);p.point([x,r-E,M],L,x/1.1,M/1.1,_.map(P=>P*I))}}p.grid(g,d,f,!0)}function Ci(i,t,e,n,s=n,r=.45){let o=vn("ao"),l=o.k,a=10,c=[r,r,r],h=o.point([i,t,e+.009],[0,0,1],.5,.5,c,1);for(let d=0;d<=a;d++){let f=d/a*6.2831853;o.point([i+Math.cos(f)*n,t+Math.sin(f)*s,e+.009],[0,0,1],.5+.5*Math.cos(f),.5+.5*Math.sin(f),c,1)}for(let d=0;d<a;d++)o.face(h,l+1+d,l+2+d)}function Gs(i,t,e,n,s,r,{tint:o=1,u0:l=0,v0:a=0,u1:c=1,v1:h=1,open:d=1}={}){let f=vn(i),p=o.length?o:[o,o,o],g=f.point(t,r,l,h,p,d),v=f.point(e,r,c,h,p,d),u=f.point(n,r,c,a,p,d),m=f.point(s,r,l,a,p,d);f.face(g,v,u),f.face(g,u,m)}function ka(i,t,e,{dir:n=1,scale:s=1}={}){let r=s;ot([i,t,e],{angle:n>0?0:Math.PI},()=>{G("stone",[0,0,.14*r],[.34*r,.24*r,.28*r],{r:.03*r,tint:[.46,.44,.4],keep:!0});let o=[[-.04*r,0,.22*r],[-.14*r,0,.48*r],[-.06*r,0,.74*r],[.14*r,0,.84*r],[.24*r,0,.68*r]];mo("stone",o,l=>r*(.14*(1-.55*l)+.03*Math.sin(l*9)),{rows:10,sides:8,scale:.4,tint:[.48,.45,.4]}),it&&G("stone",[-.2*r,0,.5*r],[.1*r,.09*r,.4*r],{r:.02*r,tint:[.42,.4,.36]})})}function Yu(i,t,{count:e=5,scale:n=1,sag:s=.24}={}){if(!it)return;let r=n,o=e,l=Math.atan2(t[1]-i[1],t[0]-i[0]);for(let a=0;a<o;a++){let c=Et(.05,.36,a/Math.max(1,o-1)),h=Et(i[0],t[0],c),d=Et(i[1],t[1],c),f=Et(i[2],t[2],c)-s*Math.sin(c*Math.PI)-.04*r,p=(a===0?.24:.19-a*.012)*r;ot([h,d,f],{angle:l},()=>{G("stone",[0,0,p*.4],[.12*r,.09*r,p*1],{r:.02*r,tint:[.46,.44,.4]}),rt("stone",[-.02*r,0,p*.68],[.05*r,0,p*1.12],.045*r,{r1:.022*r,sides:6,tint:[.5,.47,.42]})})}}function Ba(i,t,e,n=1){if(!it)return;let s=n;rt("iron",[i,t,e],[i,t,e-.18*s],.008*s,{sides:5}),rt("bronze",[i,t,e-.17*s],[i,t,e-.36*s],.045*s,{r1:.075*s,sides:10,rows:3,tint:sn,bulge:r=>s*(.042+.036*r*r)}),$i(i-.025*s,t,e-.36*s,.05*s,.16*s,sn,{folds:1})}function Gd(i,t,e,n=1){if(!it)return;zn(n,97);let s=q(.14,.3),r=q(-.04,.04),o=q(-.04,.04),l=i+r,a=t+o,c=e+s;rt("bambooCulm",[i,t,e-.25],[l,a,c],.009,{sides:5,tint:[.18,.3,.14]});let h=Ke()<.38,d=h?6:10,f=vn("lotusFlower");for(let p=0;p<(h?1:2);p++){let g=p===0?d:7,v=h?.28:p===0?.92:.48,u=(h?.085:p===0?.105:.082)*q(.9,1.15),m=u*.48;for(let _=0;_<g;_++){let S=(_+p*.5)/g*6.2831853+q(-.1,.1),y=Math.cos(S),T=Math.sin(S),w=-T,x=y,M=[l+y*Math.sin(v)*u,a+T*Math.sin(v)*u,c+Math.cos(v)*u],E=[l+y*Math.sin(v*.72)*u*.54,a+T*Math.sin(v*.72)*u*.54,c+Math.cos(v*.72)*u*.54],b=oe([y*Math.cos(v),T*Math.cos(v),Math.sin(v)+.35]),C=h?[1,.74,.8]:[1,.82+p*.08,.86+p*.06],I=f.point([l,a,c],b,.5,1,C),L=f.point([E[0]-w*m,E[1]-x*m,E[2]],b,.05,.45,C),P=f.point(M,b,.5,0,C),N=f.point([E[0]+w*m,E[1]+x*m,E[2]],b,.95,.45,C);f.face(I,L,P),f.face(I,P,N)}}h||rt("lotusFlower",[l,a,c],[l,a,c+.032],.024,{r1:.018,sides:8,tint:[1.05,.86,.28]})}function Vd(i,t,e=0){ot([i,t,e],{},()=>{Ci(0,0,0,.62,.48,.45),G("timber",[0,0,.06],[.96,.64,.12],{grain:0,r:.016,tint:Jt.dark,keep:!0}),G("redwood",[0,0,.135],[.88,.56,.04],{grain:0,r:.01,tint:ae,keep:!0}),rt("straw",[0,0,.155],[0,0,.27],.28,{r1:.25,sides:it?16:8,rows:3,tint:[.88,.74,.48],keep:!0,bulge:n=>.26+.03*Math.sin(Math.PI*n)})})}function y2(i,t,e,n=.22){let s=n*2.55;G("stone",[i,t,e+.06],[s,s,.12],{r:.018,seg:.3,rough:.004,tint:ke,keep:!0}),rt("stone",[i,t,e+.11],[i,t,e+.31],n*1.24,{sides:it?14:8,rows:it?6:3,tint:pe,keep:!0,bulge:r=>n*(1.22+.14*Math.sin(Math.PI*te(r*1.15,0,1))-.18*Ge(.65,1,r))})}function mi(i,t,e,n,s=.19,{tint:r=We,base:o=!0}={}){o&&y2(i,t,e,s);let l=o?e+.29:e;rt("redwood",[i,t,l],[i,t,n],s,{r1:s*.91,sides:it?16:8,rows:it?4:1,tint:r,keep:!0,scale:1.5}),it&&rt("timber",[i,t,n-.14],[i,t,n-.04],s*1.04,{sides:12,tint:Jt.dark})}function za(i,t,e,{dir:n=1,w:s=.52,h:r=.36,tint:o=ae}={}){if(!it)return;let l=n;G("redwood",[i+l*s*.45,t,e-r*.18],[s*.9,.09,r*.36],{grain:0,r:.014,tint:o}),G("timber",[i+l*s*.24,t,e-r*.52],[s*.48,.08,r*.38],{grain:0,r:.016,tint:Jt.dark}),G("redwood",[i+l*s*.11,t,e-r*.82],[s*.22,.075,r*.26],{grain:0,r:.015,tint:o})}function ur(i,t,e,{scale:n=1,tint:s=ae,beamTint:r=Jt.dark}={}){let o=n;if(G("redwood",[i,t,e+.05*o],[.24*o,.24*o,.1*o],{r:.008,tint:s,keep:!0}),G("timber",[i,t,e+.14*o],[.58*o,.12*o,.1*o],{grain:0,r:.006,tint:r,keep:!0}),G("redwood",[i,t-.12*o,e+.16*o],[.13*o,.48*o,.1*o],{grain:1,r:.006,tint:s,keep:!0}),!!it){for(let l of[-.23*o,.23*o])G("timber",[i+l,t,e+.22*o],[.11*o,.11*o,.07*o],{r:.005,tint:r});G("timber",[i,t-.22*o,e+.27*o],[.84*o,.12*o,.09*o],{grain:0,r:.005,tint:r}),at([i,t+.18*o,e+.33*o],[i,t-.56*o,e+.21*o],.1*o,.11*o,{mat:"redwood",tint:s});for(let l of[-.34*o,0,.34*o])G("redwood",[i+l,t-.22*o,e+.34*o],[.11*o,.11*o,.07*o],{r:.005,tint:s})}}function Wd(i,t,e,n,s,r){let o=(i+t)/2,l=(e+n)/2,a=t-i,c=n-e,h=r-s;if(Ue(i,t,e,n,s,r),G("stone",[o,l,s+h*.13],[a+.28,c+.28,h*.26],{grain:0,r:.022,seg:.6,rough:.006,tint:me,keep:!0}),G("stone",[o,l,s+h*.29],[a+.14,c+.14,h*.09],{grain:0,r:.02,seg:.6,tint:ke,keep:!0}),G("stone",[o,l,s+h*.56],[a-.06,c-.06,h*.46],{grain:0,r:.015,seg:.6,rough:.005,tint:me,keep:!0}),G("stone",[o,l,s+h*.84],[a+.16,c+.16,h*.11],{grain:0,r:.02,seg:.6,tint:ke,keep:!0}),G("stone",[o,l,r-h*.065],[a+.26,c+.26,h*.13],{grain:0,r:.024,seg:.6,rough:.004,tint:pe,keep:!0}),it){let d=Math.max(4,Math.round(a/1.9));for(let p=0;p<=d;p++){let g=Et(i+.1,t-.1,p/d);for(let v of[e-.01,n+.01])G("stone",[g,v,s+h*.56],[.22,.1,h*.45],{r:.012,tint:ke})}let f=Math.max(3,Math.round(c/1.9));for(let p=1;p<f;p++){let g=Et(e+.1,n-.1,p/f);for(let v of[i-.01,t+.01])G("stone",[v,g,s+h*.56],[.1,.22,h*.45],{r:.012,tint:ke})}}}function Pi(i,t,e,{span:n=1.65,h:s=.92,tint:r=ke}={}){let o=t[0]-i[0],l=t[1]-i[1],a=Math.hypot(o,l);if(a<.2)return;let c=Math.atan2(l,o),h=Math.max(1,Math.round(a/n));ot([i[0],i[1],e],{angle:c},()=>{for(let d=0;d<=h;d++){let f=a*d/h;G("stone",[f,0,s*.52],[.19,.19,s*1.04],{r:.018,seg:.3,rough:.004,tint:r,keep:!0}),G("stone",[f,0,s*1.05],[.24,.24,.055],{r:.015,tint:pe,keep:!0}),it&&rt("stone",[f,0,s*1.075],[f,0,s*1.145],.105,{sides:16,rows:3,tint:me,bulge:p=>.095+.022*Math.sin(Math.PI*p)}),rt("stone",[f,0,s*1.12],[f,0,s*1.34],.088,{sides:it?14:6,rows:it?8:3,tint:pe,keep:!0,bulge:p=>{let g=.055*(1-Ge(0,.18,p)),v=.092*Math.sin(Math.PI*Math.pow(te((p-.08)/.92,0,1),.7)),u=.022*(1-p);return Math.max(.008,g+v+u)}})}for(let d=0;d<h;d++){let f=a*d/h+.09,p=a*(d+1)/h-.09,g=p-f,v=(f+p)/2;if(!(g<.1)){if(G("stone",[v,0,.08],[g+.02,.16,.16],{grain:0,r:.015,tint:me,keep:!0}),G("stone",[v,0,s*.51],[g,.09,s*.62],{grain:0,r:.01,rough:.003,tint:me,keep:!0}),it)for(let u of[-.048,.048])G("stone",[v,u,s*.72],[g*.82,.028,.055],{grain:0,r:.008,tint:r}),G("stone",[v,u,s*.28],[g*.82,.028,.055],{grain:0,r:.008,tint:r}),G("stone",[v,u,s*.5],[g*.26,.032,s*.26],{r:.015,tint:pe});G("stone",[v,0,s*.88],[g+.02,.17,.11],{grain:0,r:.02,rough:.004,tint:pe,keep:!0})}}})}function Xd(i,t,e,n,s,r,{arch:o=.18,crossCards:l=2}={}){let a=vn(i),c=oe(e),h=oe(je(c,Math.abs(c[2])<.92?[0,0,1]:[1,0,0])),d=je(h,c),f=r.length?r:[r,r,r];for(let p=0;p<l;p++){let g=p===0?q(-.35,.35):p===1?1.15+q(-.25,.25):-1.05+q(-.25,.25),v=Math.cos(g),u=Math.sin(g),m=Gt(h.map(x=>x*v),d.map(x=>x*u)),_=Gt(d.map(x=>x*v),h.map(x=>-x*u)),S=oe(Gt(_,[0,0,.65])),y=a.k,T=it?2:1,w=it?2:1;for(let x=0;x<=T;x++){let M=x/T,E=-o*M*M*s+.06*Math.sin(M*Math.PI)*s,b=.72+.38*M;for(let C=0;C<=w;C++){let I=C/w,L=(I-.5)*n*(.75+.45*Math.sin(M*Math.PI*.85)),P=-Math.abs(I-.5)*.14*n,N=Gt(Gt(Gt(t,c,M*s),m,L),_,E+P);a.point(N,S,I,1-M,f.map(O=>O*b))}}a.grid(y,T+1,w+1,!1)}}function S2(i=1.48,t=.34){Ci(0,0,0,i*1.24,i*1.24,.48);let e=8;for(let n=0;n<e;n++){let s=(n+.5)/e*6.2831853,r=2*i*Math.tan(Math.PI/e)+.06;G("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.42],[.22,r,t*.84],{R:Re(0,0,s),grain:1,r:.02,rough:.006,tint:me,keep:!0}),G("stone",[Math.cos(s)*i,Math.sin(s)*i,t*.92],[.3,r+.04,t*.22],{R:Re(0,0,s),grain:1,r:.024,rough:.005,tint:pe,keep:!0})}if(Ai("mud",(n,s)=>{let r=n*(i-.06),o=s*6.2831853,l=t*.56+.24*(1-n*n)+.03*ks(Math.cos(o)*r,Math.sin(o)*r,0,.4);return[Math.cos(o)*r,Math.sin(o)*r,l]},it?6:2,it?16:8,{uv:(n,s,r)=>[r[0]/1.1,r[1]/1.1],tint:[.36,.39,.3]}),Ci(0,0,t*.72,.78,.78,.55),it){for(let n=0;n<24;n++){let s=q(0,6.283),r=q(.46,i-.18);ai(Math.cos(s)*r,Math.sin(s)*r,t*.62+.15*(1-(r/i)**2),q(.11,.26),8)}for(let n=0;n<14;n++){let s=q(0,6.283),r=i+q(.18,.72),o=Math.cos(s)*r,l=Math.sin(s)*r;G("leaf",[o,l,.008],[q(.08,.16),q(.06,.12),.006],{R:Re(0,0,q(0,6.28)),r:.002,tint:[q(.28,.44),q(.26,.36),q(.14,.22)],even:!0})}}}function go(i=8.2,t=1,{ribbons:e=!0}={}){zn(t,41,i),S2(1.48,.34);let n=[.84,.81,.76],s=.22,r=q(-.55,.55),o=q(-.45,.45),l=[[0,0,s-.15],[r*.18,o*.18,s+i*.16],[r*.55+q(-.22,.22),o*.55+q(-.22,.22),s+i*.36],[r*.85+q(-.28,.28),o*.85+q(-.28,.28),s+i*.56],[r*.65+q(-.35,.35),o*.75+q(-.35,.35),s+i*.76],[r*.45+q(-.35,.35),o*.55+q(-.35,.35),s+i*.92]];mo("bark",l,(u,m)=>{let _=Et(.35,.055,Math.pow(u,.82)),S=.25*Math.exp(-u*10.5)*(.48+.52*Math.cos(5*m+.4)),y=.1*_*Math.sin(6*m+u*5.5)+.048*_*Math.cos(11*m-u*3);return _+S+y},{rows:24,sides:16,scale:.95,tint:n,twist:.55});let c=5;for(let u=0;u<c;u++){let m=u/c*6.283+.32+q(-.18,.18),_=q(.86,1.24),S=Math.cos(m),y=Math.sin(m),T=[[S*.06,y*.06,s+.36],[S*.34,y*.34,s+.22],[S*(_*.68),y*(_*.68),s+.11],[S*_,y*_,s-.08]];mo("bark",T,(w,x)=>Et(.138,.032,w)*(1+.12*Math.sin(4*x)),{rows:9,sides:8,scale:.7,tint:n.map(w=>w*.8)})}let h=[],d=[],f=zs(l,.96);h.push({p:f,dir:[0,0,1],size:1.05,outer:1});let p=12;for(let u=0;u<p;u++){let m=Et(.35,.91,u/(p-1))+q(-.025,.025),_=zs(l,te(m,.33,.93)),S=u*2.39996+q(-.26,.26),y=i*Et(.42,.2,(m-.33)/.6)*q(.86,1.15),T=y*Et(.24,.58,(m-.33)/.6),w=Math.cos(S),x=Math.sin(S),M=-x,E=w,b=q(-.34,.34)*y,C=[[_[0],_[1],_[2]-.04],[_[0]+w*y*.34+M*b*.3,_[1]+x*y*.34+E*b*.3,_[2]+T*.16],[_[0]+w*y*.7+M*b*.72,_[1]+x*y*.7+E*b*.72,_[2]+T*.64],[_[0]+w*y+M*b*.38,_[1]+x*y+E*b*.38,_[2]+T+q(.1,.38)]],I=Et(.108,.052,(m-.33)/.6);mo("bark",C,(N,O)=>{let B=1+.24*Math.exp(-N*10);return Et(I,.015,Math.pow(N,.8))*B*(1+.06*Math.sin(5*O+N*4))},{rows:12,sides:10,scale:.72,tint:n}),u<4&&d.push(zs(C,.52),zs(C,.74));let L=oe([C[3][0]-C[2][0],C[3][1]-C[2][1],C[3][2]-C[2][2]+.28]);h.push({p:C[3],dir:L,size:.96,outer:.92});let P=it?4:2;for(let N=0;N<P;N++){let O=Et(.28,.84,N/Math.max(1,P-1)),B=zs(C,O),et=(N%2===0?1:-1)*(u%2===0?1:-1),z=S+et*q(.48,.92),Y=y*q(.32,.5),Q=Math.cos(z),ut=Math.sin(z),Tt=[B,[B[0]+Q*Y*.52,B[1]+ut*Y*.52,B[2]+Y*q(.12,.32)],[B[0]+Q*Y,B[1]+ut*Y,B[2]+Y*q(.28,.58)]];mo("bark",Tt,gt=>Et(I*.46,.011,gt),{rows:6,sides:7,scale:.55,tint:n});let Z=oe([Q,ut,.42]);h.push({p:Tt[2],dir:Z,size:.84,outer:.65+.35*O}),h.push({p:Tt[1],dir:oe([Q,ut,.68]),size:.72,outer:.28+.35*O})}}let g=zs(l,.66),v=it?10:3;for(let u of h)for(let m=0;m<v;m++){let _=q(0,6.283),S=q(.03,.5)*u.size,y=[Math.cos(_)*S,Math.sin(_)*S,q(-.14,.34)*u.size],T=Gt(u.p,y),w=oe([u.dir[0]*.42+Math.cos(_)*.82,u.dir[1]*.42+Math.sin(_)*.82,q(.08,.62)]),x=te((T[2]-i*.3)/(i*.66),0,1),M=te(Math.hypot(T[0]-g[0],T[1]-g[1])/(i*.42),0,1),E=te(.38+.44*x+.32*M*u.outer,.34,1.16),b=q(.82,1.14),C=Ge(.55,1,x*.65+M*.35),I=E*b*Et(.7,.96,C),L=E*b*Et(.84,1.04,C),P=E*b*Et(.74,.72,C),N=q(.46,.76)*u.size,O=q(.58,.92)*u.size;Xd("cypress",T,w,N,O,[I,L,P],{arch:q(.1,.24),crossCards:it?2:1})}if(it&&e&&d.length)for(let u=0;u<Math.min(5,d.length);u++){let m=d[u],_=q(.42,.68),S=q(.045,.068),y=[q(.68,.84),q(.11,.17),q(.09,.13)];ot([m[0],m[1],m[2]-.02],{angle:q(0,6.283)},()=>{$i(-S/2,0,0,S,_,y,{folds:2}),ot([.015,.01,-.02],{angle:q(.4,1.1)},()=>{$i(-S*.4,0,0,S*.8,_*.78,y.map(T=>T*.9),{folds:1})})})}}function Ki(i=5.6,t=1){zn(t,71,i);let e=it?10:5;for(let n=0;n<e;n++){let s=q(0,6.283),r=q(.06,.58),o=Math.cos(s)*r,l=Math.sin(s)*r,a=i*q(.72,1.12),c=s+q(-.5,.5),h=a*q(.1,.24),d=[[o,l,-.05],[o+Math.cos(c)*h*.22,l+Math.sin(c)*h*.22,a*.35],[o+Math.cos(c)*h*.62,l+Math.sin(c)*h*.62,a*.7],[o+Math.cos(c)*h*1.12,l+Math.sin(c)*h*1.12,a]],f=q(.032,.048),p=[.26*q(.85,1.15),.42*q(.85,1.15),.16*q(.85,1.15)];mo("bambooCulm",d,v=>{let u=Math.exp(-Math.pow((v*11-Math.round(v*11))/.09,2))*.008;return Et(f,f*.38,v)+u},{rows:14,sides:7,scale:.4,tint:p});let g=it?5:2;for(let v=0;v<g;v++){let u=Et(.46,.98,v/Math.max(1,g-1)),m=zs(d,u),_=c+q(-1.6,1.6),S=q(.8,1.15);Xd("bamboo",m,[Math.cos(_),Math.sin(_),q(.08,.45)],q(.58,.88),q(.76,1.12),[S,S,S],{arch:q(.22,.38),crossCards:it?2:1})}}if(it)for(let n=0;n<10;n++){let s=q(0,6.283),r=q(.1,.72);ai(Math.cos(s)*r,Math.sin(s)*r,0,q(.12,.28),6)}}function qd(i,t,e,n=.28,s=1){zn(s,83);let r=q(0,6.283),o=q(.78,1.12),l=[.14*o,.27*o,.12*o],a=[.22*o,.32*o,.14*o],c=vn("lotus"),h=it?4:2,d=it?16:8,f=c.k;for(let p=0;p<=h;p++){let g=p/h;for(let v=0;v<=d;v++){let u=r+Et(.16,6.1231853,v/d),m=Math.sin(u*7+s)*.014*g*g+Math.cos(u*13-s)*.008*g,_=n*g*(1+.06*Math.sin(u*5+s)),S=.012+.024*g*g+m,y=i+Math.cos(u)*_,T=t+Math.sin(u)*_,w=e+S,x=M2(l,a,g);c.point([y,T,w],oe([-Math.cos(u)*.15*g,-Math.sin(u)*.15*g,1]),.5+.5*g*Math.cos(u),.5+.5*g*Math.sin(u),x)}}c.grid(f,h+1,d+1,!1),it&&rt("bambooCulm",[i,t,e-.38],[i,t,e+.012],.01,{sides:5,tint:[.14,.24,.12]})}function rh(i,t,e=0){ot([i,t,e],{},()=>{if(Ci(0,0,0,.92,.92,.55),G("stone",[0,0,.09],[1.28,1.28,.18],{r:.024,rough:.006,tint:me,keep:!0}),G("stone",[0,0,.22],[1.06,1.06,.1],{r:.02,tint:pe,keep:!0}),rt("bronze",[0,0,.26],[0,0,1.12],.44,{sides:it?24:10,rows:it?12:5,tint:Hs,keep:!0,cap:!1,bulge:n=>{let s=.42+.24*Math.sin(Math.PI*Math.pow(n,.68)*.88),r=n>.92?.055*Ge(.92,1,n):0,o=Math.abs(n-.42)<.03||Math.abs(n-.72)<.03?.022:0;return s+r+o}}),rt("bronze",[0,0,1.06],[0,0,1.13],.62,{sides:it?24:10,tint:sn,keep:!0,cap:!1}),Ai("dye",(n,s)=>[.56*n*Math.cos(s*6.2832),.56*n*Math.sin(s*6.2832),1.01],1,16,{flip:!0,tint:[.04,.07,.06]}),it)for(let n of[-1,1]){rt("bronze",[n*.62,0,.76],[n*.68,0,.76],.075,{sides:10,tint:sn});for(let s=0;s<10;s++){let r=s/10*6.283,o=(s+1)/10*6.283;rt("bronze",[n*.69,Math.sin(r)*.085,.65+Math.cos(r)*.085],[n*.69,Math.sin(o)*.085,.65+Math.cos(o)*.085],.014,{sides:5,cap:!1,tint:sn})}}})}function oh(i,t,e=0,{angle:n=0}={}){ot([i,t,e],{angle:n},()=>{if(Ci(0,0,0,.92,.62,.45),G("stone",[0,0,.14],[1.32,.78,.28],{r:.025,rough:.006,tint:me,keep:!0}),G("stone",[0,0,.35],[1.06,.56,.16],{r:.022,rough:.005,tint:ke,keep:!0}),G("stone",[0,0,1.32],[.84,.22,1.82],{r:.018,rough:.004,tint:pe,keep:!0}),it){for(let r of[-.39,.39])G("stone",[r,-.105,1.32],[.065,.036,1.76],{r:.008,tint:ke});for(let r of[.44,2.18])G("stone",[0,-.105,r],[.82,.036,.065],{grain:0,r:.008,tint:ke});Gs("steleFace",[-.355,-.114,.475],[.355,-.114,.475],[.355,-.114,2.145],[-.355,-.114,2.145],[0,-1,0],{tint:pe})}G("stone",[0,0,2.26],[.94,.3,.1],{grain:0,r:.018,tint:ke,keep:!0});let s=it?12:5;for(let r=0;r<s;r++){let o=r/s,l=(r+1)/s,a=.88*Math.sqrt(Math.max(.05,1-o*o)),c=2.31+(o+l)*.28;G("stone",[0,0,c],[a,.26,.075],{grain:0,r:.018,rough:.005,tint:pe,keep:!0})}it&&qu("stone",-.38,.38,2.32,2.82,-.125,(r,o,l,a)=>{let c=Math.sqrt(Math.max(0,1-Math.pow((l-.5)*2,2)));if(a>c*.96)return 0;let h=Ge(0,.12,c-a)*(1-Ge(.12,.24,c-a))*.044,d=Math.exp(-((l-.5)**2+(a-.44)**2)/.018)*.054,f=Math.exp(-Math.pow((a-(.38+.24*Math.sin(l*Math.PI)))/.16,2))*(.5+.5*Math.sin(r*28+o*16))*.036*Ge(.08,.22,c-a);return h+d+f},{cell:.022,tint:pe})})}function xo(i,t,e=0,{lit:n=!0}={}){ot([i,t,e],{},()=>{Ci(0,0,0,.48,.48,.42),rt("stone",[0,0,0],[0,0,.22],.36,{r1:.28,sides:6,tint:me,keep:!0}),rt("stone",[0,0,.2],[0,0,1.12],.13,{r1:.11,sides:6,rows:3,tint:ke,keep:!0,bulge:s=>.11+.03*Math.sin(s*Math.PI)}),rt("stone",[0,0,1.1],[0,0,1.24],.14,{r1:.3,sides:6,tint:pe,keep:!0});for(let s=0;s<6;s++){let r=s/6*6.283;at([Math.cos(r)*.2,Math.sin(r)*.2,1.22],[Math.cos(r)*.2,Math.sin(r)*.2,1.62],.045,.045,{mat:"stone",up:Gn,tint:ke,keep:!0})}rt(n?"glow":"paper",[0,0,1.26],[0,0,1.58],.12,{sides:8,tint:[1,.78,.48],keep:!0}),rt("stone",[0,0,1.6],[0,0,1.94],.44,{sides:6,rows:4,tint:me,keep:!0,bulge:s=>.44*(1-s)*(1-.25*Math.sin(Math.PI*s))+.05}),rt("stone",[0,0,1.92],[0,0,2.08],.07,{r1:.015,sides:6,tint:pe,keep:!0})})}var Yd=[0,1,0],b2=[.92,.9,.85];function ji(i,t,e,n,{long:s=1.1,wide:r=.5,tint:o=1,holes:l=[]}={}){let a=Math.round((t-i)/r),c=(t-i)/a;for(let h=0;h<a;h++)for(let d=e-q(0,s*.7);d<n-.02;){let f=q(.6,1.3)*s,p=Math.max(d,e),g=Math.min(d+f,n),v=q(.62,.95)*o,u=i+(h+.5)*c,m=-.07+q(-.006,.006);d+=f,!(g-p<.06||l.some(_=>u>_[0]&&u<_[1]&&g>_[2]&&p<_[3]))&&(G("stone",[u,(p+g)/2,m],[c-.014,g-p-.014,.14],{R:Re(q(-.006,.006),q(-.008,.008),0),grain:1,r:.018,seg:.4,scale:1.25,tint:[v,v*.985,v*.95],rough:.005,lump:.3,skip:"z-",keep:!0,even:!0}),Ke()<.12&&ai(u-c/2,q(p,g),0,q(.03,.09),6))}Ai("mud",(h,d)=>[Et(i,t,d),Et(e,n,h),-.05],2,4,{uv:(h,d,f)=>[f[0]/1.4,f[1]/1.4],flip:!0,tint:.8})}function vo(i,t,e,n,s=-.02,r=1){let o=l=>Math.max(2,Math.round(l/.5));Ai("mud",(l,a)=>{let c=Et(i,t,a),h=Et(e,n,l);return[c,h,s+.014*ks(c,h,0,.7)]},o(n-e),o(t-i),{uv:(l,a,c)=>[c[0]/1.4,c[1]/1.4],flip:!0,tint:r})}function xs(i,t,e,n,{lift:s=.55,flat:r=0,tint:o=.72,cut:l=0}={}){let a=c=>n*(.62*c+.38*c*c);for(let c=0;c<4;c++){let h=c%2?t:i,d=c%2?i:t,f=c%2?0:r,p=c%2?d-r:d,g=Math.hypot(p,n),v=m=>Et(h,f,m),u=(m,_)=>{let S=te(_/g,0,1),y=Math.max(.01,v(S)),T=te(Math.abs(m)/y,0,1)**5*(1-S)**2;return[m*(1+.05*T),-d+S*p-.3*T,e+a(S)+s*T]};ot([0,0],{quarter:c},()=>{let m=l?g*l:g;Yi(u,-h,h,m,{tint:o,slip:.006,rafters:.7,keep:(T,w)=>Math.abs(T)<=v(te(w/g,0,1))});let _=9;for(let T=0;T<_;T++){let w=E=>{let b=g*E,C=u(v(E)*.999,b);return[C[0],C[1],C[2]+.14+(E===0?.1:0)]},x=T/_*(l||1),M=(T+1)/_*(l||1);at(w(x),w(M),.17,.17,{mat:"stone",tint:.5,r:.04,keep:!0,even:!0})}let S=u(h,0),y=oe([1,-1,0]);for(let T=0;T<4;T++)G("stone",[S[0]+y[0]*.09*T,S[1]+y[1]*.09*T,S[2]+.24+.05*T*T*.6],[.14-.02*T,.14-.02*T,.16-.02*T],{R:Re(0,0,Math.PI/4),r:.03,tint:.45,keep:!0})})}}function ah(i,t,e=0,n=.95){let s=[.9,.7,.58];Jn(i,t,e+.45,n,.17,.045,s,{grain:0,keep:!0});for(let r of[-1,1])for(let o of[-1,1])at([i+r*(n/2-.06),t+o*.11,e],[i+r*(n/2-.13),t+o*.05,e+.43],.045,.045,{up:Yd,tint:s,keep:!0})}function lh(i,t,e=1){at([i,t,0],[i,t,3.1],.11,.11,{up:Yd,tint:Jt.dark,keep:!0,r:.02}),at([i,t,2.95],[i,t+.6*e,3],.07,.08,{tint:Jt.dark,keep:!0}),G("stone",[i,t,.08],[.3,.3,.2],{tint:b2,keep:!0}),Ri(i,t+.5*e,2.5,.2,[1,.82,.55],.25)}var ch=(i,t,e,n)=>Oa(i,t,0,e,n);var li=-.32,se={x0:-5.8,x1:5.8,y0:-17.2,y1:-12.8},fr=1.15;function Ha(i){let t=(se.y0+se.y1)/2,e=Math.abs(i-t),n=3,s=.65;return e>n?0:.76*te((n-e)/(n-s),0,1)}function Zd(i,t){return t<3.15||t>21.6?0:t>=6.15&&Math.abs(i)<=11.8?fr:(Math.abs(i)<=2.45&&Math.abs(i)>=.58||Math.abs(i)>=6.5&&Math.abs(i)<=8.9)&&t>=3.15&&t<=6.15?fr*te((t-3.15)/3,0,1):0}function Ga(i,t,e,n,{holes:s=[]}={}){ji(i,t,e,n,{long:1.15,wide:.62,tint:.94,holes:s});for(let r=e;r<n-.1;r+=1.05){let o=r,l=Math.min(n,r+1.05),a=(o+l)/2;if(!s.some(c=>0>c[0]&&0<c[1]&&l>c[2]&&o<c[3])){for(let c of[-1.25,0,1.25]){let h=q(.84,1.02);G("stone",[c,a,-.042+q(-.003,.003)],[1.22,l-o-.016,.14],{grain:1,r:.016,seg:.45,rough:.004,tint:pe.map(d=>d*h),skip:"z-",keep:!0,even:!0})}for(let c of[-2.02,2.02])G("stone",[c,a,-.025],[.24,l-o-.014,.16],{grain:1,r:.018,rough:.005,tint:me,skip:"z-",keep:!0,even:!0})}}}function Jd(){let{x0:i,x1:t,y0:e,y1:n}=se,s=(e+n)/2,r=t-i,o=n-e;Ai("mud",(h,d)=>[Et(i,t,d),Et(e,n,h),li-.55],3,5,{uv:(h,d,f)=>[f[0]/1.6,f[1]/1.6],flip:!0,tint:.45});let l=h=>{for(let d=0;d<3;d++){let f=-.06-(d+1)*.34,p=Ge(0,1.4,d),g=[0,1,2].map(v=>Et(ke[v],Hd[v],p)*(1-.25*p));we(0,h,f,f+.34,-.02,.32,{long:.85,tint:g,rough:.008,grown:d===0?.35:.1})}for(let d=0;d<h-.05;d+=1.45){let f=Math.min(1.45,h-d);G("stone",[d+f/2,.14,.04],[f-.012,.38,.16],{grain:0,r:.022,rough:.005,tint:pe,keep:!0})}};ot([i,n],{},()=>l(r)),ot([t,e],{quarter:2},()=>l(r)),ot([i,e],{quarter:1},()=>l(o)),ot([t,n],{quarter:-1},()=>l(o));for(let h of[e-.18,n+.18])Pi([i-.15,h],[-1.75,h],.08,{span:1.4,h:.68}),Pi([1.75,h],[t+.15,h],.08,{span:1.4,h:.68});if(Pi([i-.18,e-.15],[i-.18,n+.15],.08,{span:1.5,h:.68}),Pi([t+.18,e-.15],[t+.18,n+.15],.08,{span:1.5,h:.68}),[[-4.35,s-.85,.29],[-3.85,s-.45,.22],[-3.45,s+.95,.26],[-2.85,s+1.25,.2],[-4.75,s+.55,.24],[-3.1,s-1.15,.25],[-4.15,s+.15,.21],[2.85,s+.72,.27],[3.45,s+1.15,.21],[3.95,s-.82,.3],[4.55,s-.42,.23],[4.65,s+.88,.25],[2.65,s-1.18,.22],[3.3,s-.35,.24]].forEach(([h,d,f],p)=>qd(h,d,li,f,10+p)),[[-4.05,s-.62],[-3.22,s+1.05],[-4.55,s+.38],[3.12,s+.92],[4.18,s-.62],[3.55,s-.45]].forEach(([h,d],f)=>Gd(h,d,li,30+f)),it)for(let[h,d]of[[-5.35,e+.4],[-5.35,n-.4],[-5.15,s],[5.35,e+.4],[5.35,n-.4],[5.15,s]])ai(h,d,li-.06,q(.45,.76),16);ot([0,s],{},()=>{let v=li-.95,u=7,m=(3.1-.65)/u;for(let _ of[-1,1])for(let S=0;S<u;S++){let y=_*(3.1-(S+.5)*m),T=.78*(S+1)/u;for(let w of[-.76,.76])G("stone",[w,y,T-.09],[1.48,m+.04,.18],{grain:0,r:.018,seg:.35,rough:.005,tint:pe.map(x=>x*q(.86,1.02)),keep:!0})}for(let _ of[-.95,0,.95])G("stone",[_,0,.78-.08],[.94,.65*2,.2],{grain:1,r:.018,rough:.004,tint:pe,keep:!0});for(let _ of[0,1])ot([0,0],{quarter:_?1:-1},()=>{let y=it?17:11;for(let w=0;w<y;w++){let x=Et(.45,Math.PI-.45,(w+.5)/y);G("stone",[Math.cos(x)*(1.75+.14),-1.55+.14,v+Math.sin(x)*(1.75+.14)],[.24,.34,.32],{R:Re(0,-x,0),grain:2,r:.016,rough:.005,tint:ke.map(M=>M*(w%2?.93:1.04)),keep:!0})}for(let w of[-1,1])G("stone",[w*2.1,-1.55+.16,.02],[1.7,.28,.72],{grain:0,r:.02,rough:.008,tint:me,keep:!0});let T=[-3.1,-1.8,-.65,.65,1.8,3.1];for(let w of T){let x=Ha(s+w);G("stone",[w,-1.55+.1,x+.42],[.2,.2,.86],{r:.02,rough:.004,tint:ke,keep:!0}),G("stone",[w,-1.55+.1,x+.855],[.24,.24,.05],{r:.014,tint:pe,keep:!0}),it&&rt("stone",[w,-1.55+.1,x+.88],[w,-1.55+.1,x+.935],.1,{sides:14,rows:3,tint:me,bulge:M=>.092+.02*Math.sin(Math.PI*M)}),rt("stone",[w,-1.55+.1,x+.915],[w,-1.55+.1,x+1.12],.085,{sides:it?14:6,rows:it?7:3,tint:pe,keep:!0,bulge:M=>{let E=.052*(1-Ge(0,.18,M)),b=.088*Math.sin(Math.PI*Math.pow(te((M-.08)/.92,0,1),.7));return Math.max(.008,E+b+.02*(1-M))}})}for(let w=0;w<T.length-1;w++){let x=T[w],M=T[w+1],E=Ha(s+x),b=Ha(s+M),C=(x+M)/2,I=Math.hypot(M-x,b-E),L=Math.atan2(b-E,M-x);G("stone",[C,-1.55+.1,(E+b)/2+.4],[I-.16,.12,.56],{R:Re(0,-L,0),grain:0,r:.018,rough:.005,tint:me,keep:!0}),G("stone",[C,-1.55+.1,(E+b)/2+.72],[I-.14,.17,.1],{R:Re(0,-L,0),grain:0,r:.02,rough:.004,tint:pe,keep:!0})}});Ai("stone",(_,S)=>{let y=Et(.45,Math.PI-.45,_);return[Et(-1.55+.08,1.55-.08,S),Math.cos(y)*1.75,v+Math.sin(y)*1.75]},it?28:14,5,{uv:(_,S)=>[_*5,S*2.5],tint:[.7,.69,.64],flip:!0})})}function Kd(){Ue(-7.8,-2.1,-5.4/2,5.4/2,0,4.6),Ue(2.1,7.8,-5.4/2,5.4/2,0,4.6),Ue(-7.8,7.8,-5.4/2,5.4/2,3.3,4.6+.6);for(let r of[-1,1])we(-7.8,7.8,0,.22,r*(5.4/2+.35),.45,{long:1.1,tint:ke});G("stone",[0,0,.08],[15.6+.4,5.4+.4,.16],{grain:0,r:.02,tint:me,keep:!0});for(let[r,o]of[[-7.8,-2.1],[2.1,7.8]]){for(let l of[-5.4/2,5.4/2])ot([r,l],{quarter:l>0?2:0},()=>{let a=o-r;l>0?ot([-a,0],{},()=>{de("templeWall",0,a,.55,4.6,0,{tint:Kn,shift:r*1.3}),we(0,a,.16,.56,-.05,.16,{long:.9,tint:ke})}):(de("templeWall",0,a,.55,4.6,0,{tint:Kn,shift:r*1.7}),we(0,a,.16,.56,-.05,.16,{long:.9,tint:ke}))});for(let l of[r,o])ot([l,-5.4/2],{quarter:l===r?-1:1},()=>{l===r?ot([-5.4,0],{},()=>de("templeWall",0,5.4,.16,4.6,0,{tint:Kn,shift:l})):de("templeWall",0,5.4,.16,4.6,0,{tint:Kn,shift:l})})}for(let r of[-5.4/2,5.4/2])G("templeWall",[0,r,(3.35+4.6)/2],[4.4,.28,4.6-3.35],{tint:Kn,keep:!0});G("board",[0,0,3.36],[4.4,5.4,.08],{grain:1,tint:Jt.dark,keep:!0});for(let r=-2.2;r<=2.2;r+=1.1)at([-2.2,r,3.24],[2.2,r,3.24],.16,.22,{mat:"redwood",tint:ae,keep:!0});let s=[-7.8+.25,-4.6,-2.05,2.05,4.6,7.8-.25];for(let r of[-5.4/2-.05,5.4/2+.05]){for(let o of s)mi(o,r,.15,4.6-.1,.19);at([-7.8-.2,r,4.6-.15],[7.8+.2,r,4.6-.15],.22,.26,{mat:"redwood",tint:ae,keep:!0});for(let o=-7.8+.6;o<=7.8-.5;o+=1.45)ot([o,r,4.6-.02],{quarter:r>0?2:0},()=>ur(0,0,0,{scale:.92}))}for(let r of[0,1])ot([r?1.92:-1.92,-.45,.16],{mirrored:!!r,angle:r?.65:-.78},()=>{Ln(0,1.88,0,0,3.12,We,{w:.26,thick:.08,loose:0});for(let o of[.22,1.55,2.95])at([0,-.05,o],[1.88,-.05,o],.05,.11,{mat:"redwood",tint:ae,keep:!0});if(it)for(let o=0;o<5;o++)for(let l=0;l<6;l++)rt("bronze",[.22+l*.28,-.04,.55+o*.48],[.22+l*.28,-.085,.55+o*.48],.028,{sides:8,tint:sn});rt("bronze",[1.55,-.04,1.48],[1.55,-.09,1.48],.09,{sides:12,tint:sn,keep:!0})});for(let r of[-2.45,2.45])ot([r,-5.4/2-.65,0],{},()=>{G("stone",[0,0,.24],[.56,1.15,.48],{r:.03,rough:.008,tint:me,keep:!0}),rt("stone",[-.18,-.08,.86],[.18,-.08,.86],.44,{sides:it?18:10,tint:pe,keep:!0}),G("stone",[0,.36,.72],[.34,.42,.54],{r:.04,tint:ke,keep:!0})});G("timber",[0,-5.4/2-.16,3.92],[2.56,.11,.96],{grain:0,r:.016,tint:Jt.dark,keep:!0}),Gs("plaqueGate",[-1.18,-5.4/2-.222,3.51],[1.18,-5.4/2-.222,3.51],[1.18,-5.4/2-.222,4.33],[-1.18,-5.4/2-.222,4.33],[0,-1,0],{tint:1}),ot([0,0],{},()=>{xs(7.8+1.15,5.4/2+1.25,4.6+.15,2.95,{lift:.62,flat:7.8-1.9,tint:.72}),Ji(-(7.8-1.9),7.8-1.9,0,()=>4.6+3.18,{kind:"fine",tint:.56}),ka(-(7.8-1.9),0,4.6+3.14,{dir:-1,scale:.9}),ka(7.8-1.9,0,4.6+3.14,{dir:1,scale:.9})}),ot([0,5.4/2],{},()=>{G("stone",[0,3.1/2,1.48/2],[6.2,3.1,1.48],{grain:0,r:.025,rough:.006,tint:me,keep:!0}),G("board",[0,3.1/2,1.48+.04],[6.2+.16,3.1+.16,.08],{grain:0,scale:2,tint:Jt.dark,keep:!0});for(let a of[-6.2/2+.25,6.2/2-.25])mi(a,3.1-.22,1.48+.06,4.6+.2,.15);at([-6.2/2,3.1-.22,4.6+.12],[6.2/2,3.1-.22,4.6+.12],.18,.22,{mat:"redwood",tint:We,keep:!0});for(let a of[-2.2,-1.1,0,1.1,2.2])ot([a,3.1-.22,4.6+.22],{quarter:2},()=>ur(0,0,0,{scale:.78}));for(let a of[1.48+.16,1.48+.78])at([-6.2/2+.25,3.1-.12,a],[6.2/2-.25,3.1-.12,a],.07,.07,{mat:"redwood",tint:We,keep:!0});if(it)for(let a=1;a<18;a++){let c=Et(-2.8000000000000003,2.8000000000000003,a/18);at([c,3.1-.12,1.48+.16],[c,3.1-.12,1.48+.78],.028,.028,{mat:"redwood",up:Gn,tint:We})}ot([0,3.1/2],{},()=>{xs(6.2/2+.85,3.1/2+.75,4.6+.32,1.75,{lift:.45,flat:6.2/2-1.2,tint:.74}),Ji(-(6.2/2-1.2),6.2/2-1.2,0,()=>4.6+2.15,{kind:"fine",tint:.56})});for(let a of[-6.2/2+.55,6.2/2-.55])Ri(a,3.1-.2,4.6-.55,.24,[1,.38,.22],.45)});for(let r of[-3.1,3.1])Ri(r,-5.4/2-.55,3.35,.24,[1,.38,.22],.45)}function jd(i,t){ot([i,t,0],{},()=>{Ue(-1.1,1.1,-1.1,1.1,0,2.4),Ci(0,0,0,1.65,1.65,.46),rt("stone",[0,0,0],[0,0,.18],1.38,{r1:1.32,sides:8,tint:me,keep:!0}),rt("stone",[0,0,.18],[0,0,.34],1.12,{r1:1.06,sides:8,tint:pe,keep:!0});for(let e=0;e<3;e++){let n=e/3*6.283+.52;rt("bronze",[Math.cos(n)*.62,Math.sin(n)*.62,.34],[Math.cos(n)*.42,Math.sin(n)*.42,.92],.12,{r1:.09,sides:10,tint:Hs,keep:!0})}rt("bronze",[0,0,.78],[0,0,1.48],.58,{sides:it?20:10,rows:it?10:4,tint:Hs,keep:!0,bulge:e=>.48+.22*Math.sin(Math.PI*te(e*1.1,0,1))+(Math.abs(e-.85)<.06?.06:0)});for(let e of[-1,1])at([e*.66,0,1.25],[e*.78,0,1.56],.08,.08,{mat:"bronze",tint:sn,keep:!0}),at([e*.78,0,1.56],[e*.58,0,1.62],.07,.07,{mat:"bronze",tint:sn,keep:!0});if(rt("ash",[0,0,1.38],[0,0,1.54],.52,{r1:.16,sides:16,rows:3,tint:[.84,.82,.77],keep:!0,bulge:e=>.52*(1-.68*e*e)}),rt("ember",[0,0,1.49],[0,0,1.55],.25,{r1:.12,sides:12,tint:[1.15,.34,.08],keep:!0}),it)for(let e=0;e<15;e++){let n=e*2.1,s=q(.02,.3),r=q(-.045,.045),o=q(-.045,.045),l=q(.24,.4);rt("timber",[Math.cos(n)*s,Math.sin(n)*s,1.48],[Math.cos(n)*s+r,Math.sin(n)*s+o,1.48+l],.005,{sides:4,tint:[.52,.35,.2]}),rt("ember",[Math.cos(n)*s+r,Math.sin(n)*s+o,1.48+l],[Math.cos(n)*s+r,Math.sin(n)*s+o,1.5+l],.009,{sides:5,tint:[1.2,.28,.05]})}for(let e=0;e<8;e++){let n=e/8*6.283;at([Math.cos(n)*.48,Math.sin(n)*.48,1.46],[Math.cos(n)*.46,Math.sin(n)*.46,2.02],.055,.055,{mat:"bronze",up:Gn,tint:Hs,keep:!0})}rt("bronze",[0,0,1.98],[0,0,2.48],.82,{sides:8,rows:6,tint:Hs,keep:!0,bulge:e=>.82*Math.pow(1-e,1.25)+.08*Math.pow(1-e,4)+.06}),rt("bronze",[0,0,2.45],[0,0,2.74],.09,{sides:10,rows:5,tint:sn,keep:!0,bulge:e=>.08*Math.sin(Math.PI*e)+.025}),Vd(0,-2.15,0)})}function Qd(i){Ue(-2.6+.1,2.6-.1,-2.6+.1,2.6-.1,0,2.45),Ue(-2.6-.9,2.6+.9,-2.6-.9,2.6+.9,5.65,5.65+.4);let s=i==="bell"?1:3;for(let r=0;r<4;r++)ot([0,0],{quarter:r},()=>{de("brick",-2.6,2.6,.55,2.45,-2.6,{holes:[[-.75,.75,0,1.85]],tint:.92,shift:r*5});for(let[c,h]of[[-2.6-.04,-.78],[.78,2.6+.04]])we(c,h,0,.56,-2.6-.06,.24,{long:.8,tint:me,grown:.35});for(let c of[-.82,.82])G("stone",[c,-2.6,.94],[.18,.3,1.88],{tint:ke,r:.015,keep:!0});G("stone",[0,-2.6,1.94],[1.9,.32,.22],{grain:0,tint:pe,r:.018,keep:!0}),G("stone",[0,-2.6+.12,.06],[1.56,.44,.12],{grain:0,tint:me,r:.015,keep:!0});for(let c of[-.74,.74])G("brick",[c,-2.6+.48,.96],[.12,.9,1.82],{tint:.62,keep:!0});G("timber",[0,-2.6+.42,1.82],[1.46,.72,.1],{grain:0,tint:Jt.dark,keep:!0}),G("dark",[0,-2.6+1.05,.96],[1.54,.06,1.84],{keep:!0});let a=r===s||r===0;for(let c of[0,1]){let h=a?c?.58:-.44:0;ot([c?.68:-.68,-2.6+.22,.12],{mirrored:!!c,angle:h},()=>{Ln(0,.67,0,0,1.66,ae,{w:.22,thick:.055,loose:0});for(let d of[.18,.85,1.52])at([0,-.035,d],[.67,-.035,d],.035,.075,{mat:"timber",tint:Jt.dark,keep:!0});rt("bronze",[.54,-.03,.84],[.54,-.065,.84],.055,{sides:10,tint:sn,keep:!0})})}G("stone",[0,-2.6-.06,2.45+.06],[2.6*2+.24,.32,.16],{grain:0,tint:pe,r:.02,keep:!0});for(let c of[-2.05,-.72,.72,2.05])mi(c,-2.05,2.45+.12,5.65+.15,.14);at([-2.2,-2.05,5.65+.08],[2.2,-2.05,5.65+.08],.18,.22,{mat:"redwood",tint:ae,keep:!0}),Gs("caihua",[-2.05,-2.145,5.65-.22],[2.05,-2.145,5.65-.22],[2.05,-2.145,5.65-.02],[-2.05,-2.145,5.65-.02],[0,-1,0],{u1:2});for(let c of[-1.4,0,1.4])ot([c,-2.05,5.65+.18],{},()=>ur(0,0,0,{scale:.8}));for(let c of[2.45+.28,2.45+.98])at([-2.05,-2.05,c],[2.05,-2.05,c],.08,.08,{mat:"redwood",tint:We,keep:!0});if(it)for(let c=1;c<16;c++){let h=Et(-2,2,c/16);at([h,-2.05,2.45+.28],[h,-2.05,2.45+.98],.028,.028,{mat:"redwood",up:Gn,tint:We})}});G("board",[0,0,2.45+.14],[4.3,4.3,.1],{scale:2,tint:Jt.dark,keep:!0}),G("dark",[0,0,5.65+.25],[4,4,.06],{keep:!0}),xs(3.55,3.55,2.45+.02,2.2,{lift:.46,cut:.44,tint:.72}),xs(3.35,3.35,5.65+.15,2.55,{lift:.64,tint:.7}),rt("bronze",[0,0,5.65+2.65],[0,0,5.65+3.62],.18,{sides:12,rows:12,tint:sn,keep:!0,bulge:r=>.05+.16*Math.max(0,Math.sin(r*9.5))*(1-r*.68)});for(let r of[-1,1])for(let o of[-1,1])Yu([r*3.12,o*3.12,5.65+.62],[0,0,5.65+2.58],{count:4,scale:.76,sag:.36}),Ba(r*3.18,o*3.18,5.65+.6,.85),Ba(r*3.38,o*3.38,2.45+.38,.78);if(i==="bell"){for(let r of[-.95,.95])at([r,0,2.45+.18],[r,0,5.65-.1],.18,.18,{mat:"timber",up:Gn,tint:Jt.dark,keep:!0});at([-1.2,0,5.65-.35],[1.2,0,5.65-.35],.22,.24,{mat:"timber",tint:Jt.dark,keep:!0}),rt("bronze",[0,0,2.45+1.18],[0,0,2.45+2.38],.56,{sides:it?24:12,rows:it?14:6,tint:Hs,keep:!0,bulge:r=>{let o=.56*(1-.34*Math.pow(r,.72))+(r<.1?.045*(1-r/.1):0),l=Math.abs(r-.28)<.025||Math.abs(r-.62)<.025?.025:0;return r>.92?.22*(1-(r-.92)/.08)+.04:o+l}}),rt("bronze",[0,0,2.45+2.36],[0,0,5.65-.35],.075,{sides:8,tint:sn,keep:!0}),rt("timber",[0,-1.75,2.45+1.52],[0,-.62,2.45+1.52],.095,{sides:10,tint:Jt.plain,keep:!0});for(let r of[-1.52,-.85])rt("straw",[0,r,2.45+1.55],[0,r,5.65-.35],.018,{sides:6,tint:.9,keep:!0})}else{for(let r of[-.58,.58])at([r,-.58,2.45+.18],[r,.58,2.45+.18],.12,.12,{mat:"redwood",tint:ae,keep:!0}),at([r,-.45,2.45+.22],[r,-.15,2.45+1.55],.1,.1,{mat:"redwood",tint:We,keep:!0}),at([r,.45,2.45+.22],[r,.15,2.45+1.55],.1,.1,{mat:"redwood",tint:We,keep:!0});at([-.62,0,2.45+.78],[.62,0,2.45+.78],.1,.1,{mat:"redwood",tint:We,keep:!0}),rt("redwood",[-.52,0,2.45+1.72],[.52,0,2.45+1.72],.62,{sides:it?24:12,rows:8,tint:We,keep:!0,bulge:r=>.58+.12*Math.sin(Math.PI*r)});for(let r of[-.53,.53])rt("straw",[r,0,2.45+1.72],[r+Math.sign(r)*.04,0,2.45+1.72],.57,{sides:it?22:10,tint:[1.18,1.06,.88],keep:!0})}Ri(0,-2.28,5.65-.55,.22,[1,.4,.22],.45)}var tp=(i,t)=>ot([i,t],{},()=>Qd("bell")),ep=(i,t)=>ot([i,t],{},()=>Qd("drum"));function $u(i=26,t=10){Ue(0,i,3.6-.35,3.6,0,3.55+.6),Ue(0,i,-.8,3.6+.5,3.55,3.55+.4),we(0,i,0,.22,-.15,.36,{long:1.05,tint:pe}),ot([0,0,.22],{},()=>ji(.05,i-.05,.05,3.6-.25,{long:.9,wide:.55,tint:.88})),de("templeWall",0,i,.65,3.55,3.6-.18,{tint:Kn,shift:i}),we(0,i,.22,.68,3.6-.26,.14,{long:.95,tint:me});for(let c=0;c<=t;c++){let h=i*c/t;if(mi(h,.12,.22,3.55-.08,.15),c>0&&za(h-.13,.12,3.55-.22,{dir:-1,w:.46,h:.34}),c<t&&za(h+.13,.12,3.55-.22,{dir:1,w:.46,h:.34}),at([h,.12,3.55-.12],[h,3.6-.2,3.55-.12],.15,.18,{mat:"redwood",tint:ae,keep:!0}),c<t&&c!==4&&c!==5){let d=h+.18,f=i*(c+1)/t-.18;Jn((d+f)/2,.24,.22+.46,f-d,.4,.055,ae,{grain:0,keep:!0});for(let p of[d+.12,f-.12])at([p,.22,.22],[p,.22,.22+.44],.07,.07,{mat:"redwood",up:Gn,tint:ae,keep:!0});if(at([d,.02,.22+.88],[f,.02,.22+.88],.07,.065,{mat:"redwood",tint:We,keep:!0}),it)for(let p=1;p<8;p++){let g=Et(d,f,p/8);at([g,.08,.22+.46],[g,.02,.22+.88],.026,.026,{mat:"redwood",up:Gn,tint:We})}}c%2===1&&c<t&&Ri(h,-.25,3.55-.68,.19,[1,.42,.22],.38)}at([-.2,.12,3.55-.12],[i+.2,.12,3.55-.12],.18,.22,{mat:"redwood",tint:ae,keep:!0});for(let c=.8;c<i-.5;c+=1.65)ur(c,.12,3.55-.02,{scale:.75});for(let c of[i*.2,i*.5,i*.8])ot([c,3.6-.74,.22],{},()=>{Ci(0,.14,0,.95,.45,.48),Jn(0,.14,.96,1.56,.64,.065,ae,{grain:0,keep:!0});for(let h of[-.66,.66])for(let d of[-.12,.4])at([h,d,0],[h,d,.94],.085,.085,{mat:"timber",up:Gn,tint:Jt.dark,keep:!0});G("timber",[0,.18,.48],[1.26,.46,.82],{grain:0,r:.012,tint:[.36,.26,.2],keep:!0}),$i(-.56,-.07,.92,1.12,.72,[.3,.08,.06],{folds:4}),G("timber",[0,.42,1.62],[1.28,.06,1.24],{grain:0,tint:[.24,.18,.15],keep:!0});for(let h of[-.62,.62])G("redwood",[h,.18,1.62],[.08,.52,1.26],{tint:ae,keep:!0});G("redwood",[0,.14,2.26],[1.52,.68,.1],{grain:0,r:.014,tint:We,keep:!0}),G("stone",[0,.1,2.38],[1.66,.78,.12],{grain:0,r:.02,tint:.48,keep:!0}),G("stone",[0,.14,2.5],[1.42,.32,.12],{grain:0,r:.025,tint:.44,keep:!0});for(let h of[0,1])ot([h?.58:-.58,-.06,1],{mirrored:!!h,angle:h?.95:-1.08},()=>{Nn(0,.56,0,1.18,0,{wood:We,kind:"grid",lit:!1,foot:.34})});G("timber",[0,.28,1.04],[.32,.16,.1],{r:.01,tint:Jt.dark,keep:!0}),G("redwood",[0,.3,1.38],[.18,.045,.58],{r:.01,tint:[.52,.16,.12],keep:!0}),rt("bronze",[0,.04,.99],[0,.04,1.18],.11,{r1:.13,sides:10,tint:Hs,keep:!0});for(let h of[-.34,.34])rt("bronze",[h,.06,.99],[h,.06,1.15],.04,{r1:.025,sides:8,tint:sn}),rt("cloth",[h,.06,1.15],[h,.06,1.32],.018,{sides:6,tint:[.62,.14,.1]})});let r=3.6/2+.9,o=1.65,l=Math.hypot(r,o),a=c=>(h,d)=>{let f=te(d/l,0,1),p=-.9+f*r;return[h,c?3.6-p:p,3.55+.18+o*(.72*f+.28*f*f)]};for(let c of[0,1])Yi(a(c),-.35,i+.35,l,{tint:.74,slip:.015,moss:.5,rafters:.65});Ji(-.35,i+.35,3.6/2,()=>3.55+.18+o+.12,{kind:"plain",tint:.54})}function $d(i,t,e,{scale:n=1,role:s="judge",robeTint:r=[.46,.24,.2],trimTint:o=[.58,.46,.3],angle:l=0}={}){ot([i,t,e],{angle:l},()=>{let a=n;G("timber",[0,0,.24*a],[.96*a,.86*a,.48*a],{r:.022,tint:Jt.dark,keep:!0}),G("redwood",[0,0,.52*a],[1.04*a,.92*a,.09*a],{r:.016,tint:ae,keep:!0});for(let h of[-.44*a,.44*a])at([h,-.32*a,.55*a],[h,-.32*a,1.08*a],.07*a,.07*a,{mat:"redwood",up:Gn,tint:ae,keep:!0}),at([h,.34*a,.55*a],[h,.34*a,1.16*a],.07*a,.07*a,{mat:"redwood",up:Gn,tint:ae,keep:!0}),at([h,-.36*a,1.08*a],[h,.36*a,1.12*a],.09*a,.07*a,{mat:"redwood",tint:We,keep:!0});s==="god"&&(G("redwood",[0,.37*a,1.44*a],[1.1*a,.11*a,1.72*a],{r:.022,tint:ae,keep:!0}),G("timber",[0,.35*a,2.34*a],[1.32*a,.18*a,.18*a],{grain:0,r:.035,tint:o,keep:!0})),Ai("redwood",(h,d)=>{let f=(d*2-1)*Math.PI,p=Et(.56*a,1.24*a,h),g=Et(.45*a,.3*a,h),v=Math.exp(-Math.pow((h-.52)/.28,2))*.12*a*Math.max(0,-Math.cos(f)),u=.024*a*Math.sin(f*9)*(1-h*.55),m=(g+u)*Math.sin(f),_=-(g*.88+v+u)*Math.cos(f)-.04*a;return[m,_,p]},it?8:4,it?20:10,{uv:(h,d)=>[d*2.2,h*1.4],tint:r}),rt("redwood",[0,.02*a,1.18*a],[0,.04*a,1.7*a],.31*a,{r1:.23*a,sides:it?14:8,rows:5,tint:r,keep:!0,bulge:h=>a*(.31-.08*h+.05*Math.sin(Math.PI*h))});for(let h of[-1,1])rt("redwood",[h*.25*a,.04*a,1.62*a],[h*.31*a,-.22*a,1.18*a],.12*a,{r1:.19*a,sides:it?12:6,rows:4,tint:r,keep:!0}),rt("cloth",[h*.31*a,-.22*a,1.18*a],[h*.29*a,-.29*a,1.14*a],.15*a,{r1:.12*a,sides:10,cap:!1,tint:o.map(d=>d*.62),keep:!0});G("cloth",[0,-.26*a,1.47*a],[.24*a,.04*a,.22*a],{r:.012,tint:o,keep:!0}),rt("bronze",[0,-.02*a,1.2*a],[0,-.02*a,1.28*a],.33*a,{sides:14,tint:o,keep:!0}),rt("cloth",[0,.02*a,1.66*a],[0,.02*a,1.74*a],.2*a,{r1:.16*a,sides:12,tint:[.82,.78,.7],keep:!0});let c=[.76,.69,.6];rt("timber",[0,.02*a,1.72*a],[0,.01*a,2.04*a],.135*a,{sides:it?14:8,rows:6,tint:c,keep:!0,bulge:h=>.135*a*(.64+.4*Math.sin(Math.PI*h))}),(s==="god"||Ke()<.7)&&rt("timber",[0,-.11*a,1.76*a],[0,-.15*a,1.44*a],.068*a,{r1:.025*a,sides:8,tint:[.16,.15,.14],keep:!0}),rt("dark",[0,.02*a,1.99*a],[0,.04*a,2.26*a],.155*a,{r1:.125*a,sides:14,rows:4,tint:[.2,.18,.18],keep:!0,bulge:h=>.155*a*(1-.18*h+(h>.55?.03*Math.sin((h-.55)*7):0))});for(let h of[-1,1])G("dark",[h*.29*a,.05*a,2.06*a],[.36*a,.032*a,.072*a],{R:Re(0,0,h*-.08),r:.014,tint:[.22,.2,.2],keep:!0});s==="god"?(rt("bronze",[-.18*a,.02*a,2.05*a],[.18*a,.02*a,2.05*a],.014*a,{sides:6,tint:o,keep:!0}),G("stone",[0,-.35*a,1.45*a],[.105*a,.026*a,.48*a],{r:.008,tint:[.86,.89,.82],keep:!0})):(ot([.28*a,-.34*a,1.24*a],{angle:.18},()=>{G("paper",[-.09*a,0,0],[.18*a,.24*a,.025*a],{R:Re(.25,.22,0),tint:[.88,.82,.7],keep:!0}),G("paper",[.09*a,0,0],[.18*a,.24*a,.025*a],{R:Re(.25,-.22,0),tint:[.88,.82,.7],keep:!0})}),rt("timber",[-.3*a,-.3*a,1.18*a],[-.34*a,-.36*a,1.62*a],.015*a,{sides:6,tint:Jt.plain,keep:!0}),rt("dark",[-.34*a,-.36*a,1.62*a],[-.35*a,-.37*a,1.7*a],.02*a,{r1:.004*a,sides:6,keep:!0}))})}function w2(i,t,e){ot([i,t,e],{},()=>{at([-3.1/2,0,0],[3.1/2,0,0],.11,.11,{mat:"timber",tint:Jt.dark,keep:!0}),at([-3.1/2,0,1.05],[3.1/2,0,1.05],.11,.11,{mat:"timber",tint:Jt.dark,keep:!0}),at([-3.1/2,0,1.05*.67],[3.1/2,0,1.05*.67],.09,.08,{mat:"timber",tint:Jt.dark,keep:!0});for(let o of[-3.1/2,3.1/2])at([o,0,0],[o,0,1.05],.11,.11,{mat:"timber",up:Gn,tint:Jt.dark,keep:!0});for(let o of[-3.1*.38,3.1*.38])rt("iron",[o,0,1.05],[o,0,1.05+.55],.016,{sides:6,keep:!0});for(let o=0;o<13;o++){let l=Et(-1.33,1.33,o/12);if(rt("timber",[l,0,.05],[l,0,1.05-.05],.015,{sides:6,tint:Jt.plain,keep:!0}),!it)continue;let a=o%3===0?1:0,c=(o*2+1)%4;for(let h=0;h<2;h++){let d=h<a?.7785000000000001+h*.085:.9500000000000001-(1-h)*.085;rt("timber",[l,0,d-.036],[l,0,d+.036],.068,{sides:10,rows:3,tint:[.85,.64,.42],bulge:f=>.03+.048*Math.sin(Math.PI*f)})}for(let h=0;h<5;h++){let d=h<c?.6235000000000002-h*.085:.1+(4-h)*.085;rt("timber",[l,0,d-.036],[l,0,d+.036],.068,{sides:10,rows:3,tint:[.85,.64,.42],bulge:f=>.03+.048*Math.sin(Math.PI*f)})}}})}function np(){let n=fr,s=8.4,r=s+12,o=-11.8,l=11.8,a=6.2,c=21.6;Wd(o,l,a,c,0,n),ji(o+.15,l-.15,a+.15,c-.15,{long:1,wide:.6,tint:.9}),Pi([o+.1,a+.12],[-8.95,a+.12],n,{span:1.45}),Pi([-6.45,a+.12],[-2.5,a+.12],n,{span:1.4}),Pi([2.5,a+.12],[6.45,a+.12],n,{span:1.4}),Pi([8.95,a+.12],[l-.1,a+.12],n,{span:1.45}),Pi([o+.12,a+.12],[o+.12,c-.12],n,{span:1.65}),Pi([l-.12,a+.12],[l-.12,c-.12],n,{span:1.65});let h=(u,m)=>{let y=n/8;for(let T=0;T<8;T++){let w=3.2+(T+.5)*.375,x=(T+1)*y;G("stone",[(u+m)/2,w,x/2],[m-u,.375+.04,x],{grain:0,r:.018,seg:.4,rough:.005,tint:pe.map(M=>M*q(.9,1.02)),keep:!0,skip:"z-"})}for(let T of[u-.14,m+.14]){let w=Math.atan2(n,3);G("stone",[T,4.7,n*.52],[.28,Math.hypot(3,n),.38],{R:Re(w,0,0),grain:1,r:.02,tint:ke,keep:!0}),G("stone",[T,3.16,.34],[.3,.3,.68],{r:.022,tint:pe,keep:!0})}};h(-8.8,-6.6),h(6.6,8.8),h(-2.45,-.68),h(.68,2.45);{let u=Math.atan2(n,3);G("stone",[0,4.7,n*.44-.09],[1.34,Math.hypot(3,n),.4],{R:Re(u,0,0),grain:1,r:.02,tint:me,keep:!0}),qu("stone",-.62,.62,.14,n+.08,0,(m,_,S,y)=>{let T=Math.min(S,1-S,y,1-y),w=Ge(0,.06,T)*(1-Ge(.06,.11,T))*.052,x=Math.exp(-Math.pow((m-.19*Math.sin(y*11))/.14,2))*.068*Ge(.1,.25,y)*Ge(.95,.78,y),M=Math.exp(-(m*m+Math.pow((y-.84)*2.4,2))/.028)*.072,E=(.5+.5*Math.sin(m*16+Math.cos(y*18)*2.2)*Math.cos(y*15-Math.abs(m)*9))*.036*Ge(.08,.18,T),b=(.5+.5*Math.sin(m*24)*Math.sin(y*40))*.032*(1-Ge(.08,.24,y));return .012+w+x+M+E+b},{cell:.032,tint:pe,slopeY:m=>Et(3.22,6.18,m)})}Ue(-20/2,-2.1,s-.1,s+.25,n,n+5.4),Ue(2.1,20/2,s-.1,s+.25,n,n+5.4),Ue(-20/2,20/2,r-.25,r+.1,n,n+5.4),Ue(-20/2-.1,-20/2+.25,s,r,n,n+5.4),Ue(20/2-.25,20/2+.1,s,r,n,n+5.4),Ue(-20/2-1.5,20/2+1.5,s-1.5,r+1.5,n+5.4+.1,n+5.4+.6);let d=[-20/2+.2,-6.2,-2.35,2.35,6.2,20/2-.2];for(let u of d)mi(u,s-1.15,n,n+5.4-.15,.22),mi(u,s,n,n+5.4-.05,.21),mi(u,r,n,n+5.4-.05,.21);for(let u of[s+4,s+8])for(let m of[-20/2+.2,20/2-.2])mi(m,u,n,n+5.4-.05,.21);for(let u of[-6.2,-2.35,2.35,6.2])for(let m of[s+4.2,s+8.6])mi(u,m,n,n+5.4+1.35,.24,{tint:ae});at([-20/2-.3,s-1.15,n+5.4-.18],[20/2+.3,s-1.15,n+5.4-.18],.26,.3,{mat:"redwood",tint:ae,keep:!0}),Gs("caihua",[-20/2+.2,s-1.29,n+5.4-.56],[20/2-.2,s-1.29,n+5.4-.56],[20/2-.2,s-1.29,n+5.4-.24],[-20/2+.2,s-1.29,n+5.4-.24],[0,-1,0],{u1:7.5}),at([-20/2+.1,s-1.15,n+5.4-.58],[20/2-.1,s-1.15,n+5.4-.58],.16,.12,{mat:"redwood",tint:We,keep:!0});for(let u=-20/2+.4;u<=20/2-.3;u+=1.48)ur(u,s-1.15,n+5.4-.02,{scale:1});for(let u of d)at([u,s-1.15,n+5.4-.22],[u,s,n+5.4-.22],.2,.24,{mat:"redwood",tint:ae,keep:!0});de("templeWall",-2.35,2.35,n+3.35,n+5.4,s,{tint:Kn,shift:11});for(let u of[0,1])ot([u?2.05:-2.05,s+.12,n],{mirrored:!!u,angle:u?1.25:-1.32},()=>{Ln(0,2.02,0,.04,3.28,We,{w:.28,thick:.08,loose:0});for(let m of[.25,1.65,3.1])at([0,-.05,m],[2.02,-.05,m],.05,.11,{mat:"redwood",tint:ae,keep:!0});if(it)for(let m=0;m<5;m++)for(let _=0;_<6;_++)rt("bronze",[.24+_*.3,-.04,.55+m*.52],[.24+_*.3,-.085,.55+m*.52],.028,{sides:8,tint:sn});rt("bronze",[1.68,-.04,1.56],[1.68,-.09,1.56],.09,{sides:12,tint:sn,keep:!0})});for(let[u,m]of[[-6,-2.55],[2.55,6]]){we(u,m,n,n+.92,s-.04,.24,{long:.9,tint:me}),de("templeWall",u,m,n+3.6,n+5.4,s,{tint:Kn,shift:u});for(let _=0;_<4;_++){let S=Et(u+.04,m-.04,_/4),y=Et(u+.04,m-.04,(_+1)/4);Nn(S,y-.02,n+.94,n+3.55,s+.04,{wood:ae,kind:"steps",lit:!1,foot:.18})}}for(let[u,m]of[[-20/2+.2,-6.4],[6.4,20/2-.2]]){let _=(u+m)/2;we(u,m,n,n+.92,s-.04,.24,{long:.9,tint:me}),de("templeWall",u,m,n+.92,n+5.4,s,{holes:[[_-.9,_+.9,n+2,n+3.5]],tint:Kn,shift:u*2}),G("stone",[_,s-.06,n+1.94],[2.04,.28,.13],{grain:0,r:.014,tint:pe,keep:!0}),G("redwood",[_,s+.04,n+3.54],[1.96,.24,.12],{grain:0,r:.012,tint:ae,keep:!0});for(let S of[_-.93,_+.93])G("redwood",[S,s+.04,n+2.75],[.11,.24,1.56],{r:.01,tint:ae,keep:!0});G("dark",[_,s+.26,n+2.75],[1.8,.05,1.5],{keep:!0}),Nn(_-.88,_+.88,n+2.01,n+3.49,s+.14,{wood:ae,kind:"grid",lit:!1,foot:0})}for(let u of[0,1]){let m=u?9.85:-9.85;ot([m,u?s:r],{quarter:u?1:-1},()=>{de("templeWall",0,12,n+.7,n+5.4,0,{tint:Kn,shift:31+u*17}),we(0,12,n,n+.72,-.05,.18,{long:1,tint:me})}),ot([m+(u?-.24:.24),u?r:s],{quarter:u?-1:1},()=>{de("limeOld",0,12,n,n+5.4,0,{tint:[.82,.75,.66],shift:51+u*13,wave:0})})}de("limeOld",-20/2+.2,20/2-.2,n,n+5.4,r-.24,{holes:[[-.85,.85,n,n+2.55]],tint:[.8,.73,.64],shift:77,wave:0}),ot([20/2,r],{quarter:2},()=>{de("templeWall",0,20,n+.7,n+5.4,0,{holes:[[20/2-.85,20/2+.85,n,n+2.55]],tint:Kn,shift:83}),we(0,20,n,n+.72,-.05,.18,{long:1,tint:me})}),G("dark",[0,r+.1,n+1.28],[1.75,.06,2.55],{keep:!0});for(let u of[-6.2,-2.35,2.35,6.2]){at([u,s,n+5.4-.12],[u,r,n+5.4-.12],.28,.34,{mat:"timber",tint:Jt.dark,keep:!0}),at([u,s+2.2,n+5.4+.95],[u,r-2.2,n+5.4+.95],.24,.28,{mat:"timber",tint:Jt.dark,keep:!0});for(let m of[s+2.4,r-2.4])at([u,m,n+5.4-.02],[u,m,n+5.4+.98],.18,.18,{mat:"redwood",up:Gn,tint:ae,keep:!0});at([u,s+4.4,n+5.4+1.85],[u,r-4.4,n+5.4+1.85],.2,.22,{mat:"timber",tint:Jt.dark,keep:!0}),at([u,(s+r)/2,n+5.4+1.85],[u,(s+r)/2,n+5.4+2.7],.16,.16,{mat:"redwood",up:Gn,tint:ae,keep:!0})}for(let[u,m]of[[s+.5,n+5.4+.2],[s+2.6,n+5.4+1.2],[s+4.8,n+5.4+2.1],[(s+r)/2,n+5.4+2.75],[r-4.8,n+5.4+2.1],[r-2.6,n+5.4+1.2],[r-.5,n+5.4+.2]])at([-20/2,u,m],[20/2,u,m],.18,.18,{mat:"timber",tint:Jt.dark,keep:!0});let f=(s+r)/2;G("board",[0,s+.75,n+5.4+.08],[20+.4,2.2,.1],{grain:0,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),G("board",[0,r-.75,n+5.4+.08],[20+.4,2.2,.1],{grain:0,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),G("board",[-20/2+.85,f,n+5.4+.08],[2.4,12+.4,.1],{grain:1,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),G("board",[20/2-.85,f,n+5.4+.08],[2.4,12+.4,.1],{grain:1,scale:2,tint:[.42,.35,.3],keep:!0,even:!0});{let _=n+5.4+1.15;G("board",[0,f-10.5/2,n+5.4+1.35],[17.9+.4,.16,2.95],{grain:0,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),G("board",[0,f+10.5/2,n+5.4+1.35],[17.9+.4,.16,2.95],{grain:0,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),G("board",[-17.9/2,f,n+5.4+1.55],[.16,10.5+.4,3.45],{grain:1,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),G("board",[17.9/2,f,n+5.4+1.55],[.16,10.5+.4,3.45],{grain:1,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),G("board",[0,f-10.5*.25,_+2.05],[17.9+.6,10.5*.62,.1],{R:Re(.42,0,0),grain:0,scale:2,tint:[.36,.29,.24],keep:!0,even:!0}),G("board",[0,f+10.5*.25,_+2.05],[17.9+.6,10.5*.62,.1],{R:Re(-.42,0,0),grain:0,scale:2,tint:[.36,.29,.24],keep:!0,even:!0})}ot([0,f],{},()=>{xs(20/2+1.85,12/2+2.35,n+5.4-.05,3.6,{lift:.65,flat:20/2-2.4,cut:.36,tint:.72});let u=20-2.2,m=12-1.6,_=n+5.4+1.15;Zi("templeWall",-u/2,u/2,-m/2,m/2,n+5.4-.05,_+1.48,{tint:ae,shift:19}),Gs("caihua",[-u/2+.1,-m/2-.025,_+.56],[u/2-.1,-m/2-.025,_+.56],[u/2-.1,-m/2-.025,_+1.14],[-u/2+.1,-m/2-.025,_+1.14],[0,-1,0],{u1:7});for(let y=-u/2+.8;y<=u/2-.7;y+=1.6)ur(y,-m/2-.02,_+1.2,{scale:.82});xs(u/2+1.75,m/2+1.75,_+1.38,3.75,{lift:.78,flat:u/2-2.2,tint:.68});let S=u/2-2.2;Ji(-S,S,0,()=>_+5.22,{kind:"fine",tint:.52}),ka(-S,0,_+5.18,{dir:-1,scale:1.15}),ka(S,0,_+5.18,{dir:1,scale:1.15});for(let y of[-1,1])for(let T of[-1,1])Yu([y*(u/2+1.5),T*(m/2+1.5),_+1.94],[y*S,0,_+5.02],{count:5,scale:.9,sag:.42}),Ba(y*(u/2+1.58),T*(m/2+1.58),_+1.94,1),Ba(y*(20/2+1.65),T*(12/2+2.15),n+5.4+.44,.92)});for(let u=-9.2;u<9.2;u+=1.15)for(let m=s+.3;m<r-.3;m+=1.15){let _=q(.68,.84);G("stone",[u+.57,m+.57,n+.004],[1.13,1.13,.025],{grain:1,r:.008,seg:.6,tint:me.map(S=>S*_),skip:"z-",keep:!0,even:!0})}w2(0,s+.36,n+3.55);let p=r-2.15;G("timber",[0,p,n+.55],[4.6,2.4,1.1],{grain:0,r:.02,tint:Jt.dark,keep:!0}),G("redwood",[0,p,n+1.14],[4.85,2.6,.12],{grain:0,r:.02,tint:We,keep:!0});for(let u of[-2.15,2.15])for(let m of[p-1.05,p+1.05])at([u,m,n+1.18],[u,m,n+4.95],.14,.14,{mat:"redwood",up:Gn,tint:ae,keep:!0});at([-2.3,p-1.05,n+4.88],[2.3,p-1.05,n+4.88],.18,.24,{mat:"redwood",tint:We,keep:!0}),G("timber",[0,p+1.08,n+2.95],[4.1,.08,3.5],{grain:0,tint:[.2,.15,.12],keep:!0});for(let u of[-1.78,1.18])$i(u,p-.98,n+4.72,.6,2.85,[.3,.075,.06],{folds:3}),rt("timber",[u-.04,p-.98,n+4.73],[u+.64,p-.98,n+4.73],.03,{sides:8,tint:Jt.dark,keep:!0}),rt("timber",[u-.04,p-.98,n+1.86],[u+.64,p-.98,n+1.86],.028,{sides:8,tint:[.58,.44,.2],keep:!0});$i(-1.95,p-1.08,n+4.76,3.9,.44,[.32,.08,.065],{folds:7}),$d(0,p+.1,n+1.18,{scale:1.16,role:"god",robeTint:[.52,.16,.12],trimTint:[.68,.52,.26]});let g=[[.2,.26,.32],[.4,.18,.15],[.22,.3,.22],[.34,.26,.2],[.26,.22,.3]];for(let u of[-1,1]){let m=u*8.85;G("timber",[m,s+6,n+.24],[1.65,9.4,.48],{grain:1,r:.015,tint:Jt.dark,keep:!0});for(let _=0;_<5;_++){let S=s+2.15+_*1.92;zn(u*100+_,91),$d(m+u*.15,S,n+.48,{scale:.78,role:"judge",robeTint:g[_],angle:u<0?-Math.PI/2:Math.PI/2})}}let v=p-2.45;G("timber",[0,v,n+.52],[3.6,.88,1.04],{grain:0,r:.018,tint:Jt.dark,keep:!0}),Jn(0,v,n+1.06,3.85,1.02,.07,ae,{grain:0,keep:!0}),$i(-1.68,v-.51,n+1,3.36,.86,[.28,.07,.055],{folds:7}),G("timber",[0,v-.55,n+.99],[3.42,.04,.07],{grain:0,r:.008,tint:[.58,.44,.2],keep:!0}),G("timber",[0,v-.55,n+.14],[3.38,.035,.055],{grain:0,r:.008,tint:[.52,.39,.18],keep:!0}),rt("bronze",[0,v,n+1.09],[0,v,n+1.38],.22,{sides:16,rows:5,tint:sn,keep:!0,bulge:u=>.18+.07*Math.sin(Math.PI*u)}),rt("timber",[0,v,n+1.34],[.02,v-.01,n+1.72],.006,{sides:5,tint:[.55,.36,.22],keep:!0}),rt("ember",[.02,v-.01,n+1.71],[.02,v-.01,n+1.755],.018,{sides:8,tint:[1,.18,.04],keep:!0});for(let u of[-1.28,1.28])rt("bronze",[u,v,n+1.09],[u,v,n+1.56],.09,{sides:10,rows:6,tint:sn,keep:!0,bulge:m=>m<.15?.12:m>.85?.1:.032+.02*Math.sin(m*14)}),rt("cloth",[u,v,n+1.56],[u,v,n+1.88],.032,{sides:8,tint:[.58,.12,.09],keep:!0}),rt("glow",[u,v,n+1.88],[u,v,n+1.98],.022,{r1:.004,sides:8,tint:[1,.82,.45],keep:!0});Ci(0,v,n,2.15,.75,.45);for(let u of[-1.25,0,1.25])Ci(u,v-1.35,n,.52,.42,.42),G("timber",[u,v-1.35,n+.05],[.76,.56,.1],{r:.015,tint:Jt.dark,keep:!0}),rt("straw",[u,v-1.35,n+.1],[u,v-1.35,n+.22],.27,{r1:.25,sides:14,tint:[.85,.72,.48],keep:!0});for(let u of[-2.35,2.35])za(u-.18,s-1.15,n+5.4-.3,{dir:-1,w:.62,h:.42}),za(u+.18,s-1.15,n+5.4-.3,{dir:1,w:.62,h:.42}),G("timber",[u,s-1.38,n+2.65],[.3,.06,2.62],{grain:2,r:.014,tint:Jt.dark,keep:!0}),Gs(u>0?"coupletR":"coupletL",[u-.125,s-1.416,n+1.4],[u+.125,s-1.416,n+1.4],[u+.125,s-1.416,n+3.9],[u-.125,s-1.416,n+3.9],[0,-1,0],{tint:1});{let u=n+5.4-1.16,m=s-1.34,_=2.96,S=1.04,y=.18,T=Math.cos(y),w=Math.sin(y),x=(E,b,C=0)=>[E,m+C*T+b*w,u-C*w+b*T];G("timber",[0,m+.055,u],[_+.18,.11,S+.18],{R:Re(-y,0,0),grain:0,r:.022,tint:Jt.dark,keep:!0});for(let E of[-S/2-.04,S/2+.04])G("bronze",x(0,E,-.01),[_+.12,.045,.06],{R:Re(-y,0,0),grain:0,r:.012,tint:[.85,.68,.34],keep:!0});for(let E of[-_/2-.04,_/2+.04])G("bronze",x(E,0,-.01),[.06,.045,S+.12],{R:Re(-y,0,0),r:.012,tint:[.85,.68,.34],keep:!0});for(let E of[-_*.34,_*.34])rt("iron",[E,m+.08,u+S*.45],[E,s-1.15,n+5.4-.25],.016,{sides:6,keep:!0});let M=[0,-T,-w];Gs("plaqueHall",x(-_/2,-S/2,-.008),x(_/2,-S/2,-.008),x(_/2,S/2,-.008),x(-_/2,S/2,-.008),M,{tint:1})}for(let u of[-4,4])Ri(u,s-1.55,n+5.4-1.18,.26,[1,.36,.2],.55);for(let u of[-4.2,4.2])Ri(u,s+2.8,n+5.4-1.25,.24,[1,.55,.28],.75)}function _o(i,t=3.5,{shift:e=0,both:n=!0}={}){Zi("templeWall",0,i,0,.34,.45,t,{tint:Kn,shift:e,sides:n?"fblr":"f"}),we(0,i,0,.48,-.05,.22,{long:1,tint:me,grown:.55}),n&&ot([i,.34],{quarter:2},()=>we(0,i,0,.48,-.05,.14,{long:1,tint:me,grown:.55}));for(let r=3.2;r<i-2;r+=6.5)G("templeWall",[r,.17,t*.52],[.46,.48,t-.1],{r:.015,tint:Kn.map(o=>o*.94),keep:!0}),G("stone",[r,.17,.25],[.54,.54,.5],{r:.02,tint:me,keep:!0});let s=Math.hypot(.46,.3);for(let r of[-1,1])Yi((o,l)=>[o,.17+r*.46*(1-l/s),t+.28*l/s],-.06,i+.06,s,{tint:.72,rafters:0,slip:.04});G("stone",[i/2,.17,t+.37],[i+.12,.2,.14],{grain:0,r:.03,tint:.5,keep:!0})}function ip(){for(let[n,s]of[[-68,-6],[6,64]]){let r=s-n;ot([36,s],{quarter:-1},()=>{de("brick",0,r,0,7,0,{tint:.86,shift:n*.3}),we(0,r,0,1.4,-.08,.32,{long:1.4,tint:me,grown:.25}),G("brick",[r/2,.35,7+.45],[r,.7,.9],{grain:0,tint:.82,keep:!0});for(let o=.6;o<r-.6;o+=2.2)G("brick",[o,.35,7+1.25],[1.35,.68,.78],{grain:0,tint:.84,keep:!0}),G("stone",[o,.35,7+1.66],[1.44,.76,.1],{grain:0,tint:ke,keep:!0})})}ot([36,6],{quarter:-1},()=>{de("brick",0,12,0,7+.5,0,{holes:[[4,8,0,4.6]],tint:.86,shift:11}),G("dark",[6,.5,2.3],[4.1,.2,4.6],{keep:!0}),G("stone",[6,0,4.75],[4.5,.4,.32],{grain:0,tint:pe,keep:!0})}),G("brick",[36+6/2,0,7/2],[6,12.2,7+.5],{tint:.82,keep:!0}),ot([36+6/2,0,7+.5],{quarter:-1},()=>{Zi("brick",-11.4/2+.4,11.4/2-.4,-5.4/2+.4,5.4/2-.4,0,3.2,{tint:.82});for(let l=0;l<=5;l++){let a=Et(-5.45,5.45,l/5);for(let c of[-5.4/2,5.4/2])mi(a,c,0,3.2,.2,{base:!1,tint:ae})}xs(11.4/2+1.2,5.4/2+1.2,3.2-.1,2,{lift:.52,flat:11.4/2-2.2,cut:.46,tint:.68}),Zi("templeWall",-11.4/2+1.2,11.4/2-1.2,-5.4/2+.9,5.4/2-.9,3.2+.4,5.8,{tint:ae});for(let l=0;l<=4;l++){let a=Et(-4.6,4.6,l/4);mi(a,-5.4/2+.75,3.2+.4,5.8,.17,{base:!1,tint:We})}xs(11.4/2+.5,5.4/2+.6,5.8-.05,3.1,{lift:.72,flat:11.4/2-2.4,tint:.66}),Ji(-(11.4/2-2.4),11.4/2-2.4,0,()=>5.8+3.12,{kind:"fine",tint:.5})})}var Zu=new mn,Ju=new bi,sp=new H,rp=new WeakMap;function op(i){let t=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;Zu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Zu.expandByObject(r)}),Zu.getBoundingSphere(Ju);let e=Ju.center,n=Math.max(Ju.radius,1),s=[];for(let r of t){let o=rp.get(r);o===void 0&&(o=new ir,o.castShadow=!0,rp.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let l=o.shadow.camera;l.left=-n,l.right=n,l.top=n,l.bottom=-n,l.near=n*.5,l.far=n*3.5,l.updateProjectionMatrix(),sp.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(sp,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function ap(i,t){for(let{sunLight:e,bakeLight:n}of t)i.remove(n,n.target),e.visible=!0}var pr=null,Va=null,Wa=null,Xa=null,lp=0,qa=null,Mo=null,ju=null,cp=0,hp=0,up=0,mr=null,fp=0,dp=new H,pp=new H,Ku=new mn,dr=null,hh=1,yo=class extends nr{constructor(t=1,e=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=n,this.resolution=new H(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new mn,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,n,s){let r=this.position,o=this.resolution,l=this.width,a=this.height,c=this.depth;return s.set(r.x-l/2+(t+.5)*l/o.x,r.y-a/2+(e+.5)*a/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){pp.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,pp)}bake(t,e,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:l=0,count:a=r-l,pass:c=0}=n,h=l+a;if(!Number.isInteger(l)||!Number.isInteger(a)||l<0||a<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&a!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(a===0)return;if(c>0&&l>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),R2(n),C2(r),A2();let d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.autoClear,v=t.xr.enabled,u=t.shadowMap.autoUpdate,m=e.matrixWorldAutoUpdate,_=this.visible,S=this.texture,y=this._renderTarget,T=y.viewport.clone(),w=null;try{this.visible=!0,m===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),w=op(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let x=c;x<=c+o;x++)this._updateBakeTexture(t,x,l),this._captureProbes(t,e,l,h),this._repackProbes(t,l,h)}finally{y.viewport.copy(T),t.setRenderTarget(d,f,p),t.autoClear=g,t.xr.enabled=v,t.shadowMap.autoUpdate=u,w!==null&&ap(e,w),e.matrixWorldAutoUpdate=m,this.visible=_,this.texture=S}}_updateBakeTexture(t,e,n){if(e===0){this.texture=dr,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),Ku.min.set(0,0,0),Ku.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,Ku),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,n,s){let{x:r,y:o,z:l}=this.resolution,a=r*l;Wa.material=Xa,Xa.uniforms.envMap.value=Mo.texture;for(let c=n;c<s;c++){let h=c%r,d=Math.floor(c/a),f=Math.floor(c/r)%l;this.getProbePosition(h,d,f,dp),ju.position.copy(dp),t.autoClear=!0,ju.update(t,e);let p=h+d*r+f*r*o;t.autoClear=!1,mr.viewport.set(0,p,9,1),t.setRenderTarget(mr),t.render(pr,Va)}}_repackProbes(t,e,n){let{x:s,y:r,z:o}=this.resolution,l=s*o,a=Math.floor(e/l),c=Math.floor(n/l),h=o+2*hh,d=this._renderTarget;for(let f of qa)f.uniforms.batchTexture.value=mr.texture,f.uniforms.resolution.value.copy(this.resolution);for(let f=0;f<o;f++){let p=a*s+Gc.clamp(e%l-f*s,0,s),g=c*s+Gc.clamp(n%l-f*s,0,s);for(let v=p;v<g;){let u=v%s,m=Math.floor(v/s),_=Math.min(s-u,g-v),S=1;_===s&&(S=Math.min(r-m,Math.floor((g-v)/s))),d.viewport.set(u,m,_,S);for(let y=0;y<7;y++){Wa.material=qa[y],Wa.material.uniforms.sliceZ.value=f;let T=y*h;t.setRenderTarget(d,T+hh+f),t.render(pr,Va),f===0&&(t.setRenderTarget(d,T),t.render(pr,Va)),f===o-1&&(t.setRenderTarget(d,T+hh+o),t.render(pr,Va))}v+=_*S}}}_ensureTextures(){if(this._renderTarget!==null)return;let t=this.resolution,e=t.x,n=t.y,r=7*(t.z+2*hh),o=new Go(e,n,r,{format:Bn,type:fn,minFilter:ue,magFilter:ue,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function mp(){pr===null&&(Va=new ds(-1,1,1,-1,0,1),Wa=new Ne(new Yn(2,2)),pr=new tr,pr.add(Wa))}function E2(i){mp(),i!==lp&&(Xa!==null&&Xa.dispose(),Xa=new ie({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),lp=i)}function A2(){if(qa!==null)return;mp();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;qa=[];for(let t=0;t<7;t++)qa[t]=new ie({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new H},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function R2(i){dr===null&&(dr=new Oi(new Uint16Array(4),1,1,1),dr.type=re,dr.minFilter=ue,dr.magFilter=ue,dr.needsUpdate=!0);let{cubemapSize:t=8,near:e=.1,far:n=100}=i;(Mo===null||t!==cp||e!==hp||n!==up)&&(Mo!==null&&Mo.dispose(),Mo=new ms(t,{type:re}),ju=new Hi(e,n,Mo),cp=t,hp=e,up=n),E2(t)}function C2(i){(mr===null||fp!==i)&&(mr!==null&&mr.dispose(),mr=new ve(9,i,{type:fn,minFilter:Fe,magFilter:Fe,depthBuffer:!1}),fp=i)}var P2=new URLSearchParams(location.search),Qe=matchMedia("(pointer: coarse)").matches&&!(matchMedia("(any-pointer: fine)").matches&&Math.min(screen.width,screen.height)>=700),Xe=!Qe&&!P2.has("plain"),I2=[[0,4,0,44,10,15.2,22,5,8,1.2],[8,3.4,14.3,16,6.8,13.4,8,4,7,.6],[3,1.75,-9.5,13.6,3.3,4.9,9,3,4,.25]],bT=Xe?I2.map(([i,t,e,n,s,r,o,l,a],c)=>{let h=new yo(n,s,r,o,l,a);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Qu=qt.lights_fragment_begin,wT=Qu.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),TT=Qu.indexOf("#endif",Qu.lastIndexOf("getLightProbeGridIrradiance"))+6;var Ya=class extends xn{constructor(t,e,n){super(),Object.assign(this,{camera:t,sun:e,depth:n,amount:.02,target:new ve(4,4,{type:re,depthBuffer:!1})});let s="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r="uniform sampler2D tDepth; uniform vec2 nf; varying vec2 v; float eyeZ(vec2 p) { float d = texture2D(tDepth, p).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }",o={tDepth:{value:null},nf:{value:new Dt}};this.march=new ri(new ie({depthTest:!1,depthWrite:!1,uniforms:{...o,tSun:{value:null},toSun:{value:null},back:{value:null},cam:{value:null},dir:{value:new H}},vertexShader:s,fragmentShader:`${r} uniform highp sampler2DShadow tSun; uniform mat4 toSun, back, cam; uniform vec3 dir;
      void main() { vec4 q = back * vec4(v * 2.0 - 1.0, 1.0, 1.0); vec3 ray = q.xyz / -q.z; float z = min(eyeZ(v), 46.0), L = length(ray); vec3 a = cam[3].xyz, r = mat3(cam) * ray; ivec2 c = ivec2(gl_FragCoord.xy) & 3; float j = (float((c.x * 5 + c.y * 7 + ((c.x ^ c.y) & 1) * 4) & 15) + 0.5) / 16.0, sum = 0.0;
        for (int i = 0; i < 28; i++) { float t = (float(i) + j) / 28.0; t = t * t; float w = 2.0 * sqrt(t) / 28.0; vec3 p = a + r * z * t; vec4 s = toSun * vec4(p, 1.0); s.xyz /= s.w; float lit = all(greaterThan(s.xy, vec2(0.0))) && all(lessThan(s.xy, vec2(1.0))) ? texture(tSun, vec3(s.xy, s.z - 0.0006)) : 1.0; sum += lit * w * exp(-max(0.0, p.y) * 0.09) * exp(-z * t * L * 0.012); }
        float m = dot(normalize(r), dir), g = 0.62, hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5); gl_FragColor = vec4(sum * z * L * (0.25 + 0.3 * hg), 0.0, 0.0, 1.0); }`})),this.add=new ri(new ie({depthTest:!1,depthWrite:!1,uniforms:{...o,tDiffuse:{value:null},tAir:{value:this.target.texture},px:{value:new Dt},sunlight:{value:new Lt}},vertexShader:s,fragmentShader:`${r} uniform sampler2D tDiffuse, tAir; uniform vec2 px; uniform vec3 sunlight;
      void main() { float z = eyeZ(v), s = 0.0, n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 p = v + (vec2(x, y) - 1.5) * px; float w = 1.0 / (0.02 + abs(eyeZ(p) - z) / z); s += texture2D(tAir, p).r * w; n += w; } gl_FragColor = texture2D(tDiffuse, v) + vec4(sunlight * s / n, 0.0); }`}))}setSize(t,e){this.target.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.add.material.uniforms.px.value.set(1/Math.ceil(t/2),1/Math.ceil(e/2))}render(t,e,n){let s=this.march.material.uniforms,r=this.add.material.uniforms,o=this.sun;s.tDepth.value=this.depth(),s.nf.value.set(this.camera.near,this.camera.far),s.tSun.value=o.shadow.map.depthTexture,s.toSun.value=o.shadow.matrix,s.back.value=this.camera.projectionMatrixInverse,s.cam.value=this.camera.matrixWorld,s.dir.value.copy(o.position).sub(o.target.position).normalize(),r.tDepth.value=s.tDepth.value,r.nf.value=s.nf.value,r.tDiffuse.value=n.texture,r.sunlight.value.copy(o.color).multiplyScalar(o.intensity*this.amount),t.setRenderTarget(this.target),this.march.render(t),t.setRenderTarget(this.renderToScreen?null:e),this.add.render(t)}};var D2=new URLSearchParams(location.search),gp=[[0,5,9.5,48,10,36,6,2,5,2.2,1],[0,4,-14.4,20.6,5.4,12.2,4,2,4,.75,1.7],[0,4,32,40,8,11,4,2,2,1.8,1]],So=Xe?gp.map(([i,t,e,n,s,r,o,l,a],c)=>{let h=new yo(n,s,r,o,l,a);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],$a=qt.lights_fragment_begin,L2=$a.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),N2=$a.indexOf("#endif",$a.lastIndexOf("getLightProbeGridIrradiance"))+6,bo={value:1},gr={value:0};function xp(i){Xe&&(i.uniforms.gain=bo,i.uniforms.uHasGrid=gr,i.fragmentShader=`uniform float gain, uHasGrid;
`+i.fragmentShader.replace("#include <lights_fragment_begin>",$a.slice(0,L2)+$a.slice(N2)).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE; float gW, soft[3], boost[3];
      ${gp.map((t,e)=>`soft[${e}] = ${t[9].toFixed(2)}; boost[${e}] = ${t[10].toFixed(2)};`).join(" ")}
      #pragma unroll_loop_start
      for (int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i++) {
        gE = min(gP - probesMin[i], probesMax[i] - gP) / soft[i] + 1.0;
        gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
        if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[i], probesMin[i], probesMax[i], probesResolution[i], gP, gN) * gain * boost[i], gW);
      }
      #pragma unroll_loop_end
    }
    #endif`))}var U2={};async function vp(i,t){if(!Xe||D2.has("bake"))return Xe&&(t.add(...So),gr.value=0),null;try{let e=await(U2[i]||=fetch(`light/${i}.bin`).then(n=>{if(!n.ok)throw new Error("no light");return n.arrayBuffer()}).then(n=>{let s=0;return So.map(r=>{let{x:o,y:l,z:a}=r.resolution,c=o*l*7*(a+2)*4,h=new Oi(new Uint16Array(n,s,c),o,l,7*(a+2));return s+=c*2,Object.assign(h,{type:re,minFilter:ue,magFilter:ue,unpackAlignment:1,needsUpdate:!0}),h})}));return()=>{So.forEach((n,s)=>{n.texture=e[s]}),t.add(...So),gr.value=1}}catch{return gr.value=0,null}}var _p=i=>Xe&&Math.abs(i.x)<10.2&&i.z<-8.2&&i.z>-20.6&&i.y<7.2?1:0;function Mp(i,t,e,n=1){let s=bo.value,r=gr.value;bo.value=1;let o=new Ne(new Yn(12,5).rotateX(-Math.PI/2),new zi({color:2239010,roughness:1}));o.position.copy(e.position),e.visible=!1,t.add(o);let l=i.getContext(),a=[],c=i.toneMapping;i.toneMapping=Pn;for(let f=0;f<=n;f++){gr.value=f>0?1:0;for(let p of So)p.bake(i,t,{cubemapSize:8,near:.1,far:90,pass:f})}let h=So.map(f=>{let{x:p,y:g,z:v}=f.resolution,u=v+2,m=Array.from({length:7*u},(x,M)=>{i.setRenderTarget(f._renderTarget,M);let E=new Float32Array(p*g*4);return l.readPixels(0,0,p,g,l.RGBA,l.FLOAT,E),E}),_=(x,M,E,b)=>m[(b>>2)*u+1+E][(M*p+x)*4+(b&3)],S=(x,M,E)=>_(x,M,E,0)+_(x,M,E,1)+_(x,M,E,2),y=[],T=0;for(let x=0;x<v;x++)for(let M=0;M<g;M++)for(let E=0;E<p;E++){let b=[];for(let[P,N,O]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])E+P>=0&&E+P<p&&M+N>=0&&M+N<g&&x+O>=0&&x+O<v&&b.push([E+P,M+N,x+O]);let C=Math.max(...b.map(P=>S(...P))),I=S(E,M,x)<C*.16,L=I?b.filter(P=>S(...P)>C*.4):[[E,M,x]];T+=I?1:0,y.push(Array.from({length:28},(P,N)=>L.reduce((O,B)=>O+_(...B,N),0)/L.length))}let w=new Uint16Array(p*g*7*u*4);for(let x=0;x<7;x++)for(let M=0;M<u;M++){let E=Math.min(v-1,Math.max(0,M-1));for(let b=0;b<p*g;b++)for(let C=0;C<4;C++)w[((x*u+M)*p*g+b)*4+C]=Si.toHalfFloat(Math.max(-6e4,Math.min(6e4,y[E*p*g+b][x*4+C])))}return a.push(new Uint8Array(w.buffer)),[T,y.length,Math.max(...y.map(x=>x[0]))]});bo.value=s,gr.value=r,i.setRenderTarget(null),i.toneMapping=c,t.remove(o),e.visible=!0;let d="";for(let f of a)for(let p=0;p<f.length;p+=8192)d+=String.fromCharCode(...f.subarray(p,p+8192));return{mended:h,text:btoa(d)}}var vs={value:1},Za={value:1},Ii=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),yp=(i,t,e)=>(e=Ii((e-i)/(t-i)),e*e*(3-2*e));function t0(i){let t=i;return()=>(t=Math.imul(t^t>>>15,739982445)+695872825|0,((t^t>>>13)>>>0)/4294967296)}function gi(i,t,e,n,s){let r=new Float32Array(i*i),o=1,l=0;for(let a=0;a<n&&!(t>i/2||e>i/2);a++,t*=2,e*=2,o*=.55){let c=Float32Array.from({length:t*e},()=>s()*2-1),h=Array.from({length:i},(d,f)=>{let p=f/i*t,g=Math.floor(p),v=p-g;return[g,(g+1)%t,v*v*(3-2*v)]});l+=o;for(let d=0;d<i;d++){let f=d/i*e,p=Math.floor(f),g=f-p,v=g*g*(3-2*g),u=p*t,m=(p+1)%e*t;for(let _=0;_<i;_++){let[S,y,T]=h[_];r[d*i+_]+=o*((c[u+S]*(1-T)+c[u+y]*T)*(1-v)+(c[m+S]*(1-T)+c[m+y]*T)*v)}}}for(let a=0;a<r.length;a++)r[a]/=l*.6;return r}function xr(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineCap="round";for(let r of[-i,0,i])for(let o of[-i,0,i])n.save(),n.translate(r,o),t(n),n.restore();let s=n.getImageData(0,0,i,i).data;return Float32Array.from({length:i*i},(r,o)=>s[o*4]/255)}function e0(i,t,e){let n=l=>{let a=document.createElement("canvas");a.width=a.height=i;let c=a.getContext("2d"),h=c.createImageData(i,i);return{c:a,g:c,d:h,srgb:l}},s=n(!0),r=n(!1),o=l=>255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055);for(let l=0,a=0;l<i*i;l++,a+=4){let c=e(l);for(let h=0;h<3;h++)s.d.data[a+h]=o(Ii(c.tone[h]*.4));r.d.data[a]=c.rough*255,r.d.data[a+1]=c.high*255,r.d.data[a+2]=c.stain*255,s.d.data[a+3]=r.d.data[a+3]=255}return[s,r].map(({c:l,g:a,d:c,srgb:h})=>{a.putImageData(c,0,0);let d=new Cn(l);return d.wrapS=d.wrapT=cn,d.anisotropy=t,d.flipY=!1,d.colorSpace=h?Pe:si,d})}var F2={stone(i){let e=t0(11),n=gi(1024,3,3,5,e),s=gi(1024,9,9,5,e),r=gi(1024,4,4,3,e),o=gi(1024,160,160,2,e),l=new Array(900).fill(0).map(()=>[e()*1024,e()*1024,-.95+e()*.5,8+e()*26,e()]),a=new Array(1500).fill(0).map(()=>[e()*1024,e()*1024,.8+e()**3*5,e()]),c=new Array(46).fill(0).map(()=>[e()*1024,e()*1024,5+e()**2*26]),h=xr(1024,p=>{for(let[g,v,u,m,_]of l)p.strokeStyle=`rgba(255,255,255,${.15+.4*_})`,p.lineWidth=1.4+_*1.6,p.beginPath(),p.moveTo(g,v),p.lineTo(g+Math.cos(u)*m,v+Math.sin(u)*m),p.stroke()}),d=xr(1024,p=>{for(let[g,v,u,m]of a)p.fillStyle=`rgba(255,255,255,${.35+.6*m})`,p.beginPath(),p.ellipse(g,v,u,u*.7,m*3,0,7),p.fill()}),f=xr(1024,p=>{for(let[g,v,u]of c){let m=p.createRadialGradient(g,v,0,g,v,u);m.addColorStop(0,"rgba(255,255,255,.9)"),m.addColorStop(.7,"rgba(255,255,255,.6)"),m.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=m,p.beginPath(),p.arc(g,v,u,0,7),p.fill()}});return e0(1024,i,p=>{let g=yp(.35,.6,f[p]+.35*o[p]+.2*s[p])*.55,v=1+.2*n[p]+.13*s[p]+.1*o[p]-.34*d[p]-.1*h[p],u=.075*r[p];return{tone:[v*(1+u)+g*.42,v+g*.46,v*(1-u*1.2)+g*.34],rough:Ii(.7+.12*s[p]-.1*n[p]+.2*d[p]+.15*g+.05*o[p]),high:Ii(.62+.13*s[p]+.06*o[p]-.4*d[p]-.22*h[p]+.06*g),stain:Ii(.5+.42*n[p]+.25*s[p])}})},wood(i){let e=t0(23),n=gi(1024,3,4,3,e),s=gi(1024,14,2,3,e),r=gi(1024,72,3,3,e),o=gi(1024,256,10,1,e),l=gi(1024,3,3,4,e),a=new Array(7).fill(0).map(()=>[e()*1024,e()*1024,9+e()*13]),c=new Array(58).fill(0).map(()=>[e()*1024,e()*1024,60+e()**2*520,.7+e()**2*2.6,e()*9]),h=xr(1024,p=>{for(let[g,v,u,m,_]of c){p.strokeStyle="rgba(255,255,255,.9)";for(let S=0;S<12;S++)p.lineWidth=Math.max(.4,m*Math.sin((S+.5)/12*Math.PI)),p.beginPath(),p.moveTo(g+4*Math.sin(_+S*.55),v+S/12*u),p.lineTo(g+4*Math.sin(_+(S+1)*.55),v+(S+1)/12*u),p.stroke()}}),d=xr(1024,p=>{for(let[g,v,u]of a)for(let m=5;m>0;m--)p.fillStyle=m%2?"rgba(255,255,255,.75)":"rgba(70,70,70,.9)",p.beginPath(),p.ellipse(g,v,u*m/5,u*m/5*.75,0,0,7),p.fill()}),f=(p,g)=>{let v=g%1024,u=g-v;return p[u+((v+Math.round(n[g]*16))%1024+1024)%1024]};return e0(1024,i,p=>{let g=f(r,p),v=f(o,p),u=f(s,p),m=h[p],_=1+.2*g+.11*u+.07*v+.1*l[p]-.62*m-.36*d[p],S=.05*u;return{tone:[_*(1+S),_,_*(1-S)],rough:Ii(.58-.14*g-.13*l[p]+.35*m+.06*v+.1*d[p]),high:Ii(.62+.15*g+.06*v-.55*m+.05*d[p]),stain:Ii(.5+.4*l[p])}})},plaster(i){let e=t0(37),n=gi(1024,2,2,5,e),s=gi(1024,7,7,4,e),r=gi(1024,200,200,1,e),o=new Array(170).fill(0).map(()=>[e()*1024,e()*1024,50+e()*130,e()*6.3,.5+e()*.9,e()]),l=new Array(15).fill(0).map(()=>{let h=e()*1024,d=e()*1024,f=e()*6.3;return Array.from({length:14+e()*34},()=>(f+=(e()-.5)*.7+(e()<.12?(e()-.5)*2:0),[h+=Math.cos(f)*9,d+=Math.sin(f)*9]))}),a=xr(1024,h=>{for(let[d,f,p,g,v,u]of o)h.strokeStyle=`rgba(255,255,255,${.12+.22*u})`,h.lineWidth=2+u*12,h.beginPath(),h.arc(d,f,p,g,g+v),h.stroke()}),c=xr(1024,h=>{h.strokeStyle="#fff";for(let d of l)d.forEach(([f,p],g)=>{g&&(h.lineWidth=1.7*(1-g/d.length)+.5,h.beginPath(),h.moveTo(...d[g-1]),h.lineTo(f,p),h.stroke())})});return e0(1024,i,h=>{let d=yp(.1,.9,n[h]+.3*s[h]),f=1+.07*s[h]+.035*r[h]-.17*d-.5*c[h]+.05*a[h];return{tone:[f*(1+.03*d),f*(1-.005*d),f*(1-.09*d)],rough:Ii(.93-.13*a[h]-.08*d+.04*r[h]),high:Ii(.55+.09*s[h]+.16*a[h]+.05*r[h]-.5*c[h]),stain:Ii(.5+.45*n[h])}})}},O2={},Sp=(i,t)=>O2[i]||=F2[i](t);var wo=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),bp=(i,t,e)=>(e=wo((e-i)/(t-i)),e*e*(3-2*e));function k2(i){let t=i;return()=>(t=Math.imul(t^t>>>15,739982445)+695872825|0,((t^t>>>13)>>>0)/4294967296)}function uh(i,t,e,n,s){let r=new Float32Array(i*i),o=1,l=0;for(let a=0;a<n&&!(t>i/2||e>i/2);a++,t*=2,e*=2,o*=.55){let c=Float32Array.from({length:t*e},()=>s()*2-1),h=Array.from({length:i},(d,f)=>{let p=f/i*t,g=Math.floor(p),v=p-g;return[g,(g+1)%t,v*v*(3-2*v)]});l+=o;for(let d=0;d<i;d++){let f=d/i*e,p=Math.floor(f),g=f-p,v=g*g*(3-2*g),u=p*t,m=(p+1)%e*t;for(let _=0;_<i;_++){let[S,y,T]=h[_];r[d*i+_]+=o*((c[u+S]*(1-T)+c[u+y]*T)*(1-v)+(c[m+S]*(1-T)+c[m+y]*T)*v)}}}for(let a=0;a<r.length;a++)r[a]/=l*.6;return r}function B2(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineCap="round";for(let r of[-i,0,i])for(let o of[-i,0,i])n.save(),n.translate(r,o),t(n),n.restore();let s=n.getImageData(0,0,i,i).data;return Float32Array.from({length:i*i},(r,o)=>s[o*4]/255)}function z2(i,t,e){let n=l=>{let a=document.createElement("canvas");a.width=a.height=i;let c=a.getContext("2d"),h=c.createImageData(i,i);return{c:a,g:c,d:h,srgb:l}},s=n(!0),r=n(!1),o=l=>255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055);for(let l=0,a=0;l<i*i;l++,a+=4){let c=e(l);for(let h=0;h<3;h++)s.d.data[a+h]=o(wo(c.tone[h]*.4));r.d.data[a]=c.rough*255,r.d.data[a+1]=c.high*255,r.d.data[a+2]=c.stain*255,s.d.data[a+3]=r.d.data[a+3]=255}return[s,r].map(({c:l,g:a,d:c,srgb:h})=>{a.putImageData(c,0,0);let d=new Cn(l);return d.wrapS=d.wrapT=cn,d.anisotropy=t,d.flipY=!1,d.colorSpace=h?Pe:si,d})}var fh=null;function H2(i){if(fh)return fh;let t=1024,e=k2(59),n=uh(t,4,3,3,e),s=uh(t,28,4,4,e),r=uh(t,110,12,2,e),o=uh(t,5,5,4,e),l=Array.from({length:95},()=>[e()*t,e()*t,180+e()*480,2.2+e()*5.2,e()*9]),a=B2(t,h=>{for(let[d,f,p,g,v]of l){h.strokeStyle="rgba(255,255,255,0.92)";for(let u=0;u<14;u++)h.lineWidth=Math.max(.8,g*Math.sin((u+.5)/14*Math.PI)),h.beginPath(),h.moveTo(d+11*Math.sin(v+u*.45),f+u/14*p),h.lineTo(d+11*Math.sin(v+(u+1)*.45),f+(u+1)/14*p),h.stroke()}}),c=(h,d)=>{let f=d%t,p=d-f;return h[p+((f+Math.round(n[d]*24))%t+t)%t]};return fh=z2(t,i,h=>{let d=c(s,h),f=c(r,h),p=a[h],g=o[h],v=bp(-.35,.65,d+.35*f),u=wo(.68+.42*v+.14*g-.66*p,.15,1.35),m=bp(.55,.92,v)*(1-p),_=u*(1.04-.06*m)+.06*p*.3,S=u*(.98-.02*m),y=u*(.9+.08*m);return{tone:[_,S,y],rough:wo(.88-.08*v+.1*p),high:wo(.52+.32*v+.1*f-.68*p),stain:wo(.5+.45*g)}}),fh}var G2=(i,t)=>i==="bark"?H2(t):Sp(i,t),V2="uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.8; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",W2=[0,.132,.287,.422,.563,.707,.851,1],X2={bark:{draw:"bark",at:"vAt / vec2(0.75, 1.45)",deep:.013,look:`
      float up = smoothstep(0.18, 0.72, N.y);
      float rootMoss = (1.0 - smoothstep(0.22, 1.35 + 0.45 * D.b, W.y)) * smoothstep(0.25, 0.70, D.b + 0.3 * pS(W.xz / 1.4).r);
      float boughMoss = up * smoothstep(0.38, 0.75, D.b + 0.35 * pS(W.xz / 1.8).g) * 0.65;
      float moss = clamp(max(rootMoss, boughMoss), 0.0, 1.0);
      diffuseColor.rgb = mix(diffuseColor.rgb * 0.44, vec3(0.20, 0.175, 0.15), 0.52) * T;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.11, 0.18, 0.07) * (0.70 + 0.45 * D.g), moss * 0.70);
      pR = mix(D.r, 0.97, moss * 0.78);
    `},stone:{draw:"stone",at:"vAt / 1.6",deep:.0055,look:`
      vec2 g = W.xz;
      float up = smoothstep(0.68, 0.90, N.y), side = 1.0 - up;
      float m = pS(g / 9.5).r * 0.48 + pS(g / 3.1).g * 0.34 + pS(g / 1.05).b * 0.18;
      float d = W.y + 0.32;
      float reach = 0.34 + 0.18 * D.b + 0.08 * pS(vec2((W.x + W.z) / 1.8, 0.3)).b;
      float wetBasin = (1.0 - smoothstep(reach * 0.3, reach, d)) * step(W.y, 0.08) * step(abs(W.x), 6.6) * step(abs(W.z - 15.0), 3.2);
      float slime = wetBasin * smoothstep(0.36, 0.60, D.b + 0.1 * side);
      float inHall = (1.0 - smoothstep(-8.4, -7.2, W.z)) * step(abs(W.x), 12.2) * step(0.85, W.y);
      float inGallery = smoothstep(20.0, 21.0, abs(W.x)) * step(W.z, 22.0) * step(-7.0, W.z);
      float outdoors = clamp(1.0 - max(inHall, inGallery), 0.0, 1.0);
      // Strictly keep rain puddles on ground courtyard flagstones (never on raised bridge railings, balustrades, or lotus posts!)
      float onGround = step(-0.12, W.y) * (1.0 - smoothstep(0.06, 0.14, W.y));
      float seamDip = 0.62 * (0.5 - D.g) + 0.18 * pS(g / 0.55).a;
      float puddleMask = up * outdoors * onGround * smoothstep(0.68, 0.90, m + seamDip);
      float dampRing = up * outdoors * onGround * smoothstep(0.42, 0.72, m + seamDip * 0.85);
      // Subtle dark rainwater runoff grime on vertical stone balustrade/bridge faces below coping ledges
      float grime = side * step(0.12, W.y) * smoothstep(0.38, 0.88, D.b * 0.55 + 0.45 * pS(vec2((W.x + W.z) * 1.9, W.y * 0.55)).g);
      float wet = clamp(max(wetBasin, max(dampRing * 0.76, puddleMask)), 0.0, 1.0);
      diffuseColor.rgb *= T * mix(1.04, 0.50, wet);
      diffuseColor.rgb *= 1.0 - grime * 0.16;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.56, 0.74, 0.38), slime * 0.78);
      float worn = up * onGround * smoothstep(2.4, 0.5, abs(W.x));
      // Raised carved granite rails/posts stay genuinely dry & tactile (high roughness)
      float dryBase = mix(max(D.r, 0.80), D.r, onGround);
      pR = mix(dryBase, dryBase * 0.78, worn);
      pR = mix(pR, 0.22 + 0.22 * (1.0 - D.g), dampRing * 0.84);
      pR = mix(pR, 0.055, puddleMask * 0.95);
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
      float foot = exp(-max(0.0, vAt.y - 0.25) / 0.62) * (0.72 + 0.75 * D.b);
      float off = smoothstep(-px, px + 0.03, hole);
      diffuseColor.rgb *= mix(T, vec3(1.0), off);
      diffuseColor.rgb *= 1.0 - clamp(foot, 0.0, 1.0) * vec3(0.32, 0.34, 0.40);
      pR = mix(D.r, 0.56, clamp(foot * 0.78, 0.0, 0.72));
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
    `,rise:"float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);"},brick:{draw:"stone",at:"vAt / 1.1",deep:.003,look:"float foot = exp(-max(0.0, vAt.y - 0.5) / 0.5); diffuseColor.rgb *= mix(vec3(1.0), T, 0.7); pR = mix(D.r + 0.12, 0.5, foot * 0.5); pR = mix(pR, 0.97, gJoint / -0.006);",rise:"vec2 c = vec2(0.25, 0.0666667), q = vec2(p.x / c.x + mod(floor(p.y / c.y), 2.0) * 0.5, p.y / c.y), e = (0.5 - abs(fract(q) - 0.5)) * c; return -0.007 * (1.0 - smoothstep(0.002, 0.0085, min(e.x, e.y) + 0.0016 * pS(p / 0.21).a));"},tile:{draw:"stone",at:"vAt / 0.9",deep:.002,look:"diffuseColor.rgb *= mix(vec3(1.0), T, 0.6); pR = clamp(D.r * 0.78, 0.36, 0.95);"}};function wp(i,t,{bare:e=0,wide:n=8,spots:s,has:r=!1}={}){let o=X2[t],[l,a]=G2(o.draw,n);Object.assign(i.uniforms,{pTone:{value:l},pData:{value:a},uPass:vs,uRelief:Za,spots:{value:s}});let c=`float own(vec2 p) { ${(o.rise||"return 0.0;").replace("BARE",e.toFixed(3))} } float high(vec2 p) { return texture2D(pData, ${o.at.replace("vAt","p")}).g * ${o.deep.toFixed(4)} + own(p)${o.seam?" - 0.004 * seam(p.x)":""}; }`,h=o.seam?`float seam(float u) { u = fract(u); float d = 1.0; ${W2.map(d=>`d = min(d, abs(u - ${d.toFixed(3)}));`).join(" ")} return 1.0 - smoothstep(0.012, 0.024, d); }`:"";return i.fragmentShader=i.fragmentShader.replace("void main() {",`${r?"":"uniform sampler2D spots;"}
${V2}
${h}
${c}
void main() {`).replace("#include <roughnessmap_fragment>",`if (uPass > 0.5) { vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, N = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), T = texture2D(pTone, ${o.at}).rgb / 0.4; vec4 D = texture2D(pData, ${o.at}); ${o.look} }
#include <roughnessmap_fragment>
if (uPass > 0.5) roughnessFactor = clamp(pR, 0.05, 1.0);`),"if (uRelief > 0.5 && length(vViewPosition) < 28.0) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), h0 = high(vAt), hx = high(vAt + dFdx(vAt)) - h0, hy = high(vAt + dFdy(vAt)) - h0; normal = normalize(normal - sign(det) * (hx * R1 + hy * R2) / max(abs(det), 1e-9) * smoothstep(28.0, 7.0, length(vViewPosition))); }"}var ja=new URLSearchParams(location.search).has("still"),Vn=(i,t,e)=>new H(i,e,-t),le=new Xc({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:ja});le.shadowMap.enabled=!0;le.shadowMap.type=sr;le.shadowMap.autoUpdate=!1;le.toneMapping=ar;le.info.autoReset=!1;document.body.prepend(le.domElement);var Be=new tr,qe=new pn(62,1,.08,280),Ao=new ei;Ao.rotation.x=-Math.PI/2;Be.add(Ao);var Ro={value:0},r0=(255/160).toFixed(4),Qa=(()=>{let t=new Uint8Array(262144),e=13,n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);for(let r=0;r<4;r++){let o=new Float32Array(65536);[8,16,32,64,128].forEach((a,c)=>{let h=Float32Array.from({length:a*a},n);for(let d=0;d<256;d++)for(let f=0;f<256;f++){let p=f/256*a,g=d/256*a,v=Math.floor(p),u=Math.floor(g),m=p-v,_=g-u;m=m*m*(3-2*m),_=_*_*(3-2*_);let S=(y,T)=>h[T%a*a+y%a];o[d*256+f]+=((S(v,u)*(1-m)+S(v+1,u)*m)*(1-_)+(S(v,u+1)*(1-m)+S(v+1,u+1)*m)*_-.5)*.55**c}});let l=0;for(let a of o)l+=a*a;l=Math.sqrt(l/o.length);for(let a=0;a<o.length;a++)t[a*4+r]=Math.max(0,Math.min(255,127.5+o[a]/l*42))}let s=new ni(t,256,256);return s.wrapS=s.wrapT=cn,s.generateMipmaps=!0,s.minFilter=Zn,s.magFilter=ue,s.anisotropy=4,s.needsUpdate=!0,s})(),l0="uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",Ip=(i,t={})=>{let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e(n),n.uniforms.spots={value:Qa};for(let s in t)n.uniforms[s]={value:t[s]}},i};function c0(i,{wind:t=!1,head:e="",colour:n="",normal:s="",glow:r=!1,skin:o=null,bare:l=0}={}){return i.onBeforeCompile=a=>{a.uniforms.uTime=Ro,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;
#ifdef USE_INSTANCING
attribute vec4 own;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = vec4(tint.rgb * ${r0}, tint.a); vAt = uv;
#ifdef USE_INSTANCING
vTint.rgb *= own.rgb * ${r0}; vTint.a *= own.a;
#endif${t?`
        { float k = min(uv.y, 2.5), a = uTime * 1.25 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.4 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${t}; }`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTint; varying vec2 vAt;
${e}`).replace("#include <map_fragment>",`#include <map_fragment>
${n}
diffuseColor.rgb *= vTint.rgb;`).replace("#include <opaque_fragment>",`outgoingLight = min(outgoingLight, vec3(7.0));
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${Xe?.3:.05});
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`),xp(a),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vTint.rgb * vTint.rgb;"));let c=Xe&&o?wp(a,o,{bare:l,wide:Ss,spots:Qa,has:e.includes("sampler2D spots")}):"";(s||c)&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${c?`if (uPass > 0.5) { ${c} }${s?" else":""}`:""} ${s?`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), gHigh = ${s}; normal = normalize(normal - sign(det) * (dFdx(gHigh) * R1 + dFdy(gHigh) * R2) / max(abs(det), 1e-9) * smoothstep(20.0, 5.0, length(vViewPosition))); }`:""}`))},i.customProgramCacheKey=()=>JSON.stringify([t,e,n,s,r,o,l]),i}var Dp=document.querySelector('meta[name="asset-base"]')?.content||"",q2=new ia,Ss=Math.min(Qe?4:Xe?32:8,le.capabilities.getMaxAnisotropy()),Lp=[],Y2=new Set(["plaster_col","plaster_nor","timber_col","timber_nor","board_col","board_nor","stone_col","stone_nor","mud_col","wall_col"]),$2=(i,t)=>{let e=new hn;return e.wrapS=e.wrapT=cn,e.anisotropy=Ss,e.flipY=!1,t&&(e.colorSpace=Pe),Lp.push(q2.loadAsync(Dp+(Xe&&Y2.has(i)?`fine/${i}.webp`:`code/${i}.jpg`)).then(n=>{e.image=n.image,e.needsUpdate=!0})),e},Z2={},Ja=(i,t)=>Z2[i]||=$2(i,t),Di=(i,{bump:t=1,rough:e=.9,metal:n=0,arm:s=!1,extra:r={},...o}={})=>c0(new zi({map:Ja(`${i}_col`,!0),normalMap:Ja(`${i}_nor`),normalScale:new Dt(t,-t),roughness:s?1:e,metalness:n,...s?{aoMap:Ja(`${i}_arm`),roughnessMap:Ja(`${i}_arm`)}:{},...r}),o),tn=(i,t)=>c0(new zi({roughness:.9,metalness:0,...i}),t);function dh({bare:i,dirty:t,under:e,core:n,soft:s=.1,skinName:r="plaster"}){let o=a=>a.toFixed(3),l=a=>`vec3(${a.map(o)})`;return Ip(Di("plaster",{skin:r,bare:i,bump:.45,rough:.93,head:`${l0} uniform sampler2D tBrick; float gHole = 0.0;`,colour:`vec2 pw = vAt; vec4 s1 = sp(pw / 8.8 + 0.13), s2 = sp(pw / 2.56 + 0.4), s3 = sp(pw / 0.72), s4 = sp(pw / 0.19);
      float damp = exp(-max(0.0, pw.y - 0.3) / 0.65), mid = s2.g, small = s3.b, hole = s1.r * 0.55 + mid * 0.42 + small * 0.22 + s4.a * 0.09 + damp * 1.35 + ${o(i)} - 1.42, px = max(fwidth(hole), 0.015);
      vec3 a = texture2D(map, pw / 1.9).rgb, mean = textureLod(map, pw, 9.0).rgb, white = mean * 1.12 + clamp(a - mean, -0.05, 0.04); white = mix(white, vec3(dot(white, vec3(0.333))), 0.35) * 0.95;
      vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.45) * ${l(n)}; vec3 gone = vec3(0.2 + 0.035 * small) * ${l(e)};
      float coat = smoothstep(-0.34, -0.34 + ${o(s)} + px, hole + 0.1 * small), edge = smoothstep(-px, px + 0.03, hole); vec3 col = mix(white, gone, coat * 0.9);
      col *= 1.0 - clamp(0.12 * mid + 0.16 * s1.r + 0.2, 0.0, 0.6) * ${o(t)} * vec3(0.4, 0.48, 0.66);
      float streak = 0.6 * sp(vec2(pw.x / 0.5, pw.y / 5.6)).g + 0.4 * sp(vec2(pw.x / 0.15, pw.y / 3.8)).b, run = smoothstep(0.7, 2.0, sp(vec2(pw.x / 3.0, 0.21)).r + 0.2); col *= 1.0 - clamp(smoothstep(0.0, 1.8, streak) * (0.2 + 0.7 * run), 0.0, 0.8) * ${o(t)} * vec3(0.5, 0.5, 0.54);
      float wet = clamp(damp * (0.8 + 0.3 * mid), 0.0, 1.0) * ${o(t)}; col *= 1.0 - wet * vec3(0.5, 0.44, 0.58); col = mix(col, bk * (1.0 - 0.35 * wet), edge); col *= 1.0 - 0.22 * exp(-pow((hole - 0.03) / 0.05, 2.0)); gHole = -0.0025 * coat - 0.012 * edge; diffuseColor.rgb = col;`,normal:"gHole"}),{tBrick:Ja("wall_col",!0)})}var J2=()=>Ip(Di("brick",{skin:"brick",bump:.72,rough:.92,head:`${l0} float gJoint = 0.0; float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.0); }`,colour:`vec2 pw = vAt, cell = vec2(0.25, 0.0666667); float row = floor(pw.y / cell.y); vec2 q = vec2(pw.x / cell.x + mod(row, 2.0) * 0.5, pw.y / cell.y), id = floor(q), e = (0.5 - abs(fract(q) - 0.5)) * cell; vec2 fw = fwidth(pw); float far = smoothstep(0.02, 0.05, max(fw.x * 0.4, fw.y)), d = min(e.x, e.y) + 0.0016 * sp(pw / 0.21).a, joint = 1.0 - smoothstep(0.003, 0.0075 + fw.y, d), k = h21(id), big = sp(pw / 5.1).r, mid = sp(pw / 1.3).g;
    vec3 col = texture2D(map, pw / 0.9 + k * 7.0).rgb * mix(0.5 + 0.45 * k, 0.74, far); col *= mix(vec3(1.0), vec3(1.05, 0.99, 0.9), step(0.8, h21(id + 9.0)) * (1.0 - far)); col = mix(col, vec3(0.25, 0.245, 0.23), mix(joint * 0.6, 0.12, far)); float damp = exp(-max(0.0, pw.y - 0.5) / 0.5); col *= 1.0 - 0.3 * damp * (0.8 + 0.3 * mid); col *= 0.96 + 0.07 * big; float bloom = smoothstep(0.7, 1.9, mid + 0.5 * big) * 0.22; col = mix(col, vec3(0.5, 0.5, 0.48), bloom); gJoint = -0.006 * joint * (1.0 - far); diffuseColor.rgb = col;`,normal:"gJoint"})),K2="float fw = max(fwidth(vAt.x), fwidth(vAt.y));",n0=(i,t)=>`{ ${K2} vec2 q = vAt * ${i.toFixed(1)}; vec2 i = floor(q), c = fract(q) - 0.5; float o = mod(i.x + i.y, 2.0), t = o > 0.5 ? c.y : c.x, w = 1.0 - 1.6 * t * t * 4.0 * 0.5; diffuseColor.rgb *= mix(mix(${t.toFixed(2)}, 1.12, clamp(w, 0.0, 1.0)), ${(.5+t/2+.03).toFixed(2)}, smoothstep(0.25, 0.7, fw * ${i.toFixed(1)})); }`,Vs={side:$n};function Np(i,t,e,n=3){let s=i.getImageData(0,0,t,e),r=new Uint8ClampedArray(s.data),o=new Uint8ClampedArray(s.data);for(let l=0;l<n;l++){o.set(r);for(let c=1;c<e-1;c++)for(let h=1;h<t-1;h++){let d=(c*t+h)*4;if(r[d+3]>20)continue;let f=0,p=0,g=0,v=0;for(let u of[-4,4,-t*4,t*4,-t*4-4,-t*4+4,t*4-4,t*4+4]){let m=d+u;r[m+3]>20&&(f+=r[m],p+=r[m+1],g+=r[m+2],v++)}v&&(o[d]=f/v,o[d+1]=p/v,o[d+2]=g/v)}let a=r;r=o,o=a}s.data.set(r),i.putImageData(s,0,0)}var j2=(()=>{let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=307,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296),r=(a,c,h,d,f)=>{for(let g=0;g<12;g++){let v=g/12,u=a+Math.cos(h)*d*v,m=c+Math.sin(h)*d*v,_=(1-v*.58)*d*.38;for(let S of[-1,-.52,.52,1]){let y=h+S*(.28+s()*.24),T=_*(.64+s()*.56),w=.34+.58*f+.44*v,x=.72+s()*.52,M=w*x,E=v*f*(.6+.6*s()),b=Math.min(118,Math.round(24*M+26*E)),C=Math.min(142,Math.round(48*M+34*E)),I=Math.min(58,Math.round(20*M+6*E));e.strokeStyle=`rgb(${b},${C},${I})`,e.lineWidth=Math.max(.85,1.55-v*.65),e.lineCap="round",e.beginPath(),e.moveTo(u,m),e.lineTo(u+Math.cos(y)*T,m+Math.sin(y)*T),e.stroke()}}},o=(a,c,h,d,f,p=.4)=>{let g=a+Math.cos(h)*d,v=c+Math.sin(h)*d;if(f===0){r(a,c,h,d,p);return}e.strokeStyle=f===2?"#3d2a1c":"#263118",e.lineWidth=f===2?3.8:1.7,e.lineCap="round",e.beginPath(),e.moveTo(a,c),e.lineTo(g,v),e.stroke();let u=f===2?15:8;for(let m=1;m<=u;m++){let _=m/(u+.2),S=a+(g-a)*_,y=c+(v-c)*_,T=Math.sin(Math.pow(_,.72)*Math.PI*.94),w=d*(f===2?.31:.42)*(.44+.64*T)*(.78+s()*.38);for(let x of[-1,1]){let M=h+x*(.4+(1-_)*.26+(s()-.5)*.16);o(S,y,M,w,f-1,Math.min(1,p*.52+_*.64))}}o(g,v,h+(s()-.5)*.14,d*.28,f-1,Math.min(1,p+.4))};o(512*.5,512*.97,-Math.PI/2+.02,512*.8,2,.26),o(512*.5,512*.82,-Math.PI/2-.55,512*.38,1,.22),o(512*.5,512*.8,-Math.PI/2+.54,512*.38,1,.22),Np(e,512,512,5);let l=new Cn(t);return l.colorSpace=Pe,l.flipY=!1,l.anisotropy=Ss,l.minFilter=Zn,l.needsUpdate=!0,l})(),Q2=(()=>{let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=521,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296),r=(a,c,h,d,f)=>{e.save(),e.translate(a,c),e.rotate(h);let p=.78+s()*.38,g=e.createLinearGradient(0,0,d,0);g.addColorStop(0,`rgb(${Math.round(34*p)},${Math.round(64*p)},${Math.round(24*p)})`),g.addColorStop(.55,`rgb(${Math.round(52*p)},${Math.round(92*p)},${Math.round(32*p)})`),g.addColorStop(1,`rgb(${Math.round(74*p)},${Math.round(112*p)},${Math.round(42*p)})`),e.fillStyle=g,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(d*.32,-f,d,0),e.quadraticCurveTo(d*.32,f,0,0),e.fill(),e.strokeStyle=`rgba(${Math.round(96*p)},${Math.round(134*p)},${Math.round(56*p)},0.55)`,e.lineWidth=1.2,e.beginPath(),e.moveTo(2,0),e.lineTo(d*.88,0),e.stroke(),e.restore()};e.strokeStyle="#3f5226",e.lineWidth=3.2,e.lineCap="round",e.beginPath(),e.moveTo(256,496),e.quadraticCurveTo(248,280,258,70),e.stroke(),[[254,415],[250,330],[252,245],[255,165],[258,92]].forEach(([a,c],h)=>{for(let d of[-1,1]){let f=-Math.PI/2+d*(.48+s()*.35),p=75+(4-h)*14+s()*25,g=a+Math.cos(f)*p,v=c+Math.sin(f)*p;e.strokeStyle="#475e2b",e.lineWidth=2,e.beginPath(),e.moveTo(a,c),e.lineTo(g,v),e.stroke();let u=4+Math.floor(s()*2);for(let m=0;m<u;m++){let _=.45+.55*(m/Math.max(1,u-1)),S=a+(g-a)*_,y=c+(v-c)*_,T=f+(m-(u-1)/2)*.34+(s()-.5)*.16;r(S,y,T,78+s()*48,10+s()*4.5)}}});for(let a=-2;a<=2;a++)r(258,74,-Math.PI/2+a*.32,86+s()*34,11);Np(e,512,512,5);let l=new Cn(t);return l.colorSpace=Pe,l.flipY=!1,l.anisotropy=Ss,l.minFilter=Zn,l.needsUpdate=!0,l})(),tM=(()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,4,n,s,256*.5);r.addColorStop(0,"#a6ba66"),r.addColorStop(.12,"#648543"),r.addColorStop(.65,"#466a35"),r.addColorStop(.92,"#3a582b"),r.addColorStop(1,"#594e2c"),e.fillStyle=r,e.fillRect(0,0,256,256);for(let l=0;l<22;l++){let a=l/22*Math.PI*2;e.strokeStyle="rgba(165,192,108,0.42)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n,s);let c=n+Math.cos(a)*256*.33,h=s+Math.sin(a)*256*.33;e.lineTo(c,h),e.stroke(),e.lineWidth=1;for(let d of[-.14,.14])e.beginPath(),e.moveTo(c,h),e.lineTo(n+Math.cos(a+d)*256*.48,s+Math.sin(a+d)*256*.48),e.stroke()}let o=new Cn(t);return o.colorSpace=Pe,o.anisotropy=Ss,o.needsUpdate=!0,o})(),eM=(()=>{let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){let l=(o+.5)/128*2-1,a=(r+.5)/128*2-1,c=Math.min(1,l*l+a*a),h=Math.pow(1-c,2.2),d=(r*128+o)*4;n.data[d]=10,n.data[d+1]=8,n.data[d+2]=6,n.data[d+3]=Math.round(h*255)}e.putImageData(n,0,0);let s=new Cn(t);return s.needsUpdate=!0,s})();function ph(i,{w:t=1024,h:e=384,vertical:n=!1,border:s=!0}={}){let r=document.createElement("canvas");r.width=t,r.height=e;let o=r.getContext("2d"),l=i.charCodeAt(0)*97+t,a=()=>(l=Math.imul(l^l>>>15,739982445)+695872825|0,((l^l>>>13)>>>0)/4294967296),c=o.createLinearGradient(0,0,0,e);c.addColorStop(0,"#120e0b"),c.addColorStop(.5,"#1b1410"),c.addColorStop(1,"#140f0c"),o.fillStyle=c,o.fillRect(0,0,t,e);for(let p=0;p<180;p++){if(o.strokeStyle=`rgba(${28+Math.floor(a()*20)},${20+Math.floor(a()*14)},${14+Math.floor(a()*10)},${.1+a()*.14})`,o.lineWidth=1+a()*2.5,o.beginPath(),n){let g=a()*t;o.moveTo(g,0),o.lineTo(g+(a()-.5)*6,e)}else{let g=a()*e;o.moveTo(0,g),o.lineTo(t,g+(a()-.5)*6)}o.stroke()}if(s){let p=Math.round(Math.min(t,e)*.075);o.strokeStyle="rgba(196,154,74,0.82)",o.lineWidth=Math.max(3,Math.round(Math.min(t,e)*.016)),o.strokeRect(p,p,t-p*2,e-p*2),o.strokeStyle="rgba(164,126,56,0.52)",o.lineWidth=Math.max(2,Math.round(Math.min(t,e)*.008)),o.strokeRect(p+10,p+10,t-(p+10)*2,e-(p+10)*2);let g=Math.round(Math.min(t,e)*.085);for(let[v,u,m,_]of[[p+10,p+10,1,1],[t-p-10,p+10,-1,1],[p+10,e-p-10,1,-1],[t-p-10,e-p-10,-1,-1]])o.strokeStyle="rgba(196,154,74,0.72)",o.lineWidth=2.5,o.beginPath(),o.moveTo(v,u+_*g),o.lineTo(v+m*g,u+_*g),o.lineTo(v+m*g,u),o.stroke()}let h=[...i],d='"Kaiti SC","STKaiti","Songti SC","Noto Serif CJK SC","AR PL UKai CN","SimSun",Georgia,serif';if(o.textAlign="center",o.textBaseline="middle",n){let p=Math.round(Math.min(t*.56,e*.84/h.length));o.font=`600 ${p}px ${d}`,h.forEach((g,v)=>{let u=e*(.095+(v+.5)*.81/h.length);o.fillStyle="rgba(0,0,0,0.65)",o.fillText(g,t*.5+2.5,u+3.5);let m=o.createLinearGradient(0,u-p*.45,0,u+p*.45);m.addColorStop(0,"#e2bf72"),m.addColorStop(.5,"#c89b44"),m.addColorStop(1,"#9f7730"),o.fillStyle=m,o.fillText(g,t*.5,u)})}else{let p=Math.round(Math.min(e*.54,t*.78/h.length));o.font=`700 ${p}px ${d}`,h.forEach((g,v)=>{let u=t*(.14+(v+.5)*.72/h.length);o.fillStyle="rgba(0,0,0,0.72)",o.fillText(g,u+4,e*.53+5);let m=o.createLinearGradient(u,e*.22,u,e*.8);m.addColorStop(0,"#ebd08a"),m.addColorStop(.45,"#cfa24a"),m.addColorStop(1,"#9c732c"),o.fillStyle=m,o.fillText(g,u,e*.52)})}for(let p=0;p<65;p++)o.fillStyle=`rgba(38,32,26,${.03+a()*.06})`,o.beginPath(),o.arc(a()*t,a()*e,6+a()*26,0,6.283),o.fill();let f=new Cn(r);return f.colorSpace=Pe,f.flipY=!1,f.anisotropy=Ss,f.needsUpdate=!0,tn({map:f,roughness:.44,metalness:.28})}var nM=(()=>{let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.fillStyle="#243448",n.fillRect(0,0,512,128),n.fillStyle="#5e241c",n.fillRect(0,0,512,14),n.fillRect(0,114,512,14),n.fillStyle="#b48d46",n.fillRect(0,14,512,4),n.fillRect(0,110,512,4);for(let l=0;l<2;l++){let a=l*256;n.fillStyle="#274d3f",n.fillRect(a+18,22,220,84),n.strokeStyle="#c59d4e",n.lineWidth=3,n.strokeRect(a+22,26,212,76),n.fillStyle="#1f2e42",n.beginPath(),n.ellipse(a+128,128/2,64,30,0,0,6.283),n.fill(),n.strokeStyle="#caa252",n.lineWidth=2.4,n.stroke(),n.strokeStyle="rgba(210,174,98,0.72)",n.lineWidth=2;for(let c of[-1,1])n.beginPath(),n.arc(a+128+c*24,128/2,13,.3,Math.PI*1.45),n.stroke();n.beginPath(),n.arc(a+128,128/2,9,0,6.283),n.stroke();for(let c of[a+44,a+212])n.fillStyle="rgba(150,52,38,0.75)",n.beginPath(),n.arc(c,128/2,11,0,6.283),n.fill(),n.strokeStyle="rgba(202,162,82,0.72)",n.lineWidth=1.8,n.stroke()}let s=811,r=()=>(s=Math.imul(s^s>>>15,739982445)+695872825|0,((s^s>>>13)>>>0)/4294967296);for(let l=0;l<160;l++)n.fillStyle=`rgba(26,22,18,${.06+r()*.14})`,n.fillRect(r()*512,r()*128,4+r()*24,2+r()*14);let o=new Cn(e);return o.wrapS=o.wrapT=cn,o.colorSpace=Pe,o.flipY=!1,o.anisotropy=Ss,o.needsUpdate=!0,o})(),iM=(()=>{let e=document.createElement("canvas");e.width=512,e.height=1024;let n=e.getContext("2d"),s=613,r=()=>(s=Math.imul(s^s>>>15,739982445)+695872825|0,((s^s>>>13)>>>0)/4294967296),o=n.createLinearGradient(0,0,0,1024);o.addColorStop(0,"#a39c8e"),o.addColorStop(.6,"#968f82"),o.addColorStop(1,"#7a7569"),n.fillStyle=o,n.fillRect(0,0,512,1024);for(let c=0;c<1400;c++){let h=90+Math.floor(r()*85);n.fillStyle=`rgba(${h},${h-3},${h-8},0.18)`,n.fillRect(r()*512,r()*1024,2+r()*6,2+r()*6)}n.strokeStyle="rgba(48,44,38,0.62)",n.lineWidth=4,n.strokeRect(26,26,460,972),n.strokeStyle="rgba(210,202,188,0.35)",n.lineWidth=2,n.strokeRect(30,30,452,964);let l=["\u91CD\u4FEE\u57CE\u968D\u5E99\u7891\u8BB0","\u76D6\u95FB\u57CE\u968D\u4E4B\u795E\u53F8\u4E00\u9091\u4E4B\u9634\u9A98","\u62A4\u6C11\u751F\u4E8E\u672A\u840C\u5BDF\u5584\u6076\u4E8E\u65E0\u5F62","\u672C\u9091\u53E4\u5E99\u5EFA\u81EA\u524D\u660E\u5386\u5C81\u65E2\u4E45","\u680B\u5B87\u503E\u9893\u4E39\u9752\u5265\u843D\u4E61\u7EC5\u7236\u8001","\u54B8\u601D\u9F0E\u65B0\u4E43\u9E20\u5DE5\u5E80\u6750\u91CD\u4FEE\u5927\u6BBF","\u5E76\u5EFA\u949F\u9F13\u4E8C\u697C\u653E\u751F\u77F3\u6C60\u4EE5\u662D\u8BDA\u656C","\u5DE5\u7AE3\u52D2\u77F3\u7528\u5782\u4E45\u8FDC\u662F\u4E3A\u8BB0"];n.font='500 26px "Songti SC","Noto Serif CJK SC","SimSun",Georgia,serif',n.textAlign="center",n.textBaseline="middle",l.forEach((c,h)=>{let d=444-h*52,f=h===0;[...c].forEach((g,v)=>{let u=(f?95:88)+v*(f?54:50);if(u>954)return;let m=.35+.55*r();n.fillStyle=`rgba(38,35,30,${m.toFixed(2)})`,n.fillText(g,d,u),n.fillStyle=`rgba(212,205,192,${(m*.35).toFixed(2)})`,n.fillText(g,d+1.2,u+1.2)})});for(let c=0;c<48;c++){let h=r()*512,d=1024*.45+r()*1024*.55;n.fillStyle=`rgba(${78+Math.floor(r()*25)},${88+Math.floor(r()*25)},${62+Math.floor(r()*18)},${.08+r()*.14})`,n.beginPath(),n.arc(h,d,10+r()*34,0,6.283),n.fill()}let a=new Cn(e);return a.colorSpace=Pe,a.flipY=!1,a.anisotropy=Ss,a.needsUpdate=!0,a})(),sM=(()=>{let e=document.createElement("canvas");e.width=128,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#d86684"),s.addColorStop(.28,"#ec9ab0"),s.addColorStop(.68,"#f7d8df"),s.addColorStop(1,"#f4ebd4"),n.fillStyle=s,n.fillRect(0,0,128,256),n.strokeStyle="rgba(205,98,128,0.22)",n.lineWidth=1.4;for(let o=-4;o<=4;o++)n.beginPath(),n.moveTo(128/2,256),n.quadraticCurveTo(128/2+o*16,256*.45,128/2+o*9,8),n.stroke();let r=new Cn(e);return r.colorSpace=Pe,r.flipY=!1,r.anisotropy=Ss,r.needsUpdate=!0,r})(),h0={value:new H(-.4,.7,.5).normalize()},Tp=(i,{rough:t=.94,env:e=.14,spec:n=.1,wind:s=.016,cut:r=.34,sss:o=.34}={})=>{let l=c0(new Qo({map:i,alphaTest:r,roughness:t,metalness:0,specularIntensity:n,envMapIntensity:e,...Vs}),{wind:s,head:`${l0} uniform vec3 uSunDir;`,colour:`{
      vec3 Wf = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 vDir = normalize(-vViewPosition);
      vec3 sDir = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
      // Subtle 3D world-space botanical hue/value variation so canopies never look uniform green
      vec4 fv = sp(Wf.xz * 0.32 + vec2(Wf.y * 0.19, -Wf.y * 0.14));
      float trans = pow(clamp(dot(vDir, -sDir), 0.0, 1.0), 2.2) * ${o.toFixed(2)};
      float sunTop = clamp(dot(normalize(vNormal), sDir) * 0.5 + 0.5, 0.0, 1.0);
      diffuseColor.rgb *= (0.82 + 0.28 * (1.0 - vAt.y));
      diffuseColor.rgb *= vec3(1.0 + 0.09 * fv.r, 1.0 + 0.06 * fv.g, 1.0 - 0.08 * fv.r);
      diffuseColor.rgb += diffuseColor.rgb * vec3(1.22, 1.28, 0.42) * (trans + 0.10 * sunTop * (1.0 - vAt.y));
    }`}),a=l.onBeforeCompile;return l.onBeforeCompile=c=>{a(c),c.uniforms.uSunDir=h0,c.uniforms.spots={value:Qa}},l},rM=new ie({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{tAO:{value:eM}},vertexShader:`attribute vec4 tint; varying vec2 vUv; varying float vStr;
    void main() { vUv = uv; vStr = tint.r * ${r0}; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tAO; varying vec2 vUv; varying float vStr;
    void main() { float a = texture2D(tAO, vUv).a * vStr; if (a < 0.005) discard; gl_FragColor = vec4(0.03, 0.025, 0.02, a); }`}),Ms={lime:dh({bare:-.95,dirty:.75,under:[1.5,1.4,1.2],core:[.9,.86,.78]}),limeOld:dh({bare:-.1,dirty:1,under:[1.6,1.45,1.2],core:[.85,.8,.72]}),clay:dh({bare:-.05,dirty:.9,under:[1.9,1.5,1.05],core:[.95,.78,.58],soft:.25}),templeWall:dh({bare:-.35,dirty:.95,under:[1.45,1.32,1.15],core:[.82,.76,.7],soft:.16,skinName:"templeWall"}),brick:J2(),timber:Di("timber",{skin:"timber",bump:1.1,arm:!Qe}),bark:Di("timber",{skin:"bark",bump:1.5,rough:.95}),redwood:Di("timber",{skin:"redwood",bump:.95,rough:.68,arm:!Qe}),board:Di("board",{skin:"board",bump:.6}),stone:Di("stone",{skin:"stone",bump:1.25,arm:!0}),mud:Di("mud",{bump:1.1}),tile:Di("tile",{skin:"tile",bump:.92,rough:.85}),lane:Di("tile",{skin:"tile",bump:.9,rough:.86,colour:`{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${uo.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }`}),bronze:Di("stone",{skin:"bronze",bump:.65,rough:.46,metal:.72}),iron:tn({color:2893603,roughness:.52,metalness:.65}),dark:tn({color:460036,roughness:1}),ash:tn({color:12762546,roughness:.98,metalness:0}),paper:tn({color:10653292,emissive:16751176,emissiveIntensity:0}),lamp:tn({color:12888698,emissive:16749632,emissiveIntensity:0}),glow:tn({color:14207144,emissive:16749634,emissiveIntensity:.25,roughness:.78},{glow:!0,colour:"{ float r = fract(vAt.x * 11.0); diffuseColor.rgb *= 0.82 + 0.25 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }"}),ember:tn({color:6296072,emissive:16722438,emissiveIntensity:3.5,roughness:.6},{glow:!0}),grass:tn({color:16777215,roughness:.84,envMapIntensity:.28,...Vs},{wind:.055}),leaf:tn({color:16777215,roughness:.78,envMapIntensity:.28,...Vs},{wind:.04}),cypress:Tp(j2,{rough:.96,env:.12,spec:.08,wind:.016,cut:.32,sss:.36}),bamboo:Tp(Q2,{rough:.86,env:.18,spec:.14,wind:.028,cut:.34,sss:.42}),bambooCulm:tn({color:16777215,roughness:.42}),lotus:tn({map:tM,roughness:.62,envMapIntensity:.35,...Vs}),lotusFlower:tn({map:sM,roughness:.56,envMapIntensity:.25,...Vs},{wind:.012}),plaqueHall:ph("\u57CE\u968D\u5927\u6BBF",{w:1024,h:384}),plaqueGate:ph("\u57CE\u968D\u5E99",{w:768,h:320}),coupletR:ph("\u505A\u4E2A\u597D\u4EBA\u5FC3\u6B63\u8EAB\u5B89\u9B42\u68A6\u7A33",{w:256,h:1024,vertical:!0}),coupletL:ph("\u884C\u4E9B\u5584\u4E8B\u5929\u77E5\u5730\u9274\u9B3C\u795E\u94A6",{w:256,h:1024,vertical:!0}),caihua:tn({map:nM,roughness:.78,metalness:.06}),steleFace:tn({map:iM,roughness:.9,metalness:0}),ao:rM,cloth:tn({color:16777215,roughness:.94,...Vs},{wind:.024,colour:n0(260,.8)}),pot:tn({color:16777215,roughness:.5},{colour:"diffuseColor.rgb *= vTint.rgb * 0.9;"}),straw:tn({color:9797464,...Vs},{colour:n0(55,.45)}),mat:tn({color:7299660,...Vs},{colour:n0(22,.4)}),dye:tn({color:16777215,roughness:.08})},Up=()=>Promise.all(Lp);function u0(i){let t=new qn,e=(n,s,r,o)=>t.setAttribute(n,new An(s.slice(0,i.k*r),r,o));return e("position",i.p,3),e("normal",i.n,4,!0),e("uv",i.t,2),e("tint",i.c,4,!0),t.setIndex(new An(i.k>65535?new Uint32Array(i.f):new Uint16Array(i.f),1)),t.computeBoundingSphere(),t}var Fp={value:new Lt(14473424)},Op={value:.24};function kp(i,t,e,n,s,{alpha:r=1,speed:o=.14,lean:l=.65}={}){let a=new ei,c=new ie({transparent:!0,depthWrite:!1,side:$n,uniforms:{uTime:Ro,spots:{value:Qa},uCol:Fp,uAlpha:Op,uMul:{value:r},uSpeed:{value:o},uLean:{value:l}},vertexShader:`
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
      }`});for(let h=0;h<3;h++){let d=new Yn(n,s,8,22);d.translate(0,s/2,0);let f=new Ne(d,c);f.rotation.y=h*Math.PI/3,a.add(f)}return a.position.copy(Vn(i,t,e)),Be.add(a),a}var Ep=kp(0,-6.5,2.02,1.35,3.8,{alpha:.95,speed:.14,lean:.55}),Ap=kp(.02,15.79,2.9,.32,1.65,{alpha:.62,speed:.12,lean:.18}),Bp={value:new Lt(16773590)},zp={value:.28},XT=(()=>{let i=Qe?80:240,t=new Float32Array(i*3),e=new Float32Array(i),n=77,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296);for(let a=0;a<i;a++){let c=a<i*.35,h=c?(s()-.5)*16:(s()-.5)*32,d=c?9.5+s()*9.5:-20+s()*26,f=c?1.5+s()*4.2:.4+s()*6.5,p=Vn(h,d,f);t.set([p.x,p.y,p.z],a*3),e[a]=s()*6.283}let r=new qn;r.setAttribute("position",new An(t,3)),r.setAttribute("aPhase",new An(e,1));let o=new ie({transparent:!0,depthWrite:!1,blending:rr,uniforms:{uTime:Ro,uCol:Bp,uAlpha:zp},vertexShader:`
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
      }`}),l=new Zo(r,o);return Be.add(l),l})(),ci=new ir(16777215,1),o0=Vn(0,-2,0);ci.castShadow=!0;ci.shadow.mapSize.setScalar(Qe?2048:4096);Object.assign(ci.shadow.camera,{left:-36,right:36,top:34,bottom:-34,near:1,far:140});ci.shadow.bias=-3e-4;ci.shadow.normalBias=Qe?.04:.025;ci.target.position.copy(o0);Be.add(ci,ci.target);var To={day:{sky:"day",from:[-28,-32,42],sun:16771268,power:4.5,air:.96,exposure:1.1,fog:[12175314,.0046],glow:.35,ember:2.6,lamp:0,paper:0,lamps:.5,turn:1.15,street:1.4,back:.88,bloom:.055,murk:[.032,.056,.044],smoke:[15130836,.22],dust:[16773848,.22],nightTint:0},evening:{sky:"evening",from:[-48,-16,16],sun:16752480,power:2.4,air:.72,exposure:1.04,fog:[8286322,.0085],glow:3.4,ember:4.8,lamp:2,paper:.14,lamps:7.2,turn:-.9,street:1.3,back:.72,bloom:.15,murk:[.02,.028,.026],smoke:[14467754,.26],dust:[16764832,.26],nightTint:0},night:{sky:"evening",from:[26,-34,34],sun:8103132,power:1.15,air:.24,exposure:.94,fog:[1186086,.0155],glow:4.2,ember:7.8,lamp:1.8,paper:.08,lamps:8.5,turn:2.2,street:.42,back:.1,bloom:.24,murk:[.008,.014,.02],smoke:[9086146,.3],dust:[9482966,.15],nightTint:1}};Xe&&(Object.assign(To.day,{sun:16771266,power:6.4,exposure:1.05,inside:2.1,fog:[12175314,.0036],back:.96,air:.96,street:1.02,gain:1.65,rays:62e-5,bloom:.062}),Object.assign(To.evening,{sun:16757368,power:3.2,inside:1.35,exposure:1.04,back:.42,air:.42,street:1,gain:.9,fog:[4999254,.0064],glow:1.8,lamp:1.6,lamps:8.5,rays:.004,bloom:.13}),Object.assign(To.night,{sun:8563940,power:1.35,inside:1.35,exposure:.96,back:.07,air:.18,street:.36,gain:.55,fog:[988706,.0135],glow:2.8,ember:8.5,lamps:9,rays:.0032,bloom:.24}));var Ka=[];function ts(i,t,e,n=9,s=1,{color:r=16753752,shadow:o=!1,nightOnly:l=!1,hall:a=!1}={}){if(Ka.length>=(Qe?4:9))return;let c=new oa(r,0,n,1.55);c.position.copy(Vn(i,t,e)),c.k=s,c.baseIntensity=0,c.nightOnly=l,c.hall=a,c.phase=Ka.length*1.9,Xe&&o&&(c.castShadow=!0,c.shadow.mapSize.setScalar(512),c.shadow.camera.near=.35,c.shadow.bias=-.004,c.shadow.normalBias=.03,c.shadow.radius=3),Be.add(c),Ka.push(c)}var oM={},Hp=new io(le),aM=i=>oM[i]||=new $c().loadAsync(`${Dp}sky/${i}.bin`).then(t=>(t.mapping=Qr,{t,env:Hp.fromEquirectangular(t).texture})),Gp=new ms(Qe?128:256,{type:re}),Rp=new Hi(.1,220,Gp),_r,i0;async function f0(i){_r=i;let t=To[i],[e,n]=await Promise.all([aM(t.sky),vp(i,Be)]);if(_r!==i)return;n?.(),Eo&&(Eo.amount=t.rays||0),bo.value=t.gain||1,Be.background=e.t,Be.environment=e.env,Be.backgroundIntensity=t.back,Be.environmentIntensity=t.air,Be.backgroundRotation.y=Be.environmentRotation.y=t.turn,Be.fog=new Wo(...t.fog),ci.position.copy(o0).add(Vn(...t.from)),h0.value.copy(ci.position).sub(o0).normalize(),ci.color.set(t.sun),ci.intensity=t.power,le.toneMappingExposure=t.exposure,Wp.strength=t.bloom,Ms.glow.emissiveIntensity=t.glow,Ms.ember.emissiveIntensity=t.ember,Ms.lamp.emissiveIntensity=t.lamp,Ms.paper.emissiveIntensity=t.paper,Fp.value.set(t.smoke[0]),Op.value=t.smoke[1],Bp.value.set(t.dust[0]),zp.value=t.dust[1];for(let r of Ka){let o=i==="night"&&r.hall?.14:1;r.baseIntensity=r.nightOnly&&i==="day"?0:t.lamps*r.k*o,r.intensity=r.baseIntensity}xi.material.uniforms.murk.value.set(...t.murk),xi.material.uniforms.uSunCol.value.set(t.sun),xi.material.uniforms.uSunPow.value=i==="night"?.25:i==="evening"?.65:1,Qi.children.forEach(r=>{r.material.uniforms.uDim.value=i==="night"?.28:i==="evening"?.68:1}),Xp.uniforms.uNight.value=t.nightTint,tl(),Rp.position.copy(Vn(0,-10,2.8));let s=le.toneMapping;le.toneMapping=Pn,xi.visible=!1,Qi.visible=!1,Ep.visible=!1,Ap.visible=!1,Rp.update(le,Be),xi.visible=!0,Qi.visible=!0,Ep.visible=!0,Ap.visible=!0,le.toneMapping=s,i0?.dispose(),i0=Hp.fromCubemap(Gp.texture),Be.environment=i0.texture,Be.environmentIntensity=t.street,Be.environmentRotation.y=0}var tl=()=>{le.shadowMap.needsUpdate=!0},d0=new ve(4,4,{type:re,samples:0}),_s=new pn,a0=new ti(new H(0,1,0),1e3);le.clippingPlanes=[a0];var lM=se.x1-se.x0+.2,cM=se.y1-se.y0+.2,vr=(se.y0+se.y1)/2,xi=new Ne(new Yn(lM,cM),new ie({uniforms:{...gn.clone(yt.fog),tMirror:{value:d0.texture},at:{value:new Kt},uTime:Ro,spots:{value:Qa},murk:{value:new Lt},uSunDir:h0,uSunCol:{value:new Lt(16771268)},uSunPow:{value:1},uBasin:{value:new Ie(se.x0,se.x1,-se.y1,-se.y0)}},fog:!0,vertexShader:"uniform mat4 at; varying vec4 vM; varying vec3 vW; varying float vFogDepth; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vM = at * w; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform sampler2D tMirror, spots; uniform float uTime, uSunPow; uniform vec3 murk, uSunDir, uSunCol, fogColor; uniform float fogDensity; uniform vec4 uBasin; varying vec4 vM; varying vec3 vW; varying float vFogDepth;
      vec2 slope(vec2 p) {
        return (texture2D(spots, p / 2.4 + vec2(uTime * 0.011, uTime * 0.004)).rg
          + texture2D(spots, p / 1.0 - vec2(uTime * 0.018, -uTime * 0.009)).ba - 1.0)
          + 0.48 * (texture2D(spots, p / 0.36 + vec2(uTime * 0.026, -uTime * 0.014)).rb - 0.5);
      }
      void main() {
        vec3 v = normalize(cameraPosition - vW); float d = length(cameraPosition - vW);
        vec2 n = slope(vW.xz) * mix(0.062, 0.024, smoothstep(3.0, 26.0, d));
        vec3 N = normalize(vec3(n.x, 1.0, n.y));
        float f = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(N, v)), 4.2);
        vec2 q = vM.xy / vM.w + n * vec2(0.30, 0.65) / (1.0 + d * 0.12);
        vec3 m = min(texture2D(tMirror, q).rgb, vec3(5.5));
        // Shallow-to-deep basin color absorption: warmer mossy stone undertone near basin walls -> deeper jade-teal center
        float edgeD = min(min(vW.x - uBasin.x, uBasin.y - vW.x), min(vW.z - uBasin.z, uBasin.w - vW.z));
        float shallow = 1.0 - smoothstep(0.05, 0.95, edgeD);
        float texVar = 1.0 + 0.42 * (texture2D(spots, vW.xz / 3.8).r - 0.5);
        vec3 deepCol = murk * vec3(0.85, 1.15, 1.08) * texVar * 1.45;
        vec3 shallowCol = murk * vec3(1.55, 1.65, 1.05) * texVar * 1.55;
        vec3 bodyCol = mix(deepCol, shallowCol, shallow * 0.72);
        // Subtle sun specular sparkle on animated micro-ripples
        vec3 h = normalize(uSunDir + v);
        float spec = pow(max(0.0, dot(N, h)), 140.0) * 1.35 * uSunPow;
        vec3 c = mix(bodyCol, m, clamp(f * 1.24 + 0.18, 0.0, 1.0)) + uSunCol * spec;
        gl_FragColor = vec4(mix(c, fogColor, 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth)), 1.0);
      }`}));xi.rotation.x=-Math.PI/2;xi.position.copy(Vn(0,vr,li));Be.add(xi);var Qi=new ei,hM=[{cx:-3.55,cy:vr-.15,rx:1.35,ry:1.15,speed:.24,ph:.4,len:.34,colA:15092252,colB:16051424},{cx:-3.85,cy:vr+.25,rx:1.15,ry:.92,speed:-.2,ph:2.6,len:.29,colA:15764510,colB:14235668},{cx:-3.15,cy:vr+.05,rx:.95,ry:1.05,speed:.18,ph:4.4,len:.26,colA:15919322,colB:14168596},{cx:3.55,cy:vr+.1,rx:1.32,ry:1.12,speed:-.22,ph:1.1,len:.33,colA:15224860,colB:16050392},{cx:3.9,cy:vr-.22,rx:1.05,ry:.96,speed:.19,ph:3.7,len:.28,colA:15900708,colB:14699032},{cx:3.18,cy:vr+.3,rx:.92,ry:.88,speed:.25,ph:5.2,len:.25,colA:16117730,colB:13907992}],uM=(()=>{let i=new Yn(.11,1,4,14);i.rotateX(-Math.PI/2);let t=i.attributes.position;for(let e=0;e<t.count;e++){let s=t.getZ(e)+.5,r=.08;s<.24?r=.18+.72*(1-s/.24):s<.78?r=.22+.92*Math.sin((s-.24)/.54*Math.PI*.85):r=.86*Math.sqrt(Math.max(.01,1-Math.pow((s-.78)/.22,2))),t.setX(e,t.getX(e)*r)}return t.needsUpdate=!0,i})();for(let i of hM){let t=new ie({transparent:!0,depthWrite:!1,side:$n,uniforms:{uTime:Ro,uPhase:{value:i.ph*2.1},uDim:{value:1},uColA:{value:new Lt(i.colA)},uColB:{value:new Lt(i.colB)}},vertexShader:`
      uniform float uTime, uPhase; varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float tail = smoothstep(0.35, -0.5, p.z);
        p.x += sin(uTime * 6.2 + uPhase - p.z * 7.5) * 0.048 * tail;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform vec3 uColA, uColB; uniform float uDim, uPhase; varying vec2 vUv;
      void main() {
        float u = vUv.y;
        float patchMask = smoothstep(0.42, 0.58, sin(u * 14.0 + uPhase) * 0.5 + 0.5);
        vec3 col = mix(uColA, uColB, patchMask * 0.65);
        // Subtle water depth attenuation + soft translucent edges so koi read naturally submerged
        float body = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.92, u);
        float edge = 1.0 - pow(abs(vUv.x - 0.5) * 2.0, 2.2);
        float a = clamp(body * edge * 0.66, 0.0, 0.68);
        if (a < 0.02) discard;
        gl_FragColor = vec4(col * uDim * 0.82, a);
      }`}),e=new Ne(uM,t);e.scale.set(i.len*1.15,1,i.len),e.userData=i,e.renderOrder=3,Qi.add(e)}Be.add(Qi);var Mr={mirror:1,frame:0};function fM(){if(qe.position.y<li)return;qe.updateMatrixWorld();let i=qe.matrixWorld.elements,t=2*li;_s.position.set(i[12],t-i[13],i[14]),_s.up.set(i[4],-i[5],i[6]),_s.lookAt(i[12]-i[8],t-(i[13]-i[9]),i[14]-i[10]),_s.projectionMatrix.copy(qe.projectionMatrix),_s.projectionMatrixInverse.copy(qe.projectionMatrixInverse),_s.updateMatrixWorld(),xi.material.uniforms.at.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(_s.projectionMatrix).multiply(_s.matrixWorldInverse);let e=le.toneMapping;xi.visible=!1,Qi.visible=!1,a0.constant=-li,le.toneMapping=Pn,le.setRenderTarget(d0),le.clear(),Za.value=0,le.render(Be,_s),Za.value=1,le.setRenderTarget(null),le.toneMapping=e,a0.constant=1e3,xi.visible=!0,Qi.visible=!0}var dM=new mn(Vn(se.x0-.5,se.y1+.5,li-.1),Vn(se.x1+.5,se.y0-.5,li+.1)),Cp=new Bi,pM=new Kt,ys=new Jc(le,new ve(4,4,{type:re,samples:Qe?2:4}));ys.addPass(new Kc(Be,qe));var Li=new Ia(Be,qe,4,4);Li.updateGtaoMaterial({radius:.34,distanceExponent:1.5,thickness:.65,scale:1,samples:10});Li.blendIntensity=.78;Li.enabled=!Qe;var mM=Li._overrideVisibility.bind(Li);Li._overrideVisibility=()=>{mM(),Be.traverse(i=>{i.isMesh&&i.visible&&(i.material?.transparent||i.material?.alphaTest>0)&&(i.visible=!1,Li._visibilityCache.push(i))})};ys.addPass(Li);var Eo=Xe?new Ya(qe,ci,()=>Li.normalRenderTarget.depthTexture):null;Eo&&ys.addPass(Eo);var Vp=()=>{Qi.visible=!1;let i=Mp(le,Be,xi);return Qi.visible=!0,i},Wp=new ao(new Dt(4,4),.1,.6,1.45);ys.addPass(Wp);ys.addPass(new th);var Xp=new oo({uniforms:{tDiffuse:{value:null},uNight:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uNight; varying vec2 v;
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
    }`});ys.addPass(Xp);var yr=Math.min(devicePixelRatio,Qe?1.5:2);function mh(){let i=innerWidth,t=innerHeight,e=Qe?.4:Xe?.85:.6;le.setPixelRatio(yr),le.setSize(i,t),ys.setPixelRatio(yr),ys.setSize(i,t),d0.setSize(Math.round(i*yr*e),Math.round(t*yr*e)),qe.aspect=i/t,qe.fov=i>t?62:74,qe.updateProjectionMatrix()}addEventListener("resize",mh);var s0=0;function qp(i,t){Ro.value=i;for(let e of Qi.children){let n=e.userData,s=i*n.speed+n.ph,r=n.cx+Math.cos(s)*n.rx,o=n.cy+Math.sin(s)*n.ry+.16*Math.sin(s*2),l=-Math.sin(s)*n.rx*n.speed,a=(Math.cos(s)*n.ry+.32*Math.cos(s*2))*n.speed,c=Vn(r,o,li+.008);e.position.copy(c),e.rotation.y=Math.atan2(l,-a)}if(_r&&_r!=="day"){for(let e of Ka)if(e.baseIntensity>0){let n=1+.06*Math.sin(i*5.7+e.phase)+.04*Math.sin(i*11.3+e.phase*2.1);e.intensity=e.baseIntensity*n}}Xe&&_r&&(s0+=(_p(qe.position)-s0)*(ja?1:.04),le.toneMappingExposure=To[_r].exposure*(1+((To[_r].inside||1)-1)*s0)),le.info.reset(),qe.updateMatrixWorld(),Cp.setFromProjectionMatrix(pM.multiplyMatrices(qe.projectionMatrix,qe.matrixWorldInverse)),Mr.mirror&&Mr.frame++%Mr.mirror===0&&Cp.intersectsBox(dM)&&(t(!0),fM(),t(!1)),ys.render()}var Pp=0;function Yp(){return Pp++,Eo?.enabled?Eo.enabled=!1:Li.enabled?Li.enabled=!1:Mr.mirror<2?Mr.mirror=2:yr>.8?(yr=Math.max(.8,yr*.82),mh()):Mr.mirror=Math.min(4,Mr.mirror+1),Pp}var gh=(i,t,e)=>({x:i,y:7,side:"north",seed:e,spec:t}),xh=(i,t,e)=>({x:i,y:-7,side:"south",seed:e,spec:t}),YT={pawnshop:gh(-20.3,{ground:["window","gate","blank","window"],upper:["window","window","window","window"],wall:"brick",gable:"step5",ridge:"fine",foot:.6,depth:9,tile:.68,wood:"dark",lattice:"steps",age:.1,sign:["coin",4.6,3.2]},11),tea:gh(-11.2,{ground:["shop","leaves","shop"],upper:["balcony","balcony","balcony"],wall:"lime",wood:"red",leafs:"dark",jut:0,lit:!0,trade:"jars",ridge:"fine",lattice:"long",age:.3,sign:["gourd",.1,3]},12),inn:gh(-4,{ground:[],inn:!0,upper:["band","band","balcony","balcony","balcony","band","band"],wood:"dark",leafs:"plain",lit:!0,jut:.55,ridge:"fine",lattice:"grid",age:.2,depth:9,slope:.6},13),cloth:gh(17.5,{ground:["shop","boards"],upper:["shutters","window"],tone:"cream",gable:"round",trade:"cloth",pent:!0,age:.4,leafs:"green",sign:["flag",2.1,3]},14),paper:xh(-20,{ground:["shop","leaves","boards"],upper:null,wall:"lime",tone:"rose",trade:"lanterns",gable:"step3",wood:"plain",age:.4,lattice:"grid",lit:!0,sign:["lanterns",2.4,2.9]},21),narrow:xh(-13.2,{ground:["door","window"],upper:["shutters","window"],wall:"limeOld",gable:"step5",pent:!0,age:.7,leafs:"blue"},22),basket:xh(-8.3,{ground:["shop","hatch","door"],upper:["planks","shutters","planks"],wall:"clay",wallUp:"board",tone:"ochre",wood:"grey",trade:"baskets",jut:.4,age:.95,sag:.14,slope:.5,plankGable:!0},23),last:xh(19.4,{ground:["boards","bars"],upper:null,wall:"clay",tone:"ochre",wood:"grey",age:1,sag:.16,slope:.5,plankGable:!0,depth:7},24)};var Un=(i,t)=>t[Math.floor(i()*t.length)];function $p(i,t){let e=Un(i,["poor","middle","middle","rich"]),n={poor:Un(i,["clay","limeOld"]),middle:Un(i,["lime","limeOld"]),rich:Un(i,["brick","lime"])}[e],s=e==="poor"?i()<.4:i()<.85,r=Un(i,["shop","leaves","boards","hatch"]),o={poor:["door","bars","boards","hatch"],middle:["shop","door","window","boards","leaves"],rich:["window","gate","window","leaves"]}[e],l=Array.from({length:t},()=>Un(i,o));e!=="rich"&&(l[Math.floor(i()*t)]=r),l.some(d=>["door","gate","shop","leaves","boards"].includes(d))||(l[0]="door");let a={poor:["planks","shutters","blank"],middle:["window","shutters","band","window"],rich:["window","window","window"]}[e],c=e!=="poor"&&i()<.35&&n!=="brick"?Un(i,["balcony","band"]):null,h={poor:"timber",middle:Un(i,["timber","timber","step3","round"]),rich:Un(i,["step5","round","step5"])}[e];return{ground:l,upper:s?l.map(()=>c||Un(i,a)):null,wall:n,wallUp:n==="clay"?"limeOld":n,tone:Un(i,{poor:["ochre","grey","cream"],middle:["white","cream","rose","blue","ochre"],rich:["white","white","cream"]}[e]),wood:Un(i,{poor:["grey","plain"],middle:["plain","dark","red"],rich:["dark","red"]}[e]),leafs:Un(i,[null,null,"green","blue","dark"]),lattice:Un(i,["steps","grid","long"]),gable:h,ridge:e==="rich"||i()<.4?"fine":"plain",foot:e==="rich"?.6:.3,age:{poor:.95,middle:.45,rich:.1}[e],sag:e==="poor"?.14:.05,slope:.48+.14*i(),pent:s&&!c&&e!=="rich"&&i()<.5,jut:s&&!c&&h==="timber"&&i()<.4?.45:0,plankGable:e==="poor"&&i()<.6,lit:i()<.5,trade:Un(i,["jars","cloth","baskets","lanterns"]),tile:.68+.16*i(),sign:i()<.7?[Un(i,["gourd","flag","lanterns"]),.15,s?3:2.8]:null}}var Zp=Od(),gM=new Set(["mud","dye","ember","ao"]),Ws=[],p0={ms:0};function Jp(i){let t=new ei;t.tri=0;for(let[e,n]of Object.entries(i.shapes)){if(!n.f.length)continue;let s=Ms[e];if(!s)continue;let r=new Ne(u0(n),s);r.castShadow=!gM.has(e),r.receiveShadow=e!=="ember"&&e!=="ao",e==="ao"&&(r.renderOrder=2),r.name=e,t.add(r),t.tri+=n.f.length/3}for(let[e,n]of Object.entries(i.tiles)){if(!n.length)continue;let s=u0(Zp[e]),r=new $o(s,Ms.tile,n.length),o=new Uint8Array(n.length*4),l=new Kt;n.forEach(({m:a,c,n:h},d)=>{l.set(a[0],a[3],a[6],a[9],a[1],a[4],a[7],a[10],a[2],a[5],a[8],a[11],0,0,0,1),r.setMatrixAt(d,l),o.set([c[0]*160,c[1]*160,c[2]*160,Wu([a[9],a[10],a[11]+.04],h)*255].map(f=>Math.min(255,f)),d*4)}),s.setAttribute("own",new er(o,4,!0)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),t.add(r),t.tri+=Zp[e].f.length/3*n.length}return t}var vh=i=>{i&&(Ao.remove(i),i.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}))};function xM(i){vh(i.near),vh(i.far),i.far=Jp(eh(!1,i.seed,i.make)),i.near=i.back?null:Jp(eh(!0,i.seed,i.make)),Ao.add(i.far),i.near&&(Ao.add(i.near),i.near.visible=!1)}var vM=[[-28,-40,2,4,201],[-19,-40,2,4,202],[-10,-40,2,3,203],[4,-40,2,4,204],[13,-40,2,4,205],[22,-40,2,4,206],[-29,-24,1,4,211],[-29,-14,1,4,212],[-29,-4,1,4,213],[-29,6,1,4,214],[-29,16,1,4,215],[-29,26,1,3,216],[-41,-22,1,4,231],[-41,-11,1,4,232],[-41,0,1,4,233],[-41,11,1,4,234],[-41,22,1,4,235],[-24,28,0,4,221],[-14,28,0,4,222],[-4,28,0,4,223],[6,28,0,4,224],[16,28,0,4,225],[24,28,0,3,226],[-20,40,0,4,241],[-9,40,0,4,242],[2,40,0,4,243],[13,40,0,4,244]];function _M(){let i=[],t=(n,s,r,o,l={})=>i.push({name:n,box:s,seed:r,make:o,...l});t("mainHall",[-12,3,12,22],101,()=>np()),t("mountainGate",[-9,-30,9,-20],102,()=>ot([0,-26.5],{},()=>Kd())),t("bellPavilion",[-17.5,-12,-10.5,-5],103,()=>tp(-13.8,-8.5)),t("drumPavilion",[10.5,-12,17.5,-5],104,()=>ep(13.8,-8.5)),t("westGallery",[-25.5,-22,-19.5,6.5],105,()=>ot([-20.6,-21],{quarter:1},()=>$u(26.5,10))),t("eastGallery",[19.5,-22,25.5,6.5],106,()=>ot([20.6,5.5],{quarter:-1},()=>$u(26.5,10))),t("basin",[-6.5,-18,6.5,-12],110,()=>Jd()),t("burner",[-2,-8.5,2,-4.5],111,()=>jd(0,-6.5)),t("cypressW",[-12,-5,-4,3],112,()=>ot([-8.4,-1.2],{},()=>go(8.4,31))),t("cypressE",[4,-5,12,3],113,()=>ot([8.4,-1.2],{},()=>go(7.9,53))),t("courtyardProps",[-20,-22,20,5.5],114,()=>{rh(-5.2,4.3,0),rh(5.2,4.3,0),oh(-7.2,-10.8,0,{angle:-.25}),oh(7.2,-10.8,0,{angle:.25}),xo(-3.2,-9.8,0,{lit:!0}),xo(3.2,-9.8,0,{lit:!0}),xo(-3.5,1.8,0,{lit:!0}),xo(3.5,1.8,0,{lit:!0}),ah(-18.2,-14.5,0,1.4),ah(18.2,-14.5,0,1.4),ch(-19.4,2.2,1.3,1),ch(19.4,2.2,1.3,2);let n=[[-11.4,-11.3],[-16.3,-11.3],[-11.3,-5.8],[-16.3,-5.8],[11.4,-11.3],[16.3,-11.3],[11.3,-5.8],[16.3,-5.8],[-7.8,-11.3],[-6.6,-10.5],[7.8,-11.3],[6.6,-10.5],[-9.1,3.2],[-6.3,3.2],[6.3,3.2],[9.1,3.2],[-11.8,5.9],[11.8,5.9],[-20.2,-17.5],[-20.2,-4.5],[-20.2,1.5],[20.2,-17.5],[20.2,-4.5],[20.2,1.5],[-5.9,-17.4],[5.9,-17.4],[-5.9,-12.6],[5.9,-12.6]];for(let[s,r]of n)ai(s+q(-.18,.18),r+q(-.18,.18),.005,q(.08,.2),6)}),t("gardenW",[-26,5.5,-11.5,25],115,()=>{ji(-25.2,-12,5.6,24.4,{long:1.1,wide:.62,tint:.88}),ot([-18.2,11.8],{},()=>go(7.2,71)),ot([-23.2,8.8],{},()=>Ki(5.4,11)),ot([-23.4,14.5],{},()=>Ki(5.8,12)),ot([-22.8,20.6],{},()=>Ki(5.2,13)),ot([-16.4,22.8],{},()=>Ki(5,14))}),t("gardenE",[11.5,5.5,26,25],116,()=>{ji(12,25.2,5.6,24.4,{long:1.1,wide:.62,tint:.88}),ot([18.2,11.8],{},()=>go(7,83)),ot([23.2,8.8],{},()=>Ki(5.4,21)),ot([23.4,14.5],{},()=>Ki(5.8,22)),ot([22.8,20.6],{},()=>Ki(5.2,23)),ot([16.4,22.8],{},()=>Ki(5,24))});let e=[[-2.6,2.6,3.1,6.2],[-9,-6.4,3.1,6.2],[6.4,9,3.1,6.2]];return t("paveSouth",[-21,-24,21,-11],120,()=>{Ga(-20.6,20.6,-23.6,se.y0-.05),Ga(-20.6,20.6,se.y1+.05,-11),ji(-20.6,se.x0-.05,se.y0-.05,se.y1+.05,{long:1.15,wide:.62,tint:.94}),ji(se.x1+.05,20.6,se.y0-.05,se.y1+.05,{long:1.15,wide:.62,tint:.94})}),t("paveNorth",[-21,-11,21,6.2],121,()=>{Ga(-20.6,20.6,-11,6.1,{holes:e}),ji(-12.2,12.2,21.6,24.4,{long:1.1,wide:.62,tint:.86})}),t("pavePlaza",[-26,-37,26,-25],122,()=>{Ga(-25,25,-36,-25.2),lh(-5.8,-31.2,1),lh(5.8,-31.2,1)}),t("wallsSouth",[-27,-28,27,-25],130,()=>{ot([-25.6,-26.7],{},()=>_o(17.8,3.6,{shift:1})),ot([7.8,-26.7],{},()=>_o(17.8,3.6,{shift:17}))}),t("wallsSides",[-26,-27,26,26],131,()=>{ot([-25.6,24.8],{},()=>_o(51.2,3.8,{shift:33})),ot([-25.6,24.8],{quarter:-1},()=>_o(51.5,3.6,{shift:49})),ot([25.6,-26.7],{quarter:1},()=>_o(51.5,3.6,{shift:67}))}),t("cityWall",[30,-68,46,64],140,()=>ip()),t("cornerHouseW",[-28,-35,-18,-26],150,()=>{ot([-25.6,-27.2],{},()=>sh({ground:["shop","leaves","boards"],upper:["window","balcony","window"],wall:"lime",wood:"dark",leafs:"green",gable:"step5",ridge:"fine",trade:"lanterns",lit:!0,age:.35},150))}),t("cornerHouseE",[18,-35,28,-26],151,()=>{ot([19.4,-27.2],{},()=>sh({ground:["door","window","shop"],upper:["shutters","window","shutters"],wall:"limeOld",tone:"cream",wood:"plain",gable:"round",ridge:"plain",trade:"jars",lit:!0,age:.55},151))}),vM.forEach(([n,s,r,o,l])=>{t(`town${l}`,[n-4,s-4,n+10,s+10],l,()=>{let a=l*7919,c=()=>(a=Math.imul(a^a>>>15,739982445)+695872825|0,((a^a>>>13)>>>0)/4294967296);c();let h=$p(c,o),d=zd(h);ot(r===2?[n+d,s]:[n,s],{quarter:r},()=>sh(h,l))},{back:!0})}),t("earthApron",[-80,-80,80,80],190,()=>{vo(-68,-20.2,-68,64,-.08,.72),vo(20.2,42,-68,64,-.08,.72),vo(-20.4,20.4,6,64,-.08,.72),vo(-20.4,20.4,-68,-23.4,-.08,.72)},{back:!0}),i}async function Kp(i,t){let e=performance.now(),n=_M();Fd();for(let s of n)eh(!1,s.seed,s.make);for(let[s,r]of n.entries()){let o=Ws.find(l=>l.name===r.name);o&&(vh(o.near),vh(o.far),Ws.splice(Ws.indexOf(o),1)),xM(r),Ws.push(r),i?.(s+1,n.length),await t?.()}p0.ms=performance.now()-e,tl()}var m0=Qe?18:Xe?54:32,g0=i=>{m0=i},jp=()=>m0;function Qp(i,t,e){for(let n of Ws){if(!n.near)continue;let[s,r,o,l]=n.box,a=Math.hypot(Math.max(s-i,0,i-o),Math.max(r-t,0,t-l),Math.max(0,e-12)),c=n.close;n.close=a<m0+(c?2:0),n.near.visible=n.close,n.far.visible=!n.close}}var Co=i=>{for(let t of Ws)t.near&&(t.near.visible=!i&&t.close,t.far.visible=i||!t.close)};var Te=null,Wn=null,_h=null,Mh=null,es=!1,x0=0;function MM(i,t=4){let e=i.sampleRate*t,n=i.createBuffer(1,e,i.sampleRate),s=n.getChannelData(0),r=0,o=0,l=0,a=0,c=0,h=0;for(let d=0;d<e;d++){let f=Math.random()*2-1;r=.99886*r+f*.0555179,o=.99332*o+f*.0750759,l=.969*l+f*.153852,a=.8665*a+f*.3104856,c=.55*c+f*.5329522,h=-.7616*h-f*.016898,s[d]=(r+o+l+a+c+h+f*.5362)*.045}return n}function yM(i=.085){if(!Te||!es||document.hidden)return;let t=Te.currentTime,e=[[118,1,6.2],[239,.52,4.8],[357,.28,3.6],[526,.16,2.5],[782,.07,1.6]];for(let[n,s,r]of e){let o=Te.createOscillator(),l=Te.createGain();o.type="sine",o.frequency.setValueAtTime(n,t),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(i*s,t+.02),l.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(l).connect(Wn),o.start(t),o.stop(t+r+.05)}}function tm(i=.022){if(!Te||!es||document.hidden)return;let t=Te.currentTime,e=1320+Math.random()*280;for(let[n,s,r]of[[1,1,1.4],[2.41,.35,.85]]){let o=Te.createOscillator(),l=Te.createGain();o.type="sine",o.frequency.setValueAtTime(e*n,t),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(i*s,t+.01),l.gain.exponentialRampToValueAtTime(1e-4,t+r),o.connect(l).connect(Wn),o.start(t),o.stop(t+r+.04)}}function em(){if(clearTimeout(x0),!es)return;let i=14e3+Math.random()*22e3;x0=setTimeout(()=>{es&&(Math.random()<.45?yM(.07):tm(.02),em())},i)}function SM(){let i=window.AudioContext||window.webkitAudioContext;Te=new i,Wn=Te.createGain(),Wn.gain.value=1e-4,Wn.connect(Te.destination);let t=MM(Te,4),e=Te.createBufferSource();e.buffer=t,e.loop=!0;let n=Te.createBiquadFilter();n.type="bandpass",n.frequency.value=540,n.Q.value=.85;let s=Te.createOscillator(),r=Te.createGain();s.frequency.value=.09,r.gain.value=220,s.connect(r).connect(n.frequency),_h=Te.createGain(),_h.gain.value=.24,e.connect(n).connect(_h).connect(Wn),e.start(),s.start();let o=Te.createBufferSource();o.buffer=t,o.loop=!0;let l=Te.createBiquadFilter();l.type="bandpass",l.frequency.value=1050,l.Q.value=1.6,Mh=Te.createGain(),Mh.gain.value=.08,o.connect(l).connect(Mh).connect(Wn),o.start(),document.addEventListener("visibilitychange",()=>{!Te||!es||(document.hidden?Te.suspend():Te.resume())})}function nm(){Te||SM(),es=!es;let i=Te.currentTime;return es?(Te.resume(),Wn.gain.cancelScheduledValues(i),Wn.gain.setValueAtTime(Math.max(1e-4,Wn.gain.value),i),Wn.gain.linearRampToValueAtTime(.85,i+.6),setTimeout(()=>tm(.022),900),em()):(clearTimeout(x0),Wn.gain.cancelScheduledValues(i),Wn.gain.setValueAtTime(Wn.gain.value,i),Wn.gain.linearRampToValueAtTime(1e-4,i+.35)),es}function im(i,t){if(!Te||!es||document.hidden)return;let e=Te.currentTime,n=Math.hypot(i,t+15),s=Math.abs(i)<10.2&&t>8.2&&t<20.6?1:0,r=Math.max(.012,.16*Math.exp(-n/9.5))*(1-s*.85),o=s?.09:.24;Mh.gain.setTargetAtTime(r,e,.25),_h.gain.setTargetAtTime(o,e,.25)}var $e=i=>document.getElementById(i),_0=(i,t,e)=>Math.min(e,Math.max(t,i)),Wt={x:0,y:-15.5,z:.78,a:0,look:.08,over:null},sm=1.62,am=0,bM=[[-24,-35.5,24,-29.2],[-1.7,-29.6,1.7,-22.5],[-19.8,-23,19.8,3.2],[-23.2,-20.6,-19.8,5.2],[19.8,-20.6,23.2,5.2],[-2.35,3,-.72,6.4],[.72,3,2.35,6.4],[-8.7,3,-6.7,6.4],[6.7,3,8.7,6.4],[-11.4,6.3,11.4,8.2],[-1.95,7.8,1.95,9],[-8.6,8.8,8.6,19.6]],wM=[[se.x0-.35,se.y0-.35,-1.48,se.y1+.35],[1.48,se.y0-.35,se.x1+.35,se.y1+.35],[-1.55,-8.05,1.55,-4.95],[-10.1,-2.9,-6.7,.5],[6.7,-2.9,10.1,.5],[-6,3.5,-4.4,5.1],[4.4,3.5,6,5.1],[-16.8,-11.5,-10.8,-5.5],[10.8,-11.5,16.8,-5.5],[-2.1,15.1,2.1,16.5],[-2.6,17,2.6,19.6]],rm=(i,t,e)=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3],bh=(i,t)=>bM.some(e=>rm(e,i,t))&&!wM.some(e=>rm(e,i,t)),lm=(i,t)=>Math.abs(i)<1.6&&t>se.y0-1.2&&t<se.y1+1.2?Ha(t):t>3.1&&t<21.6?Zd(i,t):Math.abs(i)>20.1&&t>-21.5&&t<6?.22:0;function cm(i,t,e){let n=Math.sin(Wt.a),s=Math.cos(Wt.a),r=(n*t+s*i)*e,o=(s*t-n*i)*e;bh(Wt.x+r,Wt.y+o)?(Wt.x+=r,Wt.y+=o):bh(Wt.x+r,Wt.y)?Wt.x+=r:bh(Wt.x,Wt.y+o)&&(Wt.y+=o)}var wh=[["Forecourt",-4.2,-19,.2,.08],["Bridge",0,-15,0,.09],["Incense Burner",-3.6,-11,.36,.08],["Cypress Close-up",-4.5,-4.5,-.62,.06],["Main Hall",0,1,0,.14],["Inside Hall",0,9.6,0,.02],["Altar & Judges",-4.2,11.4,.56,.03],["Spirit Ramp",-2.6,2.6,.58,-.08],["Bell Pavilion",-6.2,-13.2,-.72,.18],["Drum & Gate",6.2,-13.2,.72,.18],["Mountain Gate",0,-33.5,0,.12],["West Gallery",-21.9,-13.8,-.14,.04],["East Gallery",21.9,-13.8,.14,.04],["From above",null]];function Th(i){let[t,e,n,s,r]=i;e===null?Wt.over={a:.56,r:44,h:.64}:(Object.assign(Wt,{x:e,y:n,a:s,look:r,over:null}),Wt.z=lm(e,n));for(let o of $e("places").children)o.setAttribute("aria-pressed",o.textContent===t)}for(let i of wh){let t=document.createElement("button");t.textContent=i[0],t.onclick=()=>{Th(i),S0()},$e("places").append(t)}var Sr={},hi={id:null,x:0,y:0},bs={id:null},om=!1,S0=()=>{om||(om=!0,$e("hint").style.opacity=0)};addEventListener("keydown",i=>{(i.target.tagName!=="BUTTON"||!["Space","Enter"].includes(i.code))&&(Sr[i.code]=!0),i.code.startsWith("Arrow")&&i.preventDefault()});addEventListener("keyup",i=>{Sr[i.code]=!1});addEventListener("blur",()=>{for(let i in Sr)Sr[i]=!1});var el=le.domElement;el.addEventListener("pointerdown",i=>{el.setPointerCapture(i.pointerId),i.pointerType!=="mouse"&&i.clientX<innerWidth*.45&&hi.id===null&&!Wt.over?(Object.assign(hi,{id:i.pointerId,x0:i.clientX,y0:i.clientY,x:0,y:0}),$e("stick").hidden=!1,$e("stick").style.transform=`translate(${i.clientX-48}px,${i.clientY-48}px)`):bs.id===null&&Object.assign(bs,{id:i.pointerId,x:i.clientX,y:i.clientY})});el.addEventListener("pointermove",i=>{if(i.pointerId===hi.id){let t=(i.clientX-hi.x0)/44,e=(i.clientY-hi.y0)/44,n=Math.max(1,Math.hypot(t,e));hi.x=t/n,hi.y=e/n,$e("knob").style.transform=`translate(${hi.x*34}px,${hi.y*34}px)`,S0()}else if(i.pointerId===bs.id){let t=i.clientX-bs.x,e=i.clientY-bs.y,n=2.6/Math.min(innerWidth,900);Wt.over?(Wt.over.a-=t*n,Wt.over.h=_0(Wt.over.h+e*n,.18,1.42)):(Wt.a-=t*n,Wt.look=_0(Wt.look+e*n,-1.2,1.2)),bs.x=i.clientX,bs.y=i.clientY}});for(let i of["pointerup","pointercancel"])el.addEventListener(i,t=>{t.pointerId===hi.id&&(Object.assign(hi,{id:null,x:0,y:0}),$e("stick").hidden=!0,$e("knob").style.transform=""),t.pointerId===bs.id&&(bs.id=null)});el.addEventListener("wheel",i=>{Wt.over&&(Wt.over.r=_0(Wt.over.r+i.deltaY*.025,16,75))},{passive:!0});function hm(i){am+=i;let t=(r,o)=>Sr[r]||Sr[o]?1:0,e=t("KeyD","KeyE")-t("KeyA","KeyQ")+hi.x,n=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-hi.y;Wt.a+=(t("ArrowRight")-t("ArrowLeft"))*i*1.6;let s=Math.hypot(e,n);if(s>1&&(e/=s,n/=s),s>.05){Wt.over&&Th(wh[0]);let r=(Sr.ShiftLeft?5:2.8)*i;for(let o=0;o<4;o++)cm(e,n,r/4);for(let o of $e("places").children)o.setAttribute("aria-pressed",!1);S0()}Wt.z+=(lm(Wt.x,Wt.y)-Wt.z)*Math.min(1,i*9),M0()}function M0(){if(Wt.over){let{a:t,r:e,h:n}=Wt.over;qe.position.copy(Vn(-e*Math.sin(t)*Math.cos(n),-4-e*Math.cos(t)*Math.cos(n),2+e*Math.sin(n))),qe.lookAt(Vn(0,-2,2.5))}else qe.position.copy(Vn(Wt.x,Wt.y,Wt.z+sm)),qe.lookAt(Vn(Wt.x+Math.sin(Wt.a)*Math.cos(Wt.look),Wt.y+Math.cos(Wt.a)*Math.cos(Wt.look),Wt.z+sm+Math.sin(Wt.look)));let i=qe.position;Qp(i.x,-i.z,i.y),im(i.x,-i.z)}var um=()=>qp(am,Co),y0=0,yh=0,v0=0,TM=0,Sh=0;function fm(i){requestAnimationFrame(fm);let t=Math.min(.1,(i-y0)/1e3);if(y0=i,!document.hidden&&(hm(t),um(),yh+=t,v0++,yh>1.5)){let e=v0/yh;$e("count").textContent=`${Math.round(e)} pictures a second`,yh=v0=0,TM++>1&&(Sh=e<27?Sh+1:0,Sh>1&&(Sh=0,Yp()%2===0&&g0(Math.max(10,jp()*.78))))}}var EM=()=>new Promise(i=>ja?i():setTimeout(i)),dm=async i=>{for(let t of document.querySelectorAll("[data-mood]"))t.setAttribute("aria-pressed",t.dataset.mood===i);Co(!0),await f0(i),Co(!1)};for(let i of document.querySelectorAll("[data-mood]"))i.onclick=()=>dm(i.dataset.mood);$e("why").hidden=Xe;$e("why").textContent=Qe?"Pass 1+ surfaces are for computers; phones show the lighter build.":"Ended with ?plain, so Pass 1+ surfaces are off.";if(Xe){let i=$e("pass");i.hidden=!1,i.onclick=()=>{vs.value=1-vs.value,i.textContent=`Pass 1+: ${vs.value?"on":"off"}`,i.setAttribute("aria-pressed",!!vs.value)}}$e("sound")&&($e("sound").onclick=()=>{let i=nm();$e("sound").textContent=`Sound: ${i?"on":"off"}`,$e("sound").setAttribute("aria-pressed",i)});(async()=>{mh(),Th(wh[0]),await Promise.all([Up(),Kp((i,t)=>{$e("say").textContent=`Building Temple of the City God, ${Math.round(i/t*100)} %`},EM)]),M0(),ts(-4.2,6.8,fr+4,12,1.35,{shadow:!0}),ts(4.2,6.8,fr+4,12,1.35,{shadow:!0}),ts(0,15.6,fr+2.4,11,1.25,{color:16747068,hall:!0}),ts(0,-6.5,1.85,8.5,.95,{color:16739116,shadow:!0}),ts(-17.8,-8.5,2.9,10,.95),ts(17.8,-8.5,2.9,10,.95),ts(0,-21.2,3.9,11,1.15),ts(-3.2,-9.8,1.6,7.5,.55),ts(3.2,-9.8,1.6,7.5,.55),Co(!0),await f0("day"),Co(!1),$e("hint").textContent=Qe?"Left side: walk. Right side: look around.":"W A S D to walk, drag to look around.",window.trial={ready:!0,step:hm,draw:um,go:i=>Th(wh.find(t=>t[0]===i)),me:Wt,eye:M0,mood:dm,parts:Ws,facts:p0,free:bh,info:()=>({tri:le.info.render.triangles,calls:le.info.render.calls,geo:le.info.memory}),three:le,camera:qe,M:Ms,setReach:g0,shade:tl,walk:cm,work:Vp,pass:vs},$e("wait").hidden=!0,ja||requestAnimationFrame(i=>{y0=i,fm(i)})})().catch(i=>{$e("say").textContent=`This did not load: ${i.message}`,console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
