(()=>{var of=globalThis.fetch.bind(globalThis);function kp(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}globalThis.fetch=async(i,t)=>{let e=i instanceof Request?i.url:String(i);if(!/\.bin(\.gz)?$/.test(e))return of(i,t);let n=await of(e+".txt",t);return n.ok?new Response(kp((await n.text()).trim())):n};var Ff=0,Fh=1,Of=2;var Hs=1,Bf=2,Fr=3,bs=0,Cn=1,qn=2,nn=0,Or=1,Gs=2,Oh=3,Bh=4,Bl=5;var ni=100,kf=101,zf=102,Hf=103,Gf=104,Vs=200,Vf=201,Wf=202,Xf=203,kh=204,zh=205,qo=206,qf=207,Yo=208,Yf=209,$f=210,Zf=211,Jf=212,Kf=213,jf=214,ul=0,fl=1,dl=2,Er=3,pl=4,ml=5,gl=6,xl=7,Hh=0,Qf=1,td=2,Sn=0,$o=1,Zo=2,Jo=3,Ko=4,jo=5,Ws=6,Qo=7;var Gh=300,Xs=301,Br=302,kr=303,kl=304,Rn=1e3,Qn=1001,_l=1002,Ie=1003,ed=1004;var ta=1005;var ae=1006,zl=1007;var ii=1008;var bn=1009,Vh=1010,Wh=1011,zr=1012,Hl=1013,xi=1014,sn=1015,ee=1016,Gl=1017,Vl=1018,ns=1020,Xh=35902,qh=35899,Yh=1021,$h=1022,Pn=1023,ji=1026,_i=1027,Wl=1028,Xl=1029,ws=1030,ql=1031;var Yl=1033,ea=33776,na=33777,ia=33778,sa=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,tc=37496,ec=37488,nc=37489,ra=37490,ic=37491,sc=37808,rc=37809,oc=37810,ac=37811,lc=37812,cc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,vc=36494,yc=36495,Mc=36283,Sc=36284,oa=36285,bc=36286;var bo=2300,vl=2301,cl=2302,Eh=2303,Ah=2400,Rh=2401,Ch=2402;var nd=3200;var aa=0,id=1,vi="",on="srgb",Fs="srgb-linear",wo="linear",le="srgb";var hl=7680;var sd=519,rd=512,od=513,ad=514,Zh=515,ld=516,cd=517,Jh=518,Kh=519,hd=35044;var jh="300 es",ti=2e3,Ar=2001;function zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Rr("canvas");return i.style.display="block",i}var af={},Cr=null;function Qh(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function fd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=fd(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=fd(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yo(...i){let t=i.join(" ");t in af||(af[t]=!0,Bt(...i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pd={[ul]:ul,[dl]:gl,[pl]:pl,[Er]:ml,[fl]:fl,[gl]:dl,[xl]:xl,[ml]:Er},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,Mo=Math.PI/180,Pr=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function tu(i,t){return(i%t+t)%t}function Gp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vp(i,t,e){return i!==t?(e-i)/(t-i):0}function So(i,t,e){return(1-e)*i+e*t}function Wp(i,t,e,n){return So(i,t,1-Math.exp(-e*n))}function Xp(i,t=1){return t-Math.abs(tu(i,t*2)-t)}function qp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $p(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zp(i,t){return i+Math.random()*(t-i)}function Jp(i){return i*(.5-Math.random())}function Kp(i){i!==void 0&&(lf=i);let t=lf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jp(i){return i*Mo}function Qp(i){return i*Pr}function tm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*p,a*d,l*c);break;case"YZY":i.set(a*d,l*h,a*p,l*c);break;case"ZXZ":i.set(a*p,a*d,l*h,l*c);break;case"XZX":i.set(l*h,a*g,a*f,l*c);break;case"YXY":i.set(a*f,l*h,a*g,l*c);break;case"ZYZ":i.set(a*g,a*f,l*h,l*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,t){if(t.constructor===Float32Array)return i;let e=nu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gd(i,t){if(t.constructor===Float32Array)return i;let e=nu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wc={DEG2RAD:Mo,RAD2DEG:Pr,generateUUID:Hr,clamp:jt,euclideanModulo:tu,mapLinear:Gp,inverseLerp:Vp,lerp:So,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:Yp,randInt:$p,randFloat:Zp,randFloatSpread:Jp,seededRandom:Kp,degToRad:jp,radToDeg:Qp,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:eu,setQuaternionFromProperEuler:nm,normalize:gd,denormalize:md},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(p!==_||a!==d||c!==f||h!==g){let u=a*d+c*f+h*g+p*_;u<0&&(d=-d,f=-f,g=-g,_=-_,u=-u);let m=1-l;if(u<.9995){let v=Math.acos(u),S=Math.sin(v);m=Math.sin(m*v)/S,l=Math.sin(l*v)/S,a=a*m+d*l,c=c*m+f*l,h=h*m+g*l,p=p*m+_*l}else{a=a*m+d*l,c=c*m+f*l,h=h*m+g*l,p=p*m+_*l;let v=1/Math.sqrt(a*a+c*c+h*h+p*p);a*=v,c*=v,h*=v,p*=v}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=l*g+h*p+a*f-c*d,t[e+1]=a*g+h*d+c*p-l*f,t[e+2]=c*g+h*f+l*d-a*p,t[e+3]=h*g-l*p-a*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),p=l(r/2),d=a(n/2),f=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"YZX":this._x=d*h*p+c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p-d*f*g;break;case"XZY":this._x=d*h*p-c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p+d*f*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],p=e[10],d=n+l+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>p){let f=2*Math.sqrt(1+n-l-p);this._w=(h-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>p){let f=2*Math.sqrt(1+l-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+p-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),p=2*(r*n-o*e);return this.x=e+a*c+o*p-l*h,this.y=n+a*h+l*c-r*p,this.z=s+a*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new H,cf=new Ai,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],g=n[8],_=s[0],u=s[3],m=s[6],v=s[1],S=s[4],M=s[7],T=s[2],w=s[5],x=s[8];return r[0]=o*_+l*v+a*T,r[3]=o*u+l*S+a*w,r[6]=o*m+l*M+a*x,r[1]=c*_+h*v+p*T,r[4]=c*u+h*S+p*w,r[7]=c*m+h*M+p*x,r[2]=d*_+f*v+g*T,r[5]=d*u+f*S+g*w,r[8]=d*m+f*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],p=h*o-l*c,d=l*a-h*r,f=c*r-o*a,g=e*p+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=p*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=f*_,t[7]=(n*a-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new Gt,hf=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:wo,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:le,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Kt=im();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=Rr("canvas")),cr.width=t.width,cr.height=t.height;let s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sm=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(lh(s[o].image)):r.push(lh(s[o]))}else r=lh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var rm=0,ch=new H,en=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=ae,o=ii,l=Pn,a=bn,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Hr(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Gh;en.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],p=a[8],d=a[1],f=a[5],g=a[9],_=a[2],u=a[6],m=a[10];if(Math.abs(h-d)<.01&&Math.abs(p-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,T=(m+1)/2,w=(h+d)/4,x=(p+_)/4,y=(g+u)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((u-g)*(u-g)+(p-_)*(p-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(u-g)/v,this.y=(p-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pe=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},To=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ri=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Eo=class extends pe{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ri(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Jt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,p,d,f,g,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,p,d,f,g,_,u)}set(t,e,n,s,r,o,l,a,c,h,p,d,f,g,_,u){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hr.setFromMatrixColumn(t,0).length(),r=1/hr.setFromMatrixColumn(t,1).length(),o=1/hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*p,g=l*h,_=l*p;e[0]=a*h,e[4]=-a*p,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-l*a,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*h,f=a*p,g=c*h,_=c*p;e[0]=d+_*l,e[4]=g*l-f,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-l,e[2]=f*l-g,e[6]=_+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*h,f=a*p,g=c*h,_=c*p;e[0]=d-_*l,e[4]=-o*p,e[8]=g+f*l,e[1]=f+g*l,e[5]=o*h,e[9]=_-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*h,f=o*p,g=l*h,_=l*p;e[0]=a*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=a*p,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*c,g=l*a,_=l*c;e[0]=a*h,e[4]=_-d*p,e[8]=g*p+f,e[1]=p,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*p+g,e[10]=d-_*p}else if(t.order==="XZY"){let d=o*a,f=o*c,g=l*a,_=l*c;e[0]=a*h,e[4]=-p,e[8]=c*h,e[1]=d*p+_,e[5]=o*h,e[9]=f*p-g,e[2]=g*p-f,e[6]=l*h,e[10]=_*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ds.crossVectors(n,zn),ds.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ds.crossVectors(n,zn)),ds.normalize(),za.crossVectors(zn,ds),s[0]=ds.x,s[4]=za.x,s[8]=zn.x,s[1]=ds.y,s[5]=za.y,s[9]=zn.y,s[2]=ds.z,s[6]=za.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],g=n[2],_=n[6],u=n[10],m=n[14],v=n[3],S=n[7],M=n[11],T=n[15],w=s[0],x=s[4],y=s[8],R=s[12],E=s[1],C=s[5],D=s[9],N=s[13],P=s[2],U=s[6],B=s[10],z=s[14],et=s[3],k=s[7],Y=s[11],Q=s[15];return r[0]=o*w+l*E+a*P+c*et,r[4]=o*x+l*C+a*U+c*k,r[8]=o*y+l*D+a*B+c*Y,r[12]=o*R+l*N+a*z+c*Q,r[1]=h*w+p*E+d*P+f*et,r[5]=h*x+p*C+d*U+f*k,r[9]=h*y+p*D+d*B+f*Y,r[13]=h*R+p*N+d*z+f*Q,r[2]=g*w+_*E+u*P+m*et,r[6]=g*x+_*C+u*U+m*k,r[10]=g*y+_*D+u*B+m*Y,r[14]=g*R+_*N+u*z+m*Q,r[3]=v*w+S*E+M*P+T*et,r[7]=v*x+S*C+M*U+T*k,r[11]=v*y+S*D+M*B+T*Y,r[15]=v*R+S*N+M*z+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],p=t[6],d=t[10],f=t[14],g=t[3],_=t[7],u=t[11],m=t[15],v=a*f-c*d,S=l*f-c*p,M=l*d-a*p,T=o*f-c*h,w=o*d-a*h,x=o*p-l*h;return e*(_*v-u*S+m*M)-n*(g*v-u*T+m*w)+s*(g*S-_*T+m*x)-r*(g*M-_*w+u*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],p=t[9],d=t[10],f=t[11],g=t[12],_=t[13],u=t[14],m=t[15],v=e*l-n*o,S=e*a-s*o,M=e*c-r*o,T=n*a-s*l,w=n*c-r*l,x=s*c-r*a,y=h*_-p*g,R=h*u-d*g,E=h*m-f*g,C=p*u-d*_,D=p*m-f*_,N=d*m-f*u,P=v*N-S*D+M*C+T*E-w*R+x*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(l*N-a*D+c*C)*U,t[1]=(s*D-n*N-r*C)*U,t[2]=(_*x-u*w+m*T)*U,t[3]=(d*w-p*x-f*T)*U,t[4]=(a*E-o*N-c*R)*U,t[5]=(e*N-s*E+r*R)*U,t[6]=(u*M-g*x-m*S)*U,t[7]=(h*x-d*M+f*S)*U,t[8]=(o*D-l*E+c*y)*U,t[9]=(n*E-e*D-r*y)*U,t[10]=(g*w-_*M+m*v)*U,t[11]=(p*M-h*w-f*v)*U,t[12]=(l*R-o*C-a*y)*U,t[13]=(e*C-n*R+s*y)*U,t[14]=(_*S-g*T-u*v)*U,t[15]=(h*T-p*S+d*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,p=l+l,d=r*c,f=r*h,g=r*p,_=o*h,u=o*p,m=l*p,v=a*c,S=a*h,M=a*p,T=n.x,w=n.y,x=n.z;return s[0]=(1-(_+m))*T,s[1]=(f+M)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+m))*w,s[6]=(u+v)*w,s[7]=0,s[8]=(g+S)*x,s[9]=(u-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=hr.set(s[0],s[1],s[2]).length(),l=hr.set(s[4],s[5],s[6]).length(),a=hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/l,p=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=p,ui.elements[9]*=p,ui.elements[10]*=p,e.setFromRotationMatrix(ui),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=ti,a=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(a)g=r/(o-r),_=o*r/(o-r);else if(l===ti)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===Ar)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=ti,a=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(a)g=1/(o-r),_=o/(o-r);else if(l===ti)g=-2/(o-r),_=-(o+r)/(o-r);else if(l===Ar)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hr=new H,ui=new Jt,om=new H(0,0,0),am=new H(1,1,1),ds=new H,za=new H,zn=new H,ff=new Jt,df=new Ai,Qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-jt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lm=0,pf=new H,ur=new Ai,Wi=new Jt,Ha=new H,po=new H,cm=new H,hm=new Ai,mf=new H(1,0,0),gf=new H(0,1,0),xf=new H(0,0,1),_f={type:"added"},um={type:"removed"},fr={type:"childadded",child:null},hh={type:"childremoved",child:null},Mn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Qi,n=new Ai,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Gt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,e){return ur.setFromAxisAngle(t,e),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(po,Ha,this.up):Wi.lookAt(Ha,po,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Wi),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),fr.child=t,this.dispatchEvent(fr),fr.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let p=a[c];r(t.shapes,p)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new H(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let u=e.getJointPose(_,n),m=this._getHandJoint(c,_);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function uh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=tu(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=uh(o,r,t+1/3),this.g=uh(o,r,t),this.b=uh(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Kt.workingToColorSpace(vn.copy(this),t),Math.round(jt(vn.r*255,0,255))*65536+Math.round(jt(vn.g*255,0,255))*256+Math.round(jt(vn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let p=o-l;switch(c=h<=.5?p/(o+l):p/(2-o-l),o){case n:a=(s-r)/p+(s<r?6:0);break;case s:a=(r-n)/p+2;break;case r:a=(n-s)/p+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=on){Kt.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(Ga);let n=So(ps.h,Ga.h,e),s=So(ps.s,Ga.s,e),r=So(ps.l,Ga.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ut;Ut.NAMES=xd;var Ro=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Os=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new H,Xi=new H,fh=new H,qi=new H,dr=new H,pr=new H,vf=new H,dh=new H,ph=new H,mh=new H,gh=new De,xh=new De,_h=new De,_s=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Xi.subVectors(n,e),fh.subVectors(t,e);let o=fi.dot(fi),l=fi.dot(Xi),a=fi.dot(fh),c=Xi.dot(Xi),h=Xi.dot(fh),p=o*c-l*l;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*a-l*h)*d,g=(o*h-l*a)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,qi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,qi.x),a.addScaledVector(o,qi.y),a.addScaledVector(l,qi.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return gh.setScalar(0),xh.setScalar(0),_h.setScalar(0),gh.fromBufferAttribute(t,e),xh.fromBufferAttribute(t,n),_h.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gh,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(_h,r.z),o}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Xi.subVectors(t,e),fi.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),fi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;dr.subVectors(s,n),pr.subVectors(r,n),dh.subVectors(t,n);let a=dr.dot(dh),c=pr.dot(dh);if(a<=0&&c<=0)return e.copy(n);ph.subVectors(t,s);let h=dr.dot(ph),p=pr.dot(ph);if(h>=0&&p<=h)return e.copy(s);let d=a*p-h*c;if(d<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(dr,o);mh.subVectors(t,r);let f=dr.dot(mh),g=pr.dot(mh);if(g>=0&&f<=g)return e.copy(r);let _=f*c-a*g;if(_<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(pr,l);let u=h*g-f*p;if(u<=0&&p-h>=0&&f-g>=0)return vf.subVectors(r,s),l=(p-h)/(p-h+(f-g)),e.copy(s).addScaledVector(vf,l);let m=1/(u+_+d);return o=_*m,l=d*m,e.copy(n).addScaledVector(dr,o).addScaledVector(pr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ln=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Wa.subVectors(this.max,mo),mr.subVectors(t.a,mo),gr.subVectors(t.b,mo),xr.subVectors(t.c,mo),ms.subVectors(gr,mr),gs.subVectors(xr,gr),Ds.subVectors(mr,xr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ds.z,Ds.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ds.z,0,-Ds.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ds.y,Ds.x,0];return!vh(e,mr,gr,xr,Wa)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,mr,gr,xr,Wa))?!1:(Xa.crossVectors(ms,gs),e=[Xa.x,Xa.y,Xa.z],vh(e,mr,gr,xr,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new H,new H,new H,new H,new H,new H,new H,new H],di=new H,Va=new ln,mr=new H,gr=new H,xr=new H,ms=new H,gs=new H,Ds=new H,mo=new H,Wa=new H,Xa=new H,Ls=new H;function vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let l=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),a=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Ji=dm();function dm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function pm(i){Math.abs(i)>65504&&Bt("DataUtils.toHalfFloat(): Value out of range."),i=jt(i,-65504,65504),Ji.floatView[0]=i;let t=Ji.uint32View[0],e=t>>23&511;return Ji.baseTable[e]+((t&8388607)>>Ji.shiftTable[e])}function mm(i){let t=i>>10;return Ji.uint32View[0]=Ji.mantissaTable[Ji.offsetTable[t]+(i&1023)]+Ji.exponentTable[t],Ji.floatView[0]}var pi=class{static toHalfFloat(t){return pm(t)}static fromHalfFloat(t){return mm(t)}},We=new H,qa=new It,gm=0,yn=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?nu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var Co=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Po=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var An=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=new ln,go=new H,yh=new H,mi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(yh)),this.expandByPoint(go.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,jn=new Jt,Mh=new Mn,_r=new H,Hn=new ln,xo=new ln,tn=new H,On=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?Po:Co)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Mh.lookAt(t),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];xo.setFromBufferAttribute(l),this.morphTargetsRelative?(tn.addVectors(Hn.min,xo.min),Hn.expandByPoint(tn),tn.addVectors(Hn.max,xo.max),Hn.expandByPoint(tn)):(Hn.expandByPoint(xo.min),Hn.expandByPoint(xo.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)tn.fromBufferAttribute(l,c),a&&(_r.fromBufferAttribute(t,c),tn.add(_r)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new H,a[R]=new H;let h=new H,p=new H,d=new H,f=new It,g=new It,_=new It,u=new H,m=new H;function v(R,E,C){c[R]=c[E]=c[C]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),p.sub(h),d.sub(h),g.sub(f),_.sub(f);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(u.copy(p).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(D),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(D),l[R].add(u),l[E].add(u),l[C].add(u),a[R].add(m),a[E].add(m),a[C].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,E=S.length;R<E;++R){let C=S[R],D=C.start,N=C.count;for(let P=D,U=D+N;P<U;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new H,T=new H,w=new H,x=new H;function y(R){w.fromBufferAttribute(s,R),x.copy(w);let E=l[R];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),T.crossVectors(x,E);let D=T.dot(a[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,E=n.count;R<E;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,l=new H,a=new H,c=new H,h=new H,p=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,u),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,p=l.normalized,d=new c.constructor(a.length*h),f=0,g=0;for(let _=0,u=a.length;_<u;_++){l.isInterleavedBufferAttribute?f=a[_]*l.data.stride+l.offset:f=a[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new yn(d,h,p)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=t(d,n);a.push(f)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sh=new H,vm=new H,ym=new Gt,Gn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sh.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ym.getNormalMatrix(t),s=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mm=0,Ci=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Or,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=zh,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $i=new H,bh=new H,Ya=new H,$a=new H,Io=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bh.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),l=$a.dot(this.direction),a=-$a.dot(Ya),c=$a.lengthSq(),h=Math.abs(1-o*o),p,d,f,g;if(h>0)if(p=o*a-l,d=o*l-a,g=r*h,p>=0)if(d>=-g)if(d<=g){let _=1/h;p*=_,d*=_,f=p*(p+o*d+2*l)+d*(o*p+d+2*a)+c}else d=r,p=Math.max(0,-(o*d+l)),f=-p*p+d*(d+2*a)+c;else d=-r,p=Math.max(0,-(o*d+l)),f=-p*p+d*(d+2*a)+c;else d<=-g?(p=Math.max(0,-(-o*r+l)),d=p>0?-r:Math.min(Math.max(-r,-a),r),f=-p*p+d*(d+2*a)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(p=Math.max(0,-(o*r+l)),d=p>0?r:Math.min(Math.max(-r,-a),r),f=-p*p+d*(d+2*a)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+l)),f=-p*p+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(bh).addScaledVector(Ya,d),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(l=(t.min.z-d.z)*p,a=(t.max.z-d.z)*p):(l=(t.max.z-d.z)*p,a=(t.min.z-d.z)*p),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,p=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,_=e.y-o.y,u=e.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(a),T=Math.abs(c),w=Math.abs(h),x,y,R,E,C,D,N,P,U,B,z,et;if(M>=T&&M>=w?(R=a,D=p,U=g,et=m,a>=0?(x=c,y=h,E=d,C=f,N=_,P=u,B=v,z=S):(x=h,y=c,E=f,C=d,N=u,P=_,B=S,z=v)):T>=w?(R=c,D=d,U=_,et=v,c>=0?(x=h,y=a,E=f,C=p,N=u,P=g,B=S,z=m):(x=a,y=h,E=p,C=f,N=g,P=u,B=m,z=S)):(R=h,D=f,U=u,et=S,h>=0?(x=a,y=c,E=p,C=d,N=g,P=_,B=m,z=v):(x=c,y=a,E=d,C=p,N=_,P=g,B=v,z=m)),R===0)return null;let k=x/R,Y=y/R,Q=1/R,ht=E-k*D,Tt=C-Y*D,X=N-k*U,gt=P-Y*U,bt=B-k*et,Ct=z-Y*et,pt=bt*gt-Ct*X,Ft=ht*Ct-Tt*bt,ge=X*Tt-gt*ht;if(s){if(pt<0||Ft<0||ge<0)return null}else if((pt<0||Ft<0||ge<0)&&(pt>0||Ft>0||ge>0))return null;let Ot=pt+Ft+ge;if(Ot===0)return null;let se=Q*(pt*D+Ft*U+ge*et);return(Ot>0?se<0:se>0)?null:this.at(se/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lr=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new Jt,Ns=new Io,Za=new mi,Mf=new H,Ja=new H,Ka=new H,ja=new H,wh=new H,Qa=new H,Sf=new H,tl=new H,Le=class extends Mn{constructor(t=new On,e=new Lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Qa.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],p=r[a];h!==0&&(wh.fromBufferAttribute(p,t),o?Qa.addScaledVector(wh,h):Qa.addScaledVector(wh.sub(e),h))}e.add(Qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(Za.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Za,Mf)===null||Ns.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let u=d[g],m=o[u.materialIndex],v=Math.max(u.start,f.start),S=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let M=v,T=S;M<T;M+=3){let w=l.getX(M),x=l.getX(M+1),y=l.getX(M+2);s=el(this,m,t,n,c,h,p,w,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let u=g,m=_;u<m;u+=3){let v=l.getX(u),S=l.getX(u+1),M=l.getX(u+2);s=el(this,o,t,n,c,h,p,v,S,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let u=d[g],m=o[u.materialIndex],v=Math.max(u.start,f.start),S=Math.min(a.count,Math.min(u.start+u.count,f.start+f.count));for(let M=v,T=S;M<T;M+=3){let w=M,x=M+1,y=M+2;s=el(this,m,t,n,c,h,p,w,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let u=g,m=_;u<m;u+=3){let v=u,S=u+1,M=u+2;s=el(this,o,t,n,c,h,p,v,S,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,o,l){let a;if(t.side===Cn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===bs,l),a===null)return null;tl.copy(l),tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);return c<e.near||c>e.far?null:{distance:c,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,o,l,a,c){i.getVertexPosition(l,Ja),i.getVertexPosition(a,Ka),i.getVertexPosition(c,ja);let h=Sm(i,t,e,n,Ja,Ka,ja,Sf);if(h){let p=new H;_s.getBarycoord(Sf,Ja,Ka,ja,p),s&&(h.uv=_s.getInterpolatedAttribute(s,l,a,c,p,new It)),r&&(h.uv1=_s.getInterpolatedAttribute(r,l,a,c,p,new It)),o&&(h.normal=_s.getInterpolatedAttribute(o,l,a,c,p,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new H,materialIndex:0};_s.getNormal(Ja,Ka,ja,d.normal),h.face=d,h.barycoord=p}return h}var Vn=class extends en{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Ie,h=Ie,p,d){super(null,o,l,a,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new Jt,bf=new Jt,nl=[],wf=new ln,bm=new Jt,_o=new Le,vo=new mi,Do=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),wf.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),vo.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),bf.multiplyMatrices(n,vr),_o.matrixWorld=bf,_o.raycast(t,nl);for(let o=0,l=nl.length;o<l;o++){let a=nl[o];a.instanceId=r,a.object=this,e.push(a)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(s*this.count),s,this.count,Wl,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new mi,wm=new It(.5,.5),il=new H,Pi=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],g=r[8],_=r[9],u=r[10],m=r[11],v=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-g,T-v).normalize(),s[1].setComponents(c+o,f+h,m+g,T+v).normalize(),s[2].setComponents(c+l,f+p,m+_,T+S).normalize(),s[3].setComponents(c-l,f-p,m-_,T-S).normalize(),n)s[4].setComponents(a,d,u,M).normalize(),s[5].setComponents(c-a,f-d,m-u,T-M).normalize();else if(s[4].setComponents(c-a,f-d,m-u,T-M).normalize(),e===ti)s[5].setComponents(c+a,f+d,m+u,T+M).normalize();else if(e===Ar)s[5].setComponents(a,d,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=wm.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new Jt,Sl=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bl=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ef=new Jt,Ph=new Io,sl=new mi,rl=new H,Lo=class extends Mn{constructor(t=new On,e=new bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Ef.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(Ef);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let u=c.getX(g);rl.fromBufferAttribute(p,u),Af(rl,u,a,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let g=d,_=f;g<_;g++)rl.fromBufferAttribute(p,g),Af(rl,g,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Af(i,t,e,n,s,r,o){let l=Ph.distanceSqToPoint(i);if(l<e){let a=new H;Ph.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var No=class extends en{constructor(t=[],e=Xs,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uo=class extends en{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends en{constructor(t,e,n=xi,s,r,o,l=Ie,a=Ie,c,h=ji,p=1){if(h!==ji&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fo=class extends gi{constructor(t,e=xi,n=Xs,s,r,o=Ie,l=Ie,a,c=ji){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oo=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nr=class i extends On{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],p=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(h,3)),this.setAttribute("uv",new An(p,2));function g(_,u,m,v,S,M,T,w,x,y,R){let E=M/x,C=T/y,D=M/2,N=T/2,P=w/2,U=x+1,B=y+1,z=0,et=0,k=new H;for(let Y=0;Y<B;Y++){let Q=Y*C-N;for(let ht=0;ht<U;ht++){let Tt=ht*E-D;k[_]=Tt*v,k[u]=Q*S,k[m]=P,c.push(k.x,k.y,k.z),k[_]=0,k[u]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),p.push(ht/x),p.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let Q=0;Q<x;Q++){let ht=d+Q+U*Y,Tt=d+Q+U*(Y+1),X=d+(Q+1)+U*(Y+1),gt=d+(Q+1)+U*Y;a.push(ht,Tt,gt),a.push(Tt,X,gt),et+=6}l.addGroup(f,et,R),f+=et,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wn=class i extends On{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,p=t/l,d=e/a,f=[],g=[],_=[],u=[];for(let m=0;m<h;m++){let v=m*d-o;for(let S=0;S<c;S++){let M=S*p-r;g.push(M,-v,0),_.push(0,0,1),u.push(S/l),u.push(1-m/a)}}for(let m=0;m<a;m++)for(let v=0;v<l;v++){let S=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),w=v+1+c*m;f.push(S,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new An(g,3)),this.setAttribute("normal",new An(_,3)),this.setAttribute("uv",new An(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rf(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Rf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var cn={clone:qs,merge:wn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ne=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ur=class extends ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ts=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bo=class extends Ci{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var wl=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,l=2*e-n;break;case Ch:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,a=2*n-e;break;case Ch:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,u=_*g,m=-d*u+2*d*_-d*g,v=(1+d)*u+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*u+(1.5+f)*_+.5*g,M=f*u-f*_;for(let T=0;T!==l;++T)r[T]=m*o[h+T]+v*o[c+T]+S*o[a+T]+M*o[p+T];return r}},Al=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*p+o[a+d]*h;return r}},Rl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends vs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-e)/(s-e),_=1-g;for(let u=0;u!==l;++u)r[u]=o[c+u]*_+o[a+u]*g;return r}let d=l*2,f=t-1;for(let g=0;g!==l;++g){let _=o[c+g],u=o[a+g],m=f*d+g*2,v=p[m],S=p[m+1],M=t*d+g*2,T=h[M],w=h[M+1],x=Cm(n,e,v,T,s);r[g]=_d(x,_,S,w,u)}return r}};function _d(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=_d(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Rm(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ol(t.settings)&&(n.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ol(this.settings)&&(Cf(this.settings.inTangents,t),Cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ol(this.settings)&&(Pf(this.settings.inTangents,t),Pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Ht("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Ht("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Hp(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let p=l*n,d=p-n,f=p+n;for(let g=0;g!==n;++g){let _=e[p+g];if(_!==e[d+g]||_!==e[f+g]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let p=l*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=vl;var ys=class extends Xn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=bo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="color";var Il=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Dl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-l,o,c,a);return r}},ko=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Xn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=bo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var Tr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(If(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!If(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function If(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Nl=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Nl,Ss=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},Ih=class extends Error{constructor(t,e){super(t),this.response=e}},Ul=class extends Ss{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Tr.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Zi[t]!==void 0){Zi[t].push({onLoad:e,onProgress:n,onError:s});return}Zi[t]=[],Zi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Bt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zi[t],p=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,u=new ReadableStream({start(m){v();function v(){p.read().then(({done:S,value:M})=>{if(S)m.close();else{_+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,x=h.length;w<x;w++){let y=h[w];y.onProgress&&y.onProgress(T)}m.enqueue(M),v()}},S=>{m.error(S)})}}});return new Response(u)}else throw new Ih(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let p=/charset="?([^;"\s]*)"?/i.exec(l),d=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Tr.add(`file:${t}`,c);let h=Zi[t];delete Zi[t];for(let p=0,d=h.length;p<d;p++){let f=h[p];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Zi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Zi[t];for(let p=0,d=h.length;p<d;p++){let f=h[p];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mr=new WeakMap,Fl=class extends Ss{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Tr.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let p=Mr.get(o);p===void 0&&(p=[],Mr.set(o,p)),p.push({onLoad:e,onError:s})}return o}let l=Rr("img");function a(){h(),e&&e(this);let p=Mr.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(t)}function c(p){h(),s&&s(p),Tr.remove(`image:${t}`);let d=Mr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(p)}Mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Tr.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var zo=class extends Ss{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new Vn,l=new Ul(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(t,function(a){let c;try{c=r.parse(a)}catch(h){s!==void 0?s(h):Ht(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new Vn;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Qn,t.wrapT=e.wrapT!==void 0?e.wrapT:Qn,t.magFilter=e.magFilter!==void 0?e.magFilter:ae,t.minFilter=e.minFilter!==void 0?e.minFilter:ae,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=ii),e.mipmapCount===1&&(t.minFilter=ae),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Ho=class extends Ss{constructor(t){super(t)}load(t,e,n,s){let r=new en,o=new Fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ks=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Th=new Jt,Df=new H,Lf=new H,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Df.setFromMatrixPosition(t.matrixWorld),e.position.copy(Df),Lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new H,ll=new Ai,Ti=new H,Vo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ll,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ll,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(al,ll,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ll,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new H,Nf=new It,Uf=new It,an=class extends Vo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Nf,Uf),e.subVectors(Uf,Nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dh=class extends Go{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Wo=class extends ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},es=class extends Vo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends Go{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Sr=-90,br=1,Ii=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Sr,br,t,e);s.layers=this.layers,this.add(s);let r=new an(Sr,br,t,e);r.layers=this.layers,this.add(r);let o=new an(Sr,br,t,e);o.layers=this.layers,this.add(o);let l=new an(Sr,br,t,e);l.layers=this.layers,this.add(l);let a=new an(Sr,br,t,e);a.layers=this.layers,this.add(a);let c=new an(Sr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ol=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Xo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Pm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Pm(){this._document.hidden===!1&&this.reset()}var su="\\[\\]\\.:\\/",Im=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Dm="[^"+su.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",ru),Nm=/(WCOD+)?/.source.replace("WCOD",Dm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Om=new RegExp("^"+Lm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],Nh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Nh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var Uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ou(i,t,e,n){let s=km(n);switch(e){case Yh:return i*t;case Wl:return i*t/s.components*s.byteLength;case Xl:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case ql:return i*t*2/s.components*s.byteLength;case $h:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case Yl:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(i,16)*Math.max(t,8)/4;case $l:case Jl:return Math.max(i,8)*Math.max(t,8)/2;case jl:case Ql:case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:case ra:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function km(i){switch(i){case bn:case Vh:return{byteLength:1,components:1};case zr:case Wh:case ee:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case xi:case Hl:case sn:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hm(i){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(a,d),i.bufferData(a,c,h),l.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,a,c){let h=a.array,p=a.updateRanges;if(i.bindBuffer(c,l),p.length===0)i.bufferSubData(c,0,h);else{p.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<p.length;f++){let g=p[d],_=p[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,p[d]=_)}p.length=d+1;for(let f=0,g=p.length;f<g;f++){let _=p[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(i.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$m=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,zg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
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
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,u1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,I1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform float backgroundBlurriness;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,Z1=`#define DISTANCE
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
}`,J1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,yx=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Gm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:$m,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:tg,iridescence_fragment:eg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:og,color_fragment:ag,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:_g,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Lg,envmap_vertex:bg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Eg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Dg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:kg,lights_fragment_begin:zg,lights_fragment_maps:Hg,lights_fragment_end:Gg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:$g,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Kg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:o1,normal_pars_fragment:a1,normal_pars_vertex:l1,normal_vertex:c1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:u1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:x1,project_vertex:_1,dithering_fragment:v1,dithering_pars_fragment:y1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:w1,shadowmap_vertex:T1,shadowmask_pars_fragment:E1,skinbase_vertex:A1,skinning_pars_vertex:R1,skinning_vertex:C1,skinnormal_vertex:P1,specularmap_fragment:I1,specularmap_pars_fragment:D1,tonemapping_fragment:L1,tonemapping_pars_fragment:N1,transmission_fragment:U1,transmission_pars_fragment:F1,uv_pars_fragment:O1,uv_pars_vertex:B1,uv_vertex:k1,worldpos_vertex:z1,background_vert:H1,background_frag:G1,backgroundCube_vert:V1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:$1,distance_vert:Z1,distance_frag:J1,equirect_vert:K1,equirect_frag:j1,linedashed_vert:Q1,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:fx,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:_x,sprite_vert:vx,sprite_frag:yx},vt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Li={basic:{uniforms:wn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:wn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:wn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:wn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:wn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:wn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:wn([vt.points,vt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:wn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:wn([vt.common,vt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:wn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:wn([vt.sprite,vt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:wn([vt.common,vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:wn([vt.lights,vt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Li.physical={uniforms:wn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Tc={r:0,b:0,g:0},Mx=new Jt,Gd=new Gt;Gd.set(-1,0,0,0,1,0,0,0,1);function Sx(i,t,e,n,s,r){let o=new Ut(0),l=s===!0?0:1,a,c,h=null,p=0,d=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=t.get(S,M)}return S}function g(v){let S=!1,M=f(v);M===null?u(o,l):M&&M.isColor&&(u(M,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){let M=f(S);M&&M.isCubeTexture?(c===void 0&&(c=new Le(new Nr(1,1,1),new ne({name:"BackgroundCubeMaterial",uniforms:qs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gd),c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==le,(h!==M||p!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(a===void 0&&(a=new Le(new Wn(2,2),new ne({name:"BackgroundMaterial",uniforms:qs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=M,a.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,a.material.toneMapped=Kt.getTransfer(M.colorSpace)!==le,M.matrixAutoUpdate===!0&&M.updateMatrix(),a.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,h=M,p=M.version,d=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))}function u(v,S){v.getRGB(Tc,iu(i)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),l=S,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(o,l)},render:g,addToRenderList:_,dispose:m}}function bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(C,D,N,P,U){let B=!1,z=p(C,P,N,D);r!==z&&(r=z,c(r.object)),B=f(C,P,N,U),B&&g(C,P,N,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(C,D,N,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function a(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function p(C,D,N,P){let U=P.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let z=C.isInstancedMesh===!0?C.id:0,et=B[z];et===void 0&&(et={},B[z]=et);let k=et[N.id];k===void 0&&(k={},et[N.id]=k);let Y=k[U];return Y===void 0&&(Y=d(a()),k[U]=Y),Y}function d(C){let D=[],N=[],P=[];for(let U=0;U<e;U++)D[U]=0,N[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,D,N,P){let U=r.attributes,B=D.attributes,z=0,et=N.getAttributes();for(let k in et)if(et[k].location>=0){let Q=U[k],ht=B[k];if(ht===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor)),Q===void 0||Q.attribute!==ht||ht&&Q.data!==ht.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(C,D,N,P){let U={},B=D.attributes,z=0,et=N.getAttributes();for(let k in et)if(et[k].location>=0){let Q=B[k];Q===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let ht={};ht.attribute=Q,Q&&Q.data&&(ht.data=Q.data),U[k]=ht,z++}r.attributes=U,r.attributesNum=z,r.index=P}function _(){let C=r.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function u(C){m(C,0)}function m(C,D){let N=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;N[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),U[C]!==D&&(i.vertexAttribDivisor(C,D),U[C]=D)}function v(){let C=r.newAttributes,D=r.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==C[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function S(C,D,N,P,U,B,z){z===!0?i.vertexAttribIPointer(C,D,N,U,B):i.vertexAttribPointer(C,D,N,P,U,B)}function M(C,D,N,P){_();let U=P.attributes,B=N.getAttributes(),z=D.defaultAttributeValues;for(let et in B){let k=B[et];if(k.location>=0){let Y=U[et];if(Y===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){let Q=Y.normalized,ht=Y.itemSize,Tt=t.get(Y);if(Tt===void 0)continue;let X=Tt.buffer,gt=Tt.type,bt=Tt.bytesPerElement,Ct=gt===i.INT||gt===i.UNSIGNED_INT||Y.gpuType===Hl;if(Y.isInterleavedBufferAttribute){let pt=Y.data,Ft=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ge=Y.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ot=0;Ot<k.locationSize;Ot++)m(k.location+Ot,pt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)u(k.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ot=0;Ot<k.locationSize;Ot++)S(k.location+Ot,ht/k.locationSize,gt,Q,Ft*bt,(ge+ht/k.locationSize*Ot)*bt,Ct)}else{if(Y.isInstancedBufferAttribute){for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt,Y.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<k.locationSize;pt++)u(k.location+pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pt=0;pt<k.locationSize;pt++)S(k.location+pt,ht/k.locationSize,gt,Q,ht*bt,ht/k.locationSize*pt*bt,Ct)}}else if(z!==void 0){let Q=z[et];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(k.location,Q);break;case 3:i.vertexAttrib3fv(k.location,Q);break;case 4:i.vertexAttrib4fv(k.location,Q);break;default:i.vertexAttrib1fv(k.location,Q)}}}}v()}function T(){R();for(let C in n){let D=n[C];for(let N in D){let P=D[N];for(let U in P){let B=P[U];for(let z in B)h(B[z].object),delete B[z];delete P[U]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let N in D){let P=D[N];for(let U in P){let B=P[U];for(let z in B)h(B[z].object),delete B[z];delete P[U]}}delete n[C.id]}function x(C){for(let D in n){let N=n[D];for(let P in N){let U=N[P];if(U[C.id]===void 0)continue;let B=U[C.id];for(let z in B)h(B[z].object),delete B[z];delete U[C.id]}}}function y(C){for(let D in n){let N=n[D],P=C.isInstancedMesh===!0?C.id:0,U=N[P];if(U!==void 0){for(let B in U){let z=U[B];for(let et in z)h(z[et].object),delete z[et];delete U[B]}delete N[P],Object.keys(N).length===0&&delete n[D]}}}function R(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:u,disableUnusedAttributes:v}}function wx(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Pn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let y=x===ee&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bn&&x!==sn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:w}}function Ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,l=new Gt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){let g=p.clippingPlanes,_=p.clipIntersection,u=p.clipShadows,m=i.get(p);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let v=r?0:n,S=v*4,M=m.clippingState||null;a.value=M,M=h(g,d,S,f);for(let T=0;T!==S;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,f,g){let _=p!==null?p.length:0,u=null;if(_!==0){if(u=a.value,g!==!0||u===null){let m=f+_*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(u===null||u.length<m)&&(u=new Float32Array(m));for(let S=0,M=f;S!==_;++S,M+=4)o.copy(p[S]).applyMatrix4(v,l),o.normal.toArray(u,M),u[M+3]=o.constant}a.value=u,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}var is=class extends pe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new ne({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:nn});r.uniforms.tEquirect.value=e;let o=new Le(s,r),l=e.minFilter;return e.minFilter===ii&&(e.minFilter=ae),new Ii(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yd=256,Ax=3,Rx=20,Vd=256,Wd=16,Cx=3,Px=new H,Ix=new Ut,Vr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ii(1,10,null),this._boxMesh=new Le(new Nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Px}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,g=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(Ix));let u=new Ii(n,s,h);return u.position.copy(l),u.update(a,t),a.autoClear=p,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yd,eu(t))}_fromTexture(t,e){t.mapping===Xs||t.mapping===Br?this._setSize(t.image.length===0?yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Md(t,!1,!1),n=Math.log2(t)-Ax;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xs||t.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dx(),this._integrationMaterial=Lx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wd);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Cx)r.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Vd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Md(i,t,e){return new is(i,{minFilter:ii,generateMipmaps:t,type:ee,colorSpace:Fs,depthBuffer:e})}function ha(i,t,e){return new ne({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Cn,blending:nn,depthTest:!1,depthWrite:!1})}function Dx(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Lx(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function Nx(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rx}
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
	`)}function Sd(){return ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bd(){return ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===kr||f===kl)if(t.has(d)){let g=t.get(d).texture;return l(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new is(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===kr||f===kl,_=f===Xs||f===Br;if(g||_){let u=e.get(d),m=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Vr(i)),u=g?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&a(v)?(n===null&&(n=new Vr(i)),u=g?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function l(d,f){return f===kr?d.mapping=Xs:f===kl&&(d.mapping=Br),d}function a(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yo("WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){a(g.target)}function a(g){g.index!==null&&t.remove(g.index);for(let u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let u in _)t.update(_[u],i.ARRAY_BUFFER)}function p(g){let _=g.index,u=g.attributes.position,m=0;if(u===void 0)return;let v=_!==null?_.array.length:u.array.length/3-1,S=u.count>=65535?Po:Co,M=new S(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,R=0;y<v;y+=3){let E=x[y+0],C=x[y+1],D=x[y+2];T[R++]=E,T[R++]=C,T[R++]=C,T[R++]=D,T[R++]=D,T[R++]=E}}else{m=u.version;for(let x=0,y=0;x<v;x+=3){let R=x+0,E=x+1,C=x+2;T[y++]=R,T[y++]=E,T[y++]=E,T[y++]=C,T[y++]=C,T[y++]=R}}M.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function d(g){let _=r.get(g);if(_){let u=g.index;u!==null&&_.version<u.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Bx(i,t,e){let n;function s(p){n=p}let r,o;function l(p){r=p.type,o=p.bytesPerElement}function a(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*o,f),e.update(d,n,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let _=0;for(let u=0;u<f;u++)_+=d[u];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zx(i,t,e){let n=new WeakMap,s=new De;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==p){let R=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=l.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*p),x=new To(w,M,T,p);x.type=sn,x.needsUpdate=!0;let y=S*4;for(let E=0;E<p;E++){let C=u[E],D=m[E],N=v[E],P=M*T*4*E;for(let U=0;U<C.count;U++){let B=U*y;f===!0&&(s.fromBufferAttribute(C,U),w[P+B+0]=s.x,w[P+B+1]=s.y,w[P+B+2]=s.z,w[P+B+3]=0),g===!0&&(s.fromBufferAttribute(D,U),w[P+B+4]=s.x,w[P+B+5]=s.y,w[P+B+6]=s.z,w[P+B+7]=0),_===!0&&(s.fromBufferAttribute(N,U),w[P+B+8]=s.x,w[P+B+9]=s.y,w[P+B+10]=s.z,w[P+B+11]=N.itemSize===4?s.w:1)}}d={count:p,texture:x,size:new It(M,T)},n.set(l,d),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var Gx={[$o]:"LINEAR_TONE_MAPPING",[Zo]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[Ws]:"AGX_TONE_MAPPING",[Qo]:"NEUTRAL_TONE_MAPPING",[jo]:"CUSTOM_TONE_MAPPING"};function Vx(i,t,e,n,s,r){let o=new pe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new On;h.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new An([0,2,0,0,2,0],2));let p=new Ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Le(h,p),f=new es(-1,1,1,-1,0,1),g=null,_=null,u=!1,m,v=null,S=[],M=!1;this.setSize=function(T,w){o.setSize(T,w),l!==null&&l.setSize(T,w),a!==null&&a.setSize(T,w);for(let x=0;x<S.length;x++){let y=S[x];y.setSize&&y.setSize(T,w)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;let w=o.width,x=o.height;S.length>0&&l===null&&(l=new pe(w,x,{type:ee,depthBuffer:!1,stencilBuffer:!1}),a=new pe(w,x,{type:ee,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new gi(w,x),r===!0&&(c.format=_i,c.type=ns)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<S.length;R++){let E=S[R];E.setSize&&E.setSize(w,x),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,w){if(u||T.toneMapping===Sn&&S.length===0)return!1;if(v=w,w!==null){let x=w.width,y=w.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return M===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=Sn,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=m,u=!0;let x=o,y=l;for(let R=0;R<S.length;R++){let E=S[R];E.enabled!==!1&&(E.render(T,y,x,w),E.needsSwap!==!1&&(x=y,y=y===l?a:l))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,p.defines={},Kt.getTransfer(g)===le&&(p.defines.SRGB_TRANSFER="");let R=Gx[_];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,f),v=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),h.dispose(),p.dispose()}}var Xd=new en,qd=new gi(1,1),Yd=new Fo(1),$d=new To,Zd=new Ri,Jd=new No,wd=[],Td=[],Ed=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rc(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),$e(e,n)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),$e(e,n)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),$e(e,n)}}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Cc(i){return i.version===0&&(i.compareFunction=Kh,i.needsUpdate=!0),i}function r_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(qd):r=Xd,e.setTexture2D(t||r,s)}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(Yd):r=Jd,e.setTextureCube(t||r,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$d,s)}function c_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return $x;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}function h_(i,t){i.uniform1fv(this.addr,t)}function u_(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function f_(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function d_(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function p_(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m_(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g_(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function x_(i,t){i.uniform1iv(this.addr,t)}function __(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function y_(i,t){i.uniform4iv(this.addr,t)}function M_(i,t){i.uniform1uiv(this.addr,t)}function S_(i,t){i.uniform2uiv(this.addr,t)}function b_(i,t){i.uniform3uiv(this.addr,t)}function w_(i,t){i.uniform4uiv(this.addr,t)}function T_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(qd):o=Xd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function E_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function A_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(Yd):o=Jd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function R_(i,t,e){let n=this.cache,s=t.length,r=Rc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$d,r[o])}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return S_;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c_(e.type)}},hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C_(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Cd(i,t){i.seq.push(t),i.map[t.id]=t}function P_(i,t,e){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),o=au.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Cd(e,c===void 0?new cu(l,i,t):new hu(l,i,t));break}else{let p=e.map[l];p===void 0&&(p=new uu(l),Cd(e,p)),e=p}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);P_(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I_=37297,D_=0;function L_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Id=new Gt;function N_(i){Kt._getMatrix(Id,Kt.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(t),l)}else return r}function U_(i,t){let e=N_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F_={[$o]:"Linear",[Zo]:"Reinhard",[Jo]:"Cineon",[Ko]:"ACESFilmic",[Ws]:"AgX",[Qo]:"Neutral",[jo]:"Custom"};function O_(i,t){let e=F_[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new H;function B_(){Kt.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function H_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function ca(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(G_,V_)}function V_(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(i){return i.replace(W_,X_)}function X_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var q_={[Hs]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Y_(i){return q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Br]:"ENVMAP_MODE_REFRACTION"};function Z_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[Hh]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function K_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J_[i.combine]||"ENVMAP_BLENDING_NONE"}function j_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=Y_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z_(e),p=K_(e),d=k_(e),f=z_(r),g=s.createProgram(),_,u,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),u.length>0&&(u+=`
`)):(_=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),u=[Fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?O_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,U_("linearToOutputTexel",e.outputColorSpace),B_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=fu(o),o=Ld(o,e),o=Nd(o,e),l=fu(l),l=Ld(l,e),l=Nd(l,e),o=Ud(o),l=Ud(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=m+_+o,S=m+u+l,M=Pd(s,s.VERTEX_SHADER,v),T=Pd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(T)||"",P=C.trim(),U=D.trim(),B=N.trim(),z=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let k=Dd(s,M,"vertex"),Y=Dd(s,T,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+k+`
`+Y)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(U===""||B==="")&&(et=!1);et&&(E.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:_},fragmentShader:{log:B,prefix:u}})}s.deleteShader(M),s.deleteShader(T),x=new Gr(s,g),y=H_(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,I_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var Q_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function tv(i){return i===ws||i===ra||i===oa}function ev(i,t,e,n,s,r){let o=new Ao,l=new du,a=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return a.add(x),x===0?"uv":`uv${x}`}function g(x,y,R,E,C,D){let N=E.fog,P=C.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,B),et=d[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=Y!==void 0?Y.length:0,ht=0;P.morphAttributes.position!==void 0&&(ht=1),P.morphAttributes.normal!==void 0&&(ht=2),P.morphAttributes.color!==void 0&&(ht=3);let Tt,X,gt,bt;if(et){let yt=Li[et];Tt=yt.vertexShader,X=yt.fragmentShader}else{Tt=x.vertexShader,X=x.fragmentShader;let yt=l.getVertexShaderStage(x),xe=l.getFragmentShaderStage(x);l.update(x,yt,xe),gt=yt.id,bt=xe.id}let Ct=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,Ot=!!x.map,se=!!x.matcap,fe=!!z,$t=fe&&z.isPMREMTexture===!0,Ge=!!x.aoMap,Ue=!!x.lightMap,Ke=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Fn=!!x.displacementMap,Oe=!!x.emissiveMap,fn=!!x.metalnessMap,dn=!!x.roughnessMap,pn=x.anisotropy>0,O=x.clearcoat>0,mn=x.diffuseRoughness>0,_e=x.dispersion>0,ve=x.retroreflectivity>0,ut=x.iridescence>0,Ae=x.sheen>0,Dt=x.transmission>0,zt=pn&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,b=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,nt=mn&&!!x.diffuseRoughnessMap,tt=ut&&!!x.iridescenceMap,rt=ut&&!!x.iridescenceThicknessMap,lt=Ae&&!!x.sheenColorMap,$=Ae&&!!x.sheenRoughnessMap,K=!!x.specularMap,ot=!!x.specularColorMap,L=!!x.specularIntensityMap,j=Dt&&!!x.transmissionMap,Z=Dt&&!!x.thicknessMap,dt=!!x.gradientMap,at=!!x.alphaMap,ft=x.alphaTest>0,Lt=!!x.alphaHash,Zt=!!x.extensions,st=Sn;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=i.toneMapping);let Nt=$t?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:X,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:se,envMap:fe,envMapMode:fe&&z.mapping,envMapPMREM:$t,envMapMaxLod:$t?Nt.length-1:null,envMapSize:$t?Nt[0].width:null,aoMap:Ge,lightMap:Ue,bumpMap:Ke,normalMap:Me,displacementMap:Fn,emissiveMap:Oe,normalMapObjectSpace:Me&&x.normalMapType===id,normalMapTangentSpace:Me&&x.normalMapType===aa,packedNormalMap:Me&&x.normalMapType===aa&&tv(x.normalMap.format),metalnessMap:fn,roughnessMap:dn,anisotropy:pn,anisotropyMap:zt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:mn,diffuseRoughnessMap:nt,dispersion:_e,retroreflection:ve,iridescence:ut,iridescenceMap:tt,iridescenceThicknessMap:rt,sheen:Ae,sheenColorMap:lt,sheenRoughnessMap:$,specularMap:K,specularColorMap:ot,specularIntensityMap:L,transmission:Dt,transmissionMap:j,thicknessMap:Z,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Or&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:ft,alphaHash:Lt,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:Ge&&f(x.aoMap.channel),lightMapUv:Ue&&f(x.lightMap.channel),bumpMapUv:Ke&&f(x.bumpMap.channel),normalMapUv:Me&&f(x.normalMap.channel),displacementMapUv:Fn&&f(x.displacementMap.channel),emissiveMapUv:Oe&&f(x.emissiveMap.channel),metalnessMapUv:fn&&f(x.metalnessMap.channel),roughnessMapUv:dn&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ot&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:j&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:at&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Me||pn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ot||at),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ht,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qn,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=a.has(1),Yt.vertexUv2s=a.has(2),Yt.vertexUv3s=a.has(3),a.clear(),Yt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)y.push(R),y.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(u(y,x),m(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function u(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=d[x.type],R;if(y){let E=Li[y];R=cn.clone(E.uniforms)}else R=x.uniforms;return R}function S(x,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new j_(i,y,x,s),c.push(R),h.set(y,R)),R}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function nv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,g,_,u,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:u,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=u,v.group=m),t++,v}function a(d,f,g,_,u,m,v){v.reversedDepth===!0&&(u=-u);let S=l(d,f,g,_,u,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(d,f,g,_,u,m){let v=l(d,f,g,_,u,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||iv),n.length>1&&n.sort(f||Od),s.length>1&&s.sort(f||Od)}function p(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:p,sort:h}}function sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bd,i.set(n,[o])):s>=r.length?(o=new Bd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ut};break;case"SpotLight":e={position:new H,direction:new H,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var av=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){let t=new rv,e=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Jt,o=new Jt;function l(c){let h=0,p=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,_=0,u=0,m=0,v=0,S=0,M=0,T=0,w=0,x=0,y=0,R=0,E=0;c.sort(lv);for(let D=0,N=c.length;D<N;D++){let P=c[D],U=P.color,B=P.intensity,z=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ws?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*B,p+=U.g*B,d+=U.b*B;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],B);E++}else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=et;let ht=Y.getViewportCount();for(let Tt=0;Tt<ht;Tt++)n.sunShadowMatrix[_+Tt]=Y.getMatrix(Tt),n.sunShadowCascade[_+Tt]=Y._cascadeData[Tt];_+=ht,g++}n.sun[f]=k,f++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=et,n.directionalShadowMatrix[u]=P.shadow.matrix,T++}n.directional[u]=k,u++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(B),k.distance=z,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[v]=k;let Y=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,Y.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=Y.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=et,x++}v++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(U).multiplyScalar(B),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=k,S++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let Y=P.shadow,Q=e.get(P);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=k,m++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(B),k.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[M]=k,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==u||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=u,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,C.sunLength=f,C.directionalLength=u,C.pointLength=m,C.spotLength=v,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=E,n.version=av++)}function a(c,h){let p=0,d=0,f=0,g=0,_=0,u=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let T=n.hemi[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}}}return{setup:l,setupView:a,state:n}}function kd(i){let t=new cv(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function l(p){n.push(p)}function a(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function hv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new kd(i),t.set(s,[l])):r>=o.length?(l=new kd(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,dv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],pv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],zd=new Jt,la=new H,lu=new H;function mv(i,t,e){let n=new Pi,s=new It,r=new It,o=new De,l=new wl,a=new Tl,c={},h=e.maxTextureSize,p={[bs]:Cn,[Cn]:bs,[qn]:qn},d=new ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new On;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Le(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let m=this.type;this.render=function(w,x,y){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===Bf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(nn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=w.length;P<U;P++){let B=w[P],z=B.shadow;if(z===void 0){Bt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fr){if(B.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new pe(s.x,s.y,{format:ws,type:ee,minFilter:ae,magFilter:ae,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new gi(s.x,s.y,sn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=ji,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ie,z.map.depthTexture.magFilter=Ie}else B.isPointLight?(z.map=new is(s.x),z.map.depthTexture=new Fo(s.x,xi)):(z.map=new pe(s.x,s.y),z.map.depthTexture=new gi(s.x,s.y,xi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=ji,this.type===Hs?(z.map.depthTexture.compareFunction=k?Jh:Zh,z.map.depthTexture.minFilter=ae,z.map.depthTexture.magFilter=ae):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ie,z.map.depthTexture.magFilter=Ie);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,y);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let ht=0;ht<Y;ht++){let Tt=z.getCamera(ht);if(B.isPointLight){let X=z.camera,gt=z.matrix,bt=B.distance||X.far;bt!==X.far&&(X.far=bt,X.updateProjectionMatrix()),la.setFromMatrixPosition(B.matrixWorld),X.position.copy(la),lu.copy(X.position),lu.add(dv[ht]),X.up.copy(pv[ht]),X.lookAt(lu),X.updateMatrixWorld(),gt.makeTranslation(-la.x,-la.y,-la.z),zd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(zd,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(z.map),i.clear());let X=z.getViewport(ht);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(o)}n=z.getFrustum(ht),M(x,y,Tt,B,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Fr&&v(z,y),z.needsUpdate=!1}m=this.type,u.needsUpdate=!1,i.setRenderTarget(R,E,C)};function v(w,x){let y=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new pe(s.x,s.y,{format:ws,type:ee}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function S(w,x,y,R){let E=null,C=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=y.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,N=x.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let U=P[N];U===void 0&&(U=E.clone(),P[N]=U,x.addEventListener("dispose",T)),E=U}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Fr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:p[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=y}return E}function M(w,x,y,R,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Fr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let P=t.update(w),U=w.material;if(Array.isArray(U)){let B=P.groups;for(let z=0,et=B.length;z<et;z++){let k=B[z],Y=U[k.materialIndex];if(Y&&Y.visible){let Q=S(w,Y,R,C);w.onBeforeShadow(i,w,x,y,P,Q,k),i.renderBufferDirect(y,null,P,Q,w,k),w.onAfterShadow(i,w,x,y,P,Q,k)}}}else if(U.visible){let B=S(w,U,R,C);w.onBeforeShadow(i,w,x,y,P,B,null),i.renderBufferDirect(y,null,P,B,w,null),w.onAfterShadow(i,w,x,y,P,B,null)}}let N=w.children;for(let P=0,U=N.length;P<U;P++)M(N[P],x,y,R,E,C)}function T(w){w.target.removeEventListener("dispose",T);for(let y in c){let R=c[y],E=w.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function gv(i,t){function e(){let L=!1,j=new De,Z=null,dt=new De(0,0,0,0);return{setMask:function(at){Z!==at&&!L&&(i.colorMask(at,at,at,at),Z=at)},setLocked:function(at){L=at},setClear:function(at,ft,Lt,Zt,st){st===!0&&(at*=Zt,ft*=Zt,Lt*=Zt),j.set(at,ft,Lt,Zt),dt.equals(j)===!1&&(i.clearColor(at,ft,Lt,Zt),dt.copy(j))},reset:function(){L=!1,Z=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,Z=null,dt=null,at=null;return{setReversed:function(ft){if(j!==ft){let Lt=t.get("EXT_clip_control");ft?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),j=ft;let Zt=at;at=null,this.setClear(Zt)}},getReversed:function(){return j},setTest:function(ft){ft?pt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!L&&(i.depthMask(ft),Z=ft)},setFunc:function(ft){if(j&&(ft=pd[ft]),dt!==ft){switch(ft){case ul:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ft}},setLocked:function(ft){L=ft},setClear:function(ft){at!==ft&&(at=ft,j&&(ft=1-ft),i.clearDepth(ft))},reset:function(){L=!1,Z=null,dt=null,at=null,j=!1}}}function s(){let L=!1,j=null,Z=null,dt=null,at=null,ft=null,Lt=null,Zt=null,st=null;return{setTest:function(Nt){L||(Nt?pt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Nt){j!==Nt&&!L&&(i.stencilMask(Nt),j=Nt)},setFunc:function(Nt,Yt,yt){(Z!==Nt||dt!==Yt||at!==yt)&&(i.stencilFunc(Nt,Yt,yt),Z=Nt,dt=Yt,at=yt)},setOp:function(Nt,Yt,yt){(ft!==Nt||Lt!==Yt||Zt!==yt)&&(i.stencilOp(Nt,Yt,yt),ft=Nt,Lt=Yt,Zt=yt)},setLocked:function(Nt){L=Nt},setClear:function(Nt){st!==Nt&&(i.clearStencil(Nt),st=Nt)},reset:function(){L=!1,j=null,Z=null,dt=null,at=null,ft=null,Lt=null,Zt=null,st=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},p={},d={},f=new WeakMap,g=[],_=null,u=!1,m=null,v=null,S=null,M=null,T=null,w=null,x=null,y=new Ut(0,0,0),R=0,E=!1,C=null,D=null,N=null,P=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,et=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=et>=2);let Y=null,Q={},ht=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),X=new De().fromArray(ht),gt=new De().fromArray(Tt);function bt(L,j,Z,dt){let at=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<Z;Lt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(j+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ft}let Ct={};Ct[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Er),Ke(!1),Me(Fh),pt(i.CULL_FACE),Ge(nn);function pt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ft(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function ge(L,j){return d[L]!==j?(i.bindFramebuffer(L,j),d[L]=j,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=j),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Ot(L,j){let Z=g,dt=!1;if(L){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));let at=L.textures;if(Z.length!==at.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Lt=at.length;ft<Lt;ft++)Z[ft]=i.COLOR_ATTACHMENT0+ft;Z.length=at.length,dt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,dt=!0);dt&&i.drawBuffers(Z)}function se(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let fe={[ni]:i.FUNC_ADD,[kf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};fe[Hf]=i.MIN,fe[Gf]=i.MAX;let $t={[Vs]:i.ZERO,[Vf]:i.ONE,[Wf]:i.SRC_COLOR,[kh]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Yo]:i.DST_COLOR,[qo]:i.DST_ALPHA,[Xf]:i.ONE_MINUS_SRC_COLOR,[zh]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Zf]:i.CONSTANT_COLOR,[Jf]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(L,j,Z,dt,at,ft,Lt,Zt,st,Nt){if(L===nn){u===!0&&(Ft(i.BLEND),u=!1);return}if(u===!1&&(pt(i.BLEND),u=!0),L!==Bl){if(L!==m||Nt!==E){if((v!==ni||T!==ni)&&(i.blendEquation(i.FUNC_ADD),v=ni,T=ni),Nt)switch(L){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",L);break}else switch(L){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oh:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",L);break}S=null,M=null,w=null,x=null,y.set(0,0,0),R=0,m=L,E=Nt}return}at=at||j,ft=ft||Z,Lt=Lt||dt,(j!==v||at!==T)&&(i.blendEquationSeparate(fe[j],fe[at]),v=j,T=at),(Z!==S||dt!==M||ft!==w||Lt!==x)&&(i.blendFuncSeparate($t[Z],$t[dt],$t[ft],$t[Lt]),S=Z,M=dt,w=ft,x=Lt),(Zt.equals(y)===!1||st!==R)&&(i.blendColor(Zt.r,Zt.g,Zt.b,st),y.copy(Zt),R=st),m=L,E=!1}function Ue(L,j){L.side===qn?Ft(i.CULL_FACE):pt(i.CULL_FACE);let Z=L.side===Cn;j&&(Z=!Z),Ke(Z),L.blending===Or&&L.transparent===!1?Ge(nn):Ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;l.setTest(dt),dt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function Me(L){L!==Ff?(pt(i.CULL_FACE),L!==D&&(L===Fh?i.cullFace(i.BACK):L===Of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),D=L}function Fn(L){L!==N&&(z&&i.lineWidth(L),N=L)}function Oe(L,j,Z){L?(pt(i.POLYGON_OFFSET_FILL),(P!==j||U!==Z)&&(P=j,U=Z,o.getReversed()&&(j=-j,Z=-Z),i.polygonOffset(j,Z))):Ft(i.POLYGON_OFFSET_FILL)}function fn(L){L?pt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function dn(L){L===void 0&&(L=i.TEXTURE0+B-1),Y!==L&&(i.activeTexture(L),Y=L)}function pn(L,j,Z){Z===void 0&&(Y===null?Z=i.TEXTURE0+B-1:Z=Y);let dt=Q[Z];dt===void 0&&(dt={type:void 0,texture:void 0},Q[Z]=dt),(dt.type!==L||dt.texture!==j)&&(Y!==Z&&(i.activeTexture(Z),Y=Z),i.bindTexture(L,j||Ct[L]),dt.type=L,dt.texture=j)}function O(){let L=Q[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function mn(){try{i.compressedTexImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function ve(){try{i.texSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function ut(){try{i.texSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function zt(){try{i.texStorage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function I(){try{i.texStorage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){Ht("WebGLState:",L)}}function G(){try{i.texImage3D(...arguments)}catch(L){Ht("WebGLState:",L)}}function nt(L){return p[L]!==void 0?p[L]:i.getParameter(L)}function tt(L,j){p[L]!==j&&(i.pixelStorei(L,j),p[L]=j)}function rt(L){X.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),X.copy(L))}function lt(L){gt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),gt.copy(L))}function $(L,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let dt=Z.get(L);dt===void 0&&(dt=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,dt,dt),Z.set(L,dt))}function K(L,j,Z){let at=c.get(j).get(L);a[at]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,Z),a[at]=Z)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,Q={},d={},a={},f=new WeakMap,g=[],_=null,u=!1,m=null,v=null,S=null,M=null,T=null,w=null,x=null,y=new Ut(0,0,0),R=0,E=!1,C=null,D=null,N=null,P=null,U=null,X.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:pt,disable:Ft,bindFramebuffer:ge,drawBuffers:Ot,useProgram:se,setBlending:Ge,setMaterial:Ue,setFlipSided:Ke,setCullFace:Me,setLineWidth:Fn,setPolygonOffset:Oe,setScissorTest:fn,activeTexture:dn,bindTexture:pn,unbindTexture:O,compressedTexImage2D:mn,compressedTexImage3D:_e,texImage2D:b,texImage3D:G,pixelStorei:tt,getParameter:nt,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:zt,texStorage3D:I,texSubImage2D:ve,texSubImage3D:ut,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Dt,scissor:rt,viewport:lt,reset:ot}}function xv(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,p=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(I=>g.delete(I)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return u?new OffscreenCanvas(I,b):Rr("canvas")}function v(I,b,G){let nt=1,tt=zt(I);if((tt.width>G||tt.height>G)&&(nt=G/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let rt=Math.floor(nt*tt.width),lt=Math.floor(nt*tt.height);d===void 0&&(d=m(rt,lt));let $=b?m(rt,lt):d;return $.width=rt,$.height=lt,$.getContext("2d").drawImage(I,0,0,rt,lt),Bt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+rt+"x"+lt+")."),$}else return"data"in I&&Bt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function S(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,b,G,nt,tt,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let lt;nt&&(lt=t.get("EXT_texture_norm16"),lt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),G===i.SHORT&&lt&&($=lt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),b===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),G===i.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),G===i.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let K=rt?wo:Kt.getTransfer(tt);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=K===le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),G===i.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(I,b){let G;return I?b===null||b===xi||b===ns?G=i.DEPTH24_STENCIL8:b===sn?G=i.DEPTH32F_STENCIL8:b===zr&&(G=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xi||b===ns?G=i.DEPTH_COMPONENT24:b===sn?G=i.DEPTH_COMPONENT32F:b===zr&&(G=i.DEPTH_COMPONENT16),G}function y(I,b){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ie&&I.minFilter!==ae?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){let b=new WeakRef(I);n.get(I).__ref=b,g.add(b),_.register(I,b,b)}function E(I){let b=n.get(I).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function C(I){N(I.target)}function D(I){P(I.target)}function N(I){I.removeEventListener("dispose",C),E(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function P(I){I.removeEventListener("dispose",D),E(I),et(I)}function U(){for(let I of g){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):N(b))}g.clear(),p.clear()}function B(I){let b=n.get(I);if(b.__webglInit===void 0)return;let G=I.source,nt=f.get(G);if(nt){let tt=nt[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(I),Object.keys(nt).length===0&&f.delete(G)}n.remove(I)}function z(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let G=I.source,nt=f.get(G);delete nt[b.__cacheKey],o.memory.textures--}function et(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&N(G),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let rt=0;rt<b.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=I.textures;for(let tt=0,rt=nt.length;tt<rt;tt++){let lt=n.get(nt[tt]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(nt[tt])}n.remove(I)}let k=0;function Y(){k=0}function Q(){return k}function ht(I){k=I}function Tt(){let I=k;return I>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function X(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function gt(I,b){let G=n.get(I);if(I.isVideoTexture&&Ae(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let nt=I.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(G,I,b);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function bt(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ue(G,I,b);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function Ct(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ue(G,I,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function pt(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Ke(G,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Ft={[Rn]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},ge={[Ie]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[ae]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Ot={[rd]:i.NEVER,[Kh]:i.ALWAYS,[od]:i.LESS,[Zh]:i.LEQUAL,[ad]:i.EQUAL,[Jh]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function se(I,b){if(b.type===sn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ae||b.magFilter===zl||b.magFilter===ta||b.magFilter===ii||b.minFilter===ae||b.minFilter===zl||b.minFilter===ta||b.minFilter===ii)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ft[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ft[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ft[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ge[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ge[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ie||b.minFilter!==ta&&b.minFilter!==ii||b.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function fe(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",C),R(b));let nt=b.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let rt=X(b);if(rt!==I.__cacheKey){tt[rt]===void 0&&(tt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[rt].usedTimes++;let lt=tt[I.__cacheKey];lt!==void 0&&(tt[I.__cacheKey].usedTimes--,lt.usedTimes===0&&z(b)),I.__cacheKey=rt,I.__webglTexture=tt[rt].texture}return G}function $t(I,b,G){return Math.floor(Math.floor(I/G)/b)}function Ge(I,b,G,nt){let rt=I.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,nt,b.data);else{rt.sort((L,j)=>L.start-j.start);let lt=0;for(let L=1;L<rt.length;L++){let j=rt[lt],Z=rt[L],dt=j.start+j.count,at=$t(Z.start,b.width,4),ft=$t(j.start,b.width,4);Z.start<=dt+1&&at===ft&&$t(Z.start+Z.count-1,b.width,4)===at?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++lt,rt[lt]=Z)}rt.length=lt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,j=rt.length;L<j;L++){let Z=rt[L],dt=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),ft=dt%b.width,Lt=Math.floor(dt/b.width),Zt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Lt,Zt,st,G,nt,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Ue(I,b,G){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=fe(I,b),rt=b.source;e.bindTexture(nt,I.__webglTexture,i.TEXTURE0+G);let lt=n.get(rt);if(rt.version!==lt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Nt=b.colorSpace===vi?null:Kt.getPrimaries(b.colorSpace),Yt=b.colorSpace===vi||st===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let K=v(b.image,!1,s.maxTextureSize);K=Dt(b,K);let ot=r.convert(b.format,b.colorSpace),L=r.convert(b.type),j=w(b.internalFormat,ot,L,b.normalized,b.colorSpace,b.isVideoTexture);se(nt,b);let Z,dt=b.mipmaps,at=b.isVideoTexture!==!0,ft=lt.__version===void 0||tt===!0,Lt=rt.dataReady,Zt=y(b,K);if(b.isDepthTexture)j=x(b.format===_i,b.type),ft&&(at?e.texStorage2D(i.TEXTURE_2D,1,j,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,ot,L,null));else if(b.isDataTexture)if(dt.length>0){at&&ft&&e.texStorage2D(i.TEXTURE_2D,Zt,j,dt[0].width,dt[0].height);for(let st=0,Nt=dt.length;st<Nt;st++)Z=dt[st],at?Lt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ot,L,Z.data):e.texImage2D(i.TEXTURE_2D,st,j,Z.width,Z.height,0,ot,L,Z.data);b.generateMipmaps=!1}else at?(ft&&e.texStorage2D(i.TEXTURE_2D,Zt,j,K.width,K.height),Lt&&Ge(b,K,ot,L)):e.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,ot,L,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,j,dt[0].width,dt[0].height,K.depth);for(let st=0,Nt=dt.length;st<Nt;st++)if(Z=dt[st],b.format!==Pn)if(ot!==null)if(at){if(Lt)if(b.layerUpdates.size>0){let Yt=ou(Z.width,Z.height,b.format,b.type);for(let yt of b.layerUpdates){let xe=Z.data.subarray(yt*Yt/Z.data.BYTES_PER_ELEMENT,(yt+1)*Yt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,Z.width,Z.height,1,ot,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,ot,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Z.width,Z.height,K.depth,ot,L,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,j,Z.width,Z.height,K.depth,0,ot,L,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{at&&ft&&e.texStorage2D(i.TEXTURE_2D,Zt,j,dt[0].width,dt[0].height);for(let st=0,Nt=dt.length;st<Nt;st++)Z=dt[st],b.format!==Pn?ot!==null?at?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ot,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,st,j,Z.width,Z.height,0,Z.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Lt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Z.width,Z.height,ot,L,Z.data):e.texImage2D(i.TEXTURE_2D,st,j,Z.width,Z.height,0,ot,L,Z.data)}else if(b.isDataArrayTexture)if(at){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,j,K.width,K.height,K.depth),Lt)if(b.layerUpdates.size>0){let st=ou(K.width,K.height,b.format,b.type);for(let Nt of b.layerUpdates){let Yt=K.data.subarray(Nt*st/K.data.BYTES_PER_ELEMENT,(Nt+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,K.width,K.height,1,ot,L,Yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,L,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ot,L,K.data);else if(b.isData3DTexture)at?(ft&&e.texStorage3D(i.TEXTURE_3D,Zt,j,K.width,K.height,K.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,L,K.data)):e.texImage3D(i.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ot,L,K.data);else if(b.isFramebufferTexture){if(ft)if(at)e.texStorage2D(i.TEXTURE_2D,Zt,j,K.width,K.height);else{let st=K.width,Nt=K.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,j,st,Nt,0,ot,L,null),st>>=1,Nt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),p.add(b),st.onpaint=Nt=>{let Yt=Nt.changedElements;for(let yt of p)Yt.includes(yt.image)&&(yt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Yt=i.RGBA,yt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,yt,xe,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(at&&ft){let st=zt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,j,st.width,st.height)}for(let st=0,Nt=dt.length;st<Nt;st++)Z=dt[st],at?Lt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ot,L,Z):e.texImage2D(i.TEXTURE_2D,st,j,ot,L,Z);b.generateMipmaps=!1}else if(at){if(ft){let st=zt(K);e.texStorage2D(i.TEXTURE_2D,Zt,j,st.width,st.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,L,K)}else e.texImage2D(i.TEXTURE_2D,0,j,ot,L,K);S(b)&&b.mipmapsAutoUpdate===!0&&M(nt),lt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ke(I,b,G){if(b.image.length!==6)return;let nt=fe(I,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let rt=n.get(tt);if(tt.version!==rt.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let lt=Kt.getPrimaries(Kt.workingColorSpace),$=b.colorSpace===vi?null:Kt.getPrimaries(b.colorSpace),K=b.colorSpace===vi||lt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,j=[];for(let yt=0;yt<6;yt++)!ot&&!L?j[yt]=v(b.image[yt],!0,s.maxCubemapSize):j[yt]=L?b.image[yt].image:b.image[yt],j[yt]=Dt(b,j[yt]);let Z=j[0],dt=r.convert(b.format,b.colorSpace),at=r.convert(b.type),ft=w(b.internalFormat,dt,at,b.normalized,b.colorSpace),Lt=b.isVideoTexture!==!0,Zt=rt.__version===void 0||nt===!0,st=tt.dataReady,Nt=y(b,Z);se(i.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(ft=x(b.format===_i,b.type),Zt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,Z.width,Z.height,0,dt,at,null)}else if(ot){Lt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ft,Z.width,Z.height);for(let yt=0;yt<6;yt++){Yt=j[yt].mipmaps;for(let xe=0;xe<Yt.length;xe++){let je=Yt[xe];b.format!==Pn?dt!==null?Lt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,0,0,je.width,je.height,dt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,ft,je.width,je.height,0,je.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,0,0,je.width,je.height,dt,at,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe,ft,je.width,je.height,0,dt,at,je.data)}}}else{if(Yt=b.mipmaps,Lt&&Zt){Yt.length>0&&Nt++;let yt=zt(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ft,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(L){Lt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,j[yt].width,j[yt].height,dt,at,j[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,j[yt].width,j[yt].height,0,dt,at,j[yt].data);for(let xe=0;xe<Yt.length;xe++){let us=Yt[xe].image[yt].image;Lt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,0,0,us.width,us.height,dt,at,us.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,ft,us.width,us.height,0,dt,at,us.data)}}else{Lt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,dt,at,j[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ft,dt,at,j[yt]);for(let xe=0;xe<Yt.length;xe++){let je=Yt[xe];Lt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,0,0,dt,at,je.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xe+1,ft,dt,at,je.image[yt])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),rt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Me(I,b,G,nt,tt,rt){let lt=r.convert(G.format,G.colorSpace),$=r.convert(G.type),K=w(G.internalFormat,lt,$,G.normalized,G.colorSpace),ot=n.get(b),L=n.get(G);if(L.__renderTarget=b,!ot.__hasExternalTextures){let j=Math.max(1,b.width>>rt),Z=Math.max(1,b.height>>rt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,rt,K,j,Z,b.depth,0,lt,$,null):e.texImage2D(tt,rt,K,j,Z,0,lt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ut(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,L.__webglTexture,0,ve(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,L.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let nt=b.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,rt=x(b.stencilBuffer,tt),lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),rt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),rt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,rt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,I)}else{let nt=b.textures;for(let tt=0;tt<nt.length;tt++){let rt=nt[tt],lt=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),K=w(rt.internalFormat,lt,$,rt.normalized,rt.colorSpace);ut(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(b),K,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(I,b,G){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let rt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||rt.width!==b.width||rt.height!==b.height)&&(rt.width=b.width,rt.height=b.height,b.depthTexture.needsUpdate=!0),nt?pt(b.depthTexture,0):gt(b.depthTexture,0);let lt=tt.__webglTexture,$=ve(b),K=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ot=b.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ji)ut(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,K,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ot,K,lt,0);else if(b.depthTexture.format===_i)ut(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,K,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ot,K,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(I){let b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let nt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=nt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Oe(b.__webglFramebuffer[nt],I,nt);else I.texture.mipmaps.length>0?Oe(b.__webglFramebuffer[0],I,0):Oe(b.__webglFramebuffer,I,0);else if(G){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),Fn(b.__webglDepthbuffer[nt],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fn(b.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(I,b,G){let nt=n.get(I);b!==void 0&&Me(nt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&fn(I)}function pn(I){let b=I.texture,G=n.get(I),nt=n.get(b);I.addEventListener("dispose",D),R(I);let tt=I.textures,rt=I.isWebGLCubeRenderTarget===!0,lt=tt.length>1;if(lt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,o.memory.textures++),rt){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let K=0;K<b.mipmaps.length;K++)G.__webglFramebuffer[$][K]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(lt)for(let $=0,K=tt.length;$<K;$++){let ot=n.get(tt[$]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ut(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let K=tt[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ot=r.convert(K.format,K.colorSpace),L=r.convert(K.type),j=w(K.internalFormat,ot,L,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=ve(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,j,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),se(i.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Me(G.__webglFramebuffer[$][K],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else Me(G.__webglFramebuffer[$],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let $=0,K=tt.length;$<K;$++){let ot=tt[$],L=n.get(ot),j=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,L.__webglTexture),se(j,ot),Me(G.__webglFramebuffer,I,ot,i.COLOR_ATTACHMENT0+$,j,0),S(ot)&&M(j)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),se($,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Me(G.__webglFramebuffer[K],I,b,i.COLOR_ATTACHMENT0,$,K);else Me(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,$,0);S(b)?M($):b.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&fn(I)}function O(I){let b=I.textures;for(let G=0,nt=b.length;G<nt;G++){let tt=b[G];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let rt=T(I),lt=n.get(tt).__webglTexture;e.bindTexture(rt,lt),M(rt),e.unbindTexture()}}}let mn=[];function _e(I){if(I.samples>0){if(ut(I)===!1){let b=I.textures,G=I.width,nt=I.height,tt=i.COLOR_BUFFER_BIT,rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(I),$=b.length>1;if($)for(let ot=0;ot<b.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ot=0;ot<b.length;ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let L=n.get(b[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,G,nt,0,0,G,nt,tt,i.NEAREST),a===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+ot),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&mn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ot=0;ot<b.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,lt.__webglColorRenderbuffer[ot]);let L=n.get(b[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&a){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function ut(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ae(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Dt(I,b){let G=I.colorSpace,nt=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Fs&&G!==vi&&(Kt.getTransfer(G)===le?(nt!==Pn||tt!==bn)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",G)),b}function zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=ht,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=Ct,this.setTextureCube=pt,this.rebindTextures=dn,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ut,this.dispose=U}function _v(i,t){function e(n,s=vi){let r,o=Kt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===ee)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Pn)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Zl||n===Jl||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Ql||n===tc||n===ec||n===nc||n===ra||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Ql)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===oa||n===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ne({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,p=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",u=new mu,m={},v=e.getContextAttributes(),S=null,M=null,T=[],w=[],x=new It,y=null,R=null,E=new an;E.viewport=new De;let C=new an;C.viewport=new De;let D=[E,C],N=new Ol,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let gt=T[X];return gt===void 0&&(gt=new Dr,T[X]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(X){let gt=T[X];return gt===void 0&&(gt=new Dr,T[X]=gt),gt.getGripSpace()},this.getHand=function(X){let gt=T[X];return gt===void 0&&(gt=new Dr,T[X]=gt),gt.getHandSpace()};function B(X){let gt=w.indexOf(X.inputSource);if(gt===-1)return;let bt=T[gt];bt!==void 0&&(bt.update(X.inputSource,X.frame,c||o),bt.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",et);for(let X=0;X<T.length;X++){let gt=w[X];gt!==null&&(w[X]=null,T[X].disconnect(gt))}P=null,U=null,u.reset();for(let X in m)delete m[X];if(t.setRenderTarget(S),f=null,d=null,p=null,s=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ct=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?_i:ji,Ct=v.stencil?ns:xi);let Ft={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new pe(d.textureWidth,d.textureHeight,{format:Pn,type:bn,depthTexture:new gi(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new pe(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function et(X){for(let gt=0;gt<X.removed.length;gt++){let bt=X.removed[gt],Ct=w.indexOf(bt);Ct>=0&&(w[Ct]=null,T[Ct].disconnect(bt))}for(let gt=0;gt<X.added.length;gt++){let bt=X.added[gt],Ct=w.indexOf(bt);if(Ct===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=w.length){w.push(bt),Ct=Ft;break}else if(w[Ft]===null){w[Ft]=bt,Ct=Ft;break}if(Ct===-1)break}let pt=T[Ct];pt&&pt.connect(bt)}}function k(X,gt){gt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(gt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let gt=X.near,bt=X.far;u.texture!==null&&(u.depthNear>0&&(gt=u.depthNear),u.depthFar>0&&(bt=u.depthFar)),N.near=C.near=E.near=gt,N.far=C.far=E.far=bt,(P!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,U=N.far),N.layers.mask=X.layers.mask|6,E.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Ct=X.parent,pt=N.cameras;k(N,Ct);for(let Ft=0;Ft<pt.length;Ft++)k(pt[Ft],Ct);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),Y(X,N,Ct)};function Y(X,gt,bt){bt===null?X.matrix.copy(gt.matrixWorld):(X.matrix.copy(bt.matrixWorld),X.matrix.invert(),X.matrix.multiply(gt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(gt.projectionMatrix),X.projectionMatrixInverse.copy(gt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(X){a=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(N)},this.getCameraTexture=function(X){return m[X]};let Q=null;function ht(X,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ct=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Ct=!0);for(let Ot=0;Ot<bt.length;Ot++){let se=bt[Ot],fe=null;if(f!==null)fe=f.getViewport(se);else{let Ge=p.getViewSubImage(d,se);fe=Ge.viewport,Ot===0&&(t.setRenderTargetTextures(M,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(M))}let $t=D[Ot];$t===void 0&&($t=new an,$t.layers.enable(Ot),$t.viewport=new De,D[Ot]=$t),$t.matrix.fromArray(se.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(se.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(fe.x,fe.y,fe.width,fe.height),Ot===0&&(N.matrix.copy($t.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ct===!0&&N.cameras.push($t)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let Ot=p.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&u.init(Ot,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),p=n.getBinding();for(let Ot=0;Ot<bt.length;Ot++){let se=bt[Ot].camera;if(se){let fe=m[se];fe||(fe=new Oo,m[se]=fe);let $t=p.getCameraImage(se);fe.sourceTexture=$t}}}}for(let bt=0;bt<T.length;bt++){let Ct=w[bt],pt=T[bt];Ct!==null&&pt!==void 0&&pt.update(Ct,gt,c||o)}Q&&Q(X,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Tt=new Hd;Tt.setAnimationLoop(ht),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}},Mv=new Jt,Kd=new Gt;Kd.set(-1,0,0,0,1,0,0,0,1);function Sv(i,t){function e(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function n(u,m){m.color.getRGB(u.fogColor.value,iu(i)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),p(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),d(u,m),m.isMeshPhysicalMaterial&&f(u,m,M)):m.isMeshMatcapMaterial?(r(u,m),g(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),_(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(o(u,m),m.isLineDashedMaterial&&l(u,m)):m.isPointsMaterial?a(u,m,v,S):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,e(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Cn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,e(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Cn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,e(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,e(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,M=v.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Kd),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,u.aoMapTransform))}function o(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform))}function l(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function a(u,m,v,S){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*v,u.scale.value=S*.5,m.map&&(u.map.value=m.map,e(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function p(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function d(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function f(u,m,v){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=v.texture,u.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function _(u,m){let v=t.get(m).light;u.referencePosition.value.setFromMatrixPosition(v.matrixWorld),u.nearDistance.value=v.shadow.camera.near,u.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function l(v,S){let M=s[v.id];M===void 0&&(g(v),M=a(v),s[v.id]=M,v.addEventListener("dispose",u));let T=S.program;n.updateUBOMapping(v,T);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function a(v){let S=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,x=M.length;w<x;w++){let y=M[w];if(Array.isArray(y))for(let R=0,E=y.length;R<E;R++)h(y[R],w,R,T);else h(y,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,T){if(d(v,S,M,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let R=0;R<x.length;R++){let E=x[R],C=_(E,!0);p(E,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function p(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,T){let w=v.value,x=S+"_"+M;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let y=T[x],R=!1;for(let E=0;E<w.length;E++)f(w[E],y,E)===!0&&(R=!0);return R}return f(w,T,x)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let T=S[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,T=16;for(let x=0,y=S.length;x<y;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,C=R.length;E<C;E++){let D=R[E],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(S[x])||Array.isArray(D.value),U=M;for(let z=0,et=N.length;z<et;z++){let k=N[z],Y=_(k,P),Q=M%T,ht=Q%Y.boundary,Tt=Q+ht;M+=ht,Tt!==0&&T-Tt<Y.storage&&(M+=T-Tt),z===0&&(U=M),M+=Y.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(v){let S=v.target;S.removeEventListener("dispose",u),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:m}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Tv(){return Di===null&&(Di=new Vn(wv,16,16,ws,ee),Di.name="DFG_LUT",Di.minFilter=ae,Di.magFilter=ae,Di.wrapS=Qn,Di.wrapT=Qn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Ac=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,u=new Set([Yl,ql,Xl]),m=new Set([bn,xi,zr,ns,Gl,Vl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,D=null,N=null,P=null,U=null;this._outputColorSpace=on;let B=0,z=0,et=null,k=-1,Y=null,Q=new De,ht=new De,Tt=null,X=new Ut(0),gt=0,bt=e.width,Ct=e.height,pt=1,Ft=null,ge=null,Ot=new De(0,0,bt,Ct),se=new De(0,0,bt,Ct),fe=!1,$t=new Pi,Ge=new Sl,Ue=!1,Ke=!1,Me=new Jt,Fn=new H,Oe=new De,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function pn(){return et===null?pt:1}let O=n;function mn(A,F){return e.getContext(A,F)}let _e,ve,ut,Ae,Dt,zt,I,b,G,nt,tt,rt,lt,$,K,ot,L,j,Z,dt,at,ft,Lt;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let F="webgl2";if(O=mn(F,A),O===null)throw mn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(A){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ht("WebGLRenderer: "+A.message),A}function Zt(){_e=new Fx(O),_e.init(),at=new _v(O,_e),ve=new Tx(O,_e,t,at),ut=new gv(O,_e),ve.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),N=O.createFramebuffer(),P=O.createFramebuffer(),U=O.createFramebuffer(),Ae=new kx(O),Dt=new nv,zt=new xv(O,_e,ut,Dt,ve,at,Ae),I=new Ux(E),b=new Hm(O),ft=new bx(O,b),G=new Ox(O,b,Ae,ft),nt=new Hx(O,G,b,ft,Ae),j=new zx(O,ve,zt),K=new Ex(Dt),tt=new ev(E,I,_e,ve,ft,K),rt=new Sv(E,Dt),lt=new sv,$=new hv(_e),L=new Sx(E,I,ut,nt,g,a),ot=new mv(E,nt,ve),Lt=new bv(O,Ae,ve,ut),Z=new wx(O,_e,Ae),dt=new Bx(O,_e,Ae),Ae.programs=tt.programs,E.capabilities=ve,E.extensions=_e,E.properties=Dt,E.renderLists=lt,E.shadowMap=ot,E.state=ut,E.info=Ae}_!==bn&&(R=new Vx(_,e.width,e.height,l,s,r));let st=new gu(E,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=_e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=_e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(A){A!==void 0&&(pt=A,this.setSize(bt,Ct,!1))},this.getSize=function(A){return A.set(bt,Ct)},this.setSize=function(A,F,q=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Ct=F,e.width=Math.floor(A*pt),e.height=Math.floor(F*pt),q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(bt*pt,Ct*pt).floor()},this.setDrawingBufferSize=function(A,F,q){bt=A,Ct=F,pt=q,e.width=Math.floor(A*q),e.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===bn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,F,q,V){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,F,q,V),ut.viewport(Q.copy(Ot).multiplyScalar(pn()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,F,q,V){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,F,q,V),ut.scissor(ht.copy(se).multiplyScalar(pn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(A){ut.setScissorTest(fe=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let V=0;if(A){let W=!1;if(et!==null){let xt=et.texture.format;W=u.has(xt)}if(W){let xt=et.texture.type,Et=m.has(xt),mt=L.getClearColor(),St=L.getClearAlpha(),Pt=mt.r,Xt=mt.g,Qt=mt.b;Et?(v[0]=Pt,v[1]=Xt,v[2]=Qt,v[3]=St,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=Pt,S[1]=Xt,S[2]=Qt,S[3]=St,O.clearBufferiv(O.COLOR,0,S))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),L.dispose(),lt.dispose(),$.dispose(),zt.dispose(),Dt.dispose(),I.dispose(),nt.dispose(),G.dispose(),ft.dispose(),Lt.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Zu),st.removeEventListener("sessionend",Ju),Cs.stop()};function Nt(A){A.preventDefault(),Qh("WebGLRenderer: Context Lost."),C=!0}function Yt(){Qh("WebGLRenderer: Context Restored."),C=!1;let A=Ae.autoReset,F=ot.enabled,q=ot.autoUpdate,V=ot.needsUpdate,W=ot.type;Zt(),Ae.autoReset=A,ot.enabled=F,ot.autoUpdate=q,ot.needsUpdate=V,ot.type=W}function yt(A){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function xe(A){let F=A.target;F.removeEventListener("dispose",xe),je(F)}function je(A){us(A),Dt.remove(A)}function us(A){let F=Dt.get(A).programs;F!==void 0&&(F.forEach(function(q){tt.releaseProgram(q)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,V,W,xt){F===null&&(F=fn);let Et=W.isMesh&&W.matrixWorld.determinantAffine()<0,mt=Fp(A,F,q,V,W);ut.setMaterial(V,Et);let St=q.index,Pt=1;if(V.wireframe===!0){if(St=G.getWireframeAttribute(q),St===void 0)return;Pt=2}let Xt=q.drawRange,Qt=q.attributes.position,At=Xt.start*Pt,te=(Xt.start+Xt.count)*Pt;xt!==null&&(At=Math.max(At,xt.start*Pt),te=Math.min(te,(xt.start+xt.count)*Pt)),St!==null?(At=Math.max(At,0),te=Math.min(te,St.count)):Qt!=null&&(At=Math.max(At,0),te=Math.min(te,Qt.count));let Ve=te-At;if(Ve<0||Ve===1/0)return;ft.setup(W,V,mt,q,St);let Te,Se=Z;if(St!==null&&(Te=b.get(St),Se=dt,Se.setIndex(Te)),W.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*pn()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(W.isLine){let gn=V.linewidth;gn===void 0&&(gn=1),ut.setLineWidth(gn*pn()),W.isLineSegments?Se.setMode(O.LINES):W.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else W.isPoints?Se.setMode(O.POINTS):W.isSprite&&Se.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Se.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let gn=W._multiDrawStarts,Rt=W._multiDrawCounts,En=W._multiDrawCount,de=St?b.get(St).bytesPerElement:1,Ps=Dt.get(V).currentProgram.getUniforms();for(let xn=0;xn<En;xn++)Ps.setValue(O,"_gl_DrawID",xn),Se.render(gn[xn]/de,Rt[xn])}else if(W.isInstancedMesh)Se.renderInstances(At,Ve,W.count);else if(q.isInstancedBufferGeometry){let gn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,gn);Se.renderInstances(At,Ve,Rt)}else Se.render(At,Ve)};function $u(A,F,q,V){D!==null&&A.isNodeMaterial&&D.setObject(V,A),Ue===!0&&K.setState(A,q,!1),A.transparent===!0&&A.side===qn&&A.forceSinglePass===!1?(A.side=Cn,A.needsUpdate=!0,fo(A,F,V),A.side=bs,A.needsUpdate=!0,fo(A,F,V),A.side=qn):fo(A,F,V)}this.compile=function(A,F,q=null){q===null&&(q=A),D!==null&&D.renderStart(A,F,q),w=$.get(q),w.init(F),y.push(w),q.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ke=this.localClippingEnabled,Ue=K.init(this.clippingPlanes,Ke),Ue===!0&&K.setGlobalState(this.clippingPlanes,F),D!==null&&ot.render(w.state.shadowsArray,q,F);let V=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xt=W.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let mt=xt[Et];$u(mt,q,F,W),V.add(mt)}else $u(xt,q,F,W),V.add(xt)}),w=y.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(A,F,q=null){let V=this.compile(A,F,q);return new Promise(W=>{function xt(){if(V.forEach(function(Et){let St=Dt.get(Et).currentProgram;(St===void 0||St.isReady())&&V.delete(Et)}),V.size===0){W(A);return}setTimeout(xt,10)}_e.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let sh=null;function Np(A){sh&&sh(A)}function Zu(){Cs.stop()}function Ju(){Cs.start()}let Cs=new Hd;Cs.setAnimationLoop(Np),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(A){sh=A,st.setAnimationLoop(A),A===null?Cs.stop():Cs.start()},st.addEventListener("sessionstart",Zu),st.addEventListener("sessionend",Ju),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(A,F);let q=st.enabled===!0&&st.isPresenting===!0,V=R!==null&&(et===null||q)&&R.begin(E,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,et),w=$.get(A,y.length),w.init(F),w.state.textureUnits=zt.getTextureUnits(),y.push(w),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ge.setFromArrayCamera(F):$t.setFromProjectionMatrix(Me,ti,F.reversedDepth),Ke=this.localClippingEnabled,Ue=K.init(this.clippingPlanes,Ke),T=lt.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=E.xr.getDepthSensingMesh();Et!==null&&rh(Et,F,-1/0,E.sortObjects)}rh(A,F,0,E.sortObjects),T.finish(),D!==null&&D.updateLights(w.state.lightsArray),E.sortObjects===!0&&T.sort(Ft,ge),dn=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,dn&&L.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&K.beginShadows();let W=w.state.shadowsArray;if(ot.render(W,A,F),Ue===!0&&K.endShadows(),(V&&R.hasRenderPass())===!1){let Et=T.opaque,mt=T.transmissive;if(w.setupLights(),F.isArrayCamera){let St=F.cameras;if(mt.length>0)for(let Pt=0,Xt=St.length;Pt<Xt;Pt++){let Qt=St[Pt];ju(Et,mt,A,Qt)}dn&&L.render(A);for(let Pt=0,Xt=St.length;Pt<Xt;Pt++){let Qt=St[Pt];Ku(T,A,Qt,Qt.viewport)}}else mt.length>0&&ju(Et,mt,A,F),dn&&L.render(A),Ku(T,A,F)}et!==null&&z===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),V&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),ft.resetDefaultState(),k=-1,Y=null,y.pop(),y.length>0?(w=y[y.length-1],zt.setTextureUnits(w.state.textureUnits),Ue===!0&&K.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function rh(A,F,q,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Et=F.isArrayCamera?Ge:$t;if(!A.frustumCulled||A.intersectsFrustum(Et)){V&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);let mt=nt.update(A),St=A.material;St.visible&&T.push(A,mt,St,q,Oe.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Et=F.isArrayCamera?Ge:$t;if(!A.frustumCulled||A.intersectsFrustum(Et)){let mt=nt.update(A),St=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Oe.copy(mt.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(St)){let Pt=mt.groups;for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let At=Pt[Xt],te=St[At.materialIndex];te&&te.visible&&T.push(A,mt,te,q,Oe.z,At,F)}}else St.visible&&T.push(A,mt,St,q,Oe.z,null,F)}}}let xt=A.children;for(let Et=0,mt=xt.length;Et<mt;Et++)rh(xt[Et],F,q,V)}function Ku(A,F,q,V){let{opaque:W,transmissive:xt,transparent:Et}=A;w.setupLightsView(q),Ue===!0&&K.setGlobalState(E.clippingPlanes,q),V&&ut.viewport(Q.copy(V)),W.length>0&&Ba(W,F,q),xt.length>0&&Ba(xt,F,q),Et.length>0&&Ba(Et,F,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ju(A,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let At=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new pe(1,1,{generateMipmaps:!0,type:At?ee:bn,minFilter:ii,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let xt=w.state.transmissionRenderTarget[V.id],Et=V.viewport||Q;xt.setSize(Et.z*E.transmissionResolutionScale,Et.w*E.transmissionResolutionScale);let mt=E.getRenderTarget(),St=E.getActiveCubeFace(),Pt=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(X),gt=E.getClearAlpha(),gt<1&&E.setClearColor(16777215,.5),E.clear(),dn&&L.render(q);let Xt=E.toneMapping;E.toneMapping=Sn;let Qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Ue===!0&&K.setGlobalState(E.clippingPlanes,V),Ba(A,q,V),zt.updateMultisampleRenderTarget(xt),zt.updateRenderTargetMipmap(xt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let te=0,Ve=F.length;te<Ve;te++){let Te=F[te],{object:Se,geometry:gn,material:Rt,group:En}=Te;if(Rt.side===qn&&Se.layers.test(V.layers)){let de=Rt.side;Rt.side=Cn,Rt.needsUpdate=!0,Qu(Se,q,V,gn,Rt,En),Rt.side=de,Rt.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(xt),zt.updateRenderTargetMipmap(xt))}E.setRenderTarget(mt,St,Pt),E.setClearColor(X,gt),Qt!==void 0&&(V.viewport=Qt),E.toneMapping=Xt}function Ba(A,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,xt=A.length;W<xt;W++){let Et=A[W],{object:mt,geometry:St,group:Pt}=Et,Xt=Et.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),mt.layers.test(q.layers)&&Qu(mt,F,q,St,Xt,Pt)}}function Qu(A,F,q,V,W,xt){D!==null&&W.isNodeMaterial&&D.setObject(A,W),A.onBeforeRender(E,F,q,V,W,xt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(E,F,q,V,A,xt),W.transparent===!0&&W.side===qn&&W.forceSinglePass===!1?(W.side=Cn,W.needsUpdate=!0,E.renderBufferDirect(q,F,V,W,A,xt),W.side=bs,W.needsUpdate=!0,E.renderBufferDirect(q,F,V,W,A,xt),W.side=qn):E.renderBufferDirect(q,F,V,W,A,xt),A.onAfterRender(E,F,q,V,W,xt)}function tf(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function fo(A,F,q){F.isScene!==!0&&(F=fn);let V=Dt.get(A),W=w.state.lights,xt=w.state.shadowsArray,Et=W.state.version,mt=tt.getParameters(A,W.state,xt,F,q,w.state.lightProbeGridArray),St=tt.getProgramCacheKey(mt),Pt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=I.get(A.envMap||V.environment,Xt),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Pt===void 0&&(A.addEventListener("dispose",xe),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let Qt=Pt.get(St);if(Qt!==void 0){if(V.currentProgram===Qt&&V.lightsStateVersion===Et)return nf(A,mt),Qt}else mt.uniforms=tt.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,q,mt),A.onBeforeCompile(mt,E),Qt=tt.acquireProgram(mt,St),Pt.set(St,Qt),V.uniforms=mt.uniforms;let At=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=K.uniform),nf(A,mt),V.needsLights=Bp(A),V.lightsStateVersion=Et,V.needsLights&&(At.ambientLightColor.value=W.state.ambient,At.lightProbe.value=W.state.probe,At.sunLights.value=W.state.sun,At.sunLightShadows.value=W.state.sunShadow,At.directionalLights.value=W.state.directional,At.directionalLightShadows.value=W.state.directionalShadow,At.spotLights.value=W.state.spot,At.spotLightShadows.value=W.state.spotShadow,At.rectAreaLights.value=W.state.rectArea,At.ltc_1.value=W.state.rectAreaLTC1,At.ltc_2.value=W.state.rectAreaLTC2,At.pointLights.value=W.state.point,At.pointLightShadows.value=W.state.pointShadow,At.hemisphereLights.value=W.state.hemi,At.sunShadowMatrix.value=W.state.sunShadowMatrix,At.sunShadowCascade.value=W.state.sunShadowCascade,At.directionalShadowMatrix.value=W.state.directionalShadowMatrix,At.spotLightMatrix.value=W.state.spotLightMatrix,At.spotLightMap.value=W.state.spotLightMap,At.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=tf(w.state.lightProbeGridArray),V.currentProgram=Qt,V.uniformsList=null,Qt}function Up(A,F,q,V,W){let xt=Dt.get(A),Et=xt.currentProgram.id+","+V+","+W,mt=xt.programVariants.get(Et);return mt===void 0?(mt=fo(A,F,q),xt.programVariants.set(Et,mt)):(xt.currentProgram=mt,xt.uniformsList=null,xt.outputColorSpace=V,xt.toneMapping=W),mt}function ef(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function nf(A,F){let q=Dt.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Fp(A,F,q,V,W){F.isScene!==!0&&(F=fn),zt.resetTextureUnits();let xt=F.fog,Et=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,mt=et===null?E.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Kt.workingColorSpace,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=I.get(V.envMap||Et,St),Xt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,Ve=!!q.morphAttributes.color,Te=Sn;V.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Te=E.toneMapping);let Se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gn=Se!==void 0?Se.length:0,Rt=Dt.get(V),En=w.state.lights;if(Ue===!0&&(Ke===!0||A!==Y)){let Fe=A===Y&&V.id===k;K.setState(V,A,Fe)}let de=!1,Ps=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==En.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Pt||V.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==Qt||Rt.morphTargets!==At||Rt.morphNormals!==te||Rt.morphColors!==Ve||Rt.morphTargetsCount!==gn||Rt.numLightProbeGrids!==tf(w.state.lightProbeGridArray)?de=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==Te)&&(Ps=!0):(de=!0,Rt.__version=V.version);let xn=Rt.currentProgram;(de===!0||Ps===!0)&&(xn=Ps===!0?Up(V,F,W,mt,Te):fo(V,F,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,xn,Rt));let ka=!1,fs=!1,Is=!1,re=xn.getUniforms(),rn=Rt.uniforms;if(ut.useProgram(xn.program)&&(ka=!0,fs=!0,Is=!0),V.id!==k&&(k=V.id,fs=!0),ka||Y!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),re.setValue(O,"projectionMatrix",A.projectionMatrix),re.setValue(O,"viewMatrix",A.matrixWorldInverse);let Qe=re.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,Fn.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&re.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&re.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,fs=!0,Is=!0)}if(Rt.needsLights&&(En.state.sunShadowMap.length>0&&re.setValue(O,"sunShadowMap",En.state.sunShadowMap,zt),En.state.directionalShadowMap.length>0&&re.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,zt),En.state.spotShadowMap.length>0&&re.setValue(O,"spotShadowMap",En.state.spotShadowMap,zt),En.state.pointShadowMap.length>0&&re.setValue(O,"pointShadowMap",En.state.pointShadowMap,zt)),W.isSkinnedMesh){re.setOptional(O,W,"bindMatrix"),re.setOptional(O,W,"bindMatrixInverse");let Fe=W.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),re.setValue(O,"boneTexture",Fe.boneTexture,zt))}W.isBatchedMesh&&(re.setOptional(O,W,"batchingTexture"),re.setValue(O,"batchingTexture",W._matricesTexture,zt),re.setOptional(O,W,"batchingIdTexture"),re.setValue(O,"batchingIdTexture",W._indirectTexture,zt),re.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&re.setValue(O,"batchingColorTexture",W._colorsTexture,zt));let hi=q.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&j.update(W,q,xn),(fs||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,re.setValue(O,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Tv()),fs){if(re.setValue(O,"toneMappingExposure",E.toneMappingExposure),Rt.needsLights&&Op(rn,Is),xt&&V.fog===!0&&rt.refreshFogUniforms(rn,xt),rt.refreshMaterialUniforms(rn,V,pt,Ct,w.state.transmissionRenderTarget[A.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Fe=M,Qe=0;for(let Vi of w.state.lightProbeGridArray)Vi.texture!==null&&(Fe.textures[Qe]=Vi.texture,Fe.min[Qe]=Vi.boundingBox.min,Fe.max[Qe]=Vi.boundingBox.max,Fe.resolution[Qe]=Vi.resolution,Qe++);for(let Vi in Fe)Fe[Vi].length=Qe;rn.probesSH.value=Fe.textures,rn.probesMin.value=Fe.min,rn.probesMax.value=Fe.max,rn.probesResolution.value=Fe.resolution}Gr.upload(O,ef(Rt),rn,zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Gr.upload(O,ef(Rt),rn,zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&re.setValue(O,"center",W.center),re.setValue(O,"modelViewMatrix",W.modelViewMatrix),re.setValue(O,"normalMatrix",W.normalMatrix),re.setValue(O,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Fe=V.uniformsGroups;for(let Qe=0,Vi=Fe.length;Qe<Vi;Qe++){let rf=Fe[Qe];Lt.update(rf,xn),Lt.bind(rf,xn)}}return xn}function Op(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Bp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,F,q){let V=Dt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Dt.get(A.texture).__webglTexture=F,Dt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=Dt.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){et=A,B=F,z=q;let V=null,W=!1,xt=!1;if(A){let mt=Dt.get(A);if(mt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(O.FRAMEBUFFER,mt.__webglFramebuffer),Q.copy(A.viewport),ht.copy(A.scissor),Tt=A.scissorTest,ut.viewport(Q),ut.scissor(ht),ut.setScissorTest(Tt),k=-1;return}else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(A);else if(mt.__hasExternalTextures)zt.rebindTextures(A,Dt.get(A.texture).__webglTexture,Dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&Dt.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(A)}}let St=A.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Pt=Dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?V=Pt[F][q]:V=Pt[F],W=!0):A.samples>0&&zt.useMultisampledRTT(A)===!1?V=Dt.get(A).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[q]:V=Pt,Q.copy(A.viewport),ht.copy(A.scissor),Tt=A.scissorTest}else Q.copy(Ot).multiplyScalar(pt).floor(),ht.copy(se).multiplyScalar(pt).floor(),Tt=fe;if(q!==0&&(V=N),ut.bindFramebuffer(O.FRAMEBUFFER,V)&&ut.drawBuffers(A,V),ut.viewport(Q),ut.scissor(ht),ut.setScissorTest(Tt),W){let mt=Dt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,q)}else if(xt){let mt=F;for(let St=0;St<A.textures.length;St++){let Pt=Dt.get(A.textures[St]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+St,Pt.__webglTexture,q,mt)}}else if(A!==null&&q!==0){let mt=Dt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mt.__webglTexture,q)}k=-1};function sf(A){let F=Dt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ve.textureFormatReadable(A.format),F.__typeReadable=ve.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,V,W,xt,Et,mt=0){if(!(A&&A.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St){ut.bindFramebuffer(O.FRAMEBUFFER,St);try{let Pt=A.textures[mt],Xt=Pt.format,Qt=Pt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let At=sf(Pt);if(At.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&q>=0&&q<=A.height-W&&O.readPixels(F,q,V,W,at.convert(Xt),at.convert(Qt),xt)}finally{let Pt=et!==null?Dt.get(et).__webglFramebuffer:null;ut.bindFramebuffer(O.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,V,W,xt,Et,mt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St)if(F>=0&&F<=A.width-V&&q>=0&&q<=A.height-W){ut.bindFramebuffer(O.FRAMEBUFFER,St);let Pt=A.textures[mt],Xt=Pt.format,Qt=Pt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+mt);let At=sf(Pt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(F,q,V,W,at.convert(Xt),at.convert(Qt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ve=et!==null?Dt.get(et).__webglFramebuffer:null;ut.bindFramebuffer(O.FRAMEBUFFER,Ve);let Te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await dd(O,Te,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(te),O.deleteSync(Te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let V=Math.pow(2,-q),W=Math.floor(A.image.width*V),xt=Math.floor(A.image.height*V),Et=F!==null?F.x:0,mt=F!==null?F.y:0;zt.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Et,mt,W,xt),ut.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,V=null,W=0,xt=0){let Et,mt,St,Pt,Xt,Qt,At,te,Ve,Te=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(q!==null)Et=q.max.x-q.min.x,mt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Xt=q.min.y,Qt=q.isBox3?q.min.z:0;else{let re=Math.pow(2,-W);Et=Math.floor(Te.width*re),mt=Math.floor(Te.height*re),A.isDataArrayTexture?St=Te.depth:A.isData3DTexture?St=Math.floor(Te.depth*re):St=1,Pt=0,Xt=0,Qt=0}V!==null?(At=V.x,te=V.y,Ve=V.z):(At=0,te=0,Ve=0);let Se=at.convert(F.format),gn=at.convert(F.type),Rt;F.isData3DTexture?(zt.setTexture3D(F,0),Rt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(zt.setTexture2DArray(F,0),Rt=O.TEXTURE_2D_ARRAY):(zt.setTexture2D(F,0),Rt=O.TEXTURE_2D),ut.activeTexture(O.TEXTURE0),ut.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ut.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ut.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let En=ut.getParameter(O.UNPACK_ROW_LENGTH),de=ut.getParameter(O.UNPACK_IMAGE_HEIGHT),Ps=ut.getParameter(O.UNPACK_SKIP_PIXELS),xn=ut.getParameter(O.UNPACK_SKIP_ROWS),ka=ut.getParameter(O.UNPACK_SKIP_IMAGES);ut.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),ut.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,Qt);let fs=A.isDataArrayTexture||A.isData3DTexture,Is=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let re=Dt.get(A),rn=Dt.get(F),hi=Dt.get(re.__renderTarget),Fe=Dt.get(rn.__renderTarget);ut.bindFramebuffer(O.READ_FRAMEBUFFER,hi.__webglFramebuffer),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Qe=0;Qe<St;Qe++)fs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(A).__webglTexture,W,Qt+Qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,xt,Ve+Qe)),O.blitFramebuffer(Pt,Xt,Pt+Et,Xt+mt,At,te,At+Et,te+mt,O.DEPTH_BUFFER_BIT,O.NEAREST);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Dt.has(A)){let re=Dt.get(A),rn=Dt.get(F);ut.bindFramebuffer(O.READ_FRAMEBUFFER,P),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let hi=0;hi<St;hi++)fs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,W,Qt+hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,W),Is?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,xt,Ve+hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,xt),W!==0?O.blitFramebuffer(Pt,Xt,Pt+Et,Xt+mt,At,te,At+Et,te+mt,O.COLOR_BUFFER_BIT,O.NEAREST):Is?O.copyTexSubImage3D(Rt,xt,At,te,Ve+hi,Pt,Xt,Et,mt):O.copyTexSubImage2D(Rt,xt,At,te,Pt,Xt,Et,mt);ut.bindFramebuffer(O.READ_FRAMEBUFFER,null),ut.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Is?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Rt,xt,At,te,Ve,Et,mt,St,Se,gn,Te.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,xt,At,te,Ve,Et,mt,St,Se,Te.data):O.texSubImage3D(Rt,xt,At,te,Ve,Et,mt,St,Se,gn,Te):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,At,te,Et,mt,Se,gn,Te.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,At,te,Te.width,Te.height,Se,Te.data):O.texSubImage2D(O.TEXTURE_2D,xt,At,te,Et,mt,Se,gn,Te);ut.pixelStorei(O.UNPACK_ROW_LENGTH,En),ut.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),ut.pixelStorei(O.UNPACK_SKIP_PIXELS,Ps),ut.pixelStorei(O.UNPACK_SKIP_ROWS,xn),ut.pixelStorei(O.UNPACK_SKIP_IMAGES,ka),xt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Rt),ut.unbindTexture()},this.initRenderTarget=function(A){Dt.get(A).__webglFramebuffer===void 0&&zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?zt.setTextureCube(A,0):A.isData3DTexture?zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?zt.setTexture2DArray(A,0):zt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){B=0,z=0,et=null,ut.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Pc=class extends zo{constructor(t){super(t),this.type=ee}parse(t){let o=function(y,R){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(R||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(R||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(R||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(R||""))}},p=function(y,R,E){R=R||1024;let D=y.pos,N=-1,P=0,U="",B=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));for(;0>(N=B.indexOf(`
`))&&P<R&&D<y.byteLength;)U+=B,P+=B.length,D+=128,B=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));return-1<N?(E!==!1&&(y.pos+=P+N+1),U+B.slice(0,N)):!1},d=function(y){let R=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,B;for((y.pos>=y.byteLength||!(U=p(y)))&&o(1,"no header found"),(B=U.match(R))||o(3,"bad initial token"),P.valid|=1,P.programtype=B[1],P.string+=U+`
`;U=p(y),U!==!1;){if(P.string+=U+`
`,U.charAt(0)==="#"){P.comments+=U+`
`;continue}if((B=U.match(E))&&(P.gamma=parseFloat(B[1])),(B=U.match(C))&&(P.exposure=parseFloat(B[1])),(B=U.match(D))&&(P.valid|=2,P.format=B[1]),(B=U.match(N))&&(P.valid|=4,P.height=parseInt(B[1],10),P.width=parseInt(B[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},f=function(y,R,E){let C=R;if(C<8||C>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);C!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*R*E);D.length||o(4,"unable to allocate buffer space");let N=0,P=0,U=4*C,B=new Uint8Array(4),z=new Uint8Array(U),et=E;for(;et>0&&P<y.byteLength;){P+4>y.byteLength&&o(1),B[0]=y[P++],B[1]=y[P++],B[2]=y[P++],B[3]=y[P++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=C)&&o(3,"bad rgbe scanline format");let k=0,Y;for(;k<U&&P<y.byteLength;){Y=y[P++];let ht=Y>128;if(ht&&(Y-=128),(Y===0||k+Y>U)&&o(3,"bad scanline data"),ht){let Tt=y[P++];for(let X=0;X<Y;X++)z[k++]=Tt}else z.set(y.subarray(P,P+Y),k),k+=Y,P+=Y}let Q=C;for(let ht=0;ht<Q;ht++){let Tt=0;D[N]=z[ht+Tt],Tt+=C,D[N+1]=z[ht+Tt],Tt+=C,D[N+2]=z[ht+Tt],Tt+=C,D[N+3]=z[ht+Tt],N+=4}et--}return D},g=function(y,R,E,C){let D=y[R+3],N=Math.pow(2,D-128)/255;E[C+0]=y[R+0]*N,E[C+1]=y[R+1]*N,E[C+2]=y[R+2]*N,E[C+3]=1},_=function(y,R,E,C){let D=y[R+3],N=Math.pow(2,D-128)/255;E[C+0]=pi.toHalfFloat(Math.min(y[R+0]*N,65504)),E[C+1]=pi.toHalfFloat(Math.min(y[R+1]*N,65504)),E[C+2]=pi.toHalfFloat(Math.min(y[R+2]*N,65504)),E[C+3]=pi.toHalfFloat(1)},u=new Uint8Array(t);u.pos=0;let m=d(u),v=m.width,S=m.height,M=f(u.subarray(u.pos),v,S),T,w,x;switch(this.type){case sn:x=M.length/4;let y=new Float32Array(x*4);for(let E=0;E<x;E++)g(M,E*4,y,E*4);T=y,w=sn;break;case ee:x=M.length/4;let R=new Uint16Array(x*4);for(let E=0;E<x;E++)_(M,E*4,R,E*4);T=R,w=ee;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:S,data:T,header:m.string,gamma:m.gamma,exposure:m.exposure,type:w,colorSpace:Fs,minFilter:ae,magFilter:ae,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Ni={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ev=new es(-1,1,1,-1,0,1),xu=class extends On{constructor(){super(),this.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new An([0,2,0,0,2,0],2))}},Av=new xu,Yn=class{constructor(t){this._mesh=new Le(Av,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ev)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xr=class extends hn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=cn.clone(t.uniforms),this.material=new ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Yn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fa=class extends hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ic=class extends hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Dc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new It);this._width=n.width,this._height=n.height,e=new pe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ee}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xr(Ni),this.copyPass.material.blending=nn,this.timer=new Xo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}fa!==void 0&&(o instanceof fa?n=!0:o instanceof Ic&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new It);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Lc=class extends hn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var da={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new It},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Jt},cameraProjectionMatrixInverse:{value:new Jt},cameraWorldMatrix:{value:new Jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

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
		}`},pa={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function jd(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Rv(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let l=e[o],a=2*Math.PI*l/n,c=new H(Math.cos(a),Math.sin(a),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Vn(s,t,t);return r.wrapS=Rn,r.wrapT=Rn,r.needsUpdate=!0,r}function Rv(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var ma={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:_u(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new It},cameraProjectionMatrixInverse:{value:new Jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function _u(i,t,e){let n=Cv(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Cv(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new H(Math.cos(r),Math.sin(r),o))}return n}var Uc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),l=(t+e)*o,a=Math.floor(t+l),c=Math.floor(e+l),h=(3-Math.sqrt(3))/6,p=(a+c)*h,d=a-p,f=c-p,g=t-d,_=e-f,u,m;g>_?(u=1,m=0):(u=0,m=1);let v=g-u+h,S=_-m+h,M=g-1+2*h,T=_-1+2*h,w=a&255,x=c&255,y=this.perm[w+this.perm[x]]%12,R=this.perm[w+u+this.perm[x+m]]%12,E=this.perm[w+1+this.perm[x+1]]%12,C=.5-g*g-_*_;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[y],g,_));let D=.5-v*v-S*S;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[R],v,S));let N=.5-M*M-T*T;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[E],M,T)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,l,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),p=Math.floor(e+c),d=Math.floor(n+c),f=1/6,g=(h+p+d)*f,_=h-g,u=p-g,m=d-g,v=t-_,S=e-u,M=n-m,T,w,x,y,R,E;v>=S?S>=M?(T=1,w=0,x=0,y=1,R=1,E=0):v>=M?(T=1,w=0,x=0,y=1,R=0,E=1):(T=0,w=0,x=1,y=1,R=0,E=1):S<M?(T=0,w=0,x=1,y=0,R=1,E=1):v<M?(T=0,w=1,x=0,y=0,R=1,E=1):(T=0,w=1,x=0,y=1,R=1,E=0);let C=v-T+f,D=S-w+f,N=M-x+f,P=v-y+2*f,U=S-R+2*f,B=M-E+2*f,z=v-1+3*f,et=S-1+3*f,k=M-1+3*f,Y=h&255,Q=p&255,ht=d&255,Tt=this.perm[Y+this.perm[Q+this.perm[ht]]]%12,X=this.perm[Y+T+this.perm[Q+w+this.perm[ht+x]]]%12,gt=this.perm[Y+y+this.perm[Q+R+this.perm[ht+E]]]%12,bt=this.perm[Y+1+this.perm[Q+1+this.perm[ht+1]]]%12,Ct=.6-v*v-S*S-M*M;Ct<0?s=0:(Ct*=Ct,s=Ct*Ct*this._dot3(this.grad3[Tt],v,S,M));let pt=.6-C*C-D*D-N*N;pt<0?r=0:(pt*=pt,r=pt*pt*this._dot3(this.grad3[X],C,D,N));let Ft=.6-P*P-U*U-B*B;Ft<0?o=0:(Ft*=Ft,o=Ft*Ft*this._dot3(this.grad3[gt],P,U,B));let ge=.6-z*z-et*et-k*k;return ge<0?l=0:(ge*=ge,l=ge*ge*this._dot3(this.grad3[bt],z,et,k)),32*(s+r+o+l)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,l=this.perm,a=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,p,d,f,g,_=(t+e+n+s)*a,u=Math.floor(t+_),m=Math.floor(e+_),v=Math.floor(n+_),S=Math.floor(s+_),M=(u+m+v+S)*c,T=u-M,w=m-M,x=v-M,y=S-M,R=t-T,E=e-w,C=n-x,D=s-y,N=R>E?32:0,P=R>C?16:0,U=E>C?8:0,B=R>D?4:0,z=E>D?2:0,et=C>D?1:0,k=N+P+U+B+z+et,Y=o[k][0]>=3?1:0,Q=o[k][1]>=3?1:0,ht=o[k][2]>=3?1:0,Tt=o[k][3]>=3?1:0,X=o[k][0]>=2?1:0,gt=o[k][1]>=2?1:0,bt=o[k][2]>=2?1:0,Ct=o[k][3]>=2?1:0,pt=o[k][0]>=1?1:0,Ft=o[k][1]>=1?1:0,ge=o[k][2]>=1?1:0,Ot=o[k][3]>=1?1:0,se=R-Y+c,fe=E-Q+c,$t=C-ht+c,Ge=D-Tt+c,Ue=R-X+2*c,Ke=E-gt+2*c,Me=C-bt+2*c,Fn=D-Ct+2*c,Oe=R-pt+3*c,fn=E-Ft+3*c,dn=C-ge+3*c,pn=D-Ot+3*c,O=R-1+4*c,mn=E-1+4*c,_e=C-1+4*c,ve=D-1+4*c,ut=u&255,Ae=m&255,Dt=v&255,zt=S&255,I=l[ut+l[Ae+l[Dt+l[zt]]]]%32,b=l[ut+Y+l[Ae+Q+l[Dt+ht+l[zt+Tt]]]]%32,G=l[ut+X+l[Ae+gt+l[Dt+bt+l[zt+Ct]]]]%32,nt=l[ut+pt+l[Ae+Ft+l[Dt+ge+l[zt+Ot]]]]%32,tt=l[ut+1+l[Ae+1+l[Dt+1+l[zt+1]]]]%32,rt=.6-R*R-E*E-C*C-D*D;rt<0?h=0:(rt*=rt,h=rt*rt*this._dot4(r[I],R,E,C,D));let lt=.6-se*se-fe*fe-$t*$t-Ge*Ge;lt<0?p=0:(lt*=lt,p=lt*lt*this._dot4(r[b],se,fe,$t,Ge));let $=.6-Ue*Ue-Ke*Ke-Me*Me-Fn*Fn;$<0?d=0:($*=$,d=$*$*this._dot4(r[G],Ue,Ke,Me,Fn));let K=.6-Oe*Oe-fn*fn-dn*dn-pn*pn;K<0?f=0:(K*=K,f=K*K*this._dot4(r[nt],Oe,fn,dn,pn));let ot=.6-O*O-mn*mn-_e*_e-ve*ve;return ot<0?g=0:(ot*=ot,g=ot*ot*this._dot4(r[tt],O,mn,_e,ve)),27*(h+p+d+f+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var ga=class i extends hn{constructor(t,e,n=512,s=512,r,o,l){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=jd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new pe(this.width,this.height,{type:ee,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ne({defines:Object.assign({},da.defines),uniforms:cn.clone(da.uniforms),vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,blending:nn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Bo,this.normalMaterial.blending=nn,this.pdMaterial=new ne({defines:Object.assign({},ma.defines),uniforms:cn.clone(ma.uniforms),vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ne({defines:Object.assign({},pa.defines),uniforms:cn.clone(pa.uniforms),vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader,blending:nn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ne({uniforms:cn.clone(Ni.uniforms),vertexShader:Ni.vertexShader,fragmentShader:Ni.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Yo,blendDst:Vs,blendEquation:ni,blendSrcAlpha:qo,blendDstAlpha:Vs,blendEquationAlpha:ni}),this.blendMaterial=new ne({uniforms:cn.clone(Nc.uniforms),vertexShader:Nc.vertexShader,fragmentShader:Nc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bl,blendSrc:Yo,blendDst:Vs,blendEquation:ni,blendSrcAlpha:qo,blendDstAlpha:Vs,blendEquationAlpha:ni}),this._fsQuad=new Yn(null),this._originalClearColor=new Ut,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),l!==void 0&&this.updatePdMaterial(l)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new gi;s.format=_i,s.type=ns,this.normalRenderTarget=new pe(this.width,this.height,{minFilter:Ie,magFilter:Ie,type:ee,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=_u(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=nn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),l=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=l,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Uc,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let a=o,c=l;s[(o*t+l)*4]=(e.noise(a,c)*.5+.5)*255,s[(o*t+l)*4+1]=(e.noise(a+t,c)*.5+.5)*255,s[(o*t+l)*4+2]=(e.noise(a,c+t)*.5+.5)*255,s[(o*t+l)*4+3]=(e.noise(a+t,c+t)*.5+.5)*255}let r=new Vn(s,t,t,Pn,bn);return r.wrapS=Rn,r.wrapT=Rn,r.needsUpdate=!0,r}};ga.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Qd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qr=class i extends hn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new It(t.x,t.y):new It(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new pe(r,o,{type:ee,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new pe(r,o,{type:ee,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new pe(r,o,{type:ee,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let l=Qd;this.highPassUniforms=cn.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ne({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new It(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cn.clone(Ni.uniforms),this.blendMaterial=new ne({uniforms:this.copyUniforms,vertexShader:Ni.vertexShader,fragmentShader:Ni.fragmentShader,premultipliedAlpha:!0,blending:Gs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Lr,this._fsQuad=new Yn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new It(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let l=e[o],a=o+1<t?e[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new ne({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new It(.5,.5)},direction:{value:new It(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};qr.BlurDirectionX=new It(1,0);qr.BlurDirectionY=new It(0,1);var xa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Fc=class extends hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=cn.clone(xa.uniforms),this.material=new Ur({name:xa.name,uniforms:this.uniforms,vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader}),this._fsQuad=new Yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$o?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Yr=4,vu=i=>{Yr=i},Ze=()=>{Yr=Yr+1831565813|0;let i=Math.imul(Yr^Yr>>>15,1|Yr);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},it=(i=0,t=1)=>i+(t-i)*Ze(),ce=(i,t,e)=>Math.min(e,Math.max(t,i)),Wt=(i,t,e)=>i+(t-i)*e,In=(i,t,e)=>{let n=ce((e-i)/(t-i),0,1);return n*n*(3-2*n)},kt=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],t0=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Dn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],be=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},_a=[],e0=[];for(let i=0;i<9;i++)_a.push(be([it(-1,1),it(-1,1),it(-1,1)]).map(t=>t*.6*Math.pow(5/.6,i/8)*2.2)),e0.push(it(0,7));var Pv=_a.map((i,t)=>1/Math.pow(3.2,t/8)/2.6);function Ys(i,t,e,n){let s=0;for(let r=0;r<9;r++)s+=Math.sin((i*_a[r][0]+t*_a[r][1]+e*_a[r][2])/n+e0[r])*Pv[r];return s}var Xe=(i=0,t=0,e=0)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),l=Math.cos(e),a=Math.sin(e);return[[l*r,a*r,-o],[l*o*s-a*n,a*o*s+l*n,r*s],[l*o*n+a*s,a*o*n-l*s,r*n]]},$r=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],n0=(i,t)=>t.map(e=>$r(i,e));var Iv=[];{let i=Math.PI*(3-Math.sqrt(5));for(let t=0;t<26;t++){let e=1-(t+.5)/26,n=Math.sqrt(1-e),s=t*i;Iv.push([n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)])}}var r0={at:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],flip:!1},$n=r0,Kr=i=>kt($n.at,$r($n.R,i)),va=i=>$r($n.R,i);function Mt([i,t,e=0],{quarter:n=0,mirrored:s=!1,angle:r=0}={},o){let l=$n,a=Xe(0,0,n*Math.PI/2+r);s&&(a[0]=a[0].map(c=>-c)),$n={at:Kr([i,t,e]),R:n0($n.R,a),flip:$n.flip!==s};try{return o()}finally{$n=l}}var o0=[],ya=new Map,yu=new Map,Ui=1.8,Zr=2,i0=Array.from({length:16},(i,t)=>{let e=1-(t+.5)/16,n=Math.sqrt(1-e),s=t*Math.PI*(3-Math.sqrt(5));return[n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)]}),a0=()=>{o0=[],ya=new Map,yu=new Map};function Ce(i,t,e,n,s,r){let o=Kr([i,e,s]),l=Kr([t,n,r]),a=[0,1,2].map(c=>Math.min(o[c],l[c])).concat([0,1,2].map(c=>Math.max(o[c],l[c])));o0.push(a);for(let c=Math.floor((a[0]-Ui)/Zr);c<=Math.floor((a[3]+Ui)/Zr);c++)for(let h=Math.floor((a[1]-Ui)/Zr);h<=Math.floor((a[4]+Ui)/Zr);h++){let p=c*4096+h;ya.has(p)||ya.set(p,[]),ya.get(p).push(a)}}function Su(i,t){let e=`${Math.round(i[0]/.16)},${Math.round(i[1]/.16)},${Math.round(i[2]/.16)},${Math.round(t[0]*1.3)},${Math.round(t[1]*1.3)},${Math.round(t[2]*1.3)}`,n=yu.get(e);if(n!==void 0)return n;let s=be(Math.abs(t[2])<.9?[t[1],-t[0],0]:[0,t[2],-t[1]]),r=Dn(t,s),o=kt(i,t,.03),l=0,a=(ya.get(Math.floor(o[0]/Zr)*4096+Math.floor(o[1]/Zr))||[]).filter(c=>o[2]>c[2]-Ui&&o[2]<c[5]+Ui&&!(o[0]>c[0]&&o[0]<c[3]&&o[1]>c[1]&&o[1]<c[4]&&o[2]>c[2]&&o[2]<c[5]));for(let c of i0){let h=[s[0]*c[0]+r[0]*c[1]+t[0]*c[2],s[1]*c[0]+r[1]*c[1]+t[1]*c[2],s[2]*c[0]+r[2]*c[1]+t[2]*c[2]],p=h[2]<0&&o[2]>0?Math.min(Ui,-o[2]/h[2]):Ui;for(let d of a){let f=0,g=p;for(let _=0;_<3&&f<g;_++){let u=1/(h[_]||1e-9),m=(d[_]-o[_])*u,v=(d[_+3]-o[_])*u;f=Math.max(f,Math.min(m,v)),g=Math.min(g,Math.max(m,v))}f<g&&(p=f)}l+=p>=Ui?1:Math.pow(Math.max(0,p/Ui),.7)*.85}return n=.08+.92*l/i0.length,yu.set(e,n),n}var Mu=class{constructor(){this.k=0,this.p=new Float32Array(3072),this.n=new Int8Array(4096),this.t=new Float32Array(2048),this.c=new Uint8Array(4096),this.f=[]}point(t,e,n,s,r,o=1){if(this.k*3+3>this.p.length)for(let a of"pntc"){let c=new this[a].constructor(this[a].length*2);c.set(this[a]),this[a]=c}let l=this.k++;t=Kr(t),e=va(e),this.p.set(t,l*3);for(let a=0;a<3;a++)this.n[l*4+a]=ce(Math.round(e[a]*127),-127,127);this.t[l*2]=n,this.t[l*2+1]=s;for(let a=0;a<3;a++)this.c[l*4+a]=ce((r.length?r[a]:r)*160,0,255);return this.c[l*4+3]=ce(Su(t,e)*o*255,0,255),l}face(t,e,n){$n.flip?this.f.push(t,n,e):this.f.push(t,e,n)}grid(t,e,n,s,r){for(let o=0;o<e-1;o++)for(let l=0;l<n-1;l++){if(r?.(o,l))continue;let a=t+o*n+l;s?(this.face(a,a+1,a+n),this.face(a+1,a+n+1,a+n)):(this.face(a,a+n,a+1),this.face(a+1,a+n,a+n+1))}}},Fi=null,wt=!0,si=i=>Fi.shapes[i]||=new Mu;function Oc(i,t,e){let n=[Fi,wt];Fi={shapes:{},tiles:{pan:[],cover:[],disc:[],drip:[]}},wt=i,vu(t);try{return e(),Fi}finally{[Fi,wt]=n}}var ri=(...i)=>vu(i.reduce((t,e)=>Math.imul(t^Math.round(e*1e3),1540483477)^t>>>13,7)),Bc=i=>i.length?i:[i,i,i],Ma=[[0,.132],[.132,.287],[.287,.422],[.422,.563],[.563,.707],[.707,.851],[.851,1]],Dv=[[1,0,0],[0,1,0],[0,0,1]];function J(i,t,e,{R:n=Dv,r:s=.006,seg:r=1,grain:o=2,scale:l=1,tint:a=1,rough:c=0,lump:h=.15,col:p=null,skip:d="",even:f=!1,keep:g=!1}={}){let _=[it(),it()],u=Ze()<.5,m=f?1:it(.87,1.07),v=[it(-50,50),it(-50,50),it(-50,50)],S=e.map(E=>E/2),M=[...e].sort((E,C)=>E-C);if(!wt&&!g&&M[1]<.07)return;let T=si(i),w=Bc(a).map(E=>E*m),x=wt&&M[0]>.035;s=x?Math.min(s,Math.min(...S)*.95):0,wt||(c=0);let y=E=>{if(!x)return[-E,E];let C=c?Math.max(1,Math.ceil(2*(E-s)/r)):1,D=[-E];for(let N=0;N<=C;N++)D.push(-E+s+2*(E-s)*N/C);return D.push(E),D},R=S.map(y);for(let E=0;E<3;E++){let[C,D]=[0,1,2].filter(N=>N!==E);for(let N of[-1,1]){if(d.includes("xyz"[E]+(N<0?"-":"+")))continue;let P=E!==o?o:C,U=E!==o?C===o?D:C:D,B=T.k;for(let z of R[C])for(let et of R[D]){let k=[0,0,0];k[C]=z,k[D]=et,k[E]=N*S[E];let Y=[0,0,0],Q=k;if(Y[E]=N,x){let X=k.map((gt,bt)=>ce(gt,-(S[bt]-s),S[bt]-s));Y=be([k[0]-X[0],k[1]-X[1],k[2]-X[2]]),Q=kt(X,Y,s)}c&&(Q=kt(Q,Y,c*Ys(Q[0]+v[0],Q[1]+v[1],Q[2]+v[2],h)));let ht=k[U]/l+_[0]+E*.37,Tt=k[P]/l+_[1];p&&(ht=p[0]+.012+(p[1]-p[0]-.024)*ce((k[U]*(u?-1:1)+S[U])/(2*S[U]),0,1)),T.point(kt($r(n,Q),t),$r(n,Y),ht,Tt,w)}T.grid(B,R[C].length,R[D].length,N>0==(E===1))}}}function ct(i,t,e,n,{up:s=[0,0,1],mat:r="timber",...o}={}){let l=be(kt(t,i,-1));Math.abs(t0(l,s))>.95&&(s=[0,1,0]);let a=be(Dn(s,l));J(r,[0,1,2].map(c=>(i[c]+t[c])/2),[e,n,Math.hypot(...kt(t,i,-1))],{R:[a,Dn(l,a),l],r:.012,seg:.6,...o})}function _t(i,t,e,n,{r1:s=n,sides:r=10,rows:o=1,tint:l=1,scale:a=1,cap:c=!0,bulge:h=null,open:p=1,keep:d=!1}={}){let f=it(.9,1.05),g=[it(),it()];if(!wt){if(Math.max(n,s)<.035&&!d)return;r=Math.min(r,6),o=Math.min(o,5)}let _=kt(e,t,-1),u=Math.hypot(..._),m=be(_),v=be(Dn(Math.abs(m[1])<.9?[0,1,0]:[1,0,0],m)),S=Dn(m,v),M=si(i),T=M.k,w=Bc(l).map(y=>y*f),x=y=>h?h(y):n+(s-n)*y;for(let y=0;y<=o;y++){let R=y/o,E=x(R),C=(x(Math.min(1,R+.01))-x(Math.max(0,R-.01)))/(.02*u);for(let D=0;D<=r;D++){let N=D/r*2*Math.PI,P=kt(kt([0,0,0],v,Math.cos(N)),S,Math.sin(N));M.point(kt(kt(t,m,R*u),P,E),be(kt(P,m,-C)),N*Math.max(n,s)/a+g[0],R*u/a+g[1],w,p)}}if(M.grid(T,o+1,r+1,!0),!!c)for(let[y,R]of[[0,-1],[1,1]]){let E=m.map(U=>U*R),C=x(y),D=kt(t,m,y*u),N=M.point(D,E,g[0],g[1],w.map(U=>U*.8),p),P=[];for(let U=0;U<=r;U++){let B=U/r*2*Math.PI;P.push(M.point(kt(kt(D,v,C*Math.cos(B)),S,C*Math.sin(B)),E,g[0]+C*Math.cos(B)/a,g[1]+C*Math.sin(B)/a,w.map(z=>z*.8),p))}for(let U=0;U<r;U++)R>0?M.face(N,P[U],P[U+1]):M.face(N,P[U+1],P[U])}}function Ts(i,t,e,n,{uv:s=null,tint:r=1,flip:o=!1,both:l=!1,open:a=1,shade:c=null}={}){let h=si(i),p=Bc(r);wt||(e=Math.max(1,Math.ceil(e/3)),n=Math.max(1,Math.ceil(n/3)));for(let d of l?[1,-1]:[1]){let f=d>0===o,g=h.k;for(let _=0;_<=e;_++)for(let u=0;u<=n;u++){let m=_/e,v=u/n,S=.001,M=t(m,v),T=be(Dn(kt(t(m,Math.min(1,v+S)),t(m,Math.max(0,v-S)),-1),kt(t(Math.min(1,m+S),v),t(Math.max(0,m-S),v),-1)));f||(T=T.map(y=>-y));let w=s?s(m,v,M):[M[0],M[2]],x=c?c(m,v):1;h.point(M,T,w[0],w[1],p.map(y=>y*x),a)}h.grid(g,e+1,n+1,f)}}function he(i,t,e,n,s,r,{holes:o=[],tint:l=1,shift:a=0,wave:c=.007,back:h=!1}={}){let p=typeof s=="function"?s:()=>s,d=si(i),f=wt?.5:3,g=(x,y,R)=>{let E=[x,...R.filter(D=>D>x+.01&&D<y-.01).sort((D,N)=>D-N),y],C=[x];for(let D=1;D<E.length;D++){let N=Math.max(1,Math.ceil((E[D]-E[D-1])/f));for(let P=1;P<=N;P++)C.push(E[D-1]+(E[D]-E[D-1])*P/N)}return C},_=typeof s=="function",u=_?Math.max(p(t),p(e),p((t+e)/2)):s,m=g(t,e,[...o.flatMap(x=>[x[0],x[1]]),..._?[(t+e)/2]:[]]),v=g(n,u,o.flatMap(x=>[x[2],x[3]])),S=d.k,M=[0,h?1:-1,0],T=Bc(l),w=_?Math.min(p(t),p(e)):u;for(let x of v)for(let y of m){let R=!_||x<=w?x:n+(x-w)/(u-w)*(p(y)-w)+w-n;d.point([y,r+(c&&wt?c*Ys(y+a,R,3,1.3):0),R],M,y+a,Kr([0,0,R])[2],T)}d.grid(S,v.length,m.length,!h,(x,y)=>{let R=(m[y]+m[y+1])/2,E=(v[x]+v[x+1])/2;return o.some(C=>R>C[0]&&R<C[1]&&E>C[2]&&E<C[3])})}var Lv=.22,Jr=.165;function s0(i,t,e,n,s,r,o=1){$n.flip&&(e=e.map(h=>-h));let l=Kr(t),a=ce(.8+.3*(Ze()+Ze()-1),.4,1.15)*r,c=it(-.05,.07);Fi.tiles[i].push({m:[...va(e),...va(n).map(h=>h*o),...va(s),...l],c:[a*(1+c),a,a*(1-c)],n:va(s)})}function Oi(i,t,e,n,{keep:s=null,tint:r=.8,slip:o=.01,under:l=!0,rafters:a=.62,ends:c=!0,moss:h=0}={}){let p=Math.max(1,Math.round((e-t)/Lv)),d=(e-t)/p,f=Math.floor(n/Jr),g=(_,u)=>{let m=be(kt(i(_,u+.05),i(_,u-.05),-1)),v=be(kt(i(_+.05,u),i(_-.05,u),-1)),S=Dn(v,m);return S[2]<0&&(S=S.map(M=>-M),v=v.map(M=>-M)),[v,m,S]};for(let _=0;_<p;_++)for(let[u,m,v]of[["pan",t+(_+.25)*d,0],["cover",t+(_+.75)*d,.034]]){let S=it(.92,1.06)*r;if(wt){for(let M=0;M<f;M++){let T=M*Jr;if(s&&!s(m,T+Jr/2))continue;let[w,x,y]=g(m,T+.08),R=it(-.02,.02)-.1,E=be(kt(x,y,R)),C=be(kt(w,x,it(-.03,.03)));s0(u,kt(kt(i(m,T-(Ze()<o?it(.01,.05):0)),y,.055+v),w,it(-.004,.004)),C,E,Dn(C,E)[2]<0?Dn(E,C):Dn(C,E),S*(1-h*In(-.2,.8,Ys(m,T,1,.9))*.35))}if(c&&(!s||s(m,.02))){let[M,T,w]=g(m,.05);s0(u==="cover"?"disc":"drip",kt(i(m,-.006),w,.05+v),M,T,w,S)}}else{let M=0,T=n;if(s){for(;M<n&&!s(m,M);)M+=.1;for(T=M;T<n&&s(m,T);)T+=.1}if(T-M<.1)continue;let w=si("lane"),x=w.k,y=3,R=u==="cover"?[[-.07,0,-.8],[-.04,.045,-.4],[.04,.045,.4],[.07,0,.8]]:[[-.09,.02,.3],[.09,.02,-.3]];for(let C=0;C<=y;C++){let D=Wt(M,T,C/y),[N,,P]=g(m,ce(D,.05,n-.05));for(let[U,B,z]of R)w.point(kt(kt(i(m,D),N,U),P,.055+v+B),be(kt(P,N,z)),m+U,D,[S*.5,S*.5,S*.5])}let[E]=g(m,n/2);w.grid(x,y+1,R.length,E[0]*g(m,n/2)[1][1]-E[1]*g(m,n/2)[1][0]>0)}}if(l){let[_,u]=g((t+e)/2,n/2),m=_[0]*u[1]-_[1]*u[0]>0;for(let[v,S]of[[.012,1],[-.012,-1]]){let M=si("board"),T=M.k,w=wt?6:3,x=Math.max(2,Math.ceil((e-t)/(wt?.8:2)));for(let E=0;E<=w;E++)for(let C=0;C<=x;C++){let D=Wt(t,e,C/x),N=n*E/w;if(s)for(;N>0&&!s(D,N);)N-=.05;let P=g(D,ce(N,.05,n-.05))[2];M.point(kt(i(D,N),P,v),P.map(U=>U*S),N/2,D/2,.75)}let y=g(t,.1),R=Dn(kt(i(e,.1),i(t,.1),-1),y[1])[2]>0;M.grid(T,w+1,x+1,R===S>0)}}if(wt&&a)for(let _=0;_<Math.round((e-t)/.24);_++){let u=t+.12+_*.24;if(u>e-.05||s&&!s(u,a*.7))continue;let m=g(u,.1)[2];_t("timber",kt(i(u,.03),m,-.05),kt(i(u,a),m,-.05),.034,{sides:5,tint:.8})}}function l0(){let i={},t=[$n,Fi,wt];$n=r0,wt=!0;let e=s=>{Fi={shapes:{}},s(si("s"));let r=Fi.shapes.s;for(let o=0;o<r.k;o++)r.c[o*4+3]=255;return r},n=(s,r,o,l)=>a=>{let c=(s*s/4+r*r)/(2*r),h=Math.asin(Math.min(1,s/2/c)),p=f=>{let g=h*(f/l*2-1);return[[c*Math.sin(g),o*(c*Math.cos(g)-(c-r))],[Math.sin(g)*o,Math.cos(g)]]},d=a.k;for(let f of[0,Jr+.045])for(let g=0;g<=l;g++){let[_,u]=p(g);a.point([_[0],f,_[1]],[u[0],0,u[1]],_[0],f,.62)}a.grid(d,2,l+1,!0),d=a.k;for(let f of[0,-.02])for(let g=0;g<=l;g++){let[_]=p(g);a.point([_[0],0,_[1]+f],[0,-1,0],_[0],f,.6)}a.grid(d,2,l+1,!1)};return i.pan=e(n(.19,.036,-1,3)),i.cover=e(n(.145,.05,1,5)),i.disc=e(s=>{let o=s.point([0,-.012,.004],[0,-1,0],.5,.5,.42),l=[];for(let a=0;a<=10;a++){let c=a/10*2*Math.PI,h=Math.cos(c),p=Math.sin(c);l.push(s.point([h*.07,-.01,p*.054],be([h*.5,-1,p*.5]),h*.07,p*.05,.68))}for(let a=0;a<10;a++)s.face(o,l[a],l[a+1])}),i.drip=e(s=>{let r=[[-.088,0],[-.06,-.045],[0,-.08],[.06,-.045],[.088,0],[0,-.03]].map(([o,l])=>s.point([o,-.008,l],[o*3,-.95,l],o,l,.62));for(let[o,l]of[[0,1],[1,2],[2,3],[3,4]])s.face(r[5],r[o],r[l])}),[$n,Fi,wt]=t,i}function $s(i,t,e,n,s){if(!wt)return;let r=si("grass");for(let o=0;o<s;o++){let l=it(0,6.283),a=n*it(.45,1.15),c=.0022*(1+n*5),h=[Math.cos(l),Math.sin(l),0],p=[-h[1],h[0],0],d=kt([i,t,e],h,it(0,.02)),f=a*it(.15,.75),g=Ze()**2,_=it(.7,1.25),u=[Wt(.12,.36,g)*_,Wt(.2,.31,g)*_,Wt(.05,.13,g)*_],m=be(kt([0,0,1],h,.35)),v=r.k;for(let S=0;S<4;S++){let M=S/3,T=kt(kt(d,h,M*M*f),[0,0,1],(M-.3*M**3)*a),w=c*(1-M)**.6;r.point(kt(T,p,-w),m,0,M*n,u.map(x=>x*(.45+.55*M))),r.point(kt(T,p,w),m,0,M*n,u.map(x=>x*(.45+.55*M)))}r.grid(v,4,2,!1)}}function jr(i,t,e,n,s,r,{dir:o=0,folds:l=3}={}){let a=it(0,6);Ts("cloth",(c,h)=>{let p=.03*Math.sin(h*l*6.283+a)*(.4+c);return o?[i+p,t+h*n,e-c*s]:[i+h*n,t+p,e-c*s]},5,Math.max(6,Math.round(l*5)),{uv:(c,h)=>[h*n,c*s],tint:r})}var Ne=3.4,kc=2.2,me=2,Es=[0,1,0],Un=(i,t)=>i.length?i.map(e=>e*t):[i*t,i*t,i*t],ss=[.95,.92,.87];var Zn=(i,t,e,n,s,r,o,l={})=>J("board",[i,t,e],[n,s,r],{scale:2,col:Ma[Math.floor(Ze()*7)],tint:Un(o,it(.85,1.15)),r:.004,...l});function Ln(i,t,e,n,s,r,{w:o=.21,thick:l=.03,loose:a=.004,keep:c=!0}={}){let h=Math.max(1,Math.round((t-i)/o)),p=(t-i)/h;if(!wt){Ze(),J("board",[(i+t)/2,e,(n+s)/2],[t-i,l,s-n],{scale:2,tint:Un(r,.9),keep:c,even:!0});return}for(let d=0;d<h;d++)Zn(i+(d+.5)*p,e+it(-1,1)*a,(n+s)/2,p-.006,l,s-n,r)}function ye(i,t,e,n,s,r,{long:o=.75,tint:l=ss,rough:a=.004,grown:c=0}={}){let h=Math.max(1,Math.round((t-i)/o)),p=[0];for(let d=0;d<h;d++)p.push(p[d]+it(.7,1.35));for(let d=0;d<h;d++){let f=Wt(i,t,p[d]/p[h]),g=Wt(i,t,p[d+1]/p[h]),_=it(.78,1.05);J("stone",[(f+g)/2,s+r/2+it(-.006,.006),(e+n)/2],[g-f-.008,r,n-e-.006],{grain:0,r:.016,seg:.35,tint:Un(l,_),rough:a,scale:1.1,skip:"y+",keep:!0,even:!0}),Ze()<c&&$s(it(f,g),s-.01,n,it(.06,.18),7)}}function Bi(i,t,e,n,s,r,o,{tint:l=1,sides:a="fblr",shift:c=0}={}){let h={tint:l,wave:0};a.includes("f")&&he(i,t,e,r,o,n,{...h,shift:c}),a.includes("b")&&Mt([e,s],{quarter:2},()=>he(i,0,e-t,r,o,0,{...h,shift:c+3.1})),a.includes("l")&&Mt([t,s],{quarter:-1},()=>he(i,0,s-n,r,o,0,{...h,shift:c+5.3})),a.includes("r")&&Mt([e,n],{quarter:1},()=>he(i,0,s-n,r,o,0,{...h,shift:c+7.7}))}function Nn(i,t,e,n,s,{wood:r=1,kind:o="steps",lit:l=!1,foot:a=.24}={}){let h=e+(n-e)*a,p=i+.045,d=t-.045,f=a?h+.045/2:e+.045,g=n-.045,_={r:.004,tint:r},u={r:0,tint:Un(r,.9)};J(l?"lamp":"paper",[(p+d)/2,s+.022,(f+g)/2],[d-p,.004,g-f],{r:0,tint:wt?1:[.62,.58,.52],keep:!0,even:!0,skip:"x-x+z-z+"}),a&&J("board",[(i+t)/2,s+.008,(e+h)/2],[t-i-.045,.016,h-e],{scale:2,col:Ma[1],tint:Un(r,.95),keep:!0,skip:"y+"});for(let w of[i+.045/2,t-.045/2])ct([w,s,e],[w,s,n],.045,.045,{..._,up:Es,keep:!0});for(let w of[e+.045/2,n-.045/2,...a?[h]:[]])ct([p,s,w],[d,s,w],.04,.045,{..._,keep:!0});if(!wt)return;let v=d-p,S=g-f,M=(w,x,y)=>ct([w,s+.004,y],[x,s+.004,y],.014,.013,u),T=(w,x,y)=>ct([w,s+.004,x],[w,s+.004,y],.013,.014,{...u,up:Es});if(o==="grid"){let w=Math.max(2,Math.round(v/.1)),x=Math.max(3,Math.round(S/.13));for(let y=1;y<w;y++)T(p+v*y/w,f,g);for(let y=1;y<x;y++)M(p,d,f+S*y/x)}else if(o==="long"){let w=Math.max(3,Math.round(v/.065));for(let x=1;x<w;x++)T(p+v*x/w,f,g);for(let x of[.06,.12,.47,.53,.88,.94])M(p,d,f+S*x)}else{let w=Math.min(v,S)*.17;for(let x of[1,2]){let y=w*x;for(let R of[p+y,d-y])T(R,f+y,g-y);for(let R of[f+y,g-y])M(p+y,d-y,R)}for(let[x,y]of[[f,f+2*w],[g-2*w,g]])T((p+d)/2,x,y);for(let x of[.3,.5,.7])for(let[y,R]of[[p,p+2*w],[d-2*w,d]])M(y,R,f+S*x)}}var Zs=(i,t,e,n,s,r,{sill:o=!0,w:l=.11}={})=>{for(let a of[i,t])ct([a,s,e],[a,s,n],.14,l,{up:Es,tint:r,keep:!0,rough:.003});ct([i-.12,s-.01,n+.03],[t+.12,s-.01,n+.03],.16,.12,{tint:r,keep:!0,rough:.004}),o&&ct([i-.09,s-.03,e-.02],[t+.09,s-.03,e-.02],.2,.08,{tint:r,keep:!0,rough:.004})},c0=(i,t,e=.13)=>{ye(i,t,0,e,-.38,.42,{long:t-i,rough:.006})};function yi(i,t,e,n=.17,s=[1,1,1],r=.25){_t("iron",[i,t,e+n*1.1],[i,t,e+n+r],.006,{sides:4,cap:!1}),_t("glow",[i,t,e-n*.95],[i,t,e+n*.95],n,{sides:14,rows:8,bulge:o=>n*(.45+.55*Math.sqrt(Math.max(0,1-(o*2-1)**4))),tint:s,open:1,keep:!0});for(let o of[-1,1])_t("iron",[i,t,e+o*n*.92],[i,t,e+o*n*1.12],n*.5,{sides:10});if(wt)for(let o=0;o<5;o++)_t("cloth",[i+it(-.01,.01),t+it(-.01,.01),e-n*1.1],[i+it(-.02,.02),t,e-n*1.1-.16],.005,{sides:3,cap:!1,tint:[.5,.08,.05]})}var Qr=(i,t=[],e=i.foot)=>{let n=t.find(s=>s[2]<e);he(i.wall,0,me,e,Ne,.03,{holes:t,tint:i.tone,shift:i.shift});for(let[s,r]of n?[[0,n[0]],[n[1],me]]:[[0,me]])e&&r-s>.05&&(e>.4?(ye(s,r,0,.3,-.03,.12,{grown:i.age*.5}),ye(s,r,.3,e,-.02,.1)):ye(s,r,0,e,-.03,.12,{grown:i.age*.5}))},Nv={blank:i=>Qr(i),door(i){let t=[.52,1.48,0,2.2];Qr(i,[t]),Zs(t[0],t[1],0,t[3],.02,i.wood,{sill:!1}),Ln(t[0]+.05,t[1]-.05,.09,.1,t[3],Un(i.wood,.95),{w:.18});for(let e of[.5,1.7])Zn(1,.07,e,t[1]-t[0]-.14,.03,.1,i.wood,{grain:0});_t("iron",[1.32,.07,1.1],[1.32,.03,1.1],.035,{sides:8}),c0(.45,1.55)},gate(i){Qr(i,[[.2,1.8,0,2.55]]);for(let e of[.11,1.89])J("stone",[e,.02,1.25],[.2,.2,2.5],{tint:ss,r:.012,rough:.003,seg:.5,keep:!0});J("stone",[1,0,2.66],[2,.26,.28],{grain:0,tint:ss,r:.015,rough:.003,seg:.5,keep:!0});for(let[e,n]of[[2.84,.1],[2.9,.16]])J("stone",[1,-.02,e],[2+n,.3+n,.06],{grain:0,tint:ss,keep:!0});c0(.05,1.95,.16);for(let e of[0,1])Mt([e?1.8:.2,0,0],{mirrored:!!e},()=>{if(Ln(.02,.795,.1,.14,2.52,i.door,{w:.26,thick:.05,loose:0}),wt)for(let n=0;n<6;n++)for(let s=0;s<5;s++)_t("iron",[.1+s*.15,.08,.3+n*.4],[.1+s*.15,.05,.3+n*.4],.02,{sides:6,tint:1.2});if(_t("iron",[.66,.08,1.15],[.66,.045,1.15],.06,{sides:10}),wt)for(let n=0;n<12;n++){let s=n/12*6.283,r=(n+1)/12*6.283;_t("iron",[.66+.055*Math.sin(s),.035,1.08+.055*Math.cos(s)],[.66+.055*Math.sin(r),.035,1.08+.055*Math.cos(r)],.007,{sides:5,cap:!1,tint:1.6})}})},window(i){let t=[.42,1.58,1,2.4];if(Qr(i,[t]),i.wall==="brick")for(let[e,n,s,r,o]of[[.3,1.7,.88,1,-.05],[.32,1.68,2.4,2.56,-.03]])J("stone",[(e+n)/2,o+.1,(s+r)/2],[n-e,.2,r-s],{grain:0,tint:ss,keep:!0,rough:.003});else Zs(t[0],t[1],t[2],t[3],.02,i.wood);Nn(t[0]+.05,.997,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit}),Nn(1.003,t[1]-.05,t[2]+.02,t[3],.072,{wood:i.leaf,kind:i.lattice,lit:i.lit})},bars(i){let t=[.6,1.4,1.35,2.15];Qr(i,[t]),Zs(t[0],t[1],t[2],t[3],.02,i.wood);for(let e=1;e<6;e++)_t("timber",[t[0]+.8*e/6,.05,t[2]],[t[0]+.8*e/6,.05,t[3]],.02,{sides:7,tint:i.wood});J(i.lit?"lamp":"dark",[1,.12,1.75],[.8,.02,.8],{keep:!0})},boards(i){ye(0,me,0,.16,-.1,.2,{long:1}),ct([0,.03,.21],[me,.03,.21],.16,.1,{tint:i.wood,keep:!0}),Ln(.08,1.92,.05,.26,2.55,i.wood,{w:.2,loose:.008}),ct([0,.02,2.61],[me,.02,2.61],.15,.13,{tint:i.wood,keep:!0,rough:.003});for(let t of[0,1,2])Nn(.09+t*.61,.69+t*.61,2.68,3.3,.06,{wood:i.leaf,kind:"grid",lit:i.lit,foot:0});Zn(1,.015,1.35,1.9,.05,.09,i.wood,{grain:0,keep:!0})},leaves(i){ye(0,me,0,.16,-.12,.22,{long:1}),ct([0,.03,.2],[me,.03,.2],.14,.09,{tint:i.wood,keep:!0});for(let t=0;t<4;t++)Nn(.09+t*.455,.54+t*.455,.25,2.62,.05,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:.36});ct([0,.02,2.68],[me,.02,2.68],.14,.11,{tint:i.wood,keep:!0});for(let t of[0,1])Nn(.09+t*.91,1+t*.91,2.74,3.3,.06,{wood:i.leaf,kind:"grid",lit:i.lit,foot:0})},shop(i,t){ye(0,me,0,.16,-.1,.2,{long:1}),ct([0,.02,2.61],[me,.02,2.61],.15,.13,{tint:i.wood,keep:!0});for(let s of[0,1,2])Nn(.09+s*.61,.69+s*.61,2.68,3.3,.06,{wood:i.leaf,kind:"grid",lit:!0,foot:0});let e=2.4,n=Un(i.wood,.8);J("dark",[1,e+.03,1.5],[1.9,.02,3],{keep:!0});for(let s of[.045,1.955])J("dark",[s,e/2+.02,1.5],[.01,e,3],{keep:!0});J("board",[1,e/2,.13],[1.9,e,.06],{grain:1,scale:2,tint:n,keep:!0,even:!0}),Mt([0,0],{},()=>{Ln(.05,1.95,e,.16,2.9,n,{w:.24}),Mt([0,0],{quarter:1},()=>Ln(0,e,-.08,.16,2.9,n,{w:.24})),Mt([me,e],{quarter:-1},()=>Ln(0,e,-.08,.16,2.9,n,{w:.24})),J("board",[1,e/2,2.92],[1.9,e,.04],{grain:1,scale:2,tint:Un(n,.7),keep:!0,even:!0})}),J("board",[1,.55,.62],[1.5,.42,.9],{grain:0,scale:2,col:Ma[4],tint:i.wood,keep:!0}),Zn(1,.53,1.1,1.62,.54,.05,Un(i.wood,1.2),{grain:0,keep:!0});for(let s of[.95,1.5,2.05])Zn(1,e-.18,s,1.86,.3,.035,i.wood,{grain:0,keep:!0});Fv(i.trade,e);for(let s=0;s<3;s++)Zn(.13+s*.035,.02-s*.035,1.38,.2,.03,2.3,i.wood);yi(1,.9,2.45,.14,[1,.85,.6],.25)},hatch(i){let t=[.3,1.7,.95,2.1];Qr(i,[t]),Zs(t[0],t[1],t[2],t[3],.02,i.wood),Zn(1,-.12,.96,1.6,.42,.05,Un(i.wood,1.1),{grain:0,keep:!0}),J("dark",[1,.16,1.5],[1.5,.02,1.3],{keep:!0});let e=Xe(-1.05,0,0);J("board",[1,-.42,2.34],[1.38,.03,1],{R:e,scale:2,tint:i.wood,keep:!0});for(let n of[.4,1.6])ct([n,-.78,2.08],[n,-.02,1.35],.025,.025,{tint:i.wood});for(let n=0;n<4;n++)Sa(.5+n*.33,-.13,.985,it(.35,.55),n)}},Uv=[[.62,.42,.26],[.34,.2,.13],[.72,.74,.68],[.3,.36,.34]];function Sa(i,t,e,n,s=0){let r=Uv[s%4].map(l=>l*it(.8,1.1)),o=.5*n;_t("pot",[i,t,e],[i,t,e+o],.2*n,{sides:12,rows:9,bulge:l=>n*(.12+.1*Math.sin(Math.min(1,l*1.15)*2.7)-(l>.86?.02:0)+(l>.94?.02:0)),tint:r,keep:n>.8}),_t("cloth",[i,t,e+o],[i,t,e+o+.03*n],.13*n,{sides:10,tint:[.5,.12,.09],keep:n>.8})}function Fv(i,t){for(let e of[.97,1.52,2.07])for(let n=0;n<6;n++){let s=.28+n*.29;i==="cloth"?J("cloth",[s,t-.18,e+.14],[.24,.22,.28],{r:.03,tint:[[.12,.2,.42],[.55,.12,.1],[.8,.74,.6],[.2,.35,.3],[.55,.42,.16]][Math.floor(Ze()*5)]}):i==="lanterns"?_t("glow",[s,t-.18,e+.02],[s,t-.18,e+.32],.12,{sides:10,rows:6,bulge:r=>.13*Math.sqrt(Math.max(.1,1-(r*2-1)**4)),tint:[[1,.4,.3],[1,.9,.7],[.9,.75,.4]][n%3].map(r=>r*.5)}):i==="baskets"?_t("straw",[s,t-.18,e],[s,t-.18,e+it(.14,.26)],.13,{r1:.15,sides:10,tint:it(.7,1.1)}):Sa(s,t-.18,e,it(.42,.62),Math.floor(Ze()*4))}for(let e=0;e<3;e++){let n=.5+e*.45;i==="cloth"?J("cloth",[n,.55,1.17],[.36,.3,.09],{r:.03,tint:[[.12,.2,.42],[.75,.7,.58],[.5,.12,.1]][e]}):i==="baskets"?_t("straw",[n,.55,1.13],[n,.55,1.2],.15,{r1:.19,sides:12,tint:1}):Sa(n,.55,1.13,.4,e)}}var bu=(i,t=[])=>he(i.wallUp,0,me,0,kc,.03,{holes:t,tint:i.tone,shift:i.shift}),h0={blank:i=>bu(i),window(i){let t=[.5,1.5,.5,1.7];if(bu(i,[t]),i.wallUp==="brick")for(let[e,n,s,r]of[[.4,1.6,.4,.5],[.42,1.58,1.7,1.82]])J("stone",[1,.06,(s+r)/2],[n-e,.2,r-s],{grain:0,tint:ss,keep:!0});else Zs(t[0],t[1],t[2],t[3],.02,i.wood,{w:.08});Nn(t[0]+.03,.997,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0}),Nn(1.003,t[1]-.03,t[2]+.02,t[3],.07,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0})},shutters(i){let t=[.6,1.4,.55,1.65];if(bu(i,[t]),Zs(t[0],t[1],t[2],t[3],.02,i.wood,{w:.08}),Ze()<.5?.9:0){J(i.lit?"lamp":"dark",[1,.12,1.1],[.8,.02,1.1],{keep:!0});for(let n of[0,1])Mt([n?1.4:.6,-.02,0],{mirrored:!!n,angle:0},()=>Mt([0,0,0],{angle:-2.2},()=>Ln(0,.4,0,.57,1.64,i.leaf,{w:.13})))}else Ln(.62,1.38,.06,.57,1.64,i.leaf,{w:.19})},planks(i){Ln(.05,1.95,.04,.05,kc-.1,i.wood,{w:.19,loose:.007})},band(i){Ln(.05,1.95,.05,.05,.75,i.wood,{w:.24}),ct([0,.02,.8],[me,.02,.8],.14,.08,{tint:i.wood,keep:!0});for(let t=0;t<3;t++)Nn(.09+t*.61,.69+t*.61,.85,2,.05,{wood:i.leaf,kind:i.lattice,lit:i.lit,foot:0})},balcony(i){h0.band(i);let t=-.62,e=i.wood;ct([0,t,.92],[me,t,.92],.09,.07,{tint:e,keep:!0}),ct([0,t,.12],[me,t,.12],.06,.06,{tint:e,keep:!0}),ct([0,t,.7],[me,t,.7],.04,.045,{tint:e});for(let n=1;n<14;n++){let s=n/7;ct([s,t,.12],[s,t,.7],.022,.03,{up:Es,tint:e})}wt||J("board",[1,t,.42],[2,.01,.56],{tint:Un(e,.55),keep:!0,even:!0}),ct([.02,t,-.12],[.02,t,kc-.1],.1,.1,{up:Es,tint:e,keep:!0}),J("board",[1,t/2,-.03],[me,-t+.12,.06],{grain:0,scale:2,tint:e,keep:!0});for(let n of[.05,1.05])ct([n,0,-.12],[n,t-.12,-.12],.1,.13,{tint:e,keep:!0})}};function ki(i,t,e,n,{kind:s="plain",tint:r=.62}={}){let o=Math.max(2,Math.round((t-i)/.8)),l=c=>n(c)+(s==="plain"?.06:.22)*Math.abs((c-(i+t)/2)/((t-i)/2))**5,a=(c,h,p,d,f=.01)=>{for(let g=0;g<o;g++){let _=Wt(i,t,g/o),u=Wt(i,t,(g+1)/o);ct([_,e,l(_)+p],[u+.004,e,l(u)+p],c,h,{mat:"stone",r:f,tint:d,keep:!0,even:!0,skip:g&&g<o-1?"z-z+":""})}};if(a(.3,.16,.04,Un([1,1,1.02],r)),s==="plain"){a(.15,.07,.15,Un([1,1,1.02],r*.75));return}a(.2,.05,.145,.42),a(.1,.16,.24,.72),a(.22,.05,.345,.42),a(.13,.08,.41,.6,.03);for(let c of[0,1]){let h=c?t:i,p=c?1:-1;for(let d=0;d<4;d++)J("stone",[h+p*(.03+.1*d),e,l(h)+.36+.02*d+.025*d*d],[.2,.12-.016*d,.15-.02*d],{R:Xe(0,-p*.26*d,0),r:.025,tint:.5,keep:!0})}}function Ov(i,t,e,{out:n=1.05,drop:s=.5,wood:r=1,props:o=!0,tint:l=.8}={}){let a=Math.hypot(n,s);Oi((d,f)=>[d,-n+f*n/a,e-s+f*s/a+.02*Math.sin((d-i)*1.3)-.02],i,t,a,{tint:l,rafters:a-.08}),J("stone",[(i+t)/2,-.03,e+.09],[t-i,.16,.12],{grain:0,tint:.6,keep:!0});let h=-n+.24,p=e-s+.24*s/n-.14;if(ct([i,h,p],[t,h,p],.09,.12,{tint:r,keep:!0}),o)for(let d=i+.05;d<=t+.01;d+=me){let f=Math.min(d,t-.05);ct([f,.02,p-.02],[f,h-.12,p-.02],.08,.1,{tint:r,keep:!0}),ct([f,0,p-.62],[f,h+.06,p-.06],.07,.08,{tint:r,keep:!0})}Ce(i,t,-n,0,e-s,e-s+.1)}function Bv(i,t,e,n,{tone:s,front:r=.62,foot:o=.6,shift:l=0,mat:a="lime"}={}){let h=i+2*r,p=(d,f,g)=>{for(let[M,T]of[[.05,.02],[.1,.08]])J("stone",[(d+f)/2,.32/2,g+T],[f-d+2*M,.32+2*M,.058],{grain:0,tint:ss,keep:!0,even:!0});let _=.32/2,u=.38,m=d-.2,v=f+.2,S=Math.hypot(u,.24);for(let M of[-1,1])Oi((T,w)=>[T,_+M*(u-w*u/S),g+.1+w*.24/S],m,v,S,{tint:.72,under:!0,rafters:0,slip:0});ki(m,v,_,()=>g+.36,{kind:"plain",tint:.5});for(let[M,T]of[[m,-1],[v,1]])for(let w=0;w<3;w++)J("stone",[M+T*(.02+.09*w),_,g+.5+.03*w*w],[.14,.13-.02*w,.11-.015*w],{R:Xe(0,-T*.25*w,0),r:.02,tint:.45,keep:!0})};if(n==="round"){let d=_=>t+.35+(e+.25-t)*In(0,1,1-Math.abs(_-i/2)/(i*.42))**.8,f=wt?26:12,g=_=>-r*.5+(i+r)*_/f;Bi(a,0,i,0,.32,o,t-.4,{tint:s,shift:l});for(let _=0;_<f;_++){let u=g(_),m=g(_+1),v=S=>Wt(d(u),d(m),(S-u)/(m-u));he(a,u,m,t-.4,v,0,{tint:s,wave:0,shift:l}),Mt([m,.32],{quarter:2},()=>he(a,0,m-u,t-.4,S=>v(m-S),0,{tint:s,wave:0,shift:l})),ct([u,.32/2,d(u)+.04],[m,.32/2,d(m)+.04],.32+.22,.09,{mat:"stone",tint:.62,keep:!0,even:!0,r:.02}),ct([u,.32/2,d(u)+.13],[m,.32/2,d(m)+.13],.24,.1,{mat:"stone",tint:.45,keep:!0,even:!0,r:.03})}for(let[_,u]of[[g(0),-1],[g(f),1]])Mt([_,u<0?.32:0],{quarter:u},()=>he(a,0,.32,t-.4,d(_),0,{tint:s,wave:0}))}else{Bi(a,0,i,0,.32,o,t-.35,{tint:s,shift:l});let d=n==="step5"?2:1,f=h/(2*d+1),g=Array.from({length:d+1},(_,u)=>Wt(e+.42,t+.5,u/d));for(let _=-d;_<=d;_++){let u=-r+(_+d)*f,m=g[Math.abs(_)];if(Bi(a,u,u+f,0,.32,t-.35,m,{tint:s,shift:l+u,sides:"fblr"}),p(u,u+f,m),Math.abs(_)===d)for(let v=0;v<4;v++){let S=r*(v+1)/4;J("stone",[_<0?-S/2:i+S/2,.32/2,t-.7+.09*v],[S,.32+.02,.088],{grain:0,tint:ss,keep:!0,even:!0})}}}ye(0,i,0,.3,-.03,.12,{long:.9}),o>.4&&ye(0,i,.3,o,-.02,.1);for(let d of[[0,-1],[i,1]])Mt([d[0],d[1]<0?.32:0],{quarter:d[1]},()=>ye(0,.32,0,o,-.02,.1,{long:.4}))}var oe={plain:[1.25,1.2,1.12],dark:[.72,.62,.56],grey:[1.35,1.36,1.36],green:[.62,.92,.74],blue:[.62,.8,.95],red:[1.1,.58,.44]},kv={white:[1,.985,.95],cream:[1,.93,.78],ochre:[.98,.82,.55],blue:[.8,.9,.98],rose:[1,.84,.74],grey:[.86,.86,.84]},u0=i=>(i.inn?i.upper:i.ground).length*me+(i.gable&&i.gable!=="timber"?.64:0);function zc(i,t){let e={depth:8,wall:"lime",wallUp:i.wall||"lime",gable:"timber",tone:"white",wood:"plain",leafs:null,door:[.62,.5,.46],lattice:"steps",slope:.56,sag:.05,ridge:"plain",foot:.3,age:.4,eave:.75,jut:0,lit:!1,trade:"jars",tile:.8,pent:!1,upper:null,...i};e.tone=kv[e.tone]||e.tone,e.leaf=oe[e.leafs||e.wood],e.wood=oe[e.wood]||e.wood,e.inn&&(e.ground=e.upper.map(()=>null));let n=e.ground.length,s=e.gable!=="timber",r=s?.32:0,o=n*me,l=o+2*r,a=e.depth,c=e.upper?Ne+kc:Ne,h=a/2+e.eave,p=h*e.slope,d=e.eave/h,f=R=>p*(.76*R+.24*R*R),g=c+.16-f(d),_=g+p,u=s?0:.38,m=(R,E)=>-e.sag*Math.sin(Math.PI*E)-e.sag*1.4*E*Math.sin(Math.PI*ce(R/l,0,1)),v=R=>g+f(1-Math.abs(R-a/2)/h),S=R=>e.ground[R]==="shop";if(e.ground.forEach((R,E)=>R&&Ce(r+E*me,r+(E+1)*me,S(E)?2.4:.05,a,0,Ne)),e.ground.some((R,E)=>S(E))&&Ce(r,r+o,.1,a,2.95,Ne),e.upper&&Ce(r,r+o,.05-e.jut,a,Ne,c),s)for(let R of[0,l-r])Ce(R,R+r,-.1,a+.1,0,c+.6);for(let R=0;R<5;R++)for(let E of[0,1]){let C=-e.eave+h*R/5,D=-e.eave+h*(R+1)/5,N=v(C);Ce(-u,l+u,E?a-D:C,E?a-C:D,N-.06,N+.04)}e.ground.forEach((R,E)=>Mt([r+E*me,0],{},()=>{ri(t,E,1),e.shift=t*1.7+E*me,R&&Nv[R](e,E)})),e.upper&&e.upper.forEach((R,E)=>Mt([r+E*me,-e.jut,Ne],{},()=>{ri(t,E,2),e.shift=t*2.3+E*me,h0[R](e,E)})),ri(t,3);let M=e.wall!=="brick";if(M)for(let R=0;R<=n;R++){let E=r+ce(R*me,.08,o-.08);_t("stone",[E,-.02,0],[E,-.02,.2],.15,{r1:.13,tint:ss,sides:12,keep:!0}),ct([E,-.02,.18],[E,-.02,Ne],.17,.17,{up:Es,tint:e.wood,rough:.005+e.age*.006,keep:!0,r:.02}),e.upper&&ct([E,-.02-e.jut,Ne-.1],[E,-.02-e.jut,c+.05],.15,.15,{up:Es,tint:e.wood,rough:.005,keep:!0,r:.02})}if((M||e.upper)&&(ct([r,-.03-e.jut,Ne-.06],[r+o,-.03-e.jut,Ne-.06],.18,.2,{tint:e.wood,rough:.005,keep:!0}),ct([r,-.03-e.jut,c+.02],[r+o,-.03-e.jut,c+.02],.17,.18,{tint:e.wood,rough:.005,keep:!0})),e.jut){J("board",[r+o/2,-e.jut/2,Ne-.12],[o,e.jut,.05],{grain:0,scale:2,tint:e.wood,keep:!0,even:!0});for(let R=0;R<=n*2;R++){let E=r+ce(R*me/2,.06,o-.06);ct([E,.2,Ne-.2],[E,-e.jut-.12,Ne-.2],.1,.14,{tint:e.wood,keep:!0})}for(let R=0;R<=n;R++){let E=r+ce(R*me,.08,o-.08);ct([E,0,Ne-.85],[E,-e.jut+.05,Ne-.26],.08,.1,{tint:e.wood,keep:!0})}}e.pent&&Ov(r-(s?0:.2),r+o+(s?0:.2),Ne+.12,{wood:e.wood,tint:e.tile});let T=Math.max(0,e.jut);ri(t,4),Mt([l-r,a],{quarter:2},()=>{he(e.wall==="brick"?"brick":"lime",0,o,0,c,0,{tint:e.tone,shift:t})});for(let R of[0,1])Mt(R?[l,0]:[0,a],{quarter:R?1:-1},()=>{if(ri(t,5,R),s)return Bv(a,c,_,e.gable,{tone:e.tone,shift:t*3.1+R*11,foot:Math.max(.3,e.foot)});let E=e.side||(e.wall==="brick"?"brick":e.wall==="clay"?"clay":"lime"),C=t*3.7+R*13;he(E,0,a,e.foot,c,.03,{tint:e.tone,shift:C}),ye(0,a,0,e.foot,-.03,.12,{long:.9,grown:e.age*.6}),he(e.plankGable?"board":E,0,a,c,U=>v(U)-.06,.05,{tint:e.plankGable?Un(e.wood,.9):e.tone,shift:C});let D=e.wood,N={tint:D,keep:!0,rough:.005},P=Math.round(a/2);for(let U=0;U<=P;U++){let B=ce(U*a/P,.08,a-.08);ct([B,0,.1],[B,0,Math.max(c,U&&U<P?v(B)-.12:c)],.13,.15,{up:Es,...N})}if(ct([0,-.01,c],[a,-.01,c],.14,.17,N),e.upper&&ct([0,-.01,Ne],[a,-.01,Ne],.14,.17,N),ct([a*.25,-.01,v(a*.25)-.35],[a*.75,-.01,v(a*.25)-.35],.12,.14,N),e.jut){let[U,B]=R?[-e.jut,0]:[a,a+e.jut];he("board",U,B,Ne-.12,z=>v(z)-.06,.03,{tint:Un(D,.9),shift:B}),ct([U,-.01,Ne-.06],[B,-.01,Ne-.06],.12,.16,N),ct([U,-.01,c],[B,-.01,c],.12,.16,N)}e.sideWindow&&R===e.sideWindow-1&&Mt([a/2-1.2,.02,e.upper?Ne:1],{},()=>{Nn(.7,1.7,.4,1.6,-.03,{wood:e.leaf,kind:"grid",lit:e.lit,foot:0}),Zs(.7,1.7,.4,1.6,-.02,D)});for(let U of[0,1]){let B=U?a+e.eave:-e.eave,z=5;for(let et=0;et<z;et++){let k=Wt(B,a/2,et/z),Y=Wt(B,a/2,(et+1)/z);ct([k,-u+.03,v(k)-.12],[Y,-u+.03,v(Y)-.12],.035,.2,{tint:D,keep:!0,even:!0})}}if(wt)for(let U=0;U<a*e.age*5;U++)$s(it(0,a),-.06,0,it(.06,.24),8)});ri(t,6);let w=Math.hypot(h,p)*1.004,x=R=>(E,C)=>{let D=ce(C/w,0,1.02),N=-e.eave-y(R)+D*(h+y(R));return[E,R?a-N:N,g+f(D)+m(E,D)+.05*Math.abs((E-l/2)/(l/2+u))**6]},y=R=>R?0:T;for(let R of[0,1])Oi(x(R),-u+(s?r:0),l+u-(s?r:0),w,{tint:e.tile,slip:.004+e.age*.03,moss:e.age});if(ki(-u+(s?r:0),l+u-(s?r:0),a/2,R=>g+p+m(R,1)+.1,{kind:e.ridge}),wt&&e.age>.5)for(let R=0;R<o*4;R++){let E=it(0,l),C=it(.2,w-.3),D=x(0)(E,C);$s(D[0],D[1],D[2]+.1,it(.06,.2),7)}return{X:l,D:a,H:c,top:_,jut:e.jut}}var Mi=[0,1,0],Be=[.92,.89,.84],Pe=[.95,.9,.82],we=[.68,.67,.64],f0=[.6,.65,.5],Je=[.76,.3,.23],Ee=[.58,.24,.19],Jn=[.78,.44,.34];var Js=[.34,.38,.33],oi=[.48,.42,.31];function d0(i,t,e,n,s,r,o,{cell:l=.032,tint:a=Be,slopeY:c=null}={}){let h=wt?l:l*2.8,p=Math.max(4,Math.ceil((s-n)/h)+1),d=Math.max(4,Math.ceil((e-t)/h)+1),f=si(i),g=f.k,_=new Float32Array(p*d),u=1e-4;for(let S=0;S<p;S++)for(let M=0;M<d;M++){let T=M/(d-1),w=S/(p-1),x=o(t+(e-t)*T,n+(s-n)*w,T,w);_[S*d+M]=x,x>u&&(u=x)}let m=(S,M)=>_[ce(S,0,p-1)*d+ce(M,0,d-1)],v=a.length?a:[a,a,a];for(let S=0;S<p;S++)for(let M=0;M<d;M++){let T=M/(d-1),w=S/(p-1),x=Wt(t,e,T),y=Wt(n,s,w),R=m(S,M),E=(m(S,M+1)-m(S,M-1))/(2*(e-t)/(d-1)),C=(m(S+1,M)-m(S-1,M))/(2*(s-n)/(p-1)),D=.72+.32*ce(R/u,0,1);if(c){let N=c(w),P=c(1)-c(0),U=s-n,B=Math.hypot(P,U),z=-U/B,et=P/B,k=x,Y=N+z*R,Q=y+et*R,ht=be([-E,z-C*et,et+C*z]);f.point([k,Y,Q],ht,x/1.1,w*B/1.1,v.map(Tt=>Tt*D))}else{let N=be([-E,-1,-C]);f.point([x,r-R,y],N,x/1.1,y/1.1,v.map(P=>P*D))}}f.grid(g,p,d,!0)}function zv(i,t,e,n=.22){let s=n*2.55;J("stone",[i,t,e+.06],[s,s,.12],{r:.018,seg:.3,rough:.004,tint:Be,keep:!0}),_t("stone",[i,t,e+.11],[i,t,e+.31],n*1.24,{sides:wt?14:8,rows:wt?6:3,tint:Pe,keep:!0,bulge:r=>n*(1.22+.14*Math.sin(Math.PI*ce(r*1.15,0,1))-.18*In(.65,1,r))})}function ai(i,t,e,n,s=.19,{tint:r=Je,base:o=!0}={}){o&&zv(i,t,e,s);let l=o?e+.29:e;_t("redwood",[i,t,l],[i,t,n],s,{r1:s*.91,sides:wt?14:8,rows:wt?4:1,tint:r,keep:!0,scale:1.5}),wt&&_t("timber",[i,t,n-.14],[i,t,n-.04],s*1.04,{sides:12,tint:oe.dark})}function Ks(i,t,e,{scale:n=1,tint:s=Ee,beamTint:r=oe.dark}={}){let o=n;if(J("redwood",[i,t,e+.05*o],[.24*o,.24*o,.1*o],{r:.008,tint:s,keep:!0}),J("timber",[i,t,e+.14*o],[.58*o,.12*o,.1*o],{grain:0,r:.006,tint:r,keep:!0}),J("redwood",[i,t-.12*o,e+.16*o],[.13*o,.48*o,.1*o],{grain:1,r:.006,tint:s,keep:!0}),!!wt){for(let l of[-.23*o,.23*o])J("timber",[i+l,t,e+.22*o],[.11*o,.11*o,.07*o],{r:.005,tint:r});J("timber",[i,t-.22*o,e+.27*o],[.84*o,.12*o,.09*o],{grain:0,r:.005,tint:r}),ct([i,t+.18*o,e+.33*o],[i,t-.56*o,e+.21*o],.1*o,.11*o,{mat:"redwood",tint:s});for(let l of[-.34*o,0,.34*o])J("redwood",[i+l,t-.22*o,e+.34*o],[.11*o,.11*o,.07*o],{r:.005,tint:s})}}function p0(i,t,e,n,s,r){let o=(i+t)/2,l=(e+n)/2,a=t-i,c=n-e,h=r-s;if(Ce(i,t,e,n,s,r),J("stone",[o,l,s+h*.13],[a+.28,c+.28,h*.26],{grain:0,r:.022,seg:.6,rough:.006,tint:we,keep:!0}),J("stone",[o,l,s+h*.29],[a+.14,c+.14,h*.09],{grain:0,r:.02,seg:.6,tint:Be,keep:!0}),J("stone",[o,l,s+h*.56],[a-.06,c-.06,h*.46],{grain:0,r:.015,seg:.6,rough:.005,tint:we,keep:!0}),J("stone",[o,l,s+h*.84],[a+.16,c+.16,h*.11],{grain:0,r:.02,seg:.6,tint:Be,keep:!0}),J("stone",[o,l,r-h*.065],[a+.26,c+.26,h*.13],{grain:0,r:.024,seg:.6,rough:.004,tint:Pe,keep:!0}),wt){let p=Math.max(4,Math.round(a/1.9));for(let f=0;f<=p;f++){let g=Wt(i+.1,t-.1,f/p);for(let _ of[e-.01,n+.01])J("stone",[g,_,s+h*.56],[.22,.1,h*.45],{r:.012,tint:Be})}let d=Math.max(3,Math.round(c/1.9));for(let f=1;f<d;f++){let g=Wt(e+.1,n-.1,f/d);for(let _ of[i-.01,t+.01])J("stone",[_,g,s+h*.56],[.1,.22,h*.45],{r:.012,tint:Be})}}}function Si(i,t,e,{span:n=1.65,h:s=.92,tint:r=Be}={}){let o=t[0]-i[0],l=t[1]-i[1],a=Math.hypot(o,l);if(a<.2)return;let c=Math.atan2(l,o),h=Math.max(1,Math.round(a/n));Mt([i[0],i[1],e],{angle:c},()=>{for(let p=0;p<=h;p++){let d=a*p/h;J("stone",[d,0,s*.52],[.19,.19,s*1.04],{r:.018,seg:.3,rough:.004,tint:r,keep:!0}),J("stone",[d,0,s*1.06],[.23,.23,.06],{r:.015,tint:Pe,keep:!0}),_t("stone",[d,0,s*1.09],[d,0,s*1.29],.085,{sides:wt?10:6,rows:wt?6:3,tint:Pe,keep:!0,bulge:f=>.085*(.45+.65*Math.sin(Math.PI*Math.pow(f,.72)))*(1-.7*f*f*f)})}for(let p=0;p<h;p++){let d=a*p/h+.09,f=a*(p+1)/h-.09,g=f-d,_=(d+f)/2;if(!(g<.1)){if(J("stone",[_,0,.08],[g+.02,.16,.16],{grain:0,r:.015,tint:we,keep:!0}),J("stone",[_,0,s*.51],[g,.09,s*.62],{grain:0,r:.01,rough:.003,tint:we,keep:!0}),wt)for(let u of[-.048,.048])J("stone",[_,u,s*.72],[g*.82,.028,.055],{grain:0,r:.008,tint:r}),J("stone",[_,u,s*.28],[g*.82,.028,.055],{grain:0,r:.008,tint:r}),J("stone",[_,u,s*.5],[g*.26,.032,s*.26],{r:.015,tint:Pe});J("stone",[_,0,s*.88],[g+.02,.17,.11],{grain:0,r:.02,rough:.004,tint:Pe,keep:!0})}}})}function Hc(i=8.2,t=1){ri(t,41,i);let e=[.64,.6,.55],n=[],s=(f,g,_,u,m,v,S,M)=>{let T=f,w=be(g);for(let x=0;x<u;x++){let y=x/u,R=(x+1)/u,E=kt(T,w,m/u);_t("timber",T,E,_*(1-y*v),{r1:_*(1-R*v),sides:wt?M?7:10:6,cap:x===u-1,tint:e.map(C=>C*it(.88,1.08)),keep:M<2}),M===1&&x>=1&&n.push({p:E,r:.8+.55*(1-R)}),M===2&&x>=1&&n.push({p:E,r:.65+.35*(1-R)}),T=E,w=be([w[0]+it(-S,S),w[1]+it(-S,S),w[2]+(M===0?it(.02,.14):it(-.14,.18))])}return[T,w]};for(let f=0;f<6;f++){let g=f/6*6.283+it(-.25,.25);_t("timber",[Math.cos(g)*.62,Math.sin(g)*.62,-.05],[Math.cos(g)*.14,Math.sin(g)*.14,.72],.14,{r1:.085,sides:7,tint:e,keep:!0})}let r=[it(-.26,.26),it(-.24,.24),1],[o,l]=s([0,0,-.08],r,.37,6,i*.38,.28,.32,0),[a,c]=s(o,[-l[0]*.6+it(-.3,.3),-l[1]*.5+it(-.3,.3),.9],.25,5,i*.36,.56,.34,0);n.push({p:kt(a,[0,0,.42]),r:1.25});let h=11;for(let f=0;f<h;f++){let g=f/h*6.283+it(-.28,.28),_=f<5,u=_?it(.18,.48):it(.48,.92),m=_?wu([0,0,i*.28],o,it(.15,.95)):wu(o,a,it(.2,1)),[v]=s(m,[Math.cos(g)*.96,Math.sin(g)*.96,u],_?.14:.095,4,i*it(.24,.38),.7,.36,1);n.push({p:v,r:.95});for(let S of[-1,1]){let M=g+S*it(.45,.95),[T]=s(wu(m,v,it(.4,.82)),[Math.cos(M)*.88,Math.sin(M)*.88,it(.1,.52)],.06,3,i*it(.13,.21),.78,.38,2);n.push({p:T,r:.76})}}let p=si("cypress"),d=wt?48:16;for(let f of n)for(let g=0;g<d;g++){let _=it(0,6.283),u=it(-.35,.85),m=f.r*Math.pow(it(.1,1),.7),v=f.p[0]+Math.cos(_)*Math.cos(u)*m,S=f.p[1]+Math.sin(_)*Math.cos(u)*m,M=f.p[2]+Math.sin(u)*m*.52,T=be([v-f.p[0],S-f.p[1],(M-f.p[2])*1.4+.45]),w=be(Dn(T,Math.abs(T[2])<.9?[0,0,1]:[1,0,0])),x=Dn(w,T),y=(wt?it(.085,.165):it(.22,.36))*(.78+.32*f.r),R=y*it(1.25,1.75),E=ce((M-i*.3)/(i*.7),0,1),C=it(.68,1.16)*(.68+.38*E),D=[.085*C,.165*C,.082*C],N=[.135*C,.245*C,.115*C];for(let P of[0,1.15]){let U=Math.cos(P),B=Math.sin(P),z=kt(w.map(X=>X*U),x.map(X=>X*B)),et=be(kt(x.map(X=>X*U),w.map(X=>-X*B))),k=p.k,Y=kt([v,S,M],T,-R*.35),Q=kt(kt([v,S,M],T,R*.12),z,-y*.55),ht=kt(kt([v,S,M],T,R*.12),z,y*.55),Tt=kt(kt([v,S,M],T,R*.65),x,-R*.14);p.point(Y,et,.5,0,D),p.point(Q,et,0,.45,D.map(X=>X*1.06)),p.point(ht,et,1,.45,D.map(X=>X*1.06)),p.point(Tt,et,.5,1,N),p.face(k,k+1,k+2),p.face(k+1,k+3,k+2)}}}function wu(i,t,e){return[Wt(i[0],t[0],e),Wt(i[1],t[1],e),Wt(i[2],t[2],e)]}function Gc(i,t,e=0,{angle:n=0}={}){Mt([i,t,e],{angle:n},()=>{if(J("stone",[0,0,.16],[1.22,.72,.32],{r:.025,rough:.006,tint:we,keep:!0}),J("stone",[0,0,.38],[.98,.5,.14],{r:.02,tint:Be,keep:!0}),J("stone",[0,0,1.38],[.78,.22,1.88],{r:.018,rough:.004,tint:Pe,keep:!0}),_t("stone",[0,-.13,2.34],[0,.13,2.34],.42,{sides:wt?16:8,rows:1,tint:Be,keep:!0}),wt)for(let s=-3;s<=3;s++)J("stone",[s*.085,-.112,1.38],[.016,.012,1.48],{r:.003,tint:we})})}function to(i,t,e=0,{lit:n=!0}={}){Mt([i,t,e],{},()=>{_t("stone",[0,0,0],[0,0,.22],.36,{r1:.28,sides:6,tint:we,keep:!0}),_t("stone",[0,0,.2],[0,0,1.12],.13,{r1:.11,sides:6,rows:3,tint:Be,keep:!0,bulge:s=>.11+.03*Math.sin(s*Math.PI)}),_t("stone",[0,0,1.1],[0,0,1.24],.14,{r1:.3,sides:6,tint:Pe,keep:!0});for(let s=0;s<6;s++){let r=s/6*6.283;ct([Math.cos(r)*.2,Math.sin(r)*.2,1.22],[Math.cos(r)*.2,Math.sin(r)*.2,1.62],.045,.045,{mat:"stone",up:Mi,tint:Be,keep:!0})}_t(n?"glow":"paper",[0,0,1.26],[0,0,1.58],.12,{sides:8,tint:[1,.78,.48],keep:!0}),_t("stone",[0,0,1.6],[0,0,1.94],.44,{sides:6,rows:4,tint:we,keep:!0,bulge:s=>.44*(1-s)*(1-.25*Math.sin(Math.PI*s))+.05}),_t("stone",[0,0,1.92],[0,0,2.08],.07,{r1:.015,sides:6,tint:Pe,keep:!0})})}var m0=[0,1,0],Hv=[.92,.9,.85];function As(i,t,e,n,{long:s=1.1,wide:r=.5,tint:o=1,holes:l=[]}={}){let a=Math.round((t-i)/r),c=(t-i)/a;for(let h=0;h<a;h++)for(let p=e-it(0,s*.7);p<n-.02;){let d=it(.6,1.3)*s,f=Math.max(p,e),g=Math.min(p+d,n),_=it(.62,.95)*o,u=i+(h+.5)*c,m=-.07+it(-.006,.006);p+=d,!(g-f<.06||l.some(v=>u>v[0]&&u<v[1]&&g>v[2]&&f<v[3]))&&(J("stone",[u,(f+g)/2,m],[c-.014,g-f-.014,.14],{R:Xe(it(-.006,.006),it(-.008,.008),0),grain:1,r:.018,seg:.4,scale:1.25,tint:[_,_*.985,_*.95],rough:.005,lump:.3,skip:"z-",keep:!0,even:!0}),Ze()<.12&&$s(u-c/2,it(f,g),0,it(.03,.09),6))}Ts("mud",(h,p)=>[Wt(i,t,p),Wt(e,n,h),-.05],2,4,{uv:(h,p,d)=>[d[0]/1.4,d[1]/1.4],flip:!0,tint:.8})}function eo(i,t,e,n,s=-.02,r=1){let o=l=>Math.max(2,Math.round(l/.5));Ts("mud",(l,a)=>{let c=Wt(i,t,a),h=Wt(e,n,l);return[c,h,s+.014*Ys(c,h,0,.7)]},o(n-e),o(t-i),{uv:(l,a,c)=>[c[0]/1.4,c[1]/1.4],flip:!0,tint:r})}function rs(i,t,e,n,{lift:s=.55,flat:r=0,tint:o=.72,cut:l=0}={}){let a=c=>n*(.62*c+.38*c*c);for(let c=0;c<4;c++){let h=c%2?t:i,p=c%2?i:t,d=c%2?0:r,f=c%2?p-r:p,g=Math.hypot(f,n),_=m=>Wt(h,d,m),u=(m,v)=>{let S=ce(v/g,0,1),M=Math.max(.01,_(S)),T=ce(Math.abs(m)/M,0,1)**5*(1-S)**2;return[m*(1+.05*T),-p+S*f-.3*T,e+a(S)+s*T]};Mt([0,0],{quarter:c},()=>{let m=l?g*l:g;Oi(u,-h,h,m,{tint:o,slip:.006,rafters:.7,keep:(T,w)=>Math.abs(T)<=_(ce(w/g,0,1))});let v=9;for(let T=0;T<v;T++){let w=R=>{let E=g*R,C=u(_(R)*.999,E);return[C[0],C[1],C[2]+.14+(R===0?.1:0)]},x=T/v*(l||1),y=(T+1)/v*(l||1);ct(w(x),w(y),.17,.17,{mat:"stone",tint:.5,r:.04,keep:!0,even:!0})}let S=u(h,0),M=be([1,-1,0]);for(let T=0;T<4;T++)J("stone",[S[0]+M[0]*.09*T,S[1]+M[1]*.09*T,S[2]+.24+.05*T*T*.6],[.14-.02*T,.14-.02*T,.16-.02*T],{R:Xe(0,0,Math.PI/4),r:.03,tint:.45,keep:!0})})}}function Vc(i,t,e=0,n=.95){let s=[.9,.7,.58];Zn(i,t,e+.45,n,.17,.045,s,{grain:0,keep:!0});for(let r of[-1,1])for(let o of[-1,1])ct([i+r*(n/2-.06),t+o*.11,e],[i+r*(n/2-.13),t+o*.05,e+.43],.045,.045,{up:m0,tint:s,keep:!0})}function Wc(i,t,e=1){ct([i,t,0],[i,t,3.1],.11,.11,{up:m0,tint:oe.dark,keep:!0,r:.02}),ct([i,t,2.95],[i,t+.6*e,3],.07,.08,{tint:oe.dark,keep:!0}),J("stone",[i,t,.08],[.3,.3,.2],{tint:Hv,keep:!0}),yi(i,t+.5*e,2.5,.2,[1,.82,.55],.25)}var Xc=(i,t,e,n)=>Sa(i,t,0,e,n);var bi=-.32,ue={x0:-5.8,x1:5.8,y0:-17.2,y1:-12.8},js=1.15;function ba(i){let t=(ue.y0+ue.y1)/2,e=Math.abs(i-t),n=3,s=.65;return e>n?0:.76*ce((n-e)/(n-s),0,1)}function x0(i,t){return t<3.15||t>21.6?0:t>=6.15&&Math.abs(i)<=11.8?js:(Math.abs(i)<=2.45&&Math.abs(i)>=.58||Math.abs(i)>=6.5&&Math.abs(i)<=8.9)&&t>=3.15&&t<=6.15?js*ce((t-3.15)/3,0,1):0}function wa(i,t,e,n,{holes:s=[]}={}){As(i,t,e,n,{long:1.15,wide:.62,tint:.94,holes:s});for(let r=e;r<n-.1;r+=1.05){let o=r,l=Math.min(n,r+1.05),a=(o+l)/2;if(!s.some(c=>0>c[0]&&0<c[1]&&l>c[2]&&o<c[3])){for(let c of[-1.25,0,1.25]){let h=it(.84,1.02);J("stone",[c,a,-.042+it(-.003,.003)],[1.22,l-o-.016,.14],{grain:1,r:.016,seg:.45,rough:.004,tint:Pe.map(p=>p*h),skip:"z-",keep:!0,even:!0})}for(let c of[-2.02,2.02])J("stone",[c,a,-.025],[.24,l-o-.014,.16],{grain:1,r:.018,rough:.005,tint:we,skip:"z-",keep:!0,even:!0})}}}function _0(){let{x0:i,x1:t,y0:e,y1:n}=ue,s=(e+n)/2,r=t-i,o=n-e;Ts("mud",(a,c)=>[Wt(i,t,c),Wt(e,n,a),bi-.55],3,5,{uv:(a,c,h)=>[h[0]/1.6,h[1]/1.6],flip:!0,tint:.45});let l=a=>{for(let c=0;c<3;c++){let h=-.06-(c+1)*.34,p=In(0,1.4,c),d=[0,1,2].map(f=>Wt(Be[f],f0[f],p)*(1-.25*p));ye(0,a,h,h+.34,-.02,.32,{long:.85,tint:d,rough:.008,grown:c===0?.35:.1})}for(let c=0;c<a-.05;c+=1.45){let h=Math.min(1.45,a-c);J("stone",[c+h/2,.14,.04],[h-.012,.38,.16],{grain:0,r:.022,rough:.005,tint:Pe,keep:!0})}};Mt([i,n],{},()=>l(r)),Mt([t,e],{quarter:2},()=>l(r)),Mt([i,e],{quarter:1},()=>l(o)),Mt([t,n],{quarter:-1},()=>l(o));for(let a of[e-.18,n+.18])Si([i-.15,a],[-1.75,a],.08,{span:1.4,h:.68}),Si([1.75,a],[t+.15,a],.08,{span:1.4,h:.68});if(Si([i-.18,e-.15],[i-.18,n+.15],.08,{span:1.5,h:.68}),Si([t+.18,e-.15],[t+.18,n+.15],.08,{span:1.5,h:.68}),wt){let a=[[-4.1,s-.9],[-3.5,s+.8],[-2.7,s-1.1],[2.9,s+.7],[3.8,s-.8],[4.5,s+1],[-4.6,s+.3],[3.4,s+1.2]];for(let[c,h]of a){let p=it(.18,.32);_t("cypress",[c,h,bi+.012],[c,h,bi+.026],p,{sides:10,tint:[.22,.38,.18]})}}Mt([0,s],{},()=>{let f=bi-.95,g=7,_=(3.1-.65)/g;for(let u of[-1,1])for(let m=0;m<g;m++){let v=u*(3.1-(m+.5)*_),S=.78*(m+1)/g;for(let M of[-.76,.76])J("stone",[M,v,S-.09],[1.48,_+.04,.18],{grain:0,r:.018,seg:.35,rough:.005,tint:Pe.map(T=>T*it(.86,1.02)),keep:!0})}for(let u of[-.95,0,.95])J("stone",[u,0,.78-.08],[.94,.65*2,.2],{grain:1,r:.018,rough:.004,tint:Pe,keep:!0});for(let u of[0,1])Mt([0,0],{quarter:u?1:-1},()=>{for(let M=0;M<13;M++){let T=Wt(.45,Math.PI-.45,(M+.5)/13);J("stone",[Math.cos(T)*(1.75+.14),-1.55+.14,f+Math.sin(T)*(1.75+.14)],[.28,.34,.32],{R:Xe(0,-T,0),grain:2,r:.018,rough:.006,tint:Be.map(w=>w*(M%2?.93:1.04)),keep:!0})}for(let M of[-1,1])J("stone",[M*2.1,-1.55+.16,.02],[1.7,.28,.72],{grain:0,r:.02,rough:.008,tint:we,keep:!0});let S=[-3.1,-1.8,-.65,.65,1.8,3.1];for(let M of S){let T=ba(s+M);J("stone",[M,-1.55+.1,T+.42],[.2,.2,.86],{r:.02,rough:.004,tint:Be,keep:!0}),_t("stone",[M,-1.55+.1,T+.84],[M,-1.55+.1,T+1.02],.08,{sides:wt?10:6,rows:4,tint:Pe,keep:!0,bulge:w=>.08*(.45+.65*Math.sin(Math.PI*Math.pow(w,.7)))*(1-.7*w*w*w)})}for(let M=0;M<S.length-1;M++){let T=S[M],w=S[M+1],x=ba(s+T),y=ba(s+w),R=(T+w)/2,E=Math.hypot(w-T,y-x),C=Math.atan2(y-x,w-T);J("stone",[R,-1.55+.1,(x+y)/2+.4],[E-.16,.12,.56],{R:Xe(0,-C,0),grain:0,r:.018,rough:.005,tint:we,keep:!0}),J("stone",[R,-1.55+.1,(x+y)/2+.72],[E-.14,.17,.1],{R:Xe(0,-C,0),grain:0,r:.02,rough:.004,tint:Pe,keep:!0})}});Ts("stone",(u,m)=>{let v=Wt(.45,Math.PI-.45,u);return[Wt(-1.55+.08,1.55-.08,m),Math.cos(v)*1.75,f+Math.sin(v)*1.75]},18,4,{uv:(u,m)=>[u*5,m*2.5],tint:.56,flip:!0})})}function v0(){Ce(-7.8,-2.1,-5.4/2,5.4/2,0,4.6),Ce(2.1,7.8,-5.4/2,5.4/2,0,4.6),Ce(-7.8,7.8,-5.4/2,5.4/2,3.3,4.6+.6);for(let r of[-1,1])ye(-7.8,7.8,0,.22,r*(5.4/2+.35),.45,{long:1.1,tint:Be});J("stone",[0,0,.08],[15.6+.4,5.4+.4,.16],{grain:0,r:.02,tint:we,keep:!0});for(let[r,o]of[[-7.8,-2.1],[2.1,7.8]]){for(let l of[-5.4/2,5.4/2])Mt([r,l],{quarter:l>0?2:0},()=>{let a=o-r;l>0?Mt([-a,0],{},()=>{he("templeWall",0,a,.55,4.6,0,{tint:Jn,shift:r*1.3}),ye(0,a,.16,.56,-.05,.16,{long:.9,tint:Be})}):(he("templeWall",0,a,.55,4.6,0,{tint:Jn,shift:r*1.7}),ye(0,a,.16,.56,-.05,.16,{long:.9,tint:Be}))});for(let l of[r,o])Mt([l,-5.4/2],{quarter:l===r?-1:1},()=>{l===r?Mt([-5.4,0],{},()=>he("templeWall",0,5.4,.16,4.6,0,{tint:Jn,shift:l})):he("templeWall",0,5.4,.16,4.6,0,{tint:Jn,shift:l})})}for(let r of[-5.4/2,5.4/2])J("templeWall",[0,r,(3.35+4.6)/2],[4.4,.28,4.6-3.35],{tint:Jn,keep:!0});J("board",[0,0,3.36],[4.4,5.4,.08],{grain:1,tint:oe.dark,keep:!0});for(let r=-2.2;r<=2.2;r+=1.1)ct([-2.2,r,3.24],[2.2,r,3.24],.16,.22,{mat:"redwood",tint:Ee,keep:!0});let s=[-7.8+.25,-4.6,-2.05,2.05,4.6,7.8-.25];for(let r of[-5.4/2-.05,5.4/2+.05]){for(let o of s)ai(o,r,.15,4.6-.1,.19);ct([-7.8-.2,r,4.6-.15],[7.8+.2,r,4.6-.15],.22,.26,{mat:"redwood",tint:Ee,keep:!0});for(let o=-7.8+.6;o<=7.8-.5;o+=1.45)Mt([o,r,4.6-.02],{quarter:r>0?2:0},()=>Ks(0,0,0,{scale:.92}))}for(let r of[0,1])Mt([r?1.92:-1.92,-.45,.16],{mirrored:!!r,angle:r?.65:-.78},()=>{Ln(0,1.88,0,0,3.12,Je,{w:.26,thick:.08,loose:0});for(let o of[.22,1.55,2.95])ct([0,-.05,o],[1.88,-.05,o],.05,.11,{mat:"redwood",tint:Ee,keep:!0});if(wt)for(let o=0;o<5;o++)for(let l=0;l<6;l++)_t("bronze",[.22+l*.28,-.04,.55+o*.48],[.22+l*.28,-.085,.55+o*.48],.028,{sides:8,tint:oi});_t("bronze",[1.55,-.04,1.48],[1.55,-.09,1.48],.09,{sides:12,tint:oi,keep:!0})});for(let r of[-2.45,2.45])Mt([r,-5.4/2-.65,0],{},()=>{J("stone",[0,0,.24],[.56,1.15,.48],{r:.03,rough:.008,tint:we,keep:!0}),_t("stone",[-.18,-.08,.86],[.18,-.08,.86],.44,{sides:wt?18:10,tint:Pe,keep:!0}),J("stone",[0,.36,.72],[.34,.42,.54],{r:.04,tint:Be,keep:!0})});J("timber",[0,-5.4/2-.16,3.92],[2.5,.1,.92],{grain:0,r:.015,tint:oe.dark,keep:!0}),J("redwood",[0,-5.4/2-.19,3.92],[2.3,.05,.74],{grain:0,r:.01,tint:[.16,.13,.11],keep:!0}),Mt([0,0],{},()=>{rs(7.8+1.15,5.4/2+1.25,4.6+.15,2.95,{lift:.62,flat:7.8-1.9,tint:.72}),ki(-(7.8-1.9),7.8-1.9,0,()=>4.6+3.18,{kind:"fine",tint:.56})}),Mt([0,5.4/2],{},()=>{J("stone",[0,3.1/2,1.48/2],[6.2,3.1,1.48],{grain:0,r:.025,rough:.006,tint:we,keep:!0}),J("board",[0,3.1/2,1.48+.04],[6.2+.16,3.1+.16,.08],{grain:0,scale:2,tint:oe.dark,keep:!0});for(let a of[-6.2/2+.25,6.2/2-.25])ai(a,3.1-.22,1.48+.06,4.6+.2,.15);ct([-6.2/2,3.1-.22,4.6+.12],[6.2/2,3.1-.22,4.6+.12],.18,.22,{mat:"redwood",tint:Je,keep:!0});for(let a of[-2.2,-1.1,0,1.1,2.2])Mt([a,3.1-.22,4.6+.22],{quarter:2},()=>Ks(0,0,0,{scale:.78}));for(let a of[1.48+.16,1.48+.78])ct([-6.2/2+.25,3.1-.12,a],[6.2/2-.25,3.1-.12,a],.07,.07,{mat:"redwood",tint:Je,keep:!0});if(wt)for(let a=1;a<18;a++){let c=Wt(-2.8000000000000003,2.8000000000000003,a/18);ct([c,3.1-.12,1.48+.16],[c,3.1-.12,1.48+.78],.028,.028,{mat:"redwood",up:Mi,tint:Je})}Mt([0,3.1/2],{},()=>{rs(6.2/2+.85,3.1/2+.75,4.6+.32,1.75,{lift:.45,flat:6.2/2-1.2,tint:.74}),ki(-(6.2/2-1.2),6.2/2-1.2,0,()=>4.6+2.15,{kind:"fine",tint:.56})});for(let a of[-6.2/2+.55,6.2/2-.55])yi(a,3.1-.2,4.6-.55,.24,[1,.38,.22],.45)});for(let r of[-3.1,3.1])yi(r,-5.4/2-.55,3.35,.24,[1,.38,.22],.45)}function y0(i,t){Mt([i,t,0],{},()=>{Ce(-1.1,1.1,-1.1,1.1,0,2.4),_t("stone",[0,0,0],[0,0,.18],1.38,{r1:1.32,sides:8,tint:we,keep:!0}),_t("stone",[0,0,.18],[0,0,.34],1.12,{r1:1.06,sides:8,tint:Pe,keep:!0});for(let e=0;e<3;e++){let n=e/3*6.283+.52;_t("bronze",[Math.cos(n)*.62,Math.sin(n)*.62,.34],[Math.cos(n)*.42,Math.sin(n)*.42,.92],.12,{r1:.09,sides:10,tint:Js,keep:!0})}_t("bronze",[0,0,.78],[0,0,1.48],.58,{sides:wt?20:10,rows:wt?10:4,tint:Js,keep:!0,bulge:e=>.48+.22*Math.sin(Math.PI*ce(e*1.1,0,1))+(Math.abs(e-.85)<.06?.06:0)});for(let e of[-1,1])ct([e*.66,0,1.25],[e*.78,0,1.56],.08,.08,{mat:"bronze",tint:oi,keep:!0}),ct([e*.78,0,1.56],[e*.58,0,1.62],.07,.07,{mat:"bronze",tint:oi,keep:!0});if(_t("dark",[0,0,1.4],[0,0,1.47],.52,{sides:14,tint:.6,keep:!0}),_t("ember",[0,0,1.47],[0,0,1.5],.24,{sides:10,tint:[1,.28,.08],keep:!0}),wt)for(let e=0;e<11;e++){let n=e*1.9,s=it(.03,.28),r=it(-.04,.04),o=it(-.04,.04),l=it(.24,.38);_t("timber",[Math.cos(n)*s,Math.sin(n)*s,1.46],[Math.cos(n)*s+r,Math.sin(n)*s+o,1.46+l],.005,{sides:4,tint:[.5,.35,.2]}),_t("ember",[Math.cos(n)*s+r,Math.sin(n)*s+o,1.46+l],[Math.cos(n)*s+r,Math.sin(n)*s+o,1.475+l],.008,{sides:5,tint:[1,.25,.05]})}for(let e=0;e<8;e++){let n=e/8*6.283;ct([Math.cos(n)*.48,Math.sin(n)*.48,1.46],[Math.cos(n)*.46,Math.sin(n)*.46,2.02],.055,.055,{mat:"bronze",up:Mi,tint:Js,keep:!0})}_t("bronze",[0,0,1.98],[0,0,2.48],.82,{sides:8,rows:6,tint:Js,keep:!0,bulge:e=>.82*Math.pow(1-e,1.25)+.08*Math.pow(1-e,4)+.06}),_t("bronze",[0,0,2.45],[0,0,2.74],.09,{sides:10,rows:5,tint:oi,keep:!0,bulge:e=>.08*Math.sin(Math.PI*e)+.025})})}function M0(i){Ce(-2.6+.1,2.6-.1,-2.6+.1,2.6-.1,0,2.45),Ce(-2.6-.9,2.6+.9,-2.6-.9,2.6+.9,5.65,5.65+.4);for(let s=0;s<4;s++)Mt([0,0],{quarter:s},()=>{he("brick",-2.6,2.6,.55,2.45,-2.6,{holes:[[-.75,.75,0,1.85]],tint:.92,shift:s*5});for(let[l,a]of[[-2.6-.04,-.78],[.78,2.6+.04]])ye(l,a,0,.56,-2.6-.06,.24,{long:.8,tint:we,grown:.35});for(let l of[-.82,.82])J("stone",[l,-2.6,.94],[.18,.28,1.88],{tint:Be,r:.015,keep:!0});J("stone",[0,-2.6,1.94],[1.9,.3,.22],{grain:0,tint:Pe,r:.018,keep:!0}),J("dark",[0,-2.6+.35,.95],[1.52,.05,1.85],{keep:!0}),J("stone",[0,-2.6-.06,2.45+.06],[2.6*2+.24,.32,.16],{grain:0,tint:Pe,r:.02,keep:!0});for(let l of[-2.05,-.72,.72,2.05])ai(l,-2.05,2.45+.12,5.65+.15,.14);ct([-2.2,-2.05,5.65+.08],[2.2,-2.05,5.65+.08],.18,.22,{mat:"redwood",tint:Ee,keep:!0});for(let l of[-1.4,0,1.4])Mt([l,-2.05,5.65+.18],{},()=>Ks(0,0,0,{scale:.8}));for(let l of[2.45+.28,2.45+.98])ct([-2.05,-2.05,l],[2.05,-2.05,l],.08,.08,{mat:"redwood",tint:Je,keep:!0});if(wt)for(let l=1;l<16;l++){let a=Wt(-2,2,l/16);ct([a,-2.05,2.45+.28],[a,-2.05,2.45+.98],.028,.028,{mat:"redwood",up:Mi,tint:Je})}});if(J("board",[0,0,2.45+.14],[4.3,4.3,.1],{scale:2,tint:oe.dark,keep:!0}),J("dark",[0,0,5.65+.25],[4,4,.06],{keep:!0}),rs(3.55,3.55,2.45+.02,2.2,{lift:.46,cut:.44,tint:.72}),rs(3.35,3.35,5.65+.15,2.55,{lift:.64,tint:.7}),_t("bronze",[0,0,5.65+2.65],[0,0,5.65+3.62],.18,{sides:12,rows:12,tint:oi,keep:!0,bulge:s=>.05+.16*Math.max(0,Math.sin(s*9.5))*(1-s*.68)}),i==="bell"){for(let s of[-.95,.95])ct([s,0,2.45+.18],[s,0,5.65-.1],.18,.18,{mat:"timber",up:Mi,tint:oe.dark,keep:!0});ct([-1.2,0,5.65-.35],[1.2,0,5.65-.35],.22,.24,{mat:"timber",tint:oe.dark,keep:!0}),_t("bronze",[0,0,2.45+1.18],[0,0,2.45+2.38],.56,{sides:wt?24:12,rows:wt?14:6,tint:Js,keep:!0,bulge:s=>{let r=.56*(1-.34*Math.pow(s,.72))+(s<.1?.045*(1-s/.1):0),o=Math.abs(s-.28)<.025||Math.abs(s-.62)<.025?.025:0;return s>.92?.22*(1-(s-.92)/.08)+.04:r+o}}),_t("bronze",[0,0,2.45+2.36],[0,0,5.65-.35],.075,{sides:8,tint:oi,keep:!0}),_t("timber",[0,-1.75,2.45+1.52],[0,-.62,2.45+1.52],.095,{sides:10,tint:oe.plain,keep:!0});for(let s of[-1.52,-.85])_t("straw",[0,s,2.45+1.55],[0,s,5.65-.35],.018,{sides:6,tint:.9,keep:!0})}else{for(let s of[-.58,.58])ct([s,-.58,2.45+.18],[s,.58,2.45+.18],.12,.12,{mat:"redwood",tint:Ee,keep:!0}),ct([s,-.45,2.45+.22],[s,-.15,2.45+1.55],.1,.1,{mat:"redwood",tint:Je,keep:!0}),ct([s,.45,2.45+.22],[s,.15,2.45+1.55],.1,.1,{mat:"redwood",tint:Je,keep:!0});ct([-.62,0,2.45+.78],[.62,0,2.45+.78],.1,.1,{mat:"redwood",tint:Je,keep:!0}),_t("redwood",[-.52,0,2.45+1.72],[.52,0,2.45+1.72],.62,{sides:wt?24:12,rows:8,tint:Je,keep:!0,bulge:s=>.58+.12*Math.sin(Math.PI*s)});for(let s of[-.53,.53])_t("straw",[s,0,2.45+1.72],[s+Math.sign(s)*.04,0,2.45+1.72],.57,{sides:wt?22:10,tint:[1.18,1.06,.88],keep:!0})}yi(0,-2.28,5.65-.55,.22,[1,.4,.22],.45)}var S0=(i,t)=>Mt([i,t],{},()=>M0("bell")),b0=(i,t)=>Mt([i,t],{},()=>M0("drum"));function Tu(i=26,t=10){Ce(0,i,3.6-.35,3.6,0,3.55+.6),Ce(0,i,-.8,3.6+.5,3.55,3.55+.4),ye(0,i,0,.22,-.15,.36,{long:1.05,tint:Pe}),As(.05,i-.05,.05,3.6-.25,{long:.9,wide:.55,tint:.88}),he("templeWall",0,i,.65,3.55,3.6-.18,{tint:Jn,shift:i}),ye(0,i,.22,.68,3.6-.26,.14,{long:.95,tint:we});for(let c=0;c<=t;c++){let h=i*c/t;if(ai(h,.12,.22,3.55-.08,.15),ct([h,.12,3.55-.12],[h,3.6-.2,3.55-.12],.15,.18,{mat:"redwood",tint:Ee,keep:!0}),c<t&&c!==4&&c!==5){let p=h+.18,d=i*(c+1)/t-.18;if(Zn((p+d)/2,.18,.22+.46,d-p,.34,.05,Ee,{grain:0,keep:!0}),ct([p,-.02,.22+.86],[d,-.02,.22+.86],.06,.06,{mat:"redwood",tint:Je,keep:!0}),wt)for(let f=1;f<8;f++){let g=Wt(p,d,f/8);ct([g,.02,.22+.46],[g,-.02,.22+.86],.025,.025,{mat:"redwood",up:Mi,tint:Je})}}c%2===1&&c<t&&yi(h,-.25,3.55-.68,.19,[1,.42,.22],.38)}ct([-.2,.12,3.55-.12],[i+.2,.12,3.55-.12],.18,.22,{mat:"redwood",tint:Ee,keep:!0});for(let c=.8;c<i-.5;c+=1.65)Ks(c,.12,3.55-.02,{scale:.75});for(let c of[i*.22,i*.5,i*.78])Mt([c,3.6-.62,.22],{},()=>{J("timber",[0,.15,.52],[1.45,.58,1.04],{grain:0,r:.012,tint:oe.dark,keep:!0}),J("dark",[0,.36,1.62],[1.22,.05,1.15],{keep:!0});for(let h of[-.62,.62])J("redwood",[h,.15,1.62],[.08,.48,1.18],{tint:Ee,keep:!0});J("redwood",[0,.12,2.24],[1.48,.62,.12],{grain:0,tint:Je,keep:!0}),_t("bronze",[0,.06,1.04],[0,.06,1.24],.12,{r1:.14,sides:10,tint:Js,keep:!0})});let r=3.6/2+.9,o=1.65,l=Math.hypot(r,o),a=c=>(h,p)=>{let d=ce(p/l,0,1),f=-.9+d*r;return[h,c?3.6-f:f,3.55+.18+o*(.72*d+.28*d*d)]};for(let c of[0,1])Oi(a(c),-.35,i+.35,l,{tint:.74,slip:.015,moss:.5,rafters:.65});ki(-.35,i+.35,3.6/2,()=>3.55+.18+o+.12,{kind:"plain",tint:.54})}function g0(i,t,e,{scale:n=1,role:s="judge",robeTint:r=[.46,.24,.2],trimTint:o=[.58,.46,.3],angle:l=0}={}){Mt([i,t,e],{angle:l},()=>{let a=n;J("timber",[0,0,.26*a],[.92*a,.82*a,.52*a],{r:.02,tint:oe.dark,keep:!0}),J("redwood",[0,0,.55*a],[1*a,.88*a,.09*a],{r:.015,tint:Ee,keep:!0}),s==="god"&&(J("redwood",[0,.36*a,1.38*a],[1.05*a,.1*a,1.62*a],{r:.02,tint:Ee,keep:!0}),J("timber",[0,.34*a,2.24*a],[1.22*a,.16*a,.16*a],{grain:0,r:.03,tint:o,keep:!0})),_t("redwood",[0,-.06*a,.58*a],[0,-.02*a,1.24*a],.42*a,{r1:.31*a,sides:wt?14:8,rows:5,tint:r,keep:!0,bulge:h=>a*(.42-.11*h+.035*Math.sin(h*9))});for(let h of[-1,1])_t("redwood",[h*.26*a,.04*a,1.54*a],[h*.29*a,-.26*a,1.18*a],.13*a,{r1:.17*a,sides:wt?10:6,tint:r,keep:!0});_t("redwood",[0,.02*a,1.18*a],[0,.04*a,1.72*a],.3*a,{r1:.24*a,sides:wt?12:8,rows:4,tint:r,keep:!0}),J("cloth",[0,-.23*a,1.46*a],[.24*a,.04*a,.22*a],{r:.01,tint:o,keep:!0}),_t("bronze",[0,0,1.2*a],[0,0,1.28*a],.32*a,{sides:12,tint:o,keep:!0});let c=[.76,.69,.6];_t("timber",[0,.02*a,1.7*a],[0,.01*a,2.02*a],.135*a,{sides:wt?14:8,rows:6,tint:c,keep:!0,bulge:h=>.135*a*(.62+.42*Math.sin(Math.PI*h))}),(s==="god"||Ze()<.65)&&J("timber",[0,-.11*a,1.66*a],[.12*a,.06*a,.26*a],{r:.025,tint:[.18,.16,.15],keep:!0}),_t("dark",[0,.02*a,1.98*a],[0,.03*a,2.22*a],.155*a,{r1:.12*a,sides:12,rows:3,tint:[.22,.2,.19],keep:!0});for(let h of[-1,1])J("dark",[h*.28*a,.05*a,2.04*a],[.34*a,.035*a,.075*a],{r:.012,tint:[.24,.22,.21],keep:!0});s==="god"?J("stone",[0,-.34*a,1.44*a],[.1*a,.025*a,.46*a],{r:.008,tint:[.85,.88,.8],keep:!0}):(Mt([.28*a,-.34*a,1.24*a],{angle:.18},()=>{J("paper",[-.09*a,0,0],[.18*a,.24*a,.025*a],{R:Xe(.25,.22,0),tint:[.88,.82,.7],keep:!0}),J("paper",[.09*a,0,0],[.18*a,.24*a,.025*a],{R:Xe(.25,-.22,0),tint:[.88,.82,.7],keep:!0})}),_t("timber",[-.3*a,-.3*a,1.18*a],[-.34*a,-.36*a,1.62*a],.015*a,{sides:6,tint:oe.plain,keep:!0}),_t("dark",[-.34*a,-.36*a,1.62*a],[-.35*a,-.37*a,1.7*a],.02*a,{r1:.004*a,sides:6,keep:!0}))})}function Gv(i,t,e){Mt([i,t,e],{},()=>{ct([-3.1/2,0,0],[3.1/2,0,0],.11,.11,{mat:"timber",tint:oe.dark,keep:!0}),ct([-3.1/2,0,1.05],[3.1/2,0,1.05],.11,.11,{mat:"timber",tint:oe.dark,keep:!0}),ct([-3.1/2,0,1.05*.67],[3.1/2,0,1.05*.67],.09,.08,{mat:"timber",tint:oe.dark,keep:!0});for(let o of[-3.1/2,3.1/2])ct([o,0,0],[o,0,1.05],.11,.11,{mat:"timber",up:Mi,tint:oe.dark,keep:!0});for(let o of[-3.1*.38,3.1*.38])_t("iron",[o,0,1.05],[o,0,1.05+.55],.016,{sides:6,keep:!0});for(let o=0;o<13;o++){let l=Wt(-1.33,1.33,o/12);if(_t("timber",[l,0,.05],[l,0,1.05-.05],.015,{sides:6,tint:oe.plain,keep:!0}),!wt)continue;let a=o%3===0?1:0,c=(o*2+1)%4;for(let h=0;h<2;h++){let p=h<a?.7785000000000001+h*.085:.9500000000000001-(1-h)*.085;_t("timber",[l,0,p-.036],[l,0,p+.036],.068,{sides:10,rows:3,tint:[.85,.64,.42],bulge:d=>.03+.048*Math.sin(Math.PI*d)})}for(let h=0;h<5;h++){let p=h<c?.6235000000000002-h*.085:.1+(4-h)*.085;_t("timber",[l,0,p-.036],[l,0,p+.036],.068,{sides:10,rows:3,tint:[.85,.64,.42],bulge:d=>.03+.048*Math.sin(Math.PI*d)})}}})}function w0(){let n=js,s=8.4,r=s+12,o=-11.8,l=11.8,a=6.2,c=21.6;p0(o,l,a,c,0,n),As(o+.15,l-.15,a+.15,c-.15,{long:1,wide:.6,tint:.9}),Si([o+.1,a+.12],[-8.95,a+.12],n,{span:1.45}),Si([-6.45,a+.12],[-2.5,a+.12],n,{span:1.4}),Si([2.5,a+.12],[6.45,a+.12],n,{span:1.4}),Si([8.95,a+.12],[l-.1,a+.12],n,{span:1.45}),Si([o+.12,a+.12],[o+.12,c-.12],n,{span:1.65}),Si([l-.12,a+.12],[l-.12,c-.12],n,{span:1.65});let h=(u,m)=>{let M=n/8;for(let T=0;T<8;T++){let w=3.2+(T+.5)*.375,x=(T+1)*M;J("stone",[(u+m)/2,w,x/2],[m-u,.375+.04,x],{grain:0,r:.018,seg:.4,rough:.005,tint:Pe.map(y=>y*it(.9,1.02)),keep:!0,skip:"z-"})}for(let T of[u-.14,m+.14]){let w=Math.atan2(n,3);J("stone",[T,4.7,n*.52],[.28,Math.hypot(3,n),.38],{R:Xe(w,0,0),grain:1,r:.02,tint:Be,keep:!0}),J("stone",[T,3.16,.34],[.3,.3,.68],{r:.022,tint:Pe,keep:!0})}};h(-8.8,-6.6),h(6.6,8.8),h(-2.45,-.68),h(.68,2.45);{let u=Math.atan2(n,3);J("stone",[0,4.7,n*.44-.09],[1.34,Math.hypot(3,n),.4],{R:Xe(u,0,0),grain:1,r:.02,tint:we,keep:!0}),d0("stone",-.62,.62,.14,n+.08,0,(m,v,S,M)=>{let T=Math.min(S,1-S,M,1-M),w=In(0,.06,T)*(1-In(.06,.11,T))*.052,x=Math.exp(-Math.pow((m-.19*Math.sin(M*11))/.14,2))*.068*In(.1,.25,M)*In(.95,.78,M),y=Math.exp(-(m*m+Math.pow((M-.84)*2.4,2))/.028)*.072,R=(.5+.5*Math.sin(m*16+Math.cos(M*18)*2.2)*Math.cos(M*15-Math.abs(m)*9))*.036*In(.08,.18,T),E=(.5+.5*Math.sin(m*24)*Math.sin(M*40))*.032*(1-In(.08,.24,M));return .012+w+x+y+R+E},{cell:.032,tint:Pe,slopeY:m=>Wt(3.22,6.18,m)})}Ce(-20/2,-2.1,s-.1,s+.25,n,n+5.4),Ce(2.1,20/2,s-.1,s+.25,n,n+5.4),Ce(-20/2,20/2,r-.25,r+.1,n,n+5.4),Ce(-20/2-.1,-20/2+.25,s,r,n,n+5.4),Ce(20/2-.25,20/2+.1,s,r,n,n+5.4),Ce(-20/2-1.5,20/2+1.5,s-1.5,r+1.5,n+5.4+.1,n+5.4+.6);let p=[-20/2+.2,-6.2,-2.35,2.35,6.2,20/2-.2];for(let u of p)ai(u,s-1.15,n,n+5.4-.15,.22),ai(u,s,n,n+5.4-.05,.21),ai(u,r,n,n+5.4-.05,.21);for(let u of[s+4,s+8])for(let m of[-20/2+.2,20/2-.2])ai(m,u,n,n+5.4-.05,.21);for(let u of[-6.2,-2.35,2.35,6.2])for(let m of[s+4.2,s+8.6])ai(u,m,n,n+5.4+1.35,.24,{tint:Ee});ct([-20/2-.3,s-1.15,n+5.4-.18],[20/2+.3,s-1.15,n+5.4-.18],.26,.3,{mat:"redwood",tint:Ee,keep:!0});for(let u=-20/2+.4;u<=20/2-.3;u+=1.48)Ks(u,s-1.15,n+5.4-.02,{scale:1});for(let u of p)ct([u,s-1.15,n+5.4-.22],[u,s,n+5.4-.22],.2,.24,{mat:"redwood",tint:Ee,keep:!0});he("templeWall",-2.35,2.35,n+3.35,n+5.4,s,{tint:Jn,shift:11});for(let u of[0,1])Mt([u?2.05:-2.05,s+.12,n],{mirrored:!!u,angle:u?1.25:-1.32},()=>{Ln(0,2.02,0,.04,3.28,Je,{w:.28,thick:.08,loose:0});for(let m of[.25,1.65,3.1])ct([0,-.05,m],[2.02,-.05,m],.05,.11,{mat:"redwood",tint:Ee,keep:!0});if(wt)for(let m=0;m<5;m++)for(let v=0;v<6;v++)_t("bronze",[.24+v*.3,-.04,.55+m*.52],[.24+v*.3,-.085,.55+m*.52],.028,{sides:8,tint:oi});_t("bronze",[1.68,-.04,1.56],[1.68,-.09,1.56],.09,{sides:12,tint:oi,keep:!0})});for(let[u,m]of[[-6,-2.55],[2.55,6]]){ye(u,m,n,n+.92,s-.04,.24,{long:.9,tint:we}),he("templeWall",u,m,n+3.6,n+5.4,s,{tint:Jn,shift:u});for(let v=0;v<4;v++){let S=Wt(u+.04,m-.04,v/4),M=Wt(u+.04,m-.04,(v+1)/4);Nn(S,M-.02,n+.94,n+3.55,s+.04,{wood:Ee,kind:"steps",lit:!1,foot:.18})}}for(let[u,m]of[[-20/2+.2,-6.4],[6.4,20/2-.2]])ye(u,m,n,n+.92,s-.04,.24,{long:.9,tint:we}),he("templeWall",u,m,n+.92,n+5.4,s,{holes:[[(u+m)/2-.9,(u+m)/2+.9,n+2,n+3.5]],tint:Jn,shift:u*2}),Nn((u+m)/2-.9,(u+m)/2+.9,n+2,n+3.5,s+.05,{wood:Ee,kind:"grid",lit:!1,foot:0});for(let u of[0,1]){let m=u?9.85:-9.85;Mt([m,u?s:r],{quarter:u?1:-1},()=>{he("templeWall",0,12,n+.7,n+5.4,0,{tint:Jn,shift:31+u*17}),ye(0,12,n,n+.72,-.05,.18,{long:1,tint:we})}),Mt([m+(u?-.24:.24),u?r:s],{quarter:u?-1:1},()=>{he("limeOld",0,12,n,n+5.4,0,{tint:[.82,.75,.66],shift:51+u*13,wave:0})})}he("limeOld",-20/2+.2,20/2-.2,n,n+5.4,r-.24,{holes:[[-.85,.85,n,n+2.55]],tint:[.8,.73,.64],shift:77,wave:0}),Mt([20/2,r],{quarter:2},()=>{he("templeWall",0,20,n+.7,n+5.4,0,{holes:[[20/2-.85,20/2+.85,n,n+2.55]],tint:Jn,shift:83}),ye(0,20,n,n+.72,-.05,.18,{long:1,tint:we})}),J("dark",[0,r+.1,n+1.28],[1.75,.06,2.55],{keep:!0});for(let u of[-6.2,-2.35,2.35,6.2]){ct([u,s,n+5.4-.12],[u,r,n+5.4-.12],.28,.34,{mat:"timber",tint:oe.dark,keep:!0}),ct([u,s+2.2,n+5.4+.95],[u,r-2.2,n+5.4+.95],.24,.28,{mat:"timber",tint:oe.dark,keep:!0});for(let m of[s+2.4,r-2.4])ct([u,m,n+5.4-.02],[u,m,n+5.4+.98],.18,.18,{mat:"redwood",up:Mi,tint:Ee,keep:!0});ct([u,s+4.4,n+5.4+1.85],[u,r-4.4,n+5.4+1.85],.2,.22,{mat:"timber",tint:oe.dark,keep:!0}),ct([u,(s+r)/2,n+5.4+1.85],[u,(s+r)/2,n+5.4+2.7],.16,.16,{mat:"redwood",up:Mi,tint:Ee,keep:!0})}for(let[u,m]of[[s+.5,n+5.4+.2],[s+2.6,n+5.4+1.2],[s+4.8,n+5.4+2.1],[(s+r)/2,n+5.4+2.75],[r-4.8,n+5.4+2.1],[r-2.6,n+5.4+1.2],[r-.5,n+5.4+.2]])ct([-20/2,u,m],[20/2,u,m],.18,.18,{mat:"timber",tint:oe.dark,keep:!0});let d=(s+r)/2;J("board",[0,s+.75,n+5.4+.08],[20+.4,2.2,.1],{grain:0,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),J("board",[0,r-.75,n+5.4+.08],[20+.4,2.2,.1],{grain:0,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),J("board",[-20/2+.85,d,n+5.4+.08],[2.4,12+.4,.1],{grain:1,scale:2,tint:[.42,.35,.3],keep:!0,even:!0}),J("board",[20/2-.85,d,n+5.4+.08],[2.4,12+.4,.1],{grain:1,scale:2,tint:[.42,.35,.3],keep:!0,even:!0});{let v=n+5.4+1.15;J("board",[0,d-10.5/2,n+5.4+1.35],[17.9+.4,.16,2.95],{grain:0,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),J("board",[0,d+10.5/2,n+5.4+1.35],[17.9+.4,.16,2.95],{grain:0,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),J("board",[-17.9/2,d,n+5.4+1.55],[.16,10.5+.4,3.45],{grain:1,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),J("board",[17.9/2,d,n+5.4+1.55],[.16,10.5+.4,3.45],{grain:1,scale:2,tint:[.34,.27,.23],keep:!0,even:!0}),J("board",[0,d-10.5*.25,v+2.05],[17.9+.6,10.5*.62,.1],{R:Xe(.42,0,0),grain:0,scale:2,tint:[.36,.29,.24],keep:!0,even:!0}),J("board",[0,d+10.5*.25,v+2.05],[17.9+.6,10.5*.62,.1],{R:Xe(-.42,0,0),grain:0,scale:2,tint:[.36,.29,.24],keep:!0,even:!0})}Mt([0,d],{},()=>{rs(20/2+1.85,12/2+2.35,n+5.4-.05,3.6,{lift:.65,flat:20/2-2.4,cut:.36,tint:.72});let u=20-2.2,m=12-1.6,v=n+5.4+1.15;Bi("templeWall",-u/2,u/2,-m/2,m/2,n+5.4-.05,v+1.48,{tint:Ee,shift:19});for(let S=-u/2+.8;S<=u/2-.7;S+=1.6)Ks(S,-m/2-.02,v+1.2,{scale:.82});rs(u/2+1.75,m/2+1.75,v+1.38,3.75,{lift:.78,flat:u/2-2.2,tint:.68}),ki(-(u/2-2.2),u/2-2.2,0,()=>v+5.22,{kind:"fine",tint:.52})});for(let u=-9.2;u<9.2;u+=1.15)for(let m=s+.3;m<r-.3;m+=1.15){let v=it(.68,.84);J("stone",[u+.57,m+.57,n+.004],[1.13,1.13,.025],{grain:1,r:.008,seg:.6,tint:we.map(S=>S*v),skip:"z-",keep:!0,even:!0})}Gv(0,s+.36,n+3.55);let f=r-2.15;J("timber",[0,f,n+.55],[4.6,2.4,1.1],{grain:0,r:.02,tint:oe.dark,keep:!0}),J("redwood",[0,f,n+1.14],[4.85,2.6,.12],{grain:0,r:.02,tint:Je,keep:!0});for(let u of[-2.15,2.15])for(let m of[f-1.05,f+1.05])ct([u,m,n+1.18],[u,m,n+4.95],.14,.14,{mat:"redwood",up:Mi,tint:Ee,keep:!0});ct([-2.3,f-1.05,n+4.88],[2.3,f-1.05,n+4.88],.18,.24,{mat:"redwood",tint:Je,keep:!0}),J("timber",[0,f+1.08,n+2.95],[4.1,.08,3.5],{grain:0,tint:[.2,.15,.12],keep:!0});for(let u of[-1.78,1.18])jr(u,f-.98,n+4.72,.6,2.85,[.3,.075,.06],{folds:3}),_t("timber",[u-.04,f-.98,n+4.73],[u+.64,f-.98,n+4.73],.03,{sides:8,tint:oe.dark,keep:!0}),_t("timber",[u-.04,f-.98,n+1.86],[u+.64,f-.98,n+1.86],.028,{sides:8,tint:[.58,.44,.2],keep:!0});jr(-1.95,f-1.08,n+4.76,3.9,.44,[.32,.08,.065],{folds:7}),g0(0,f+.1,n+1.18,{scale:1.16,role:"god",robeTint:[.52,.16,.12],trimTint:[.68,.52,.26]});let g=[[.2,.26,.32],[.4,.18,.15],[.22,.3,.22],[.34,.26,.2],[.26,.22,.3]];for(let u of[-1,1]){let m=u*8.85;J("timber",[m,s+6,n+.24],[1.65,9.4,.48],{grain:1,r:.015,tint:oe.dark,keep:!0});for(let v=0;v<5;v++){let S=s+2.15+v*1.92;ri(u*100+v,91),g0(m+u*.15,S,n+.48,{scale:.78,role:"judge",robeTint:g[v],angle:u<0?-Math.PI/2:Math.PI/2})}}let _=f-2.45;J("timber",[0,_,n+.52],[3.6,.88,1.04],{grain:0,r:.018,tint:oe.dark,keep:!0}),Zn(0,_,n+1.06,3.85,1.02,.07,Ee,{grain:0,keep:!0}),jr(-1.68,_-.48,n+1,3.36,.88,[.28,.07,.055],{folds:7}),J("timber",[0,_-.53,n+.99],[3.42,.04,.07],{grain:0,r:.008,tint:[.58,.44,.2],keep:!0}),J("timber",[0,_-.53,n+.14],[3.38,.035,.055],{grain:0,r:.008,tint:[.52,.39,.18],keep:!0}),_t("bronze",[0,_,n+1.09],[0,_,n+1.38],.22,{sides:16,rows:5,tint:oi,keep:!0,bulge:u=>.18+.07*Math.sin(Math.PI*u)}),_t("timber",[0,_,n+1.34],[.02,_-.01,n+1.72],.006,{sides:5,tint:[.55,.36,.22],keep:!0}),_t("ember",[.02,_-.01,n+1.71],[.02,_-.01,n+1.755],.018,{sides:8,tint:[1,.18,.04],keep:!0});for(let u of[-1.28,1.28])_t("bronze",[u,_,n+1.09],[u,_,n+1.56],.09,{sides:10,rows:6,tint:oi,keep:!0,bulge:m=>m<.15?.12:m>.85?.1:.032+.02*Math.sin(m*14)}),_t("cloth",[u,_,n+1.56],[u,_,n+1.88],.032,{sides:8,tint:[.58,.12,.09],keep:!0}),_t("glow",[u,_,n+1.88],[u,_,n+1.98],.022,{r1:.004,sides:8,tint:[1,.82,.45],keep:!0});for(let u of[-1.25,0,1.25])J("timber",[u,_-1.35,n+.05],[.76,.56,.1],{r:.015,tint:oe.dark,keep:!0}),_t("straw",[u,_-1.35,n+.1],[u,_-1.35,n+.22],.27,{r1:.25,sides:14,tint:[.85,.72,.48],keep:!0});for(let u of[-4.2,4.2])yi(u,s-1.55,n+5.4-1.05,.26,[1,.36,.2],.55);for(let u of[-4.2,4.2])yi(u,s+2.8,n+5.4-1.25,.24,[1,.55,.28],.75)}function no(i,t=3.5,{shift:e=0,both:n=!0}={}){Bi("templeWall",0,i,0,.34,.45,t,{tint:Jn,shift:e,sides:n?"fblr":"f"}),ye(0,i,0,.48,-.05,.22,{long:1,tint:we,grown:.45}),n&&Mt([i,.34],{quarter:2},()=>ye(0,i,0,.48,-.05,.14,{long:1,tint:we,grown:.45}));let s=Math.hypot(.46,.3);for(let r of[-1,1])Oi((o,l)=>[o,.17+r*.46*(1-l/s),t+.28*l/s],-.06,i+.06,s,{tint:.72,rafters:0,slip:.04});J("stone",[i/2,.17,t+.37],[i+.12,.2,.14],{grain:0,r:.03,tint:.5,keep:!0})}function T0(){for(let[n,s]of[[-68,-6],[6,64]]){let r=s-n;Mt([36,s],{quarter:-1},()=>{he("brick",0,r,0,7,0,{tint:.86,shift:n*.3}),ye(0,r,0,1.4,-.08,.32,{long:1.4,tint:we,grown:.25}),J("brick",[r/2,.35,7+.45],[r,.7,.9],{grain:0,tint:.82,keep:!0});for(let o=.6;o<r-.6;o+=2.2)J("brick",[o,.35,7+1.25],[1.35,.68,.78],{grain:0,tint:.84,keep:!0}),J("stone",[o,.35,7+1.66],[1.44,.76,.1],{grain:0,tint:Be,keep:!0})})}Mt([36,6],{quarter:-1},()=>{he("brick",0,12,0,7+.5,0,{holes:[[4,8,0,4.6]],tint:.86,shift:11}),J("dark",[6,.5,2.3],[4.1,.2,4.6],{keep:!0}),J("stone",[6,0,4.75],[4.5,.4,.32],{grain:0,tint:Pe,keep:!0})}),J("brick",[36+6/2,0,7/2],[6,12.2,7+.5],{tint:.82,keep:!0}),Mt([36+6/2,0,7+.5],{quarter:-1},()=>{Bi("brick",-11.4/2+.4,11.4/2-.4,-5.4/2+.4,5.4/2-.4,0,3.2,{tint:.82});for(let l=0;l<=5;l++){let a=Wt(-5.45,5.45,l/5);for(let c of[-5.4/2,5.4/2])ai(a,c,0,3.2,.2,{base:!1,tint:Ee})}rs(11.4/2+1.2,5.4/2+1.2,3.2-.1,2,{lift:.52,flat:11.4/2-2.2,cut:.46,tint:.68}),Bi("templeWall",-11.4/2+1.2,11.4/2-1.2,-5.4/2+.9,5.4/2-.9,3.2+.4,5.8,{tint:Ee});for(let l=0;l<=4;l++){let a=Wt(-4.6,4.6,l/4);ai(a,-5.4/2+.75,3.2+.4,5.8,.17,{base:!1,tint:Je})}rs(11.4/2+.5,5.4/2+.6,5.8-.05,3.1,{lift:.72,flat:11.4/2-2.4,tint:.66}),ki(-(11.4/2-2.4),11.4/2-2.4,0,()=>5.8+3.12,{kind:"fine",tint:.5})})}var Eu=new ln,Au=new mi,E0=new H,A0=new WeakMap;function R0(i){let t=[];if(i.traverse(r=>{r.isSunLight===!0&&r.visible===!0&&r.castShadow===!0&&t.push(r)}),t.length===0)return null;Eu.makeEmpty(),i.traverse(r=>{r.isMesh===!0&&r.castShadow===!0&&Eu.expandByObject(r)}),Eu.getBoundingSphere(Au);let e=Au.center,n=Math.max(Au.radius,1),s=[];for(let r of t){let o=A0.get(r);o===void 0&&(o=new zs,o.castShadow=!0,A0.set(r,o)),o.color.copy(r.color),o.intensity=r.intensity,o.shadow.mapSize.copy(r.shadow.mapSize);let l=o.shadow.camera;l.left=-n,l.right=n,l.top=n,l.bottom=-n,l.near=n*.5,l.far=n*3.5,l.updateProjectionMatrix(),E0.setFromMatrixPosition(r.matrixWorld).normalize(),o.target.position.copy(e),o.position.copy(e).addScaledVector(E0,n*2),i.add(o,o.target),o.target.updateMatrixWorld(),o.updateMatrixWorld(),r.visible=!1,s.push({sunLight:r,bakeLight:o})}return s}function C0(i,t){for(let{sunLight:e,bakeLight:n}of t)i.remove(n,n.target),e.visible=!0}var tr=null,Ta=null,Ea=null,Aa=null,P0=0,Ra=null,io=null,Cu=null,I0=0,D0=0,L0=0,er=null,N0=0,U0=new H,F0=new H,Ru=new ln,Qs=null,qc=1,so=class extends ks{constructor(t=1,e=1,n=1,s,r,o){super(16777215,1),this.isLightProbeGrid=!0,this.type="LightProbeGridWebGL",this.width=t,this.height=e,this.depth=n,this.resolution=new H(s!==void 0?s:Math.max(1,Math.round(t)),r!==void 0?r:Math.max(1,Math.round(e)),o!==void 0?o:Math.max(1,Math.round(n))),this.boundingBox=new ln,this.priority=0,this.texture=null,this._renderTarget=null,this._bounceTarget=null,this._bouncePass=-1,this.updateBoundingBox()}getProbePosition(t,e,n,s){let r=this.position,o=this.resolution,l=this.width,a=this.height,c=this.depth;return s.set(r.x-l/2+(t+.5)*l/o.x,r.y-a/2+(e+.5)*a/o.y,r.z-c/2+(n+.5)*c/o.z),s}updateBoundingBox(){F0.set(this.width,this.height,this.depth),this.boundingBox.setFromCenterAndSize(this.position,F0)}bake(t,e,n={}){let s=this.resolution,r=s.x*s.y*s.z,{bounces:o=0,start:l=0,count:a=r-l,pass:c=0}=n,h=l+a;if(!Number.isInteger(l)||!Number.isInteger(a)||l<0||a<0||h>r)throw new RangeError("THREE.LightProbeGridWebGL: Invalid probe range.");if(!Number.isInteger(c)||c<0||!Number.isInteger(o)||o<0)throw new RangeError("THREE.LightProbeGridWebGL: Pass and bounce counts must be non-negative integers.");if(o>0&&a!==r)throw new RangeError("THREE.LightProbeGridWebGL: For ranged baking, use pass instead of bounces.");if(a===0)return;if(c>0&&l>0&&this._bouncePass!==c)throw new Error("THREE.LightProbeGridWebGL: Start each indirect pass at probe 0.");this._ensureTextures(),this.updateBoundingBox(),qv(n),Yv(r),Xv();let p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.autoClear,_=t.xr.enabled,u=t.shadowMap.autoUpdate,m=e.matrixWorldAutoUpdate,v=this.visible,S=this.texture,M=this._renderTarget,T=M.viewport.clone(),w=null;try{this.visible=!0,m===!0&&(e.updateMatrixWorld(!0),e.matrixWorldAutoUpdate=!1),w=R0(e),t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0;for(let x=c;x<=c+o;x++)this._updateBakeTexture(t,x,l),this._captureProbes(t,e,l,h),this._repackProbes(t,l,h)}finally{M.viewport.copy(T),t.setRenderTarget(p,d,f),t.autoClear=g,t.xr.enabled=_,t.shadowMap.autoUpdate=u,w!==null&&C0(e,w),e.matrixWorldAutoUpdate=m,this.visible=v,this.texture=S}}_updateBakeTexture(t,e,n){if(e===0){this.texture=Qs,n===0&&(this._bouncePass=-1);return}if(n===0){let s=this._renderTarget;this._bounceTarget===null&&(this._bounceTarget=s.clone()),t.initRenderTarget(s),t.initRenderTarget(this._bounceTarget),Ru.min.set(0,0,0),Ru.max.set(s.width,s.height,s.depth),t.copyTextureToTexture(s.texture,this._bounceTarget.texture,Ru),this._bouncePass=e}this.texture=this._bounceTarget.texture}_captureProbes(t,e,n,s){let{x:r,y:o,z:l}=this.resolution,a=r*l;Ea.material=Aa,Aa.uniforms.envMap.value=io.texture;for(let c=n;c<s;c++){let h=c%r,p=Math.floor(c/a),d=Math.floor(c/r)%l;this.getProbePosition(h,p,d,U0),Cu.position.copy(U0),t.autoClear=!0,Cu.update(t,e);let f=h+p*r+d*r*o;t.autoClear=!1,er.viewport.set(0,f,9,1),t.setRenderTarget(er),t.render(tr,Ta)}}_repackProbes(t,e,n){let{x:s,y:r,z:o}=this.resolution,l=s*o,a=Math.floor(e/l),c=Math.floor(n/l),h=o+2*qc,p=this._renderTarget;for(let d of Ra)d.uniforms.batchTexture.value=er.texture,d.uniforms.resolution.value.copy(this.resolution);for(let d=0;d<o;d++){let f=a*s+wc.clamp(e%l-d*s,0,s),g=c*s+wc.clamp(n%l-d*s,0,s);for(let _=f;_<g;){let u=_%s,m=Math.floor(_/s),v=Math.min(s-u,g-_),S=1;v===s&&(S=Math.min(r-m,Math.floor((g-_)/s))),p.viewport.set(u,m,v,S);for(let M=0;M<7;M++){Ea.material=Ra[M],Ea.material.uniforms.sliceZ.value=d;let T=M*h;t.setRenderTarget(p,T+qc+d),t.render(tr,Ta),d===0&&(t.setRenderTarget(p,T),t.render(tr,Ta)),d===o-1&&(t.setRenderTarget(p,T+qc+o),t.render(tr,Ta))}_+=v*S}}}_ensureTextures(){if(this._renderTarget!==null)return;let t=this.resolution,e=t.x,n=t.y,r=7*(t.z+2*qc),o=new Eo(e,n,r,{format:Pn,type:sn,minFilter:ae,magFilter:ae,generateMipmaps:!1,depthBuffer:!1});this._renderTarget=o,this.texture=o.texture}dispose(){this._bounceTarget!==null&&(this._bounceTarget.dispose(),this._bounceTarget=null,this._bouncePass=-1),this._renderTarget!==null&&(this._renderTarget.dispose(),this._renderTarget=null,this.texture=null),super.dispose()}};function O0(){tr===null&&(Ta=new es(-1,1,1,-1,0,1),Ea=new Le(new Wn(2,2)),tr=new Os,tr.add(Ea))}function Wv(i){O0(),i!==P0&&(Aa!==null&&Aa.dispose(),Aa=new ne({precision:"highp",defines:{CUBEMAP_SIZE:i},uniforms:{envMap:{value:null}},vertexShader:`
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
			`}),P0=i)}function Xv(){if(Ra!==null)return;O0();let i=`
		void main() {
			gl_Position = vec4( position.xy, 0.0, 1.0 );
		}
	`;Ra=[];for(let t=0;t<7;t++)Ra[t]=new ne({precision:"highp",defines:{TEXTURE_INDEX:t},uniforms:{batchTexture:{value:null},resolution:{value:new H},sliceZ:{value:0}},vertexShader:i,fragmentShader:`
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
			`})}function qv(i){Qs===null&&(Qs=new Ri(new Uint16Array(4),1,1,1),Qs.type=ee,Qs.minFilter=ae,Qs.magFilter=ae,Qs.needsUpdate=!0);let{cubemapSize:t=8,near:e=.1,far:n=100}=i;(io===null||t!==I0||e!==D0||n!==L0)&&(io!==null&&io.dispose(),io=new is(t,{type:ee}),Cu=new Ii(e,n,io),I0=t,D0=e,L0=n),Wv(t)}function Yv(i){(er===null||N0!==i)&&(er!==null&&er.dispose(),er=new pe(9,i,{type:sn,minFilter:Ie,magFilter:Ie,depthBuffer:!1}),N0=i)}var $v=new URLSearchParams(location.search),qe=matchMedia("(pointer: coarse)").matches&&!(matchMedia("(any-pointer: fine)").matches&&Math.min(screen.width,screen.height)>=700),ke=!qe&&!$v.has("plain"),Zv=[[0,4,0,44,10,15.2,22,5,8,1.2],[8,3.4,14.3,16,6.8,13.4,8,4,7,.6],[3,1.75,-9.5,13.6,3.3,4.9,9,3,4,.25]],Tw=ke?Zv.map(([i,t,e,n,s,r,o,l,a],c)=>{let h=new so(n,s,r,o,l,a);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Pu=qt.lights_fragment_begin,Ew=Pu.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),Aw=Pu.indexOf("#endif",Pu.lastIndexOf("getLightProbeGridIrradiance"))+6;var Ca=class extends hn{constructor(t,e,n){super(),Object.assign(this,{camera:t,sun:e,depth:n,amount:.02,target:new pe(4,4,{type:ee,depthBuffer:!1})});let s="varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",r="uniform sampler2D tDepth; uniform vec2 nf; varying vec2 v; float eyeZ(vec2 p) { float d = texture2D(tDepth, p).x; return nf.x * nf.y / (nf.y - d * (nf.y - nf.x)); }",o={tDepth:{value:null},nf:{value:new It}};this.march=new Yn(new ne({depthTest:!1,depthWrite:!1,uniforms:{...o,tSun:{value:null},toSun:{value:null},back:{value:null},cam:{value:null},dir:{value:new H}},vertexShader:s,fragmentShader:`${r} uniform highp sampler2DShadow tSun; uniform mat4 toSun, back, cam; uniform vec3 dir;
      void main() { vec4 q = back * vec4(v * 2.0 - 1.0, 1.0, 1.0); vec3 ray = q.xyz / -q.z; float z = min(eyeZ(v), 46.0), L = length(ray); vec3 a = cam[3].xyz, r = mat3(cam) * ray; ivec2 c = ivec2(gl_FragCoord.xy) & 3; float j = (float((c.x * 5 + c.y * 7 + ((c.x ^ c.y) & 1) * 4) & 15) + 0.5) / 16.0, sum = 0.0;
        for (int i = 0; i < 28; i++) { float t = (float(i) + j) / 28.0; t = t * t; float w = 2.0 * sqrt(t) / 28.0; vec3 p = a + r * z * t; vec4 s = toSun * vec4(p, 1.0); s.xyz /= s.w; float lit = all(greaterThan(s.xy, vec2(0.0))) && all(lessThan(s.xy, vec2(1.0))) ? texture(tSun, vec3(s.xy, s.z - 0.0006)) : 1.0; sum += lit * w * exp(-max(0.0, p.y) * 0.09) * exp(-z * t * L * 0.012); }
        float m = dot(normalize(r), dir), g = 0.62, hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * m, 1.5); gl_FragColor = vec4(sum * z * L * (0.25 + 0.3 * hg), 0.0, 0.0, 1.0); }`})),this.add=new Yn(new ne({depthTest:!1,depthWrite:!1,uniforms:{...o,tDiffuse:{value:null},tAir:{value:this.target.texture},px:{value:new It},sunlight:{value:new Ut}},vertexShader:s,fragmentShader:`${r} uniform sampler2D tDiffuse, tAir; uniform vec2 px; uniform vec3 sunlight;
      void main() { float z = eyeZ(v), s = 0.0, n = 0.0; for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) { vec2 p = v + (vec2(x, y) - 1.5) * px; float w = 1.0 / (0.02 + abs(eyeZ(p) - z) / z); s += texture2D(tAir, p).r * w; n += w; } gl_FragColor = texture2D(tDiffuse, v) + vec4(sunlight * s / n, 0.0); }`}))}setSize(t,e){this.target.setSize(Math.ceil(t/2),Math.ceil(e/2)),this.add.material.uniforms.px.value.set(1/Math.ceil(t/2),1/Math.ceil(e/2))}render(t,e,n){let s=this.march.material.uniforms,r=this.add.material.uniforms,o=this.sun;s.tDepth.value=this.depth(),s.nf.value.set(this.camera.near,this.camera.far),s.tSun.value=o.shadow.map.depthTexture,s.toSun.value=o.shadow.matrix,s.back.value=this.camera.projectionMatrixInverse,s.cam.value=this.camera.matrixWorld,s.dir.value.copy(o.position).sub(o.target.position).normalize(),r.tDepth.value=s.tDepth.value,r.nf.value=s.nf.value,r.tDiffuse.value=n.texture,r.sunlight.value.copy(o.color).multiplyScalar(o.intensity*this.amount),t.setRenderTarget(this.target),this.march.render(t),t.setRenderTarget(this.renderToScreen?null:e),this.add.render(t)}};var Jv=new URLSearchParams(location.search),B0=[[0,5,9.5,48,10,36,6,2,5,2.2,1],[0,4,-14.4,20.6,5.4,12.2,4,2,4,.75,1.7],[0,4,32,40,8,11,4,2,2,1.8,1]],ro=ke?B0.map(([i,t,e,n,s,r,o,l,a],c)=>{let h=new so(n,s,r,o,l,a);return h.position.set(i,t,e),h.priority=c,h.updateBoundingBox(),h._ensureTextures(),h}):[],Pa=qt.lights_fragment_begin,Kv=Pa.indexOf("#if NUM_LIGHT_PROBE_GRIDS > 0"),jv=Pa.indexOf("#endif",Pa.lastIndexOf("getLightProbeGridIrradiance"))+6,oo={value:1},nr={value:0};function k0(i){ke&&(i.uniforms.gain=oo,i.uniforms.uHasGrid=nr,i.fragmentShader=`uniform float gain, uHasGrid;
`+i.fragmentShader.replace("#include <lights_fragment_begin>",Pa.slice(0,Kv)+Pa.slice(jv)).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
    #if NUM_LIGHT_PROBE_GRIDS > 0 && defined(RE_IndirectDiffuse)
    if (uHasGrid > 0.5) {
      vec3 gP = ((vec4(geometryPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz;
      vec3 gN = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
      vec3 gE; float gW, soft[3], boost[3];
      ${B0.map((t,e)=>`soft[${e}] = ${t[9].toFixed(2)}; boost[${e}] = ${t[10].toFixed(2)};`).join(" ")}
      #pragma unroll_loop_start
      for (int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i++) {
        gE = min(gP - probesMin[i], probesMax[i] - gP) / soft[i] + 1.0;
        gW = clamp(min(gE.x, min(gE.y, gE.z)), 0.0, 1.0);
        if (gW > 0.0) iblIrradiance = mix(iblIrradiance, getLightProbeGridIrradiance(probesSH[i], probesMin[i], probesMax[i], probesResolution[i], gP, gN) * gain * boost[i], gW);
      }
      #pragma unroll_loop_end
    }
    #endif`))}var Qv={};async function z0(i,t){if(!ke||Jv.has("bake"))return ke&&(t.add(...ro),nr.value=0),null;try{let e=await(Qv[i]||=fetch(`light/${i}.bin`).then(n=>{if(!n.ok)throw new Error("no light");return n.arrayBuffer()}).then(n=>{let s=0;return ro.map(r=>{let{x:o,y:l,z:a}=r.resolution,c=o*l*7*(a+2)*4,h=new Ri(new Uint16Array(n,s,c),o,l,7*(a+2));return s+=c*2,Object.assign(h,{type:ee,minFilter:ae,magFilter:ae,unpackAlignment:1,needsUpdate:!0}),h})}));return()=>{ro.forEach((n,s)=>{n.texture=e[s]}),t.add(...ro),nr.value=1}}catch{return nr.value=0,null}}var H0=i=>ke&&Math.abs(i.x)<10.2&&i.z<-8.2&&i.z>-20.6&&i.y<7.2?1:0;function G0(i,t,e,n=1){let s=oo.value,r=nr.value;oo.value=1;let o=new Le(new Wn(12,5).rotateX(-Math.PI/2),new ts({color:2239010,roughness:1}));o.position.copy(e.position),e.visible=!1,t.add(o);let l=i.getContext(),a=[],c=i.toneMapping;i.toneMapping=Sn;for(let d=0;d<=n;d++){nr.value=d>0?1:0;for(let f of ro)f.bake(i,t,{cubemapSize:8,near:.1,far:90,pass:d})}let h=ro.map(d=>{let{x:f,y:g,z:_}=d.resolution,u=_+2,m=Array.from({length:7*u},(x,y)=>{i.setRenderTarget(d._renderTarget,y);let R=new Float32Array(f*g*4);return l.readPixels(0,0,f,g,l.RGBA,l.FLOAT,R),R}),v=(x,y,R,E)=>m[(E>>2)*u+1+R][(y*f+x)*4+(E&3)],S=(x,y,R)=>v(x,y,R,0)+v(x,y,R,1)+v(x,y,R,2),M=[],T=0;for(let x=0;x<_;x++)for(let y=0;y<g;y++)for(let R=0;R<f;R++){let E=[];for(let[P,U,B]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])R+P>=0&&R+P<f&&y+U>=0&&y+U<g&&x+B>=0&&x+B<_&&E.push([R+P,y+U,x+B]);let C=Math.max(...E.map(P=>S(...P))),D=S(R,y,x)<C*.16,N=D?E.filter(P=>S(...P)>C*.4):[[R,y,x]];T+=D?1:0,M.push(Array.from({length:28},(P,U)=>N.reduce((B,z)=>B+v(...z,U),0)/N.length))}let w=new Uint16Array(f*g*7*u*4);for(let x=0;x<7;x++)for(let y=0;y<u;y++){let R=Math.min(_-1,Math.max(0,y-1));for(let E=0;E<f*g;E++)for(let C=0;C<4;C++)w[((x*u+y)*f*g+E)*4+C]=pi.toHalfFloat(Math.max(-6e4,Math.min(6e4,M[R*f*g+E][x*4+C])))}return a.push(new Uint8Array(w.buffer)),[T,M.length,Math.max(...M.map(x=>x[0]))]});oo.value=s,nr.value=r,i.setRenderTarget(null),i.toneMapping=c,t.remove(o),e.visible=!0;let p="";for(let d of a)for(let f=0;f<d.length;f+=8192)p+=String.fromCharCode(...d.subarray(f,f+8192));return{mended:h,text:btoa(p)}}var os={value:1},Ia={value:1},wi=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),V0=(i,t,e)=>(e=wi((e-i)/(t-i)),e*e*(3-2*e));function Iu(i){let t=i;return()=>(t=Math.imul(t^t>>>15,739982445)+695872825|0,((t^t>>>13)>>>0)/4294967296)}function li(i,t,e,n,s){let r=new Float32Array(i*i),o=1,l=0;for(let a=0;a<n&&!(t>i/2||e>i/2);a++,t*=2,e*=2,o*=.55){let c=Float32Array.from({length:t*e},()=>s()*2-1),h=Array.from({length:i},(p,d)=>{let f=d/i*t,g=Math.floor(f),_=f-g;return[g,(g+1)%t,_*_*(3-2*_)]});l+=o;for(let p=0;p<i;p++){let d=p/i*e,f=Math.floor(d),g=d-f,_=g*g*(3-2*g),u=f*t,m=(f+1)%e*t;for(let v=0;v<i;v++){let[S,M,T]=h[v];r[p*i+v]+=o*((c[u+S]*(1-T)+c[u+M]*T)*(1-_)+(c[m+S]*(1-T)+c[m+M]*T)*_)}}}for(let a=0;a<r.length;a++)r[a]/=l*.6;return r}function ir(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d",{willReadFrequently:!0});n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineCap="round";for(let r of[-i,0,i])for(let o of[-i,0,i])n.save(),n.translate(r,o),t(n),n.restore();let s=n.getImageData(0,0,i,i).data;return Float32Array.from({length:i*i},(r,o)=>s[o*4]/255)}function Du(i,t,e){let n=l=>{let a=document.createElement("canvas");a.width=a.height=i;let c=a.getContext("2d"),h=c.createImageData(i,i);return{c:a,g:c,d:h,srgb:l}},s=n(!0),r=n(!1),o=l=>255*(l<=.0031308?l*12.92:1.055*l**(1/2.4)-.055);for(let l=0,a=0;l<i*i;l++,a+=4){let c=e(l);for(let h=0;h<3;h++)s.d.data[a+h]=o(wi(c.tone[h]*.4));r.d.data[a]=c.rough*255,r.d.data[a+1]=c.high*255,r.d.data[a+2]=c.stain*255,s.d.data[a+3]=r.d.data[a+3]=255}return[s,r].map(({c:l,g:a,d:c,srgb:h})=>{a.putImageData(c,0,0);let p=new Uo(l);return p.wrapS=p.wrapT=Rn,p.anisotropy=t,p.flipY=!1,p.colorSpace=h?on:vi,p})}var ty={stone(i){let e=Iu(11),n=li(1024,3,3,5,e),s=li(1024,9,9,5,e),r=li(1024,4,4,3,e),o=li(1024,160,160,2,e),l=new Array(900).fill(0).map(()=>[e()*1024,e()*1024,-.95+e()*.5,8+e()*26,e()]),a=new Array(1500).fill(0).map(()=>[e()*1024,e()*1024,.8+e()**3*5,e()]),c=new Array(46).fill(0).map(()=>[e()*1024,e()*1024,5+e()**2*26]),h=ir(1024,f=>{for(let[g,_,u,m,v]of l)f.strokeStyle=`rgba(255,255,255,${.15+.4*v})`,f.lineWidth=1.4+v*1.6,f.beginPath(),f.moveTo(g,_),f.lineTo(g+Math.cos(u)*m,_+Math.sin(u)*m),f.stroke()}),p=ir(1024,f=>{for(let[g,_,u,m]of a)f.fillStyle=`rgba(255,255,255,${.35+.6*m})`,f.beginPath(),f.ellipse(g,_,u,u*.7,m*3,0,7),f.fill()}),d=ir(1024,f=>{for(let[g,_,u]of c){let m=f.createRadialGradient(g,_,0,g,_,u);m.addColorStop(0,"rgba(255,255,255,.9)"),m.addColorStop(.7,"rgba(255,255,255,.6)"),m.addColorStop(1,"rgba(255,255,255,0)"),f.fillStyle=m,f.beginPath(),f.arc(g,_,u,0,7),f.fill()}});return Du(1024,i,f=>{let g=V0(.35,.6,d[f]+.35*o[f]+.2*s[f])*.55,_=1+.2*n[f]+.13*s[f]+.1*o[f]-.34*p[f]-.1*h[f],u=.075*r[f];return{tone:[_*(1+u)+g*.42,_+g*.46,_*(1-u*1.2)+g*.34],rough:wi(.7+.12*s[f]-.1*n[f]+.2*p[f]+.15*g+.05*o[f]),high:wi(.62+.13*s[f]+.06*o[f]-.4*p[f]-.22*h[f]+.06*g),stain:wi(.5+.42*n[f]+.25*s[f])}})},wood(i){let e=Iu(23),n=li(1024,3,4,3,e),s=li(1024,14,2,3,e),r=li(1024,72,3,3,e),o=li(1024,256,10,1,e),l=li(1024,3,3,4,e),a=new Array(7).fill(0).map(()=>[e()*1024,e()*1024,9+e()*13]),c=new Array(58).fill(0).map(()=>[e()*1024,e()*1024,60+e()**2*520,.7+e()**2*2.6,e()*9]),h=ir(1024,f=>{for(let[g,_,u,m,v]of c){f.strokeStyle="rgba(255,255,255,.9)";for(let S=0;S<12;S++)f.lineWidth=Math.max(.4,m*Math.sin((S+.5)/12*Math.PI)),f.beginPath(),f.moveTo(g+4*Math.sin(v+S*.55),_+S/12*u),f.lineTo(g+4*Math.sin(v+(S+1)*.55),_+(S+1)/12*u),f.stroke()}}),p=ir(1024,f=>{for(let[g,_,u]of a)for(let m=5;m>0;m--)f.fillStyle=m%2?"rgba(255,255,255,.75)":"rgba(70,70,70,.9)",f.beginPath(),f.ellipse(g,_,u*m/5,u*m/5*.75,0,0,7),f.fill()}),d=(f,g)=>{let _=g%1024,u=g-_;return f[u+((_+Math.round(n[g]*16))%1024+1024)%1024]};return Du(1024,i,f=>{let g=d(r,f),_=d(o,f),u=d(s,f),m=h[f],v=1+.2*g+.11*u+.07*_+.1*l[f]-.62*m-.36*p[f],S=.05*u;return{tone:[v*(1+S),v,v*(1-S)],rough:wi(.58-.14*g-.13*l[f]+.35*m+.06*_+.1*p[f]),high:wi(.62+.15*g+.06*_-.55*m+.05*p[f]),stain:wi(.5+.4*l[f])}})},plaster(i){let e=Iu(37),n=li(1024,2,2,5,e),s=li(1024,7,7,4,e),r=li(1024,200,200,1,e),o=new Array(170).fill(0).map(()=>[e()*1024,e()*1024,50+e()*130,e()*6.3,.5+e()*.9,e()]),l=new Array(15).fill(0).map(()=>{let h=e()*1024,p=e()*1024,d=e()*6.3;return Array.from({length:14+e()*34},()=>(d+=(e()-.5)*.7+(e()<.12?(e()-.5)*2:0),[h+=Math.cos(d)*9,p+=Math.sin(d)*9]))}),a=ir(1024,h=>{for(let[p,d,f,g,_,u]of o)h.strokeStyle=`rgba(255,255,255,${.12+.22*u})`,h.lineWidth=2+u*12,h.beginPath(),h.arc(p,d,f,g,g+_),h.stroke()}),c=ir(1024,h=>{h.strokeStyle="#fff";for(let p of l)p.forEach(([d,f],g)=>{g&&(h.lineWidth=1.7*(1-g/p.length)+.5,h.beginPath(),h.moveTo(...p[g-1]),h.lineTo(d,f),h.stroke())})});return Du(1024,i,h=>{let p=V0(.1,.9,n[h]+.3*s[h]),d=1+.07*s[h]+.035*r[h]-.17*p-.5*c[h]+.05*a[h];return{tone:[d*(1+.03*p),d*(1-.005*p),d*(1-.09*p)],rough:wi(.93-.13*a[h]-.08*p+.04*r[h]),high:wi(.55+.09*s[h]+.16*a[h]+.05*r[h]-.5*c[h]),stain:wi(.5+.45*n[h])}})}},ey={},W0=(i,t)=>ey[i]||=ty[i](t);var ny="uniform sampler2D pTone, pData; uniform float uPass, uRelief; float pR = 0.8; vec4 pS(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",iy=[0,.132,.287,.422,.563,.707,.851,1],sy={stone:{draw:"stone",at:"vAt / 1.6",deep:.0055,look:`
      vec2 g = W.xz;
      float up = smoothstep(0.55, 0.85, N.y), side = 1.0 - up;
      float m = pS(g / 9.5).r * 0.55 + pS(g / 3.1).g * 0.45;
      float d = W.y + 0.32;
      float reach = 0.34 + 0.18 * D.b + 0.08 * pS(vec2((W.x + W.z) / 1.8, 0.3)).b;
      float wetBasin = (1.0 - smoothstep(reach * 0.3, reach, d)) * step(W.y, 0.08) * step(abs(W.x), 6.6) * step(abs(W.z - 15.0), 3.2);
      float slime = wetBasin * smoothstep(0.36, 0.60, D.b + 0.1 * side);
      // Courtyard puddles strictly outdoors (dry under Main Hall terrace y > 0.85 and z < -7.5, and under side galleries |x| > 19.2)
      float inHall = (1.0 - smoothstep(-8.4, -7.2, W.z)) * step(abs(W.x), 12.2) * step(0.85, W.y);
      float inGallery = smoothstep(19.0, 20.0, abs(W.x)) * step(W.z, 21.0) * step(-7.0, W.z);
      float outdoors = clamp(1.0 - max(inHall, inGallery), 0.0, 1.0);
      float puddleMask = up * outdoors * step(-0.15, W.y) * smoothstep(0.72, 0.98, m + 0.52 * (0.5 - D.g));
      float dampRing = up * outdoors * step(-0.15, W.y) * smoothstep(0.46, 0.80, m + 0.42 * (0.5 - D.g));
      float wet = clamp(max(wetBasin, max(dampRing * 0.68, puddleMask)), 0.0, 1.0);
      diffuseColor.rgb *= T * mix(1.06, 0.56, wet);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.58, 0.76, 0.40), slime * 0.75);
      // Worn glossy sheen along central spirit path (|x| < 2.2)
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
    `,rise:"float t = pS(p / 8.8 + 0.13).r * 0.55 + pS(p / 2.56 + 0.4).g * 0.42 + pS(p / 0.72).b * 0.22 + pS(p / 0.19).a * 0.09 + exp(-max(0.0, p.y - 0.3) / 0.65) * 1.35 + BARE - 1.42; return -0.003 * smoothstep(-0.4, -0.2, t) - 0.009 * smoothstep(-0.08, 0.12, t);"},brick:{draw:"stone",at:"vAt / 1.1",deep:.003,look:"float foot = exp(-max(0.0, vAt.y - 0.5) / 0.5); diffuseColor.rgb *= mix(vec3(1.0), T, 0.7); pR = mix(D.r + 0.12, 0.5, foot * 0.5); pR = mix(pR, 0.97, gJoint / -0.006);",rise:"vec2 c = vec2(0.25, 0.0666667), q = vec2(p.x / c.x + mod(floor(p.y / c.y), 2.0) * 0.5, p.y / c.y), e = (0.5 - abs(fract(q) - 0.5)) * c; return -0.007 * (1.0 - smoothstep(0.002, 0.0085, min(e.x, e.y) + 0.0016 * pS(p / 0.21).a));"},tile:{draw:"stone",at:"vAt / 0.9",deep:.002,look:"diffuseColor.rgb *= mix(vec3(1.0), T, 0.6); pR = clamp(D.r * 0.78, 0.36, 0.95);"}};function X0(i,t,{bare:e=0,wide:n=8,spots:s,has:r=!1}={}){let o=sy[t],[l,a]=W0(o.draw,n);Object.assign(i.uniforms,{pTone:{value:l},pData:{value:a},uPass:os,uRelief:Ia,spots:{value:s}});let c=`float own(vec2 p) { ${(o.rise||"return 0.0;").replace("BARE",e.toFixed(3))} } float high(vec2 p) { return texture2D(pData, ${o.at.replace("vAt","p")}).g * ${o.deep.toFixed(4)} + own(p)${o.seam?" - 0.004 * seam(p.x)":""}; }`,h=o.seam?`float seam(float u) { u = fract(u); float d = 1.0; ${iy.map(p=>`d = min(d, abs(u - ${p.toFixed(3)}));`).join(" ")} return 1.0 - smoothstep(0.012, 0.024, d); }`:"";return i.fragmentShader=i.fragmentShader.replace("void main() {",`${r?"":"uniform sampler2D spots;"}
${ny}
${h}
${c}
void main() {`).replace("#include <roughnessmap_fragment>",`if (uPass > 0.5) { vec3 W = ((vec4(-vViewPosition, 1.0) - viewMatrix[3]) * viewMatrix).xyz, N = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz), T = texture2D(pTone, ${o.at}).rgb / 0.4; vec4 D = texture2D(pData, ${o.at}); ${o.look} }
#include <roughnessmap_fragment>
if (uPass > 0.5) roughnessFactor = clamp(pR, 0.05, 1.0);`),"if (uRelief > 0.5 && length(vViewPosition) < 28.0) { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), h0 = high(vAt), hx = high(vAt + dFdx(vAt)) - h0, hy = high(vAt + dFdy(vAt)) - h0; normal = normalize(normal - sign(det) * (hx * R1 + hy * R2) / max(abs(det), 1e-9) * smoothstep(28.0, 7.0, length(vViewPosition))); }"}var Na=new URLSearchParams(location.search).has("still"),kn=(i,t,e)=>new H(i,e,-t),ie=new Ac({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Na});ie.shadowMap.enabled=!0;ie.shadowMap.type=Hs;ie.shadowMap.autoUpdate=!1;ie.toneMapping=Ws;ie.info.autoReset=!1;document.body.prepend(ie.domElement);var ze=new Os,He=new an(62,1,.08,280),ho=new ei;ho.rotation.x=-Math.PI/2;ze.add(ho);var Ua={value:0},q0=(255/160).toFixed(4),$c=(()=>{let t=new Uint8Array(262144),e=13,n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);for(let r=0;r<4;r++){let o=new Float32Array(65536);[8,16,32,64,128].forEach((a,c)=>{let h=Float32Array.from({length:a*a},n);for(let p=0;p<256;p++)for(let d=0;d<256;d++){let f=d/256*a,g=p/256*a,_=Math.floor(f),u=Math.floor(g),m=f-_,v=g-u;m=m*m*(3-2*m),v=v*v*(3-2*v);let S=(M,T)=>h[T%a*a+M%a];o[p*256+d]+=((S(_,u)*(1-m)+S(_+1,u)*m)*(1-v)+(S(_,u+1)*(1-m)+S(_+1,u+1)*m)*v-.5)*.55**c}});let l=0;for(let a of o)l+=a*a;l=Math.sqrt(l/o.length);for(let a=0;a<o.length;a++)t[a*4+r]=Math.max(0,Math.min(255,127.5+o[a]/l*42))}let s=new Vn(t,256,256);return s.wrapS=s.wrapT=Rn,s.generateMipmaps=!0,s.minFilter=ii,s.magFilter=ae,s.anisotropy=4,s.needsUpdate=!0,s})(),j0="uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }",Q0=(i,t={})=>{let e=i.onBeforeCompile;return i.onBeforeCompile=n=>{e(n),n.uniforms.spots={value:$c};for(let s in t)n.uniforms[s]={value:t[s]}},i};function tp(i,{wind:t=!1,head:e="",colour:n="",normal:s="",glow:r=!1,skin:o=null,bare:l=0}={}){return i.onBeforeCompile=a=>{a.uniforms.uTime=Ua,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; varying vec4 vTint; varying vec2 vAt; uniform float uTime;
#ifdef USE_INSTANCING
attribute vec4 own;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTint = vec4(tint.rgb * ${q0}, tint.a); vAt = uv;
#ifdef USE_INSTANCING
vTint.rgb *= own.rgb * ${q0}; vTint.a *= own.a;
#endif${t?`
        { float k = min(uv.y, 2.5), a = uTime * 1.25 + position.x * 0.55 + position.y * 0.8; transformed.xy += vec2(sin(a) + 0.4 * sin(a * 2.7 + uv.y * 2.0), cos(a * 0.8) + 0.5 * sin(a * 2.1 + uv.x * 3.0)) * k * ${t}; }`:""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTint; varying vec2 vAt;
${e}`).replace("#include <map_fragment>",`#include <map_fragment>
${n}
diffuseColor.rgb *= vTint.rgb;`).replace("#include <opaque_fragment>",`outgoingLight = min(outgoingLight, vec3(7.0));
#include <opaque_fragment>`).replace("#include <aomap_fragment>",`float ambientOcclusion = mix(clamp(vTint.a, 0.0, 1.0), 1.0, ${ke?.3:.05});
        #ifdef USE_AOMAP
        ambientOcclusion *= texture2D(aoMap, vAoMapUv).r;
        #endif
        reflectedLight.indirectDiffuse *= ambientOcclusion;
        #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectSpecular *= computeSpecularOcclusion(saturate(dot(geometryNormal, geometryViewDir)), ambientOcclusion, material.roughness);
        #endif`),k0(a),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= vTint.rgb * vTint.rgb;"));let c=ke&&o?X0(a,o,{bare:l,wide:np,spots:$c,has:e.includes("sampler2D spots")}):"";(s||c)&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        ${c?`if (uPass > 0.5) { ${c} }${s?" else":""}`:""} ${s?`{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), R1 = cross(sy, nonPerturbedNormal), R2 = cross(nonPerturbedNormal, sx); float det = dot(sx, R1), gHigh = ${s}; normal = normalize(normal - sign(det) * (dFdx(gHigh) * R1 + dFdy(gHigh) * R2) / max(abs(det), 1e-9) * smoothstep(20.0, 5.0, length(vViewPosition))); }`:""}`))},i.customProgramCacheKey=()=>JSON.stringify([t,e,n,s,r,o,l]),i}var ep=document.querySelector('meta[name="asset-base"]')?.content||"",ry=new Ho,np=Math.min(qe?4:ke?32:8,ie.capabilities.getMaxAnisotropy()),ip=[],oy=new Set(["plaster_col","plaster_nor","timber_col","timber_nor","board_col","board_nor","stone_col","stone_nor","mud_col","wall_col"]),ay=(i,t)=>{let e=new en;return e.wrapS=e.wrapT=Rn,e.anisotropy=np,e.flipY=!1,t&&(e.colorSpace=on),ip.push(ry.loadAsync(ep+(ke&&oy.has(i)?`fine/${i}.webp`:`code/${i}.jpg`)).then(n=>{e.image=n.image,e.needsUpdate=!0})),e},ly={},Da=(i,t)=>ly[i]||=ay(i,t),zi=(i,{bump:t=1,rough:e=.9,metal:n=0,arm:s=!1,extra:r={},...o}={})=>tp(new ts({map:Da(`${i}_col`,!0),normalMap:Da(`${i}_nor`),normalScale:new It(t,-t),roughness:s?1:e,metalness:n,...s?{aoMap:Da(`${i}_arm`),roughnessMap:Da(`${i}_arm`)}:{},...r}),o),Bn=(i,t)=>tp(new ts({roughness:.9,metalness:0,...i}),t);function Yc({bare:i,dirty:t,under:e,core:n,soft:s=.1,skinName:r="plaster"}){let o=a=>a.toFixed(3),l=a=>`vec3(${a.map(o)})`;return Q0(zi("plaster",{skin:r,bare:i,bump:.45,rough:.93,head:`${j0} uniform sampler2D tBrick; float gHole = 0.0;`,colour:`vec2 pw = vAt; vec4 s1 = sp(pw / 8.8 + 0.13), s2 = sp(pw / 2.56 + 0.4), s3 = sp(pw / 0.72), s4 = sp(pw / 0.19);
      float damp = exp(-max(0.0, pw.y - 0.3) / 0.65), mid = s2.g, small = s3.b, hole = s1.r * 0.55 + mid * 0.42 + small * 0.22 + s4.a * 0.09 + damp * 1.35 + ${o(i)} - 1.42, px = max(fwidth(hole), 0.015);
      vec3 a = texture2D(map, pw / 1.9).rgb, mean = textureLod(map, pw, 9.0).rgb, white = mean * 1.12 + clamp(a - mean, -0.05, 0.04); white = mix(white, vec3(dot(white, vec3(0.333))), 0.35) * 0.95;
      vec3 bk = texture2D(tBrick, pw / 1.55).rgb; bk = mix(bk, vec3(dot(bk, vec3(0.333))), 0.45) * ${l(n)}; vec3 gone = vec3(0.2 + 0.035 * small) * ${l(e)};
      float coat = smoothstep(-0.34, -0.34 + ${o(s)} + px, hole + 0.1 * small), edge = smoothstep(-px, px + 0.03, hole); vec3 col = mix(white, gone, coat * 0.9);
      col *= 1.0 - clamp(0.12 * mid + 0.16 * s1.r + 0.2, 0.0, 0.6) * ${o(t)} * vec3(0.4, 0.48, 0.66);
      float streak = 0.6 * sp(vec2(pw.x / 0.5, pw.y / 5.6)).g + 0.4 * sp(vec2(pw.x / 0.15, pw.y / 3.8)).b, run = smoothstep(0.7, 2.0, sp(vec2(pw.x / 3.0, 0.21)).r + 0.2); col *= 1.0 - clamp(smoothstep(0.0, 1.8, streak) * (0.2 + 0.7 * run), 0.0, 0.8) * ${o(t)} * vec3(0.5, 0.5, 0.54);
      float wet = clamp(damp * (0.8 + 0.3 * mid), 0.0, 1.0) * ${o(t)}; col *= 1.0 - wet * vec3(0.5, 0.44, 0.58); col = mix(col, bk * (1.0 - 0.35 * wet), edge); col *= 1.0 - 0.22 * exp(-pow((hole - 0.03) / 0.05, 2.0)); gHole = -0.0025 * coat - 0.012 * edge; diffuseColor.rgb = col;`,normal:"gHole"}),{tBrick:Da("wall_col",!0)})}var cy=()=>Q0(zi("brick",{skin:"brick",bump:.72,rough:.92,head:`${j0} float gJoint = 0.0; float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 7.0); }`,colour:`vec2 pw = vAt, cell = vec2(0.25, 0.0666667); float row = floor(pw.y / cell.y); vec2 q = vec2(pw.x / cell.x + mod(row, 2.0) * 0.5, pw.y / cell.y), id = floor(q), e = (0.5 - abs(fract(q) - 0.5)) * cell; vec2 fw = fwidth(pw); float far = smoothstep(0.02, 0.05, max(fw.x * 0.4, fw.y)), d = min(e.x, e.y) + 0.0016 * sp(pw / 0.21).a, joint = 1.0 - smoothstep(0.003, 0.0075 + fw.y, d), k = h21(id), big = sp(pw / 5.1).r, mid = sp(pw / 1.3).g;
    vec3 col = texture2D(map, pw / 0.9 + k * 7.0).rgb * mix(0.5 + 0.45 * k, 0.74, far); col *= mix(vec3(1.0), vec3(1.05, 0.99, 0.9), step(0.8, h21(id + 9.0)) * (1.0 - far)); col = mix(col, vec3(0.25, 0.245, 0.23), mix(joint * 0.6, 0.12, far)); float damp = exp(-max(0.0, pw.y - 0.5) / 0.5); col *= 1.0 - 0.3 * damp * (0.8 + 0.3 * mid); col *= 0.96 + 0.07 * big; float bloom = smoothstep(0.7, 1.9, mid + 0.5 * big) * 0.22; col = mix(col, vec3(0.5, 0.5, 0.48), bloom); gJoint = -0.006 * joint * (1.0 - far); diffuseColor.rgb = col;`,normal:"gJoint"})),hy="float fw = max(fwidth(vAt.x), fwidth(vAt.y));",Lu=(i,t)=>`{ ${hy} vec2 q = vAt * ${i.toFixed(1)}; vec2 i = floor(q), c = fract(q) - 0.5; float o = mod(i.x + i.y, 2.0), t = o > 0.5 ? c.y : c.x, w = 1.0 - 1.6 * t * t * 4.0 * 0.5; diffuseColor.rgb *= mix(mix(${t.toFixed(2)}, 1.12, clamp(w, 0.0, 1.0)), ${(.5+t/2+.03).toFixed(2)}, smoothstep(0.25, 0.7, fw * ${i.toFixed(1)})); }`,ao={side:qn},ls={lime:Yc({bare:-.95,dirty:.75,under:[1.5,1.4,1.2],core:[.9,.86,.78]}),limeOld:Yc({bare:-.1,dirty:1,under:[1.6,1.45,1.2],core:[.85,.8,.72]}),clay:Yc({bare:-.05,dirty:.9,under:[1.9,1.5,1.05],core:[.95,.78,.58],soft:.25}),templeWall:Yc({bare:-.35,dirty:.95,under:[1.45,1.32,1.15],core:[.82,.76,.7],soft:.16,skinName:"templeWall"}),brick:cy(),timber:zi("timber",{skin:"timber",bump:1.1,arm:!qe}),redwood:zi("timber",{skin:"redwood",bump:.95,rough:.68,arm:!qe}),board:zi("board",{skin:"board",bump:.6}),stone:zi("stone",{skin:"stone",bump:1.25,arm:!0}),mud:zi("mud",{bump:1.1}),tile:zi("tile",{skin:"tile",bump:.92,rough:.85}),lane:zi("tile",{skin:"tile",bump:.9,rough:.86,colour:`{ float fw = fwidth(vAt.y), t = fract(vAt.y / ${Jr.toFixed(3)}); diffuseColor.rgb *= mix(0.72 + 0.42 * smoothstep(0.0, 0.35, t), 1.0, smoothstep(0.05, 0.14, fw)); }`}),bronze:zi("stone",{skin:"bronze",bump:.65,rough:.46,metal:.72}),iron:Bn({color:2893603,roughness:.52,metalness:.65}),dark:Bn({color:460036,roughness:1}),paper:Bn({color:10653292,emissive:16751176,emissiveIntensity:0}),lamp:Bn({color:12888698,emissive:16749632,emissiveIntensity:0}),glow:Bn({color:14207144,emissive:16749634,emissiveIntensity:.25,roughness:.78},{glow:!0,colour:"{ float r = fract(vAt.x * 11.0); diffuseColor.rgb *= 0.82 + 0.25 * smoothstep(0.0, 0.2, r) * smoothstep(1.0, 0.8, r); }"}),ember:Bn({color:6296072,emissive:16722438,emissiveIntensity:3.5,roughness:.6},{glow:!0}),grass:Bn({color:16777215,roughness:.75,...ao},{wind:.055}),leaf:Bn({color:16777215,roughness:.6,...ao},{wind:.04}),cypress:Bn({color:16777215,roughness:.72,...ao},{wind:.014,colour:"{ float n = fract(sin(dot(floor(vAt * 18.0), vec2(12.9898, 78.233))) * 43758.5453); diffuseColor.rgb *= 0.86 + 0.26 * n; }"}),cloth:Bn({color:16777215,roughness:.94,...ao},{wind:.016,colour:Lu(260,.8)}),pot:Bn({color:16777215,roughness:.5},{colour:"diffuseColor.rgb *= vTint.rgb * 0.9;"}),straw:Bn({color:9797464,...ao},{colour:Lu(55,.45)}),mat:Bn({color:7299660,...ao},{colour:Lu(22,.4)}),dye:Bn({color:16777215,roughness:.08})},sp=()=>Promise.all(ip);function Ou(i){let t=new On,e=(n,s,r,o)=>t.setAttribute(n,new yn(s.slice(0,i.k*r),r,o));return e("position",i.p,3),e("normal",i.n,4,!0),e("uv",i.t,2),e("tint",i.c,4,!0),t.setIndex(new yn(i.k>65535?new Uint32Array(i.f):new Uint16Array(i.f),1)),t.computeBoundingSphere(),t}var rp={value:new Ut(14473424)},op={value:.24};function ap(i,t,e,n,s,{alpha:r=1,speed:o=.14,lean:l=.65}={}){let a=new ei,c=new ne({transparent:!0,depthWrite:!1,side:qn,uniforms:{uTime:Ua,spots:{value:$c},uCol:rp,uAlpha:op,uMul:{value:r},uSpeed:{value:o},uLean:{value:l}},vertexShader:`
      uniform float uTime, uSpeed, uLean;
      varying vec2 vUv; varying float vH;
      void main() {
        vUv = uv; vH = uv.y;
        vec3 p = position;
        float spread = 0.32 + 1.15 * pow(uv.y, 0.85);
        p.x *= spread;
        float bend = uv.y * uv.y;
        p.x += uLean * bend + sin(uTime * 0.85 + uv.y * 4.2) * 0.18 * bend;
        p.z += cos(uTime * 0.72 + uv.y * 3.6) * 0.14 * bend;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform sampler2D spots; uniform float uTime, uAlpha, uMul, uSpeed; uniform vec3 uCol;
      varying vec2 vUv; varying float vH;
      void main() {
        // Gentle domain-warped billowy wisp (aspect-matched so no vertical streaks)
        float t = uTime * uSpeed;
        vec2 p = vec2((vUv.x - 0.5) * 1.4, vUv.y * 2.2 - t);
        vec2 warp = (texture2D(spots, p * 0.35 + vec2(0.11, -t * 0.25)).rg - 0.5) * 0.42;
        float w = abs(vUv.x - 0.5) * 2.0;
        float n1 = texture2D(spots, p * 0.45 + warp).r;
        float n2 = texture2D(spots, p * 0.95 - warp * 0.7 + vec2(0.37, 0.2)).g;
        float billow = n1 * 0.62 + n2 * 0.38;
        // Hard-safe edge fade to zero well before quad border (w = 0.82)
        float edge = smoothstep(0.84, 0.08, w + (billow - 0.5) * 0.45);
        float env = smoothstep(0.0, 0.14, vH) * smoothstep(1.0, 0.24, vH);
        float wisp = smoothstep(0.38, 0.76, billow);
        float a = edge * edge * env * wisp * uAlpha * uMul;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uCol * (0.86 + 0.24 * billow), a);
      }`});for(let h=0;h<3;h++){let p=new Wn(n,s,8,22);p.translate(0,s/2,0);let d=new Le(p,c);d.rotation.y=h*Math.PI/3,a.add(d)}return a.position.copy(kn(i,t,e)),ze.add(a),a}var Y0=ap(0,-6.5,2.02,1.35,3.8,{alpha:.95,speed:.14,lean:.55}),$0=ap(.02,15.79,2.9,.32,1.65,{alpha:.62,speed:.12,lean:.18}),lp={value:new Ut(16773590)},cp={value:.28},Yw=(()=>{let i=qe?80:240,t=new Float32Array(i*3),e=new Float32Array(i),n=77,s=()=>(n=Math.imul(n^n>>>15,739982445)+695872825|0,((n^n>>>13)>>>0)/4294967296);for(let a=0;a<i;a++){let c=a<i*.35,h=c?(s()-.5)*16:(s()-.5)*32,p=c?9.5+s()*9.5:-20+s()*26,d=c?1.5+s()*4.2:.4+s()*6.5,f=kn(h,p,d);t.set([f.x,f.y,f.z],a*3),e[a]=s()*6.283}let r=new On;r.setAttribute("position",new yn(t,3)),r.setAttribute("aPhase",new yn(e,1));let o=new ne({transparent:!0,depthWrite:!1,blending:Gs,uniforms:{uTime:Ua,uCol:lp,uAlpha:cp},vertexShader:`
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
      }`}),l=new Lo(r,o);return ze.add(l),l})(),ci=new zs(16777215,1),hp=kn(0,-2,0);ci.castShadow=!0;ci.shadow.mapSize.setScalar(qe?2048:4096);Object.assign(ci.shadow.camera,{left:-36,right:36,top:34,bottom:-34,near:1,far:140});ci.shadow.bias=-3e-4;ci.shadow.normalBias=qe?.04:.025;ci.target.position.copy(hp);ze.add(ci,ci.target);var lo={day:{sky:"day",from:[-28,-32,42],sun:16773336,power:4.4,air:1,exposure:1.1,fog:[11845574,.0044],glow:.35,ember:2.2,lamp:0,paper:0,lamps:.5,turn:1.15,street:1.45,back:.85,bloom:.055,murk:[.045,.058,.042],smoke:[15130836,.22],dust:[16773848,.2],nightTint:0},evening:{sky:"evening",from:[-48,-16,16],sun:16752480,power:2.4,air:.72,exposure:1.04,fog:[8286322,.0085],glow:3.4,ember:4.5,lamp:2,paper:.14,lamps:7.2,turn:-.9,street:1.3,back:.72,bloom:.15,murk:[.022,.026,.024],smoke:[14467754,.26],dust:[16764832,.26],nightTint:0},night:{sky:"evening",from:[26,-34,34],sun:8103132,power:1.15,air:.24,exposure:.94,fog:[1186086,.0155],glow:4.2,ember:7.5,lamp:1.8,paper:.08,lamps:8.5,turn:2.2,street:.42,back:.1,bloom:.24,murk:[.008,.014,.02],smoke:[9086146,.3],dust:[9482966,.15],nightTint:1}};ke&&(Object.assign(lo.day,{power:6.2,exposure:1.04,inside:2.1,fog:[11845832,.0028],back:.95,air:1,street:1.05,gain:1.6,rays:55e-5,bloom:.06}),Object.assign(lo.evening,{sun:16757368,power:3.2,inside:1.35,exposure:1.04,back:.42,air:.42,street:1,gain:.9,fog:[4999254,.0062],glow:1.8,lamp:1.6,lamps:8.5,rays:.004,bloom:.13}),Object.assign(lo.night,{sun:8563940,power:1.35,inside:1.35,exposure:.96,back:.07,air:.18,street:.36,gain:.55,fog:[988706,.0135],glow:2.8,ember:8.5,lamps:9,rays:.0032,bloom:.24}));var La=[];function Gi(i,t,e,n=9,s=1,{color:r=16753752,shadow:o=!1,nightOnly:l=!1,hall:a=!1}={}){if(La.length>=(qe?4:9))return;let c=new Wo(r,0,n,1.55);c.position.copy(kn(i,t,e)),c.k=s,c.baseIntensity=0,c.nightOnly=l,c.hall=a,c.phase=La.length*1.9,ke&&o&&(c.castShadow=!0,c.shadow.mapSize.setScalar(512),c.shadow.camera.near=.35,c.shadow.bias=-.004,c.shadow.normalBias=.03,c.shadow.radius=3),ze.add(c),La.push(c)}var uy={},up=new Vr(ie),fy=i=>uy[i]||=new Pc().loadAsync(`${ep}sky/${i}.bin`).then(t=>(t.mapping=kr,{t,env:up.fromEquirectangular(t).texture})),fp=new is(qe?128:256,{type:ee}),Z0=new Ii(.1,220,fp),sr,Nu;async function Bu(i){sr=i;let t=lo[i],[e,n]=await Promise.all([fy(t.sky),z0(i,ze)]);if(sr!==i)return;n?.(),co&&(co.amount=t.rays||0),oo.value=t.gain||1,ze.background=e.t,ze.environment=e.env,ze.backgroundIntensity=t.back,ze.environmentIntensity=t.air,ze.backgroundRotation.y=ze.environmentRotation.y=t.turn,ze.fog=new Ro(...t.fog),ci.position.copy(hp).add(kn(...t.from)),ci.color.set(t.sun),ci.intensity=t.power,ie.toneMappingExposure=t.exposure,pp.strength=t.bloom,ls.glow.emissiveIntensity=t.glow,ls.ember.emissiveIntensity=t.ember,ls.lamp.emissiveIntensity=t.lamp,ls.paper.emissiveIntensity=t.paper,rp.value.set(t.smoke[0]),op.value=t.smoke[1],lp.value.set(t.dust[0]),cp.value=t.dust[1];for(let r of La){let o=i==="night"&&r.hall?.14:1;r.baseIntensity=r.nightOnly&&i==="day"?0:t.lamps*r.k*o,r.intensity=r.baseIntensity}Hi.material.uniforms.murk.value.set(...t.murk),mp.uniforms.uNight.value=t.nightTint,Fa(),Z0.position.copy(kn(0,-10,2.8));let s=ie.toneMapping;ie.toneMapping=Sn,Hi.visible=!1,Y0.visible=!1,$0.visible=!1,Z0.update(ie,ze),Hi.visible=!0,Y0.visible=!0,$0.visible=!0,ie.toneMapping=s,Nu?.dispose(),Nu=up.fromCubemap(fp.texture),ze.environment=Nu.texture,ze.environmentIntensity=t.street,ze.environmentRotation.y=0}var Fa=()=>{ie.shadowMap.needsUpdate=!0},ku=new pe(4,4,{type:ee,samples:0}),as=new an,Fu=new Gn(new H(0,1,0),1e3);ie.clippingPlanes=[Fu];var dy=ue.x1-ue.x0+.2,py=ue.y1-ue.y0+.2,my=(ue.y0+ue.y1)/2,Hi=new Le(new Wn(dy,py),new ne({uniforms:{...cn.clone(vt.fog),tMirror:{value:ku.texture},at:{value:new Jt},uTime:Ua,spots:{value:$c},murk:{value:new Ut}},fog:!0,vertexShader:"uniform mat4 at; varying vec4 vM; varying vec3 vW; varying float vFogDepth; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vM = at * w; vec4 mv = viewMatrix * w; vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform sampler2D tMirror, spots; uniform float uTime; uniform vec3 murk, fogColor; uniform float fogDensity; varying vec4 vM; varying vec3 vW; varying float vFogDepth;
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
      }`}));Hi.rotation.x=-Math.PI/2;Hi.position.copy(kn(0,my,bi));ze.add(Hi);var rr={mirror:1,frame:0};function gy(){if(He.position.y<bi)return;He.updateMatrixWorld();let i=He.matrixWorld.elements,t=2*bi;as.position.set(i[12],t-i[13],i[14]),as.up.set(i[4],-i[5],i[6]),as.lookAt(i[12]-i[8],t-(i[13]-i[9]),i[14]-i[10]),as.projectionMatrix.copy(He.projectionMatrix),as.projectionMatrixInverse.copy(He.projectionMatrixInverse),as.updateMatrixWorld(),Hi.material.uniforms.at.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(as.projectionMatrix).multiply(as.matrixWorldInverse);let e=ie.toneMapping;Hi.visible=!1,Fu.constant=-bi,ie.toneMapping=Sn,ie.setRenderTarget(ku),ie.clear(),Ia.value=0,ie.render(ze,as),Ia.value=1,ie.setRenderTarget(null),ie.toneMapping=e,Fu.constant=1e3,Hi.visible=!0}var xy=new ln(kn(ue.x0-.5,ue.y1+.5,bi-.1),kn(ue.x1+.5,ue.y0-.5,bi+.1)),J0=new Pi,_y=new Jt,cs=new Dc(ie,new pe(4,4,{type:ee,samples:qe?2:4}));cs.addPass(new Lc(ze,He));var ar=new ga(ze,He,4,4);ar.updateGtaoMaterial({radius:.34,distanceExponent:1.5,thickness:.65,scale:1,samples:10});ar.blendIntensity=.78;ar.enabled=!qe;cs.addPass(ar);var co=ke?new Ca(He,ci,()=>ar.normalRenderTarget.depthTexture):null;co&&cs.addPass(co);var dp=()=>G0(ie,ze,Hi),pp=new qr(new It(4,4),.1,.6,1.45);cs.addPass(pp);cs.addPass(new Fc);var mp=new Xr({uniforms:{tDiffuse:{value:null},uNight:{value:0}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uNight; varying vec2 v;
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
    }`});cs.addPass(mp);var or=Math.min(devicePixelRatio,qe?1.5:2);function Zc(){let i=innerWidth,t=innerHeight,e=qe?.4:ke?.85:.6;ie.setPixelRatio(or),ie.setSize(i,t),cs.setPixelRatio(or),cs.setSize(i,t),ku.setSize(Math.round(i*or*e),Math.round(t*or*e)),He.aspect=i/t,He.fov=i>t?62:74,He.updateProjectionMatrix()}addEventListener("resize",Zc);var Uu=0;function gp(i,t){if(Ua.value=i,sr&&sr!=="day"){for(let e of La)if(e.baseIntensity>0){let n=1+.06*Math.sin(i*5.7+e.phase)+.04*Math.sin(i*11.3+e.phase*2.1);e.intensity=e.baseIntensity*n}}ke&&sr&&(Uu+=(H0(He.position)-Uu)*(Na?1:.04),ie.toneMappingExposure=lo[sr].exposure*(1+((lo[sr].inside||1)-1)*Uu)),ie.info.reset(),He.updateMatrixWorld(),J0.setFromProjectionMatrix(_y.multiplyMatrices(He.projectionMatrix,He.matrixWorldInverse)),rr.mirror&&rr.frame++%rr.mirror===0&&J0.intersectsBox(xy)&&(t(!0),gy(),t(!1)),cs.render()}var K0=0;function xp(){return K0++,co?.enabled?co.enabled=!1:ar.enabled?ar.enabled=!1:rr.mirror<2?rr.mirror=2:or>.8?(or=Math.max(.8,or*.82),Zc()):rr.mirror=Math.min(4,rr.mirror+1),K0}var Jc=(i,t,e)=>({x:i,y:7,side:"north",seed:e,spec:t}),Kc=(i,t,e)=>({x:i,y:-7,side:"south",seed:e,spec:t}),Zw={pawnshop:Jc(-20.3,{ground:["window","gate","blank","window"],upper:["window","window","window","window"],wall:"brick",gable:"step5",ridge:"fine",foot:.6,depth:9,tile:.68,wood:"dark",lattice:"steps",age:.1,sign:["coin",4.6,3.2]},11),tea:Jc(-11.2,{ground:["shop","leaves","shop"],upper:["balcony","balcony","balcony"],wall:"lime",wood:"red",leafs:"dark",jut:0,lit:!0,trade:"jars",ridge:"fine",lattice:"long",age:.3,sign:["gourd",.1,3]},12),inn:Jc(-4,{ground:[],inn:!0,upper:["band","band","balcony","balcony","balcony","band","band"],wood:"dark",leafs:"plain",lit:!0,jut:.55,ridge:"fine",lattice:"grid",age:.2,depth:9,slope:.6},13),cloth:Jc(17.5,{ground:["shop","boards"],upper:["shutters","window"],tone:"cream",gable:"round",trade:"cloth",pent:!0,age:.4,leafs:"green",sign:["flag",2.1,3]},14),paper:Kc(-20,{ground:["shop","leaves","boards"],upper:null,wall:"lime",tone:"rose",trade:"lanterns",gable:"step3",wood:"plain",age:.4,lattice:"grid",lit:!0,sign:["lanterns",2.4,2.9]},21),narrow:Kc(-13.2,{ground:["door","window"],upper:["shutters","window"],wall:"limeOld",gable:"step5",pent:!0,age:.7,leafs:"blue"},22),basket:Kc(-8.3,{ground:["shop","hatch","door"],upper:["planks","shutters","planks"],wall:"clay",wallUp:"board",tone:"ochre",wood:"grey",trade:"baskets",jut:.4,age:.95,sag:.14,slope:.5,plankGable:!0},23),last:Kc(19.4,{ground:["boards","bars"],upper:null,wall:"clay",tone:"ochre",wood:"grey",age:1,sag:.16,slope:.5,plankGable:!0,depth:7},24)};var Tn=(i,t)=>t[Math.floor(i()*t.length)];function _p(i,t){let e=Tn(i,["poor","middle","middle","rich"]),n={poor:Tn(i,["clay","limeOld"]),middle:Tn(i,["lime","limeOld"]),rich:Tn(i,["brick","lime"])}[e],s=e==="poor"?i()<.4:i()<.85,r=Tn(i,["shop","leaves","boards","hatch"]),o={poor:["door","bars","boards","hatch"],middle:["shop","door","window","boards","leaves"],rich:["window","gate","window","leaves"]}[e],l=Array.from({length:t},()=>Tn(i,o));e!=="rich"&&(l[Math.floor(i()*t)]=r),l.some(p=>["door","gate","shop","leaves","boards"].includes(p))||(l[0]="door");let a={poor:["planks","shutters","blank"],middle:["window","shutters","band","window"],rich:["window","window","window"]}[e],c=e!=="poor"&&i()<.35&&n!=="brick"?Tn(i,["balcony","band"]):null,h={poor:"timber",middle:Tn(i,["timber","timber","step3","round"]),rich:Tn(i,["step5","round","step5"])}[e];return{ground:l,upper:s?l.map(()=>c||Tn(i,a)):null,wall:n,wallUp:n==="clay"?"limeOld":n,tone:Tn(i,{poor:["ochre","grey","cream"],middle:["white","cream","rose","blue","ochre"],rich:["white","white","cream"]}[e]),wood:Tn(i,{poor:["grey","plain"],middle:["plain","dark","red"],rich:["dark","red"]}[e]),leafs:Tn(i,[null,null,"green","blue","dark"]),lattice:Tn(i,["steps","grid","long"]),gable:h,ridge:e==="rich"||i()<.4?"fine":"plain",foot:e==="rich"?.6:.3,age:{poor:.95,middle:.45,rich:.1}[e],sag:e==="poor"?.14:.05,slope:.48+.14*i(),pent:s&&!c&&e!=="rich"&&i()<.5,jut:s&&!c&&h==="timber"&&i()<.4?.45:0,plankGable:e==="poor"&&i()<.6,lit:i()<.5,trade:Tn(i,["jars","cloth","baskets","lanterns"]),tile:.68+.16*i(),sign:i()<.7?[Tn(i,["gourd","flag","lanterns"]),.15,s?3:2.8]:null}}var vp=l0(),vy=new Set(["mud","dye","ember"]),Rs=[],zu={ms:0};function yp(i){let t=new ei;t.tri=0;for(let[e,n]of Object.entries(i.shapes)){if(!n.f.length)continue;let s=ls[e];if(!s)continue;let r=new Le(Ou(n),s);r.castShadow=!vy.has(e),r.receiveShadow=e!=="ember",r.name=e,t.add(r),t.tri+=n.f.length/3}for(let[e,n]of Object.entries(i.tiles)){if(!n.length)continue;let s=Ou(vp[e]),r=new Do(s,ls.tile,n.length),o=new Uint8Array(n.length*4),l=new Jt;n.forEach(({m:a,c,n:h},p)=>{l.set(a[0],a[3],a[6],a[9],a[1],a[4],a[7],a[10],a[2],a[5],a[8],a[11],0,0,0,1),r.setMatrixAt(p,l),o.set([c[0]*160,c[1]*160,c[2]*160,Su([a[9],a[10],a[11]+.04],h)*255].map(d=>Math.min(255,d)),p*4)}),s.setAttribute("own",new Bs(o,4,!0)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),t.add(r),t.tri+=vp[e].f.length/3*n.length}return t}var jc=i=>{i&&(ho.remove(i),i.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose()}))};function yy(i){jc(i.near),jc(i.far),i.far=yp(Oc(!1,i.seed,i.make)),i.near=i.back?null:yp(Oc(!0,i.seed,i.make)),ho.add(i.far),i.near&&(ho.add(i.near),i.near.visible=!1)}var My=[[-28,-40,2,4,201],[-19,-40,2,4,202],[-10,-40,2,3,203],[4,-40,2,4,204],[13,-40,2,4,205],[22,-40,2,4,206],[-29,-24,1,4,211],[-29,-14,1,4,212],[-29,-4,1,4,213],[-29,6,1,4,214],[-29,16,1,4,215],[-29,26,1,3,216],[-41,-22,1,4,231],[-41,-11,1,4,232],[-41,0,1,4,233],[-41,11,1,4,234],[-41,22,1,4,235],[-24,28,0,4,221],[-14,28,0,4,222],[-4,28,0,4,223],[6,28,0,4,224],[16,28,0,4,225],[24,28,0,3,226],[-20,40,0,4,241],[-9,40,0,4,242],[2,40,0,4,243],[13,40,0,4,244]];function Sy(){let i=[],t=(n,s,r,o,l={})=>i.push({name:n,box:s,seed:r,make:o,...l});t("mainHall",[-12,3,12,22],101,()=>w0()),t("mountainGate",[-9,-30,9,-20],102,()=>Mt([0,-26.5],{},()=>v0())),t("bellPavilion",[-17.5,-12,-10.5,-5],103,()=>S0(-13.8,-8.5)),t("drumPavilion",[10.5,-12,17.5,-5],104,()=>b0(13.8,-8.5)),t("westGallery",[-25,-22,-20,6],105,()=>Mt([-20.6,5.5],{quarter:-1},()=>Tu(26.5,10))),t("eastGallery",[20,-22,25,6],106,()=>Mt([20.6,-21],{quarter:1},()=>Tu(26.5,10))),t("basin",[-6.5,-18,6.5,-12],110,()=>_0()),t("burner",[-2,-8.5,2,-4.5],111,()=>y0(0,-6.5)),t("cypressW",[-12,-5,-4,3],112,()=>Mt([-8.4,-1.2],{},()=>Hc(8.4,31))),t("cypressE",[4,-5,12,3],113,()=>Mt([8.4,-1.2],{},()=>Hc(7.9,53))),t("courtyardProps",[-19,-22,19,4],114,()=>{for(let n of[-8.4,8.4])for(let s=0;s<8;s++){let r=s/8*6.283;Mt([n+Math.cos(r)*1.15,-1.2+Math.sin(r)*1.15],{angle:r},()=>{As(-.18,.18,-.35,.35,{long:.7,wide:.36,tint:.9})})}Gc(-7.2,-10.8,0,{angle:-.25}),Gc(7.2,-10.8,0,{angle:.25}),to(-3.2,-9.8,0,{lit:!0}),to(3.2,-9.8,0,{lit:!0}),to(-3.5,1.8,0,{lit:!0}),to(3.5,1.8,0,{lit:!0}),Vc(-18.2,-14.5,0,1.4),Vc(18.2,-14.5,0,1.4),Xc(-18.8,2.2,1.3,1),Xc(18.8,2.2,1.3,2)});let e=[[-2.6,2.6,3.1,6.2],[-9,-6.4,3.1,6.2],[6.4,9,3.1,6.2]];return t("paveSouth",[-21,-24,21,-11],120,()=>{wa(-20.6,20.6,-23.6,ue.y0-.05),wa(-20.6,20.6,ue.y1+.05,-11),As(-20.6,ue.x0-.05,ue.y0-.05,ue.y1+.05,{long:1.15,wide:.62,tint:.94}),As(ue.x1+.05,20.6,ue.y0-.05,ue.y1+.05,{long:1.15,wide:.62,tint:.94})}),t("paveNorth",[-21,-11,21,6.2],121,()=>wa(-20.6,20.6,-11,6.1,{holes:e})),t("pavePlaza",[-26,-37,26,-25],122,()=>{wa(-25,25,-36,-25.2),Wc(-5.8,-31.2,1),Wc(5.8,-31.2,1)}),t("wallsSouth",[-27,-28,27,-25],130,()=>{Mt([-25.6,-26.7],{},()=>no(17.8,3.6,{shift:1})),Mt([7.8,-26.7],{},()=>no(17.8,3.6,{shift:17}))}),t("wallsSides",[-26,-27,26,26],131,()=>{Mt([-25.6,24.8],{},()=>no(51.2,3.8,{shift:33})),Mt([-25.6,24.8],{quarter:-1},()=>no(51.5,3.6,{shift:49})),Mt([25.6,-26.7],{quarter:1},()=>no(51.5,3.6,{shift:67}))}),t("cityWall",[30,-68,46,64],140,()=>T0()),t("cornerHouseW",[-28,-35,-18,-26],150,()=>{Mt([-25.6,-27.2],{},()=>zc({ground:["shop","leaves","boards"],upper:["window","balcony","window"],wall:"lime",wood:"dark",leafs:"green",gable:"step5",ridge:"fine",trade:"lanterns",lit:!0,age:.35},150))}),t("cornerHouseE",[18,-35,28,-26],151,()=>{Mt([19.4,-27.2],{},()=>zc({ground:["door","window","shop"],upper:["shutters","window","shutters"],wall:"limeOld",tone:"cream",wood:"plain",gable:"round",ridge:"plain",trade:"jars",lit:!0,age:.55},151))}),My.forEach(([n,s,r,o,l])=>{t(`town${l}`,[n-4,s-4,n+10,s+10],l,()=>{let a=l*7919,c=()=>(a=Math.imul(a^a>>>15,739982445)+695872825|0,((a^a>>>13)>>>0)/4294967296);c();let h=_p(c,o),p=u0(h);Mt(r===2?[n+p,s]:[n,s],{quarter:r},()=>zc(h,l))},{back:!0})}),t("earthApron",[-80,-80,80,80],190,()=>{eo(-68,-20.2,-68,64,-.08,.72),eo(20.2,42,-68,64,-.08,.72),eo(-20.4,20.4,6,64,-.08,.72),eo(-20.4,20.4,-68,-23.4,-.08,.72)},{back:!0}),i}async function Mp(i,t){let e=performance.now(),n=Sy();a0();for(let s of n)Oc(!1,s.seed,s.make);for(let[s,r]of n.entries()){let o=Rs.find(l=>l.name===r.name);o&&(jc(o.near),jc(o.far),Rs.splice(Rs.indexOf(o),1)),yy(r),Rs.push(r),i?.(s+1,n.length),await t?.()}zu.ms=performance.now()-e,Fa()}var Hu=qe?18:ke?54:32,Gu=i=>{Hu=i},Sp=()=>Hu;function bp(i,t,e){for(let n of Rs){if(!n.near)continue;let[s,r,o,l]=n.box,a=Math.hypot(Math.max(s-i,0,i-o),Math.max(r-t,0,t-l),Math.max(0,e-12)),c=n.close;n.close=a<Hu+(c?2:0),n.near.visible=n.close,n.far.visible=!n.close}}var uo=i=>{for(let t of Rs)t.near&&(t.near.visible=!i&&t.close,t.far.visible=i||!t.close)};var un=i=>document.getElementById(i),Wu=(i,t,e)=>Math.min(e,Math.max(t,i)),Vt={x:0,y:-15.5,z:.78,a:0,look:.08,over:null},wp=1.62,Ap=0,by=[[-24,-35.5,24,-29.2],[-1.7,-29.6,1.7,-22.5],[-19.8,-23,19.8,3.2],[-23.2,-20.6,-19.8,5.2],[19.8,-20.6,23.2,5.2],[-2.35,3,-.72,6.4],[.72,3,2.35,6.4],[-8.7,3,-6.7,6.4],[6.7,3,8.7,6.4],[-11.4,6.3,11.4,8.2],[-1.95,7.8,1.95,9],[-8.6,8.8,8.6,19.6]],wy=[[ue.x0-.35,ue.y0-.35,-1.48,ue.y1+.35],[1.48,ue.y0-.35,ue.x1+.35,ue.y1+.35],[-1.55,-8.05,1.55,-4.95],[-9.7,-2.5,-7.1,.1],[7.1,-2.5,9.7,.1],[-16.8,-11.5,-10.8,-5.5],[10.8,-11.5,16.8,-5.5],[-2.1,15.1,2.1,16.5],[-2.6,17,2.6,19.6]],Tp=(i,t,e)=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3],eh=(i,t)=>by.some(e=>Tp(e,i,t))&&!wy.some(e=>Tp(e,i,t)),Rp=(i,t)=>Math.abs(i)<1.6&&t>ue.y0-1.2&&t<ue.y1+1.2?ba(t):t>3.1&&t<21.6?x0(i,t):Math.abs(i)>20.1&&t>-21.5&&t<6?.22:0;function Cp(i,t,e){let n=Math.sin(Vt.a),s=Math.cos(Vt.a),r=(n*t+s*i)*e,o=(s*t-n*i)*e;eh(Vt.x+r,Vt.y+o)?(Vt.x+=r,Vt.y+=o):eh(Vt.x+r,Vt.y)?Vt.x+=r:eh(Vt.x,Vt.y+o)&&(Vt.y+=o)}var nh=[["Forecourt",-4.2,-19,.2,.08],["Bridge",0,-15,0,.09],["Incense Burner",-3.6,-11,.36,.08],["Main Hall",0,1,0,.14],["Inside Hall",0,9.6,0,.02],["Altar & Judges",-4.2,11.4,.56,.03],["Spirit Ramp",-2.6,2.6,.58,-.08],["Bell Pavilion",-6.2,-13.2,-.72,.18],["Drum & Gate",6.2,-13.2,.72,.18],["Mountain Gate",0,-33.5,0,.12],["East Gallery",21.6,-15,-.18,.04],["From above",null]];function ih(i){let[t,e,n,s,r]=i;e===null?Vt.over={a:.56,r:44,h:.64}:(Object.assign(Vt,{x:e,y:n,a:s,look:r,over:null}),Vt.z=Rp(e,n));for(let o of un("places").children)o.setAttribute("aria-pressed",o.textContent===t)}for(let i of nh){let t=document.createElement("button");t.textContent=i[0],t.onclick=()=>{ih(i),Yu()},un("places").append(t)}var lr={},Kn={id:null,x:0,y:0},hs={id:null},Ep=!1,Yu=()=>{Ep||(Ep=!0,un("hint").style.opacity=0)};addEventListener("keydown",i=>{(i.target.tagName!=="BUTTON"||!["Space","Enter"].includes(i.code))&&(lr[i.code]=!0),i.code.startsWith("Arrow")&&i.preventDefault()});addEventListener("keyup",i=>{lr[i.code]=!1});addEventListener("blur",()=>{for(let i in lr)lr[i]=!1});var Oa=ie.domElement;Oa.addEventListener("pointerdown",i=>{Oa.setPointerCapture(i.pointerId),i.pointerType!=="mouse"&&i.clientX<innerWidth*.45&&Kn.id===null&&!Vt.over?(Object.assign(Kn,{id:i.pointerId,x0:i.clientX,y0:i.clientY,x:0,y:0}),un("stick").hidden=!1,un("stick").style.transform=`translate(${i.clientX-48}px,${i.clientY-48}px)`):hs.id===null&&Object.assign(hs,{id:i.pointerId,x:i.clientX,y:i.clientY})});Oa.addEventListener("pointermove",i=>{if(i.pointerId===Kn.id){let t=(i.clientX-Kn.x0)/44,e=(i.clientY-Kn.y0)/44,n=Math.max(1,Math.hypot(t,e));Kn.x=t/n,Kn.y=e/n,un("knob").style.transform=`translate(${Kn.x*34}px,${Kn.y*34}px)`,Yu()}else if(i.pointerId===hs.id){let t=i.clientX-hs.x,e=i.clientY-hs.y,n=2.6/Math.min(innerWidth,900);Vt.over?(Vt.over.a-=t*n,Vt.over.h=Wu(Vt.over.h+e*n,.18,1.42)):(Vt.a-=t*n,Vt.look=Wu(Vt.look+e*n,-1.2,1.2)),hs.x=i.clientX,hs.y=i.clientY}});for(let i of["pointerup","pointercancel"])Oa.addEventListener(i,t=>{t.pointerId===Kn.id&&(Object.assign(Kn,{id:null,x:0,y:0}),un("stick").hidden=!0,un("knob").style.transform=""),t.pointerId===hs.id&&(hs.id=null)});Oa.addEventListener("wheel",i=>{Vt.over&&(Vt.over.r=Wu(Vt.over.r+i.deltaY*.025,16,75))},{passive:!0});function Pp(i){Ap+=i;let t=(r,o)=>lr[r]||lr[o]?1:0,e=t("KeyD","KeyE")-t("KeyA","KeyQ")+Kn.x,n=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-Kn.y;Vt.a+=(t("ArrowRight")-t("ArrowLeft"))*i*1.6;let s=Math.hypot(e,n);if(s>1&&(e/=s,n/=s),s>.05){Vt.over&&ih(nh[0]);let r=(lr.ShiftLeft?5:2.8)*i;for(let o=0;o<4;o++)Cp(e,n,r/4);for(let o of un("places").children)o.setAttribute("aria-pressed",!1);Yu()}Vt.z+=(Rp(Vt.x,Vt.y)-Vt.z)*Math.min(1,i*9),Xu()}function Xu(){if(Vt.over){let{a:t,r:e,h:n}=Vt.over;He.position.copy(kn(-e*Math.sin(t)*Math.cos(n),-4-e*Math.cos(t)*Math.cos(n),2+e*Math.sin(n))),He.lookAt(kn(0,-2,2.5))}else He.position.copy(kn(Vt.x,Vt.y,Vt.z+wp)),He.lookAt(kn(Vt.x+Math.sin(Vt.a)*Math.cos(Vt.look),Vt.y+Math.cos(Vt.a)*Math.cos(Vt.look),Vt.z+wp+Math.sin(Vt.look)));let i=He.position;bp(i.x,-i.z,i.y)}var Ip=()=>gp(Ap,uo),qu=0,Qc=0,Vu=0,Ty=0,th=0;function Dp(i){requestAnimationFrame(Dp);let t=Math.min(.1,(i-qu)/1e3);if(qu=i,!document.hidden&&(Pp(t),Ip(),Qc+=t,Vu++,Qc>1.5)){let e=Vu/Qc;un("count").textContent=`${Math.round(e)} pictures a second`,Qc=Vu=0,Ty++>1&&(th=e<27?th+1:0,th>1&&(th=0,xp()%2===0&&Gu(Math.max(10,Sp()*.78))))}}var Ey=()=>new Promise(i=>Na?i():setTimeout(i)),Lp=async i=>{for(let t of document.querySelectorAll("[data-mood]"))t.setAttribute("aria-pressed",t.dataset.mood===i);uo(!0),await Bu(i),uo(!1)};for(let i of document.querySelectorAll("[data-mood]"))i.onclick=()=>Lp(i.dataset.mood);un("why").hidden=ke;un("why").textContent=qe?"Pass 1+ surfaces are for computers; phones show the lighter build.":"Ended with ?plain, so Pass 1+ surfaces are off.";if(ke){let i=un("pass");i.hidden=!1,i.onclick=()=>{os.value=1-os.value,i.textContent=`Pass 1+: ${os.value?"on":"off"}`,i.setAttribute("aria-pressed",!!os.value)}}(async()=>{Zc(),ih(nh[0]),await Promise.all([sp(),Mp((i,t)=>{un("say").textContent=`Building Temple of the City God, ${Math.round(i/t*100)} %`},Ey)]),Xu(),Gi(-4.2,6.8,js+4,12,1.35,{shadow:!0}),Gi(4.2,6.8,js+4,12,1.35,{shadow:!0}),Gi(0,15.6,js+2.4,11,1.25,{color:16747068,hall:!0}),Gi(0,-6.5,1.85,8.5,.95,{color:16739116,shadow:!0}),Gi(-17.8,-8.5,2.9,10,.95),Gi(17.8,-8.5,2.9,10,.95),Gi(0,-21.2,3.9,11,1.15),Gi(-3.2,-9.8,1.6,7.5,.55),Gi(3.2,-9.8,1.6,7.5,.55),uo(!0),await Bu("day"),uo(!1),un("hint").textContent=qe?"Left side: walk. Right side: look around.":"W A S D to walk, drag to look around.",window.trial={ready:!0,step:Pp,draw:Ip,go:i=>ih(nh.find(t=>t[0]===i)),me:Vt,eye:Xu,mood:Lp,parts:Rs,facts:zu,free:eh,info:()=>({tri:ie.info.render.triangles,calls:ie.info.render.calls,geo:ie.info.memory}),three:ie,camera:He,M:ls,setReach:Gu,shade:Fa,walk:Cp,work:dp,pass:os},un("wait").hidden=!0,Na||requestAnimationFrame(i=>{qu=i,Dp(i)})})().catch(i=>{un("say").textContent=`This did not load: ${i.message}`,console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
