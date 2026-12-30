(()=>{var d2=Object.defineProperty;var g1=(i,t)=>{for(var e in t)d2(i,e,{get:t[e],enumerable:!0})};var _1=globalThis.fetch.bind(globalThis);function p2(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}globalThis.fetch=async(i,t)=>{let e=i instanceof Request?i.url:String(i);if(!/\.bin(\.gz)?$/.test(e))return _1(i,t);let n=await _1(e+".txt",t);return n.ok?new Response(p2((await n.text()).trim())):n};var wl={};g1(wl,{ACESFilmicToneMapping:()=>hl,AddEquation:()=>Ei,AddOperation:()=>Rm,AdditiveAnimationBlendMode:()=>s0,AdditiveBlending:()=>il,AgXToneMapping:()=>Rr,AlphaFormat:()=>n0,AlwaysCompare:()=>o0,AlwaysDepth:()=>pc,AlwaysStencilFunc:()=>Um,AmbientLight:()=>uh,AnimationAction:()=>Mh,AnimationClip:()=>br,AnimationLoader:()=>ad,AnimationMixer:()=>xd,AnimationObjectGroup:()=>_d,AnimationUtils:()=>rd,ArcCurve:()=>Uc,ArrayCamera:()=>_h,ArrowHelper:()=>Hd,AttachedBindMode:()=>kf,Audio:()=>xh,AudioAnalyser:()=>gd,AudioContext:()=>nl,AudioListener:()=>pd,AudioLoader:()=>fd,AxesHelper:()=>Vd,BackSide:()=>An,BasicDepthPacking:()=>Lm,BasicShadowMap:()=>U_,BatchedMesh:()=>Rc,BezierInterpolant:()=>lh,Bone:()=>Lo,BooleanKeyframeTrack:()=>fs,Box2:()=>yh,Box3:()=>pn,Box3Helper:()=>kd,BoxGeometry:()=>xr,BoxHelper:()=>Bd,BufferAttribute:()=>_e,BufferGeometry:()=>Kt,BufferGeometryLoader:()=>gh,ByteType:()=>jd,Cache:()=>$i,Camera:()=>Ma,CameraHelper:()=>Od,CanvasTexture:()=>Fo,CapsuleGeometry:()=>Ic,CatmullRomCurve3:()=>Fc,CineonToneMapping:()=>cl,CircleGeometry:()=>Dc,ClampToEdgeWrapping:()=>ei,Clock:()=>Ed,Color:()=>gt,ColorKeyframeTrack:()=>Ko,ColorManagement:()=>fe,Compatibility:()=>bx,CompressedArrayTexture:()=>ed,CompressedCubeTexture:()=>nd,CompressedTexture:()=>fa,CompressedTextureLoader:()=>od,ConeGeometry:()=>zo,ConstantAlphaFactor:()=>Em,ConstantColorFactor:()=>bm,Controls:()=>Wd,CubeCamera:()=>ba,CubeDepthTexture:()=>Oo,CubeReflectionMapping:()=>ps,CubeRefractionMapping:()=>Cr,CubeTexture:()=>_r,CubeTextureLoader:()=>ld,CubicBezierCurve:()=>Ho,CubicBezierCurve3:()=>Oc,CubicInterpolant:()=>ah,CullFaceBack:()=>Xd,CullFaceFront:()=>um,CullFaceFrontBack:()=>N_,CullFaceNone:()=>hm,Curve:()=>mi,CurvePath:()=>kc,CustomBlending:()=>Sh,CustomToneMapping:()=>ul,CylinderGeometry:()=>ko,Cylindrical:()=>Ad,Data3DTexture:()=>aa,DataArrayTexture:()=>ra,DataTexture:()=>ln,DataTextureLoader:()=>cd,DataUtils:()=>Wf,DecrementStencilOp:()=>tx,DecrementWrapStencilOp:()=>nx,DefaultLoadingManager:()=>Xm,DepthFormat:()=>cs,DepthStencilFormat:()=>ki,DepthTexture:()=>Oi,DetachedBindMode:()=>Cm,DirectionalLight:()=>Sa,DirectionalLightHelper:()=>Fd,DiscreteInterpolant:()=>oh,DodecahedronGeometry:()=>Lc,DoubleSide:()=>Zn,DstAlphaFactor:()=>sl,DstColorFactor:()=>rl,DynamicCopyUsage:()=>_x,DynamicDrawUsage:()=>ux,DynamicReadUsage:()=>px,EdgesGeometry:()=>Nc,EllipseCurve:()=>da,EqualCompare:()=>Bm,EqualDepth:()=>gc,EqualStencilFunc:()=>ax,EquirectangularReflectionMapping:()=>dl,EquirectangularRefractionMapping:()=>pl,Euler:()=>Ui,EventDispatcher:()=>pi,ExternalTexture:()=>Bo,ExtrudeGeometry:()=>Gc,FileLoader:()=>Bi,Float16BufferAttribute:()=>Jf,Float32BufferAttribute:()=>Dt,FloatType:()=>Yn,Fog:()=>bc,FogExp2:()=>Sc,FramebufferTexture:()=>td,FrontSide:()=>qs,Frustum:()=>hs,FrustumArray:()=>No,GLBufferAttribute:()=>bd,GLSL1:()=>vx,GLSL3:()=>l0,GreaterCompare:()=>km,GreaterDepth:()=>xc,GreaterEqualCompare:()=>a0,GreaterEqualDepth:()=>_c,GreaterEqualStencilFunc:()=>hx,GreaterStencilFunc:()=>lx,GridHelper:()=>Nd,Group:()=>bi,HTMLTexture:()=>id,HalfFloatType:()=>Je,HemisphereLight:()=>xa,HemisphereLightHelper:()=>Ld,IcosahedronGeometry:()=>Wc,ImageBitmapLoader:()=>ud,ImageLoader:()=>Tr,ImageUtils:()=>yc,IncrementStencilOp:()=>Q_,IncrementWrapStencilOp:()=>ex,InstancedBufferAttribute:()=>Ji,InstancedBufferGeometry:()=>mh,InstancedInterleavedBuffer:()=>Sd,InstancedMesh:()=>ha,Int16BufferAttribute:()=>Zf,Int32BufferAttribute:()=>$f,Int8BufferAttribute:()=>qf,IntType:()=>Th,InterleavedBuffer:()=>ca,InterleavedBufferAttribute:()=>gr,Interpolant:()=>Gs,InterpolateBezier:()=>zf,InterpolateDiscrete:()=>bo,InterpolateLinear:()=>Mc,InterpolateSmooth:()=>lc,InterpolationSamplingMode:()=>Sx,InterpolationSamplingType:()=>yx,InvertStencilOp:()=>ix,KeepStencilOp:()=>cc,KeyframeTrack:()=>ni,LOD:()=>Ec,LatheGeometry:()=>qc,Layers:()=>oa,LessCompare:()=>Om,LessDepth:()=>mc,LessEqualCompare:()=>r0,LessEqualDepth:()=>ia,LessEqualStencilFunc:()=>ox,LessStencilFunc:()=>rx,Light:()=>ji,LightProbe:()=>dh,LightShadow:()=>va,Line:()=>Ki,Line3:()=>Cd,LineBasicMaterial:()=>wn,LineCurve:()=>Vo,LineCurve3:()=>Bc,LineDashedMaterial:()=>rh,LineLoop:()=>Cc,LineSegments:()=>Ti,LinearFilter:()=>De,LinearInterpolant:()=>Jo,LinearMipMapLinearFilter:()=>z_,LinearMipMapNearestFilter:()=>k_,LinearMipmapLinearFilter:()=>gi,LinearMipmapNearestFilter:()=>ml,LinearSRGBColorSpace:()=>Eo,LinearToneMapping:()=>ol,LinearTransfer:()=>wo,Loader:()=>Nn,LoaderUtils:()=>el,LoadingManager:()=>Qo,LoopOnce:()=>Pm,LoopPingPong:()=>Dm,LoopRepeat:()=>Im,MOUSE:()=>D_,Material:()=>dn,MaterialBlending:()=>F_,MaterialLoader:()=>ph,MathUtils:()=>Ix,Matrix2:()=>Rd,Matrix3:()=>te,Matrix4:()=>Yt,MaxEquation:()=>gm,Mesh:()=>Ae,MeshBasicMaterial:()=>Fi,MeshDepthMaterial:()=>Zo,MeshDistanceMaterial:()=>$o,MeshLambertMaterial:()=>ih,MeshMatcapMaterial:()=>sh,MeshNormalMaterial:()=>ma,MeshPhongMaterial:()=>eh,MeshPhysicalMaterial:()=>th,MeshStandardMaterial:()=>Ln,MeshToonMaterial:()=>nh,MinEquation:()=>mm,MirroredRepeatWrapping:()=>So,MixOperation:()=>Am,MultiplyBlending:()=>Zd,MultiplyOperation:()=>al,NearestFilter:()=>qe,NearestMipMapLinearFilter:()=>B_,NearestMipMapNearestFilter:()=>O_,NearestMipmapLinearFilter:()=>Aa,NearestMipmapNearestFilter:()=>Kd,NeutralToneMapping:()=>fl,NeverCompare:()=>Fm,NeverDepth:()=>dc,NeverStencilFunc:()=>sx,NoBlending:()=>mn,NoColorSpace:()=>_s,NoNormalPacking:()=>Z_,NoToneMapping:()=>wi,NormalAnimationBlendMode:()=>au,NormalBlending:()=>wa,NormalGAPacking:()=>J_,NormalRGPacking:()=>$_,NotEqualCompare:()=>zm,NotEqualDepth:()=>vc,NotEqualStencilFunc:()=>cx,NumberKeyframeTrack:()=>ga,Object3D:()=>Se,ObjectLoader:()=>hd,ObjectSpaceNormalMap:()=>Nm,OctahedronGeometry:()=>Yo,OneFactor:()=>_m,OneMinusConstantAlphaFactor:()=>wm,OneMinusConstantColorFactor:()=>Tm,OneMinusDstAlphaFactor:()=>Mm,OneMinusDstColorFactor:()=>ym,OneMinusSrcAlphaFactor:()=>Jd,OneMinusSrcColorFactor:()=>vm,OrthographicCamera:()=>Ws,PCFShadowMap:()=>wr,PCFSoftShadowMap:()=>fm,PMREMGenerator:()=>Pa,Path:()=>vr,PerspectiveCamera:()=>sn,Plane:()=>fi,PlaneGeometry:()=>us,PlaneHelper:()=>zd,PointLight:()=>ya,PointLightHelper:()=>Dd,Points:()=>ua,PointsMaterial:()=>Uo,PolarGridHelper:()=>Ud,PolyhedronGeometry:()=>Vs,PositionalAudio:()=>md,PropertyBinding:()=>Re,PropertyMixer:()=>vh,QuadraticBezierCurve:()=>Go,QuadraticBezierCurve3:()=>Wo,Quaternion:()=>Tn,QuaternionKeyframeTrack:()=>_a,QuaternionLinearInterpolant:()=>ch,R11_EAC_Format:()=>Oh,RED_GREEN_RGTC2_Format:()=>Sl,RED_RGTC1_Format:()=>iu,REVISION:()=>cm,RG11_EAC_Format:()=>yl,RGBADepthPacking:()=>q_,RGBAFormat:()=>Dn,RGBAIntegerFormat:()=>Ch,RGBA_ASTC_10x10_Format:()=>Kh,RGBA_ASTC_10x5_Format:()=>Zh,RGBA_ASTC_10x6_Format:()=>$h,RGBA_ASTC_10x8_Format:()=>Jh,RGBA_ASTC_12x10_Format:()=>jh,RGBA_ASTC_12x12_Format:()=>Qh,RGBA_ASTC_4x4_Format:()=>zh,RGBA_ASTC_5x4_Format:()=>Hh,RGBA_ASTC_5x5_Format:()=>Vh,RGBA_ASTC_6x5_Format:()=>Gh,RGBA_ASTC_6x6_Format:()=>Wh,RGBA_ASTC_8x5_Format:()=>qh,RGBA_ASTC_8x6_Format:()=>Xh,RGBA_ASTC_8x8_Format:()=>Yh,RGBA_BPTC_Format:()=>tu,RGBA_ETC2_EAC_Format:()=>Fh,RGBA_PVRTC_2BPPV1_Format:()=>Lh,RGBA_PVRTC_4BPPV1_Format:()=>Dh,RGBA_S3TC_DXT1_Format:()=>xl,RGBA_S3TC_DXT3_Format:()=>vl,RGBA_S3TC_DXT5_Format:()=>Ml,RGBDepthPacking:()=>X_,RGBFormat:()=>i0,RGBIntegerFormat:()=>H_,RGB_BPTC_SIGNED_Format:()=>eu,RGB_BPTC_UNSIGNED_Format:()=>nu,RGB_ETC1_Format:()=>Nh,RGB_ETC2_Format:()=>Uh,RGB_PVRTC_2BPPV1_Format:()=>Ih,RGB_PVRTC_4BPPV1_Format:()=>Ph,RGB_S3TC_DXT1_Format:()=>_l,RGDepthPacking:()=>Y_,RGFormat:()=>Xs,RGIntegerFormat:()=>Rh,RawShaderMaterial:()=>Sr,Ray:()=>Hs,Raycaster:()=>Td,RectAreaLight:()=>fh,RedFormat:()=>Ah,RedIntegerFormat:()=>gl,ReinhardToneMapping:()=>ll,RenderObjectRefreshType:()=>Tx,RenderTarget:()=>Co,RenderTarget3D:()=>vd,RepeatWrapping:()=>En,ReplaceStencilOp:()=>j_,ReverseSubtractEquation:()=>pm,RingGeometry:()=>Xc,SIGNED_R11_EAC_Format:()=>Bh,SIGNED_RED_GREEN_RGTC2_Format:()=>ru,SIGNED_RED_RGTC1_Format:()=>su,SIGNED_RG11_EAC_Format:()=>kh,SRGBColorSpace:()=>bn,SRGBTransfer:()=>Me,Scene:()=>mr,ShaderChunk:()=>le,ShaderLib:()=>Qi,ShaderMaterial:()=>ye,ShadowMaterial:()=>Qc,Shape:()=>Mr,ShapeGeometry:()=>Yc,ShapePath:()=>Gd,ShapeUtils:()=>Ni,ShortType:()=>Qd,Skeleton:()=>Ac,SkeletonHelper:()=>Id,SkinnedMesh:()=>wc,Source:()=>Hf,Sphere:()=>fn,SphereGeometry:()=>yr,Spherical:()=>wd,SphericalHarmonics3:()=>tl,SplineCurve:()=>qo,SpotLight:()=>hh,SpotLightHelper:()=>Pd,Sprite:()=>Tc,SpriteMaterial:()=>Do,SrcAlphaFactor:()=>$d,SrcAlphaSaturateFactor:()=>Sm,SrcColorFactor:()=>xm,StaticCopyUsage:()=>gx,StaticDrawUsage:()=>ou,StaticReadUsage:()=>dx,StereoCamera:()=>dd,StreamCopyUsage:()=>xx,StreamDrawUsage:()=>fx,StreamReadUsage:()=>mx,StringKeyframeTrack:()=>ds,SubtractEquation:()=>dm,SubtractiveBlending:()=>Yd,TOUCH:()=>L_,TangentSpaceNormalMap:()=>gs,TetrahedronGeometry:()=>Zc,Texture:()=>$e,TextureLoader:()=>Er,TextureSource:()=>Si,TextureUtils:()=>qd,Timer:()=>Ta,TimestampQuery:()=>Mx,TorusGeometry:()=>$c,TorusKnotGeometry:()=>Jc,Triangle:()=>Zi,TriangleFanDrawMode:()=>W_,TriangleStripDrawMode:()=>G_,TrianglesDrawMode:()=>V_,TubeGeometry:()=>Kc,UVMapping:()=>bh,Uint16BufferAttribute:()=>Po,Uint32BufferAttribute:()=>Io,Uint8BufferAttribute:()=>Xf,Uint8ClampedBufferAttribute:()=>Yf,Uniform:()=>Md,UniformsGroup:()=>yd,UniformsLib:()=>Pt,UniformsUtils:()=>Jn,UnsignedByteType:()=>Un,UnsignedInt101111Type:()=>e0,UnsignedInt248Type:()=>ms,UnsignedInt5999Type:()=>t0,UnsignedIntType:()=>Ai,UnsignedShort4444Type:()=>Eh,UnsignedShort5551Type:()=>wh,UnsignedShortType:()=>Ra,VSMShadowMap:()=>Ea,Vector2:()=>tt,Vector3:()=>I,Vector4:()=>xe,VectorKeyframeTrack:()=>jo,VideoFrameTexture:()=>Qf,VideoTexture:()=>Pc,WebGL3DRenderTarget:()=>Gf,WebGLArrayRenderTarget:()=>Vf,WebGLCoordinateSystem:()=>di,WebGLCubeRenderTarget:()=>Tl,WebGLRenderTarget:()=>Le,WebGLRenderer:()=>hu,WebGLUtils:()=>vv,WebGPUCoordinateSystem:()=>dr,WebXRController:()=>la,WireframeGeometry:()=>jc,WrapAroundEnding:()=>To,ZeroCurvatureEnding:()=>ur,ZeroFactor:()=>Ar,ZeroSlopeEnding:()=>fr,ZeroStencilOp:()=>K_,createCanvasElement:()=>Hm,error:()=>qt,getConsoleFunction:()=>Ax,log:()=>Ro,setConsoleFunction:()=>wx,warn:()=>Ct,warnOnce:()=>ls});var cm="187",D_={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},L_={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hm=0,Xd=1,um=2,N_=3,U_=0,wr=1,fm=2,Ea=3,qs=0,An=1,Zn=2,mn=0,wa=1,il=2,Yd=3,Zd=4,Sh=5,F_=6,Ei=100,dm=101,pm=102,mm=103,gm=104,Ar=200,_m=201,xm=202,vm=203,$d=204,Jd=205,sl=206,Mm=207,rl=208,ym=209,Sm=210,bm=211,Tm=212,Em=213,wm=214,dc=0,pc=1,mc=2,ia=3,gc=4,_c=5,xc=6,vc=7,al=0,Am=1,Rm=2,wi=0,ol=1,ll=2,cl=3,hl=4,ul=5,Rr=6,fl=7,kf="attached",Cm="detached",bh=300,ps=301,Cr=302,dl=303,pl=304,En=1e3,ei=1001,So=1002,qe=1003,Kd=1004,O_=1004,Aa=1005,B_=1005,De=1006,ml=1007,k_=1007,gi=1008,z_=1008,Un=1009,jd=1010,Qd=1011,Ra=1012,Th=1013,Ai=1014,Yn=1015,Je=1016,Eh=1017,wh=1018,ms=1020,t0=35902,e0=35899,n0=1021,i0=1022,Dn=1023,cs=1026,ki=1027,Ah=1028,gl=1029,Xs=1030,Rh=1031,H_=1032,Ch=1033,_l=33776,xl=33777,vl=33778,Ml=33779,Ph=35840,Ih=35841,Dh=35842,Lh=35843,Nh=36196,Uh=37492,Fh=37496,Oh=37488,Bh=37489,yl=37490,kh=37491,zh=37808,Hh=37809,Vh=37810,Gh=37811,Wh=37812,qh=37813,Xh=37814,Yh=37815,Zh=37816,$h=37817,Jh=37818,Kh=37819,jh=37820,Qh=37821,tu=36492,eu=36494,nu=36495,iu=36283,su=36284,Sl=36285,ru=36286,Pm=2200,Im=2201,Dm=2202,bo=2300,Mc=2301,lc=2302,zf=2303,ur=2400,fr=2401,To=2402,au=2500,s0=2501,V_=0,G_=1,W_=2,Lm=3200,q_=3201,X_=3202,Y_=3203,gs=0,Nm=1,_s="",bn="srgb",Eo="srgb-linear",wo="linear",Me="srgb",Z_="",$_="rg",J_="ga",K_=0,cc=7680,j_=7681,Q_=7682,tx=7683,ex=34055,nx=34056,ix=5386,sx=512,rx=513,ax=514,ox=515,lx=516,cx=517,hx=518,Um=519,Fm=512,Om=513,Bm=514,r0=515,km=516,zm=517,a0=518,o0=519,ou=35044,ux=35048,fx=35040,dx=35045,px=35049,mx=35041,gx=35046,_x=35050,xx=35042,vx="100",l0="300 es",di=2e3,dr=2001,Mx={COMPUTE:"compute",RENDER:"render"},yx={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Sx={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},bx={TEXTURE_COMPARE:"depthTextureCompare"},Tx={NONE:0,SHARED:1,FULL:2};function m2(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var g2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function vo(i,t){return new g2[i](t)}function Ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hm(){let i=Ao("canvas");return i.style.display="block",i}var x1={},pr=null;function wx(i){pr=i}function Ax(){return pr}function Ro(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function Rx(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ct(...i){i=Rx(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Rx(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ls(...i){let t=i.join(" ");t in x1||(x1[t]=!0,Ct(...i))}function Cx(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Px={[dc]:dc,[mc]:xc,[gc]:gc,[ia]:_c,[pc]:pc,[xc]:mc,[vc]:vc,[_c]:ia},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],v1=1234567,na=Math.PI/180,sa=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Vm(i,t){return(i%t+t)%t}function _2(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function x2(i,t,e){return i!==t?(e-i)/(t-i):0}function hc(i,t,e){return(1-e)*i+e*t}function v2(i,t,e,n){return hc(i,t,1-Math.exp(-e*n))}function M2(i,t=1){return t-Math.abs(Vm(i,t*2)-t)}function y2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function S2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function b2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function T2(i,t){return i+Math.random()*(t-i)}function E2(i){return i*(.5-Math.random())}function w2(i){i!==void 0&&(v1=i);let t=v1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A2(i){return i*na}function R2(i){return i*sa}function C2(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function P2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I2(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function c0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ea(i,t){if(t.constructor===Float32Array)return i;let e=c0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xn(i,t){if(t.constructor===Float32Array)return i;let e=c0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ix={DEG2RAD:na,RAD2DEG:sa,generateUUID:zi,clamp:Qt,euclideanModulo:Vm,mapLinear:_2,inverseLerp:x2,lerp:hc,damp:v2,pingpong:M2,smoothstep:y2,smootherstep:S2,randInt:b2,randFloat:T2,randFloatSpread:E2,seededRandom:w2,degToRad:A2,radToDeg:R2,isPowerOfTwo:C2,ceilPowerOfTwo:P2,floorPowerOfTwo:Gm,setQuaternionFromProperEuler:I2,normalize:Xn,denormalize:ea},tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(M1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(M1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pp.copy(this).projectOnVector(t),this.sub(pp)}reflect(t){return this.sub(pp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pp=new I,M1=new Tn,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],y=s[4],v=s[7],T=s[2],b=s[5],M=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*m+o*y+l*b,r[6]=a*g+o*v+l*M,r[1]=c*_+h*x+u*T,r[4]=c*m+h*y+u*b,r[7]=c*g+h*v+u*M,r[2]=f*_+d*x+p*T,r[5]=f*m+d*y+p*b,r[8]=f*g+d*v+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mp.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mp.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mp=new te,y1=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S1=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D2(){let i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:t,whitePoint:n,transfer:wo,toXYZ:y1,fromXYZ:S1,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:y1,fromXYZ:S1,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var fe=D2();function zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ja,yc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ja===void 0&&(ja=Ao("canvas")),ja.width=t.width,ja.height=t.height;let s=ja.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ja}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zs(e[n]/255)*255):e[n]=zs(e[n]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L2=0,Si=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gp(s[a].image)):r.push(gp(s[a]))}else r=gp(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var Hf=class extends Si{constructor(t=null){ls('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},N2=0,_p=new I,$e=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=De,a=gi,o=Dn,l=Un,c=i.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N2++}),this.uuid=zi(),this.name="",this.source=new Si(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_p).x}get height(){return this.source.getSize(_p).y}get depth(){return this.source.getSize(_p).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=bh;$e.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,T=(g+1)/2,b=(h+f)/4,M=(u+_)/4,S=(p+m)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=M/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=M/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Si(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Vf=class extends Le{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ra(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},aa=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Gf=class extends Le{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new aa(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Yt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qa.setFromMatrixColumn(t,0).length(),r=1/Qa.setFromMatrixColumn(t,1).length(),a=1/Qa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U2,t,F2)}lookAt(t,e,n){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),rr.crossVectors(n,Mi),rr.lengthSq()===0&&(Math.abs(n.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),rr.crossVectors(n,Mi)),rr.normalize(),$u.crossVectors(Mi,rr),s[0]=rr.x,s[4]=$u.x,s[8]=Mi.x,s[1]=rr.y,s[5]=$u.y,s[9]=Mi.y,s[2]=rr.z,s[6]=$u.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],y=n[7],v=n[11],T=n[15],b=s[0],M=s[4],S=s[8],R=s[12],w=s[1],C=s[5],L=s[9],H=s[13],D=s[2],k=s[6],F=s[10],z=s[14],$=s[3],U=s[7],V=s[11],G=s[15];return r[0]=a*b+o*w+l*D+c*$,r[4]=a*M+o*C+l*k+c*U,r[8]=a*S+o*L+l*F+c*V,r[12]=a*R+o*H+l*z+c*G,r[1]=h*b+u*w+f*D+d*$,r[5]=h*M+u*C+f*k+d*U,r[9]=h*S+u*L+f*F+d*V,r[13]=h*R+u*H+f*z+d*G,r[2]=p*b+_*w+m*D+g*$,r[6]=p*M+_*C+m*k+g*U,r[10]=p*S+_*L+m*F+g*V,r[14]=p*R+_*H+m*z+g*G,r[3]=x*b+y*w+v*D+T*$,r[7]=x*M+y*C+v*k+T*U,r[11]=x*S+y*L+v*F+T*V,r[15]=x*R+y*H+v*z+T*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=l*d-c*f,y=o*d-c*u,v=o*f-l*u,T=a*d-c*h,b=a*f-l*h,M=a*u-o*h;return e*(_*x-m*y+g*v)-n*(p*x-m*T+g*b)+s*(p*y-_*T+g*M)-r*(p*v-_*b+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,v=e*c-r*a,T=n*l-s*o,b=n*c-r*o,M=s*c-r*l,S=h*_-u*p,R=h*m-f*p,w=h*g-d*p,C=u*m-f*_,L=u*g-d*_,H=f*g-d*m,D=x*H-y*L+v*C+T*w-b*R+M*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=(o*H-l*L+c*C)*k,t[1]=(s*L-n*H-r*C)*k,t[2]=(_*M-m*b+g*T)*k,t[3]=(f*b-u*M-d*T)*k,t[4]=(l*w-a*H-c*R)*k,t[5]=(e*H-s*w+r*R)*k,t[6]=(m*v-p*M-g*y)*k,t[7]=(h*M-f*v+d*y)*k,t[8]=(a*L-o*w+c*S)*k,t[9]=(n*w-e*L-r*S)*k,t[10]=(p*b-_*v+g*x)*k,t[11]=(u*v-h*b-d*x)*k,t[12]=(o*R-a*C-l*S)*k,t[13]=(e*C-n*R+s*S)*k,t[14]=(_*y-p*T-m*x)*k,t[15]=(h*T-u*y+f*x)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,_=a*h,m=a*u,g=o*u,x=l*c,y=l*h,v=l*u,T=n.x,b=n.y,M=n.z;return s[0]=(1-(_+g))*T,s[1]=(d+v)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+y)*M,s[9]=(m-x)*M,s[10]=(1-(f+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qa.set(s[0],s[1],s[2]).length(),o=Qa.set(s[4],s[5],s[6]).length(),l=Qa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,h=1/o,u=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=u,Wi.elements[9]*=u,Wi.elements[10]*=u,e.setFromRotationMatrix(Wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===dr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===di)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===dr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qa=new I,Wi=new Yt,U2=new I(0,0,0),F2=new I(1,1,1),rr=new I,$u=new I,Mi=new I,b1=new Yt,T1=new Tn,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return b1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(b1,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T1.setFromEuler(this),this.setFromQuaternion(T1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},O2=0,E1=new I,to=new Tn,Ls=new Yt,Ju=new I,$l=new I,B2=new I,k2=new Tn,w1=new I(1,0,0),A1=new I(0,1,0),R1=new I(0,0,1),C1={type:"added"},z2={type:"removed"},eo={type:"childadded",child:null},xp={type:"childremoved",child:null},Se=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ui,n=new Tn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new te}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(w1,t)}rotateY(t){return this.rotateOnAxis(A1,t)}rotateZ(t){return this.rotateOnAxis(R1,t)}translateOnAxis(t,e){return E1.copy(t).applyQuaternion(this.quaternion),this.position.add(E1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(w1,t)}translateY(t){return this.translateOnAxis(A1,t)}translateZ(t){return this.translateOnAxis(R1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ju.copy(t):Ju.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt($l,Ju,this.up):Ls.lookAt(Ju,$l,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),to.setFromRotationMatrix(Ls),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(C1),eo.child=t,this.dispatchEvent(eo),eo.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z2),xp.child=t,this.dispatchEvent(xp),xp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(C1),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,t,B2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($l,k2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Se.DEFAULT_UP=new I(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},H2={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Ku={h:0,s:0,l:0};function vp(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Vm(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vp(a,r,t+1/3),this.g=vp(a,r,t),this.b=vp(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=Dx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return fe.workingToColorSpace(Wn.copy(this),t),Math.round(Qt(Wn.r*255,0,255))*65536+Math.round(Qt(Wn.g*255,0,255))*256+Math.round(Qt(Wn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=bn){fe.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,s=Wn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ar),this.setHSL(ar.h+t,ar.s+e,ar.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ar),t.getHSL(Ku);let n=hc(ar.h,Ku.h,e),s=hc(ar.s,Ku.s,e),r=hc(ar.l,Ku.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new gt;gt.NAMES=Dx;var Sc=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},bc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new I,Ns=new I,Mp=new I,Us=new I,no=new I,io=new I,P1=new I,yp=new I,Sp=new I,bp=new I,Tp=new xe,Ep=new xe,wp=new xe,Zi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qi.subVectors(s,e),Ns.subVectors(n,e),Mp.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(Ns),l=qi.dot(Mp),c=Ns.dot(Ns),h=Ns.dot(Mp),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Us.x),l.addScaledVector(a,Us.y),l.addScaledVector(o,Us.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tp.setScalar(0),Ep.setScalar(0),wp.setScalar(0),Tp.fromBufferAttribute(t,e),Ep.fromBufferAttribute(t,n),wp.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tp,r.x),a.addScaledVector(Ep,r.y),a.addScaledVector(wp,r.z),a}static isFrontFacing(t,e,n,s){return qi.subVectors(n,e),Ns.subVectors(t,e),qi.cross(Ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),qi.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;no.subVectors(s,n),io.subVectors(r,n),yp.subVectors(t,n);let l=no.dot(yp),c=io.dot(yp);if(l<=0&&c<=0)return e.copy(n);Sp.subVectors(t,s);let h=no.dot(Sp),u=io.dot(Sp);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(no,a);bp.subVectors(t,r);let d=no.dot(bp),p=io.dot(bp);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(io,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return P1.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(P1,o);let g=1/(m+_+f);return a=_*g,o=f*g,e.copy(n).addScaledVector(no,a).addScaledVector(io,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ju.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ju.copy(n.boundingBox)),ju.applyMatrix4(t.matrixWorld),this.union(ju)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jl),Qu.subVectors(this.max,Jl),so.subVectors(t.a,Jl),ro.subVectors(t.b,Jl),ao.subVectors(t.c,Jl),or.subVectors(ro,so),lr.subVectors(ao,ro),Wr.subVectors(so,ao);let e=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Wr.z,Wr.y,or.z,0,-or.x,lr.z,0,-lr.x,Wr.z,0,-Wr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Wr.y,Wr.x,0];return!Ap(e,so,ro,ao,Qu)||(e=[1,0,0,0,1,0,0,0,1],!Ap(e,so,ro,ao,Qu))?!1:(tf.crossVectors(or,lr),e=[tf.x,tf.y,tf.z],Ap(e,so,ro,ao,Qu))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fs=[new I,new I,new I,new I,new I,new I,new I,new I],Xi=new I,ju=new pn,so=new I,ro=new I,ao=new I,or=new I,lr=new I,Wr=new I,Jl=new I,Qu=new I,tf=new I,qr=new I;function Ap(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qr.fromArray(i,r);let o=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),l=t.dot(qr),c=e.dot(qr),h=n.dot(qr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ks=V2();function V2(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ui(i){Math.abs(i)>65504&&Ct("DataUtils.toHalfFloat(): Value out of range."),i=Qt(i,-65504,65504),ks.floatView[0]=i;let t=ks.uint32View[0],e=t>>23&511;return ks.baseTable[e]+((t&8388607)>>ks.shiftTable[e])}function ac(i){let t=i>>10;return ks.uint32View[0]=ks.mantissaTable[ks.offsetTable[t]+(i&1023)]+ks.exponentTable[t],ks.floatView[0]}var Wf=class{static toHalfFloat(t){return ui(t)}static fromHalfFloat(t){return ac(t)}},un=new I,ef=new tt,G2=0,_e=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?c0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ef.fromBufferAttribute(this,e),ef.applyMatrix3(t),this.setXY(e,ef.x,ef.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ea(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xn(t,this.array)}},qf=class extends _e{constructor(t,e,n){super(new Int8Array(t),e,n)}},Xf=class extends _e{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Yf=class extends _e{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Zf=class extends _e{constructor(t,e,n){super(new Int16Array(t),e,n)}},Po=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}},$f=class extends _e{constructor(t,e,n){super(new Int32Array(t),e,n)}},Io=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Jf=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=ac(this.array[t*this.itemSize]);return this.normalized&&(e=ea(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize]=ui(e),this}getY(t){let e=ac(this.array[t*this.itemSize+1]);return this.normalized&&(e=ea(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+1]=ui(e),this}getZ(t){let e=ac(this.array[t*this.itemSize+2]);return this.normalized&&(e=ea(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+2]=ui(e),this}getW(t){let e=ac(this.array[t*this.itemSize+3]);return this.normalized&&(e=ea(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xn(e,this.array)),this.array[t*this.itemSize+3]=ui(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array)),this.array[t+0]=ui(e),this.array[t+1]=ui(n),this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),s=Xn(s,this.array)),this.array[t+0]=ui(e),this.array[t+1]=ui(n),this.array[t+2]=ui(s),this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xn(e,this.array),n=Xn(n,this.array),s=Xn(s,this.array),r=Xn(r,this.array)),this.array[t+0]=ui(e),this.array[t+1]=ui(n),this.array[t+2]=ui(s),this.array[t+3]=ui(r),this}},Dt=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},W2=new pn,Kl=new I,Rp=new I,fn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):W2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kl.subVectors(t,this.center);let e=Kl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kl.copy(t.center).add(Rp)),this.expandByPoint(Kl.copy(t.center).sub(Rp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},q2=0,Li=new Yt,Cp=new Se,oo=new I,yi=new pn,jl=new pn,Sn=new I,Kt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(m2(t)?Io:Po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return Cp.lookAt(t),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jl.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(yi.min,jl.min),yi.expandByPoint(Sn),Sn.addVectors(yi.max,jl.max),yi.expandByPoint(Sn)):(yi.expandByPoint(jl.min),yi.expandByPoint(jl.max))}yi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Sn.fromBufferAttribute(o,c),l&&(oo.fromBufferAttribute(t,c),Sn.add(oo)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,l[R]=new I;let h=new I,u=new I,f=new I,d=new tt,p=new tt,_=new tt,m=new I,g=new I;function x(R,w,C){c[R]=c[w]=c[C]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(L),o[R].add(m),o[w].add(m),o[C].add(m),l[R].add(g),l[w].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,w=y.length;R<w;++R){let C=y[R],L=C.start,H=C.count;for(let D=L,k=L+H;D<k;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new I,T=new I,b=new I,M=new I;function S(R){b.fromBufferAttribute(s,R),M.copy(b);let w=o[R];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),T.crossVectors(M,w);let L=T.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,w=n.count;R<w;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new _e(f,h,u)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=I1(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=I1(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function I1(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new I,gr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?c0(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ea(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xn(t,this.data.array)}},Pp=new I,X2=new I,Y2=new te,fi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pp.subVectors(n,e).cross(X2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Y2.getNormalMatrix(t),s=this.coplanarPoint(Pp).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Z2=0,dn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z2++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=wa,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$d,this.blendDst=Jd,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Do=class extends dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lo,Ql=new I,co=new I,ho=new I,uo=new tt,tc=new tt,Lx=new Yt,nf=new I,ec=new I,sf=new I,D1=new tt,Ip=new tt,L1=new tt,Tc=class extends Se{constructor(t=new Do){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new Kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(e,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new gr(n,3,0,!1)),lo.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=lo,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),Lx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ho.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-ho.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;rf(nf.set(-.5,-.5,0),ho,a,co,s,r),rf(ec.set(.5,-.5,0),ho,a,co,s,r),rf(sf.set(.5,.5,0),ho,a,co,s,r),D1.set(0,0),Ip.set(1,0),L1.set(1,1);let o=t.ray.intersectTriangle(nf,ec,sf,!1,Ql);if(o===null&&(rf(ec.set(-.5,.5,0),ho,a,co,s,r),Ip.set(0,1),o=t.ray.intersectTriangle(nf,sf,ec,!1,Ql),o===null))return;let l=t.ray.origin.distanceTo(Ql);l<t.near||l>t.far||e.push({distance:l,point:Ql.clone(),uv:Zi.getInterpolation(Ql,nf,ec,sf,D1,Ip,L1,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function rf(i,t,e,n,s,r){uo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(tc.x=r*uo.x-s*uo.y,tc.y=s*uo.x+r*uo.y):tc.copy(uo),i.copy(t),i.x+=tc.x,i.y+=tc.y,i.applyMatrix4(Lx)}var af=new I,N1=new I,Ec=class extends Se{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){af.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(af);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){af.setFromMatrixPosition(t.matrixWorld),N1.setFromMatrixPosition(this.matrixWorld);let n=af.distanceTo(N1)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Os=new I,Dp=new I,of=new I,lf=new I,Hs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,e),Os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dp.copy(t).add(e).multiplyScalar(.5),of.copy(e).sub(t).normalize(),lf.copy(this.origin).sub(Dp);let r=t.distanceTo(e)*.5,a=-this.direction.dot(of),o=lf.dot(this.direction),l=-lf.dot(of),c=lf.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Dp).addScaledVector(of,f),d}intersectSphere(t,e){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let n=Os.dot(this.direction),s=Os.dot(Os)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(h),M,S,R,w,C,L,H,D,k,F,z,$;if(v>=T&&v>=b?(R=l,L=u,k=p,$=g,l>=0?(M=c,S=h,w=f,C=d,H=_,D=m,F=x,z=y):(M=h,S=c,w=d,C=f,H=m,D=_,F=y,z=x)):T>=b?(R=c,L=f,k=_,$=x,c>=0?(M=h,S=l,w=d,C=u,H=m,D=p,F=y,z=g):(M=l,S=h,w=u,C=d,H=p,D=m,F=g,z=y)):(R=h,L=d,k=m,$=y,h>=0?(M=l,S=c,w=u,C=f,H=p,D=_,F=g,z=x):(M=c,S=l,w=f,C=u,H=_,D=p,F=x,z=g)),R===0)return null;let U=M/R,V=S/R,G=1/R,ot=w-U*L,dt=C-V*L,W=H-U*k,ct=D-V*k,pt=F-U*$,Lt=z-V*$,_t=pt*ct-Lt*W,Ft=ot*Lt-dt*pt,de=W*dt-ct*ot;if(s){if(_t<0||Ft<0||de<0)return null}else if((_t<0||Ft<0||de<0)&&(_t>0||Ft>0||de>0))return null;let Xt=_t+Ft+de;if(Xt===0)return null;let ee=G*(_t*L+Ft*k+de*$);return(Xt>0?ee<0:ee>0)?null:this.at(ee/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},U1=new Yt,Xr=new Hs,cf=new fn,F1=new I,hf=new I,uf=new I,ff=new I,Lp=new I,df=new I,O1=new I,pf=new I,Ae=class extends Se{constructor(t=new Kt,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){df.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Lp.fromBufferAttribute(u,t),a?df.addScaledVector(Lp,h):df.addScaledVector(Lp.sub(e),h))}e.add(df)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cf.copy(n.boundingSphere),cf.applyMatrix4(r),Xr.copy(t.ray).recast(t.near),!(cf.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(cf,F1)===null||Xr.origin.distanceToSquared(F1)>(t.far-t.near)**2))&&(U1.copy(r).invert(),Xr.copy(t.ray).applyMatrix4(U1),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=y;v<T;v+=3){let b=o.getX(v),M=o.getX(v+1),S=o.getX(v+2);s=mf(this,g,t,n,c,h,u,b,M,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let x=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=mf(this,a,t,n,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,T=y;v<T;v+=3){let b=v,M=v+1,S=v+2;s=mf(this,g,t,n,c,h,u,b,M,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let x=m,y=m+1,v=m+2;s=mf(this,a,t,n,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $2(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qs,o),l===null)return null;pf.copy(o),pf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pf);return c<e.near||c>e.far?null:{distance:c,point:pf.clone(),object:i}}function mf(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,hf),i.getVertexPosition(l,uf),i.getVertexPosition(c,ff);let h=$2(i,t,e,n,hf,uf,ff,O1);if(h){let u=new I;Zi.getBarycoord(O1,hf,uf,ff,u),s&&(h.uv=Zi.getInterpolatedAttribute(s,o,l,c,u,new tt)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=Zi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Zi.getNormal(hf,uf,ff,f.normal),h.face=f,h.barycoord=u}return h}var nc=new xe,B1=new xe,k1=new xe,J2=new xe,z1=new Yt,gf=new I,Np=new fn,H1=new Yt,Up=new Hs,wc=class extends Ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kf,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gf),this.boundingBox.expandByPoint(gf)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gf),this.boundingSphere.expandByPoint(gf)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Np.copy(this.boundingSphere),Np.applyMatrix4(s),t.ray.intersectsSphere(Np)!==!1&&(H1.copy(s).invert(),Up.copy(t.ray).applyMatrix4(H1),!(this.boundingBox!==null&&Up.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Up)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===kf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;B1.fromBufferAttribute(s.attributes.skinIndex,t),k1.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(nc.copy(e),e.set(0,0,0,0)):(nc.set(e.x,e.y,e.z,1),e.set(0,0,0)),nc.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=k1.getComponent(r);if(a!==0){let o=B1.getComponent(r);z1.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(J2.copy(nc).applyMatrix4(z1),a)}}return e.isVector4&&(e.w=nc.w),e.applyMatrix4(this.bindMatrixInverse)}},Lo=class extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}},ln=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,h=qe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},V1=new Yt,K2=new Yt,Ac=class i{constructor(t=[],e=[]){this.uuid=zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:K2;V1.multiplyMatrices(o,e[r]),V1.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ln(e,t,t,Dn,Yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Ct("Skeleton: No bone found with UUID:",r),a=new Lo),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ji=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fo=new Yt,G1=new Yt,_f=[],W1=new pn,j2=new Yt,ic=new Ae,sc=new fn,ha=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fo),W1.copy(t.boundingBox).applyMatrix4(fo),this.boundingBox.union(W1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fo),sc.copy(t.boundingSphere).applyMatrix4(fo),this.boundingSphere.union(sc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ic.geometry=this.geometry,ic.material=this.material,ic.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(n),t.ray.intersectsSphere(sc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fo),G1.multiplyMatrices(n,fo),ic.matrixWorld=G1,ic.raycast(t,_f);for(let a=0,o=_f.length;a<o;a++){let l=_f[a];l.instanceId=r,l.object=this,e.push(l)}_f.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(s*this.count),s,this.count,Ah,Yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new fn,Q2=new tt(.5,.5),xf=new I,hs=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-x).normalize(),s[1].setComponents(c+a,d+h,g+p,T+x).normalize(),s[2].setComponents(c+o,d+u,g+_,T+y).normalize(),s[3].setComponents(c-o,d-u,g-_,T-y).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,g-m,T-v).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-v).normalize(),e===di)s[5].setComponents(c+l,d+f,g+m,T+v).normalize();else if(e===dr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=Q2.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xf.x=s.normal.x>0?t.max.x:t.min.x,xf.y=s.normal.y>0?t.max.y:t.min.y,xf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xf)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},q1=new Yt,No=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];q1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(q1,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Fp(i,t){return i-t}function ty(i,t){return i.z-t.z}function ey(i,t){return t.z-i.z}var Kp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},hi=new Yt,ny=new gt(1,1,1),iy=new hs,sy=new No,vf=new pn,Zr=new fn,Op=new I,X1=new I,Y1=new I,ry=new I,Bp=new Kp,qn=new Ae,Mf=[];function ay(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,i.getComponent(r,a))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function as(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Rc=class extends Ae{constructor(t,e,n=e*2,s){super(new Kt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new ln(e,t,t,Dn,Yn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new ln(e,t,t,gl,Ai);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new ln(e,t,t,Dn,Yn);n.colorSpace=fe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new _e(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new _e(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,hi),this.getBoundingBoxAt(r,vf).applyMatrix4(hi),t.union(vf)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,hi),this.getBoundingSphereAt(r,Zr).applyMatrix4(hi),t.union(Zr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Fp),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;hi.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(ny.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let a=t.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Fp),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._geometryInfo[t];if(s&&a.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let u=e.getAttribute(h),f=n.getAttribute(h);ay(u,f,l);let d=u.itemSize;for(let p=u.count,_=c;p<_;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,_=t-u;for(let m=h;m<h+f;m++)p[m]=p[m]+_;d.array.copyWithin(e,h,h+f),d.addUpdateRange(e,f),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:_,itemSize:m}=p;_.copyWithin(t*m,h*m,(h+u)*m),p.addUpdateRange(t*m,u*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new pn,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Op.fromBufferAttribute(o,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new fn;this.getBoundingBoxAt(t,vf),vf.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Op.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Op))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Fp);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);as(this._multiDrawCounts,s),as(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(t),o=new Int32Array(t),l=new Int32Array(t);as(this._mergedDrawCounts,a),as(this._mergedDrawStarts,o),as(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),as(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),as(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),as(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Kt,this._initializeGeometry(r));let a=this.geometry;r.index&&as(r.index.array,a.index.array);for(let o in r.attributes)as(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;qn.material=this.material,qn.geometry.index=a.index,qn.geometry.attributes=a.attributes,qn.geometry.boundingBox===null&&(qn.geometry.boundingBox=new pn),qn.geometry.boundingSphere===null&&(qn.geometry.boundingSphere=new fn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];qn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,qn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,qn.geometry.boundingBox),this.getBoundingSphereAt(c,qn.geometry.boundingSphere),qn.raycast(t,Mf);for(let u=0,f=Mf.length;u<f;u++){let d=Mf[u];d.object=this,d.batchId=o,e.push(d)}Mf.length=0}qn.material=null,qn.geometry.index=null,qn.geometry.attributes={},qn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=e.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=e.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,_=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,x=t.isArrayCamera?sy:iy;_&&(t.isArrayCamera?x.setFromArrayCamera(t):(hi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),x.setFromProjectionMatrix(hi,t.coordinateSystem,t.reversedDepth)));let y=0,v=0;if(this.sortObjects){hi.copy(this.matrixWorld).invert(),X1.setFromMatrixPosition(t.matrixWorld).applyMatrix4(hi),Y1.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(hi);for(let M=0,S=l.length;M<S;M++)if(l[M].visible&&l[M].active){let R=l[M].geometryIndex;this.getMatrixAt(M,hi),this.getBoundingSphereAt(R,Zr).applyMatrix4(hi);let w=!1;if(_&&(w=!x.intersectsSphere(Zr)),!w){let C=p[R],L=ry.subVectors(Zr.center,X1).dot(Y1);Bp.push(C.start,C.count,L,M)}}let T=Bp.list,b=this.customSort;b===null?T.sort(n.transparent?ey:ty):b.call(this,T,t);for(let M=0,S=T.length;M<S;M++){let R=T[M],w=R.start*a*o,C=R.count*o;s==="merged"?v>0&&u[v-1]===w&&f[v-1]===C?d[v-1]++:(u[v]=w,f[v]=C,d[v]=1,v++):(c[y]=w,h[y]=C),g[y]=R.index,y++}Bp.reset()}else for(let T=0,b=l.length;T<b;T++)if(l[T].visible&&l[T].active){let M=l[T].geometryIndex,S=!1;if(_&&(this.getMatrixAt(T,hi),this.getBoundingSphereAt(M,Zr).applyMatrix4(hi),S=!x.intersectsSphere(Zr)),!S){let R=p[M],w=R.start*a*o,C=R.count*o;s==="merged"?v>0&&u[v-1]===w&&f[v-1]===C?d[v-1]++:(u[v]=w,f[v]=C,d[v]=1,v++):(c[y]=w,h[y]=C),g[y]=T,y++}}m.needsUpdate=!0,this._multiDrawCount=y,this._mergedDrawCount=v,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,a){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},wn=class extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Kf=new I,jf=new I,Z1=new Yt,rc=new Hs,yf=new fn,kp=new I,$1=new I,Ki=class extends Se{constructor(t=new Kt,e=new wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Kf.fromBufferAttribute(e,s-1),jf.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Kf.distanceTo(jf);t.setAttribute("lineDistance",new Dt(n,1))}else Ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yf.copy(n.boundingSphere),yf.applyMatrix4(s),yf.radius+=r,t.ray.intersectsSphere(yf)===!1)return;Z1.copy(s).invert(),rc.copy(t.ray).applyMatrix4(Z1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let g=h.getX(_),x=h.getX(_+1),y=Sf(this,t,rc,l,g,x,_);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(d),g=Sf(this,t,rc,l,_,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let g=Sf(this,t,rc,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Sf(this,t,rc,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sf(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Kf.fromBufferAttribute(o,s),jf.fromBufferAttribute(o,r),e.distanceSqToSegment(Kf,jf,kp,$1)>n)return;kp.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kp);if(!(c<t.near||c>t.far))return{distance:c,point:$1.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var J1=new I,K1=new I,Ti=class extends Ki{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)J1.fromBufferAttribute(e,s),K1.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+J1.distanceTo(K1);t.setAttribute("lineDistance",new Dt(n,1))}else Ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cc=class extends Ki{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Uo=class extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},j1=new Yt,jp=new Hs,bf=new fn,Tf=new I,ua=class extends Se{constructor(t=new Kt,e=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bf.copy(n.boundingSphere),bf.applyMatrix4(s),bf.radius+=r,t.ray.intersectsSphere(bf)===!1)return;j1.copy(s).invert(),jp.copy(t.ray).applyMatrix4(j1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let m=c.getX(p);Tf.fromBufferAttribute(u,m),Q1(Tf,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)Tf.fromBufferAttribute(u,p),Q1(Tf,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Q1(i,t,e,n,s,r,a){let o=jp.distanceSqToPoint(i);if(o<e){let l=new I;jp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Pc=class extends $e{constructor(t,e,n,s,r=De,a=De,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Qf=class extends Pc{constructor(t,e,n,s,r,a,o,l){super({},t,e,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},td=class extends $e{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=qe,this.minFilter=qe,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Si(Object.assign({},t.image)),this}},fa=class extends $e{constructor(t=[],e,n,s,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ed=class extends fa{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=ei,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},nd=class extends fa{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,ps),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},_r=class extends $e{constructor(t=[],e=ps,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fo=class extends $e{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},id=class extends $e{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Oi=class extends $e{constructor(t,e,n=Ai,s,r,a,o=qe,l=qe,c,h=cs,u=1){if(h!==cs&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Si(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oo=class extends Oi{constructor(t,e=Ai,n=ps,s,r,a=qe,o=qe,l,c=cs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bo=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xr=class i extends Kt{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function p(_,m,g,x,y,v,T,b,M,S,R){let w=v/M,C=T/S,L=v/2,H=T/2,D=b/2,k=M+1,F=S+1,z=0,$=0,U=new I;for(let V=0;V<F;V++){let G=V*C-H;for(let ot=0;ot<k;ot++){let dt=ot*w-L;U[_]=dt*x,U[m]=G*y,U[g]=D,c.push(U.x,U.y,U.z),U[_]=0,U[m]=0,U[g]=b>0?1:-1,h.push(U.x,U.y,U.z),u.push(ot/M),u.push(1-V/S),z+=1}}for(let V=0;V<S;V++)for(let G=0;G<M;G++){let ot=f+G+k*V,dt=f+G+k*(V+1),W=f+(G+1)+k*(V+1),ct=f+(G+1)+k*V;l.push(ot,dt,ct),l.push(dt,W,ct),$+=6}o.addGroup(d,$,R),d+=$,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ic=class i extends Kt{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,_=s+1,m=new I,g=new I;for(let x=0;x<=p;x++){let y=0,v=0,T=0,b=0;if(x<=n){let R=x/n,w=R*Math.PI/2;v=-h-t*Math.cos(w),T=t*Math.sin(w),b=-t*Math.cos(w),y=R*u}else if(x<=n+r){let R=(x-n)/r;v=-h+R*e,T=t,b=0,y=u+R*f}else{let R=(x-n-r)/n,w=R*Math.PI/2;v=h+t*Math.sin(w),T=t*Math.cos(w),b=t*Math.sin(w),y=u+f+R*u}let M=Math.max(0,Math.min(1,y/d)),S=0;x===0?S=.5/s:x===p&&(S=-.5/s);for(let R=0;R<=s;R++){let w=R/s,C=w*Math.PI*2,L=Math.sin(C),H=Math.cos(C);g.x=-T*H,g.y=v,g.z=T*L,o.push(g.x,g.y,g.z),m.set(-T*H,b,T*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+S,M)}if(x>0){let R=(x-1)*_;for(let w=0;w<s;w++){let C=R+w,L=R+w+1,H=x*_+w,D=x*_+w+1;a.push(C,L,H),a.push(L,D,H)}}}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Dc=class i extends Kt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ko=class i extends Kt{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function x(){let v=new I,T=new I,b=0,M=(e-t)/n;for(let S=0;S<=r;S++){let R=[],w=S/r,C=w*(e-t)+t;for(let L=0;L<=s;L++){let H=L/s,D=H*l+o,k=Math.sin(D),F=Math.cos(D);T.x=C*k,T.y=-w*n+m,T.z=C*F,u.push(T.x,T.y,T.z),v.set(k,M,F).normalize(),f.push(v.x,v.y,v.z),d.push(H,1-w),R.push(p++)}_.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let w=_[R][S],C=_[R+1][S],L=_[R+1][S+1],H=_[R][S+1];(t>0||R!==0)&&(h.push(w,C,H),b+=3),(e>0||R!==r-1)&&(h.push(C,L,H),b+=3)}c.addGroup(g,b,0),g+=b}function y(v){let T=p,b=new tt,M=new I,S=0,R=v===!0?t:e,w=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=s;L++){let D=L/s*l+o,k=Math.cos(D),F=Math.sin(D);M.x=R*F,M.y=m*w,M.z=R*k,u.push(M.x,M.y,M.z),f.push(0,w,0),b.x=k*.5+.5,b.y=F*.5*w+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){let H=T+L,D=C+L;v===!0?h.push(D,D+1,H):h.push(D+1,D,H),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zo=class i extends ko{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class i extends Kt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let y=new I,v=new I,T=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],v),d(e[b+2],T),l(y,v,T,x)}function l(x,y,v,T){let b=T+1,M=[];for(let S=0;S<=b;S++){M[S]=[];let R=x.clone().lerp(v,S/b),w=y.clone().lerp(v,S/b),C=b-S;for(let L=0;L<=C;L++)L===0&&S===b?M[S][L]=R:M[S][L]=R.clone().lerp(w,L/C)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let w=Math.floor(R/2);R%2===0?(f(M[S][w+1]),f(M[S+1][w]),f(M[S][w])):(f(M[S][w+1]),f(M[S+1][w+1]),f(M[S+1][w]))}}function c(x){let y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=m(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(v,1-T)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let y=a[x+0],v=a[x+2],T=a[x+4],b=Math.max(y,v,T),M=Math.min(y,v,T);b>.9&&M<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let x=new I,y=new I,v=new I,T=new I,b=new tt,M=new tt,S=new tt;for(let R=0,w=0;R<r.length;R+=9,w+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),b.set(a[w+0],a[w+1]),M.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),T.copy(x).add(y).add(v).divideScalar(3);let C=m(T);_(b,w+0,x,C),_(M,w+2,y,C),_(S,w+4,v,C)}}function _(x,y,v,T){T<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Lc=class i extends Vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ef=new I,wf=new I,zp=new I,Af=new Zi,Nc=class extends Kt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(na*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:m,c:g}=Af;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Af.getNormal(zp),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let y=(x+1)%3,v=u[x],T=u[y],b=Af[h[x]],M=Af[h[y]],S=`${v}_${T}`,R=`${T}_${v}`,w=f.get(R);w?(zp.dot(w.normal)<=r&&(d.push(b.x,b.y,b.z),d.push(M.x,M.y,M.z)),f.set(R,null)):f.has(S)||f.set(S,{index0:c[x],index1:c[y],normal:zp.clone()})}}for(let p of f.values())if(p){let{index0:_,index1:m}=p;Ef.fromBufferAttribute(o,_),wf.fromBufferAttribute(o,m),d.push(Ef.x,Ef.y,Ef.z),d.push(wf.x,wf.y,wf.z)}this.setAttribute("position",new Dt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Yt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},da=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends da{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wm(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var t_=new I,e_=new I,Hp=new Wm,Vp=new Wm,Gp=new Wm,Fc=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(e_.subVectors(s[0],s[1]).add(s[0]),c=e_);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(t_.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=t_),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Hp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,_,m),Vp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,_,m),Gp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Hp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Gp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hp.calc(l),Vp.calc(l),Gp.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function n_(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function oy(i,t){let e=1-i;return e*e*t}function ly(i,t){return 2*(1-i)*i*t}function cy(i,t){return i*i*t}function uc(i,t,e,n){return oy(i,t)+ly(i,e)+cy(i,n)}function hy(i,t){let e=1-i;return e*e*e*t}function uy(i,t){let e=1-i;return 3*e*e*i*t}function fy(i,t){return 3*(1-i)*i*i*t}function dy(i,t){return i*i*i*t}function fc(i,t,e,n,s){return hy(i,t)+uy(i,e)+fy(i,n)+dy(i,s)}var Ho=class extends mi{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fc(t,s.x,r.x,a.x,o.x),fc(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oc=class extends mi{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fc(t,s.x,r.x,a.x,o.x),fc(t,s.y,r.y,a.y,o.y),fc(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends mi{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends mi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends mi{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(uc(t,s.x,r.x,a.x),uc(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends mi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(uc(t,s.x,r.x,a.x),uc(t,s.y,r.y,a.y),uc(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(n_(o,l.x,c.x,h.x,u.x),n_(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this}},sd=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:Fc,CubicBezierCurve:Ho,CubicBezierCurve3:Oc,EllipseCurve:da,LineCurve:Vo,LineCurve3:Bc,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Wo,SplineCurve:qo}),kc=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vr=class extends kc{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vo(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Go(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ho(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new da(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class extends vr{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vr().fromJSON(s))}return this}};function py(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nx(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=vy(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zc(r,a,e,o,l,c,0),a}function Nx(i,t,e,n,s){let r;if(s===Py(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=i_(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=i_(a/n|0,i[a],i[a+1],r);return r&&Xo(r,r.next)&&(Vc(r),r=r.next),r}function pa(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xo(e,e.next)||tn(e.prev,e,e.next)===0)){if(Vc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zc(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ty(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gy(i,n,s,r):my(i)){t.push(l.i,i.i,c.i),Vc(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_y(pa(i),t),zc(i,t,e,n,s,r,2)):a===2&&xy(i,t,e,n,s,r):zc(pa(i),t,e,n,s,r,1);break}}}function my(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&oc(s,o,r,l,a,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gy(i,t,e,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),_=Math.max(o,l,c),m=Math.max(h,u,f),g=Qp(d,p,t,e,n),x=Qp(_,m,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=g&&v&&v.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&oc(o,h,l,u,c,f,y.x,y.y)&&tn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&oc(o,h,l,u,c,f,v.x,v.y)&&tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&oc(o,h,l,u,c,f,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&oc(o,h,l,u,c,f,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _y(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xo(n,s)&&Fx(n,e,e.next,s)&&Hc(n,s)&&Hc(s,n)&&(t.push(n.i,e.i,s.i),Vc(e),Vc(e.next),e=i=s),e=e.next}while(e!==i);return pa(e)}function xy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ay(a,o)){let l=Ox(a,o);a=pa(a,a.next),l=pa(l,l.next),zc(a,t,e,n,s,r,0),zc(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function vy(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Nx(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wy(c))}s.sort(My);for(let r=0;r<s.length;r++)e=yy(s[r],e);return e}function My(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function yy(i,t){let e=Sy(i,t);if(!e)return t;let n=Ox(e,i);return pa(n,n.next),pa(e,e.next)}function Sy(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Xo(i,e))return e;do{if(Xo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ux(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Hc(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&by(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function by(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Ty(i,t,e,n){let s=i;do s.z===0&&(s.z=Qp(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ey(s)}function Ey(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Qp(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ux(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function oc(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ux(i,t,e,n,s,r,a,o)}function Ay(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ry(i,t)&&(Hc(i,t)&&Hc(t,i)&&Cy(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Xo(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xo(i,t){return i.x===t.x&&i.y===t.y}function Fx(i,t,e,n){let s=Cf(tn(i,t,e)),r=Cf(tn(i,t,n)),a=Cf(tn(e,n,i)),o=Cf(tn(e,n,t));return!!(s!==r&&a!==o||s===0&&Rf(i,e,t)||r===0&&Rf(i,n,t)||a===0&&Rf(e,i,n)||o===0&&Rf(e,t,n))}function Rf(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cf(i){return i>0?1:i<0?-1:0}function Ry(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fx(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hc(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Cy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ox(i,t){let e=tm(i.i,i.x,i.y),n=tm(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function i_(i,t,e,n){let s=tm(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tm(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Py(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var em=class{static triangulate(t,e,n=2){return py(t,e,n)}},Ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];s_(t),r_(n,t);let a=t.length;e.forEach(s_);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,r_(n,e[l]);let o=em.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function s_(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function r_(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gc=class i extends Kt{constructor(t=new Mr([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Iy,y,v=!1,T,b,M,S;if(g){y=g.getSpacedPoints(h),v=!0,f=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,Y),b=new I,M=new I,S=new I}f||(m=0,d=0,p=0,_=0);let R=o.extractPoints(c),w=R.shape,C=R.holes;if(!Ni.isClockWise(w)){w=w.reverse();for(let Y=0,at=C.length;Y<at;Y++){let rt=C[Y];Ni.isClockWise(rt)&&(C[Y]=rt.reverse())}}function H(Y){let rt=10000000000000001e-36,Tt=Y[0];for(let mt=1;mt<=Y.length;mt++){let jt=mt%Y.length,Ot=Y[jt],se=Ot.x-Tt.x,he=Ot.y-Tt.y,pe=se*se+he*he,B=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ze=rt*B*B;if(pe<=Ze){Y.splice(jt,1),mt--;continue}Tt=Ot}}H(w),C.forEach(H);let D=C.length,k=w;for(let Y=0;Y<D;Y++){let at=C[Y];w=w.concat(at)}function F(Y,at,rt){return at||qt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(at,rt)}let z=w.length;function $(Y,at,rt){let Tt,mt,jt,Ot=Y.x-at.x,se=Y.y-at.y,he=rt.x-Y.x,pe=rt.y-Y.y,B=Ot*Ot+se*se,Ze=Ot*pe-se*he;if(Math.abs(Ze)>Number.EPSILON){let ae=Math.sqrt(B),Ee=Math.sqrt(he*he+pe*pe),yt=at.x-se/ae,Ie=at.y+Ot/ae,Wt=rt.x-pe/Ee,Jt=rt.y+he/Ee,P=((Wt-yt)*pe-(Jt-Ie)*he)/(Ot*pe-se*he);Tt=yt+Ot*P-Y.x,mt=Ie+se*P-Y.y;let E=Tt*Tt+mt*mt;if(E<=2)return new tt(Tt,mt);jt=Math.sqrt(E/2)}else{let ae=!1;Ot>Number.EPSILON?he>Number.EPSILON&&(ae=!0):Ot<-Number.EPSILON?he<-Number.EPSILON&&(ae=!0):Math.sign(se)===Math.sign(pe)&&(ae=!0),ae?(Tt=-se,mt=Ot,jt=Math.sqrt(B)):(Tt=Ot,mt=se,jt=Math.sqrt(B/2))}return new tt(Tt/jt,mt/jt)}let U=[];for(let Y=0,at=k.length,rt=at-1,Tt=Y+1;Y<at;Y++,rt++,Tt++)rt===at&&(rt=0),Tt===at&&(Tt=0),U[Y]=$(k[Y],k[rt],k[Tt]);let V=[],G,ot=U.concat();for(let Y=0,at=D;Y<at;Y++){let rt=C[Y];G=[];for(let Tt=0,mt=rt.length,jt=mt-1,Ot=Tt+1;Tt<mt;Tt++,jt++,Ot++)jt===mt&&(jt=0),Ot===mt&&(Ot=0),G[Tt]=$(rt[Tt],rt[jt],rt[Ot]);V.push(G),ot=ot.concat(G)}let dt;if(m===0)dt=Ni.triangulateShape(k,C);else{let Y=[],at=[];for(let rt=0;rt<m;rt++){let Tt=rt/m,mt=d*Math.cos(Tt*Math.PI/2),jt=p*Math.sin(Tt*Math.PI/2)+_;for(let Ot=0,se=k.length;Ot<se;Ot++){let he=F(k[Ot],U[Ot],jt);Ft(he.x,he.y,-mt),Tt===0&&Y.push(he)}for(let Ot=0,se=D;Ot<se;Ot++){let he=C[Ot];G=V[Ot];let pe=[];for(let B=0,Ze=he.length;B<Ze;B++){let ae=F(he[B],G[B],jt);Ft(ae.x,ae.y,-mt),Tt===0&&pe.push(ae)}Tt===0&&at.push(pe)}}dt=Ni.triangulateShape(Y,at)}let W=dt.length,ct=p+_;for(let Y=0;Y<z;Y++){let at=f?F(w[Y],ot[Y],ct):w[Y];v?(M.copy(T.normals[0]).multiplyScalar(at.x),b.copy(T.binormals[0]).multiplyScalar(at.y),S.copy(y[0]).add(M).add(b),Ft(S.x,S.y,S.z)):Ft(at.x,at.y,0)}for(let Y=1;Y<=h;Y++)for(let at=0;at<z;at++){let rt=f?F(w[at],ot[at],ct):w[at];v?(M.copy(T.normals[Y]).multiplyScalar(rt.x),b.copy(T.binormals[Y]).multiplyScalar(rt.y),S.copy(y[Y]).add(M).add(b),Ft(S.x,S.y,S.z)):Ft(rt.x,rt.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let at=Y/m,rt=d*Math.cos(at*Math.PI/2),Tt=p*Math.sin(at*Math.PI/2)+_;for(let mt=0,jt=k.length;mt<jt;mt++){let Ot=F(k[mt],U[mt],Tt);Ft(Ot.x,Ot.y,u+rt)}for(let mt=0,jt=C.length;mt<jt;mt++){let Ot=C[mt];G=V[mt];for(let se=0,he=Ot.length;se<he;se++){let pe=F(Ot[se],G[se],Tt);v?Ft(pe.x,pe.y+y[h-1].y,y[h-1].x+rt):Ft(pe.x,pe.y,u+rt)}}}pt(),Lt();function pt(){let Y=s.length/3;if(f){let at=0,rt=z*at;for(let Tt=0;Tt<W;Tt++){let mt=dt[Tt];de(mt[2]+rt,mt[1]+rt,mt[0]+rt)}at=h+m*2,rt=z*at;for(let Tt=0;Tt<W;Tt++){let mt=dt[Tt];de(mt[0]+rt,mt[1]+rt,mt[2]+rt)}}else{for(let at=0;at<W;at++){let rt=dt[at];de(rt[2],rt[1],rt[0])}for(let at=0;at<W;at++){let rt=dt[at];de(rt[0]+z*h,rt[1]+z*h,rt[2]+z*h)}}n.addGroup(Y,s.length/3-Y,0)}function Lt(){let Y=s.length/3,at=0;_t(k,at),at+=k.length;for(let rt=0,Tt=C.length;rt<Tt;rt++){let mt=C[rt];_t(mt,at),at+=mt.length}n.addGroup(Y,s.length/3-Y,1)}function _t(Y,at){let rt=Y.length;for(;--rt>=0;){let Tt=rt,mt=rt-1;mt<0&&(mt=Y.length-1);for(let jt=0,Ot=h+m*2;jt<Ot;jt++){let se=z*jt,he=z*(jt+1),pe=at+Tt+se,B=at+mt+se,Ze=at+mt+he,ae=at+Tt+he;Xt(pe,B,Ze,ae)}}}function Ft(Y,at,rt){l.push(Y),l.push(at),l.push(rt)}function de(Y,at,rt){ee(Y),ee(at),ee(rt);let Tt=s.length/3,mt=x.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);kt(mt[0]),kt(mt[1]),kt(mt[2])}function Xt(Y,at,rt,Tt){ee(Y),ee(at),ee(Tt),ee(at),ee(rt),ee(Tt);let mt=s.length/3,jt=x.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);kt(jt[0]),kt(jt[1]),kt(jt[3]),kt(jt[1]),kt(jt[2]),kt(jt[3])}function ee(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function kt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Dy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sd[s.type]().fromJSON(s)),new i(n,t.options)}},Iy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(f,1-p),new tt(_,1-g)]:[new tt(o,1-l),new tt(h,1-u),new tt(d,1-p),new tt(m,1-g)]}};function Dy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wc=class i extends Vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qc=class i extends Kt{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new tt,d=new I,p=new I,_=new I,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=e;x++){let y=n+x*h*s,v=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*T,a.push(u.x,u.y,u.z),f.x=x/e,f.y=b/(t.length-1),o.push(f.x,f.y);let M=l[3*b+0]*v,S=l[3*b+1],R=l[3*b+0]*T;c.push(M,S,R)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let v=y+x*t.length,T=v,b=v+t.length,M=v+t.length+1,S=v+1;r.push(T,b,S),r.push(M,S,b)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Yo=class i extends Vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},us=class i extends Kt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*f-a;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let y=x+c*g,v=x+c*(g+1),T=x+1+c*(g+1),b=x+1+c*g;d.push(y,v,b),d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xc=class i extends Kt{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new I,p=new tt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,y=x,v=x+n+1,T=x+n+2,b=x+1;o.push(y,v,b),o.push(v,T,b)}}this.setIndex(o),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Yc=class i extends Kt{constructor(t=new Mr([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Ni.isClockWise(x)===!0&&(p[m]=x.reverse())}let _=Ni.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=_.length;m<g;m++){let x=_[m],y=x[0]+u,v=x[1]+u,T=x[2]+u;n.push(y,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ly(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ly(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var yr=class i extends Kt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],y=g/n,v=a+y*o,T=t*Math.cos(v),b=Math.sqrt(t*t-T*T),M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){let R=S/e,w=s+R*r;u.x=-b*Math.cos(w),u.y=T,u.z=b*Math.sin(w),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(R+M,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let y=h[g][x+1],v=h[g][x],T=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&d.push(y,v,b),(g!==n-1||l<Math.PI)&&d.push(v,T,b)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zc=class i extends Vs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$c=class i extends Kt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new I,d=new I,p=new I;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,x,v),l.push(x,y,v)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Jc=class i extends Kt{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new I,f=new I,d=new I,p=new I,_=new I,m=new I,g=new I;for(let y=0;y<=n;++y){let v=y/n*r*Math.PI*2;x(v,r,a,t,d),x(v+.01,r,a,t,p),m.subVectors(p,d),g.addVectors(p,d),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let T=0;T<=s;++T){let b=T/s*Math.PI*2,M=-e*Math.cos(b),S=e*Math.sin(b);u.x=d.x+(M*g.x+S*_.x),u.y=d.y+(M*g.y+S*_.y),u.z=d.z+(M*g.z+S*_.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(T/s)}}for(let y=1;y<=n;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),M=(s+1)*y+v,S=(s+1)*(y-1)+v;o.push(T,b,S),o.push(b,M,S)}this.setIndex(o),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2));function x(y,v,T,b,M){let S=Math.cos(y),R=Math.sin(y),w=T/v*y,C=Math.cos(w);M.x=b*(2+C)*.5*S,M.y=b*(2+C)*R*.5,M.z=b*Math.sin(w)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Kc=class i extends Kt{constructor(t=new Wo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new tt,h=new I,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),g()}function m(y){h=t.getPointAt(y/e,h);let v=a.normals[y],T=a.binormals[y];for(let b=0;b<=s;b++){let M=b/s*Math.PI*2,S=Math.sin(M),R=-Math.cos(M);l.x=R*v.x+S*T.x,l.y=R*v.y+S*T.y,l.z=R*v.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),M=(s+1)*y+v,S=(s+1)*(y-1)+v;p.push(T,b,S),p.push(b,M,S)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},jc=class extends Kt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,_=f+d;p<_;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),x=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,x),a_(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),a_(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Dt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function a_(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var o_=Object.freeze({__proto__:null,BoxGeometry:xr,CapsuleGeometry:Ic,CircleGeometry:Dc,ConeGeometry:zo,CylinderGeometry:ko,DodecahedronGeometry:Lc,EdgesGeometry:Nc,ExtrudeGeometry:Gc,IcosahedronGeometry:Wc,LatheGeometry:qc,OctahedronGeometry:Yo,PlaneGeometry:us,PolyhedronGeometry:Vs,RingGeometry:Xc,ShapeGeometry:Yc,SphereGeometry:yr,TetrahedronGeometry:Zc,TorusGeometry:$c,TorusKnotGeometry:Jc,TubeGeometry:Kc,WireframeGeometry:jc}),Qc=class extends dn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ca(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(l_(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(l_(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $n(i){let t={};for(let e=0;e<i.length;e++){let n=Ca(i[e]);for(let s in n)t[s]=n[s]}return t}function l_(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ny(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Jn={clone:Ca,merge:$n},Uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uy,this.fragmentShader=Fy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ca(t.uniforms),this.uniformsGroups=Ny(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sr=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},th=class extends Ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},eh=class extends dn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new gt(16777215),this.specular=new gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nh=class extends dn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ma=class extends dn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},ih=class extends dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zo=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sh=class extends dn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new gt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gs,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},rh=class extends wn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Yi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Bx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function nm(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function kx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}function Oy(i,t,e,n,s=30){let r=i.clone();r.name=t;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<e||p>=n)){u.push(c.times[d]);for(let _=0;_<h;++_)f.push(c.values[d*h+_])}}u.length!==0&&(c.times=Yi(u,c.times.constructor),c.values=Yi(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function By(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let a=0;a<s;++a){let o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,_;if(r<=o.times[0]){let g=h,x=u-h;_=o.values.slice(g,x)}else if(r>=o.times[p]){let g=p*u+h,x=g+u-h;_=o.values.slice(g,x)}else{let g=o.createInterpolant();g.evaluate(r),_=g.resultBuffer.slice()}l==="quaternion"&&new Tn().fromArray(_).normalize().conjugate().toArray(_);let m=c.times.length;for(let g=0;g<m;++g){let x=g*d+f;if(l==="quaternion")Tn.multiplyQuaternionsFlat(c.values,x,_,0,c.values,x);else{let y=d-f*2;for(let v=0;v<y;++v)c.values[x+v]-=_[v]}}}return i.blendMode=s0,i}var rd=class{static convertArray(t,e){return Yi(t,e)}static isTypedArray(t){return Ex(t)}static hasTangents(t){return Mo(t)}static getKeyframeOrder(t){return Bx(t)}static sortedArray(t,e,n){return nm(t,e,n)}static flattenJSON(t,e,n,s){kx(t,e,n,s)}static subclip(t,e,n,s,r=30){return Oy(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return By(t,e,n,s)}},Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ah=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fr:r=t,o=2*e-n;break;case To:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fr:a=t,l=2*n-e;break;case To:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,y=(-1-d)*m+(1.5+d)*_+.5*p,v=d*m-d*_;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[c+T]+y*a[l+T]+v*a[u+T];return r}},Jo=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},oh=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lh=class extends Gs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*f+p*2,x=u[g],y=u[g+1],v=t*f+p*2,T=h[v],b=h[v+1],M=zy(n,e,x,T,s);r[p]=zx(M,_,y,b,m)}return r}};function zx(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ky(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zy(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=zx(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ky(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yi(e,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yi(t.times,Array),values:Yi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:Yi(t.settings.inTangents,Array),outTangents:Yi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case lc:e=this.InterpolantFactoryMethodSmooth;break;case zf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ct("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return zf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(c_(this.settings.inTangents,t),c_(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(h_(this.settings.inTangents,t),h_(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ex(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function c_(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function h_(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Mc;var fs=class extends ni{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=bo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="color";var ga=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="number";var ch=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ni{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=bo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="vector";var br=class{constructor(t="",e=-1,n=[],s=au){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Vy(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Bx(l);l=nm(l,1,h),c=nm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ga(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Hy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ga;case"vector":case"vector2":case"vector3":case"vector4":return jo;case"color":return Ko;case"quaternion":return _a;case"bool":case"boolean":return fs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Hy(i.type);if(i.times===void 0){let n=[],s=[];kx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Mo(i.settings)&&(e.settings={inTangents:Yi(i.settings.inTangents,Float32Array),outTangents:Yi(i.settings.outTangents,Float32Array)}),e}var $i={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(u_(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!u_(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function u_(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xm=new Qo,Nn=class{constructor(t){this.manager=t!==void 0?t:Xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs={},im=class extends Error{constructor(t,e){super(t),this.response=e}},Bi=class extends Nn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=$i.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Bs[t]!==void 0){Bs[t].push({onLoad:e,onProgress:n,onError:s});return}Bs[t]=[],Bs[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Bs[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,m=new ReadableStream({start(g){x();function x(){u.read().then(({done:y,value:v})=>{if(y)g.close();else{_+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let b=0,M=h.length;b<M;b++){let S=h[b];S.onProgress&&S.onProgress(T)}g.enqueue(v),x()}},y=>{g.error(y)})}}});return new Response(m)}else throw new im(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{$i.add(`file:${t}`,c);let h=Bs[t];delete Bs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Bs[t];if(h===void 0)throw this.manager.itemError(t),c;delete Bs[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ad=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Bi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):qt(l),r.manager.itemError(t)}},n,s)}parse(t){let e=[];for(let n=0;n<t.length;n++){let s=br.parse(t[n]);e.push(s)}return e}},od=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=[],o=new fa,l=new Bi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=De),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,s)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let _=0;_<f.mipmapCount;_++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+_]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=De),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,s);return o}},po=new WeakMap,Tr=class extends Nn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=$i.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=po.get(a);u===void 0&&(u=[],po.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Ao("img");function l(){h(),e&&e(this);let u=po.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}po.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),$i.remove(`image:${t}`);let f=po.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}po.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},ld=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=new _r;r.colorSpace=bn;let a=new Tr(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,s)}for(let c=0;c<t.length;++c)l(c);return r}},cd=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new ln,o=new Bi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):qt(h);return}r._applyTexData(a,c),e&&e(a,c)},n,s),a}createDataTexture(t){let e=new ln;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:ei,t.wrapT=e.wrapT!==void 0?e.wrapT:ei,t.magFilter=e.magFilter!==void 0?e.magFilter:De,t.minFilter=e.minFilter!==void 0?e.minFilter:De,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=gi),e.mipmapCount===1&&(t.minFilter=De),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Er=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=new $e,a=new Tr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ji=class extends Se{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends ji{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wp=new Yt,f_=new I,d_=new I,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;f_.setFromMatrixPosition(t.matrixWorld),e.position.copy(f_),d_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(d_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pf=new I,If=new Tn,os=new I,Ma=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pf,If,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pf,If,os.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Pf,If,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pf,If,os.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new I,p_=new tt,m_=new tt,sn=class extends Ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,p_,m_),e.subVectors(m_,p_)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sm=class extends va{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=sa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},hh=class extends ji{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},rm=class extends va{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},ya=class extends ji{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ws=class extends Ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},am=class extends va{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends ji{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new am}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},uh=class extends ji{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},fh=class extends ji{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},tl=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new I)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*s),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*s)),e.addScaledVector(a[5],1.092548*(s*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){let n=t.x,s=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],2*.511664*s),e.addScaledVector(a[2],2*.511664*r),e.addScaledVector(a[3],2*.511664*n),e.addScaledVector(a[4],2*.429043*n*s),e.addScaledVector(a[5],2*.429043*s*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],2*.429043*n*r),e.addScaledVector(a[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){let n=t.x,s=t.y,r=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-s*s)}},dh=class extends ji{constructor(t=new tl,e=1){super(void 0,e),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},g_={},ph=class i extends Nn{constructor(t){super(t),this.textures={}}load(t,e,n,s){let r=this,a=new Bi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):qt(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return i.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Qc,SpriteMaterial:Do,RawShaderMaterial:Sr,ShaderMaterial:ye,PointsMaterial:Uo,MeshPhysicalMaterial:th,MeshStandardMaterial:Ln,MeshPhongMaterial:eh,MeshToonMaterial:nh,MeshNormalMaterial:ma,MeshLambertMaterial:ih,MeshDepthMaterial:Zo,MeshDistanceMaterial:$o,MeshBasicMaterial:Fi,MeshMatcapMaterial:sh,LineDashedMaterial:rh,LineBasicMaterial:wn,Material:dn,...g_}[t],s;return n===void 0?(ls(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),s=new dn):s=new n,s}static registerMaterial(t,e){g_[t]=e}},el=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},mh=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},gh=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Bi(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){s?s(l):qt(l),r.manager.itemError(t)}},n,s)}parse(t){let e={},n={};function s(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),x=vo(m.type,g),y=new ca(x,m.stride);return y.uuid=m.uuid,m.usage!==void 0&&y.setUsage(m.usage),e[p]=y,y}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=t.isInstancedBufferGeometry?new mh:new Kt,o=t.data.index;if(o!==void 0){let d=vo(o.type,o.array);a.setIndex(new _e(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],_;if(p.isInterleavedBufferAttribute){let m=s(t.data,p.data);_=new gr(m,p.itemSize,p.offset,p.normalized)}else{let m=vo(p.type,p.array),g=p.isInstancedBufferAttribute?Ji:_e;_=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(_.name=p.name),p.usage!==void 0&&_.setUsage(p.usage),p.gpuType!==void 0&&(_.gpuType=p.gpuType),a.setAttribute(d,_)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],_=[];for(let m=0,g=p.length;m<g;m++){let x=p[m],y;if(x.isInterleavedBufferAttribute){let v=s(t.data,x.data);y=new gr(v,x.itemSize,x.offset,x.normalized)}else{let v=vo(x.type,x.array);y=new _e(v,x.itemSize,x.normalized)}x.name!==void 0&&(y.name=x.name),x.usage!==void 0&&y.setUsage(x.usage),x.gpuType!==void 0&&(y.gpuType=x.gpuType),_.push(y)}a.morphAttributes[d]=_}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let _=u[d];a.addGroup(_.start,_.count,_.materialIndex)}let f=t.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new fn().fromJSON(f)),t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}},qp={},hd=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=this.path===""?el.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;let o=new Bi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){s!==void 0&&s(u),qt("ObjectLoader: Can't parse "+t+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+t)),qt("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,s)}async loadAsync(t,e){let n=this,s=this.path===""?el.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;let r=new Bi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(t,e),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){let n=this.parseAnimations(t.animations),s=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,s),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,s,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){qp[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,s=t.length;n<s;n++){let r=new Mr().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},s={};if(e.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=new Ac().fromJSON(t[r],s);n[o.uuid]=o}return n}parseGeometries(t,e){let n={};if(t!==void 0){let s=new gh;for(let r=0,a=t.length;r<a;r++){let o,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in o_?o=o_[l.type].fromJSON(l,e):l.type in qp?o=qp[l.type].fromJSON(l,e):Ct(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){let n={},s={};if(t!==void 0){let r=new ph;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){let l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let s=t[n],r=br.parse(s);e[r.uuid]=r}return e}parseImages(t,e){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:vo(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Qo(e);r=new Tr(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let u=t[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new ln(g.data,g.width,g.height)))}s[u.uuid]=new Si(d)}else{let d=o(u.url);s[u.uuid]=new Si(d)}}}return s}async parseImagesAsync(t){let e=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:vo(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){s=new Tr(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){let l=t[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new ln(p.data,p.width,p.height)))}n[l.uuid]=new Si(h)}else{let h=await r(l.url);n[l.uuid]=new Si(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(Ct("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){let o=t[r];o.image===void 0&&Ct('ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&Ct("ObjectLoader: Undefined image",o.image);let l=e[o.image],c=l.data,h;Array.isArray(c)?(h=new _r,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new ln:h=new $e,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Gy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],__),h.wrapT=n(o.wrap[1],__)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,x_)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,x_)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(t,e,n,s,r){let a;function o(f){return e[f]===void 0&&Ct("ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,_=f.length;p<_;p++){let m=f[p];n[m]===void 0&&Ct("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&Ct("ObjectLoader: Undefined material",f),n[f]}}function c(f){return s[f]===void 0&&Ct("ObjectLoader: Undefined texture",f),s[f]}let h,u;switch(t.type){case"Scene":a=new mr,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new gt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new bc(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new Sc(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new sn(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new Ws(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new uh(t.color,t.intensity);break;case"DirectionalLight":a=new Sa(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new ya(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new fh(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new hh(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"",t.map!==void 0&&(a.map=c(t.map));break;case"HemisphereLight":a=new xa(t.color,t.groundColor,t.intensity);break;case"LightProbe":let f=new tl().fromArray(t.sh);a=new dh(f,t.intensity);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new wc(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new Ae(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);let d=t.count,p=t.instanceMatrix,_=t.instanceColor;a=new ha(h,u,d),a.instanceMatrix=new Ji(new Float32Array(p.array),16),_!==void 0&&(a.instanceColor=new Ji(new Float32Array(_.array),_.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Rc(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._geometryInfo=t.geometryInfo.map(m=>{let g=null,x=null;return m.boundingBox!==void 0&&(g=new pn().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(x=new fn().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:x}}),a._instanceInfo=t.instanceInfo,a._availableInstanceIds=t.availableInstanceIds,a._availableGeometryIds=t.availableGeometryIds,a._nextIndexStart=t.nextIndexStart,a._nextVertexStart=t.nextVertexStart,a._geometryCount=t.geometryCount,a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._matricesTexture=c(t.matricesTexture.uuid),a._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(a.boundingSphere=new fn().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(a.boundingBox=new pn().fromJSON(t.boundingBox));break;case"LOD":a=new Ec;break;case"Line":a=new Ki(o(t.geometry),l(t.material));break;case"LineLoop":a=new Cc(o(t.geometry),l(t.material));break;case"LineSegments":a=new Ti(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new ua(o(t.geometry),l(t.material));break;case"Sprite":a=new Tc(l(t.material)),t.center!==void 0&&a.center.fromArray(t.center);break;case"Group":a=new bi;break;case"Bone":a=new Lo;break;default:a=new Se}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.pivot!==void 0&&(a.pivot=new I().fromArray(t.pivot)),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(a.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(a.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(a.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.static!==void 0&&(a.static=t.static),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){let f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,s,r))}if(t.animations!==void 0){let f=t.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);let f=t.levels;for(let d=0;d<f.length;d++){let p=f[d],_=a.getObjectByProperty("uuid",p.object);_!==void 0&&a.addLevel(_,p.distance,p.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=e[n.skeleton];s===void 0?Ct("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,s=t.getObjectByProperty("uuid",n);s!==void 0?e.target=s:e.target=new Se}})}},Gy={UVMapping:bh,CubeReflectionMapping:ps,CubeRefractionMapping:Cr,EquirectangularReflectionMapping:dl,EquirectangularRefractionMapping:pl},__={RepeatWrapping:En,ClampToEdgeWrapping:ei,MirroredRepeatWrapping:So},x_={NearestFilter:qe,NearestMipmapNearestFilter:Kd,NearestMipmapLinearFilter:Aa,LinearFilter:De,LinearMipmapNearestFilter:ml,LinearMipmapLinearFilter:gi},Xp=new WeakMap,ud=class extends Nn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ct("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ct("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=$i.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Xp.has(a)===!0?(s&&s(Xp.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Xp.set(l,c),$i.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});$i.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Df,nl=class{static getContext(){return Df===void 0&&(Df=new(window.AudioContext||window.webkitAudioContext)),Df}static setContext(t){Df=t}},fd=class extends Nn{constructor(t){super(t)}load(t,e,n,s){let r=this,a=new Bi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{let c=l.slice(0),h=nl.getContext(),u=t+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){e(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,s);function o(l){s?s(l):qt(l),r.manager.itemError(t)}}},v_=new Yt,M_=new Yt,$r=new Yt,dd=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new sn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new sn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,$r.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,a=e.near*Math.tan(na*e.fov*.5)/e.zoom,o,l;M_.elements[12]=-s,v_.elements[12]=s,o=-a*e.aspect+r,l=a*e.aspect+r,$r.elements[0]=2*e.near/(l-o),$r.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy($r),o=-a*e.aspect-r,l=a*e.aspect-r,$r.elements[0]=2*e.near/(l-o),$r.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy($r)}this.cameraL.matrix.copy(t.matrixWorld).multiply(M_),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(v_),this.cameraR.matrixWorldNeedsUpdate=!0}},mo=-90,go=1,ba=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(mo,go,t,e);s.layers=this.layers,this.add(s);let r=new sn(mo,go,t,e);r.layers=this.layers,this.add(r);let a=new sn(mo,go,t,e);a.layers=this.layers,this.add(a);let o=new sn(mo,go,t,e);o.layers=this.layers,this.add(o);let l=new sn(mo,go,t,e);l.layers=this.layers,this.add(l);let c=new sn(mo,go,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_h=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ta=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Wy.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wy(){this._document.hidden===!1&&this.reset()}var Jr=new I,Yp=new Tn,qy=new I,Kr=new I,jr=new I,pd=class extends Se{constructor(){super(),this.type="AudioListener",this.context=nl.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Ta}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Jr,Yp,qy),Kr.set(0,0,-1).applyQuaternion(Yp),jr.set(0,1,0).applyQuaternion(Yp),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Jr.x,n),e.positionY.linearRampToValueAtTime(Jr.y,n),e.positionZ.linearRampToValueAtTime(Jr.z,n),e.forwardX.linearRampToValueAtTime(Kr.x,n),e.forwardY.linearRampToValueAtTime(Kr.y,n),e.forwardZ.linearRampToValueAtTime(Kr.z,n),e.upX.linearRampToValueAtTime(jr.x,n),e.upY.linearRampToValueAtTime(jr.y,n),e.upZ.linearRampToValueAtTime(jr.z,n)}else e.setPosition(Jr.x,Jr.y,Jr.z),e.setOrientation(Kr.x,Kr.y,Kr.z,jr.x,jr.y,jr.z)}},xh=class extends Se{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Ct("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ct("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ct("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Ct("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Ct("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ct("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Ct("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Ct("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Qr=new I,y_=new Tn,Xy=new I,ta=new I,md=class extends xh{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Qr,y_,Xy),ta.set(0,0,1).applyQuaternion(y_);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Qr.x,n),e.positionY.linearRampToValueAtTime(Qr.y,n),e.positionZ.linearRampToValueAtTime(Qr.z,n),e.orientationX.linearRampToValueAtTime(ta.x,n),e.orientationY.linearRampToValueAtTime(ta.y,n),e.orientationZ.linearRampToValueAtTime(ta.z,n)}else e.setPosition(Qr.x,Qr.y,Qr.z),e.setOrientation(ta.x,ta.y,ta.z)}},gd=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},vh=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){Tn.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let a=this._workIndex*r;Tn.multiplyQuaternionsFlat(t,a,t,e,t,n),Tn.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*s}}},Ym="\\[\\]\\.:\\/",Yy=new RegExp("["+Ym+"]","g"),Zm="[^"+Ym+"]",Zy="[^"+Ym.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",Zm),Jy=/(WCOD+)?/.source.replace("WCOD",Zy),Ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zm),jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zm),Qy=new RegExp("^"+$y+Jy+Ky+jy+"$"),tS=["material","materials","bones","map"],om=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yy,"")}static parseTrackName(t){let e=Qy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=om;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _d=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=zi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,s=arguments.length;n!==s;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(f);for(let _=0,m=a;_!==m;++_)r[_].push(new Re(f,n[_],s[_]))}else if(p<c){o=t[p];let _=--c,m=t[_];e[m.uuid]=p,t[p]=m,e[d]=_,t[_]=f;for(let g=0,x=a;g!==x;++g){let y=r[g],v=y[_],T=y[p];y[p]=v,T===void 0&&(T=new Re(f,n[g],s[g])),y[_]=T}}else t[p]!==o&&qt("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,p=s;d!==p;++d){let _=n[d],m=_[u],g=_[h];_[h]=m,_[u]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){let f=--r,d=t[f],p=--a,_=t[p];u!==f&&(e[d.uuid]=u),t[u]=d,f!==p&&(e[_.uuid]=f),t[f]=_,t.pop();for(let m=0,g=s;m!==g;++m){let x=n[m],y=x[f],v=x[p];x[u]=y,x[f]=v,x.pop()}}else{let f=--a,d=t[f];u!==f&&(e[d.uuid]=u),t[u]=d,t.pop();for(let p=0,_=s;p!==_;++p){let m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,s=n[t],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);s=r.length,n[t]=s,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new Re(p,t,e)}return u}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Mh=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:ur,endingEnd:ur};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Im,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case s0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case au:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,a=n===Dm;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===Pm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings;n?(s.endingStart=fr,s.endingEnd=fr):(t?s.endingStart=this.zeroSlopeAtStart?fr:ur:s.endingStart=To,e?s.endingEnd=this.zeroSlopeAtEnd?fr:ur:s.endingEnd=To)}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},eS=new Float32Array(1),xd=class extends pi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let _=e&&e._propertyBindings[u].binding.parsedPath;p=new vh(Re.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[e];a===void 0&&(a={},s[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Jo(new Float32Array(2),new Float32Array(2),1,eS),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,a=typeof t=="string"?br.findByName(s,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=au),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Mh(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?br.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},vd=class extends Co{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new aa(null,t,e,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},Md=class i{constructor(t){this.value=t}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},nS=0,yd=class extends pi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:nS++}),this.name="",this.usage=ou,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,s=e.length;n<s;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Sd=class extends ca{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},bd=class{constructor(t,e,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},S_=new Yt,Td=class{constructor(t,e,n=0,s=1/0){this.ray=new Hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return S_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(S_),this}intersectObject(t,e=!0,n=[]){return lm(t,this,n,e),n.sort(b_),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lm(t[s],this,n,e);return n.sort(b_),n}};function b_(i,t){return i.distance-t.distance}function lm(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lm(r[a],t,e,!0)}}var Ed=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ct("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},wd=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ad=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Rd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},T_=new tt,yh=class{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=T_.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,T_).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},E_=new I,Lf=new I,_o=new I,xo=new I,Zp=new I,iS=new I,sS=new I,Cd=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){E_.subVectors(t,this.start),Lf.subVectors(this.end,this.start);let n=Lf.dot(Lf);if(n===0)return 0;let r=Lf.dot(E_)/n;return e&&(r=Qt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=iS,n=sS){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;_o.subVectors(c,o),xo.subVectors(h,l),Zp.subVectors(o,l);let u=_o.dot(_o),f=xo.dot(xo),d=xo.dot(Zp);if(u<=s&&f<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=d/f,a=Qt(a,0,1);else{let p=_o.dot(Zp);if(f<=s)a=0,r=Qt(-p/u,0,1);else{let _=_o.dot(xo),m=u*f-_*_;m!==0?r=Qt((_*d-p*f)/m,0,1):r=0,a=(_*r+d)/f,a<0?(a=0,r=Qt(-p/u,0,1)):a>1&&(a=1,r=Qt((_-p)/u,0,1))}}return e.copy(o).addScaledVector(_o,r),n.copy(l).addScaledVector(xo,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},w_=new I,Pd=class extends Se{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Kt,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Dt(s,3));let r=new wn({fog:!1,toneMapped:!1});this.cone=new Ti(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),w_.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(w_),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},hr=new I,Nf=new Yt,$p=new Yt,Id=class extends Ti{constructor(t){let e=Hx(t),n=new Kt,s=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Dt(s,3)),n.setAttribute("color",new Dt(r,3));let a=new wn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let o=new gt(255),l=new gt(65280);this.setColors(o,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,s=n.getAttribute("position");$p.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(Nf.multiplyMatrices($p,o.matrixWorld),hr.setFromMatrixPosition(Nf),s.setXYZ(a,hr.x,hr.y,hr.z),Nf.multiplyMatrices($p,o.parent.matrixWorld),hr.setFromMatrixPosition(Nf),s.setXYZ(a+1,hr.x,hr.y,hr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,t.r,t.g,t.b),s.setXYZ(r+1,e.r,e.g,e.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Hx(i){let t=[];i.isBone===!0&&t.push(i);for(let e=0;e<i.children.length;e++)t.push(...Hx(i.children[e]));return t}var Dd=class extends Ae{constructor(t,e,n){let s=new yr(e,4,2),r=new Fi({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},rS=new I,A_=new gt,R_=new gt,Ld=class extends Se{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Yo(e);s.rotateY(Math.PI*.5),this.material=new Fi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new _e(a,3)),this.add(new Ae(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");A_.copy(this.light.color),R_.copy(this.light.groundColor);for(let n=0,s=e.count;n<s;n++){let r=n<s/2?A_:R_;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(rS.setFromMatrixPosition(this.light.matrixWorld).negate())}},Nd=class extends Ti{constructor(t=10,e=10,n=4473924,s=8947848){n=new gt(n),s=new gt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=e;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let _=f===r?n:s;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}let h=new Kt;h.setAttribute("position",new Dt(l,3)),h.setAttribute("color",new Dt(c,3));let u=new wn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ud=class extends Ti{constructor(t=10,e=16,n=8,s=64,r=4473924,a=8947848){r=new gt(r),a=new gt(a);let o=[],l=[];if(e>1)for(let u=0;u<e;u++){let f=u/e*(Math.PI*2),d=Math.sin(f)*t,p=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,p);let _=u&1?r:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=t-t/n*u;for(let p=0;p<s;p++){let _=p/s*(Math.PI*2),m=Math.sin(_)*d,g=Math.cos(_)*d;o.push(m,0,g),l.push(f.r,f.g,f.b),_=(p+1)/s*(Math.PI*2),m=Math.sin(_)*d,g=Math.cos(_)*d,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new Kt;c.setAttribute("position",new Dt(o,3)),c.setAttribute("color",new Dt(l,3));let h=new wn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},C_=new I,Uf=new I,P_=new I,Fd=class extends Se{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let s=new Kt;s.setAttribute("position",new Dt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new wn({fog:!1,toneMapped:!1});this.lightPlane=new Ki(s,r),this.add(this.lightPlane),s=new Kt,s.setAttribute("position",new Dt([0,0,0,0,0,1],3)),this.targetLine=new Ki(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),C_.setFromMatrixPosition(this.light.matrixWorld),Uf.setFromMatrixPosition(this.light.target.matrixWorld),P_.subVectors(Uf,C_),this.lightPlane.lookAt(Uf),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Uf),this.targetLine.scale.z=P_.length()}},Ff=new I,nn=new Ma,Od=class extends Ti{constructor(t){let e=new Kt,n=new wn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,_){l(p),l(_)}function l(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}e.setAttribute("position",new Dt(s,3)),e.setAttribute("color",new Dt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new gt(16755200),h=new gt(16711680),u=new gt(43775),f=new gt(16777215),d=new gt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,s=1,r,a;if(nn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===di)r=-1,a=1;else if(this.camera.coordinateSystem===dr)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);on("c",e,t,nn,0,0,r),on("t",e,t,nn,0,0,a),on("n1",e,t,nn,-n,-s,r),on("n2",e,t,nn,n,-s,r),on("n3",e,t,nn,-n,s,r),on("n4",e,t,nn,n,s,r),on("f1",e,t,nn,-n,-s,a),on("f2",e,t,nn,n,-s,a),on("f3",e,t,nn,-n,s,a),on("f4",e,t,nn,n,s,a),on("u1",e,t,nn,n*.7,s*1.1,r),on("u2",e,t,nn,-n*.7,s*1.1,r),on("u3",e,t,nn,0,s*2,r),on("cf1",e,t,nn,-n,0,a),on("cf2",e,t,nn,n,0,a),on("cf3",e,t,nn,0,-s,a),on("cf4",e,t,nn,0,s,a),on("cn1",e,t,nn,-n,0,r),on("cn2",e,t,nn,n,0,r),on("cn3",e,t,nn,0,-s,r),on("cn4",e,t,nn,0,s,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function on(i,t,e,n,s,r,a){Ff.set(s,r,a).unproject(n);let o=t[i];if(o!==void 0){let l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ff.x,Ff.y,Ff.z)}}var Of=new pn,Bd=class extends Ti{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Kt;r.setIndex(new _e(n,1)),r.setAttribute("position",new _e(s,3)),super(r,new wn({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Of.setFromObject(this.object),Of.isEmpty())return;let t=Of.min,e=Of.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},kd=class extends Ti{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Kt;r.setIndex(new _e(n,1)),r.setAttribute("position",new Dt(s,3)),super(r,new wn({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},zd=class extends Ki{constructor(t,e=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Kt;a.setAttribute("position",new Dt(r,3)),a.computeBoundingSphere(),super(a,new wn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Kt;l.setAttribute("position",new Dt(o,3)),l.computeBoundingSphere(),this.add(new Ae(l,new Fi({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},I_=new I,Bf,Jp,Hd=class extends Se{constructor(t=new I(0,0,1),e=new I(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Bf===void 0&&(Bf=new Kt,Bf.setAttribute("position",new Dt([0,0,0,0,1,0],3)),Jp=new zo(.5,1,5,1),Jp.translate(0,-.5,0)),this.position.copy(e),this.line=new Ki(Bf,new wn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ae(Jp,new Fi({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{I_.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(I_,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Vd=class extends Ti{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Kt;s.setAttribute("position",new Dt(e,3)),s.setAttribute("color",new Dt(n,3));let r=new wn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,n){let s=new gt,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Gd=class{constructor(){this.type="ShapePath",this.color=new gt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new vr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],_=c[d];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new tt);if(t(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let _=l[p],m=l[(p+1)%d];if(_.y>u!=m.y>u){let g=_.x+(u-_.y)*(m.x-_.x)/(m.y-_.y);f.push(g)}}return f.length>1&&(f.sort((p,_)=>p-_),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ct('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Ni.area(c);if(h===0)continue;let u=new yh;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Mr;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new vr;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Wd=class extends pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function aS(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function oS(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function lS(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function h0(i,t,e,n){let s=cS(n);switch(e){case n0:return i*t;case Ah:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case Rh:return i*t*2/s.components*s.byteLength;case i0:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Ch:return i*t*4/s.components*s.byteLength;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:case Lh:return Math.max(i,16)*Math.max(t,8)/4;case Ph:case Dh:return Math.max(i,8)*Math.max(t,8)/2;case Nh:case Uh:case Oh:case Bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fh:case yl:case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $h:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tu:case eu:case nu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case iu:case su:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sl:case ru:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cS(i){switch(i){case Un:case jd:return{byteLength:1,components:1};case Ra:case Qd:case Je:return{byteLength:2,components:1};case Eh:case wh:return{byteLength:2,components:4};case Ai:case Th:case Yn:return{byteLength:4,components:1};case t0:case e0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var qd=class{static contain(t,e){return aS(t,e)}static cover(t,e){return oS(t,e)}static fill(t){return lS(t)}static getByteLength(t,e,n,s){return h0(t,e,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cv(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hS(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var uS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fS=`#ifdef USE_ALPHAHASH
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
#endif`,dS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_S=`#ifdef USE_AOMAP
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
#endif`,xS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vS=`#ifdef USE_BATCHING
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
#endif`,MS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,SS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TS=`#ifdef USE_IRIDESCENCE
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
#endif`,ES=`#ifdef USE_BUMPMAP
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
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,DS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,LS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,NS=`#define PI 3.141592653589793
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
} // validated`,US=`vec3 transformedNormal = objectNormal;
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
#endif`,FS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zS="gl_FragColor = linearToOutputTexel( gl_FragColor );",HS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VS=`#ifdef USE_ENVMAP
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
#endif`,GS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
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
#endif`,qS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XS=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ZS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$S=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KS=`#ifdef USE_GRADIENTMAP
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
}`,jS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ob=`PhysicalMaterial material;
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
#endif`,lb=`uniform sampler2D dfgLUT;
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
}`,cb=`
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
#endif`,hb=`#if defined( RE_IndirectDiffuse )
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
#endif`,ub=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_b=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mb=`#if defined( USE_POINTS_UV )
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
#endif`,yb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ab=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Db=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lb=`#ifdef USE_NORMALMAP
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
#endif`,Nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ub=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ob=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$b=`float getShadowMask() {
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
}`,Jb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kb=`#ifdef USE_SKINNING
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
#endif`,jb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qb=`#ifdef USE_SKINNING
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
#endif`,tT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sT=`#ifdef USE_TRANSMISSION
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
#endif`,rT=`#ifdef USE_TRANSMISSION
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
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uT=`uniform sampler2D t2D;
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
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform float backgroundBlurriness;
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
}`,pT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gT=`#include <common>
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
}`,_T=`#if DEPTH_PACKING == 3200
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
}`,xT=`#define DISTANCE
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
}`,vT=`#define DISTANCE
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
}`,MT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ST=`uniform float scale;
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
}`,bT=`uniform vec3 diffuse;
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
}`,TT=`#include <common>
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
}`,ET=`uniform vec3 diffuse;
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
}`,wT=`#define LAMBERT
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
}`,AT=`#define LAMBERT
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
}`,RT=`#define MATCAP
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
}`,CT=`#define MATCAP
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
}`,PT=`#define NORMAL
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
}`,IT=`#define NORMAL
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
}`,DT=`#define PHONG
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
}`,LT=`#define PHONG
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
}`,NT=`#define STANDARD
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
}`,UT=`#define STANDARD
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
}`,FT=`#define TOON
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
}`,OT=`#define TOON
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
}`,BT=`uniform float size;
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
}`,kT=`uniform vec3 diffuse;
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
}`,zT=`#include <common>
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
}`,HT=`uniform vec3 color;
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
}`,VT=`uniform float rotation;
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
}`,GT=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:uS,alphahash_pars_fragment:fS,alphamap_fragment:dS,alphamap_pars_fragment:pS,alphatest_fragment:mS,alphatest_pars_fragment:gS,aomap_fragment:_S,aomap_pars_fragment:xS,batching_pars_vertex:vS,batching_vertex:MS,begin_vertex:yS,beginnormal_vertex:SS,bsdfs:bS,iridescence_fragment:TS,bumpmap_pars_fragment:ES,clipping_planes_fragment:wS,clipping_planes_pars_fragment:AS,clipping_planes_pars_vertex:RS,clipping_planes_vertex:CS,color_fragment:PS,color_pars_fragment:IS,color_pars_vertex:DS,color_vertex:LS,common:NS,defaultnormal_vertex:US,displacementmap_pars_vertex:FS,displacementmap_vertex:OS,emissivemap_fragment:BS,emissivemap_pars_fragment:kS,colorspace_fragment:zS,colorspace_pars_fragment:HS,envmap_fragment:VS,envmap_common_pars_fragment:GS,envmap_pars_fragment:WS,envmap_pars_vertex:qS,envmap_physical_pars_fragment:nb,envmap_vertex:XS,fog_vertex:YS,fog_pars_vertex:ZS,fog_fragment:$S,fog_pars_fragment:JS,gradientmap_pars_fragment:KS,lightmap_pars_fragment:jS,lights_lambert_fragment:QS,lights_lambert_pars_fragment:tb,lights_pars_begin:eb,lights_toon_fragment:ib,lights_toon_pars_fragment:sb,lights_phong_fragment:rb,lights_phong_pars_fragment:ab,lights_physical_fragment:ob,lights_physical_pars_fragment:lb,lights_fragment_begin:cb,lights_fragment_maps:hb,lights_fragment_end:ub,lightprobes_pars_fragment:fb,logdepthbuf_fragment:db,logdepthbuf_pars_fragment:pb,logdepthbuf_pars_vertex:mb,logdepthbuf_vertex:gb,map_fragment:_b,map_pars_fragment:xb,map_particle_fragment:vb,map_particle_pars_fragment:Mb,metalnessmap_fragment:yb,metalnessmap_pars_fragment:Sb,morphinstance_vertex:bb,morphcolor_vertex:Tb,morphnormal_vertex:Eb,morphtarget_pars_vertex:wb,morphtarget_vertex:Ab,normal_fragment_begin:Rb,normal_fragment_maps:Cb,normal_pars_fragment:Pb,normal_pars_vertex:Ib,normal_vertex:Db,normalmap_pars_fragment:Lb,clearcoat_normal_fragment_begin:Nb,clearcoat_normal_fragment_maps:Ub,clearcoat_pars_fragment:Fb,iridescence_pars_fragment:Ob,opaque_fragment:Bb,packing:kb,premultiplied_alpha_fragment:zb,project_vertex:Hb,dithering_fragment:Vb,dithering_pars_fragment:Gb,roughnessmap_fragment:Wb,roughnessmap_pars_fragment:qb,shadowmap_pars_fragment:Xb,shadowmap_pars_vertex:Yb,shadowmap_vertex:Zb,shadowmask_pars_fragment:$b,skinbase_vertex:Jb,skinning_pars_vertex:Kb,skinning_vertex:jb,skinnormal_vertex:Qb,specularmap_fragment:tT,specularmap_pars_fragment:eT,tonemapping_fragment:nT,tonemapping_pars_fragment:iT,transmission_fragment:sT,transmission_pars_fragment:rT,uv_pars_fragment:aT,uv_pars_vertex:oT,uv_vertex:lT,worldpos_vertex:cT,background_vert:hT,background_frag:uT,backgroundCube_vert:fT,backgroundCube_frag:dT,cube_vert:pT,cube_frag:mT,depth_vert:gT,depth_frag:_T,distance_vert:xT,distance_frag:vT,equirect_vert:MT,equirect_frag:yT,linedashed_vert:ST,linedashed_frag:bT,meshbasic_vert:TT,meshbasic_frag:ET,meshlambert_vert:wT,meshlambert_frag:AT,meshmatcap_vert:RT,meshmatcap_frag:CT,meshnormal_vert:PT,meshnormal_frag:IT,meshphong_vert:DT,meshphong_frag:LT,meshphysical_vert:NT,meshphysical_frag:UT,meshtoon_vert:FT,meshtoon_frag:OT,points_vert:BT,points_frag:kT,shadow_vert:zT,shadow_frag:HT,sprite_vert:VT,sprite_frag:GT},Pt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Qi={basic:{uniforms:$n([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:$n([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:$n([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:$n([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:$n([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new gt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:$n([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:$n([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:$n([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:$n([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:$n([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:$n([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:$n([Pt.common,Pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:$n([Pt.lights,Pt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Qi.physical={uniforms:$n([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var u0={r:0,b:0,g:0},WT=new Yt,hv=new te;hv.set(-1,0,0,0,1,0,0,0,1);function qT(i,t,e,n,s,r){let a=new gt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(x){let y=!1,v=d(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,y){let v=d(y);v&&v.isCubeTexture?(c===void 0&&(c=new Ae(new xr(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Ca(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WT.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hv),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Me,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new us(2,2),new ye({name:"BackgroundMaterial",uniforms:Ca(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(u0,qm(i)),e.buffers.color.setClear(u0.r,u0.g,u0.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:_,dispose:g}}function XT(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,L,H,D,k){let F=!1,z=u(C,D,H,L);r!==z&&(r=z,c(r.object)),F=d(C,D,H,k),F&&p(C,D,H,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(C,L,H,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,L,H,D){let k=D.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let z=C.isInstancedMesh===!0?C.id:0,$=F[z];$===void 0&&($={},F[z]=$);let U=$[H.id];U===void 0&&(U={},$[H.id]=U);let V=U[k];return V===void 0&&(V=f(l()),U[k]=V),V}function f(C){let L=[],H=[],D=[];for(let k=0;k<e;k++)L[k]=0,H[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:D,object:C,attributes:{},index:null}}function d(C,L,H,D){let k=r.attributes,F=L.attributes,z=0,$=H.getAttributes();for(let U in $)if($[U].location>=0){let G=k[U],ot=F[U];if(ot===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor)),G===void 0||G.attribute!==ot||ot&&G.data!==ot.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(C,L,H,D){let k={},F=L.attributes,z=0,$=H.getAttributes();for(let U in $)if($[U].location>=0){let G=F[U];G===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));let ot={};ot.attribute=G,G&&G.data&&(ot.data=G.data),k[U]=ot,z++}r.attributes=k,r.attributesNum=z,r.index=D}function _(){let C=r.newAttributes;for(let L=0,H=C.length;L<H;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let H=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;H[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),k[C]!==L&&(i.vertexAttribDivisor(C,L),k[C]=L)}function x(){let C=r.newAttributes,L=r.enabledAttributes;for(let H=0,D=L.length;H<D;H++)L[H]!==C[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function y(C,L,H,D,k,F,z){z===!0?i.vertexAttribIPointer(C,L,H,k,F):i.vertexAttribPointer(C,L,H,D,k,F)}function v(C,L,H,D){_();let k=D.attributes,F=H.getAttributes(),z=L.defaultAttributeValues;for(let $ in F){let U=F[$];if(U.location>=0){let V=k[$];if(V===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let G=V.normalized,ot=V.itemSize,dt=t.get(V);if(dt===void 0)continue;let W=dt.buffer,ct=dt.type,pt=dt.bytesPerElement,Lt=ct===i.INT||ct===i.UNSIGNED_INT||V.gpuType===Th;if(V.isInterleavedBufferAttribute){let _t=V.data,Ft=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,de=V.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Xt=0;Xt<U.locationSize;Xt++)g(U.location+Xt,_t.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Xt=0;Xt<U.locationSize;Xt++)m(U.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Xt=0;Xt<U.locationSize;Xt++)y(U.location+Xt,ot/U.locationSize,ct,G,Ft*pt,(de+ot/U.locationSize*Xt)*pt,Lt)}else{if(V.isInstancedBufferAttribute){for(let _t=0;_t<U.locationSize;_t++)g(U.location+_t,V.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let _t=0;_t<U.locationSize;_t++)m(U.location+_t);i.bindBuffer(i.ARRAY_BUFFER,W);for(let _t=0;_t<U.locationSize;_t++)y(U.location+_t,ot/U.locationSize,ct,G,ot*pt,ot/U.locationSize*_t*pt,Lt)}}else if(z!==void 0){let G=z[$];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}x()}function T(){R();for(let C in n){let L=n[C];for(let H in L){let D=L[H];for(let k in D){let F=D[k];for(let z in F)h(F[z].object),delete F[z];delete D[k]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let H in L){let D=L[H];for(let k in D){let F=D[k];for(let z in F)h(F[z].object),delete F[z];delete D[k]}}delete n[C.id]}function M(C){for(let L in n){let H=n[L];for(let D in H){let k=H[D];if(k[C.id]===void 0)continue;let F=k[C.id];for(let z in F)h(F[z].object),delete F[z];delete k[C.id]}}}function S(C){for(let L in n){let H=n[L],D=C.isInstancedMesh===!0?C.id:0,k=H[D];if(k!==void 0){for(let F in k){let z=k[F];for(let $ in z)h(z[$].object),delete z[$];delete k[F]}delete H[D],Object.keys(H).length===0&&delete n[L]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function YT(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ZT(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Dn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let S=M===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Un&&M!==Yn&&!S&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:T,samples:b}}function $T(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,y=x*4,v=g.clippingState||null;l.value=v,v=h(p,f,y,d);for(let T=0;T!==y;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,v=d;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Tl=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xr(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:Ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:mn});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=De),new ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vx=256,JT=3,KT=20,uv=256,fv=16,jT=3,QT=new I,tE=new gt,Pa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ba(1,10,null),this._boxMesh=new Ae(new xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=QT}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(tE));let m=new ba(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vx,Gm(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Cr?this._setSize(t.image.length===0?Vx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gx(t,!1,!1),n=Math.log2(t)-JT;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gx(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ps||t.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qx()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wx()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eE(),this._integrationMaterial=nE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fv);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jT)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(uv*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Gx(i,t,e){return new Tl(i,{minFilter:gi,generateMipmaps:t,type:Je,colorSpace:Eo,depthBuffer:e})}function uu(i,t,e){return new ye({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:An,blending:mn,depthTest:!1,depthWrite:!1})}function eE(){return uu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uv}u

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
	`)}function nE(){return uu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fv}},`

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
	`)}function iE(){return uu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${KT}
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
	`)}function Wx(){return uu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qx(){return uu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===dl||d===pl)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Tl(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===dl||d===pl,_=d===ps||d===Cr;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Pa(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Pa(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===dl?f.mapping=ps:d===pl&&(f.mapping=Cr),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function aE(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?Io:Po,v=new y(Math.ceil(x/3)*6,1),T=v.array;if(_!==null){let M=_.array;g=_.version;for(let S=0,R=0;S<x;S+=3){let w=M[S+0],C=M[S+1],L=M[S+2];T[R++]=w,T[R++]=C,T[R++]=C,T[R++]=L,T[R++]=L,T[R++]=w}}else{g=m.version;for(let M=0,S=0;M<x;M+=3){let R=M+0,w=M+1,C=M+2;T[S++]=R,T[S++]=w,T[S++]=w,T[S++]=C,T[S++]=C,T[S++]=R}}v.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function oE(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cE(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*T*4*u),M=new ra(b,v,T,u);M.type=Yn,M.needsUpdate=!0;let S=y*4;for(let w=0;w<u;w++){let C=m[w],L=g[w],H=x[w],D=v*T*4*w;for(let k=0;k<C.count;k++){let F=k*S;d===!0&&(s.fromBufferAttribute(C,k),b[D+F+0]=s.x,b[D+F+1]=s.y,b[D+F+2]=s.z,b[D+F+3]=0),p===!0&&(s.fromBufferAttribute(L,k),b[D+F+4]=s.x,b[D+F+5]=s.y,b[D+F+6]=s.z,b[D+F+7]=0),_===!0&&(s.fromBufferAttribute(H,k),b[D+F+8]=s.x,b[D+F+9]=s.y,b[D+F+10]=s.z,b[D+F+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new tt(v,T)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hE(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var uE={[ol]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[Rr]:"AGX_TONE_MAPPING",[fl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function fE(i,t,e,n,s,r){let a=new Le(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Kt;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let u=new Sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(h,u),d=new Ws(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,y=[],v=!1;this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let M=0;M<y.length;M++){let S=y[M];S.setSize&&S.setSize(T,b)}},this.setEffects=function(T){y=T,v=y.length>0&&y[0].isRenderPass===!0;let b=a.width,M=a.height;y.length>0&&o===null&&(o=new Le(b,M,{type:Je,depthBuffer:!1,stencilBuffer:!1}),l=new Le(b,M,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Oi(b,M),r===!0&&(c.format=ki,c.type=ms)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){let w=y[R];w.setSize&&w.setSize(b,M),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(T,b){if(m||T.toneMapping===wi&&y.length===0)return!1;if(x=b,b!==null){let M=b.width,S=b.height;(a.width!==M||a.height!==S)&&this.setSize(M,S)}return v===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=wi,!0},this.hasRenderPass=function(){return v},this.end=function(T,b){T.toneMapping=g,m=!0;let M=a,S=o;for(let R=0;R<y.length;R++){let w=y[R];w.enabled!==!1&&(w.render(T,S,M,b),w.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,u.defines={},fe.getTransfer(p)===Me&&(u.defines.SRGB_TRANSFER="");let R=uE[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(x),T.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var dv=new $e,pv=new Oi(1,1),mv=new Oo(1),gv=new ra,_v=new aa,xv=new _r,Xx=[],Yx=[],Zx=new Float32Array(16),$x=new Float32Array(9),Jx=new Float32Array(4);function El(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xx[s];if(r===void 0&&(r=new Float32Array(s),Xx[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function d0(i,t){let e=Yx[t];e===void 0&&(e=new Int32Array(t),Yx[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function mE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function gE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function _E(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Jx.set(n),i.uniformMatrix2fv(this.addr,!1,Jx),_n(e,n)}}function xE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;$x.set(n),i.uniformMatrix3fv(this.addr,!1,$x),_n(e,n)}}function vE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Zx.set(n),i.uniformMatrix4fv(this.addr,!1,Zx),_n(e,n)}}function ME(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function SE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function bE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function TE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function EE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function wE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function AE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function p0(i){return i.version===0&&(i.compareFunction=o0,i.needsUpdate=!0),i}function RE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=p0(pv):r=dv,e.setTexture2D(t||r,s)}function CE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_v,s)}function PE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=p0(mv):r=xv,e.setTextureCube(t||r,s)}function IE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gv,s)}function DE(i){switch(i){case 5126:return dE;case 35664:return pE;case 35665:return mE;case 35666:return gE;case 35674:return _E;case 35675:return xE;case 35676:return vE;case 5124:case 35670:return ME;case 35667:case 35671:return yE;case 35668:case 35672:return SE;case 35669:case 35673:return bE;case 5125:return TE;case 36294:return EE;case 36295:return wE;case 36296:return AE;case 35678:case 36198:case 36298:case 36306:case 35682:return RE;case 35679:case 36299:case 36307:return CE;case 35680:case 36300:case 36308:case 36293:return PE;case 36289:case 36303:case 36311:case 36292:return IE}}function LE(i,t){i.uniform1fv(this.addr,t)}function NE(i,t){let e=El(t,this.size,2);i.uniform2fv(this.addr,e)}function UE(i,t){let e=El(t,this.size,3);i.uniform3fv(this.addr,e)}function FE(i,t){let e=El(t,this.size,4);i.uniform4fv(this.addr,e)}function OE(i,t){let e=El(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function BE(i,t){let e=El(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kE(i,t){let e=El(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zE(i,t){i.uniform1iv(this.addr,t)}function HE(i,t){i.uniform2iv(this.addr,t)}function VE(i,t){i.uniform3iv(this.addr,t)}function GE(i,t){i.uniform4iv(this.addr,t)}function WE(i,t){i.uniform1uiv(this.addr,t)}function qE(i,t){i.uniform2uiv(this.addr,t)}function XE(i,t){i.uniform3uiv(this.addr,t)}function YE(i,t){i.uniform4uiv(this.addr,t)}function ZE(i,t,e){let n=this.cache,s=t.length,r=d0(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=p0(pv):a=dv;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $E(i,t,e){let n=this.cache,s=t.length,r=d0(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_v,r[a])}function JE(i,t,e){let n=this.cache,s=t.length,r=d0(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=p0(mv):a=xv;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function KE(i,t,e){let n=this.cache,s=t.length,r=d0(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gv,r[a])}function jE(i){switch(i){case 5126:return LE;case 35664:return NE;case 35665:return UE;case 35666:return FE;case 35674:return OE;case 35675:return BE;case 35676:return kE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return VE;case 35669:case 35673:return GE;case 5125:return WE;case 36294:return qE;case 36295:return XE;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return ZE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return KE}}var Km=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=DE(e.type)}},jm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jE(e.type)}},Qm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$m=/(\w+)(\])?(\[|\.)?/g;function Kx(i,t){i.seq.push(t),i.map[t.id]=t}function QE(i,t,e){let n=i.name,s=n.length;for($m.lastIndex=0;;){let r=$m.exec(n),a=$m.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kx(e,c===void 0?new Km(o,i,t):new jm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Qm(o),Kx(e,u)),e=u}}}var bl=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);QE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function jx(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tw=37297,ew=0;function nw(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qx=new te;function iw(i){fe._getMatrix(Qx,fe.workingColorSpace,i);let t=`mat3( ${Qx.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case wo:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tv(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+nw(i.getShaderSource(t),o)}else return r}function sw(i,t){let e=iw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rw={[ol]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[hl]:"ACESFilmic",[Rr]:"AgX",[fl]:"Neutral",[ul]:"Custom"};function aw(i,t){let e=rw[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var f0=new I;function ow(){fe.getLuminanceCoefficients(f0);let i=f0.x.toFixed(4),t=f0.y.toFixed(4),e=f0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cu).join(`
`)}function cw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hw(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cu(i){return i!==""}function ev(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nv(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function tg(i){return i.replace(uw,fw)}function fw(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tg(e)}var dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(i){return i.replace(dw,pw)}function pw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sv(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mw={[wr]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function gw(i){return mw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _w={[Cr]:"ENVMAP_MODE_REFRACTION"};function xw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_w[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vw={[al]:"ENVMAP_BLENDING_MULTIPLY",[Am]:"ENVMAP_BLENDING_MIX",[Rm]:"ENVMAP_BLENDING_ADD"};function Mw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vw[i.combine]||"ENVMAP_BLENDING_NONE"}function yw(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xw(e),u=Mw(e),f=lw(e),d=cw(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(cu).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(cu).join(`
`),m.length>0&&(m+=`
`)):(_=[sv(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cu).join(`
`),m=[sv(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?le.tonemapping_pars_fragment:"",e.toneMapping!==wi?aw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,sw("linearToOutputTexel",e.outputColorSpace),ow(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cu).join(`
`)),a=tg(a),a=ev(a,e),a=nv(a,e),o=tg(o),o=ev(o,e),o=nv(o,e),a=iv(a),o=iv(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===l0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===l0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+a,y=g+m+o,v=jx(s,s.VERTEX_SHADER,x),T=jx(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(v)||"",H=s.getShaderInfoLog(T)||"",D=C.trim(),k=L.trim(),F=H.trim(),z=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let U=tv(s,v,"vertex"),V=tv(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+U+`
`+V)}else D!==""?Ct("WebGLProgram: Program Info Log:",D):(k===""||F==="")&&($=!1);$&&(w.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:F,prefix:m}})}s.deleteShader(v),s.deleteShader(T),M=new bl(s,p),S=hw(s,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,tw)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ew++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var Sw=0,eg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ng(t),e.set(t,n)),n}},ng=class{constructor(t){this.id=Sw++,this.code=t,this.usedTimes=0}};function bw(i){return i===Xs||i===yl||i===Sl}function Tw(i,t,e,n,s,r){let a=new oa,o=new eg,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,R,w,C,L){let H=w.fog,D=C.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?w.environment:null,F=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=t.get(M.envMap||k,F),$=f[M.type],U=n.precision;M.precision!==null&&(U=n.getMaxPrecision(M.precision),U!==M.precision&&Ct("WebGLProgram.getParameters:",M.precision,"not supported, using",U,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=V!==void 0?V.length:0,ot=0;D.morphAttributes.position!==void 0&&(ot=1),D.morphAttributes.normal!==void 0&&(ot=2),D.morphAttributes.color!==void 0&&(ot=3);let dt,W,ct,pt;if($){let It=Qi[$];dt=It.vertexShader,W=It.fragmentShader}else{dt=M.vertexShader,W=M.fragmentShader;let It=o.getVertexShaderStage(M),Pe=o.getFragmentShaderStage(M);o.update(M,It,Pe),ct=It.id,pt=Pe.id}let Lt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,de=C.isBatchedMesh===!0,Xt=!!M.map,ee=!!M.matcap,kt=!!z,Y=kt&&z.isPMREMTexture===!0,at=!!M.aoMap,rt=!!M.lightMap,Tt=!!M.bumpMap&&M.wireframe===!1,mt=!!M.normalMap,jt=!!M.displacementMap,Ot=!!M.emissiveMap,se=!!M.metalnessMap,he=!!M.roughnessMap,pe=M.anisotropy>0,B=M.clearcoat>0,Ze=M.diffuseRoughness>0,ae=M.dispersion>0,Ee=M.retroreflectivity>0,yt=M.iridescence>0,Ie=M.sheen>0,Wt=M.transmission>0,Jt=pe&&!!M.anisotropyMap,P=B&&!!M.clearcoatMap,E=B&&!!M.clearcoatNormalMap,q=B&&!!M.clearcoatRoughnessMap,ht=Ze&&!!M.diffuseRoughnessMap,it=yt&&!!M.iridescenceMap,xt=yt&&!!M.iridescenceThicknessMap,St=Ie&&!!M.sheenColorMap,K=Ie&&!!M.sheenRoughnessMap,Q=!!M.specularMap,vt=!!M.specularColorMap,N=!!M.specularIntensityMap,et=Wt&&!!M.transmissionMap,j=Wt&&!!M.thicknessMap,Et=!!M.gradientMap,Mt=!!M.alphaMap,bt=M.alphaTest>0,Zt=!!M.alphaHash,ue=!!M.extensions,ft=wi;M.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let $t=Y?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,oe={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:dt,fragmentShader:W,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:U,batching:de,batchingColor:de&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Xt,matcap:ee,envMap:kt,envMapMode:kt&&z.mapping,envMapPMREM:Y,envMapMaxLod:Y?$t.length-1:null,envMapSize:Y?$t[0].width:null,aoMap:at,lightMap:rt,bumpMap:Tt,normalMap:mt,displacementMap:jt,emissiveMap:Ot,normalMapObjectSpace:mt&&M.normalMapType===Nm,normalMapTangentSpace:mt&&M.normalMapType===gs,packedNormalMap:mt&&M.normalMapType===gs&&bw(M.normalMap.format),metalnessMap:se,roughnessMap:he,anisotropy:pe,anisotropyMap:Jt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:Ze,diffuseRoughnessMap:ht,dispersion:ae,retroreflection:Ee,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:xt,sheen:Ie,sheenColorMap:St,sheenRoughnessMap:K,specularMap:Q,specularColorMap:vt,specularIntensityMap:N,transmission:Wt,transmissionMap:et,thicknessMap:j,gradientMap:Et,opaque:M.transparent===!1&&M.blending===wa&&M.alphaToCoverage===!1,alphaMap:Mt,alphaTest:bt,alphaHash:Zt,combine:M.combine,mapUv:Xt&&d(M.map.channel),aoMapUv:at&&d(M.aoMap.channel),lightMapUv:rt&&d(M.lightMap.channel),bumpMapUv:Tt&&d(M.bumpMap.channel),normalMapUv:mt&&d(M.normalMap.channel),displacementMapUv:jt&&d(M.displacementMap.channel),emissiveMapUv:Ot&&d(M.emissiveMap.channel),metalnessMapUv:se&&d(M.metalnessMap.channel),roughnessMapUv:he&&d(M.roughnessMap.channel),anisotropyMapUv:Jt&&d(M.anisotropyMap.channel),clearcoatMapUv:P&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(M.sheenRoughnessMap.channel),specularMapUv:Q&&d(M.specularMap.channel),specularColorMapUv:vt&&d(M.specularColorMap.channel),specularIntensityMapUv:N&&d(M.specularIntensityMap.channel),transmissionMapUv:et&&d(M.transmissionMap.channel),thicknessMapUv:j&&d(M.thicknessMap.channel),alphaMapUv:Mt&&d(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||pe),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Xt||Mt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&mt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Xt&&M.map.isVideoTexture===!0&&fe.getTransfer(M.map.colorSpace)===Me,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&fe.getTransfer(M.emissiveMap.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zn,flipSided:M.side===An,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function _(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(S,M),g(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function g(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function x(M){let S=f[M.type],R;if(S){let w=Qi[S];R=Jn.clone(w.uniforms)}else R=M.uniforms;return R}function y(M,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new yw(i,S,M,s),c.push(R),h.set(S,R)),R}function v(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){o.remove(M)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:b}}function Ew(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ww(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function av(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,m,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,d,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let y=o(f,d,p,_,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(f,d,p,_,m,g){let x=o(f,d,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||ww),n.length>1&&n.sort(d||rv),s.length>1&&s.sort(d||rv)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Aw(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new av,i.set(n,[a])):s>=r.length?(a=new av,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new gt};break;case"SpotLight":e={position:new I,direction:new I,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Cw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pw=0;function Iw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dw(i){let t=new Rw,e=Cw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Yt,a=new Yt;function o(c){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,x=0,y=0,v=0,T=0,b=0,M=0,S=0,R=0,w=0;c.sort(Iw);for(let L=0,H=c.length;L<H;L++){let D=c[L],k=D.color,F=D.intensity,z=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*F,u+=k.g*F,f+=k.b*F;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],F);w++}else if(D.isSunLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,G=e.get(D);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=$;let ot=V.getViewportCount();for(let dt=0;dt<ot;dt++)n.sunShadowMatrix[_+dt]=V.getMatrix(dt),n.sunShadowCascade[_+dt]=V._cascadeData[dt];_+=ot,p++}n.sun[d]=U,d++}else if(D.isDirectionalLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,G=e.get(D);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=U,m++}else if(D.isSpotLight){let U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(k).multiplyScalar(F),U.distance=z,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[x]=U;let V=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[x]=V.matrix,D.castShadow){let G=e.get(D);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=$,M++}x++}else if(D.isRectAreaLight){let U=t.get(D);U.color.copy(k).multiplyScalar(F),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=U,y++}else if(D.isPointLight){let U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){let V=D.shadow,G=e.get(D);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=U,g++}else if(D.isHemisphereLight){let U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(F),U.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[v]=U,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==S||C.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=S,C.numLightProbes=w,n.version=Pw++)}function l(c,h){let u=0,f=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let v=c[x];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ov(i){let t=new Dw(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lw(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ov(i),t.set(s,[o])):r>=a.length?(o=new ov(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uw=`uniform sampler2D shadow_pass;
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
}`,Fw=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Ow=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],lv=new Yt,lu=new I,Jm=new I;function Bw(i,t,e){let n=new hs,s=new tt,r=new tt,a=new xe,o=new Zo,l=new $o,c={},h=e.maxTextureSize,u={[qs]:An,[An]:qs,[Zn]:Zn},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Nw,fragmentShader:Uw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Kt;p.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(b,M,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===fm&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(mn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let H=g!==this.type;H&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=b.length;D<k;D++){let F=b[D],z=F.shadow;if(z===void 0){Ct("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=U,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ea){if(F.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Le(s.x,s.y,{format:Xs,type:Je,minFilter:De,magFilter:De,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new Oi(s.x,s.y,Yn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=cs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe}else F.isPointLight?(z.map=new Tl(s.x),z.map.depthTexture=new Oo(s.x,Ai)):(z.map=new Le(s.x,s.y),z.map.depthTexture=new Oi(s.x,s.y,Ai)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=cs,this.type===wr?(z.map.depthTexture.compareFunction=U?a0:r0,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,S);let G=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ot=0;ot<V;ot++){let dt=z.getCamera(ot);if(F.isPointLight){let W=z.camera,ct=z.matrix,pt=F.distance||W.far;pt!==W.far&&(W.far=pt,W.updateProjectionMatrix()),lu.setFromMatrixPosition(F.matrixWorld),W.position.copy(lu),Jm.copy(W.position),Jm.add(Fw[ot]),W.up.copy(Ow[ot]),W.lookAt(Jm),W.updateMatrixWorld(),ct.makeTranslation(-lu.x,-lu.y,-lu.z),lv.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(lv,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(z.map),i.clear());let W=z.getViewport(ot);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(a)}n=z.getFrustum(ot),v(M,S,dt,F,G,this.type)}z.isPointLightShadow!==!0&&this.type===Ea&&x(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,w,C)};function x(b,M){let S=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Le(s.x,s.y,{format:Xs,type:Je}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,S,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,S,d,_,null)}function y(b,M,S,R){let w=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=S.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let L=w.uuid,H=M.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let k=D[H];k===void 0&&(k=w.clone(),D[H]=k,M.addEventListener("dispose",T)),w=k}if(w.visible=M.visible,w.wireframe=M.wireframe,R===Ea?w.side=M.shadowSide!==null?M.shadowSide:M.side:w.side=M.shadowSide!==null?M.shadowSide:u[M.side],w.alphaMap=M.alphaMap,w.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,w.map=M.map,w.clipShadows=M.clipShadows,w.clippingPlanes=M.clippingPlanes,w.clipIntersection=M.clipIntersection,w.displacementMap=M.displacementMap,w.displacementScale=M.displacementScale,w.displacementBias=M.displacementBias,w.wireframeLinewidth=M.wireframeLinewidth,w.linewidth=M.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=S}return w}function v(b,M,S,R,w,C){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Ea)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let D=t.update(b),k=b.material;if(Array.isArray(k)){let F=D.groups;for(let z=0,$=F.length;z<$;z++){let U=F[z],V=k[U.materialIndex];if(V&&V.visible){let G=y(b,V,R,C);b.onBeforeShadow(i,b,M,S,D,G,U),i.renderBufferDirect(S,null,D,G,b,U),b.onAfterShadow(i,b,M,S,D,G,U)}}}else if(k.visible){let F=y(b,k,R,C);b.onBeforeShadow(i,b,M,S,D,F,null),i.renderBufferDirect(S,null,D,F,b,null),b.onAfterShadow(i,b,M,S,D,F,null)}}let H=b.children;for(let D=0,k=H.length;D<k;D++)v(H[D],M,S,R,w,C)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let R=c[S],w=b.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function kw(i,t){function e(){let N=!1,et=new xe,j=null,Et=new xe(0,0,0,0);return{setMask:function(Mt){j!==Mt&&!N&&(i.colorMask(Mt,Mt,Mt,Mt),j=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,bt,Zt,ue,ft){ft===!0&&(Mt*=ue,bt*=ue,Zt*=ue),et.set(Mt,bt,Zt,ue),Et.equals(et)===!1&&(i.clearColor(Mt,bt,Zt,ue),Et.copy(et))},reset:function(){N=!1,j=null,Et.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,j=null,Et=null,Mt=null;return{setReversed:function(bt){if(et!==bt){let Zt=t.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),et=bt;let ue=Mt;Mt=null,this.setClear(ue)}},getReversed:function(){return et},setTest:function(bt){bt?_t(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(bt){j!==bt&&!N&&(i.depthMask(bt),j=bt)},setFunc:function(bt){if(et&&(bt=Px[bt]),Et!==bt){switch(bt){case dc:i.depthFunc(i.NEVER);break;case pc:i.depthFunc(i.ALWAYS);break;case mc:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case gc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=bt}},setLocked:function(bt){N=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,et&&(bt=1-bt),i.clearDepth(bt))},reset:function(){N=!1,j=null,Et=null,Mt=null,et=!1}}}function s(){let N=!1,et=null,j=null,Et=null,Mt=null,bt=null,Zt=null,ue=null,ft=null;return{setTest:function($t){N||($t?_t(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function($t){et!==$t&&!N&&(i.stencilMask($t),et=$t)},setFunc:function($t,oe,It){(j!==$t||Et!==oe||Mt!==It)&&(i.stencilFunc($t,oe,It),j=$t,Et=oe,Mt=It)},setOp:function($t,oe,It){(bt!==$t||Zt!==oe||ue!==It)&&(i.stencilOp($t,oe,It),bt=$t,Zt=oe,ue=It)},setLocked:function($t){N=$t},setClear:function($t){ft!==$t&&(i.clearStencil($t),ft=$t)},reset:function(){N=!1,et=null,j=null,Et=null,Mt=null,bt=null,Zt=null,ue=null,ft=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,v=null,T=null,b=null,M=null,S=new gt(0,0,0),R=0,w=!1,C=null,L=null,H=null,D=null,k=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=$>=1):U.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=$>=2);let V=null,G={},ot=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),W=new xe().fromArray(ot),ct=new xe().fromArray(dt);function pt(N,et,j,Et){let Mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(N,bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<j;Zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(et+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return bt}let Lt={};Lt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(ia),Tt(!1),mt(Xd),_t(i.CULL_FACE),at(mn);function _t(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ft(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function de(N,et){return f[N]!==et?(i.bindFramebuffer(N,et),f[N]=et,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=et),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Xt(N,et){let j=p,Et=!1;if(N){j=d.get(et),j===void 0&&(j=[],d.set(et,j));let Mt=N.textures;if(j.length!==Mt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Zt=Mt.length;bt<Zt;bt++)j[bt]=i.COLOR_ATTACHMENT0+bt;j.length=Mt.length,Et=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Et=!0);Et&&i.drawBuffers(j)}function ee(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let kt={[Ei]:i.FUNC_ADD,[dm]:i.FUNC_SUBTRACT,[pm]:i.FUNC_REVERSE_SUBTRACT};kt[mm]=i.MIN,kt[gm]=i.MAX;let Y={[Ar]:i.ZERO,[_m]:i.ONE,[xm]:i.SRC_COLOR,[$d]:i.SRC_ALPHA,[Sm]:i.SRC_ALPHA_SATURATE,[rl]:i.DST_COLOR,[sl]:i.DST_ALPHA,[vm]:i.ONE_MINUS_SRC_COLOR,[Jd]:i.ONE_MINUS_SRC_ALPHA,[ym]:i.ONE_MINUS_DST_COLOR,[Mm]:i.ONE_MINUS_DST_ALPHA,[bm]:i.CONSTANT_COLOR,[Tm]:i.ONE_MINUS_CONSTANT_COLOR,[Em]:i.CONSTANT_ALPHA,[wm]:i.ONE_MINUS_CONSTANT_ALPHA};function at(N,et,j,Et,Mt,bt,Zt,ue,ft,$t){if(N===mn){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),N!==Sh){if(N!==g||$t!==w){if((x!==Ei||T!==Ei)&&(i.blendEquation(i.FUNC_ADD),x=Ei,T=Ei),$t)switch(N){case wa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFunc(i.ONE,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",N);break}else switch(N){case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yd:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zd:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",N);break}y=null,v=null,b=null,M=null,S.set(0,0,0),R=0,g=N,w=$t}return}Mt=Mt||et,bt=bt||j,Zt=Zt||Et,(et!==x||Mt!==T)&&(i.blendEquationSeparate(kt[et],kt[Mt]),x=et,T=Mt),(j!==y||Et!==v||bt!==b||Zt!==M)&&(i.blendFuncSeparate(Y[j],Y[Et],Y[bt],Y[Zt]),y=j,v=Et,b=bt,M=Zt),(ue.equals(S)===!1||ft!==R)&&(i.blendColor(ue.r,ue.g,ue.b,ft),S.copy(ue),R=ft),g=N,w=!1}function rt(N,et){N.side===Zn?Ft(i.CULL_FACE):_t(i.CULL_FACE);let j=N.side===An;et&&(j=!j),Tt(j),N.blending===wa&&N.transparent===!1?at(mn):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Et=N.stencilWrite;o.setTest(Et),Et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function mt(N){N!==hm?(_t(i.CULL_FACE),N!==L&&(N===Xd?i.cullFace(i.BACK):N===um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),L=N}function jt(N){N!==H&&(z&&i.lineWidth(N),H=N)}function Ot(N,et,j){N?(_t(i.POLYGON_OFFSET_FILL),(D!==et||k!==j)&&(D=et,k=j,a.getReversed()&&(et=-et,j=-j),i.polygonOffset(et,j))):Ft(i.POLYGON_OFFSET_FILL)}function se(N){N?_t(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function he(N){N===void 0&&(N=i.TEXTURE0+F-1),V!==N&&(i.activeTexture(N),V=N)}function pe(N,et,j){j===void 0&&(V===null?j=i.TEXTURE0+F-1:j=V);let Et=G[j];Et===void 0&&(Et={type:void 0,texture:void 0},G[j]=Et),(Et.type!==N||Et.texture!==et)&&(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(N,et||Lt[N]),Et.type=N,Et.texture=et)}function B(){let N=G[V];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function yt(){try{i.texSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function Jt(){try{i.texStorage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){qt("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){qt("WebGLState:",N)}}function ht(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function it(N,et){u[N]!==et&&(i.pixelStorei(N,et),u[N]=et)}function xt(N){W.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function St(N){ct.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ct.copy(N))}function K(N,et){let j=c.get(et);j===void 0&&(j=new WeakMap,c.set(et,j));let Et=j.get(N);Et===void 0&&(Et=i.getUniformBlockIndex(et,N.name),i.uniformBlockBinding(et,Et,Et),j.set(N,Et))}function Q(N,et,j){let Mt=c.get(et).get(N);l[Mt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,j),l[Mt]=j)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,G={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,x=null,y=null,v=null,T=null,b=null,M=null,S=new gt(0,0,0),R=0,w=!1,C=null,L=null,H=null,D=null,k=null,W.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ft,bindFramebuffer:de,drawBuffers:Xt,useProgram:ee,setBlending:at,setMaterial:rt,setFlipSided:Tt,setCullFace:mt,setLineWidth:jt,setPolygonOffset:Ot,setScissorTest:se,activeTexture:he,bindTexture:pe,unbindTexture:B,compressedTexImage2D:Ze,compressedTexImage3D:ae,texImage2D:E,texImage3D:q,pixelStorei:it,getParameter:ht,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Jt,texStorage3D:P,texSubImage2D:Ee,texSubImage3D:yt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Wt,scissor:xt,viewport:St,reset:vt}}function zw(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Ao("canvas")}function x(P,E,q){let ht=1,it=Jt(P);if((it.width>q||it.height>q)&&(ht=q/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(ht*it.width),St=Math.floor(ht*it.height);f===void 0&&(f=g(xt,St));let K=E?g(xt,St):f;return K.width=xt,K.height=St,K.getContext("2d").drawImage(P,0,0,xt,St),Ct("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+xt+"x"+St+")."),K}else return"data"in P&&Ct("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function y(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,E,q,ht,it,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(q===i.FLOAT&&(K=i.R32F),q===i.HALF_FLOAT&&(K=i.R16F),q===i.UNSIGNED_BYTE&&(K=i.R8),q===i.UNSIGNED_SHORT&&St&&(K=St.R16_EXT),q===i.SHORT&&St&&(K=St.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.R8UI),q===i.UNSIGNED_SHORT&&(K=i.R16UI),q===i.UNSIGNED_INT&&(K=i.R32UI),q===i.BYTE&&(K=i.R8I),q===i.SHORT&&(K=i.R16I),q===i.INT&&(K=i.R32I)),E===i.RG&&(q===i.FLOAT&&(K=i.RG32F),q===i.HALF_FLOAT&&(K=i.RG16F),q===i.UNSIGNED_BYTE&&(K=i.RG8),q===i.UNSIGNED_SHORT&&St&&(K=St.RG16_EXT),q===i.SHORT&&St&&(K=St.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RG8UI),q===i.UNSIGNED_SHORT&&(K=i.RG16UI),q===i.UNSIGNED_INT&&(K=i.RG32UI),q===i.BYTE&&(K=i.RG8I),q===i.SHORT&&(K=i.RG16I),q===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RGB8UI),q===i.UNSIGNED_SHORT&&(K=i.RGB16UI),q===i.UNSIGNED_INT&&(K=i.RGB32UI),q===i.BYTE&&(K=i.RGB8I),q===i.SHORT&&(K=i.RGB16I),q===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),q===i.UNSIGNED_INT&&(K=i.RGBA32UI),q===i.BYTE&&(K=i.RGBA8I),q===i.SHORT&&(K=i.RGBA16I),q===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&St&&(K=St.RGB16_EXT),q===i.SHORT&&St&&(K=St.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let Q=xt?wo:fe.getTransfer(it);q===i.FLOAT&&(K=i.RGBA32F),q===i.HALF_FLOAT&&(K=i.RGBA16F),q===i.UNSIGNED_BYTE&&(K=Q===Me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&St&&(K=St.RGBA16_EXT),q===i.SHORT&&St&&(K=St.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(P,E){let q;return P?E===null||E===Ai||E===ms?q=i.DEPTH24_STENCIL8:E===Yn?q=i.DEPTH32F_STENCIL8:E===Ra&&(q=i.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===ms?q=i.DEPTH_COMPONENT24:E===Yn?q=i.DEPTH_COMPONENT32F:E===Ra&&(q=i.DEPTH_COMPONENT16),q}function S(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==De?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),_.register(P,E,E)}function w(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function C(P){H(P.target)}function L(P){D(P.target)}function H(P){P.removeEventListener("dispose",C),w(P),F(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",L),w(P),$(P)}function k(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):H(E))}p.clear(),u.clear()}function F(P){let E=n.get(P);if(E.__webglInit===void 0)return;let q=P.source,ht=d.get(q);if(ht){let it=ht[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(P),Object.keys(ht).length===0&&d.delete(q)}n.remove(P)}function z(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let q=P.source,ht=d.get(q);delete ht[E.__cacheKey],a.memory.textures--}function $(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&H(q),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let xt=0;xt<E.__webglFramebuffer[it].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[it][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ht=P.textures;for(let it=0,xt=ht.length;it<xt;it++){let St=n.get(ht[it]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ht[it])}n.remove(P)}let U=0;function V(){U=0}function G(){return U}function ot(P){U=P}function dt(){let P=U;return P>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function W(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ct(P,E){let q=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let ht=P.image;if(ht===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function pt(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){rt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Lt(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){rt(q,P,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function _t(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Tt(q,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let Ft={[En]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},de={[qe]:i.NEAREST,[Kd]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Xt={[Fm]:i.NEVER,[o0]:i.ALWAYS,[Om]:i.LESS,[r0]:i.LEQUAL,[Bm]:i.EQUAL,[a0]:i.GEQUAL,[km]:i.GREATER,[zm]:i.NOTEQUAL};function ee(P,E){if(E.type===Yn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===De||E.magFilter===ml||E.magFilter===Aa||E.magFilter===gi||E.minFilter===De||E.minFilter===ml||E.minFilter===Aa||E.minFilter===gi)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,de[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,de[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Xt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Aa&&E.minFilter!==gi||E.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function kt(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),R(E));let ht=E.source,it=d.get(ht);it===void 0&&(it={},d.set(ht,it));let xt=W(E);if(xt!==P.__cacheKey){it[xt]===void 0&&(it[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),it[xt].usedTimes++;let St=it[P.__cacheKey];St!==void 0&&(it[P.__cacheKey].usedTimes--,St.usedTimes===0&&z(E)),P.__cacheKey=xt,P.__webglTexture=it[xt].texture}return q}function Y(P,E,q){return Math.floor(Math.floor(P/q)/E)}function at(P,E,q,ht){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,ht,E.data);else{xt.sort((N,et)=>N.start-et.start);let St=0;for(let N=1;N<xt.length;N++){let et=xt[St],j=xt[N],Et=et.start+et.count,Mt=Y(j.start,E.width,4),bt=Y(et.start,E.width,4);j.start<=Et+1&&Mt===bt&&Y(j.start+j.count-1,E.width,4)===Mt?et.count=Math.max(et.count,j.start+j.count-et.start):(++St,xt[St]=j)}xt.length=St+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,et=xt.length;N<et;N++){let j=xt[N],Et=Math.floor(j.start/4),Mt=Math.ceil(j.count/4),bt=Et%E.width,Zt=Math.floor(Et/E.width),ue=Mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,bt,Zt,ue,ft,q,ht,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function rt(P,E,q){let ht=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=i.TEXTURE_3D);let it=kt(P,E),xt=E.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+q);let St=n.get(xt);if(xt.version!==St.__version||it===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=fe.getPrimaries(fe.workingColorSpace),$t=E.colorSpace===_s?null:fe.getPrimaries(E.colorSpace),oe=E.colorSpace===_s||ft===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=x(E.image,!1,s.maxTextureSize);Q=Wt(E,Q);let vt=r.convert(E.format,E.colorSpace),N=r.convert(E.type),et=b(E.internalFormat,vt,N,E.normalized,E.colorSpace,E.isVideoTexture);ee(ht,E);let j,Et=E.mipmaps,Mt=E.isVideoTexture!==!0,bt=St.__version===void 0||it===!0,Zt=xt.dataReady,ue=S(E,Q);if(E.isDepthTexture)et=M(E.format===ki,E.type),bt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,et,Q.width,Q.height,0,vt,N,null));else if(E.isDataTexture)if(Et.length>0){Mt&&bt&&e.texStorage2D(i.TEXTURE_2D,ue,et,Et[0].width,Et[0].height);for(let ft=0,$t=Et.length;ft<$t;ft++)j=Et[ft],Mt?Zt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,vt,N,j.data):e.texImage2D(i.TEXTURE_2D,ft,et,j.width,j.height,0,vt,N,j.data);E.generateMipmaps=!1}else Mt?(bt&&e.texStorage2D(i.TEXTURE_2D,ue,et,Q.width,Q.height),Zt&&at(E,Q,vt,N)):e.texImage2D(i.TEXTURE_2D,0,et,Q.width,Q.height,0,vt,N,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Mt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,et,Et[0].width,Et[0].height,Q.depth);for(let ft=0,$t=Et.length;ft<$t;ft++)if(j=Et[ft],E.format!==Dn)if(vt!==null)if(Mt){if(Zt)if(E.layerUpdates.size>0){let oe=h0(j.width,j.height,E.format,E.type);for(let It of E.layerUpdates){let Pe=j.data.subarray(It*oe/j.data.BYTES_PER_ELEMENT,(It+1)*oe/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,It,j.width,j.height,1,vt,Pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,Q.depth,vt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,et,j.width,j.height,Q.depth,0,j.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,Q.depth,vt,N,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,et,j.width,j.height,Q.depth,0,vt,N,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Mt&&bt&&e.texStorage2D(i.TEXTURE_2D,ue,et,Et[0].width,Et[0].height);for(let ft=0,$t=Et.length;ft<$t;ft++)j=Et[ft],E.format!==Dn?vt!==null?Mt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,et,j.width,j.height,0,j.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Zt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,j.width,j.height,vt,N,j.data):e.texImage2D(i.TEXTURE_2D,ft,et,j.width,j.height,0,vt,N,j.data)}else if(E.isDataArrayTexture)if(Mt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ue,et,Q.width,Q.height,Q.depth),Zt)if(E.layerUpdates.size>0){let ft=h0(Q.width,Q.height,E.format,E.type);for(let $t of E.layerUpdates){let oe=Q.data.subarray($t*ft/Q.data.BYTES_PER_ELEMENT,($t+1)*ft/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,vt,N,oe)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,vt,N,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,vt,N,Q.data);else if(E.isData3DTexture)Mt?(bt&&e.texStorage3D(i.TEXTURE_3D,ue,et,Q.width,Q.height,Q.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,vt,N,Q.data)):e.texImage3D(i.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,vt,N,Q.data);else if(E.isFramebufferTexture){if(bt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ue,et,Q.width,Q.height);else{let ft=Q.width,$t=Q.height;for(let oe=0;oe<ue;oe++)e.texImage2D(i.TEXTURE_2D,oe,et,ft,$t,0,vt,N,null),ft>>=1,$t>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ft=i.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),Q.parentNode!==ft){ft.appendChild(Q),u.add(E),ft.onpaint=$t=>{let oe=$t.changedElements;for(let It of u)oe.includes(It.image)&&(It.needsUpdate=!0)},ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let oe=i.RGBA,It=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,It,Pe,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Mt&&bt){let ft=Jt(Et[0]);e.texStorage2D(i.TEXTURE_2D,ue,et,ft.width,ft.height)}for(let ft=0,$t=Et.length;ft<$t;ft++)j=Et[ft],Mt?Zt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt,N,j):e.texImage2D(i.TEXTURE_2D,ft,et,vt,N,j);E.generateMipmaps=!1}else if(Mt){if(bt){let ft=Jt(Q);e.texStorage2D(i.TEXTURE_2D,ue,et,ft.width,ft.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,N,Q)}else e.texImage2D(i.TEXTURE_2D,0,et,vt,N,Q);y(E)&&E.mipmapsAutoUpdate===!0&&v(ht),St.__version=xt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Tt(P,E,q){if(E.image.length!==6)return;let ht=kt(P,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let xt=n.get(it);if(it.version!==xt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let St=fe.getPrimaries(fe.workingColorSpace),K=E.colorSpace===_s?null:fe.getPrimaries(E.colorSpace),Q=E.colorSpace===_s||St===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,et=[];for(let It=0;It<6;It++)!vt&&!N?et[It]=x(E.image[It],!0,s.maxCubemapSize):et[It]=N?E.image[It].image:E.image[It],et[It]=Wt(E,et[It]);let j=et[0],Et=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),bt=b(E.internalFormat,Et,Mt,E.normalized,E.colorSpace),Zt=E.isVideoTexture!==!0,ue=xt.__version===void 0||ht===!0,ft=it.dataReady,$t=S(E,j);ee(i.TEXTURE_CUBE_MAP,E);let oe;if(E.isDepthTexture){if(bt=M(E.format===ki,E.type),ue)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,j.width,j.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,j.width,j.height,0,Et,Mt,null)}else if(vt){Zt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,bt,j.width,j.height);for(let It=0;It<6;It++){oe=et[It].mipmaps;for(let Pe=0;Pe<oe.length;Pe++){let Mn=oe[Pe];E.format!==Dn?Et!==null?Zt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe,0,0,Mn.width,Mn.height,Et,Mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe,bt,Mn.width,Mn.height,0,Mn.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe,0,0,Mn.width,Mn.height,Et,Mt,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe,bt,Mn.width,Mn.height,0,Et,Mt,Mn.data)}}}else{if(oe=E.mipmaps,Zt&&ue){oe.length>0&&$t++;let It=Jt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,bt,It.width,It.height)}for(let It=0;It<6;It++)if(N){Zt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,et[It].width,et[It].height,Et,Mt,et[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,et[It].width,et[It].height,0,Et,Mt,et[It].data);for(let Pe=0;Pe<oe.length;Pe++){let ir=oe[Pe].image[It].image;Zt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe+1,0,0,ir.width,ir.height,Et,Mt,ir.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe+1,bt,ir.width,ir.height,0,Et,Mt,ir.data)}}else{Zt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Et,Mt,et[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,bt,Et,Mt,et[It]);for(let Pe=0;Pe<oe.length;Pe++){let Mn=oe[Pe];Zt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe+1,0,0,Et,Mt,Mn.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,Pe+1,bt,Et,Mt,Mn.image[It])}}}y(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xt.__version=it.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function mt(P,E,q,ht,it,xt){let St=r.convert(q.format,q.colorSpace),K=r.convert(q.type),Q=b(q.internalFormat,St,K,q.normalized,q.colorSpace),vt=n.get(E),N=n.get(q);if(N.__renderTarget=E,!vt.__hasExternalTextures){let et=Math.max(1,E.width>>xt),j=Math.max(1,E.height>>xt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,xt,Q,et,j,E.depth,0,St,K,null):e.texImage2D(it,xt,Q,et,j,0,St,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),yt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,it,N.__webglTexture,0,Ee(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,it,N.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ht=E.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,xt=M(E.stencilBuffer,it),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(E),xt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let ht=E.textures;for(let it=0;it<ht.length;it++){let xt=ht[it],St=r.convert(xt.format,xt.colorSpace),K=r.convert(xt.type),Q=b(xt.internalFormat,St,K,xt.normalized,xt.colorSpace);yt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(E),Q,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(P,E,q){let ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let xt=ht?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),ht?_t(E.depthTexture,0):ct(E.depthTexture,0);let St=it.__webglTexture,K=Ee(E),Q=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,vt=E.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===cs)yt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,St,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,St,0);else if(E.depthTexture.format===ki)yt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,Q,St,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,vt,Q,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(P){let E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ht}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ht=0;ht<6;ht++)Ot(E.__webglFramebuffer[ht],P,ht);else P.texture.mipmaps.length>0?Ot(E.__webglFramebuffer[0],P,0):Ot(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=i.createRenderbuffer(),jt(E.__webglDepthbuffer[ht],P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),jt(E.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(P,E,q){let ht=n.get(P);E!==void 0&&mt(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&se(P)}function pe(P){let E=P.texture,q=n.get(P),ht=n.get(E);P.addEventListener("dispose",L),R(P);let it=P.textures,xt=P.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=E.version,a.memory.textures++),xt){q.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){q.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)q.__webglFramebuffer[K][Q]=i.createFramebuffer()}else q.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)q.__webglFramebuffer[K]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(St)for(let K=0,Q=it.length;K<Q;K++){let vt=n.get(it[K]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&yt(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let K=0;K<it.length;K++){let Q=it[K];q.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[K]);let vt=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),et=b(Q.internalFormat,vt,N,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),j=Ee(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,q.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ee(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)mt(q.__webglFramebuffer[K][Q],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else mt(q.__webglFramebuffer[K],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let K=0,Q=it.length;K<Q;K++){let vt=it[K],N=n.get(vt),et=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,N.__webglTexture),ee(et,vt),mt(q.__webglFramebuffer,P,vt,i.COLOR_ATTACHMENT0+K,et,0),y(vt)&&v(et)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,ht.__webglTexture),ee(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)mt(q.__webglFramebuffer[Q],P,E,i.COLOR_ATTACHMENT0,K,Q);else mt(q.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,K,0);y(E)?v(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&se(P)}function B(P){let E=P.textures;for(let q=0,ht=E.length;q<ht;q++){let it=E[q];if(y(it)&&it.mipmapsAutoUpdate===!0){let xt=T(P),St=n.get(it).__webglTexture;e.bindTexture(xt,St),v(xt),e.unbindTexture()}}}let Ze=[];function ae(P){if(P.samples>0){if(yt(P)===!1){let E=P.textures,q=P.width,ht=P.height,it=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),K=E.length>1;if(K)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let N=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,ht,0,0,q,ht,it,i.NEAREST),l===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ze.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let N=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ee(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Wt(P,E){let q=P.colorSpace,ht=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Eo&&q!==_s&&(fe.getTransfer(q)===Me?(ht!==Dn||it!==Un)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",q)),E}function Jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=V,this.getTextureUnits=G,this.setTextureUnits=ot,this.setTexture2D=ct,this.setTexture2DArray=pt,this.setTexture3D=Lt,this.setTextureCube=_t,this.rebindTextures=he,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=yt,this.dispose=k}function vv(i,t){function e(n,s=_s){let r,a=fe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===t0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===e0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return i.BYTE;if(n===Qd)return i.SHORT;if(n===Ra)return i.UNSIGNED_SHORT;if(n===Th)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Je)return i.HALF_FLOAT;if(n===n0)return i.ALPHA;if(n===i0)return i.RGB;if(n===Dn)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===Ah)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Rh)return i.RG_INTEGER;if(n===Ch)return i.RGBA_INTEGER;if(n===_l||n===xl||n===vl||n===Ml)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ph||n===Ih||n===Dh||n===Lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===yl||n===kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nh||n===Uh)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oh)return r.COMPRESSED_R11_EAC;if(n===Bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return r.COMPRESSED_RG11_EAC;if(n===kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zh||n===Hh||n===Vh||n===Gh||n===Wh||n===qh||n===Xh||n===Yh||n===Zh||n===$h||n===Jh||n===Kh||n===jh||n===Qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$h)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tu||n===eu||n===nu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tu)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===su||n===Sl||n===ru)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vw=`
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

}`,ig=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:Hw,fragmentShader:Vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sg=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new ig,g={},x=e.getContextAttributes(),y=null,v=null,T=[],b=[],M=new tt,S=null,R=null,w=new sn;w.viewport=new xe;let C=new sn;C.viewport=new xe;let L=[w,C],H=new _h,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ct=T[W];return ct===void 0&&(ct=new la,T[W]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(W){let ct=T[W];return ct===void 0&&(ct=new la,T[W]=ct),ct.getGripSpace()},this.getHand=function(W){let ct=T[W];return ct===void 0&&(ct=new la,T[W]=ct),ct.getHandSpace()};function F(W){let ct=b.indexOf(W.inputSource);if(ct===-1)return;let pt=T[ct];pt!==void 0&&(pt.update(W.inputSource,W.frame,c||a),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let W=0;W<T.length;W++){let ct=b[W];ct!==null&&(b[W]=null,T[W].disconnect(ct))}D=null,k=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Lt=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=x.stencil?ki:cs,Lt=x.stencil?ms:Ai);let Ft={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Le(f.textureWidth,f.textureHeight,{format:Dn,type:Un,depthTexture:new Oi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Le(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(W){for(let ct=0;ct<W.removed.length;ct++){let pt=W.removed[ct],Lt=b.indexOf(pt);Lt>=0&&(b[Lt]=null,T[Lt].disconnect(pt))}for(let ct=0;ct<W.added.length;ct++){let pt=W.added[ct],Lt=b.indexOf(pt);if(Lt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=b.length){b.push(pt),Lt=Ft;break}else if(b[Ft]===null){b[Ft]=pt,Lt=Ft;break}if(Lt===-1)break}let _t=T[Lt];_t&&_t.connect(pt)}}function U(W,ct){ct===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ct.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ct=W.near,pt=W.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),H.near=C.near=w.near=ct,H.far=C.far=w.far=pt,(D!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,k=H.far),H.layers.mask=W.layers.mask|6,w.layers.mask=H.layers.mask&-5,C.layers.mask=H.layers.mask&-3;let Lt=W.parent,_t=H.cameras;U(H,Lt);for(let Ft=0;Ft<_t.length;Ft++)U(_t[Ft],Lt);H.projectionMatrix.copy(w.projectionMatrix),H.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),V(W,H,Lt)};function V(W,ct,pt){pt===null?W.matrix.copy(ct.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ct.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ct.projectionMatrix),W.projectionMatrixInverse.copy(ct.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=sa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(W){return g[W]};let G=null;function ot(W,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;pt.length!==H.cameras.length&&(H.cameras.length=0,Lt=!0);for(let Xt=0;Xt<pt.length;Xt++){let ee=pt[Xt],kt=null;if(d!==null)kt=d.getViewport(ee);else{let at=u.getViewSubImage(f,ee);kt=at.viewport,Xt===0&&(t.setRenderTargetTextures(v,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(v))}let Y=L[Xt];Y===void 0&&(Y=new sn,Y.layers.enable(Xt),Y.viewport=new xe,L[Xt]=Y),Y.matrix.fromArray(ee.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(ee.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(kt.x,kt.y,kt.width,kt.height),Xt===0&&(H.matrix.copy(Y.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Lt===!0&&H.cameras.push(Y)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Xt=u.getDepthInformation(pt[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Xt=0;Xt<pt.length;Xt++){let ee=pt[Xt].camera;if(ee){let kt=g[ee];kt||(kt=new Bo,g[ee]=kt);let Y=u.getCameraImage(ee);kt.sourceTexture=Y}}}}for(let pt=0;pt<T.length;pt++){let Lt=b[pt],_t=T[pt];Lt!==null&&_t!==void 0&&_t.update(Lt,ct,c||a)}G&&G(W,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let dt=new cv;dt.setAnimationLoop(ot),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}},Gw=new Yt,Mv=new te;Mv.set(-1,0,0,0,1,0,0,0,1);function Ww(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Gw.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qw(i,t,e,n){let s={},r={};function a(x,y){let v=y.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,y){let v=s[x.id];v===void 0&&(p(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(x,T);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let y=i.createBuffer(),v=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){let y=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,M=v.length;b<M;b++){let S=v[b];if(Array.isArray(S))for(let R=0,w=S.length;R<w;R++)h(S[R],b,R,T);else h(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,v,T){if(f(x,y,v,T)===!0){let b=x.__offset,M=x.value;if(Array.isArray(M)){let S=0;for(let R=0;R<M.length;R++){let w=M[R],C=_(w,!0);u(w,x.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function u(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function f(x,y,v,T){let b=x.value,M=y+"_"+v;if(Array.isArray(b)){T[M]===void 0&&(T[M]=[]);let S=T[M],R=!1;for(let w=0;w<b.length;w++)d(b[w],S,w)===!0&&(R=!0);return R}return d(b,T,M)}function d(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let T=y[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let y=x.uniforms,v=0,T=16;for(let M=0,S=y.length;M<S;M++){let R=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,C=R.length;w<C;w++){let L=R[w],H=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(y[M])||Array.isArray(L.value),k=v;for(let z=0,$=H.length;z<$;z++){let U=H[z],V=_(U,D),G=v%T,ot=G%V.boundary,dt=G+ot;v+=ot,dt!==0&&T-dt<V.storage&&(v+=T-dt),z===0&&(k=v),v+=V.storage}let F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((v-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let b=v%T;return b>0&&(v+=T-b),x.__size=v,x.__cache={},this}function _(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var Xw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function Yw(){return xs===null&&(xs=new ln(Xw,16,16,Xs,Je),xs.name="DFG_LUT",xs.minFilter=De,xs.magFilter=De,xs.wrapS=ei,xs.wrapT=ei,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var hu=class{constructor(t={}){let{canvas:e=Hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Ch,Rh,gl]),g=new Set([Un,Ai,Ra,ms,Eh,wh]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,b=null,M=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,L=null,H=null,D=null,k=null;this._outputColorSpace=bn;let F=0,z=0,$=null,U=-1,V=null,G=new xe,ot=new xe,dt=null,W=new gt(0),ct=0,pt=e.width,Lt=e.height,_t=1,Ft=null,de=null,Xt=new xe(0,0,pt,Lt),ee=new xe(0,0,pt,Lt),kt=!1,Y=new hs,at=new No,rt=!1,Tt=!1,mt=new Yt,jt=new I,Ot=new xe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function pe(){return $===null?_t:1}let B=n;function Ze(A,O){return e.getContext(A,O)}let ae,Ee,yt,Ie,Wt,Jt,P,E,q,ht,it,xt,St,K,Q,vt,N,et,j,Et,Mt,bt,Zt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",It,!1),B===null){let O="webgl2";if(B=Ze(O,A),B===null)throw Ze(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",It,!1),qt("WebGLRenderer: "+A.message),A}function ue(){ae=new rE(B),ae.init(),Mt=new vv(B,ae),Ee=new ZT(B,ae,t,Mt),yt=new kw(B,ae),Ee.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),H=B.createFramebuffer(),D=B.createFramebuffer(),k=B.createFramebuffer(),Ie=new lE(B),Wt=new Ew,Jt=new zw(B,ae,yt,Wt,Ee,Mt,Ie),P=new sE(w),E=new hS(B),bt=new XT(B,E),q=new aE(B,E,Ie,bt),ht=new hE(B,q,E,bt,Ie),et=new cE(B,Ee,Jt),Q=new $T(Wt),it=new Tw(w,P,ae,Ee,bt,Q),xt=new Ww(w,Wt),St=new Aw,K=new Lw(ae),N=new qT(w,P,yt,ht,p,l),vt=new Bw(w,ht,Ee),Zt=new qw(B,Ie,Ee,yt),j=new YT(B,ae,Ie),Et=new oE(B,ae,Ie),Ie.programs=it.programs,w.capabilities=Ee,w.extensions=ae,w.properties=Wt,w.renderLists=St,w.shadowMap=vt,w.state=yt,w.info=Ie}_!==Un&&(R=new fE(_,e.width,e.height,o,s,r));let ft=new sg(w,B);this.xr=ft,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A!==void 0&&(_t=A,this.setSize(pt,Lt,!1))},this.getSize=function(A){return A.set(pt,Lt)},this.setSize=function(A,O,J=!0){if(ft.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=A,Lt=O,e.width=Math.floor(A*_t),e.height=Math.floor(O*_t),J===!0&&(e.style.width=A+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(pt*_t,Lt*_t).floor()},this.setDrawingBufferSize=function(A,O,J){pt=A,Lt=O,_t=J,e.width=Math.floor(A*J),e.height=Math.floor(O*J),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===Un){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(G)},this.getViewport=function(A){return A.copy(Xt)},this.setViewport=function(A,O,J,X){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,O,J,X),yt.viewport(G.copy(Xt).multiplyScalar(pe()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,O,J,X){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,O,J,X),yt.scissor(ot.copy(ee).multiplyScalar(pe()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(A){yt.setScissorTest(kt=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,J=!0){let X=0;if(A){let Z=!1;if($!==null){let At=$.texture.format;Z=m.has(At)}if(Z){let At=$.texture.type,Bt=g.has(At),wt=N.getClearColor(),Nt=N.getClearAlpha(),Gt=wt.r,ie=wt.g,me=wt.b;Bt?(x[0]=Gt,x[1]=ie,x[2]=me,x[3]=Nt,B.clearBufferuiv(B.COLOR,0,x)):(y[0]=Gt,y[1]=ie,y[2]=me,y[3]=Nt,B.clearBufferiv(B.COLOR,0,y))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",It,!1),N.dispose(),St.dispose(),K.dispose(),Jt.dispose(),Wt.dispose(),P.dispose(),ht.dispose(),q.dispose(),bt.dispose(),Zt.dispose(),it.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",a1),ft.removeEventListener("sessionend",o1),Hr.stop()};function $t(A){A.preventDefault(),Ro("WebGLRenderer: Context Lost."),C=!0}function oe(){Ro("WebGLRenderer: Context Restored."),C=!1;let A=Ie.autoReset,O=vt.enabled,J=vt.autoUpdate,X=vt.needsUpdate,Z=vt.type;ue(),Ie.autoReset=A,vt.enabled=O,vt.autoUpdate=J,vt.needsUpdate=X,vt.type=Z}function It(A){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pe(A){let O=A.target;O.removeEventListener("dispose",Pe),Mn(O)}function Mn(A){ir(A),Wt.remove(A)}function ir(A){let O=Wt.get(A).programs;O!==void 0&&(O.forEach(function(J){it.releaseProgram(J)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,J,X,Z,At){O===null&&(O=se);let Bt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,wt=h2(A,O,J,X,Z);yt.setMaterial(X,Bt);let Nt=J.index,Gt=1;if(X.wireframe===!0){if(Nt=q.getWireframeAttribute(J),Nt===void 0)return;Gt=2}let ie=J.drawRange,me=J.attributes.position,zt=ie.start*Gt,ge=(ie.start+ie.count)*Gt;At!==null&&(zt=Math.max(zt,At.start*Gt),ge=Math.min(ge,(At.start+At.count)*Gt)),Nt!==null?(zt=Math.max(zt,0),ge=Math.min(ge,Nt.count)):me!=null&&(zt=Math.max(zt,0),ge=Math.min(ge,me.count));let hn=ge-zt;if(hn<0||hn===1/0)return;bt.setup(Z,X,wt,J,Nt);let Ve,ke=j;if(Nt!==null&&(Ve=E.get(Nt),ke=Et,ke.setIndex(Ve)),Z.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*pe()),ke.setMode(B.LINES)):ke.setMode(B.TRIANGLES);else if(Z.isLine){let Hn=X.linewidth;Hn===void 0&&(Hn=1),yt.setLineWidth(Hn*pe()),Z.isLineSegments?ke.setMode(B.LINES):Z.isLineLoop?ke.setMode(B.LINE_LOOP):ke.setMode(B.LINE_STRIP)}else Z.isPoints?ke.setMode(B.POINTS):Z.isSprite&&ke.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Hn=Z._multiDrawStarts,Ht=Z._multiDrawCounts,Qn=Z._multiDrawCount,we=Nt?E.get(Nt).bytesPerElement:1,Vr=Wt.get(X).currentProgram.getUniforms();for(let Vn=0;Vn<Qn;Vn++)Vr.setValue(B,"_gl_DrawID",Vn),ke.render(Hn[Vn]/we,Ht[Vn])}else if(Z.isInstancedMesh)ke.renderInstances(zt,hn,Z.count);else if(J.isInstancedBufferGeometry){let Hn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,Hn);ke.renderInstances(zt,hn,Ht)}else ke.render(zt,hn)};function r1(A,O,J,X){L!==null&&A.isNodeMaterial&&L.setObject(X,A),rt===!0&&Q.setState(A,J,!1),A.transparent===!0&&A.side===Zn&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Zl(A,O,X),A.side=qs,A.needsUpdate=!0,Zl(A,O,X),A.side=Zn):Zl(A,O,X)}this.compile=function(A,O,J=null){J===null&&(J=A),L!==null&&L.renderStart(A,O,J),b=K.get(J),b.init(O),S.push(b),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),A!==J&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Tt=this.localClippingEnabled,rt=Q.init(this.clippingPlanes,Tt),rt===!0&&Q.setGlobalState(this.clippingPlanes,O),L!==null&&vt.render(b.state.shadowsArray,J,O);let X=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let wt=At[Bt];r1(wt,J,O,Z),X.add(wt)}else r1(At,J,O,Z),X.add(At)}),b=S.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(A,O,J=null){let X=this.compile(A,O,J);return new Promise(Z=>{function At(){if(X.forEach(function(Bt){let Nt=Wt.get(Bt).currentProgram;(Nt===void 0||Nt.isReady())&&X.delete(Bt)}),X.size===0){Z(A);return}setTimeout(At,10)}ae.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let fp=null;function l2(A){fp&&fp(A)}function a1(){Hr.stop()}function o1(){Hr.start()}let Hr=new cv;Hr.setAnimationLoop(l2),typeof self<"u"&&Hr.setContext(self),this.setAnimationLoop=function(A){fp=A,ft.setAnimationLoop(A),A===null?Hr.stop():Hr.start()},ft.addEventListener("sessionstart",a1),ft.addEventListener("sessionend",o1),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(A,O);let J=ft.enabled===!0&&ft.isPresenting===!0,X=R!==null&&($===null||J)&&R.begin(w,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,O,$),b=K.get(A,S.length),b.init(O),b.state.textureUnits=Jt.getTextureUnits(),S.push(b),mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?at.setFromArrayCamera(O):Y.setFromProjectionMatrix(mt,di,O.reversedDepth),Tt=this.localClippingEnabled,rt=Q.init(this.clippingPlanes,Tt),T=St.get(A,M.length),T.init(),M.push(T),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Bt=w.xr.getDepthSensingMesh();Bt!==null&&dp(Bt,O,-1/0,w.sortObjects)}dp(A,O,0,w.sortObjects),T.finish(),L!==null&&L.updateLights(b.state.lightsArray),w.sortObjects===!0&&T.sort(Ft,de),he=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,he&&N.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Q.beginShadows();let Z=b.state.shadowsArray;if(vt.render(Z,A,O),rt===!0&&Q.endShadows(),(X&&R.hasRenderPass())===!1){let Bt=T.opaque,wt=T.transmissive;if(b.setupLights(),O.isArrayCamera){let Nt=O.cameras;if(wt.length>0)for(let Gt=0,ie=Nt.length;Gt<ie;Gt++){let me=Nt[Gt];c1(Bt,wt,A,me)}he&&N.render(A);for(let Gt=0,ie=Nt.length;Gt<ie;Gt++){let me=Nt[Gt];l1(T,A,me,me.viewport)}}else wt.length>0&&c1(Bt,wt,A,O),he&&N.render(A),l1(T,A,O)}$!==null&&z===0&&(Jt.updateMultisampleRenderTarget($),Jt.updateRenderTargetMipmap($)),X&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,O),bt.resetDefaultState(),U=-1,V=null,S.pop(),S.length>0?(b=S[S.length-1],Jt.setTextureUnits(b.state.textureUnits),rt===!0&&Q.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,L!==null&&L.renderEnd()};function dp(A,O,J,X){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Bt=O.isArrayCamera?at:Y;if(!A.frustumCulled||A.intersectsFrustum(Bt)){X&&Ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);let wt=ht.update(A),Nt=A.material;Nt.visible&&T.push(A,wt,Nt,J,Ot.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Bt=O.isArrayCamera?at:Y;if(!A.frustumCulled||A.intersectsFrustum(Bt)){let wt=ht.update(A),Nt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ot.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ot.copy(wt.boundingSphere.center)),Ot.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Nt)){let Gt=wt.groups;for(let ie=0,me=Gt.length;ie<me;ie++){let zt=Gt[ie],ge=Nt[zt.materialIndex];ge&&ge.visible&&T.push(A,wt,ge,J,Ot.z,zt,O)}}else Nt.visible&&T.push(A,wt,Nt,J,Ot.z,null,O)}}}let At=A.children;for(let Bt=0,wt=At.length;Bt<wt;Bt++)dp(At[Bt],O,J,X)}function l1(A,O,J,X){let{opaque:Z,transmissive:At,transparent:Bt}=A;b.setupLightsView(J),rt===!0&&Q.setGlobalState(w.clippingPlanes,J),X&&yt.viewport(G.copy(X)),Z.length>0&&Yu(Z,O,J),At.length>0&&Yu(At,O,J),Bt.length>0&&Yu(Bt,O,J),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function c1(A,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let zt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Le(1,1,{generateMipmaps:!0,type:zt?Je:Un,minFilter:gi,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let At=b.state.transmissionRenderTarget[X.id],Bt=X.viewport||G;At.setSize(Bt.z*w.transmissionResolutionScale,Bt.w*w.transmissionResolutionScale);let wt=w.getRenderTarget(),Nt=w.getActiveCubeFace(),Gt=w.getActiveMipmapLevel();w.setRenderTarget(At),w.getClearColor(W),ct=w.getClearAlpha(),ct<1&&w.setClearColor(16777215,.5),w.clear(),he&&N.render(J);let ie=w.toneMapping;w.toneMapping=wi;let me=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),rt===!0&&Q.setGlobalState(w.clippingPlanes,X),Yu(A,J,X),Jt.updateMultisampleRenderTarget(At),Jt.updateRenderTargetMipmap(At),ae.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ge=0,hn=O.length;ge<hn;ge++){let Ve=O[ge],{object:ke,geometry:Hn,material:Ht,group:Qn}=Ve;if(Ht.side===Zn&&ke.layers.test(X.layers)){let we=Ht.side;Ht.side=An,Ht.needsUpdate=!0,h1(ke,J,X,Hn,Ht,Qn),Ht.side=we,Ht.needsUpdate=!0,zt=!0}}zt===!0&&(Jt.updateMultisampleRenderTarget(At),Jt.updateRenderTargetMipmap(At))}w.setRenderTarget(wt,Nt,Gt),w.setClearColor(W,ct),me!==void 0&&(X.viewport=me),w.toneMapping=ie}function Yu(A,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,At=A.length;Z<At;Z++){let Bt=A[Z],{object:wt,geometry:Nt,group:Gt}=Bt,ie=Bt.material;ie.allowOverride===!0&&X!==null&&(ie=X),wt.layers.test(J.layers)&&h1(wt,O,J,Nt,ie,Gt)}}function h1(A,O,J,X,Z,At){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(w,O,J,X,Z,At),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(w,O,J,X,A,At),Z.transparent===!0&&Z.side===Zn&&Z.forceSinglePass===!1?(Z.side=An,Z.needsUpdate=!0,w.renderBufferDirect(J,O,X,Z,A,At),Z.side=qs,Z.needsUpdate=!0,w.renderBufferDirect(J,O,X,Z,A,At),Z.side=Zn):w.renderBufferDirect(J,O,X,Z,A,At),A.onAfterRender(w,O,J,X,Z,At)}function u1(A){let O=0;for(let J of A)J.texture!==null&&O++;return O}function Zl(A,O,J){O.isScene!==!0&&(O=se);let X=Wt.get(A),Z=b.state.lights,At=b.state.shadowsArray,Bt=Z.state.version,wt=it.getParameters(A,Z.state,At,O,J,b.state.lightProbeGridArray),Nt=it.getProgramCacheKey(wt),Gt=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let ie=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=P.get(A.envMap||X.environment,ie),X.envMapRotation=X.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",Pe),Gt=new Map,X.programs=Gt,X.programVariants=new Map);let me=Gt.get(Nt);if(me!==void 0){if(X.currentProgram===me&&X.lightsStateVersion===Bt)return d1(A,wt),me}else wt.uniforms=it.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,J,wt),A.onBeforeCompile(wt,w),me=it.acquireProgram(wt,Nt),Gt.set(Nt,me),X.uniforms=wt.uniforms;let zt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=Q.uniform),d1(A,wt),X.needsLights=f2(A),X.lightsStateVersion=Bt,X.needsLights&&(zt.ambientLightColor.value=Z.state.ambient,zt.lightProbe.value=Z.state.probe,zt.sunLights.value=Z.state.sun,zt.sunLightShadows.value=Z.state.sunShadow,zt.directionalLights.value=Z.state.directional,zt.directionalLightShadows.value=Z.state.directionalShadow,zt.spotLights.value=Z.state.spot,zt.spotLightShadows.value=Z.state.spotShadow,zt.rectAreaLights.value=Z.state.rectArea,zt.ltc_1.value=Z.state.rectAreaLTC1,zt.ltc_2.value=Z.state.rectAreaLTC2,zt.pointLights.value=Z.state.point,zt.pointLightShadows.value=Z.state.pointShadow,zt.hemisphereLights.value=Z.state.hemi,zt.sunShadowMatrix.value=Z.state.sunShadowMatrix,zt.sunShadowCascade.value=Z.state.sunShadowCascade,zt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,zt.spotLightMatrix.value=Z.state.spotLightMatrix,zt.spotLightMap.value=Z.state.spotLightMap,zt.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=u1(b.state.lightProbeGridArray),X.currentProgram=me,X.uniformsList=null,me}function c2(A,O,J,X,Z){let At=Wt.get(A),Bt=At.currentProgram.id+","+X+","+Z,wt=At.programVariants.get(Bt);return wt===void 0?(wt=Zl(A,O,J),At.programVariants.set(Bt,wt)):(At.currentProgram=wt,At.uniformsList=null,At.outputColorSpace=X,At.toneMapping=Z),wt}function f1(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=bl.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function d1(A,O){let J=Wt.get(A);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function h2(A,O,J,X,Z){O.isScene!==!0&&(O=se),Jt.resetTextureUnits();let At=O.fog,Bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,wt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:fe.workingColorSpace,Nt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Gt=P.get(X.envMap||Bt,Nt),ie=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,me=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!J.morphAttributes.position,ge=!!J.morphAttributes.normal,hn=!!J.morphAttributes.color,Ve=wi;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ve=w.toneMapping);let ke=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Hn=ke!==void 0?ke.length:0,Ht=Wt.get(X),Qn=b.state.lights;if(rt===!0&&(Tt===!0||A!==V)){let Qe=A===V&&X.id===U;Q.setState(X,A,Qe)}let we=!1,Vr=!1;X.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Qn.state.version||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isBatchedMesh&&Ht.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ht.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Gt||X.fog===!0&&Ht.fog!==At||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Q.numPlanes||Ht.numIntersection!==Q.numIntersection)||Ht.vertexAlphas!==ie||Ht.vertexTangents!==me||Ht.morphTargets!==zt||Ht.morphNormals!==ge||Ht.morphColors!==hn||Ht.morphTargetsCount!==Hn||Ht.numLightProbeGrids!==u1(b.state.lightProbeGridArray)?we=!0:(Ht.outputColorSpace!==wt||Ht.toneMapping!==Ve)&&(Vr=!0):(we=!0,Ht.__version=X.version);let Vn=Ht.currentProgram;(we===!0||Vr===!0)&&(Vn=Vr===!0?c2(X,O,Z,wt,Ve):Zl(X,O,Z),L&&X.isNodeMaterial&&L.onUpdateProgram(X,Vn,Ht));let Zu=!1,sr=!1,Gr=!1,ve=Vn.getUniforms(),In=Ht.uniforms;if(yt.useProgram(Vn.program)&&(Zu=!0,sr=!0,Gr=!0),X.id!==U&&(U=X.id,sr=!0),Zu||V!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",A.projectionMatrix),ve.setValue(B,"viewMatrix",A.matrixWorldInverse);let yn=ve.map.cameraPosition;yn!==void 0&&yn.setValue(B,jt.setFromMatrixPosition(A.matrixWorld)),Ee.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,sr=!0,Gr=!0)}if(Ht.needsLights&&(Qn.state.sunShadowMap.length>0&&ve.setValue(B,"sunShadowMap",Qn.state.sunShadowMap,Jt),Qn.state.directionalShadowMap.length>0&&ve.setValue(B,"directionalShadowMap",Qn.state.directionalShadowMap,Jt),Qn.state.spotShadowMap.length>0&&ve.setValue(B,"spotShadowMap",Qn.state.spotShadowMap,Jt),Qn.state.pointShadowMap.length>0&&ve.setValue(B,"pointShadowMap",Qn.state.pointShadowMap,Jt)),Z.isSkinnedMesh){ve.setOptional(B,Z,"bindMatrix"),ve.setOptional(B,Z,"bindMatrixInverse");let Qe=Z.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ve.setValue(B,"boneTexture",Qe.boneTexture,Jt))}Z.isBatchedMesh&&(ve.setOptional(B,Z,"batchingTexture"),ve.setValue(B,"batchingTexture",Z._matricesTexture,Jt),ve.setOptional(B,Z,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",Z._indirectTexture,Jt),ve.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",Z._colorsTexture,Jt));let Gi=J.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&et.update(Z,J,Vn),(sr||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,ve.setValue(B,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(In.envMapIntensity.value=O.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=Yw()),sr){if(ve.setValue(B,"toneMappingExposure",w.toneMappingExposure),Ht.needsLights&&u2(In,Gr),At&&X.fog===!0&&xt.refreshFogUniforms(In,At),xt.refreshMaterialUniforms(In,X,_t,Lt,b.state.transmissionRenderTarget[A.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Qe=v,yn=0;for(let Ds of b.state.lightProbeGridArray)Ds.texture!==null&&(Qe.textures[yn]=Ds.texture,Qe.min[yn]=Ds.boundingBox.min,Qe.max[yn]=Ds.boundingBox.max,Qe.resolution[yn]=Ds.resolution,yn++);for(let Ds in Qe)Qe[Ds].length=yn;In.probesSH.value=Qe.textures,In.probesMin.value=Qe.min,In.probesMax.value=Qe.max,In.probesResolution.value=Qe.resolution}bl.upload(B,f1(Ht),In,Jt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(bl.upload(B,f1(Ht),In,Jt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(B,"center",Z.center),ve.setValue(B,"modelViewMatrix",Z.modelViewMatrix),ve.setValue(B,"normalMatrix",Z.normalMatrix),ve.setValue(B,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Qe=X.uniformsGroups;for(let yn=0,Ds=Qe.length;yn<Ds;yn++){let m1=Qe[yn];Zt.update(m1,Vn),Zt.bind(m1,Vn)}}return Vn}function u2(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function f2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,O,J){let X=Wt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Wt.get(A.texture).__webglTexture=O,Wt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let J=Wt.get(A);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,J=0){$=A,F=O,z=J;let X=null,Z=!1,At=!1;if(A){let wt=Wt.get(A);if(wt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,wt.__webglFramebuffer),G.copy(A.viewport),ot.copy(A.scissor),dt=A.scissorTest,yt.viewport(G),yt.scissor(ot),yt.setScissorTest(dt),U=-1;return}else if(wt.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(wt.__hasExternalTextures)Jt.rebindTextures(A,Wt.get(A.texture).__webglTexture,Wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ie=A.depthTexture;if(wt.__boundDepthTexture!==ie){if(ie!==null&&Wt.has(ie)&&(A.width!==ie.image.width||A.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let Gt=Wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?X=Gt[O][J]:X=Gt[O],Z=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?X=Wt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?X=Gt[J]:X=Gt,G.copy(A.viewport),ot.copy(A.scissor),dt=A.scissorTest}else G.copy(Xt).multiplyScalar(_t).floor(),ot.copy(ee).multiplyScalar(_t).floor(),dt=kt;if(J!==0&&(X=H),yt.bindFramebuffer(B.FRAMEBUFFER,X)&&yt.drawBuffers(A,X),yt.viewport(G),yt.scissor(ot),yt.setScissorTest(dt),Z){let wt=Wt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,J)}else if(At){let wt=O;for(let Nt=0;Nt<A.textures.length;Nt++){let Gt=Wt.get(A.textures[Nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Nt,Gt.__webglTexture,J,wt)}}else if(A!==null&&J!==0){let wt=Wt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wt.__webglTexture,J)}U=-1};function p1(A){let O=Wt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Ee.textureFormatReadable(A.format),O.__typeReadable=Ee.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,J,X,Z,At,Bt,wt=0){if(!(A&&A.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){yt.bindFramebuffer(B.FRAMEBUFFER,Nt);try{let Gt=A.textures[wt],ie=Gt.format,me=Gt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+wt);let zt=p1(Gt);if(zt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-X&&J>=0&&J<=A.height-Z&&B.readPixels(O,J,X,Z,Mt.convert(ie),Mt.convert(me),At)}finally{let Gt=$!==null?Wt.get($).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,O,J,X,Z,At,Bt,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(O>=0&&O<=A.width-X&&J>=0&&J<=A.height-Z){yt.bindFramebuffer(B.FRAMEBUFFER,Nt);let Gt=A.textures[wt],ie=Gt.format,me=Gt.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+wt);let zt=p1(Gt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ge),B.bufferData(B.PIXEL_PACK_BUFFER,At.byteLength,B.STREAM_READ),B.readPixels(O,J,X,Z,Mt.convert(ie),Mt.convert(me),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let hn=$!==null?Wt.get($).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,hn);let Ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cx(B,Ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ge),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,At),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ge),B.deleteSync(Ve),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,J=0){let X=Math.pow(2,-J),Z=Math.floor(A.image.width*X),At=Math.floor(A.image.height*X),Bt=O!==null?O.x:0,wt=O!==null?O.y:0;Jt.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Bt,wt,Z,At),yt.unbindTexture()},this.copyTextureToTexture=function(A,O,J=null,X=null,Z=0,At=0){let Bt,wt,Nt,Gt,ie,me,zt,ge,hn,Ve=A.isCompressedTexture?A.mipmaps[At]:A.image;if(J!==null)Bt=J.max.x-J.min.x,wt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,ie=J.min.y,me=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-Z);Bt=Math.floor(Ve.width*ve),wt=Math.floor(Ve.height*ve),A.isDataArrayTexture?Nt=Ve.depth:A.isData3DTexture?Nt=Math.floor(Ve.depth*ve):Nt=1,Gt=0,ie=0,me=0}X!==null?(zt=X.x,ge=X.y,hn=X.z):(zt=0,ge=0,hn=0);let ke=Mt.convert(O.format),Hn=Mt.convert(O.type),Ht;O.isData3DTexture?(Jt.setTexture3D(O,0),Ht=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Jt.setTexture2DArray(O,0),Ht=B.TEXTURE_2D_ARRAY):(Jt.setTexture2D(O,0),Ht=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Qn=yt.getParameter(B.UNPACK_ROW_LENGTH),we=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),Vr=yt.getParameter(B.UNPACK_SKIP_PIXELS),Vn=yt.getParameter(B.UNPACK_SKIP_ROWS),Zu=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Ve.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ve.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),yt.pixelStorei(B.UNPACK_SKIP_ROWS,ie),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,me);let sr=A.isDataArrayTexture||A.isData3DTexture,Gr=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let ve=Wt.get(A),In=Wt.get(O),Gi=Wt.get(ve.__renderTarget),Qe=Wt.get(In.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Gi.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let yn=0;yn<Nt;yn++)sr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(A).__webglTexture,Z,me+yn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(O).__webglTexture,At,hn+yn)),B.blitFramebuffer(Gt,ie,Gt+Bt,ie+wt,zt,ge,zt+Bt,ge+wt,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Wt.has(A)){let ve=Wt.get(A),In=Wt.get(O);yt.bindFramebuffer(B.READ_FRAMEBUFFER,D),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Gi=0;Gi<Nt;Gi++)sr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,Z,me+Gi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,Z),Gr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,In.__webglTexture,At,hn+Gi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,In.__webglTexture,At),Z!==0?B.blitFramebuffer(Gt,ie,Gt+Bt,ie+wt,zt,ge,zt+Bt,ge+wt,B.COLOR_BUFFER_BIT,B.NEAREST):Gr?B.copyTexSubImage3D(Ht,At,zt,ge,hn+Gi,Gt,ie,Bt,wt):B.copyTexSubImage2D(Ht,At,zt,ge,Gt,ie,Bt,wt);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Gr?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ht,At,zt,ge,hn,Bt,wt,Nt,ke,Hn,Ve.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,At,zt,ge,hn,Bt,wt,Nt,ke,Ve.data):B.texSubImage3D(Ht,At,zt,ge,hn,Bt,wt,Nt,ke,Hn,Ve):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,At,zt,ge,Bt,wt,ke,Hn,Ve.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,At,zt,ge,Ve.width,Ve.height,ke,Ve.data):B.texSubImage2D(B.TEXTURE_2D,At,zt,ge,Bt,wt,ke,Hn,Ve);yt.pixelStorei(B.UNPACK_ROW_LENGTH,Qn),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vr),yt.pixelStorei(B.UNPACK_SKIP_ROWS,Vn),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,Zu),At===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ht),yt.unbindTexture()},this.initRenderTarget=function(A){Wt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){F=0,z=0,$=null,yt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Al=4,rg=i=>{Al=i},Ge=()=>{Al=Al+1831565813|0;let i=Math.imul(Al^Al>>>15,1|Al);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},lt=(i=0,t=1)=>i+(t-i)*Ge(),ze=(i,t,e)=>Math.min(e,Math.max(t,i)),nt=(i,t,e)=>i+(t-i)*e,Ri=(i,t,e)=>{let n=ze((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ut=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],du=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ke=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],be=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},fu=[],yv=[];for(let i=0;i<9;i++)fu.push(be([lt(-1,1),lt(-1,1),lt(-1,1)]).map(t=>t*.6*Math.pow(5/.6,i/8)*2.2)),yv.push(lt(0,7));var Zw=fu.map((i,t)=>1/Math.pow(3.2,t/8)/2.6);function ii(i,t,e,n){let s=0;for(let r=0;r<9;r++)s+=Math.sin((i*fu[r][0]+t*fu[r][1]+e*fu[r][2])/n+yv[r])*Zw[r];return s}var Ys=(i=0,t=0,e=0)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),a=Math.sin(t),o=Math.cos(e),l=Math.sin(e);return[[o*r,l*r,-a],[o*a*s-l*n,l*a*s+o*n,r*s],[o*a*n+l*s,l*a*n-o*s,r*n]]},vs=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],Sv=(i,t)=>t.map(e=>vs(i,e));var $w=[];{let i=Math.PI*(3-Math.sqrt(5));for(let t=0;t<26;t++){let e=1-(t+.5)/26,n=Math.sqrt(1-e),s=t*i;$w.push([n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)])}}var lg={plaster:[.74,.7,.62],rammed:[.5,.39,.27],paving:[.4,.39,.37],brick:[.3,.29,.28],earth:[.36,.285,.2],grass:[.13,.17,.06],rock:[.33,.31,.28],stone:[.5,.48,.44],slab:[.4,.385,.36],lacquer:[.4,.065,.035],timber:[.17,.1,.06],board:[.24,.16,.1],bark:[.16,.12,.09],tile:[.085,.09,.1],lane:[.085,.09,.1],bronze:[.3,.21,.1],gold:[.95,.62,.2],iron:[.05,.05,.055],cloth:[.7,.66,.6],silk:[.6,.1,.07],paper:[.82,.74,.58],dark:[.012,.011,.01],clay:[.42,.2,.11],ember:[1,.4,.1],flame:[1,.6,.2],glow:[1,.72,.4],skin:[.55,.36,.25],mud:[.12,.11,.08],ao:[0,0,0],jade:[.3,.42,.34]},Lr=(i,t)=>i.length?i:(lg[t]||[.5,.5,.5]).map(e=>e*i),Jw=i=>ze(Math.sqrt(Math.max(0,i))*200,0,255),cg={at:[0,0,0],R:[[1,0,0],[0,1,0],[0,0,1]],flip:!1},Fn=cg,Ci=i=>Ut(Fn.at,vs(Fn.R,i)),Pr=i=>vs(Fn.R,i);function ut([i,t,e=0],{quarter:n=0,mirrored:s=!1,angle:r=0}={},a){let o=Fn,l=Ys(0,0,n*Math.PI/2+r);s&&(l[0]=l[0].map(c=>-c)),Fn={at:Ci([i,t,e]),R:Sv(Fn.R,l),flip:Fn.flip!==s};try{return a()}finally{Fn=o}}var cn=!1,hg=i=>{cn=i},x0=()=>cn,Ir=!1,_i={floors:[],bars:[],rooms:[],lamps:[]},v0=(i,t)=>{let e=Ci(i),n=Ci(t);return[0,1,2].map(s=>Math.min(e[s],n[s])).concat([0,1,2].map(s=>Math.max(e[s],n[s])))};function Xe(i,t,e,n,s,r){cn&&!Ir&&_i.bars.push(v0([i,e,s],[t,n,r]))}function si(i,t,e,n,s,r=null){if(!cn||Ir)return;if(r){let[o,l,c,h]=r;o>i&&si(i,o,e,n,s),l<t&&si(l,t,e,n,s),c>e&&si(o,l,e,c,s),h<n&&si(o,l,h,n,s);return}let a=v0([i,e,s],[t,n,s]);_i.floors.push({s:a,a:a[2],b:a[2],axis:-1,full:!1})}function gu(i,t,e,n,s,r,a=!0){if(!cn||Ir)return;let o=Ci([i,e,s]),l=Ci([t,n,r]),c=Pr([0,1,0]),h=Math.abs(c[0])>.7?0:1;_i.floors.push({s:v0([i,e,s],[t,n,r]),a:c[h]>0?o[2]:l[2],b:c[h]>0?l[2]:o[2],axis:h,full:a})}function ug(i,t,e,n,s,r,a=.4){cn&&!Ir&&_i.rooms.push([...v0([i,e,s],[t,n,r]),a])}var g0=[],Ia=new Map,mu=new Map,Ms=1.8,Rl=2,bv=Array.from({length:16},(i,t)=>{let e=1-(t+.5)/16,n=Math.sqrt(1-e),s=t*Math.PI*(3-Math.sqrt(5));return[n*Math.cos(s),n*Math.sin(s),Math.sqrt(e)]}),fg=()=>{g0=[],Ia=new Map,mu=new Map};function ts(i,t,e,n,s,r){cn&&(Xe(i,t,e,n,s,r-.02),si(i,t,e,n,r),Da(i,t,e,n,s,r))}function Da(i,t,e,n,s,r){if(!cn)return;let a=Ci([i,e,s]),o=Ci([t,n,r]),l=[0,1,2].map(c=>Math.min(a[c],o[c])).concat([0,1,2].map(c=>Math.max(a[c],o[c])));g0.push(l);for(let c=Math.floor((l[0]-Ms)/Rl);c<=Math.floor((l[3]+Ms)/Rl);c++)for(let h=Math.floor((l[1]-Ms)/Rl);h<=Math.floor((l[4]+Ms)/Rl);h++){let u=c*4096+h;Ia.has(u)||Ia.set(u,[]),Ia.get(u).push(l)}}function M0(i,t){let e=`${Math.round(i[0]/.16)},${Math.round(i[1]/.16)},${Math.round(i[2]/.16)},${Math.round(t[0]*1.3)},${Math.round(t[1]*1.3)},${Math.round(t[2]*1.3)}`,n=mu.get(e);if(n!==void 0)return n;let s=be(Math.abs(t[2])<.9?[t[1],-t[0],0]:[0,t[2],-t[1]]),r=Ke(t,s),a=Ut(i,t,.03),o=0,l=(Ia.get(Math.floor(a[0]/Rl)*4096+Math.floor(a[1]/Rl))||[]).filter(c=>a[2]>c[2]-Ms&&a[2]<c[5]+Ms&&!(a[0]>c[0]&&a[0]<c[3]&&a[1]>c[1]&&a[1]<c[4]&&a[2]>c[2]&&a[2]<c[5]));for(let c of bv){let h=[s[0]*c[0]+r[0]*c[1]+t[0]*c[2],s[1]*c[0]+r[1]*c[1]+t[1]*c[2],s[2]*c[0]+r[2]*c[1]+t[2]*c[2]],u=h[2]<0&&a[2]>0?Math.min(Ms,-a[2]/h[2]):Ms;for(let f of l){let d=0,p=u;for(let _=0;_<3&&d<p;_++){let m=1/(h[_]||1e-9),g=(f[_]-a[_])*m,x=(f[_+3]-a[_])*m;d=Math.max(d,Math.min(g,x)),p=Math.min(p,Math.max(g,x))}d<p&&(u=d)}o+=u>=Ms?1:Math.pow(Math.max(0,u/Ms),.7)*.85}if(n=.08+.92*o/bv.length,!Ir){for(let c of _i.rooms)if(i[0]>c[0]&&i[0]<c[3]&&i[1]>c[1]&&i[1]<c[4]&&i[2]>c[2]&&i[2]<c[5]){n*=c[6];break}}return mu.set(e,n),n}var ag=class{constructor(){this.k=0,this.p=new Float32Array(3072),this.n=new Int8Array(4096),this.t=new Float32Array(2048),this.c=new Uint8Array(4096),this.f=[]}point(t,e,n,s,r,a=1){if(this.k*3+3>this.p.length)for(let l of"pntc"){let c=new this[l].constructor(this[l].length*2);c.set(this[l]),this[l]=c}let o=this.k++;t=Ci(t),e=Pr(e),e[0]*e[0]+e[1]*e[1]+e[2]*e[2]>.01||(e=[0,0,1]),this.p.set(t,o*3);for(let l=0;l<3;l++)this.n[o*4+l]=ze(Math.round(e[l]*127),-127,127);this.t[o*2]=n,this.t[o*2+1]=s;for(let l=0;l<3;l++)this.c[o*4+l]=Jw(r[l]);return this.c[o*4+3]=ze(M0(t,e)*a*255,0,255),o}face(t,e,n){Fn.flip?this.f.push(t,n,e):this.f.push(t,e,n)}grid(t,e,n,s,r){for(let a=0;a<e-1;a++)for(let o=0;o<n-1;o++){if(r?.(a,o))continue;let l=t+a*n+o;s?(this.face(l,l+1,l+n),this.face(l+1,l+n+1,l+n)):(this.face(l,l+n,l+1),this.face(l+1,l+n,l+n+1))}}},Hi=null,Vt=!0,Kn=i=>Hi.shapes[i]||=new ag;function Dr(i,t,e){let n=[Hi,Vt];Hi={shapes:{},tiles:{pan:[],cover:[],disc:[],drip:[]},glazed:{pan:[],cover:[],disc:[],drip:[]},stamps:[]},Vt=i,rg(t);try{return e(),Hi}finally{[Hi,Vt]=n}}var y0=(...i)=>rg(i.reduce((t,e)=>Math.imul(t^Math.round(e*1e3),1540483477)^t>>>13,7));var _0=[[1,0,0],[0,1,0],[0,0,1]];function rn(i,t,e,{R:n=_0,r:s=.006,seg:r=1,grain:a=2,scale:o=1,tint:l=1,rough:c=0,lump:h=.15,col:u=null,skip:f="",even:d=!1,keep:p=!1}={}){let _=[lt(),lt()],m=Ge()<.5,g=d?1:lt(.87,1.07),x=[lt(-50,50),lt(-50,50),lt(-50,50)],y=e.map(w=>w/2),v=[...e].sort((w,C)=>w-C);if(cn){n===_0&&v[0]>.18&&v[1]>.5&&ts(t[0]-y[0],t[0]+y[0],t[1]-y[1],t[1]+y[1],t[2]-y[2],t[2]+y[2]);return}if(!Vt&&!p&&v[1]<.07)return;let T=Kn(i),b=Lr(l,i).map(w=>w*g),M=Vt&&s>0&&v[0]>.035;s=M?Math.min(s,Math.min(...y)*.95):0,Vt||(c=0);let S=w=>{if(!M)return[-w,w];let C=c?Math.max(1,Math.ceil(2*(w-s)/r)):1,L=[-w];for(let H=0;H<=C;H++)L.push(-w+s+2*(w-s)*H/C);return L.push(w),L},R=y.map(S);for(let w=0;w<3;w++){let[C,L]=[0,1,2].filter(H=>H!==w);for(let H of[-1,1]){if(f.includes("xyz"[w]+(H<0?"-":"+")))continue;let D=w!==a?a:C,k=w!==a?C===a?L:C:L,F=T.k;for(let z of R[C])for(let $ of R[L]){let U=[0,0,0];U[C]=z,U[L]=$,U[w]=H*y[w];let V=[0,0,0],G=U;if(V[w]=H,M){let W=U.map((ct,pt)=>ze(ct,-(y[pt]-s),y[pt]-s));V=be([U[0]-W[0],U[1]-W[1],U[2]-W[2]]),G=Ut(W,V,s)}c&&(G=Ut(G,V,c*ii(G[0]+x[0],G[1]+x[1],G[2]+x[2],h)));let ot=U[k]/o+_[0]+w*.37,dt=U[D]/o+_[1];u&&(ot=u[0]+.012+(u[1]-u[0]-.024)*ze((U[k]*(m?-1:1)+y[k])/(2*y[k]),0,1)),T.point(Ut(vs(n,G),t),vs(n,V),ot,dt,b)}T.grid(F,R[C].length,R[L].length,H>0==(w===1))}}}function dg(i,t,e,n,{up:s=[0,0,1],mat:r="timber",...a}={}){let o=be(Ut(t,i,-1));Math.abs(du(o,s))>.95&&(s=[0,1,0]);let l=be(Ke(s,o));rn(r,[0,1,2].map(c=>(i[c]+t[c])/2),[e,n,Math.hypot(...Ut(t,i,-1))],{R:[l,Ke(o,l),o],r:.012,seg:.6,...a})}function Rt(i,t,e,n,{r1:s=n,sides:r=10,rows:a=1,tint:o=1,scale:l=1,cap:c=!0,bulge:h=null,open:u=1,keep:f=!1}={}){if(cn)return;let d=lt(.9,1.05),p=[lt(),lt()];if(!Vt){if(Math.max(n,s)<.035&&!f)return;r=Math.min(r,6),a=Math.min(a,5)}let _=Ut(e,t,-1),m=Math.hypot(..._),g=be(_),x=be(Ke(Math.abs(g[1])<.9?[0,1,0]:[1,0,0],g)),y=Ke(g,x),v=Kn(i),T=v.k,b=Lr(o,i).map(S=>S*d),M=S=>h?h(S):n+(s-n)*S;for(let S=0;S<=a;S++){let R=S/a,w=M(R),C=(M(Math.min(1,R+.01))-M(Math.max(0,R-.01)))/(.02*m);for(let L=0;L<=r;L++){let H=L/r*2*Math.PI,D=Ut(Ut([0,0,0],x,Math.cos(H)),y,Math.sin(H));v.point(Ut(Ut(t,g,R*m),D,w),be(Ut(D,g,-C)),H*Math.max(n,s)/l+p[0],R*m/l+p[1],b,u)}}if(v.grid(T,a+1,r+1,!0),!!c)for(let[S,R]of[[0,-1],[1,1]]){let w=g.map(k=>k*R),C=M(S),L=Ut(t,g,S*m),H=v.point(L,w,p[0],p[1],b.map(k=>k*.8),u),D=[];for(let k=0;k<=r;k++){let F=k/r*2*Math.PI;D.push(v.point(Ut(Ut(L,x,C*Math.cos(F)),y,C*Math.sin(F)),w,p[0]+C*Math.cos(F)/l,p[1]+C*Math.sin(F)/l,b.map(z=>z*.8),u))}for(let k=0;k<r;k++)R>0?v.face(H,D[k],D[k+1]):v.face(H,D[k+1],D[k])}}function ne(i,t,e,n,{uv:s=null,tint:r=1,flip:a=!1,both:o=!1,open:l=1,shade:c=null}={}){if(cn)return;let h=Kn(i),u=Lr(r,i);Vt||(e=Math.max(1,Math.ceil(e/3)),n=Math.max(1,Math.ceil(n/3)));for(let f of o?[1,-1]:[1]){let d=f>0===a,p=h.k;for(let _=0;_<=e;_++)for(let m=0;m<=n;m++){let g=_/e,x=m/n,y=.001,v=t(g,x),T=be(Ke(Ut(t(g,Math.min(1,x+y)),t(g,Math.max(0,x-y)),-1),Ut(t(Math.min(1,g+y),x),t(Math.max(0,g-y),x),-1)));if(!(Math.abs(T[0])+Math.abs(T[1])+Math.abs(T[2])>.1)){let S=ze(g,.03,.97),R=ze(x,.03,.97);T=be(Ke(Ut(t(S,R+y),t(S,R-y),-1),Ut(t(S+y,R),t(S-y,R),-1)))}d||(T=T.map(S=>-S));let b=s?s(g,x,v):[v[0],v[2]],M=c?c(g,x):1;h.point(v,T,b[0],b[1],u.map(S=>S*M),l)}h.grid(p,e+1,n+1,d)}}var Kw=.22,m0=.165;function Tv(i,t,e,n,s,r,a=1,o=null){Fn.flip&&(e=e.map(f=>-f));let l=Ci(t),c=ze(.8+.3*(Ge()+Ge()-1),.4,1.15)*r,h=lt(-.05,.07),u=o||lg.tile;(o?Hi.glazed:Hi.tiles)[i].push({m:[...Pr(e),...Pr(n).map(f=>f*a),...Pr(s),...l],c:[u[0]*c*(1+h),u[1]*c,u[2]*c*(1-h)],n:Pr(s)})}function S0(i,t,e,n,{keep:s=null,tint:r=.8,slip:a=.01,under:o=!0,rafters:l=.62,ends:c=!0,moss:h=0,glaze:u=null,edge:f=99,soffit:d=.75,rafter:p=.8,down:_=0}={}){if(cn)return;let m=Math.max(1,Math.round((e-t)/Kw)),g=(e-t)/m,x=Math.floor(n/m0),y=(v,T)=>{let b=be(Ut(i(v,T+.05),i(v,T-.05),-1)),M=be(Ut(i(v+.05,T),i(v-.05,T),-1)),S=Ke(M,b);return S[2]<0&&(S=S.map(R=>-R),M=M.map(R=>-R)),[M,b,S]};for(let v=0;v<m;v++)for(let[T,b,M]of[["pan",t+(v+.25)*g,0],["cover",t+(v+.75)*g,.034]]){let S=lt(.92,1.06)*r;if(Vt){for(let R=0;R<x;R++){let w=R*m0;if(s&&!s(b,w+m0/2))continue;let[C,L,H]=y(b,w+.08),D=lt(-.02,.02)-.1,k=be(Ut(L,H,D)),F=be(Ut(C,L,lt(-.03,.03)));Tv(T,Ut(Ut(i(b,w-(Ge()<a?lt(.01,.05):0)),H,.055+M),C,lt(-.004,.004)),F,k,Ke(F,k)[2]<0?Ke(k,F):Ke(F,k),S*(1-h*Ri(-.2,.8,ii(b,w,1,.9))*.35),1,u&&w<f?u:null)}if(c&&(!s||s(b,.02))){let[R,w,C]=y(b,.05);Tv(T==="cover"?"disc":"drip",Ut(i(b,-.006),C,.05+M),R,w,C,S,1,u)}}else{let R=0,w=n;if(s){for(;R<n&&!s(b,R);)R+=.1;for(w=R;w<n&&s(b,w);)w+=.1}if(w-R<.1)continue;let C=Kn("lane"),L=C.k,H=3,D=T==="cover"?[[-.07,0,-.8],[-.04,.045,-.4],[.04,.045,.4],[.07,0,.8]]:[[-.09,.02,.3],[.09,.02,-.3]];for(let F=0;F<=H;F++){let z=u&&f<w-R?[R,R+f,R+f+.02,w][F]:nt(R,w,F/H),$=(u&&z-R<f+.01?u:lg.lane).map(G=>G*S),[U,,V]=y(b,ze(z,.05,n-.05));for(let[G,ot,dt]of D)C.point(Ut(Ut(i(b,z),U,G),V,.055+M+ot),be(Ut(V,U,dt)),b+G,z,$)}let[k]=y(b,n/2);C.grid(L,H+1,D.length,k[0]*y(b,n/2)[1][1]-k[1]*y(b,n/2)[1][0]>0)}}if(o){let[v,T]=y((t+e)/2,n/2),b=v[0]*T[1]-v[1]*T[0]>0;for(let[M,S]of[[.012,1],[-.012,-1]]){let R=Kn("board"),w=R.k,C=Vt?6:3,L=Math.max(2,Math.ceil((e-t)/(Vt?.8:2)));for(let k=0;k<=C;k++)for(let F=0;F<=L;F++){let z=nt(t,e,F/L),$=n*k/C;if(s)for(;$>0&&!s(z,$);)$-=.05;let U=y(z,ze($,.05,n-.05))[2];R.point(Ut(i(z,$),U,M),U.map(V=>V*S),$/2,z/2,Lr(d,"board"))}let H=y(t,.1),D=Ke(Ut(i(e,.1),i(t,.1),-1),H[1])[2]>0;R.grid(w,C+1,L+1,D===S>0)}}if(Vt&&l)for(let v=0;v<Math.round((e-t)/.24);v++){let T=t+.12+v*.24;if(T>e-.05||s&&!s(T,l*.7))continue;let b=y(T,.1)[2];Rt("timber",Ut(i(T,.03),b,-.05),Ut(i(T,l),b,-.05),.045,{sides:5,tint:p,cap:!0})}}var pu=[1,1,1];function Ev(i=!1){let t={},e=[Fn,Hi,Vt];Fn=cg,Vt=!0;let n=r=>{Hi={shapes:{}},r(Kn("s"));let a=Hi.shapes.s;for(let o=0;o<a.k;o++)a.c[o*4+3]=255;for(let o=0;o<a.k;o++)for(let l=0;l<3;l++)a.c[o*4+l]=200;return a},s=(r,a,o,l)=>c=>{let h=(r*r/4+a*a)/(2*a),u=Math.asin(Math.min(1,r/2/h)),f=p=>{let _=u*(p/l*2-1);return[[h*Math.sin(_),o*(h*Math.cos(_)-(h-a))],[Math.sin(_)*o,Math.cos(_)]]},d=c.k;for(let p of[0,m0+.045])for(let _=0;_<=l;_++){let[m,g]=f(_);c.point([m[0],p,m[1]],[g[0],0,g[1]],m[0],p,pu)}c.grid(d,2,l+1,!0),d=c.k;for(let p of[0,-.02])for(let _=0;_<=l;_++){let[m]=f(_);c.point([m[0],0,m[1]+p],[0,-1,0],m[0],p,pu)}c.grid(d,2,l+1,!1)};return t.pan=n(s(.19,.036,-1,i?2:3)),t.cover=n(s(.145,.05,1,i?3:5)),t.disc=n(r=>{let o=r.point([0,-.012,.004],[0,-1,0],.5,.5,pu),l=[];for(let c=0;c<=10;c++){let h=c/10*2*Math.PI,u=Math.cos(h),f=Math.sin(h);l.push(r.point([u*.07,-.01,f*.054],be([u*.5,-1,f*.5]),u*.07,f*.05,pu))}for(let c=0;c<10;c++)r.face(o,l[c],l[c+1])}),t.drip=n(r=>{let a=[[-.088,0],[-.06,-.045],[0,-.08],[.06,-.045],[.088,0],[0,-.03]].map(([o,l])=>r.point([o,-.008,l],[o*3,-.95,l],o,l,pu));for(let[o,l]of[[0,1],[1,2],[2,3],[3,4]])r.face(a[5],a[o],a[l])}),[Fn,Hi,Vt]=e,t}function st(i,t,e,{tint:n=1,R:s=_0,scale:r=1,skip:a="",grain:o=2,open:l=1}={}){if(cn){let p=[...e].sort((_,m)=>_-m);s===_0&&p[0]>.18&&p[1]>.5&&ts(t[0]-e[0]/2,t[0]+e[0]/2,t[1]-e[1]/2,t[1]+e[1]/2,t[2]-e[2]/2,t[2]+e[2]/2);return}let c=Kn(i),h=lt(.93,1.05),u=Lr(n,i).map(p=>p*h),f=[lt(),lt()],d=e.map(p=>p/2);for(let p=0;p<3;p++)for(let _ of[-1,1]){if(a.includes("xyz"[p]+(_<0?"-":"+")))continue;let[m,g]=[0,1,2].filter(b=>b!==p),x=p!==o?o:m,y=x===m?g:m,v=[0,0,0],T=c.k;v[p]=_;for(let b of[-1,1])for(let M of[-1,1]){let S=[0,0,0];S[m]=b*d[m],S[g]=M*d[g],S[p]=_*d[p],c.point(Ut(vs(s,S),t),vs(s,v),(S[y]+t[y])/r+f[0],(S[x]+t[x])/r+f[1],u,l)}c.grid(T,2,2,_>0==(p===1))}}function ce(i,t,e,n,{tint:s=1,scale:r=1,taper:a=1,closed:o=!1,open:l=1}={}){if(cn)return;let c=Kn(i),h=Lr(s,i),u=t.length,f=lt(),d=0,p=t.map((_,m)=>{let g=t[o?(m+u-1)%u:Math.max(0,m-1)],x=t[o?(m+1)%u:Math.min(u-1,m+1)],y=be(Ut(x,g,-1)),v=be(Math.abs(y[2])>.98?[1,0,0]:[y[1],-y[0],0]),T=Ke(v,y),b=nt(1,a,m/(u-1));return m&&(d+=Math.hypot(...Ut(_,t[m-1],-1))),{p:_,side:v,up:T[2]<0?T.map(M=>-M):T,k:b,run:d}});for(let[_,m,g,x]of[[[-1,1],[1,1],0,1],[[-1,1],[-1,-1],0,-1],[[1,1],[-1,1],1,0],[[-1,-1],[-1,1],-1,0]]){let y=c.k;for(let R of p)for(let w of[0,1])c.point(Ut(Ut(R.p,R.side,_[w]*e/2*R.k),R.up,m[w]*n/2*R.k),Ut(R.side.map(C=>C*g),R.up,x),w*(g?n:e)/r+f,R.run/r,h,l);let v=c.p,T=y*3,b=R=>[v[T+R*3],v[T+R*3+1],v[T+R*3+2]],M=Ke(Ut(b(2),b(0),-1),Ut(b(1),b(0),-1)),S=Pr(Ut(p[0].side.map(R=>R*g),p[0].up,x));c.grid(y,u,2,du(M,S)<0!==Fn.flip)}if(!o)for(let[_,m]of[[0,-1],[u-1,1]]){let g=p[_],x=be(Ke(g.up,g.side)).map(b=>b),y=be(Ut(t[_],t[_?_-1:1],-1)),v=c.k;for(let[b,M]of[[-1,-1],[-1,1],[1,-1],[1,1]])c.point(Ut(Ut(g.p,g.side,b*e/2*g.k),g.up,M*n/2*g.k),y,b*e/2,M*n/2,h,l);let T=Ke(g.side,g.up);c.grid(v,2,2,du(T,y)<0)}}var jw=(i,t)=>{let e=i.length-1,n=ze(t,0,1)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=i[Math.max(0,s-1)],o=i[s],l=i[s+1],c=i[Math.min(e,s+2)];return[0,1,2].map(h=>.5*(2*o[h]+(l[h]-a[h])*r+(2*a[h]-5*o[h]+4*l[h]-c[h])*r*r+(3*o[h]-a[h]-3*l[h]+c[h])*r**3))};function Ue(i,t,e,{rows:n=12,sides:s=8,tint:r=1,scale:a=1,cap:o=!0}={}){if(cn)return;Vt||(n=Math.max(3,Math.round(n/2)),s=Math.max(5,Math.round(s*.6)));let l=Kn(i),c=Lr(r,i),h=l.k,u=Array.from({length:n+1},(_,m)=>jw(t,m/n)),f=null,d=0,p=lt();for(let _=0;_<=n;_++){let m=be(Ut(u[Math.min(n,_+1)],u[Math.max(0,_-1)],-1));f=be(f?Ut(f,m,-du(f,m)):Ke(Math.abs(m[2])<.9?[0,0,1]:[1,0,0],m));let g=Ke(m,f);_&&(d+=Math.hypot(...Ut(u[_],u[_-1],-1)));for(let x=0;x<=s;x++){let y=x/s*2*Math.PI,v=Ut(f.map(b=>b*Math.cos(y)),g,Math.sin(y)),T=e(_/n,y);l.point(Ut(u[_],v,T),v,x/s*Math.max(1,Math.round(e(.2,0)*6.283/a*2)/2),d/a+p,c)}}if(l.grid(h,n+1,s+1,!0),o){let _=l.point(u[n],be(Ut(u[n],u[n-1],-1)),0,0,c);for(let m=0;m<s;m++)l.face(_,h+n*(s+1)+m,h+n*(s+1)+m+1)}}function Ne(i,t,e,n,s,{tint:r=1,uv:a=[0,0,1,1],open:o=1,both:l=!1}={}){if(cn)return;let c=Kn(i),h=be(Ke(Ut(e,t,-1),Ut(s,t,-1))),u=Lr(r,i);for(let f of l?[1,-1]:[1]){let d=h.map(_=>_*f),p=[c.point(t,d,a[0],a[1],u,o),c.point(e,d,a[2],a[1],u,o),c.point(n,d,a[2],a[3],u,o),c.point(s,d,a[0],a[3],u,o)];f>0?(c.face(p[0],p[1],p[2]),c.face(p[0],p[2],p[3])):(c.face(p[0],p[2],p[1]),c.face(p[0],p[3],p[2]))}}function Rn(i,t,e,n,s=n,r=.6){if(cn)return;let a=Kn("ao"),o=a.point([i,t,e+.012],[0,0,1],.5,.5,[r,r,r]),l=14,c=[];for(let h=0;h<=l;h++){let u=h/l*2*Math.PI;c.push(a.point([i+Math.cos(u)*n,t+Math.sin(u)*s,e+.012],[0,0,1],0,0,[0,0,0]))}for(let h=0;h<l;h++)a.face(o,c[h],c[h+1])}var og=new Map;function Fe(i,t,[e,n,s=0]=[0,0,0],{angle:r=0,size:a=1,tint:o=1,open:l=null}={}){if(og.set(i,t),cn){!Ir&&/lamp/.test(i)&&_i.lamps.push({name:i,p:Ci([e,n,s])});return}let c=Ys(0,0,r),h=a.length?a:[a,a,a],u=Ci([e,n,s]);Hi.stamps.push({name:i,m:[0,1,2].flatMap(f=>Pr(c[f]).map(d=>d*h[f])).concat(u),c:o.length?o:[o,o,o],a:l??M0(Ut(u,[0,0,.4]),[0,0,1])})}function wv(i,t){let e=[Fn,g0,Ia,mu];Fn=cg,Ir=!0,fg();try{return cn=!0,Dr(t,1,og.get(i)),cn=!1,Dr(t,1,og.get(i))}finally{cn=Ir=!1,[Fn,g0,Ia,mu]=e}}function Nr(i,t,e,n,s,r,{hole:a=null,tint:o=1,down:l=!1,s:c=2}={}){let h=(_,m,g,x)=>{if(m-_<.02||x-g<.02)return;let y=[_/c,g/c,m/c,x/c];l?Ne(i,[_,x,r],[m,x,r],[m,g,r],[_,g,r],{tint:o,uv:[y[0],y[3],y[2],y[1]]}):Ne(i,[_,g,r],[m,g,r],[m,x,r],[_,x,r],{tint:o,uv:y})};if(!a)return h(t,e,n,s);let[u,f,d,p]=a;h(t,u,n,s),h(f,e,n,s),h(u,f,n,d),h(u,f,p,s)}var bu={};g1(bu,{AMBER:()=>Mu,BLUE:()=>Fr,CREAM:()=>Lv,GLAZE:()=>es,GOLD:()=>Qw,GREEN:()=>E0,INK:()=>w0,JUMP:()=>vu,LIME:()=>On,LIME_D:()=>La,OCHRE:()=>$s,RED:()=>Ye,RED_D:()=>We,RED_L:()=>Ss,RISE:()=>Zs,ROOMS:()=>Ts,ROSE:()=>Or,WALLS:()=>Na,WHITE:()=>Ur,WOOD:()=>Pi,WOOD_L:()=>ns,awning:()=>vg,banner:()=>Ll,bars:()=>Nv,bed:()=>Uv,boat:()=>yg,bracket:()=>Dl,bracketHigh:()=>gg,buddha:()=>yu,camel:()=>Mg,column:()=>R0,crate:()=>Cn,curtain:()=>Sg,cushion:()=>xn,fruit:()=>Pl,jar:()=>He,lampTree:()=>C0,lantern:()=>je,leaf:()=>Cl,lion:()=>Ua,mat:()=>ys,mural:()=>Su,oilLamp:()=>ri,paintedScreen:()=>Il,platform:()=>bs,poleLamp:()=>is,rack:()=>xu,railing:()=>Te,roof:()=>A0,rug:()=>Js,sign:()=>xg,silks:()=>P0,stairs:()=>Fa,steps:()=>Br,stoneLamp:()=>Ks,strut:()=>_g,table:()=>xi});var Ye=[.36,.05,.026],We=[.22,.032,.018],Ss=[.46,.085,.045],Ur=[.76,.72,.64],Lv=[.62,.56,.46],E0=[.055,.19,.115],es=[.035,.16,.085],Mu=[.46,.22,.05],Qw=[.95,.62,.22],w0=[.02,.019,.018],On=[.5,.48,.44],La=[.36,.345,.32],Pi=[.2,.12,.07],ns=[.36,.25,.15],Fr=[.05,.12,.25],Or=[.55,.16,.18],$s=[.52,.34,.13],tA=()=>{let i=[[-.02,0,-.1],[-.16,0,.18],[-.17,0,.46],[-.06,0,.72],[.14,0,.88],[.34,0,.9]];if(ce("glaze",i,.26,.42,{tint:es,taper:.3}),Vt){ce("glaze",i.map(([t,e,n])=>[t*1.02-.12,e,n+.05]),.12,.2,{tint:Mu,taper:.4});for(let t of[-1,1])Rt("gold",[.02,t*.12,.16],[.02,t*.17,.16],.05,{sides:8})}st("glaze",[.02,0,0],[.42,.3,.3],{tint:es})};function A0({w:i,d:t,z:e=0,rise:n=3,over:s=1.6,type:r="hip",lift:a=.5,sag:o=.42,run:l=2,push:c=0,gable:h=.5,tails:u=1,edge:f=.5,rafters:d=1,ridge:p=1,soffit:_=Lv,tint:m=1}){let g=i/2+s,x=t/2+s,y=r==="skirt"?l:x,v=r==="skirt"?l:r==="hip"?x-c:r==="pyramid"?g:x,T=r==="gablehip"?h:r==="gable"?0:1,b=g-v*T,M=F=>n*((1-o)*F+o*F*F),S=(F,z)=>r==="gable"?0:a*Ri(.25,1,F)*F*F*Math.max(0,1-z*1.5)**2,R=F=>F<T?g-v*F:b+(r==="gable"?0:.45),w=(F,z,$,U,V)=>{let G=Math.hypot($,n)*1.01;return{len:G*V,P:(ot,dt)=>{let W=ze(dt/G,0,1.02),ct=ze(Math.abs(ot)/Math.max(.1,U(W)),0,1),pt=S(ct,W);return[ot,-(z-$*W+pt*.5),e+M(W)+pt]},keep:(ot,dt)=>{let W=dt/G,ct=U(W);return Math.abs(ot)<=ct+S(1,W)*.5+.02},long:F}},C=w(g,x,y,R,1),L=w(x,g,v,F=>x-y*F,T);Da(-g+.3,g-.3,-x+.3,x-.3,e+M(.12)+.05,e+M(.35)+.1);for(let[F,z]of[[C,[0,Math.PI]],...T>0?[[L,[Math.PI/2,-Math.PI/2]]]:[]])for(let $ of z)ut([0,0,0],{angle:$},()=>{let U=F.long+a*.5;S0(F.P,-U,U,F.len,{keep:F.keep,tint:m,under:!0,soffit:_,rafters:0,glaze:f?es:null,edge:f});let V=[];for(let G=0;G<=(Vt?28:12);G++){let ot=nt(-F.long,F.long,G/(Vt?28:12)),dt=F.P(ot,.02);V.push([dt[0]+Math.sign(ot)*S(ze(Math.abs(ot)/F.long,0,1),0)*.5,dt[1],dt[2]-.03])}if(ce("lacquer",V,.05,.13,{tint:We}),Vt&&d)for(let G=0,ot=Math.round(F.long*2/.36);G<=ot;G++){let dt=nt(-F.long+.15,F.long-.15,G/ot),W=(Lt,_t)=>Ut(F.P(dt,Lt),[0,0,1],-_t),ct=Math.min(s+.2,F.len*.9);if(!F.keep(dt,ct*.55))continue;let pt=F.keep(dt,ct)?ct:ct*.6;dg(W(.05,.1),W(Math.min(pt,.8),.1),.085,.085,{mat:"lacquer",tint:Ss,r:0}),Rt("lacquer",W(.42,.2),W(pt,.2),.055,{sides:6,tint:Ye}),Rt("lacquer",W(.405,.2),W(.42,.2),.056,{sides:6,tint:$s})}});if(!p)return M;let H=(F,z,$,U,V=8)=>Array.from({length:V+1},(G,ot)=>{let dt=nt($,U,ot/V),W=S(1,dt);return[F*(g-v*dt+W*.5),z*(x-y*dt+W*.5),e+M(dt)+W+.13]});if(r!=="gable")for(let F of[-1,1])for(let z of[-1,1]){let $=H(F,z,.02,T,10);if(ce("glaze",$,.2,.26,{tint:es}),ce("tile",$.map(U=>[U[0],U[1],U[2]+.15]),.12,.08),Vt){let U=$[0];st("glaze",[U[0],U[1],U[2]+.06],[.26,.26,.34],{tint:Mu,R:Ys(0,0,Math.PI/4)})}}let D=e+n,k=r==="gablehip"?b+.4:r==="gable"?g:g-v;if(r==="hip"||r==="gablehip"||r==="gable"){let F=Array.from({length:9},(z,$)=>{let U=$/4-1;return[U*k,0,D+.2+.1*U*U*u]});ce("tile",F,.24,.42,{tint:1.3}),ce("glaze",F.map(z=>[z[0],0,z[2]+.25]),.3,.1,{tint:es});for(let z of[-1,1])u&&Fe("owl",tA,[z*(k-.05),0,D+.1],{angle:z>0?Math.PI:0,size:u*1.25})}if(r==="gablehip"||r==="gable")for(let F of[-1,1]){for(let U of[-1,1]){let V=[];for(let G=0;G<=8;G++){let ot=nt(T,1,G/8);V.push([F*(b+(r==="gable"?-.15:.3)),U*(x-y*ot),e+M(ot)+.16])}ce("glaze",V,.2,.28,{tint:es}),ce("lacquer",V.map(G=>[G[0]+F*(r==="gable"?.16:.17),G[1],G[2]-.32]),.06,.36,{tint:Ye})}let z=x*(1-T),$=F*(r==="gable"?i/2:b-.02);r==="gablehip"&&ne("plaster",(U,V)=>{let G=nt(-z,z,U),ot=e+M(1-Math.abs(G)/x)-.02;return[$,G,nt(e+M(T)-.1,ot,V)]},12,2,{tint:Ur,flip:F<0,uv:(U,V,G)=>[G[1],G[2]]}),Vt&&(st("lacquer",[F*(b+(r==="gable"?.02:.5)),0,D-.42],[.05,.42,.75],{tint:We}),st("gold",[F*(b+(r==="gable"?.05:.53)),0,D-.4],[.03,.14,.14]))}return r==="pyramid"&&(Rt("stone",[0,0,D],[0,0,D+.35],.32,{r1:.22,sides:10}),Rt("gold",[0,0,D+.3],[0,0,D+1.05],.2,{sides:12,rows:10,bulge:F=>.05+.2*Math.sin(Math.PI*Math.min(1,F*1.15))**1.5*(1-F*.4),keep:!0})),M}var vu=.36,Zs=.29,gg=i=>.24+i*Zs+.1,T0=(i,t,e,n=1)=>{st("lacquer",[i,t,e+.085*n],[.22*n,.22*n,.09*n],{tint:Ss}),Vt&&st("lacquer",[i,t,e+.02*n],[.15*n,.15*n,.05*n],{tint:Ss})},Av=(i,t,e,n)=>{if(st("lacquer",[i,t,e+.085],[n,.13,.17],{tint:Ye,grain:0}),Vt)for(let s of[-1,1])st("lacquer",[i+s*(n/2+.03),t,e+.125],[.07,.128,.09],{tint:$s})},eA=(i,t)=>()=>{st("lacquer",[0,0,.17],[.4,.4,.14],{tint:Ss}),st("lacquer",[0,0,.05],[.28,.28,.1],{tint:Ss});for(let e=0;e<i;e++){let n=.24+e*Zs,s=vu*(e+1);st("lacquer",[0,(.3-s)/2,n+.085],[.14,s+.42,.17],{tint:Ye,grain:1}),Vt&&st("lacquer",[0,-s-.135,n+.085],[.13,.03,.16],{tint:$s}),Av(0,0,n,1+e%2*.42);for(let r of[-1,0,1])T0(r*(.44+e%2*.2),0,n+.17);if(e%2===1||e===i-1){Av(0,-s,n+Zs-.03,1.02);for(let r of[-1,0,1])T0(r*.44,-s,n+Zs+.12,.9)}else T0(0,-s,n+.17)}if(t&&i>2)for(let e of[0,.3])dg([0,.4,.24+i*Zs+.18+e],[0,-vu*i-.42-e*.4,.24+(i-1)*Zs-.12+e],.13,.17,{mat:"lacquer",tint:Ye,r:0})},Dl=(i,t,{angle:e=0,size:n=1,slant:s=!0}={})=>Fe(`bracket${i}${s}`,eA(i,s),t,{angle:e,size:n}),_g=(i,t,e,n)=>Fe("strut",()=>{for(let s of[-1,1])ce("lacquer",[[s*.52,0,.04],[s*.34,0,.3],[s*.12,0,.66],[0,0,.84]],.1,.14,{tint:Ye});T0(0,0,.84)},[i,t,e],{size:[1,1,n]});function R0(i,t,e,n,s=.21,{tint:r=Ye,base:a=!0}={}){let o=Vt;a&&(st("stone",[i,t,e+.03],[s*4,s*4,.1],{tint:On}),Rt("stone",[i,t,e+.06],[i,t,e+.2],s*1.7,{sides:o?16:8,rows:4,tint:On,bulge:l=>s*(1.75-.5*l*l)})),Rt("lacquer",[i,t,e+(a?.18:0)],[i,t,e+n],s,{sides:o?16:8,rows:o?6:2,tint:r,keep:!0,cap:!1,bulge:l=>s*(1-.16*Ri(.35,1,l))}),Xe(i-s,i+s,t-s,t+s,e,e+n)}var Na={open(){},wall(i,t){st("plaster",[0,0,t/2],[i,.24,t],{tint:Ur,scale:2.2}),st("stone",[0,0,.16],[i,.3,.32],{tint:La}),t>2.6&&st("lacquer",[0,0,t*.62],[i,.28,.16],{tint:Ye,grain:0})},window(i,t){let e=Math.min(i-.7,2.6),n=t*.4,s=t*.6;st("plaster",[0,0,(s-n/2)/2],[i,.24,s-n/2],{tint:Ur,scale:2.2}),st("stone",[0,0,.16],[i,.3,.32],{tint:La}),st("plaster",[0,0,(t+s+n/2)/2],[i,.24,t-s-n/2],{tint:Ur,scale:2.2});for(let r of[-1,1])i-e>.1&&st("plaster",[r*(i+e)/4,0,s],[(i-e)/2,.24,n],{tint:Ur,scale:2.2});Nv(e,n,s)},door(i,t){let e=Math.min(i-.5,2.8),n=Math.min(t*.8,3.4);Rv(i,t,e,n),Cv(e,n);for(let s of[-1,1])ut([s*e/2,.04,.12],{angle:0},()=>Cl(-s,e/2,n-.14))},ajar(i,t){let e=Math.min(i-.5,2.8),n=Math.min(t*.8,3.4);Rv(i,t,e,n),Cv(e,n);for(let s of[-1,1])ut([s*e/2,.04,.12],{angle:-s*1.25},()=>Cl(-s,e/2,n-.14))},glow(i,t){Na.wall(i,t*.3);let e=t*.65,n=t*.7;st("lacquer",[0,0,t*.3],[i,.3,.14],{tint:Ye,grain:0}),Ne("window",[-i/2,0,e-n/2],[i/2,0,e-n/2],[i/2,0,e+n/2],[-i/2,0,e+n/2],{both:!0});let s=Math.max(6,Math.round(i/.16));if(Vt)for(let r=1;r<s;r++)st("lacquer",[-i/2+i*r/s,-.04,e],[.045,.05,n],{tint:E0});for(let r of[-1,0,1])st("lacquer",[r*i/2,-.03,e],[.12,.12,n],{tint:Ye})}},Rv=(i,t,e,n)=>{for(let s of[-1,1])i-e>.1&&st("plaster",[s*(i+e)/4,0,n/2],[(i-e)/2,.24,n],{tint:Ur,scale:2.2});st("plaster",[0,0,(t+n)/2],[i,.24,t-n],{tint:Ur,scale:2.2})},Cv=(i,t)=>{for(let e of[-1,1])st("lacquer",[e*(i/2+.08),0,t/2],[.18,.34,t+.1],{tint:We});if(st("lacquer",[0,0,t+.06],[i+.44,.36,.2],{tint:We,grain:0}),st("stone",[0,0,.06],[i+.3,.44,.14],{tint:On}),Vt)for(let e of[-.3,.3])st("gold",[e*i,-.2,t+.06],[.13,.06,.13])};function Cl(i,t,e){if(st("lacquer",[i*t/2,0,e/2],[t-.02,.09,e],{tint:Ye}),!Vt)return;let n=Math.max(3,Math.round(e/.62)),s=Math.max(3,Math.round(t/.24));for(let r=0;r<n;r++)for(let a=0;a<s;a++)for(let o of[-1,1])Fe("stud",()=>Rt("gold",[0,0,0],[0,-.045,0],.045,{sides:7,rows:2,bulge:l=>.045*Math.sqrt(1-l*l*.9)}),[i*t*(a+.5)/s,o*.044,e*(r+.6)/(n+.2)],{angle:o>0?Math.PI:0,open:1});Rt("gold",[i*(t-.16),-.06,e*.44],[i*(t-.16),-.1,e*.44],.09,{sides:10})}function Nv(i,t,e){let n=Math.max(5,Math.round(i/.15));Ne("window",[-i/2,.02,e-t/2],[i/2,.02,e-t/2],[i/2,.02,e+t/2],[-i/2,.02,e+t/2],{both:!0});for(let s of[-1,1])st("lacquer",[s*(i/2+.05),0,e],[.13,.32,t+.26],{tint:Ye}),st("lacquer",[0,0,e+s*(t/2+.06)],[i+.4,.34,.13],{tint:Ye,grain:0});if(Vt)for(let s=1;s<n;s++)st("lacquer",[-i/2+i*s/n,-.07,e],[.055,.055,t],{tint:E0,R:void 0});else Ne("lacquer",[-i/2,-.05,e-t/2],[i/2,-.05,e-t/2],[i/2,-.05,e-t/6],[-i/2,-.05,e-t/6],{tint:E0})}function bs(i,t,e,n,s,r,{mat:a="brick",top:o="slab",skirt:l=!0}={}){let c=t-i,h=n-e,u=r-s,f=(i+t)/2,d=(e+n)/2;st(a,[f,d,(s+r)/2],[c-.12,h-.12,u-.06],{skip:"z-z+",scale:1.6}),Ne(o,[i+.3,e+.3,r],[t-.3,e+.3,r],[t-.3,n-.3,r],[i+.3,n-.3,r]),ts(i,t,e,n,s,r);for(let[p,_,m,g]of[[f,e+.17,c,0],[f,n-.17,c,0],[i+.17,d,h-.68,1],[t-.17,d,h-.68,1]]){let x=Math.max(1,Math.round(m/1.7));for(let y=0;y<x;y++){let v=-m/2+m*(y+.5)/x,T=m/x-.012;rn("stone",g?[p,_+v,r-.1]:[p+v,_,r-.1],g?[.36,T,.2]:[T,.36,.2],{tint:On,grain:g?1:0,r:.02,keep:!0}),u>1.2&&rn("stone",g?[p,_+v,s+.12]:[p+v,_,s+.12],g?[.42,T,.24]:[T,.42,.24],{tint:La,grain:g?1:0,r:.02,keep:!0}),u>1.2&&y&&st("stone",g?[p,_-m/2+m*y/x,(s+r)/2]:[p-m/2+m*y/x,_,(s+r)/2],g?[.34,.2,u-.3]:[.2,.34,u-.3],{tint:On})}}if(l)for(let[p,_,m,g]of[[f,e,c/2,.6],[f,n,c/2,.6],[i,d,.6,h/2],[t,d,.6,h/2]])Rn(p,_,s,m,g,.45)}function Br(i,t,e,n,s,{run:r=.34,ramp:a=0,cheeks:o=!0}={}){let l=Math.max(1,Math.round((s-n)/.165)),c=(s-n)/l,h=l*r;for(let u=0;u<l;u++)for(let[f,d]of a?[[i-(e+a)/4,(e-a)/2],[i+(e+a)/4,(e-a)/2]]:[[i,e]])rn("stone",[f,t-h+(u+.5)*r+.02,n+c*(u+.5)],[d,r+.04,c],{tint:On,grain:0,r:.015,keep:!0});if(a&&ne("carved",(u,f)=>[nt(i-a/2,i+a/2,u),nt(t-h,t,f),nt(n,s,f)+.1],1,4,{uv:(u,f)=>[u,f*h/a],tint:On}),gu(i-e/2,i+e/2,t-h,t+.35,n,s),o)for(let u of[i-e/2-.2,i+e/2+.2,...a?[i-a/2,i+a/2]:[]])ce("stone",[[u,t-h-.15,n+.06],[u,t,s+.06]],u===i-a/2||u===i+a/2?.16:.4,.22,{tint:On}),Math.abs(u-i)>e/2&&ne("brick",(f,d)=>[u,nt(t-h,t,f),nt(n,nt(n,s,f),d)],1,1,{flip:u>i,uv:(f,d,p)=>[p[1]/1.6,p[2]/1.6]}),Math.abs(u-i)>e/2&&ne("brick",(f,d)=>[u,nt(t-h,t,f),nt(n,nt(n,s,f),d)],1,1,{flip:u<i,uv:(f,d,p)=>[p[1]/1.6,p[2]/1.6]});return h}var nA=()=>{rn("lacquer",[0,0,.53],[.13,.13,1.06],{tint:Ye,r:.012}),Rt("gold",[0,0,1.06],[0,0,1.26],.075,{sides:10,rows:6,bulge:i=>.085*Math.sin(Math.PI*(.18+i*.8)),keep:!0})};function Te(i,{span:t=1.7}={}){for(let e=0;e<i.length-1;e++){let n=i[e],s=i[e+1],r=Math.hypot(s[0]-n[0],s[1]-n[1]),a=Math.max(1,Math.round(r/t)),o=c=>[0,1,2].map(h=>nt(n[h],s[h],c)),l=(c,h)=>[c[0],c[1],c[2]+h];if(!(r<.2)){{let h=Math.abs(s[0]-n[0])<.1?.05:0,u=Math.abs(s[1]-n[1])<.1?.05:0;Xe(Math.min(n[0],s[0])-h,Math.max(n[0],s[0])+h,Math.min(n[1],s[1])-u,Math.max(n[1],s[1])+u,Math.min(n[2],s[2]),Math.max(n[2],s[2])+.95)}for(let c=0;c<=a;c++)(c<a||e===i.length-2)&&Fe("post",nA,o(c/a),{angle:Math.atan2(s[1]-n[1],s[0]-n[0])});if(ce("lacquer",[l(n,.95),l(s,.95)],.1,.09,{tint:Ss}),ce("lacquer",[l(n,.68),l(s,.68)],.07,.07,{tint:Ye}),ce("lacquer",[l(n,.14),l(s,.14)],.08,.09,{tint:Ye}),Vt)for(let c=0;c<a;c++){let h=(f,d)=>l(o((c+f)/a),d),u=(f,d,p,_)=>ce("lacquer",[h(f,d),h(p,_)],.045,.045,{tint:Ye});Math.abs(s[2]-n[2])<.6;for(let f of[.28,.5,.72])u(f,.68,f,f===.5?.95:.14);u(.06,.41,.28,.41),u(.72,.41,.94,.41),u(.28,.5,.6,.5),u(.4,.32,.72,.32),u(.4,.14,.4,.32),u(.6,.5,.6,.68)}}}}var b0=(i,t,e=1.15)=>()=>{Rt("lantern",[0,0,-i*e],[0,0,i*e],i,{sides:Vt?16:8,rows:Vt?10:5,tint:t,keep:!0,cap:!1,bulge:n=>i*(.52+.48*Math.sin(Math.PI*n)**.6)});for(let n of[-1,1])Rt("gold",[0,0,n*i*e-.03],[0,0,n*i*e+.03],i*.56,{sides:12,keep:!0});if(Vt){for(let n=0;n<8;n++){let s=n/8*2*Math.PI;ce("lacquer",Array.from({length:7},(r,a)=>{let o=a/6,l=i*(.53+.48*Math.sin(Math.PI*o)**.6);return[Math.cos(s)*l,Math.sin(s)*l,nt(-1,1,o)*i*e]}),.012,.012,{tint:We})}Rt("silk",[0,0,-i*e-.03],[0,0,-i*e-.42*i-.15],.035,{r1:.06,sides:6}),Rt("iron",[0,0,i*e],[0,0,i*e+.18],.01,{sides:4})}},iA={red:b0(.24,[1,.24,.1]),warm:b0(.22,[1,.66,.34]),small:b0(.13,[1,.6,.28]),big:b0(.42,[1,.3,.12],1.05)},je=(i,t,e)=>Fe(`lamp-${i}`,iA[i],t,{open:1,angle:Ge()*6,...e}),is=(i,t,e=0,n=0)=>{Xe(i-.2,i+.2,t-.2,t+.2,e,e+3),Fe("pole",()=>{st("stone",[0,0,.18],[.5,.5,.36],{tint:On}),Rt("lacquer",[0,0,.3],[0,0,3.5],.07,{r1:.055,tint:We,keep:!0}),ce("lacquer",[[-.1,0,3.3],[.35,0,3.42],[.72,0,3.34]],.07,.09,{tint:We}),Rt("gold",[0,0,3.5],[0,0,3.7],.07,{r1:.01,sides:8}),Rn(0,0,0,.6,.6)},[i,t,e],{angle:n}),je("red",Ut([i,t,e],vs(Ys(0,0,n),[.68,0,2.86])))},Ks=(i,t,e=0,n=1)=>Xe(i-.4*n,i+.4*n,t-.4*n,t+.4*n,e,e+2)||Fe("stonelamp",()=>{Rn(0,0,0,.9,.9);for(let[s,r,a,o]of[[.62,0,.18,8],[.5,.18,.16,8]])Rt("stone",[0,0,r],[0,0,r+a],s,{sides:o,tint:On,keep:!0});Rt("stone",[0,0,.32],[0,0,1.5],.2,{sides:12,rows:12,tint:On,keep:!0,bulge:s=>.17+.05*Math.sin(s*28)*.4+.12*Math.max(0,1-s*5)+.1*Math.max(0,s*5-4)}),Rt("stone",[0,0,1.5],[0,0,1.72],.3,{r1:.48,sides:8,tint:On,keep:!0});for(let s=0;s<8;s++){let r=(s+.5)/8*2*Math.PI;st("stone",[Math.cos(r)*.33,Math.sin(r)*.33,1.98],[.1,.1,.54],{tint:On,R:Ys(0,0,r)})}Rt("glow",[0,0,1.76],[0,0,2.2],.22,{sides:8,keep:!0}),Rt("stone",[0,0,2.24],[0,0,2.62],.72,{r1:.16,sides:8,rows:4,tint:La,keep:!0,bulge:s=>.72*(1-s)**1.4+.12}),Rt("stone",[0,0,2.6],[0,0,2.95],.12,{sides:8,rows:5,tint:On,bulge:s=>.05+.1*Math.sin(Math.PI*s)})},[i,t,e],{size:n});function C0(i,t,e=0,n=9){ut([i,t,e],{},()=>{Rn(0,0,0,2.2),bs(-1.6,1.6,-1.6,1.6,0,.5),Rt("lacquer",[0,0,.5],[0,0,n],.16,{r1:.08,tint:Ye,keep:!0,rows:4}),Rt("gold",[0,0,n],[0,0,n+.8],.14,{sides:10,rows:8,keep:!0,bulge:s=>.03+.15*Math.sin(Math.PI*s)**2});for(let s=0;s<6;s++){let r=nt(2.3,n-.4,s/5),a=nt(2.35,.7,(s/5)**.9),o=Math.round(nt(14,6,s/5));ce("gold",Array.from({length:25},(l,c)=>{let h=c/24*2*Math.PI;return[Math.cos(h)*a,Math.sin(h)*a,r]}),.05,.07);for(let l=0;l<o;l++){let c=(l+s*.5)/o*2*Math.PI;l%2===0&&ce("lacquer",[[0,0,r+.45],[Math.cos(c)*a*.5,Math.sin(c)*a*.5,r+.3],[Math.cos(c)*a,Math.sin(c)*a,r]],.05,.06,{tint:Ye}),je("small",[Math.cos(c)*a,Math.sin(c)*a,r-.24]),Vt&&l%2&&Ne(s%2?"silkA":"silkB",[Math.cos(c)*a-.06,Math.sin(c)*a,r-.95],[Math.cos(c)*a+.06,Math.sin(c)*a,r-.95],[Math.cos(c)*a+.06,Math.sin(c)*a,r-.42],[Math.cos(c)*a-.06,Math.sin(c)*a,r-.42],{both:!0})}}})}function xg(i,t,e){if(rn("lacquer",[0,.05,0],[t+.24,.12,e+.24],{tint:We,r:.02,keep:!0}),Vt)for(let n of[-1,1])st("gold",[0,-.02,n*(e/2+.05)],[t+.16,.05,.05]),st("gold",[n*(t/2+.05),-.02,0],[.05,.05,e+.16]);Ne(i,[-t/2,-.03,-e/2],[t/2,-.03,-e/2],[t/2,-.03,e/2],[-t/2,-.03,e/2],{tint:[1,1,1]})}function Ll(i,t,e,n,s="silkA",r=0){ut([i,t,e],{angle:r},()=>{st("stone",[0,0,.25],[.6,.6,.5],{tint:On}),Rt("lacquer",[0,0,.4],[0,0,n],.075,{r1:.045,tint:We,keep:!0}),Rt("gold",[0,0,n],[0,0,n+.4],.1,{r1:.01,sides:8,keep:!0}),ce("lacquer",[[0,0,n-.25],[.95,0,n-.15]],.05,.06,{tint:We}),ne(s,(a,o)=>[.12+o*.72,.05*Math.sin(a*9+i)*a,n-.25-a*n*.62],14,3,{both:!0,tint:[1,1,1],uv:(a,o)=>[o,1-a]})})}function vg(i,t,e,n="stripeA"){for(let s of[-1,1])for(let r of[-1,1])Rt("timber",[s*i/2,r*t/2,0],[s*i/2,r*t/2,e-(r<0?.35:0)],.045,{sides:7,tint:ns,keep:!0});ne(n,(s,r)=>[nt(-i/2-.15,i/2+.15,s),nt(-t/2-.35,t/2+.1,r),e-.35+.35*r-.16*Math.sin(Math.PI*s)*Math.sin(Math.PI*r)-.06*(1-r)],12,8,{both:!0,tint:[1,1,1],uv:(s,r)=>[s*i/1.2,r]}),ne(n,(s,r)=>[nt(-i/2-.15,i/2+.15,s),-t/2-.35+.02*Math.sin(s*40),e-.41-r*(.2+.05*Math.sin(s*Math.PI*14))],28,1,{both:!0,tint:[1,1,1],uv:s=>[s*i/1.2,.02]})}var _u=(i,t,e,n,s=14)=>()=>Rt(i,[0,0,0],[0,0,e],.1,{sides:s,rows:10,tint:t,bulge:n,keep:!0}),sA={jar:_u("glaze",Mu,.6,i=>.09+.17*Math.sin(Math.PI*Math.min(1,i*.92+.12))**.8),green:_u("glaze",es,.5,i=>.07+.16*Math.sin(Math.PI*Math.min(1,i*.9+.14))),white:_u("glaze",[.6,.56,.44],.42,i=>i>.72?.05+.05*(i-.72)*4:.06+.13*Math.sin(Math.PI*Math.min(1,i*1.15+.1))),vat:_u("clay",[.2,.11,.07],.85,i=>.22+.22*Math.sin(Math.PI*Math.min(.9,i*.75+.15))),basket:_u("straw",[.45,.32,.17],.34,i=>.2+.12*i)},He=(i,t,e,n,s=1)=>i==="vat"&&Xe(t-.3*s,t+.3*s,e-.3*s,e+.3*s,n,n+.85)||Fe(`jar-${i}`,sA[i],[t,e,n],{size:s*(.88+Ge()*.24),tint:.8+Ge()*.3}),Pl=(i,t,e,n)=>{He("basket",i,t,e),Fe("fruit",()=>{for(let s=0;s<16;s++){let r=s*2.4,a=.055*Math.sqrt(s),o=.36+.09*(1-a*3);Rt("skinfruit",[Math.cos(r)*a,Math.sin(r)*a,o-.07],[Math.cos(r)*a,Math.sin(r)*a,o+.07],.07,{sides:8,rows:5,tint:1,bulge:l=>.07*Math.sin(Math.PI*ze(l,.06,.94))})}},[i,t,e],{tint:n})},P0=(i,t,e,n=6)=>{for(let s=0;s<n;s++){let r=s<3?0:s<5?1:2,a=s<3?s-1:s<5?s-3.5:0;Fe("bolt",()=>{Rt("silkroll",[0,-.42,.1],[0,.42,.1],.1,{sides:12,tint:1,keep:!0}),Rt("timber",[0,-.46,.1],[0,.46,.1],.025,{sides:6})},[i+a*.21,t,e+r*.17],{tint:[[.5,.07,.06],[.62,.36,.06],[.06,.22,.2],[.42,.1,.26],[.1,.13,.38],[.6,.52,.36],[.16,.3,.1]][Math.floor(Ge()*7)]})}},Cn=(i,t,e,n=.7,s=0)=>Xe(i-n/2,i+n/2,t-n/2,t+n/2,e,e+n)||Fe("crate",()=>{rn("board",[0,0,.5],[.96,.96,.96],{tint:ns,r:.01,keep:!0});for(let r of[-1,1])for(let a of[.08,.92])st("timber",[0,r*.49,a],[1.02,.05,.1],{tint:Pi,grain:0}),st("timber",[r*.49,0,a],[.05,1.02,.1],{tint:Pi,grain:1})},[i,t,e],{size:n,angle:s}),xi=(i,t,e,n,s,r=.8,a=0)=>ut([i,t,e],{angle:a},()=>{Xe(-n/2,n/2,-s/2,s/2,0,Math.max(r,.6)),rn("timber",[0,0,r],[n,s,.07],{tint:Pi,grain:0,keep:!0});for(let o of[-1,1])for(let l of[-1,1])st("timber",[o*(n/2-.08),l*(s/2-.08),r/2],[.08,.08,r],{tint:Pi})}),rA=()=>{let i=Mu,t=[.56,.46,.28],e=es,n=(s,r,a,o=i)=>Ue("glaze",s,l=>nt(r,a,l),{rows:12,sides:12,tint:o});Ue("glaze",[[-.95,0,1.62],[-.6,0,1.6],[0,0,1.55],[.5,0,1.58],[.85,0,1.66]],s=>.12+.36*Math.sin(Math.PI*ze(s*.86+.09,0,1))**.6,{rows:18,sides:16,tint:i});for(let[s,r]of[[-.42,.62],[.36,.66]])Ue("glaze",[[s,0,1.75],[s+.03,0,2.05],[s-.02,0,1.75+r]],a=>.27*(1-a)**.7+.05,{rows:10,sides:12,tint:t});Ue("glaze",[[.75,0,1.6],[1.12,0,1.45],[1.42,0,1.7],[1.5,0,2.2],[1.42,0,2.62]],s=>nt(.27,.125,s),{rows:18,sides:12,tint:i}),Ue("glaze",[[.95,0,1.36],[1.3,0,1.4],[1.58,0,1.75]],s=>.1*(1-s*.4),{rows:8,sides:8,tint:t}),Ue("glaze",[[1.32,0,2.62],[1.5,0,2.72],[1.74,0,2.68],[1.98,0,2.62]],s=>.15-.055*s+.02*Math.sin(s*9),{rows:12,sides:10,tint:i});for(let s of[-1,1])n([[1.38,s*.1,2.74],[1.33,s*.15,2.88]],.045,.015),Rt("dark",[1.6,s*.125,2.74],[1.6,s*.145,2.74],.022,{sides:6});for(let[s,r,a]of[[.68,-1,.05],[.72,1,-.06],[-.76,-1,-.05],[-.72,1,.06]]){let o=s<0?-.12:.05;Ue("glaze",[[s,r*.2,1.62],[s+o,r*.23,1.15],[s-o*.6+a,r*.23,.78],[s+a,r*.23,.36],[s+a,r*.23,.08]],l=>l<.35?nt(.21,.1,l/.35):.075+.028*Math.exp(-(((l-.5)/.07)**2)),{rows:18,sides:10,tint:i}),Rt("glaze",[s+a+.03,r*.23,0],[s+a+.02,r*.23,.12],.13,{r1:.08,sides:10,tint:t})}ne("glaze",(s,r)=>{let a=nt(-1.9,1.9,s);return[nt(-.72,.66,r),Math.sin(a)*.51,1.6+Math.cos(a)*.47]},16,6,{both:!0,tint:e});for(let s of[-1,1])rn("glaze",[-.03,s*.6,1.62],[.95,.24,.62],{r:.1,seg:.1,tint:[.5,.3,.1],keep:!0}),Ue("glaze",[[-.5,s*.62,1.98],[.44,s*.62,1.98]],()=>.12,{tint:e,sides:10});Ue("glaze",[[-1,0,1.7],[-1.16,0,1.45],[-1.14,0,1.05]],s=>.045+.02*s,{tint:t})},Mg=(i,t,e,n=0,s=1)=>Fe("camel",rA,[i,t,e],{angle:n,size:s}),aA=()=>{let i=On,t=(e,n,s)=>Ue("stone",e,n,{rows:12,sides:12,tint:i,scale:.8,...s});t([[-.42,0,.3],[-.2,0,.62],[.1,0,1],[.2,0,1.32]],e=>nt(.36,.27,e)),t([[.05,0,1.4],[.25,0,1.52],[.48,0,1.5]],e=>.3-.1*e);for(let e=0;e<22;e++){let n=e/22*2*Math.PI*2,s=e<11?.31:.24;Rt("stone",[.02-(e>10)*.12,Math.cos(n)*s,1.4+Math.sin(n)*s-.05],[.02-(e>10)*.12,Math.cos(n)*s*1.02,1.5+Math.sin(n)*s],.09,{sides:7,rows:4,tint:i,bulge:r=>.1*Math.sin(Math.PI*ze(r,.1,.9))})}for(let e of[-1,1])t([[.22,e*.2,1.05],[.36,e*.23,.6],[.36,e*.23,.1]],n=>nt(.17,.1,n)),t([[.36,e*.23,.08],[.52,e*.23,.07]],()=>.12,{rows:4}),t([[-.4,e*.26,.4],[-.1,e*.32,.5],[.08,e*.32,.12]],n=>nt(.28,.13,n)),t([[.05,e*.32,.08],[.3,e*.33,.07]],()=>.1,{rows:4}),Rt("stone",[.49,e*.1,1.58],[.55,e*.11,1.58],.05,{sides:8,tint:La});t([[.46,0,1.4],[.6,0,1.38]],()=>.12,{rows:4}),t([[-.6,0,.3],[-.82,0,.6],[-.66,0,1]],e=>.07+.06*Math.sin(e*3)),rn("stone",[0,0,-.3],[1.5,.95,.6],{tint:La,r:.03,keep:!0})},Ua=(i,t,e,n,s=1)=>{Fe("lion",aA,[i,t,e+.6*s],{angle:n,size:s}),Rn(i,t,e,1.1*s,1.1*s),Xe(i-.7*s,i+.7*s,t-.7*s,t+.7*s,e,e+2)},yu=(i,t,e,n=1)=>Fe("buddha",()=>{let s=(a,o,l)=>Ue("gold",a,o,{rows:12,sides:16,...l});for(let a=0;a<2;a++)for(let o=0;o<16;o++){let l=(o+a*.5)/16*2*Math.PI,c=.95-a*.06;Ue("gold",[[Math.cos(l)*c*.75,Math.sin(l)*c*.75,.05+a*.16],[Math.cos(l)*c,Math.sin(l)*c,.12+a*.16],[Math.cos(l)*c*1.04,Math.sin(l)*c*1.04,.3+a*.16]],h=>.14*Math.sin(Math.PI*ze(h*.8+.15,0,1)),{rows:5,sides:7,tint:[.75,.45,.16]})}Rt("gold",[0,0,0],[0,0,.5],.82,{sides:20}),s([[-.75,0,.62],[0,-.18,.62],[.75,0,.62]],a=>.14+.12*Math.sin(Math.PI*a)),s([[-.62,-.3,.6],[0,-.52,.62],[.62,-.3,.6]],()=>.14),s([[0,.06,.55],[0,.04,1.1],[0,.02,1.62],[0,0,1.84]],a=>a<.7?.4+.08*Math.sin(a*5):nt(.42,.13,(a-.7)/.3),{rows:16}),s([[0,-.02,1.8],[0,-.03,2.05],[0,-.02,2.3],[0,0,2.44]],a=>.115+.13*Math.sin(Math.PI*ze(a*.95+.02,0,1)),{rows:14});for(let a of[-1,1])Ue("ink",[[a*.03,-.262,2.15],[a*.075,-.262,2.135],[a*.125,-.235,2.15]],()=>.009,{rows:6,sides:5}),Ue("ink",[[a*.025,-.262,2.2],[a*.08,-.262,2.225],[a*.14,-.228,2.2]],()=>.007,{rows:6,sides:5});s([[0,-.255,2.2],[0,-.285,2.11],[0,-.262,2.085]],a=>.016+.014*a,{rows:5,sides:8}),Ue("lacquer",[[-.05,-.243,2.03],[0,-.26,2.024],[.05,-.243,2.03]],a=>.013*Math.sin(Math.PI*ze(a,.1,.9)),{rows:6,sides:6}),Rt("ink",[0,.02,2.235],[0,.03,2.6],.22,{sides:18,rows:10,bulge:a=>a<.55?.262*Math.sqrt(1-(a/.9)**2):.1*Math.sqrt(Math.max(.01,1-((a-.5)/.5)**2))});for(let a of[-1,1])s([[a*.42,.02,1.6],[a*.6,-.04,1.2],[a*.42,-.36,.86],[a*.06,-.48,.82]],o=>nt(.16,.085,o)),s([[a*.24,0,2.14],[a*.25,0,1.92]],()=>.04,{rows:3});let r=26;for(let a=0;a<2;a++){let o=a?[0,.3,2.12,.55]:[0,.34,1.2,1.15];Rt(a?"gold":"halo",[o[0],o[1],o[2]],[o[0],o[1]+.03,o[2]],o[3],{sides:r,tint:a?[.8,.5,.2]:1,keep:!0})}},[i,t,e],{size:n});function yg(i=9,t=2.4,{cabin:e=!0,sail:n=!1,tint:s=We}={}){let r=(a,o,l=0)=>{let c=a*2-1,h=(1-Math.abs(c)**2.6)**.62,u=(o-.5)*Math.PI*1.02;return[c*i/2*(1+.05*Math.cos(u)),Math.sin(u)*(t/2*h+.1+l),-.42*Math.cos(u)*(.4+.6*h)+.42+.75*Math.abs(c)**3.2]};ne("lacquer",(a,o)=>r(a,o),26,12,{tint:s,uv:(a,o)=>[o*2.4,a*i]}),ne("board",(a,o)=>r(a,o,-.06),26,12,{tint:Pi,flip:!0,uv:(a,o)=>[o*2.4,a*i]});for(let a of[0,1])ce("lacquer",Array.from({length:27},(o,l)=>{let c=r(l/26,a);return[c[0],c[1],c[2]+.04]}),.12,.1,{tint:Ss});if(rn("board",[0,0,.3],[i*.78,t*.86,.05],{tint:ns,grain:0,keep:!0,r:0}),e){let a=i*.42,o=t*.72;for(let l of[-1,-.33,.33,1])for(let c of[-1,1])Rt("lacquer",[l*a/2,c*o/2,.3],[l*a/2,c*o/2,2.2],.05,{tint:Ye,sides:8,keep:!0});for(let l of[-1,1])if(Te([[-a/2,l*o/2,.02],[a/2,l*o/2,.02]],{span:a/3}),Vt)for(let c of[-1,0,1])oA(c*a/3,l*o/2,2.1,a/3-.12,.55);ut([0,0,2.2],{},()=>A0({w:a,d:o,z:-.05,rise:.62,over:.36,type:"gablehip",lift:.14,tails:.32,edge:.2,rafters:0,gable:.55})),je("red",[a/2+.3,0,1.85],{size:.8}),je("red",[-a/2-.3,0,1.85],{size:.8}),xi(0,0,.32,.9,.6,.45)}else{for(let a=0;a<5;a++)Cn(-i*.22+a*.8,(a%2-.5)*.5,.32,.62,a);He("vat",i*.24,.3,.32,.8),He("vat",i*.24,-.35,.32,.8),ne("straw",(a,o)=>{let l=(o-.5)*Math.PI;return[nt(-i*.4,-i*.17,a),Math.sin(l)*t*.42,.4+Math.cos(l)*1.15]},4,12,{both:!0,tint:[.36,.26,.14],uv:(a,o)=>[a*3,o*3]})}if(n){Rt("timber",[i*.08,0,.3],[i*.08,0,7.2],.09,{r1:.05,tint:Pi,keep:!0}),ne("sail",(a,o)=>{let l=nt(1.7,1.25,o);return[i*.08+.1+.4*Math.sin(Math.PI*a)*(1-o*.4),nt(-l,l,a),nt(1.7,6.9,o)]},10,12,{both:!0,tint:[.62,.5,.34],uv:(a,o)=>[a*3,o*5]});for(let a=0;a<=6;a++){let o=nt(1.72,1.27,a/6);ce("timber",[[i*.08+.1,-o,nt(1.7,6.9,a/6)],[i*.08+.5*(1-a/6*.4),0,nt(1.7,6.9,a/6)],[i*.08+.1,o,nt(1.7,6.9,a/6)]],.05,.05,{tint:ns})}}}var oA=(i,t,e,n,s)=>ne("silkB",(r,a)=>[i+(a-.5)*n*(1-.25*r),t+.03*Math.sin(a*20),e-r*s*(.6+.4*Math.abs(a-.5)*2)],4,8,{both:!0,tint:[1,1,1],uv:(r,a)=>[a,r]});function Fa(i,t,e,n,s,r){let a=Math.max(3,Math.round((r-s)/.2)),o=(r-s)/a,l=(e-t)/a;for(let c=0;c<a;c++)st("timber",[i,t+(c+.5)*l,s+o*(c+1)-.03],[n,l+.05,.06],{tint:ns,grain:0});for(let c of[-1,1])if(ce("timber",[[i+c*n/2,t-.1,s+.05],[i+c*n/2,e,r-.12]],.08,.3,{tint:Pi}),ce("lacquer",[[i+c*n/2,t,s+.95],[i+c*n/2,e,r+.85]],.07,.08,{tint:Ye}),Vt)for(let h=0;h<=4;h++)st("lacquer",[i+c*n/2,nt(t,e,h/4),nt(s,r,h/4)+.44],[.07,.07,.92],{tint:Ye});gu(i-n/2-.15,i+n/2+.15,t-.1,e+.1,s,r,!1)}var ys=(i,t,e,n,s=[.42,.33,.18])=>{st("straw",[i,t,.025],[e,n,.03],{tint:s,scale:.5});for(let r of[-1,1])st("silk",[i,t+r*(n/2-.03),.03],[e,.07,.034],{tint:[.1,.16,.24]})},Js=(i,t,e,n,s=0)=>Ne(["silkA","silkB","stripeC"][s%3],[i-e/2,t+n/2,.022],[i-e/2,t-n/2,.022],[i+e/2,t-n/2,.022],[i+e/2,t+n/2,.022],{tint:[.9,.9,.9]}),xn=(i,t,e=Or)=>Fe("cushion",()=>Rt("silk",[0,0,0],[0,0,.12],.26,{sides:16,rows:6,tint:1,bulge:n=>.2+.08*Math.sin(Math.PI*n)}),[i,t,.03],{tint:e}),ri=(i,t,e=0,n=1)=>{Fe("lamp-oil",()=>{Rt("bronze",[0,0,0],[0,0,.06],.2,{sides:14,r1:.14}),Rt("bronze",[0,0,.05],[0,0,1.15],.022,{sides:8}),Rt("bronze",[0,0,1.13],[0,0,1.22],.05,{r1:.14,sides:14,keep:!0}),Rt("glow",[0,0,1.2],[0,0,1.36],.035,{r1:.004,sides:7,rows:3,keep:!0})},[i,t,e],{size:n,open:1})},Su=(i,t,e,n,s,r="A",a=0)=>ut([i,t,0],{angle:a},()=>Ne("mural"+r,[-n/2,-.012,e],[n/2,-.012,e],[n/2,-.012,e+s],[-n/2,-.012,e+s],{tint:[.95,.95,.95]})),Sg=(i,t,e,n,s,r=Or)=>{let a=(t-i)/2;for(let o of[-1,1])ne("silk",(l,c)=>{let h=.3+.62*Math.abs(Math.cos(Math.min(1,c/.62)*Math.PI/2))**1.4+(c>.62?(c-.62)*.35:0),u=l*a*h;return[o<0?i+u:t-u,e+.05*Math.sin(l*26+c*2)*(.5+.5*h),n-s*c]},30,14,{both:!0,tint:r,uv:(l,c)=>[l,c]});for(let o of[-1,1])st("gold",[o<0?i+a*.16:t-a*.16,e,n-s*.62],[a*.34,.14,.06]);ne("silk",(o,l)=>[nt(i,t,o),e-.07+.02*Math.sin(o*40),n-l*(.26+.05*Math.abs(Math.sin(o*15)))],40,2,{both:!0,tint:r.map(o=>o*.6),uv:(o,l)=>[o,l]})},Il=(i,t,e,n,s,r=0)=>ut([i,t,e],{angle:r},()=>{Ne("screen",[-n/2,-.03,.12],[n/2,-.03,.12],[n/2,-.03,s],[-n/2,-.03,s],{tint:[1,1,1]}),Ne("screen",[n/2,.03,.12],[-n/2,.03,.12],[-n/2,.03,s],[n/2,.03,s],{tint:[.7,.7,.7]});for(let a of[-1,1])st("lacquer",[a*n/2,0,s/2],[.09,.12,s+.05],{tint:We}),st("lacquer",[a*n/2,0,.05],[.12,.5,.1],{tint:We});for(let a of[.1,s])st("lacquer",[0,0,a],[n,.1,.08],{tint:We,grain:0});Xe(-n/2,n/2,-.1,.1,0,s)}),Uv=(i,t,e=0,n="silkA")=>ut([i,t,0],{angle:e},()=>{if(rn("timber",[0,0,.24],[2.1,1.3,.46],{tint:Pi,grain:0,keep:!0}),Vt)for(let s=0;s<4;s++)st("dark",[-.78+s*.52,-.655,.2],[.36,.012,.2]);ne(n,(s,r)=>[nt(-.62,1.02,s),nt(-.72,.58,r),.5+.07*Math.sin(Math.PI*ze(r*1.05,0,1))+.018*Math.sin(s*14+r*5)-(r<.08?.2:0)],14,12,{both:!0,tint:[.95,.95,.95],uv:(s,r)=>[r,s*.5]}),Ue("silk",[[-.86,-.34,.55],[-.86,.34,.55]],s=>.05+.055*Math.sin(Math.PI*s)**.4,{tint:[.6,.5,.3],rows:8});for(let s of[-1,1])for(let r of[-1,1])st("lacquer",[s*1,r*.6,1.1],[.07,.07,2.2],{tint:We});for(let s of[-1,1])st("lacquer",[0,s*.6,2.18],[2.1,.08,.1],{tint:We,grain:0});for(let s of[-1,1])st("lacquer",[s,0,2.18],[.08,1.3,.1],{tint:We,grain:1});st("board",[0,.62,.8],[2,.04,.6],{tint:ns,grain:0});for(let s of[-1,1])ne("gauze",(r,a)=>[s*(1-.34*r),-.62-.03*Math.sin(r*22),nt(2.12,.5,a)],16,3,{both:!0,tint:[.7,.6,.42]})}),xu=(i,t,e,n,s,r)=>ut([i,t,0],{angle:s},()=>{Xe(-e/2,e/2,-.22,.22,0,n);for(let o of[-1,1])st("timber",[o*e/2,0,n/2],[.06,.42,n],{tint:Pi});let a=Math.round(n/.55);for(let o=0;o<a;o++){let l=.1+o*(n-.15)/Math.max(1,a-1);st("timber",[0,0,l],[e,.42,.04],{tint:ns,grain:0}),Vt&&o<a-1&&r(l+.02,e-.16,o)}}),lA=(i,t)=>{let e=Math.floor(t/.3);for(let n=0;n<e;n++)for(let s=0;s<5;s++)Ge()<.85&&Fe("scroll",()=>{Rt("silkroll",[0,-.17,.04],[0,.17,.04],.04,{sides:9,tint:1}),Rt("timber",[0,-.21,.04],[0,.21,.04],.014,{sides:6,tint:w0})},[-t/2+(n+.5)*t/e+(s<3?s-1:s-3.5)*.085,0,i+(s<3?0:.075)],{tint:[[.55,.45,.28],[.5,.4,.22],[.2,.08,.06],[.1,.16,.2]][Math.floor(Ge()*4)]})},Pv=(i,t)=>{for(let e=-t/2+.16;e<t/2;e+=.32)He(["white","green","jar"][Math.floor(Ge()*3)],e,0,i,.62)},cA=(i,t)=>{for(let e=-t/2+.36;e<t/2-.2;e+=.74)P0(e,.05,i,3+Math.floor(Ge()*3))},pg=(i,t,e)=>{for(let[n,s,r]of[[-.25,0,0],[.2,.08,1],[.02,-.14,0]])Fe(`bowl${r}`,()=>Rt("glaze",[0,0,0],[0,0,.06],.05,{sides:14,rows:5,cap:!1,tint:r?[.6,.56,.44]:es,bulge:a=>.035+.05*Math.sqrt(a)}),[i+n,t+s,e]);Fe("ewer",()=>{Rt("glaze",[0,0,0],[0,0,.27],.08,{sides:14,rows:10,tint:[.6,.56,.44],bulge:n=>n<.7?.045+.05*Math.sin(Math.PI*n/.75):.03+.05*(n-.7)}),Ue("glaze",[[.06,0,.17],[.13,0,.21],[.15,0,.26]],()=>.013,{rows:4,sides:6,tint:[.6,.56,.44]})},[i+.32,t-.1,e])},hA=(i,t,e=0)=>ut([i,t,0],{angle:e},()=>{rn("clay",[0,0,.36],[1.7,.95,.72],{tint:[.4,.3,.2],r:.05,seg:.2,rough:.015,keep:!0});for(let n of[-1,1])Rt("iron",[n*.42,0,.7],[n*.42,0,.82],.3,{sides:18,r1:.35,keep:!0}),Rt("dark",[n*.42,0,.815],[n*.42,0,.822],.3,{sides:18}),st("dark",[n*.42,-.48,.24],[.34,.03,.3]),st("ember",[n*.42,-.482,.14],[.26,.03,.07]);st("clay",[0,.42,1],[1.7,.12,.6],{tint:[.34,.26,.18]})}),uA=(i,t,e=0)=>ut([i,t,0],{angle:e},()=>{Xe(-.7,.7,-1.1,1.1,0,1.6);for(let n of[-1,1]){for(let s of[-1,.4])st("timber",[n*.65,s,.8],[.09,.09,1.6],{tint:ns});for(let s of[.55,1.55])st("timber",[n*.65,-.3,s],[.08,1.7,.09],{tint:ns,grain:1})}for(let[n,s]of[[-1,.6],[.4,1],[-.3,1.58]])Rt("timber",[-.68,n,s],[.68,n,s],.055,{sides:10,tint:Pi});if(ne("silkA",(n,s)=>[nt(-.5,.5,n),nt(-1,-.45,s),nt(.66,.8,s)],2,2,{both:!0,tint:[1,1,1]}),Vt)for(let n=0;n<26;n++)ce("silk",[[-.5+n*.04,-.45,.8],[-.5+n*.04,.4,1.04]],.007,.007,{tint:[.7,.62,.42]});st("timber",[0,-1.45,.42],[.9,.3,.05],{tint:Pi,grain:0});for(let n of[-1,1])st("timber",[n*.38,-1.45,.2],[.05,.26,.4],{tint:Pi})}),Iv=(i,t,e=0,n=.6)=>{Xe(i-n,i+n,t-.4,t+.4,e,e+1.6),ut([i,t,e],{},()=>{Rt("lacquer",[0,-.34,1.15],[0,.34,1.15],n,{sides:24,rows:8,tint:Ye,keep:!0,cap:!1,bulge:s=>n*(.88+.14*Math.sin(Math.PI*s))});for(let s of[-1,1])if(Rt("plaster",[0,s*.33,1.15],[0,s*.35,1.15],n*.86,{sides:24,tint:[.6,.48,.32],keep:!0}),Vt)for(let r=0;r<20;r++){let a=r*.314;Rt("gold",[Math.cos(a)*n*.92,s*.31,1.15+Math.sin(a)*n*.92],[Math.cos(a)*n*.96,s*.31,1.15+Math.sin(a)*n*.96],.022,{sides:6})}for(let s of[-1,1])ce("lacquer",[[s*.5,-.5,.03],[s*.5,.5,.03]],.1,.1,{tint:We}),st("lacquer",[s*n*1.02,0,.62],[.1,.14,1.24],{tint:We})})},fA=(i,t,e=0)=>ut([i,t,0],{angle:e},()=>{Xe(-.95,.95,-.25,.25,0,2);for(let n of[.35,1.25])st("lacquer",[0,0,n],[1.8,.08,.1],{tint:Ye,grain:0});for(let n of[-1,1])st("lacquer",[n*.9,0,.7],[.1,.12,1.4],{tint:We}),st("lacquer",[n*.9,0,.05],[.12,.6,.1],{tint:We});for(let n=0;n<6;n++){let s=-.7+n*.28;Rt("lacquer",[s,.06,.02],[s,.06,2.3],.018,{sides:6,tint:w0,keep:!0}),Rt("iron",[s,.06,2.28],[s,.06,2.62],.035,{r1:.004,sides:4,tint:[.4,.4,.42],keep:!0}),Rt("silk",[s,.06,2.14],[s,.06,2.28],.05,{r1:.02,sides:7,tint:Ss})}}),mg=(i,t,e)=>Fe("lute",()=>{Rt("timber",[0,0,0],[0,.03,.62],.1,{sides:16,rows:10,tint:ns,bulge:n=>.02+.15*Math.sin(Math.PI*Math.min(1,n*.92+.06))**.8*(1-n*.55)}),st("timber",[0,.04,.74],[.045,.03,.34],{tint:w0})},[i,t,e],{angle:.4,size:[1,.45,1]}),Dv=(i,t,e=0)=>Fe("sack",()=>Rt("straw",[0,0,0],[0,0,.66],.3,{sides:14,rows:9,tint:[.46,.35,.2],keep:!0,bulge:n=>n>.86?.1+(n-.86)*.5:.22+.12*Math.sin(Math.PI*Math.min(1,n*1.02+.12))}),[i,t,e],{angle:Ge()*6,size:lt(.85,1.1)}),Ts={sleep(i){Uv(0,1.55,0,i%2?"silkA":"silkB"),Js(0,.1,1.9,1.1,i),ri(-1.25,.7),Cn(1.2,.6,.03,.55)},dine(i){ys(0,.6,2.4,2.4),xi(0,.6,.03,1.2,.8,.36),pg(0,.6,.43);for(let[t,e]of[[-.9,.6],[.9,.6],[0,1.35],[0,-.15]])xn(t,e,[Or,$s,Fr,es][i%4]);Il(0,2.2,0,2.2,1.7)},cook(){hA(0,1.95),He("vat",-1.15,.5,0),He("vat",-1.15,-.4,0,.9),Pl(1.1,.4,0,[.3,.32,.06]),Pl(1.1,-.1,0,[.5,.2,.05]);for(let i=0;i<12;i++)Rt("bark",[.95+i%4*.13,1,.07+Math.floor(i/4)*.12],[.95+i%4*.13,1.6,.07+Math.floor(i/4)*.12],.06,{sides:7,keep:!0})},study(){xu(0,2.25,2.4,1.9,0,lA),ys(0,.8,2.2,1.7),xi(0,.8,.03,1.5,.6,.38),Vt&&(st("paper",[.1,.8,.455],[.5,.34,.006]),st("ink",[-.35,.86,.47],[.16,.2,.04]),Rt("timber",[.45,.8,.45],[.45,.8,.6],.05,{sides:10})),xn(0,1.45,Fr),ri(1.15,.7),mg(-1.15,1.6,.05)},weave(){uA(0,1.1),xu(-1.25,.2,1.2,1.4,-Math.PI/2,cA),He("basket",1.1,0,0),He("basket",1.15,.5,0),ri(1.15,1.9)},pots(){xu(0,2.25,2.4,1.9,0,Pv),Rt("timber",[-.2,.7,0],[-.2,.7,.42],.08,{sides:10}),Rt("clay",[-.2,.7,.42],[-.2,.7,.5],.42,{sides:24,keep:!0}),He("jar",-.2,.7,.5,.7),He("vat",1.05,1,0),He("vat",1.05,.2,0,.8),xn(-.2,1.4)},store(){for(let[i,t]of[[-1.05,2],[-.4,2.1],[.3,2],[-.75,1.4],[0,1.5]])Dv(i,t);Dv(-.6,1.75,.55),Cn(1,1.9,0,.8,.1),Cn(1.05,1.95,.8,.6,.4),Cn(1.1,1.05,0,.6,-.2),He("vat",-1.1,.5,0)},shrine(){dA(),ri(-1.1,1.6),ri(1.1,1.6),ys(0,.4,1.8,1.2),xn(-.35,.4,$s),xn(.35,.4,$s)},music(){Iv(.55,1.9,0,.55),Il(-.55,2.3,0,1.7,1.6),Js(0,.6,2.4,1.7,1),mg(-.8,.9,.05),mg(-.45,1.1,.05),xn(-.5,.4),xn(.6,.4,Fr),ri(1.2,.8)},guard(){fA(0,2),Iv(.1,1,0,.5),Cn(-1.1,.6,0,.6),xi(1.05,.5,0,.7,.9,.5),pg(1.05,.5,.545)},wine(){xu(0,2.25,2.4,1.8,0,Pv);for(let[i,t]of[[-.6,.9],[.75,.2]])ys(i,t,1.3,1.3),xi(i,t,.03,.75,.6,.36),pg(i,t,.43),xn(i-.52,t),xn(i+.52,t,Fr)}},dA=()=>{rn("lacquer",[0,2.05,.4],[1.7,.7,.8],{tint:We,grain:0,keep:!0}),yu(0,2.1,.8,.4),He("white",-.6,1.95,.8,.6),He("white",.6,1.95,.8,.6),Rt("bronze",[0,1.8,.8],[0,1.8,.94],.1,{sides:14}),Il(0,2.42,0,2.2,2)};var{RED:Vi,RED_D:Tu,RED_L:pA,WHITE:Ba,CREAM:Ov,GREEN:O3,GLAZE:mA,AMBER:B3,GOLD:k3,LIME:ss,LIME_D:Eg,WOOD:Oa,WOOD_L:I0,OCHRE:bg,BLUE:z3}=bu,D0=i=>i.reduce((t,e)=>t+e,0),Tg=i=>{let t=[-D0(i)/2];for(let e of i)t.push(t[t.length-1]+e);return t};function Es({bays:i=[4,4,4],depth:t=[3.5,3.5],base:e=.9,h:n=3.8,tiers:s=2,size:r=1,over:a=null,type:o="hip",rise:l=null,lift:c=.5,sag:h=.42,gable:u=.5,tails:f=1,push:d=0,front:p="open",back:_="wall",left:m="wall",right:g="wall",porch:x=0,apron:y=1.3,struts:v=!0,column:T=.21,name:b=null,lamps:M=!1,stair:S=null,skirt:R=null,floorMat:w="board",mid:C=!0,base2:L="brick",hole:H=null,holeUp:D=null,inner:k=[],ceiling:F=!0,inside:z=null}={}){let $=Tg(i),U=Tg(t),V=D0(i),G=D0(t),ot=(ct,pt)=>typeof ct=="string"?ct:ct[Math.min(pt,ct.length-1)],dt=gg(s)*r,W=vu*s*r;return a??=W+1.25,e>0&&(bs(-V/2-y,V/2+y,-G/2-y,G/2+y,0,e,{mat:L,top:"slab"}),S!==0&&Br(0,-G/2-y,S||Math.min(V*.4,5),0,e)),ut([0,0,e],{},()=>{let ct=[[0,-U[0],0],[Math.PI,U[U.length-1],1]],pt=U[0],Lt=U[U.length-1];for(let[kt,Y]of $.entries())for(let[at,rt]of U.entries())(kt===0||at===0||kt===$.length-1||at===U.length-1||p==="open"&&at>0)&&R0(Y,rt,0,n,T);let _t=x?U[1]:pt;i.forEach((kt,Y)=>{let at=($[Y]+$[Y+1])/2,rt=kt-T*1.9;ut([at,_t,0],{},()=>Na[ot(p,Y)](rt,n-.3)),ut([at,Lt,0],{angle:Math.PI},()=>Na[ot(_,Y)](rt,n-.3))}),t.forEach((kt,Y)=>{if(x&&Y===0)return;let at=(U[Y]+U[Y+1])/2,rt=kt-T*1.9;ut([$[0],at,0],{angle:-Math.PI/2},()=>Na[ot(m,Y)](rt,n-.3)),ut([$[$.length-1],at,0],{angle:Math.PI/2},()=>Na[ot(g,Y)](rt,n-.3))}),ug(-V/2,V/2,_t,Lt,-.05,n+.05,p==="open"&&_==="open"?.8:p==="open"?.55:.4),Da(-V/2,V/2,pt,Lt,n,n+dt),e===0&&si(-V/2,V/2,pt,Lt,.03,H);for(let kt of k)for(let Y=1;Y<$.length-1;Y++)R0($[Y],U[kt],0,n,T*.92);if(z&&(Vt||x0())&&z(V,G),y0(V,G,n,...Ci([0,0,0])),Nr(w,-V/2,V/2,pt,Lt,.03,{hole:H}),F&&(Nr("board",-V/2,V/2,pt,Lt,n-.02,{hole:D,tint:[.3,.17,.1],down:!0}),Vt))for(let kt of $.slice(1,-1))(!D||kt<D[0]||kt>D[1])&&st("lacquer",[kt,(pt+Lt)/2,n-.12],[.24,G,.26],{tint:Vi,grain:1});for(let[kt,Y,at,rt]of[[0,-pt,$,V],[Math.PI,Lt,$.map(Tt=>-Tt).reverse(),V],[Math.PI/2,$[$.length-1],U,G],[-Math.PI/2,-$[0],U.map(Tt=>-Tt).reverse(),G]])ut([0,0,0],{angle:kt},()=>{st("lacquer",[0,-Y,n-.17],[rt+T,T*1.15,.34],{tint:Vi,grain:0}),st("lacquer",[0,-Y,n-.6],[rt,T*.7,.18],{tint:Vi,grain:0}),st("lacquer",[0,-Y,n+.05],[rt+.5,T*1.9,.11],{tint:pA,grain:0}),Vt&&st("plaster",[0,-Y,n-.42],[rt,.08,.17],{tint:Ba}),Ne("plaster",[-rt/2,-Y+.03,n],[rt/2,-Y+.03,n],[rt/2,-Y+.03,n+dt+.3],[-rt/2,-Y+.03,n+dt+.3],{tint:Ba,both:!0,uv:[0,0,rt/2,.5]}),at.forEach((Tt,mt)=>{let jt=mt===0||mt===at.length-1;if((!jt||kt===0||kt===Math.PI)&&Dl(s,[Tt,-Y,n+.1],{size:r}),jt&&(kt===0||kt===Math.PI)&&(Dl(s,[Tt,-Y,n+.1],{size:[r,r*1.38,r],angle:mt?Math.PI/4:-Math.PI/4}),Dl(s,[Tt,-Y,n+.1],{size:r,angle:mt?Math.PI/2:-Math.PI/2})),mt<at.length-1){let Ot=(Tt+at[mt+1])/2,se=at[mt+1]-Tt;v&&s<3?_g(Ot,-Y-.02,n+.1,dt*.86):se>3.4&&C&&Dl(Math.max(1,s-1),[Ot,-Y,n+.1+Zs*r],{size:r,slant:!1})}}),st("lacquer",[0,-Y-W,n+dt+.18],[rt+W*2+.5,.17,.2],{tint:Vi,grain:0}),Ne("plaster",[-rt/2-W,-Y-W,n+dt+.12],[rt/2+W,-Y-W,n+dt+.12],[rt/2,-Y,n+dt+.12],[-rt/2,-Y,n+dt+.12],{tint:Ov,uv:[0,0,rt/2,.5],both:!0})});let Ft=G/2+a;l??=Ft*.52;let de=o==="skirt"?R.run:Ft,Xt=(a-W)/de,ee=n+dt+.34-l*((1-h)*Xt+h*Xt*Xt);A0({w:V,d:G,z:ee,rise:l,over:a,type:o,lift:c,sag:h,gable:u,tails:f,push:d,run:de}),b&&ut([0,pt-W*.75-.25,n+dt*.55+.1],{},()=>{xg(b.mat,b.w,b.h)}),M&&$.forEach((kt,Y)=>{Y&&Y<$.length-1&&($.length<5||Y%2===1||Y===$.length-2)&&je("red",[kt+(kt<0?.5:-.5)*0,pt-.75,n-.55])})}),e+n+dt}function Bv(){bs(-27,27,-15,13,0,2.2,{mat:"brick",top:"slab"}),ut([0,0,2.2],{},()=>bs(-23,23,-10.5,10.5,0,1.6,{mat:"brick",top:"slab",skirt:!0}));for(let[t,e,n]of[[0,9,2.6],[-16,4,0],[16,4,0]])Br(t,-15,e,0,2.2,{ramp:n,run:.36}),ut([0,0,2.2],{},()=>Br(t,-10.5,e,0,1.6,{ramp:n,run:.36}));let i=(t,e,n,s,r,a)=>{let o=[e,...a,n];for(let l=0;l<o.length;l+=2)Te([[o[l],s,t],[o[l+1],s,t]],{span:1.9});for(let l of[e,n]){if(t>3){Te([[l,s,t],[l,r,t]],{span:1.9});continue}Te([[l,s,t],[l,.2,t]],{span:1.9}),Te([[l,2.8,t],[l,r,t]],{span:1.9})}};i(2.2,-26.6,26.6,-14.6,12.6,[-18.2,-13.8,-4.7,4.7,13.8,18.2]),i(3.8,-22.6,22.6,-10.1,10.1,[-18.2,-13.8,-4.7,4.7,13.8,18.2]),ut([0,1.2,3.8],{},()=>{let t=[3.2,3.6,3.8,4,4.6,4,3.8,3.6,3.2];Es({bays:t,depth:[2.8,3.3,3.3,2.8],base:.45,apron:1.1,h:4.6,tiers:2,size:1.15,type:"skirt",skirt:{run:3.7},rise:1.75,over:2.35,lift:.55,sag:.3,front:["window","window","ajar","ajar","ajar","ajar","ajar","window","window"],porch:1,back:"wall",column:.27,stair:6,struts:!0,lamps:!0,base2:"stone",inner:[1,3].filter(n=>n!==1),holeUp:[4,9.2,1.5,3],inside:()=>{ut([15,2.25,.03],{angle:Math.PI/2},()=>Fa(0,0,11,1.3,0,6.27)),ri(-3.6,1,.03,1.4),ri(3.4,.6,.03,1.4),Js(0,-1.6,5,2.4,0);for(let n of[-1,1])for(let s=0;s<3;s++)ys(n*(5.6+s*2.7),-1.4,1.5,1.5),xi(n*(5.6+s*2.7),-1.6,.03,1,.5,.34),xn(n*(5.6+s*2.7),-.9,s%2?Fr:Or);ut([-14.6,0,.03],{},()=>Ts.study(0));for(let n of[-9,-5.5,5.5])je("red",[n,-.4,3.6]);je("big",[0,-1.2,3.5]);for(let n of[-12.6,-8.95,-5,5,8.95,12.6])Su(n,3.1,1,2.9,2.2,Math.abs(n)%5<1||Math.abs(n)>12?"A":"B");for(let n of[-1,1])for(let[s,r]of[[3.3,6.1],[6.5,10.1]])Sg(n<0?-r:s,n<0?-s:r,-.12,4.35,3.4,n<0?Or:$s)}}),ut([0,0,6.72],{},()=>Es({bays:t.slice(1,-1),depth:[2.9,2.9,2.9],base:0,h:2.7,tiers:4,size:1.12,type:"hip",rise:4.6,over:3.1,lift:.85,sag:.42,push:.8,front:"glow",back:"wall",left:"window",right:"window",column:.24,tails:1.7,name:{mat:"signHall",w:3.4,h:1.5},hole:[4,9.2,1.5,3],inside:()=>{for(let n of[1.4,3.1])Te([[3.95,n,.03],[9.3,n,.03]],{span:1.75});Te([[9.3,1.4,.03],[9.3,3.1,.03]]),Js(0,0,5,3,1),xi(0,.4,.03,2.2,1,.4),He("white",.4,.4,.45,.8),Il(0,2.4,.03,4.6,1.9);for(let n of[-8.5,-5])ut([n,.6,.03],{},()=>Ts[n<-6?"music":"dine"](1));for(let n of[-1,1])ri(n*2.7,.9,.03,1.2);je("big",[0,-1,2],{size:.8}),ut([11,.2,.03],{},()=>Ts.study(1));for(let n of[-11,-7.2,-3.6])Su(n,4.16,.7,2.7,1.6,n<-9?"B":"A")}})),ut([0,2,.48],{},()=>{bs(-2.7,2.7,-1.5,1.6,0,.42,{mat:"stone",skirt:!1}),Ne("screen",[-2.6,1.2,.5],[2.6,1.2,.5],[2.6,1.2,3.4],[-2.6,1.2,3.4],{tint:[1,1,1],both:!0});for(let n of[-1,1])st("lacquer",[n*2.68,1.2,1.9],[.16,.2,3],{tint:Tu});rn("timber",[0,.2,.86],[2.4,1.3,.16],{tint:Oa});for(let n of[-1,1]){ce("gold",[[n*1.15,-.4,1.22],[n*1.15,.75,1.22],[n*1.15,.8,1.5]],.09,.09);for(let s of[-.38,.2,.75])Rt("lacquer",[n*1.15,s,.94],[n*1.15,s,1.22],.035,{tint:Tu})}st("lacquer",[0,.82,1.4],[2.4,.08,.95],{tint:Tu}),st("gold",[0,.82,1.9],[2.6,.1,.09]),xn(0,.15,Or),xi(0,-.9,.42,1.9,.5,.5),Xe(-2.6,2.6,1.1,1.3,0,3)})})}var L0=(i,{w:t=3.2,d:e=3.2,base:n=.5,h:s=3.1,back:r="window",lamps:a=2}={})=>{Es({bays:Array(i).fill(t),depth:[e],base:n,h:s,tiers:1,size:.85,type:"gable",rise:1.35,over:1.25,front:"open",back:r,left:"open",right:"open",column:.15,tails:.55,apron:.7,stair:0,lift:0});for(let o=a;o<i;o+=a)je("red",[(o-i/2)*t,0,n+s-.75])};function wg(i,{w:t=7,bays:e=[2.3,2.6,2.3],tiers:n=2,mat:s="brick",batter:r=.5,name:a=null,tails:o=1,rise:l=2.6,h:c=3.1,kind:h="guard"}={}){gA(t+r*2,t+r*2,t,t,i,s),ut([0,0,i],{},()=>{st("stone",[0,0,.08],[t+.5,t+.5,.3],{tint:ss}),Te([[-t/2,-t/2,.22],[t/2,-t/2,.22],[t/2,t/2,.22],[1.1,t/2,.22]],{span:1.75}),Te([[-1.1,t/2,.22],[-t/2,t/2,.22],[-t/2,-t/2,.22]],{span:1.75}),si(-t/2,t/2,-t/2,t/2,.22),ut([0,0,.22],{},()=>Es({bays:e,depth:e,base:0,h:c,tiers:n,size:.95,type:"gablehip",rise:l,over:2.1,front:["window","ajar","window"],back:["window","ajar","window"],left:"window",right:"window",column:.17,tails:o,lift:.6,name:a,inside:u=>{ut([-u/2+1.55,-.45,.03],{},()=>Ts[h](0)),je("warm",[u/2-1.2,0,c-.8]),Cn(u/2-.7,u/2-.8,.03,.6)}}))})}function gA(i,t,e,n,s,r="rammed",a=1){ts(-i/2,i/2,-t/2,t/2,0,s);let o=r==="rammed"?2.6:1.7;for(let[l,c,h,u,f]of[[0,i,e,t,n],[Math.PI,i,e,t,n],[Math.PI/2,t,n,i,e],[-Math.PI/2,t,n,i,e]])ut([0,0,0],{angle:l},()=>{ne(r,(d,p)=>[nt(-c/2,c/2,d)*nt(1,h/c,p),-nt(u/2,f/2,p),p*s],Math.max(2,Math.round(c/2)),6,{tint:a,uv:(d,p,_)=>[_[0]/o+l,_[2]/o],flip:!1}),st("stone",[0,-u/2,.25],[c+.16,.3,.5],{tint:Eg})});Ne("slab",[-e/2,-n/2,s],[e/2,-n/2,s],[e/2,n/2,s],[-e/2,n/2,s],{uv:[0,0,e/2,n/2]})}function kv(){let n=[[-7.6,3.7],[0,5],[7.6,3.7]],s=8.6,r=[-27/2];for(let[a,o]of n)r.push(a-o/2,a+o/2);r.push(27/2);for(let a=0;a<r.length;a+=2){let o=r[a],l=r[a+1],c=(o+l)/2,h=l-o;ts(o,l,-9.5/2,9.5/2,0,7.2);for(let u of[-1,1])ut([c,0,0],{angle:u>0?Math.PI:0},()=>ne("plaster",(f,d)=>[nt(-h/2,h/2,f),-nt(9.5/2,s/2,d),d*7.2],Math.ceil(h),6,{tint:[.6,.36,.25],uv:(f,d,p)=>[p[0]/2.4,p[2]/2.4]}))}for(let a of[-1,1])ut([0,0,0],{angle:a*Math.PI/2},()=>ne("plaster",(o,l)=>[nt(-9.5/2,9.5/2,o)*nt(1,s/9.5,l),-27/2,l*7.2],5,6,{tint:[.6,.36,.25],uv:(o,l,c)=>[c[0]/2.4,c[2]/2.4]}));for(let[a,o]of n){let l=a?4.5:5.2,c=o*.2;Xe(a-o/2,a+o/2,-9.5/2,9.5/2,l,7.2),Da(a-o/2,a+o/2,-9.5/2,9.5/2,l,7.2);for(let u of[-1,1])ut([a,0,0],{angle:u>0?Math.PI:0},()=>{ne("plaster",(f,d)=>{let p=nt(l,7.2,d);return[nt(-o/2,o/2,f),-nt(9.5/2,s/2,p/7.2),p]},4,3,{tint:[.6,.36,.25],uv:(f,d,p)=>[p[0]/2.4,p[2]/2.4]});for(let f of[-1,1])ne("plaster",(d,p)=>{let _=nt(l-1.5,l,p),m=c*p;return[f*nt(o/2-m,o/2,d),-nt(9.5/2,s/2,_/7.2),_]},1,3,{tint:[.6,.36,.25],flip:f<0,uv:(d,p,_)=>[_[0]/2.4,_[2]/2.4]})});let h=8;for(let u=0;u<=h;u++){let f=nt(-4.7,4.7,u/h);for(let d of[-1,1])st("lacquer",[a+d*(o/2-.1),f,(l-1.5)/2],[.3,.32,l-1.5],{tint:Vi}),ce("lacquer",[[a+d*(o/2-.1),f,l-1.55],[a+d*(o/2-c-.1),f,l-.12]],.3,.3,{tint:Vi});st("lacquer",[a,f,l-.08],[o-c*2+.2,.34,.34],{tint:Vi,grain:0})}for(let u of[-1,1])Ne("plaster",...u<0?[[a-o/2,9.5/2,0],[a-o/2,-9.5/2,0],[a-o/2,-9.5/2,l-1.5],[a-o/2,9.5/2,l-1.5]]:[[a+o/2,-9.5/2,0],[a+o/2,9.5/2,0],[a+o/2,9.5/2,l-1.5],[a+o/2,-9.5/2,l-1.5]],{tint:Ba,uv:[0,0,4,1.4]}),Ne("board",[a+u*(o/2),-9.5/2,l-1.5],[a+u*(o/2),9.5/2,l-1.5],[a+u*(o/2-c),9.5/2,l+.05],[a+u*(o/2-c),-9.5/2,l+.05],{tint:Tu,both:!0,uv:[0,0,4,1]});Ne("board",[a-o/2+c,9.5/2,l+.05],[a+o/2-c,9.5/2,l+.05],[a+o/2-c,-9.5/2,l+.05],[a-o/2+c,-9.5/2,l+.05],{tint:Tu,both:!0,uv:[0,0,2,4]});for(let u of[-1,1])ut([a+u*(o/2-.3),-.8,.05],{angle:-u*1.42},()=>Cl(-u,o/2-.35,l-1.5));st("stone",[a,0,.03],[o,9.5+.6,.06],{tint:ss}),je(a?"red":"big",[a,-9.5/2-.35,l-.75]),st("gold",[a,-9.5/2-.02,l+.02],[o-c*2+.3,.06,.1])}st("stone",[0,0,7.2+.12],[27+.7,9.5+.5,.3],{tint:ss});for(let a of[-1,1])ce("lacquer",[[-27/2,a*(s/2+.06),7.2-.5],[27/2,a*(s/2+.06),7.2-.5]],.12,.2,{tint:Vi}),ce("lacquer",[[-27/2,a*(s/2+.1),7.2-1],[27/2,a*(s/2+.1),7.2-1]],.1,.12,{tint:Vi});ut([0,0,7.2+.27],{},()=>{si(-27/2-.3,27/2+.3,-9.5/2,9.5/2,0),Te([[-27/2,-9.5/2+.05,0],[27/2,-9.5/2+.05,0]],{span:1.95}),Te([[27/2,9.5/2-.05,0],[-27/2,9.5/2-.05,0]],{span:1.95});for(let a of[-1,1])Te([[a*27/2,-9.5/2+.05,0],[a*27/2,-2.2,0]]),Te([[a*27/2,2.2,0],[a*27/2,9.5/2-.05,0]]);Es({bays:[3.1,3.3,3.5,3.9,3.5,3.3,3.1],depth:[2.7,2.7],base:.3,apron:.55,h:3.7,tiers:3,size:1.05,type:"hip",rise:3.5,over:2.9,lift:.75,push:.5,front:["window","window","door","ajar","door","window","window"],back:["window","window","door","ajar","door","window","window"],left:["ajar","window"],right:["ajar","window"],tails:1.45,column:.23,lamps:!0,inside:()=>{for(let a of[-1,1])ut([a*8.4,0,.03],{},()=>Ts.guard()),je("red",[a*4,0,2.8]),ut([a*4.9,0,.03],{},()=>Ts[a>0?"dine":"study"](0));Js(0,0,3,2.2,0)},stair:0,base2:"stone",name:{mat:"signGate",w:2.7,h:1.25}})})}function Nl(i,t,e=7.2,{crest:n=!0,rail:s=!0}={}){let r=t-i;ut([(i+t)/2,0,0],{},()=>{ts(-r/2,r/2,-2.35,2.35,0,e+.1),s&&Te([[-r/2,2.05,e+.1],[r/2,2.05,e+.1]],{span:1.9});for(let a of[0,1])ut([0,0,0],{angle:a*Math.PI},()=>{if(ne("rammed",(o,l)=>[nt(-r/2,r/2,o),-nt(3.1,2.2,l),l*e],Math.round(r/1.6),8,{uv:(o,l,c)=>[c[0]/2.6,c[2]/2.6],tint:1.12}),st("stone",[0,-3.12,.3],[r,.34,.6],{tint:Eg}),st("brick",[0,-2.25,e+.02],[r,.4,.4],{scale:1.6,tint:1.25}),!a&&n){let o=Math.round(r/1.7);for(let l=0;l<o;l++){let c=-r/2+r*(l+.5)/o;st("brick",[c,-2.25,e+.72],[r/o*.66,.42,1],{scale:1.6,tint:1.25}),st("stone",[c,-2.25,e+1.25],[r/o*.7,.52,.08],{tint:ss})}}});Ne("slab",[-r/2,-2.1,e+.1],[r/2,-2.1,e+.1],[r/2,2.1,e+.1],[-r/2,2.1,e+.1],{uv:[0,0,r/2,2]})})}function zv({storeys:i=7,w0:t=11.6,h0:e=4.4}={}){bs(-8.9,8.9,-8.9,8.9,0,1.4),Br(0,-8.9,4,0,1.4),Te([[-8.6,-8.6,1.4],[-2.4,-8.6,1.4]]),Te([[2.4,-8.6,1.4],[8.6,-8.6,1.4],[8.6,8.6,1.4],[-8.6,8.6,1.4],[-8.6,-8.6,1.4]]);let n=1.4,s=[.5,.385,.27],r=[.58,.46,.33],a=c=>t-.86*c,o=c=>e-.17*c,l=c=>1.35-.05*c;for(let c=0;c<i;c++){let h=a(c),u=o(c),f=c<2?5:c<5?4:3,d=h-.3,p=a(c+1),_=l(c),m=h/2-_,g=c<i-1?a(c+1)/2-l(c+1)-.06:m,x=u+1.2;ug(-m-_,m+_,-m-_,m+_,n,n+x,.38),Da(-h/2,h/2,-h/2,h/2,n,n+u);for(let y=0;y<4;y++)ut([0,0,n],{angle:y*Math.PI/2},()=>{let v=Math.max(1.05,1.7-c*.1),T=u*.6,b=S=>-nt(h/2,d/2,S/u);_A(h,u,v,T,b,s);let M=c===0&&y===0;for(let S of[-1,1])Xe(S<0?-h/2:v/2,S<0?-v/2:h/2,-h/2,-m,0,x),Ne("brick",...S<0?[[-v/2,-h/2,0],[-v/2,-m,0],[-v/2,-m,T],[-v/2,-h/2,T]]:[[v/2,-m,0],[v/2,-h/2,0],[v/2,-h/2,T],[v/2,-m,T]],{tint:s,uv:[0,0,_/1.5,T/1.5]}),Ne("plaster",[S<0?-v/2:m,-m,0],[S<0?-m:v/2,-m,0],[S<0?-m:v/2,-m,x],[S<0?-v/2:m,-m,x],{tint:Ba,uv:[0,0,1,x/2.4]}),st("lacquer",[S*(v/2+.06),-m+.03,T/2],[.14,.08,T],{tint:Vi});if(Ne("plaster",[v/2,-m,T],[-v/2,-m,T],[-v/2,-m,x],[v/2,-m,x],{tint:Ba,uv:[0,0,.6,1]}),st("lacquer",[0,-m+.03,T+.07],[v+.4,.08,.16],{tint:Vi,grain:0}),Ne("brick",[-v/2,-m,T],[v/2,-m,T],[v/2,-h/2,T],[-v/2,-h/2,T],{tint:s,uv:[0,0,1,1],both:!0}),st("stone",[0,-(h/2+m)/2,.02],[v,_+.1,.06],{tint:ss}),si(-v/2,v/2,-h/2,-m,.05),st("stone",[0,b(T)-.02,T+.12],[v+.5,.22,.24],{tint:ss}),M)for(let S of[-1,1])ut([S*v/2,-h/2+.3,.05],{angle:-S*1.45},()=>Cl(-S,v/2,T-.08));else Te([[-v/2,-h/2+.3,.04],[v/2,-h/2+.3,.04]],{span:v});for(let S=0;S<=f;S++){let R=nt(-h/2+.16,h/2-.16,S/f);Math.abs(R)<v/2+.2||ce("brick",[[R,b(0)-.05,0],[R*d/h,b(u)-.05,u-.5]],.3,.14,{tint:r,scale:1.5})}st("brick",[0,b(u)-.06,u-.4],[d+.1,.16,.24],{tint:r,scale:1.5});for(let S=0;S<=f*2;S++)st("brick",[nt(-d/2+.2,d/2-.2,S/f/2),b(u)-.12,u-.16],[.4,.2,.2],{tint:r,scale:1.5});for(let S=0;S<7;S++){let R=.14*(S+1);st("brick",[0,-d/2-R/2+.2,u+S*.085],[d+R*2,R+.4,.085],{tint:S%2?r:s,scale:1.5,skip:"y+"})}if(Vt)for(let S of[1,3]){let R=.14*(S+1),w=Math.round(d/.2);for(let C=0;C<w;C++)st("brick",[-d/2+d*(C+.5)/w,-d/2-R-.03,u+S*.085],[.1,.1,.08],{tint:r})}ne("brick",(S,R)=>{let w=nt(d/2+.98,p/2-.02,R);return[nt(-w,w,S),-w,u+.6+.62*R]},6,2,{tint:s,uv:(S,R)=>[S*h/1.5,R*.8]}),Vt&&Fe("bell",()=>{Rt("gold",[0,0,0],[0,0,-.3],.07,{r1:.12,sides:8}),Rt("iron",[0,0,.12],[0,0,0],.01,{sides:4})},[d/2+.95,-d/2-.95,u+.38])});ut([0,0,n],{},()=>{let v=c?m:0,T=[v-0];if(c===0)Ne("slab",[-m,-m,.03],[m,-m,.03],[m,m,.03],[-m,m,.03],{uv:[0,0,m,m]}),si(-m,m,-m,m,.03);else{let b=m-.85-.12;for(let[M,S,R,w]of[[-m-.1,b,-m-.1,b],[b,m+.1,-m-.1,-m+.85+.45]])Nr("board",M,S,R,w,.03,{tint:I0}),Nr("board",M,S,R,w,-.1,{tint:Oa,down:!0}),si(M,S,R,w,.03);Te([[-m+.85+.1,b,.03],[b,b,.03]],{span:1.3}),Te([[b,b,.03],[b,-m+.85+.5,.03]],{span:1.3})}if(c<i-1)for(let b=0;b<4;b++)ut([0,0,x-.03],{angle:b*Math.PI/2},()=>Nr("board",-m,m,-m-.05,-g+.2,0,{down:!0,tint:Oa}));if(c<i-1){let b=g,M=2*b-2*.85,S=M,R=3*M,w=C=>x*C/3;ut([-b+.85/2,-b+.85,0],{},()=>Fa(0,0,M,.85,.03,w(1))),ut([-b+.85,b-.85/2,0],{angle:-Math.PI/2},()=>Fa(0,0,M,.85,w(1),w(2))),ut([b-.85/2,b-.85,0],{angle:Math.PI},()=>Fa(0,0,M,.85,w(2),x+.03));for(let[C,L]of[[-1,1],[1,2]])rn("board",[C*(b-.85/2),b-.85/2,w(L)-.05],[.85+.1,.85+.1,.1],{tint:I0,keep:!0}),si(C<0?-b:b-.85,C<0?-b+.85:b,b-.85,b,w(L))}if(c===0){yu(0,.4,.5,1.15),rn("stone",[0,.4,.26],[2.6,2.2,.5],{tint:ss,keep:!0});for(let b of[-1,1])ri(b*1.5,-.9,.03,1.2);ys(0,-1.8,2,1.1),xn(-.4,-1.8,bg),xn(.4,-1.8,bg)}else c===i-1?(xi(0,-.2,.03,.8,.8,.5),ri(0,-.2,.55,.5)):c%2?(ri(-.5,.2,.03),Js(-.3,-.5,1.6,1,c),xn(-.3,-.5,bg)):(ut([-.3,-1.6,.03],{},()=>ri(.5,1.3,0)),yu(-.3,.1,.45,.42),Cn(-.3,.1,.03,.45));je("warm",[-.2,0,x-1]);for(let b=0;b<4;b++)for(let M of[-1,1]){let S=Math.max(1.05,1.7-c*.1),R=m-S/2-.55;R>.9&&!(b===0&&c===0&&M>5)&&Su(Math.sin(b*Math.PI/2)*-(m-.02)+Math.cos(b*Math.PI/2)*M*(S/2+.3+R/2),Math.cos(b*Math.PI/2)*(m-.02)+Math.sin(b*Math.PI/2)*M*(S/2+.3+R/2),.7,R,Math.min(u-1.5,R*.85),(c+b)%2?"A":"B",b*Math.PI/2)}}),n+=x}return ut([0,0,n],{},()=>{let c=a(i)+.5;Nr("board",-c/2,c/2,-c/2,c/2,-.12,{down:!0,tint:Oa}),Rt("stone",[0,0,-.1],[0,0,.5],c*.45,{r1:c*.38,sides:4,tint:ss}),Rt("gold",[0,0,.4],[0,0,1.4],1,{sides:16,rows:10,keep:!0,bulge:h=>.95*Math.sqrt(Math.max(.05,1-h*h*.8))});for(let h=0;h<9;h++)Rt("gold",[0,0,1.5+h*.32],[0,0,1.6+h*.32],.62-h*.05,{sides:14,keep:!0});Rt("gold",[0,0,1.3],[0,0,4.6],.1,{keep:!0}),Rt("gold",[0,0,4.5],[0,0,5.4],.2,{rows:8,sides:10,keep:!0,bulge:h=>.24*Math.sin(Math.PI*Math.min(1,h*1.05))*(1-h*.5)+.01})}),n}var _A=(i,t,e,n,s,r)=>{let a=(l,c,h)=>[h[0]/1.5,h[2]/1.5],o=(l,c,h,u)=>ne("brick",(f,d)=>{let p=nt(h,u,d);return[nt(l,c,f),s(p),p]},Math.max(1,Math.round((c-l)/.9)),Math.max(1,Math.round((u-h)/.9)),{tint:r,uv:a});o(-i/2,-e/2,0,t),o(e/2,i/2,0,t),o(-e/2,e/2,n,t)};function Ag(i,t=5){Es({bays:[t],depth:[2.2],base:.16,h:4.1,tiers:2,size:.85,type:"gable",rise:1.5,over:1.5,front:"ajar",back:"open",left:"wall",right:"wall",column:.2,tails:.75,lift:0,apron:.4,stair:0,name:{mat:i,w:1.9,h:.85}});for(let e of[-1,1])je("red",[e*(t/2-.1),-2,3]),Ua(e*(t/2+.9),-2.3,0,-Math.PI/2,.8)}function Eu(i,t,e=3){let n=t-i,s=(i+t)/2;ts(i,t,-.35,.35,0,e);for(let r of[0,1])ut([s,0,0],{angle:r*Math.PI},()=>{ne("plaster",(a,o)=>[nt(-n/2,n/2,a),-nt(.36,.3,o),o*e],Math.ceil(n/1.4),4,{tint:Ba,uv:(a,o,l)=>[l[0]/2.4,l[2]/2.4]}),st("stone",[0,-.38,.22],[n,.14,.44],{tint:Eg}),st("lacquer",[0,-.34,e-.1],[n,.12,.16],{tint:Vi,grain:0}),S0((a,o)=>[a,-.72+o*.86,e+.02+o*.5],-n/2,n/2,.83,{rafters:0,soffit:Ov,glaze:mA,edge:.18,ends:!0})});ce("tile",[[i,0,e+.5],[t,0,e+.5]],.24,.24,{tint:1.2})}function Ul(i,{bays:t=[3.3,3.3,3.3],floors:e=1,stripe:n="stripeA",name:s=null}={}){let r=D0(t),a=6.2,o=3.3;Es({bays:t,depth:[3.1,3.1],base:.3,apron:.5,h:o,tiers:1,size:.9,type:e>1?"skirt":"gablehip",skirt:{run:2.3},holeUp:e>1?[-2.3,.7,1.15,2.25]:null,rise:e>1?1:2.4,over:1.5,front:"open",back:"wall",left:"wall",right:"wall",column:.15,tails:.8,stair:0,lift:.35,name:e>1?null:s}),e>1&&ut([0,0,.3+o+1.12],{},()=>{si(-r/2+.1,r/2-.1,-a/2+.2,a/2-.2,0,[-2.3,.7,1.15,2.25]);for(let[c,h,u,f]of[[-r/2+.1,r/2-.1,-a/2+.2,-2.3],[-r/2+.1,r/2-.1,2.3,a/2-.2],[-r/2+.1,-r*.41,-2.3,2.3],[r*.41,r/2-.1,-2.3,2.3]])Nr("board",c,h,u,f,.02,{tint:I0});Te([[-r/2+.2,-a/2+.25,.05],[r/2-.2,-a/2+.25,.05],[r/2-.2,a/2-.25,.05],[-r/2+.2,a/2-.25,.05],[-r/2+.2,-a/2+.25,.05]],{span:1.6});let l=t.map(c=>c*.82);Es({bays:l,depth:[2.4,2.4],base:0,h:2.7,tiers:2,size:.8,type:"gablehip",rise:2.5,over:1.75,front:["glow","ajar","glow"],hole:[-2.3,.7,1.15,2.25],inside:()=>{Te([[-2.35,1.1,.03],[.7,1.1,.03]],{span:1.5}),Te([[-2.35,1.1,.03],[-2.35,2.3,.03]]),ut([-3.2,-.9,.03],{},()=>{ys(0,0,1.6,1.8),xi(0,0,.03,.8,1,.38),xn(0,-.75),xn(0,.75,Fr)}),ut([3,-.6,.03],{},()=>Ts.dine(2)),je("red",[-2.8,-.8,1.9]),je("red",[2.8,-.8,1.9])},back:"window",left:"glow",right:"glow",column:.14,tails:.9,lift:.55,name:s});for(let c=0;c<=t.length;c++)je("red",[nt(-r/2+.3,r/2-.3,c/t.length),-a/2-.95,2],{size:.9})}),ut([0,0,.33],{},()=>{let l=Math.floor(t.length/2);if(t.forEach((c,h)=>{let u=Tg(t)[h]+c/2;h!==l?Hv(i,u,-a/2+.75,c-.7):e<2&&Js(u,-.6,c-1.2,2.6,1),xA(i,u,a/2-.45,c-.5),je("warm",[u,-.4,o-.85])}),e>1){ut([-4.95,1.7,0],{angle:-Math.PI/2},()=>Fa(0,0,5.6,.9,0,o+1.12));for(let c of[2,4])ys(c,.3,1.4,1.4),xi(c,.3,.03,.8,.7,.4),xn(c-.55,.3)}})}function Hv(i,t,e,n){rn("timber",[t,e,.42],[n,.75,.84],{tint:Oa,grain:0,keep:!0,scale:1.4}),rn("timber",[t,e,.87],[n+.1,.88,.07],{tint:I0,grain:0,keep:!0}),Vv(i,t,e,.905,n)}function Vv(i,t,e,n,s){let r=Math.floor(s/.72);for(let a=0;a<r;a++){let o=t-s/2+s*(a+.5)/r;i==="silk"?P0(o,e,n):i==="pots"?(He(["jar","green","white"][a%3],o-.14,e+.1,n,.75),He(["white","jar","green"][a%3],o+.16,e-.16,n,.6)):i==="fruit"?Pl(o,e,n,[[.6,.16,.04],[.55,.36,.05],[.25,.3,.06],[.4,.03,.05]][a%4]):(He("white",o,e,n,.6),a%2&&He("green",o+.25,e+.15,n,.5))}}function xA(i,t,e,n){if(Vt){for(let s of[.5,1.15,1.8])st("timber",[t,e,s],[n,.42,.05],{tint:Oa,grain:0}),ut([0,0,0],{},()=>Vv(i,t,e,s+.03,n));for(let s of[-1,1])st("timber",[t+s*n/2,e,1.1],[.07,.44,2.2],{tint:Oa})}}function Gv(i,t){vg(3,2.4,2.7,t),vA(i),Rn(0,0,0,2.1,1.7,.4)}var vA=i=>{if(Hv(i,0,-.55,2.5),i==="pots")for(let t=0;t<5;t++)He(t%2?"vat":"jar",-1.5+t*.75,-1.5,0,.95);if(i==="fruit")for(let t=0;t<3;t++)Pl(-.9+t*.9,-1.4,0,[[.6,.16,.04],[.3,.32,.06],[.4,.03,.05]][t]);Cn(1,.7,0,.7,.2),Cn(.2,.75,0,.6,-.1),je("warm",[.9,-.9,2.05],{size:.8})};function Wv(i=4.4){Es({bays:[i],depth:[i],base:.5,apron:.9,h:3.1,tiers:2,size:.8,type:"pyramid",rise:2.5,over:1.75,front:"open",back:"open",left:"open",right:"open",column:.16,lift:.6,sag:.35,stair:0,floorMat:"slab",ceiling:!1});let t=i/2+.6;Te([[-t,-t,.5],[t,-t,.5],[t,t,.5]]),Te([[-t,-t,.5],[-t,t,.5]]),je("red",[0,0,2.7]),xi(0,0,.5,1.1,1.1,.5),He("white",.1,.1,1.04,.5)}var Fv=[["sleep","dine","cook"],["study","dine","sleep"],["weave","store","sleep"],["pots","store","cook"],["sleep","shrine","study"],["wine","wine","cook"],["music","dine","sleep"],["store","weave","cook"],["study","shrine","store"],["sleep","music","dine"],["pots","pots","sleep"],["cook","wine","store"]];function qv(i,{w:t=3.3,type:e="gable",h:n=3}={}){let s=Fv[i%Fv.length],r=[t,t+.2,t];Es({bays:r,depth:[2.75,2.75],base:.36,apron:.75,h:n,tiers:1,size:.72,type:e,rise:e==="gable"?1.9:2.2,over:1.35,lift:e==="gable"?0:.35,front:["window","ajar","window"],back:["window","wall","window"],left:"wall",right:"wall",column:.14,tails:.7,struts:!1,mid:!1,stair:1.8,inside:()=>{if(s.forEach((a,o)=>ut([(o-1)*(t+.1),0,.03],{},()=>Ts[a](i+o))),je("warm",[0,-.5,n-.8]),i%3===0)for(let a of[-1,1])st("plaster",[a*(t/2+.1),1.7,n/2],[.12,2,n],{tint:Ba}),Xe(a*(t/2+.1)-.06,a*(t/2+.1)+.06,.7,2.7,0,n)}}),je("red",[1.25,-4,2.55],{size:.8}),i%2&&He("vat",-3.2,-3.9,0),i%3===1&&Cn(3.6,-3.9,0,.7,.2)}function Xv(i,t,e,n){for(let o=0;o<40;o++){let l=nt(-i/2,i/2,o/40),c=nt(-i/2,i/2,(o+1)/40);si(-t/2,t/2,l,c,e((l+c)/2))}let s=[[-5.1,1.75],[0,2.35],[5.1,1.75]],r=o=>s.find(([l,c])=>Math.abs(o-l)<c),a=o=>{let l=r(o);return l?n-.25+Math.sqrt(l[1]**2-(o-l[0])**2)*(l[1]>2?1.02:.95):n-.9};for(let o of[-1,1])ne("slab",(l,c)=>{let h=nt(-i/2,i/2,l);return[o*t/2,h,nt(a(h),e(h)-.02,c)]},120,5,{flip:o>0,uv:(l,c,h)=>[h[1]/2,h[2]/2],tint:1.15});for(let o of[-1,1])ne("slab",(l,c)=>{let h=nt(-i/2,i/2,l);return[o*t/2,h,nt(a(h),e(h)-.02,c)]},120,1,{flip:o<0,uv:(l,c,h)=>[h[1]/2,h[2]/2],tint:.6});ne("slab",(o,l)=>{let c=nt(-i/2,i/2,l);return[nt(-t/2,t/2,o),c,e(c)]},4,40,{uv:(o,l,c)=>[c[0]/2,c[1]/2]});for(let[o,l]of s){let c=l>2?1.02:.95;ne("slab",(h,u)=>{let f=u*Math.PI;return[nt(-t/2,t/2,h),o-Math.cos(f)*l,n-.25+Math.sin(f)*l*c]},6,24,{both:!0,uv:(h,u)=>[h*t/2,u*l*1.6],tint:.85});for(let h of[-1,1])for(let u=0;u<17;u++){let f=(u+.5)/17*Math.PI;rn("stone",[h*(t/2+.03),o-Math.cos(f)*(l+.19),n-.25+Math.sin(f)*(l+.19)*c],[.16,.4,l*Math.PI/17-.012],{R:Ys(-f,0,0),tint:u===8?[.6,.57,.5]:ss,r:.015,keep:!0})}}for(let o of[-2.55,2.55])for(let l of[-1,1])ne("slab",(c,h)=>{let u=nt(-Math.PI/2,Math.PI/2,c);return[l*(t/2+Math.cos(u)*.9),o+Math.sin(u)*.55,nt(n-1,n+1-0*h,h)]},8,2,{both:!0,uv:(c,h)=>[c,h]});for(let o of[-2.55,2.55])for(let l of[-1,1])ne("stone",(c,h)=>{let u=nt(-Math.PI/2,Math.PI/2,c);return[l*(t/2+Math.cos(u)*.95*(1-h)),o+Math.sin(u)*.6*(1-h),n+1+.5*h]},8,2,{both:!0,tint:ss});for(let o of[-1,1])ce("stone",Array.from({length:15},(c,h)=>{let u=nt(-i/2,i/2,h/14);return[o*(t/2-.05),u,e(u)+.02]}),.42,.26,{tint:ss}),Te(Array.from({length:15},(c,h)=>{let u=nt(-i/2+.2,i/2-.2,h/14);return[o*(t/2-.1),u,e(u)+.13]}),{span:1.7})}function Yv(i,t,e){for(let n=0;n<4;n++)ut([0,0,0],{angle:n*Math.PI/2},()=>{let s=n%2?t:i,r=n%2?i:t;ne("brick",(a,o)=>[nt(-s/2,s/2,a),-r/2,o*e],3,6,{tint:1.25,uv:(a,o,l)=>[l[0]/1.7,l[2]/1.7]})});Ne("slab",[-i/2,-t/2,e],[i/2,-t/2,e],[i/2,t/2,e],[-i/2,t/2,e],{uv:[0,0,i/2,t/2]})}function Fl(i,t,e,n,s,r,{tint:a=[1,1,1],roll:o=lt(0,6.28),cup:l=.12,lean:c=.5,down:h=!1}={}){let u=Kn(i),f=Vt?2:1,d=Vt?[-1,0,1]:[-1,1],p=be(e),_=be(Ke(p,Math.abs(p[2])<.9?[0,0,1]:[1,0,0])),m=Ke(_,p),g=Ut(_.map(v=>v*Math.cos(o)),m,Math.sin(o)),x=Ke(g,p),y=u.k;for(let v=0;v<=f;v++)for(let T of d){let b=v/f,M=Ut(Ut(Ut(t,p,b*s),g,T*n/2),x,(T?-l*n:0)-l*s*b*b),S=be(Ut(Ut(M,r,-1),[0,0,1],c));u.point(M,S,(T+1)/2,h?1-b:b,a,1)}u.grid(y,f+1,d.length,!1)}var Zv=(i,t,e)=>{let n=Math.hypot((i[0]-t[0])/e[0],(i[1]-t[1])/e[1],(i[2]-t[2])/e[2]);return nt(.42,1.1,Ri(.35,1.05,n))*nt(.72,1.1,Ri(-.9,.8,(i[2]-t[2])/e[2]))},js=(i,t,e,n,s,r,a=1)=>{for(let o=0;o<n;o++){let l=lt(-.75,1),c=lt(0,6.283),h=Math.sqrt(1-l*l),u=Math.cbrt(lt(.25,1)),f=[Math.cos(c)*h,Math.sin(c)*h,l],d=[0,1,2].map(m=>t[m]+f[m]*e[m]*u),p=Zv(d,t,e),_=lt(.85,1.15);Fl(i,d,be(Ut(f,[lt(-.6,.6),lt(-.6,.6),lt(-.5,.35)])),s*lt(.7,1.25),s*a*lt(.8,1.2),t,{tint:[r[0]*p*_,r[1]*p,r[2]*p*lt(.8,1.2)]})}},N0=(i,t,e=1)=>Ue("bark",i,(n,s)=>t*(1-.62*n)*(1+.7*Math.exp(-n*14))*(1+.09*Math.sin(s*5+n*7)),{rows:14,sides:12,tint:e}),yA=i=>()=>{let t=4.6+i*.5,e=[];N0([[0,0,-.2],[.12,.05,1.2],[-.1+i*.3,.1,2.6],[.1,0,t]],.3),Rn(0,0,0,1.3,1.3,.5);for(let r=0;r<10;r++){let a=r*2.4+i,o=lt(1.3,2.5),l=lt(2.4,t),c=[Math.cos(a)*o,Math.sin(a)*o,lt(t+.6,t+2.3)];Ue("bark",[[.05,.05,l],[c[0]*.45,c[1]*.45,nt(l,c[2],.65)],c],h=>.11*(1-h*.75),{rows:7,sides:6}),e.push(c,[c[0]*.6,c[1]*.6,c[2]+.2])}let n=[0,0,t+.4],s=[3.4,3.4,3.2];for(let r of e)for(let a=0;a<17;a++){let o=lt(0,6.283),l=lt(.1,1.25),c=[r[0]+Math.cos(o)*l,r[1]+Math.sin(o)*l,r[2]+lt(-.3,.55)-l*.2],h=lt(1.5,3.6),u=Zv(c,n,s);Fl("willow",c,[Math.cos(o)*.22,Math.sin(o)*.22,-1],lt(.5,.8),Math.min(h,c[2]-.9),n,{tint:[.95*u,1*u,.7*u],cup:.02,lean:.8,down:!0})}js("broad",[0,0,t+1.4],[2.3,2.3,1.1],60,.9,[.9,1.1,.5])},SA=i=>()=>{let t=4.2+i;N0([[0,0,-.2],[.1,0,1.4],[-.08,.1,3],[.05,0,t]],.34),Rn(0,0,0,1.6,1.6,.5);for(let e=0;e<9;e++){let n=e*2.4+i*2,s=e?lt(1.3,2.4):.2,r=t+(e?lt(0,1.8):2.4),a=[Math.cos(n)*s,Math.sin(n)*s,r];Ue("bark",[[0,0,lt(2.4,t)],[a[0]*.5,a[1]*.5,nt(t,r,.5)],a],o=>.13*(1-o*.7),{rows:6,sides:6}),js("broad",a,[1.5,1.5,1.15],Vt?74:40,Vt?.85:1.15,[.75,.9,.55])}},bA=i=>()=>{Rn(0,0,0,1.4,1.4,.45),N0([[0,0,-.1],[.22,.05,.7],[.05,.2,1.5],[.2,.1,2.1]],.2,[.13,.085,.07]);for(let t=0;t<8;t++){let e=t*2.4+i,n=t?lt(1,1.9):.2,s=t?lt(2.3,3.7):4,r=[Math.cos(e)*n,Math.sin(e)*n,s];Ue("bark",[[.12,.12,lt(1.3,2)],[r[0]*.5,r[1]*.5+.1,nt(1.9,s,.55)],r],a=>.085*(1-a*.72),{rows:7,sides:6,tint:[.13,.085,.07]}),js("blossom",r,[1.05,1.05,.72],Vt?62:34,Vt?.62:.85,i>.5?[1,.82,.86]:[1,.62,.7])}if(Vt)for(let t=0;t<70;t++){let e=lt(0,6.283),n=2.6*Math.sqrt(lt()),s=Kn("petal"),r=s.k,a=[Math.cos(e)*n,Math.sin(e)*n,.022],o=lt(0,6),l=.035;for(let[c,h]of[[-1,-1],[-1,1],[1,-1],[1,1]])s.point([a[0]+l*(c*Math.cos(o)-h*Math.sin(o)),a[1]+l*(c*Math.sin(o)+h*Math.cos(o)),a[2]],[0,0,1],0,0,[.75,.42,.47],1);s.grid(r,2,2,!1)}},TA=i=>()=>{Rn(0,0,0,1.4,1.4,.5),N0([[0,0,-.2],[.35,0,2],[-.1,.2,4.4],[.4,0,6.4],[.3,.1,8.2]],.3,[.2,.12,.08]);for(let e=0;e<13;e++){let n=e*2.4+i*3,s=nt(3.4,8.2+.2,e/12),r=nt(2.7,.7,e/12)*lt(.8,1.1),a=[Math.cos(n)*r+.15,Math.sin(n)*r,s+.25];Ue("bark",[[.15,.1,s-.4],[a[0]*.55,a[1]*.55,s-.1],a],o=>.1*(1-o*.7),{rows:7,sides:6,tint:[.2,.12,.08]}),js("needle",a,[1.25,1.25,.36],Vt?46:26,Vt?.72:1,[.7,.9,.75]),js("needle",[a[0]*.55,a[1]*.55,s+.15],[.8,.8,.28],20,.7,[.7,.9,.75])}},EA=i=>()=>{let t=4.4+i;Ue("bark",[[0,0,-.3],[.1,0,2],[0,0,t]],e=>.34-.2*e,{rows:4,sides:5});for(let e=0;e<6;e++){let n=e*2.4+i,s=e?1.7:.2;js("broad",[Math.cos(n)*s,Math.sin(n)*s,t+(e?lt(0,1.6):2.2)],[1.6,1.6,1.2],13,1.9,[.62,.76,.45])}},wA=i=>()=>{Ue("bark",[[0,0,-.3],[.3,0,4],[.3,.1,8.2]],e=>.3-.2*e,{rows:4,sides:5,tint:[.2,.12,.08]});for(let e=0;e<9;e++){let n=e*2.4+i*3,s=nt(3.4,8.2+.2,e/8),r=nt(2.4,.4,e/8);js("needle",[Math.cos(n)*r,Math.sin(n)*r,s+.25],[1.5,1.5,.45],9,1.7,[.6,.8,.65])}},AA=()=>{for(let i=0;i<4;i++)js("broad",[lt(-.4,.4),lt(-.4,.4),.4],[.62,.62,.5],24,.5,[.7,.95,.5]);Rn(0,0,0,.9,.9,.5)},RA=()=>{js("broad",[0,0,.36],[.5,.5,.36],44,.36,[.7,1,.55]),Rn(0,0,0,.7,.7,.45);for(let i=0;i<7;i++){let t=i*2.4,e=.4*Math.sqrt(i/7),n=[Math.cos(t)*e,Math.sin(t)*e,.68+.1*(1-e)+lt(-.05,.05)];for(let s=0;s<16;s++){let r=s*2.4,a=.3+.7*s/16,o=be([Math.cos(r)*a,Math.sin(r)*a,1.15-a]);Fl("peony",n,o,.13,.13,Ut(n,[0,0,-.2]),{tint:[1,1,1].map(l=>l*nt(.6,1.1,a)),roll:0,cup:-.2})}}},CA=()=>{for(let i=0;i<9;i++){let t=i*2.4,e=.95*Math.sqrt(i/9),n=i%3===0?lt(.18,.42):.02,s=lt(.24,.42),r=[Math.cos(t)*e,Math.sin(t)*e,n],a=lt(-.12,.12)*(n>.1?1.6:.1);ne("lotusleaf",(o,l)=>{let c=.1+o*6.08,h=l*s;return[r[0]+Math.cos(c)*h,r[1]+Math.sin(c)*h,r[2]+.07*l*l*(n>.1?1.4:.35)+.012*Math.sin(c*7)*l+a*Math.cos(c)*l]},18,3,{both:!0,tint:[.09,.2,.075].map(o=>o*lt(.75,1.3)),uv:(o,l)=>[o,l]}),n>.1&&Ue("blade",[[r[0],r[1],-.5],r],()=>.012,{rows:3,sides:5,tint:[.1,.2,.06]})}for(let[i,t,e,n]of[[.3,-.35,.62,1],[-.5,.3,.5,.45]]){Ue("blade",[[i,t,-.5],[i,t,e]],()=>.012,{rows:3,sides:5,tint:[.1,.2,.06]});for(let s=0;s<16;s++){let r=s*2.4,a=(.25+.75*s/16)*n;Fl("peony",[i,t,e],be([Math.cos(r)*a,Math.sin(r)*a,1.1-a*.8]),.11,.21,[i,t,e-.2],{tint:[1,.86,.9],roll:0,cup:-.22})}}},PA=()=>{for(let i=0;i<26;i++){let t=lt(0,6.283),e=.5*Math.sqrt(lt()),n=lt(1.1,2.2),s=[Math.cos(t)*e,Math.sin(t)*e,-.5];Fl("reed",s,[lt(-.14,.14),lt(-.14,.14),1],.34,n,[0,0,-1],{tint:[lt(.8,1.1),lt(.85,1.05),.7],cup:.03})}},IA=()=>{for(let i=0;i<5;i++)Fl("grasscard",[lt(-.15,.15),lt(-.15,.15),-.02],[lt(-.2,.2),lt(-.2,.2),1],.55,lt(.22,.4),[0,0,-2],{tint:[1,1,1].map(t=>t*lt(.8,1.15)),roll:i*1.26,cup:.02})},DA={willow:yA,broad:SA,peach:bA,pine:TA,farbroad:EA,farpine:wA,bush:()=>AA,peony:()=>RA,lotus:()=>CA,reed:()=>PA,clump:()=>IA};function Ce(i,t,e,n=0,s=1){let r=Math.floor(Ge()*2);/willow|broad|peach|pine/.test(i)&&Xe(t-.3,t+.3,e-.3,e+.3,-1,2.4),Fe(`${i}-${r}`,()=>{DA[i](r)()},[t,e,n],{angle:Ge()*6.283,size:s*lt(.88,1.14),tint:lt(.88,1.1),open:1})}function ka(i,t,e,n,s,r=()=>!0,a=0){let o=Math.round((e-i)*(n-t)*s);for(let l=0;l<o;l++){let c=lt(i,e),h=lt(t,n);ii(c,h,2,3)<-.25||!r(c,h)||Vt&&Ce("clump",c,h,typeof a=="function"?a(c,h):a,lt(.6,1.3))}}var U0=(i,t,e,n=1,s=1)=>{let r=Math.floor(Ge()*3);Xe(i-.45*n,i+.45*n,t-.4*n,t+.4*n,e,e+n),Fe(`rock-${r}`,()=>{let a=r*17.3;ne("rock",(o,l)=>{let c=o*2*Math.PI,h=(l-.5)*Math.PI,u=[Math.cos(c)*Math.cos(h),Math.sin(c)*Math.cos(h),Math.sin(h)],f=.62+.2*ii(u[0]+a,u[1],u[2],.9)+.09*ii(u[0],u[1]+a,u[2],.32);return[u[0]*f,u[1]*f*.8,u[2]*f+.25]},30,20,{tint:1,uv:(o,l)=>[o*2,l]}),Rn(0,0,0,.95,.85,.5)},[i,t,e],{angle:Ge()*6,size:[n,n,n*s]})};var F0=-1.1,za=[-43,-27],Va=[-37,-5.4,-19.5,4.6],{LIME:Ha,LIME_D:LA,RED:Q3}=bu,NA=i=>{let t=ze(1-((i+35)/10)**2,0,1);return .04+1.75*t*(2-t)*.72+.35*t},wu=[-108,-96,108,101],tM=[[-500,za[0],500,za[1]],Va],Ol=[{name:"Town gate \u901A\u6D4E\u95E8",at:[8.8,-45.3,0],yaw:-.3,pitch:.13,hint:"The river, the three-arched stone bridge and the town gate. Tang gates have timber-framed passages, not arches."},{name:"Avenue \u5929\u8857",at:[-2.6,-5.6,0],yaw:.07,pitch:.09,hint:"The avenue: a sanded road between ditches, willows and the white walls of the wards."},{name:"Great hall \u5BA3\u653F\u6BBF",at:[-3.2,16.5,0],yaw:.12,pitch:.2,hint:"The great hall on its double terrace, after the Hanyuan Hall of Chang\u2019an: huge brackets, owl-tail ridge ends, a low calm roof."},{name:"Pagoda and pond \u96C1\u5854",at:[-18.3,-8,0],yaw:-.53,pitch:.17,hint:"The brick pagoda, built like the Great Wild Goose Pagoda, over the lotus pond of the temple."},{name:"West Market \u897F\u5E02",at:[19.2,-5.2,0],yaw:.72,pitch:.1,hint:"The market of the Silk Road traders: silk, three-colour pottery, fruit, a wine house and a lamp tree."},{name:"Terrace \u6BBF\u524D",at:[3.2,36.2,3.8],yaw:3.24,pitch:-.07,hint:"From the terrace of the great hall back over the avenue to the gate."},{name:"River \u8FD0\u6CB3",at:[-22,-24.6,0],yaw:2.15,pitch:.02,hint:"Painted boats and cargo boats of the canal under the bridge."},{name:"From above \u4FEF\u77B0",at:[47,-62,33],yaw:-.52,pitch:-.33,hint:"The whole town from the south-east. Pick another place to walk again.",fly:!0}],eM=[{x:-15,y:-32.5,yaw:.06,l:10.5,w:2.7},{x:17,y:-38.5,yaw:Math.PI+.1,l:9.5,w:2.5,tint:[.05,.16,.13]},{x:-30,y:-39,yaw:-.08,l:9,w:2.5,cabin:!1,sail:!0,tint:[.16,.09,.05]},{x:34,y:-31,yaw:Math.PI,l:8.6,w:2.4,cabin:!1,tint:[.16,.09,.05]},{x:58,y:-36,yaw:.1,l:9,w:2.5,cabin:!1,sail:!0,tint:[.16,.09,.05]}],nM=[[-32,5.9,1.35,.7],[38,21,7.6,1.1]],iM=[[-26,7,0,11,90],[0,20,0,13,60]];function an(i,t,e,n,s,r=0,a=2){let o=Math.ceil((e-i)/a),l=Math.ceil((n-t)/a),c=typeof s=="function"?s:()=>s;for(let h=0;h<o;h+=14)for(let u=0;u<l;u+=14){let f=i+h*a,d=t+u*a,p=Math.min(e,f+14*a),_=Math.min(n,d+14*a),m=Math.max(1,Math.round((p-f)/a)),g=Math.max(1,Math.round((_-d)/a));UA(f,d,p,_,m,g,c,r)}}function UA(i,t,e,n,s,r,a,o){if(x0())return;let l=Kn("land"),c=l.k;for(let h=0;h<=s;h++)for(let u=0;u<=r;u++){let f=nt(i,e,h/s),d=nt(t,n,u/r),p=ze(a(f,d),0,1);l.point([f,d,o],[0,0,1],f/3.2,d/3.2,[p,p,p])}l.grid(c,s+1,r+1,!1)}function ai(i,t,e,n,s,r=.02,a=3,o=1){let l=Math.max(1,Math.round((n-t)/2)),c=Math.max(1,Math.round((s-e)/2));ne(i,(h,u)=>[nt(t,n,h),nt(e,s,u),r],l,c,{uv:(h,u,f)=>[f[0]/a,f[1]/a],tint:o})}var $v=(i,t,e=.06,n=.3)=>ce("stone",[[i[0],i[1],e],[t[0],t[1],e]],n,.24,{tint:Ha});function Jv(i,t,e,n){st("slab",[(i+t)/2,e+n*.4,-1.2],[t-i,.8,2.36],{scale:2,tint:.9});let s=Math.round((t-i)/1.9);for(let r=0;r<s;r++)st("stone",[nt(i,t,(r+.5)/s),e+n*.36,0],[(t-i)/s-.015,.95,.24],{tint:Ha,grain:0});for(let r=i+4;r<t;r+=9)Rt("stone",[r,e+n*.6,.1],[r,e+n*.6,.62],.15,{r1:.18,tint:LA,sides:10})}function Kv(i,t){for(let e=0;e<7;e++)st("stone",[i,t-.3-e*.34,-.1-e*.18],[4.2,.38,.2],{tint:Ha,grain:0})}function jv(i){let t=(e,n,s)=>Nl(Math.min(i*e,i*n),Math.max(i*e,i*n),7.2,s);ut([0,-13,0],{},()=>{t(13.4,15.6,{rail:!1}),t(15.6,22.8,{crest:!1,rail:!1}),t(22.8,44),t(44,66),Te([[i*13.6,2.05,7.3],[i*14.4,2.05,7.3]]),Te([[i*17.4,2.05,7.3],[i*22.8,2.05,7.3]])}),an(Math.min(i*21,i*66),-16.9,Math.max(i*21,i*66),-15.8,.75),an(Math.min(i*13.4,i*66),-10.6,Math.max(i*13.4,i*66),-8,.6),ut([i*17.4,-9.5,0],{angle:i*Math.PI/2},()=>{for(let r=0;r<44;r++)st("stone",[0,-19+(r+.5)*19/44,7.3*(r+.5)/44],[2.3,19/44+.03,7.3/44+.02],{tint:Ha,grain:0,skip:"y+z-"});for(let r of[-1,1])ne("brick",(a,o)=>[r*1.2,nt(-19,0,a),nt(0,7.3*a,o)],12,4,{both:!0,tint:1.25,uv:(a,o,l)=>[l[1]/1.7,l[2]/1.7]}),ce("stone",[[r*1.2,-19,.12],[r*1.2,0,7.3+.12]],.36,.24,{tint:Ha});Xe(i*1.2-.1,i*1.2+.1,-19*.86,0,0,7.3+.6),gu(-1.2,1.2,-19,0,0,7.3)}),ut([i*15.9,-9.5,0],{},()=>{ts(-1.5,1.5,-1.2,1.2,0,7.3),Yv(3,2.4,7.3),Te([[-1.4,1.1,7.3],[1.4,1.1,7.3]],{span:1.4}),Te([[-i*1.4,1.1,7.3],[-i*1.4,-1.1,7.3]],{span:1.4})})}var Rg=(i,t)=>ii(i,t,1,6)*.35,sM={river:{box:[-60,-60,60,-18],make(){an(-420,-110,420,-43.8,(i,t)=>(Math.abs(i)<5&&t>-62?.1:.92)+Rg(i,t)-(t>-48?.35:0),0,4),an(-420,-26.2,420,-16.8,(i,t)=>(Math.abs(i)>62?.9:.18)+Rg(i,t),0,4);for(let i of[-1,1])an(i<0?-420:62,-16.8,i<0?-62:420,110,(t,e)=>.72+Rg(t,e),0,6);Jv(-62,62,-43,-1),Jv(-62,62,-27,1);for(let i of[-1,1])for(let t of[-43,-27])ne("land",(e,n)=>[i*nt(62,420,e),t+(t<-40?-1:1)*(.9-2.4*n),-2*n*n],60,3,{tint:[.7,.7,.7],both:!0,uv:(e,n,s)=>[s[0]/3,s[1]/3]});ai("paving",-5,-92,5,-44.6),ai("paving",-30,-25.9,30,-17.6),$v([-30,-17.9],[-13.6,-17.9]),ut([0,-35,0],{},()=>Xv(20,8,i=>NA(i-35),F0)),Kv(-18,-26.8),Kv(20,-26.8);for(let[i,t]of[[-9.5,-46.5],[11.5,-47],[-19,-47.5],[27,-46.8],[-33,-46.5],[42,-47.5],[-50,-47]])Ce("willow",i,t,0,1);for(let[i,t]of[[-34,-23.6],[36,-23.8],[-47,-22.5],[49,-22.5],[-58,-23],[59,-23]])Ce("willow",i,t,0,1.05);for(let[i,t]of[[-14,-49],[16,-50],[-25,-51.5]])Ce("peach",i,t,0,1);for(let i=-58;i<60;i+=5.5)Math.abs(i)>8&&Ce("reed",i+lt(-2,2),-42.6,F0+.4,.9),Math.abs(i)>24&&Ce("reed",i+lt(-2,2),-27.4,F0+.4,.8);for(let i of[-7.4,7.4])Ua(i*.78,-46.2,0,(i<0,-Math.PI/2),1),Ua(i*.78,-23.9,0,Math.PI/2,1);for(let i of[-12,12])is(i,-45.2,0,i<0?0:Math.PI),is(i,-24.6,0,i<0?0:Math.PI);is(-27,-24.6),is(27,-24.6,0,Math.PI),Cn(-22,-23.6,0,.8,.2),Cn(-21.1,-23.9,0,.7,.9),Cn(-21.6,-23.7,.8,.6,.5);for(let i=0;i<6;i++)He("vat",23+i%3*.8,-23.8+Math.floor(i/3)*.8,0);ka(-34,-56,34,-44.6,1.5,(i,t)=>Math.abs(i)>5.6&&t<-45)}},gate:{box:[-24,-22,24,-7],make(){ut([0,-13,0],{},()=>kv());for(let i of[-1,1])ut([i*19.2,-16.2,0],{},()=>wg(7.1,{w:6.6,bays:[2,2.2,2],batter:.7,tails:.9,mat:"brick"})),Ll(i*12,-20.2,0,8.5,i<0?"silkA":"silkB"),Ll(i*15,-20.6,0,7.6,i<0?"silkB":"silkA"),Ks(i*5.4,-20.8,0,1.15);ai("paving",-14,-8.4,14,-6),ai("paving",-3,-18,3,-8);for(let i of[-1,1])ai("paving",i*7.6-2,-18,i*7.6+2,-8)}},wallW:{box:[-66,-17,-13,-7],make(){jv(-1)}},wallE:{box:[13,-17,66,-7],make(){jv(1)}},wallFarW:{box:[-112,-17,-62,-9],make(){ut([0,-13,0],{},()=>{Nl(-112,-90),Nl(-90,-66)}),an(-112,-16.9,-62,-15.8,.75),an(-112,-10.5,-62,-8,.7)}},wallFarE:{box:[62,-17,112,-9],make(){ut([0,-13,0],{},()=>{Nl(66,90),Nl(90,112)}),an(62,-16.9,112,-15.8,.75),an(62,-10.5,112,-8,.7)}},avenue:{box:[-16,-8,16,31],make(){ai("earth",-5.4,-6,5.4,26,.02,3.4,1.22);for(let i of[-1,1]){ai("paving",Math.min(i*5.4,i*9.9),-6,Math.max(i*5.4,i*9.9),26),$v([i*5.4,-6],[i*5.4,25.5]),ai("mud",Math.min(i*9.9,i*10.7),-6,Math.max(i*9.9,i*10.7),25,-.5);for(let t of[9.85,10.75])ce("stone",[[i*t,-6,-.18],[i*t,25,-.18]],.22,.62,{tint:Ha});for(let t of[4,12])for(let e=-1;e<=1;e++)st("stone",[i*10.3,t+e*.75,.1],[1.3,.7,.16],{tint:Ha,grain:0});an(Math.min(i*10.8,i*15),-8,Math.max(i*10.8,i*15),26,(t,e)=>e>1&&e<7&&i>0||e>9&&e<15&&i<0?.1:.72),[-4,2,8.4,16.4,22].forEach((t,e)=>{i>0&&e===1&&(t=-.4),Ce(e%2?"peach":"willow",i*12.4,t,0,e%2?1.1:1)});for(let t of[-1.6,6.6,14,21])is(i*8.9,t,0,i>0?Math.PI:0);for(let t of[2,10,18])Ll(i*9.2,t+.6,0,6.2,t/2%4===1?"silkA":"silkB",i>0?Math.PI:0);ka(Math.min(i*11,i*14.4),-7,Math.max(i*11,i*14.4),25,2.2,(t,e)=>!(e>.5&&e<7.5&&i>0||e>8.5&&e<15.5&&i<0))}ut([-15,12,0],{angle:Math.PI/2},()=>{Eu(-20,-3.2),Eu(3.2,14),Ag("signWardW",5.4)}),ut([15,4,0],{angle:-Math.PI/2},()=>{Eu(-22,-3.2),Eu(3.2,12),Ag("signWardE",5.4)}),ai("paving",-31,26,31,31.2);for(let i of[-1,1])C0(i*11.5,28.6,0,7.5),Ua(i*6.2,25.2,0,-Math.PI/2,1.25),ai("paving",Math.min(i*10.7,i*16),i>0?1.4:9.4,Math.max(i*10.7,i*16),i>0?6.6:14.6,.03)}},hall:{box:[-27,26,27,60],make(){ut([0,46,0],{},()=>{Bv();for(let i of[-1,1])Ll(i*10.5,-13.2,2.2,7.5,"silkA"),Ks(i*7.2,-13,2.2,1.1),Ks(i*7.2,-8.6,3.8,1);ut([0,-13,2.2],{},()=>{})})}},wings:{box:[-62,28,62,62],make(){an(-62,26,-26,62,.62),an(26,26,62,62,.62),an(-62,59,62,110,.85,0,5);for(let i of[-1,1]){ut([i*35,39,0],{},()=>wg(6.2,{w:7.4,bays:[2.3,2.5,2.3],batter:.6,tails:1.1,rise:2.9,tiers:3,h:3.4,kind:i<0?"music":"study"})),ut([i*35,39,0],{angle:Math.PI},()=>{Br(0,-3.7,2.1,0,6.42,{run:.31})}),ut([i*50.5,41,0],{},()=>L0(6)),ut([i*29.2,47.5,0],{},()=>L0(1,{w:3.6,base:2.2})),Ce("pine",i*29.6,33,0,.95),Ce("pine",i*42,33,0,.95),Ce("peach",i*47,33,0,1.1),Ce("broad",i*54,33,0,1),Ce("peach",i*58,36,0,1);for(let t=0;t<6;t++)Ce("peony",i*(44+t*2.4),30+t%2,0,1.2)}ka(-60,27,-31,38,1.6),ka(31,27,60,38,1.6)}},pagoda:{box:[-42,6,-22,27],make(){ut([-32,17,0],{},()=>{zv()});for(let i of[-1,1])Ks(-32+i*3.6,6.4,0,1.1),Ce("pine",-32+i*11.6,23,0,1);ut([-32,5.9,0],{},()=>{Rn(0,0,0,1.2);for(let i=0;i<3;i++){let t=i*2.094+.5;ce("bronze",[[Math.cos(t)*.5,Math.sin(t)*.5,0],[Math.cos(t)*.42,Math.sin(t)*.42,.55],[Math.cos(t)*.3,Math.sin(t)*.3,.8]],.12,.14)}Rt("bronze",[0,0,.55],[0,0,1.25],.6,{sides:20,rows:8,bulge:i=>.62-.2*(1-i)**2+.06*(i>.85),keep:!0}),Rt("mud",[0,0,1.1],[0,0,1.2],.52,{sides:16})})}},garden:{box:[-52,-9,-16,26],make(){let[i,t,e,n]=Va,s=(r,a)=>Math.abs(a-12)<2.2&&r>-26||Math.abs(r+32)<3&&a>4&&a<9?.05:Math.hypot(r+17.8,a+7.5)<2.4?.2:.85;an(-62,n,-15,26,s),an(-62,-8,i,n,s),an(e,-8,-15,n,s),an(i,-8,e,t,s),ai("paving",-26,10.4,-15,13.6,.03),ai("paving",-34,4.6,-30,9.2,.03);for(let[r,a,o,l]of[[i,t,e,t],[e,t,e,n],[e,n,i,n],[i,n,i,t]]){let c=Math.hypot(o-r,l-a),h=(o-r)/c,u=(l-a)/c;ne("rock",(f,d)=>{let p=f*c,_=.25*ii(p,d,r,1.1),m=.35-.8*d+_*(d<.98?1:0);return[r+h*p+u*m,a+u*p-h*m,.03-1.9*d+_*.2*d]},Math.round(c*2),5,{both:!0,uv:(f,d)=>[f*c/3,d*.7]});for(let f=.8;f<c;f+=lt(1.1,2.1))Ge()<.72&&U0(r+h*f+u*.1,a+u*f-h*.1,-.35,lt(.55,1.05),lt(.7,1.1))}for(let r=0;r<26;r++){let a=lt(i+1.2,e-1.2),o=lt(t+1,n-1);Math.abs(a+30.5-(o+1)*.55)<2.6||Ce("lotus",a,o,F0+.03,lt(.9,1.4))}U0(-24,1.8,-.9,2.1,1.8),U0(-25.4,1.3,-.9,1.4,1.5),Ce("pine",-24.1,2.4,-.4,.42),ut([-41.8,-1.5,0],{angle:Math.PI/2},()=>Wv(4)),ut([-46,18,0],{angle:Math.PI/2},()=>L0(5,{lamps:1}));for(let[r,a,o,l]of[["peach",-20.5,7.6,1.1],["peach",-24.8,6.2,.95],["willow",-38.8,6.2,1],["peach",-40.5,10.8,1.1],["willow",-17.2,1.2,.9],["peach",-44,4.6,1],["broad",-49.5,-4,1],["pine",-43,24,1],["broad",-21,24.2,1.05],["broad",-52,9,1.1],["peach",-28,-8.4+1,.8]])Ce(r,a,o,0,l);for(let r=0;r<15;r++)Ce("peony",-29+r%8*1.15+lt(-.2,.2),5+Math.floor(r/8)*.9+(r%8<1?.1:0),0,1.05);for(let[r,a]of[[-17.5,8.4],[-17.2,16.5],[-41,-5.6],[-38.6,-8]])Ce("bush",r,a,0,1.1);Ks(-22.2,9.3,0,.95),Ks(-22.2,14.8,0,.95),Ks(-18.4,3.6,0,.9),ka(-52,-8,-16,25,2.1,(r,a)=>!(r>i-.4&&r<e+.4&&a>t-.4&&a<n+.4)&&s(r,a)>.5&&!(Math.abs(r+32)<9.4&&Math.abs(a-17)<9.4)&&!(r<-42.8&&r>-49&&a>8))}},marketN:{box:[20,13,52,26],make(){an(15,14,62,26,.3),ut([24.5,18.6,0],{},()=>Ul("silk",{bays:[3,3]})),ut([34.2,18.6,0],{},()=>Ul("wine",{bays:[3.4,3.8,3.4],floors:2,name:{mat:"signWine",w:2.2,h:1}})),ut([44,18.6,0],{},()=>Ul("pots",{bays:[3,3]})),ut([28.4,13.9,0],{},()=>{Rt("lacquer",[0,0,0],[0,0,6.2],.07,{tint:We,keep:!0}),ce("lacquer",[[0,0,5.9],[1.2,0,6]],.05,.05,{tint:We}),ne("wineflag",(i,t)=>[.12+t*1.05,.06*Math.sin(i*7)*i,5.86-i*1.7],10,4,{both:!0,tint:[1,1,1],uv:(i,t)=>[t,1-i]})});for(let i=0;i<5;i++)He("vat",29.2+i*.85,13.6,0,1);Ce("broad",19,22,0,1),Ce("broad",51,22,0,1)}},marketE:{box:[42,-8,54,14],make(){an(41,-8,62,14,.25),ut([48,8.4,0],{angle:-Math.PI/2},()=>Ul("fruit",{bays:[3,3]})),ut([48,0,0],{angle:-Math.PI/2},()=>Ul("silk",{bays:[3.2,3.2]})),Ce("willow",44.6,-6,0,.9)}},market:{box:[16,-8,44,14],make(){an(15,-8,41,14,(i,t)=>t<-5.5||i<17.5?.6:.12),ai("paving",17.5,1.6,41,6.4,.03),ai("paving",30.6,6.4,35.4,14,.03),C0(33,5,0,8.6);for(let[i,t,e,n,s]of[[23.4,9.2,0,"silk","stripeA"],[27.4,9.4,0,"fruit","stripeB"],[38.6,9.2,0,"pots","stripeC"],[23.2,-1.6,Math.PI,"pots","stripeB"],[27.4,-1.8,Math.PI,"silk","stripeC"],[37.6,-1.6,Math.PI,"fruit","stripeA"],[41,-1.4,Math.PI,"silk","stripeB"]])ut([i,t,0],{angle:e},()=>Gv(n,s));for(let i of[-1,1])ut([19.6,4+i*3.9,0],{},()=>{bs(-1.5,1.5,-.8,.8,0,.7,{mat:"stone"}),Mg(0,0,.7,(i>0,0),1)});Ce("willow",17.6,11.4,0,.95),Ce("peach",31,-5.6,0,1.05),Ce("broad",21.6,-6.4,0,.9);for(let i=0;i<4;i++)Cn(30+i*.9,-3.6+i%2*.3,0,lt(.55,.8),i);is(29.8,.9,0,0),is(36.2,9,0,Math.PI),is(20.2,13,0,0)}},back:{back:!0,box:[],make(){an(-420,101,420,200,.92,0,8),an(-420,-200,420,-110,.92,0,8);for(let i=0;i<300;i++){let t=lt(0,6.283),e=lt(118,185),n=Math.cos(t)*e,s=Math.sin(t)*e*1.05;s>-62&&s<-8||Math.abs(n)<108&&s>-96&&s<101||Ce(Ge()<.7?"farbroad":"farpine",n,s,-.4,lt(1.1,1.7))}for(let i=0;i<46;i++){let t=(Ge()<.5?-1:1)*lt(70,190);Ce("willow",t,Ge()<.5?lt(-52,-46):lt(-24,-19),0,lt(.9,1.3))}}}},Qv=0,Cg=(i,t,e,n,s,r,a=!1)=>{let o=Qv;Qv+=2,sM[i]={box:[s,n-7,r,n+7],make(){[t,e].forEach((h,u)=>{h!==null&&ut([h,n,0],{angle:a?Math.PI:0},()=>qv(o+u,{type:(o+u)%5===2?"gablehip":"gable",w:3.2+(o+u)%3*.15}))});let l=a?-1:1;ai("earth",s,n-l*8.2-1.8,r,n-l*8.2+1.8,.025,3.4,1.15),y0(o,5);let c=e===null?t+7.4:(t+e)/2;Ce(o%4?"broad":"peach",c,n+l*1.5,0,.95),is(c,n-l*5.6,0,.6),o%3===0&&Ce("peony",c-1,n-l*4.6,0,1.1),ka(s,n-5,r,n+5.5,.9,(h,u)=>![t,e].some(f=>f!==null&&Math.abs(h-f)<6.6&&Math.abs(u-n)<4.4))}}};for(let[i,t]of[70,88].entries())for(let e=0;e<6;e++){let n=-90+e*30;Cg(`north${i}${e}`,n+7.5,n+22.5,t,n,n+30)}for(let i of[-1,1])for(let[t,e]of[0,17,34,51].entries())Cg(`side${i}${t}`,i*74,i*89,e,Math.min(i*66,i*97),Math.max(i*66,i*97));for(let[i,t]of[-69,-86].entries())for(let e=0;e<6;e++){let n=-90+e*30;Cg(`south${i}${e}`,e===3?n+9.5:n+7.5,e===2?n+20.5:n+22.5,t,n,n+30,!0)}var rM=Object.entries(sM).map(([i,t],e)=>({name:i,seed:101+e*97,...t}));var ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},FA=new Ws(-1,1,1,-1,0,1),Pg=class extends Kt{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},OA=new Pg,As=class{constructor(t){this._mesh=new Ae(OA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,FA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ga=class extends oi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Jn.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new As(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Au=class extends oi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},O0=class extends oi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var B0=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ga(ws),this.copyPass.material.blending=mn,this.timer=new Ta}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Au!==void 0&&(a instanceof Au?n=!0:a instanceof O0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var k0=class extends oi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ru={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Yt},cameraProjectionMatrixInverse:{value:new Yt},cameraWorldMatrix:{value:new Yt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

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
		}`},Cu={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},z0={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function aM(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=BA(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=e[a],l=2*Math.PI*o/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}let r=new ln(s,t,t);return r.wrapS=En,r.wrapT=En,r.needsUpdate=!0,r}function BA(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}var Pu={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ig(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraProjectionMatrixInverse:{value:new Yt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Ig(i,t,e){let n=kA(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function kA(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new I(Math.cos(r),Math.sin(r),a))}return n}var H0=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,p=t-f,_=e-d,m,g;p>_?(m=1,g=0):(m=0,g=1);let x=p-m+h,y=_-g+h,v=p-1+2*h,T=_-1+2*h,b=l&255,M=c&255,S=this.perm[b+this.perm[M]]%12,R=this.perm[b+m+this.perm[M+g]]%12,w=this.perm[b+1+this.perm[M+1]]%12,C=.5-p*p-_*_;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[S],p,_));let L=.5-x*x-y*y;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[R],x,y));let H=.5-v*v-T*T;return H<0?r=0:(H*=H,r=H*H*this._dot(this.grad3[w],v,T)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o,c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,p=(h+u+f)*d,_=h-p,m=u-p,g=f-p,x=t-_,y=e-m,v=n-g,T,b,M,S,R,w;x>=y?y>=v?(T=1,b=0,M=0,S=1,R=1,w=0):x>=v?(T=1,b=0,M=0,S=1,R=0,w=1):(T=0,b=0,M=1,S=1,R=0,w=1):y<v?(T=0,b=0,M=1,S=0,R=1,w=1):x<v?(T=0,b=1,M=0,S=0,R=1,w=1):(T=0,b=1,M=0,S=1,R=1,w=0);let C=x-T+d,L=y-b+d,H=v-M+d,D=x-S+2*d,k=y-R+2*d,F=v-w+2*d,z=x-1+3*d,$=y-1+3*d,U=v-1+3*d,V=h&255,G=u&255,ot=f&255,dt=this.perm[V+this.perm[G+this.perm[ot]]]%12,W=this.perm[V+T+this.perm[G+b+this.perm[ot+M]]]%12,ct=this.perm[V+S+this.perm[G+R+this.perm[ot+w]]]%12,pt=this.perm[V+1+this.perm[G+1+this.perm[ot+1]]]%12,Lt=.6-x*x-y*y-v*v;Lt<0?s=0:(Lt*=Lt,s=Lt*Lt*this._dot3(this.grad3[dt],x,y,v));let _t=.6-C*C-L*L-H*H;_t<0?r=0:(_t*=_t,r=_t*_t*this._dot3(this.grad3[W],C,L,H));let Ft=.6-D*D-k*k-F*F;Ft<0?a=0:(Ft*=Ft,a=Ft*Ft*this._dot3(this.grad3[ct],D,k,F));let de=.6-z*z-$*$-U*U;return de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[pt],z,$,U)),32*(s+r+a+o)}noise4d(t,e,n,s){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,f,d,p,_=(t+e+n+s)*l,m=Math.floor(t+_),g=Math.floor(e+_),x=Math.floor(n+_),y=Math.floor(s+_),v=(m+g+x+y)*c,T=m-v,b=g-v,M=x-v,S=y-v,R=t-T,w=e-b,C=n-M,L=s-S,H=R>w?32:0,D=R>C?16:0,k=w>C?8:0,F=R>L?4:0,z=w>L?2:0,$=C>L?1:0,U=H+D+k+F+z+$,V=a[U][0]>=3?1:0,G=a[U][1]>=3?1:0,ot=a[U][2]>=3?1:0,dt=a[U][3]>=3?1:0,W=a[U][0]>=2?1:0,ct=a[U][1]>=2?1:0,pt=a[U][2]>=2?1:0,Lt=a[U][3]>=2?1:0,_t=a[U][0]>=1?1:0,Ft=a[U][1]>=1?1:0,de=a[U][2]>=1?1:0,Xt=a[U][3]>=1?1:0,ee=R-V+c,kt=w-G+c,Y=C-ot+c,at=L-dt+c,rt=R-W+2*c,Tt=w-ct+2*c,mt=C-pt+2*c,jt=L-Lt+2*c,Ot=R-_t+3*c,se=w-Ft+3*c,he=C-de+3*c,pe=L-Xt+3*c,B=R-1+4*c,Ze=w-1+4*c,ae=C-1+4*c,Ee=L-1+4*c,yt=m&255,Ie=g&255,Wt=x&255,Jt=y&255,P=o[yt+o[Ie+o[Wt+o[Jt]]]]%32,E=o[yt+V+o[Ie+G+o[Wt+ot+o[Jt+dt]]]]%32,q=o[yt+W+o[Ie+ct+o[Wt+pt+o[Jt+Lt]]]]%32,ht=o[yt+_t+o[Ie+Ft+o[Wt+de+o[Jt+Xt]]]]%32,it=o[yt+1+o[Ie+1+o[Wt+1+o[Jt+1]]]]%32,xt=.6-R*R-w*w-C*C-L*L;xt<0?h=0:(xt*=xt,h=xt*xt*this._dot4(r[P],R,w,C,L));let St=.6-ee*ee-kt*kt-Y*Y-at*at;St<0?u=0:(St*=St,u=St*St*this._dot4(r[E],ee,kt,Y,at));let K=.6-rt*rt-Tt*Tt-mt*mt-jt*jt;K<0?f=0:(K*=K,f=K*K*this._dot4(r[q],rt,Tt,mt,jt));let Q=.6-Ot*Ot-se*se-he*he-pe*pe;Q<0?d=0:(Q*=Q,d=Q*Q*this._dot4(r[ht],Ot,se,he,pe));let vt=.6-B*B-Ze*Ze-ae*ae-Ee*Ee;return vt<0?p=0:(vt*=vt,p=vt*vt*this._dot4(r[it],B,Ze,ae,Ee)),27*(h+u+f+d+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}};var Iu=class i extends oi{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=aM(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Le(this.width,this.height,{type:Je,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ye({defines:Object.assign({},Ru.defines),uniforms:Jn.clone(Ru.uniforms),vertexShader:Ru.vertexShader,fragmentShader:Ru.fragmentShader,blending:mn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ma,this.normalMaterial.blending=mn,this.pdMaterial=new ye({defines:Object.assign({},Pu.defines),uniforms:Jn.clone(Pu.uniforms),vertexShader:Pu.vertexShader,fragmentShader:Pu.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ye({defines:Object.assign({},Cu.defines),uniforms:Jn.clone(Cu.uniforms),vertexShader:Cu.vertexShader,fragmentShader:Cu.fragmentShader,blending:mn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ye({uniforms:Jn.clone(ws.uniforms),vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:rl,blendDst:Ar,blendEquation:Ei,blendSrcAlpha:sl,blendDstAlpha:Ar,blendEquationAlpha:Ei}),this.blendMaterial=new ye({uniforms:Jn.clone(z0.uniforms),vertexShader:z0.vertexShader,fragmentShader:z0.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sh,blendSrc:rl,blendDst:Ar,blendEquation:Ei,blendSrcAlpha:sl,blendDstAlpha:Ar,blendEquationAlpha:Ei}),this._fsQuad=new As(null),this._originalClearColor=new gt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new Oi;s.format=ki,s.type=ms,this.normalRenderTarget=new Le(this.width,this.height,{minFilter:qe,magFilter:qe,type:Je,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ig(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=mn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new H0,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new ln(s,t,t,Dn,Un);return r.wrapS=En,r.wrapT=En,r.needsUpdate=!0,r}};Iu.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var oM={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Bl=class i extends oi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,a,{type:Je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Le(r,a,{type:Je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Le(r,a,{type:Je,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=oM;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jn.clone(ws.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:ws.vertexShader,fragmentShader:ws.fragmentShader,premultipliedAlpha:!0,blending:il,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new gt,this._oldClearAlpha=1,this._basic=new Fi,this._fsQuad=new As(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ye({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Bl.BlurDirectionX=new tt(1,0);Bl.BlurDirectionY=new tt(0,1);var Du={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var V0=class extends oi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Jn.clone(Du.uniforms),this.material=new Sr({name:Du.name,uniforms:this.uniforms,vertexShader:Du.vertexShader,fragmentShader:Du.fragmentShader}),this._fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ol?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ul&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kn=matchMedia("(pointer: coarse)").matches&&!(matchMedia("(any-pointer: fine)").matches&&Math.min(Lg.width,Lg.height)>=700),zr={value:0},zl={value:0},Hl={value:new I(0,1,0)},Ng={value:new gt},Ug={value:new gt},Fg={value:new xe(.004,.03,0,0)},W0=(()=>{let t=new Uint8Array(262144),e=313,n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);for(let r=0;r<4;r++){let a=new Float32Array(65536);[8,16,32,64,128].forEach((l,c)=>{let h=Float32Array.from({length:l*l},n);for(let u=0;u<256;u++)for(let f=0;f<256;f++){let d=f/256*l,p=u/256*l,_=Math.floor(d),m=Math.floor(p),g=d-_,x=p-m;g=g*g*(3-2*g),x=x*x*(3-2*x);let y=(v,T)=>h[T%l*l+v%l];a[u*256+f]+=((y(_,m)*(1-g)+y(_+1,m)*g)*(1-x)+(y(_,m+1)*(1-g)+y(_+1,m+1)*g)*x-.5)*.55**c}});let o=0;for(let l of a)o+=l*l;o=Math.sqrt(o/a.length);for(let l=0;l<a.length;l++)t[l*4+r]=Math.max(0,Math.min(255,127.5+a[l]/o*42))}let s=new ln(t,256,256);return s.wrapS=s.wrapT=En,s.generateMipmaps=!0,s.minFilter=gi,s.magFilter=De,s.anisotropy=4,s.needsUpdate=!0,s})(),q0=`uniform vec3 uHaze, uHazeSun, uSunDir; uniform vec4 uHazeAt;
  vec3 hazed(vec3 c, vec3 W, vec3 eye) { vec3 d = W - eye; float l = length(d); d /= max(l, 0.001); float low = exp(-max(0.0, min(W.y, eye.y)) * uHazeAt.y); float f = 1.0 - exp(-l * uHazeAt.x * mix(0.4, 1.0, low) - pow(l * uHazeAt.x * 0.55, 2.0)); float s = pow(max(dot(d, uSunDir), 0.0), 6.0); return mix(c, mix(uHaze, uHazeSun, s), clamp(f, 0.0, 1.0)); }`,Fu={uHaze:Ng,uHazeSun:Ug,uSunDir:Hl,uHazeAt:Fg},zA={plaster:{tone:.09,streak:.13,damp:.34,moss:0},rammed:{tone:.14,streak:.16,damp:.3,moss:.25},brick:{tone:.13,streak:.1,damp:.28,moss:.3},stone:{tone:.12,streak:.12,damp:.3,moss:.22},slab:{tone:.13,damp:.12,moss:.22,streak:.1},paving:{tone:.15,wet:1,moss:.2},earth:{tone:.16,wet:.7,moss:.15},grass:{tone:.22},land:{tone:.2},lacquer:{tone:.1,damp:.25,streak:.05},timber:{tone:.12,damp:.25},board:{tone:.12,damp:.1},tile:{tone:.2,moss:.35},lane:{tone:.2,moss:.35},bronze:{tone:.25},rock:{tone:.2,moss:.5},bark:{tone:.15,moss:.3},carved:{tone:.12,moss:.1}},kr=i=>Number(i).toFixed(4),HA="if (abs(nWp.y) < 0.6) { float side = abs(nWp.x) > abs(nWp.z) ? vWp.z : vWp.x; vec2 q = vec2(side / 0.36, vWp.y / 0.085); float row = floor(q.y); q.x += mod(row, 2.0) * 0.5; vec2 c = floor(q), e = abs(fract(q) - 0.5), w = fwidth(q); float seen = 1.0 - smoothstep(0.25, 0.7, max(w.x, w.y)); float joint = max(smoothstep(0.42 - w.y, 0.45 + w.y, e.y), smoothstep(0.475 - w.x, 0.485 + w.x, e.x)); float tone = fract(sin(dot(c, vec2(12.99, 78.23))) * 43758.5); diffuseColor.rgb *= mix(1.0, mix(0.80 + 0.36 * tone, 0.62, joint), seen); }";function VA(i){let t=zA[i];if(!t)return["",""];let e=r=>r&&r>0,n=`{ vec4 a = sp(vWp.xz * 0.043 + vWp.y * 0.031), b = sp(vWp.xz * 0.31 + vWp.y * vec2(0.27, 0.19)); float g = 1.0 + ${kr(t.tone)} * (0.6 * a.r + 0.5 * b.g); diffuseColor.rgb *= g; diffuseColor.rgb *= mix(vec3(1.0), vec3(1.05, 1.0, 0.92), clamp(a.b * 0.35, -0.5, 0.5));`,s="";return e(t.streak)&&(n+=` { float s = sp(vec2((vWp.x + vWp.z) * 0.62, vWp.y * 0.045)).r; diffuseColor.rgb *= 1.0 - ${kr(t.streak)} * smoothstep(0.1, 1.6, s) * step(abs(nWp.y), 0.4); }`),e(t.damp)&&(n+=` { float d = exp(-max(0.0, vWp.y) / max(0.12, 0.34 + 0.2 * b.r)) * step(-0.2, vWp.y) * step(abs(nWp.y), 0.6); diffuseColor.rgb *= 1.0 - ${kr(t.damp)} * d; }`),e(t.moss)&&(n+=` { float m = ${kr(t.moss)} * smoothstep(0.35, 0.9, nWp.y) * smoothstep(0.3, 1.8, a.g + b.b * 0.7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.055, 0.075, 0.03), clamp(m, 0.0, 0.7)); }`),n+=" { float q = smoothstep(-0.35, -0.95, vWp.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.06, 0.03), q * 0.75); }",e(t.wet)&&(n+=` { float p = ${kr(t.wet)} * smoothstep(0.95, 1.75, a.r + b.r * 0.45) * smoothstep(0.92, 0.99, nWp.y); diffuseColor.rgb *= 1.0 - 0.42 * p; }`,s=`{ float p = ${kr(t.wet)} * smoothstep(0.95, 1.75, sp(vWp.xz * 0.043 + vWp.y * 0.031).r + sp(vWp.xz * 0.31 + vWp.y * vec2(0.27, 0.19)).r * 0.45) * smoothstep(0.92, 0.99, nWp.y); roughnessFactor = mix(roughnessFactor, 0.16, clamp(p, 0.0, 1.0)); }`),[n+" }",s]}function Rs(i,{kind:t=null,flat:e=0,wind:n=0,leaf:s=0,glow:r=0,colour:a="",rough:o=""}={}){let[l,c]=VA(t);return i.map&&(i.map.userData.neutral=!0),i.onBeforeCompile=h=>{Object.assign(h.uniforms,Fu,{uTime:zr,uNight:zl,spots:{value:W0}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 tint; varying vec4 vTint; varying vec3 vWp; varying vec2 vAt; varying float vSeed; uniform float uTime;
#ifdef USE_INSTANCING
attribute vec4 own;
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = uv; vSeed = 0.0; vTint = vec4(tint.rgb * tint.rgb * 1.625625, tint.a);
#ifdef USE_INSTANCING
vTint.rgb *= own.rgb * own.rgb * 1.625625; vTint.a *= own.a; vSeed = fract(instanceMatrix[3].x * 3.17 + instanceMatrix[3].y * 7.31);
#endif
vec4 wq = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
wq = modelMatrix * wq; vWp = wq.xyz;
        ${n?`{ float k = ${n==="hang"?"(1.0 - uv.y)":n==="tip"?"uv.y":"min(1.0, position.z * 0.3)"}, t = uTime * 1.3 + vWp.x * 0.5 + vWp.z * 0.7; transformed.xy += vec2(sin(t) + 0.4 * sin(t * 2.7 + vWp.y), cos(t * 0.83) + 0.4 * sin(t * 2.1)) * k * k * ${kr(i.userData.sway??.05)}; }`:""}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vTint; varying vec3 vWp; varying vec2 vAt; varying float vSeed; uniform float uTime, uNight; uniform sampler2D spots; vec4 sp(vec2 p) { return (texture2D(spots, p) - 0.5) * 6.07; }
${q0}`).replace("#include <map_fragment>",`vec3 nWp = normalize((vec4(normalize(vNormal), 0.0) * viewMatrix).xyz);
#include <map_fragment>
${t==="lacquer"?"diffuseColor.rgb = mix(vec3(0.36), diffuseColor.rgb, 0.42);":""}${i.map&&t?"diffuseColor.rgb *= 2.78;":""}
diffuseColor.rgb *= vTint.rgb;
${a}
${t==="brick"?HA:""}
${l}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${o}
${c}`).replace("#include <normal_fragment_begin>",s?`#include <normal_fragment_begin>
normal = normalize(vNormal);`:"#include <normal_fragment_begin>").replace("#include <emissivemap_fragment>",r?`totalEmissiveRadiance = ${r};`:"").replace("#include <aomap_fragment>",`float open = clamp(vTint.a, 0.0, 1.0); open = mix(open, 1.0, ${e?"0.5":"0.12"}); reflectedLight.indirectDiffuse *= mix(vec3(open * open * 0.45 + open * 0.55), vec3(open), vec3(0.75, 0.45, 0.2)); reflectedLight.indirectSpecular *= open * open; reflectedLight.directDiffuse *= mix(0.72, 1.0, open);
        ${s?`{ vec3 V = normalize(cameraPosition - vWp); float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 2.5); reflectedLight.directDiffuse += diffuseColor.rgb * directLight.color * ${kr(s)} * (0.10 + 0.55 * back) * mix(1.0, 0.3, uNight); }`:""}`).replace("#include <opaque_fragment>",`outgoingLight = dot(outgoingLight, vec3(1.0)) < 1e4 ? clamp(outgoingLight, vec3(0.0), vec3(9.0)) : vec3(0.0);
#include <opaque_fragment>
gl_FragColor.rgb = hazed(gl_FragColor.rgb, vWp, cameraPosition);`).replace("#include <fog_fragment>","")},i.customProgramCacheKey=()=>JSON.stringify([t,e,n,s,r,a,o,!!i.map,i.userData.sway]),i}var uM=[],GA=new Er,fM=kn?4:12,dM=()=>Promise.all(uM),lM=document.querySelector('meta[name="asset-base"]')?.content||"../canal-street/";function Nu(i,t){let e=new $e;return e.wrapS=e.wrapT=En,e.anisotropy=fM,t&&(e.colorSpace=bn),uM.push(GA.loadAsync(i).then(n=>{e.image=n.image,e.needsUpdate=!0})),e}var WA=i=>{let t={...i};return delete t.bump,t},jn=(i,t,e={},n={})=>{let s=new Ln({map:Nu(i[0]==="/"?`${lM}code${i}_col.jpg`:`assets/${i}_col.webp`,!0),normalMap:Nu(i[0]==="/"?`${lM}code${i}_nor.jpg`:`assets/${i}_nor.webp`),roughness:.92,...WA(e)});return s.normalScale.setScalar(e.bump??1),Rs(s,{kind:t,...n})},Oe=(i,t)=>Rs(new Ln({roughness:.9,...i}),t),Bn={side:Zn};function li(i,t,e,{colour:n=!0,repeat:s=!1}={}){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d",{willReadFrequently:!0}),i,t);let a=new Fo(r);return n&&(a.colorSpace=bn),a.anisotropy=fM,s&&(a.wrapS=a.wrapT=En),a}var Lu=7,re=(i=0,t=1)=>(Lu=Math.imul(Lu^Lu>>>15,739982445)+695872825|0,i+(t-i)*(((Lu^Lu>>>13)>>>0)/4294967296)),Wa=(i,t,e)=>{let n=i.getImageData(0,0,t,e),s=n.data;for(let r=0;r<8;r++){let a=s.slice();for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=(o*t+l)*4;if(a[c+3]>8||a[c]+a[c+1]+a[c+2]>0&&a[c+3]===1)continue;let h=0,u=0,f=0,d=0;for(let p of[c-4,c+4,c-t*4,c+t*4])a[p+3]>0&&(h+=a[p],u+=a[p+1],f+=a[p+2],d++);d&&(s[c]=h/d,s[c+1]=u/d,s[c+2]=f/d,s[c+3]=1)}}i.putImageData(n,0,0)},Uu=(i,t,e,n,s,r,a,o)=>{i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(s*.4,-r,s,0),i.quadraticCurveTo(s*.4,r,0,0),i.fill(),i.strokeStyle=o,i.lineWidth=Math.max(1,r*.12),i.beginPath(),i.moveTo(0,0),i.lineTo(s*.9,0),i.stroke(),i.restore()},kl=(i,t,e)=>`hsl(${i+re(-9,9)} ${t+re(-8,8)}% ${e+re(-9,9)}%)`,qA={broad:()=>li(256,256,(i,t)=>{for(let e=0;e<64;e++){let n=re(0,6.28),s=100*Math.sqrt(re());Uu(i,128+Math.cos(n)*s*.86,128+Math.sin(n)*s*.86,n+re(-1,1),re(26,40),re(9,14),kl(92,42,34),"rgba(190,210,130,.35)")}Wa(i,t,t)}),willow:()=>li(128,512,(i,t,e)=>{i.strokeStyle="#6b7038";for(let n of[30,64,98]){i.lineWidth=2.5;let s=r=>n+7*Math.sin(r/60+n);i.beginPath();for(let r=0;r<e-8;r+=6)i.lineTo(s(r),r);i.stroke();for(let r=4;r<e-14;r+=9)for(let a of[-1,1])Uu(i,s(r),r,Math.PI/2+a*re(.35,.75),re(24,38),re(3.5,5.5),kl(80,46,42),"rgba(220,230,150,.4)")}Wa(i,t,e)}),needle:()=>li(256,256,(i,t)=>{for(let e=0;e<7;e++){let n=re(60,196),s=re(60,196),r=re(0,6.28);for(let a=0;a<90;a++){let o=re(0,6.28),l=re(38,62);i.strokeStyle=kl(104,34,25),i.lineWidth=2.6,i.beginPath(),i.moveTo(n,s),i.lineTo(n+Math.cos(o)*l,s+Math.sin(o)*l),i.stroke()}}Wa(i,t,t)}),blossom:()=>li(256,256,(i,t)=>{i.strokeStyle="#4c342c",i.lineWidth=3;for(let e=0;e<5;e++)i.beginPath(),i.moveTo(128,128),i.lineTo(128+100*Math.cos(e*1.3),128+100*Math.sin(e*1.3)),i.stroke();for(let e=0;e<62;e++){let n=re(0,6.28),s=104*Math.sqrt(re()),r=128+Math.cos(n)*s,a=128+Math.sin(n)*s,o=re(8,14),l=re(74,92);if(e%9===0){Uu(i,r,a,n,22,6,kl(90,40,42),"rgba(0,0,0,0)");continue}i.fillStyle=`hsl(${re(338,350)} ${re(50,80)}% ${l}%)`;for(let c=0;c<5;c++){let h=c*1.2566+n;i.beginPath(),i.ellipse(r+Math.cos(h)*o*.62,a+Math.sin(h)*o*.62,o*.62,o*.48,h,0,7),i.fill()}i.fillStyle=`hsl(342 75% ${l-26}%)`,i.beginPath(),i.arc(r,a,o*.26,0,7),i.fill()}Wa(i,t,t)}),peony:()=>li(128,128,(i,t)=>{let e=i.createRadialGradient(64,120,8,64,60,70);e.addColorStop(0,"#8c1d45"),e.addColorStop(.55,"#d95a86"),e.addColorStop(1,"#f7c3cf"),i.fillStyle=e,i.beginPath(),i.moveTo(52,126),i.bezierCurveTo(-6,80,6,10,40,14),i.bezierCurveTo(52,2,76,2,88,14),i.bezierCurveTo(122,10,134,80,76,126),i.fill(),Wa(i,t,t)}),grasscard:()=>li(256,128,(i,t,e)=>{for(let n=0;n<74;n++){let s=re(20,236),r=re(46,122),a=re(-26,26);i.strokeStyle=kl(82,34,34),i.lineWidth=re(2,4.2),i.beginPath(),i.moveTo(s,e),i.quadraticCurveTo(s,e-r*.6,s+a,e-r),i.stroke()}Wa(i,t,e)}),reed:()=>li(128,512,(i,t,e)=>{for(let n=0;n<7;n++){let s=re(30,98),r=re(-34,34),a=re(20,150);i.strokeStyle=kl(72,34,38),i.lineWidth=re(4,7),i.beginPath(),i.moveTo(s,e),i.quadraticCurveTo(s,e*.4,s+r,a),i.stroke(),n<2&&(i.strokeStyle="hsl(34 34% 56%)",i.lineWidth=12,i.beginPath(),i.moveTo(s+r,a),i.lineTo(s+r*1.1,a+74),i.stroke())}Wa(i,t,e)})},qa=(i,t={},e={})=>{let n=new Ln({map:qA[i](),alphaTest:.42,roughness:.78,...Bn,...e});return n.userData.sway=t.sway??.05,Rs(n,{wind:t.wind??"tip",leaf:t.leaf??.5})},G0=(i,t,e,n,s,r,a)=>{for(let[o,l,c]of[[1,s,8],[.68,r,8],[.36,a,6]]){i.fillStyle=l;for(let h=0;h<c;h++){let u=h/c*6.283+o;i.beginPath(),i.ellipse(t+Math.cos(u)*n*.55*o,e+Math.sin(u)*n*.55*o,n*.5*o,n*.3*o,u,0,7),i.fill()}}i.fillStyle=s,i.beginPath(),i.arc(t,e,n*.12,0,7),i.fill()},cM=(i,t,e,n)=>li(256,768,(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a),s.fillStyle=t,s.fillRect(0,0,16,a),s.fillRect(r-16,0,16,a);for(let o=90;o<a;o+=150){G0(s,128,o,62,t,e,n);for(let l of[44,212])G0(s,l,o+75,22,e,t,n)}for(let o=0;o<6;o++)s.fillStyle=o%2?t:n,s.fillRect(16+o*37.5,a-60,37.5,60)}),Dg=(i,t)=>li(256,128,e=>{for(let n=0;n<4;n++)e.fillStyle=n%2?i:t,e.fillRect(n*64,0,64,128),e.fillStyle="rgba(240,205,130,.55)",e.fillRect(n*64,0,4,128)},{repeat:!0}),pM='"Kaiti SC","STKaiti","KaiTi","Songti SC","Noto Serif CJK SC","STSong",serif',XA=(i,t="#152d2a")=>li(512,230,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,t),r.addColorStop(1,"#0d1a19"),e.fillStyle=r,e.fillRect(0,0,n,s),e.strokeStyle="#a57b36",e.lineWidth=5,e.strokeRect(12,12,n-24,s-24),e.fillStyle="#e9bd5d",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${i.length>3?104:130}px ${pM}`,[...i].forEach((a,o)=>e.fillText(a,n*(i.length-o-.5)/i.length*.88+n*.06,s*.53))}),Vl=(i,t)=>Oe({map:XA(i,t),roughness:.42}),hM=li(512,512,(i,t)=>{i.fillStyle="#a8a49a",i.fillRect(0,0,t,t);let e=(n,s,r)=>{i.lineWidth=r,i.strokeStyle=s;for(let[a,o]of[[128,128],[384,128],[128,384],[384,384]]){for(let l=22;l<118;l+=24){i.beginPath();for(let c=0;c<=64;c++){let h=c/64*6.283,u=l*(1+.16*Math.cos(h*8));i.lineTo(a+n+Math.cos(h)*u,o+n+Math.sin(h)*u)}i.stroke()}i.strokeRect(a-122+n,o-122+n,244,244)}};e(3,"#dcd8cc",5),e(0,"#6d6a62",6)},{repeat:!0}),Lg=li(768,430,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#b79a63"),n.addColorStop(1,"#8d7446"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<4;s++){i.fillStyle=["#7f9a86","#5f8072","#3e665b","#27493f"][s],i.beginPath(),i.moveTo(0,e);for(let r=0;r<=t;r+=4)i.lineTo(r,e*(.34+s*.15)-(60-s*9)*Math.abs(Math.sin(r/(92-s*14)+s*2))-14*Math.sin(r/19+s));i.lineTo(t,e),i.fill(),i.strokeStyle="rgba(230,190,90,.6)",i.lineWidth=2,i.stroke()}i.fillStyle="#b5402a",i.beginPath(),i.arc(t*.72,e*.2,26,0,7),i.fill(),i.strokeStyle="#3a120c",i.lineWidth=10;for(let s=1;s<4;s++)i.beginPath(),i.moveTo(t*s/4,0),i.lineTo(t*s/4,e),i.stroke()}),mM=(i,t,e)=>{for(let n=0;n<260;n++)i.fillStyle=`rgba(${re()<.5?"120,90,50":"250,240,215"},${re(.02,.09)})`,i.beginPath(),i.ellipse(re(0,t),re(0,e),re(4,50),re(3,24),re(0,3),0,7),i.fill();i.strokeStyle="#7a2a1c",i.lineWidth=9,i.strokeRect(7,7,t-14,e-14),i.strokeStyle="#3c6a5c",i.lineWidth=3,i.strokeRect(19,19,t-38,e-38)},YA=li(640,480,(i,t,e)=>{i.fillStyle="#d9c49a",i.fillRect(0,0,t,e);let n=(s,r,a,o,l)=>{if(o<16)return;let c=s+Math.cos(a)*o,h=r+Math.sin(a)*o;i.strokeStyle="#4a3426",i.lineWidth=l,i.lineCap="round",i.beginPath(),i.moveTo(s,r),i.quadraticCurveTo(s+Math.cos(a+.3)*o*.5,r+Math.sin(a+.3)*o*.5,c,h),i.stroke();for(let u=0;u<3;u++)Uu(i,c,h,re(0,6.28),re(16,30),re(4,8),"#4d7a5a","#29503c");o<70&&G0(i,c,h,re(13,24),"#c2503f","#f0dcc6","#a22e28"),n(c,h,a+re(.15,.6),o*.74,l*.7),n(c,h,a-re(.15,.7),o*.7,l*.65)};n(70,e-30,-.95,120,15);for(let[s,r,a]of[[470,130,1],[540,330,-.8]])i.save(),i.translate(s,r),i.scale(a,Math.abs(a)),i.fillStyle="#f3ead2",i.beginPath(),i.ellipse(0,0,40,17,-.25,0,7),i.fill(),i.fillStyle="#2f5f7a",i.beginPath(),i.moveTo(-10,-6),i.quadraticCurveTo(-46,-60,-86,-44),i.quadraticCurveTo(-60,-10,-10,6),i.fill(),i.fillStyle="#26333c",i.beginPath(),i.moveTo(-34,6),i.lineTo(-92,30),i.lineTo(-84,8),i.fill(),i.strokeStyle="#f3ead2",i.lineWidth=9,i.beginPath(),i.moveTo(34,-8),i.quadraticCurveTo(56,-14,60,-36),i.stroke(),i.fillStyle="#b5372a",i.beginPath(),i.arc(61,-40,7,0,7),i.fill(),i.restore();mM(i,t,e)}),ZA=li(640,480,(i,t,e)=>{i.fillStyle="#c9a56c",i.fillRect(0,0,t,e);for(let n=0;n<3;n++){let s=100+n*140;i.strokeStyle="#2f6353",i.lineWidth=9,i.beginPath();for(let r=30;r<t-26;r+=4)i.lineTo(r,s+40*Math.sin(r/51));i.stroke();for(let r=0;r<4;r++){let a=80+r*160,o=r%2?1:-1;G0(i,a,s-o*12,48,r%2?"#b8432f":"#2c5f86","#f0dfbd",r%2?"#7c1f18":"#c98a2c");for(let l=0;l<6;l++)Uu(i,a+80,s+o*30,l*1.05,36,10,l%2?"#4d8a6b":"#2f6353","#1d4034")}}mM(i,t,e)}),$A="mix(vTint.rgb * vTint.rgb, vec3(1.0, 0.42, 0.14) * 0.5, uNight * 0.4) * mix(0.22, 4.6, uNight) * (0.62 + 0.38 * sin(vAt.y * 2.2)) * (0.93 + 0.07 * sin(uTime * 5.0 + vSeed * 40.0))",vn={plaster:jn("plaster","plaster",{bump:.9,roughness:.94}),rammed:jn("rammed","rammed",{bump:1.3,roughness:.96}),brick:jn("/brick","brick",{bump:1.9}),stone:jn("/stone","stone",{bump:1,roughness:.86}),slab:jn("slab","slab",{bump:1,roughness:.88}),rock:jn("rock","rock",{bump:1.6,...Bn}),bark:jn("bark","bark",{bump:1.5}),lacquer:jn("/timber","lacquer",{bump:.4,roughness:.5}),timber:jn("/timber","timber",{bump:1,roughness:.78}),board:jn("/board","board",{bump:.9,roughness:.8}),tile:jn("/tile","tile",{bump:.8,roughness:.55}),lane:jn("/tile","lane",{bump:.8,roughness:.6}),glaze:Oe({roughness:.2,metalness:0},{colour:"{ float n = sp(vWp.xy * 1.3 + vWp.z).r; diffuseColor.rgb *= 1.0 + 0.16 * n; }",rough:"roughnessFactor = 0.2 + 0.09 * clamp(sp(vWp.xz * 2.0 + vWp.y).g, -1.0, 1.0);"}),gold:Oe({roughness:.34,metalness:.9},{colour:"diffuseColor.rgb *= 1.0 + 0.12 * sp(vWp.xy * 1.7 + vWp.z).r;"}),bronze:Oe({roughness:.45,metalness:.7},{kind:"bronze"}),iron:Oe({roughness:.6,metalness:.5}),clay:Oe({roughness:.6},{colour:"{ float n = sp(vWp.xz * 0.9 + vWp.y * 0.7).r + 0.5 * sp(vWp.xy * 3.1 + vWp.z).g; diffuseColor.rgb *= (1.0 + 0.13 * n) * (0.94 + 0.06 * sin(vWp.y * 70.0)); }"}),paper:Oe({roughness:.9}),ember:Oe({roughness:1},{glow:"vec3(1.0, 0.24, 0.04) * (1.6 + 0.5 * sin(uTime * 3.0 + vWp.x * 9.0))"}),ink:Oe({color:460812,roughness:.6}),dark:Oe({roughness:1}),mud:Oe({roughness:1}),skinfruit:Oe({roughness:.42}),straw:jn("/board","board",{bump:.6,...Bn},{colour:"{ vec2 q = vAt * 34.0; diffuseColor.rgb *= 0.55 + 0.65 * abs(sin(q.x + 1.57 * mod(floor(q.y / 3.1416), 2.0))) * (0.5 + 0.5 * abs(sin(q.y))); }"}),sail:jn("plaster",null,{bump:.3,...Bn},{colour:"diffuseColor.rgb *= 2.78 * (0.86 + 0.14 * sin(vAt.y * 25.1));",leaf:.35}),silkroll:Oe({roughness:.45}),silk:Oe({roughness:.55,...Bn}),silkA:(()=>{let i=new Ln({map:cM("#7d1712","#d9a441","#1d5a4c","#f0dcae"),roughness:.55,...Bn});return i.userData.sway=.2,Rs(i,{wind:"hang",leaf:.3})})(),silkB:(()=>{let i=new Ln({map:cM("#184a44","#e0b25a","#a3341f","#f1e2bd"),roughness:.55,...Bn});return i.userData.sway=.16,Rs(i,{wind:"hang",leaf:.3})})(),stripeA:Oe({map:Dg("#a8321f","#e2cfa2"),roughness:.8,...Bn},{leaf:.4}),stripeB:Oe({map:Dg("#1f5a55","#e6d6ad"),roughness:.8,...Bn},{leaf:.4}),stripeC:Oe({map:Dg("#c07a22","#7a1c2c"),roughness:.8,...Bn},{leaf:.4}),gauze:Rs(new Ln({transparent:!0,opacity:.55,roughness:.8,depthWrite:!1,...Bn}),{leaf:.4}),carved:Oe({map:hM,bumpMap:hM,bumpScale:3,roughness:.85},{colour:"diffuseColor.rgb *= 1.9;"}),muralA:Oe({map:YA,roughness:.9}),muralB:Oe({map:ZA,roughness:.9}),screen:Oe({map:Lg,roughness:.6,...Bn}),halo:Oe({color:11565616,roughness:.4,metalness:.6}),window:Oe({roughness:.7,...Bn},{colour:"diffuseColor.rgb *= 0.55;",glow:"vec3(0.95, 0.84, 0.64) * (1.0 - uNight) * 0.30 * (0.5 + 0.5 * smoothstep(-0.35, 0.1, sin((vWp.x + vWp.z) * 42.0))) * smoothstep(0.5, 0.36, vTint.a) + vec3(1.0, 0.50, 0.17) * uNight * (1.1 + 0.9 * sin(floor(vWp.x * 0.33) * 12.9 + floor(vWp.z * 0.33) * 78.2)) * (0.8 + 0.35 * sp(vWp.xy * 0.4 + vWp.z * 0.3).r) * 0.9"}),lantern:Oe({roughness:.7},{colour:"diffuseColor.rgb *= 0.62;",glow:$A}),glow:Oe({roughness:1},{glow:"vec3(1.0, 0.5, 0.16) * mix(0.5, 6.0, uNight) * (0.9 + 0.1 * sin(uTime * 7.0 + vSeed * 30.0))"}),broad:qa("broad"),willow:qa("willow",{sway:.3,leaf:.6,wind:"hang"}),needle:qa("needle",{sway:.03,leaf:.25}),blossom:qa("blossom",{sway:.05,leaf:.45}),peony:qa("peony",{sway:0,leaf:.3}),grasscard:qa("grasscard",{sway:.07,leaf:.5}),reed:qa("reed",{sway:.2,leaf:.5}),blade:Oe({...Bn},{leaf:.4}),petal:Oe({...Bn}),lotusleaf:Oe({roughness:.5,...Bn},{leaf:.35,colour:"diffuseColor.rgb *= 0.85 + 0.3 * abs(sin(vAt.x * 44.0)) * vAt.y;"}),paving:jn("paving","paving",{bump:1.1,roughness:.84}),earth:jn("earth","earth",{bump:1.3,roughness:.95}),ao:new ye({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`attribute vec4 tint; varying float vA; void main() { vA = tint.r * tint.r; vec4 p = vec4(position, 1.0);
#ifdef USE_INSTANCING
p = instanceMatrix * p;
#endif
gl_Position = projectionMatrix * modelViewMatrix * p; }`,fragmentShader:"varying float vA; void main() { gl_FragColor = vec4(0.02, 0.016, 0.012, vA >= 0.0 && vA <= 1.0 ? vA : 0.0); }"})};{let i=Nu("assets/grass_col.webp",!0),t=new Ln({map:Nu("assets/earth_col.webp",!0),normalMap:Nu("assets/earth_nor.webp"),roughness:.96});t.normalScale.setScalar(1.2),Rs(t,{kind:"land"});let e=t.onBeforeCompile;t.onBeforeCompile=n=>{e(n),n.uniforms.grassMap={value:i},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D grassMap;`).replace("diffuseColor.rgb *= vTint.rgb;","{ float k = clamp(vTint.r + 0.16 * sp(vWp.xz * 0.12).r + 0.10 * sp(vWp.xz * 0.9).g, 0.0, 1.0); k = smoothstep(0.38, 0.62, k); vec3 g1 = texture2D(grassMap, vAt * 1.3).rgb * 2.78; diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.33, 0.255, 0.17), g1 * vec3(0.135, 0.165, 0.055), k); }")},t.customProgramCacheKey=()=>"land",vn.land=t}vn.signGate=Vl("\u901A\u6D4E\u95E8");vn.signHall=Vl("\u5BA3\u653F\u6BBF","#1c1f3a");vn.signWardW=Vl("\u6C38\u5B81\u574A");vn.signWardE=Vl("\u897F\u5E02","#3a1712");vn.signWine=Vl("\u9189\u4ED9\u697C","#3a1712");vn.signTemple=Vl("\u6148\u6069\u5BFA","#1c1f3a");{let i=li(256,384,(e,n,s)=>{e.fillStyle="#26506b",e.fillRect(0,0,n,s),e.fillStyle="#e8dcc0",e.fillRect(0,0,n,14),e.fillRect(0,s-44,n,44),e.beginPath(),e.arc(128,172,88,0,7),e.fill(),e.fillStyle="#7c1a12",e.font=`700 130px ${pM}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u9152",128,178)}),t=new Ln({map:i,roughness:.8,...Bn});t.userData.sway=.2,vn.wineflag=Rs(t,{wind:"hang",leaf:.35})}function gM(){let i=new Set;for(let t of Object.values(vn)){let e=t.map;if(!e||!e.image||!String(e.image.src).includes("/code/")||i.has(e))continue;i.add(e);let n=e.image.width,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0);let a=r.getImageData(0,0,n,n),o=a.data,l=0,c=new Float32Array(256).map((u,f)=>(f/255)**2.2);for(let u=0;u<o.length;u+=4)l+=c[o[u]]+c[o[u+1]]+c[o[u+2]];let h=.36/(l/(o.length/4)/3);for(let u=0;u<o.length;u+=4){let f=Math.min(1,(c[o[u]]+c[o[u+1]]+c[o[u+2]])/3*h),d=Math.round(f**(1/2.2)*255);o[u]=o[u+1]=o[u+2]=d}r.putImageData(a,0,0),e.image=s,e.needsUpdate=!0}}var xM=new URLSearchParams(location.search),vi=xM.has("still"),J0=!kn&&!xM.has("plain"),Xa=-1.1,Wl=(i,t,e)=>new I(i,e,-t),Be=new hu({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:vi});Be.shadowMap.enabled=!0;Be.shadowMap.type=wr;Be.shadowMap.autoUpdate=!1;Be.toneMapping=Rr;Be.info.autoReset=!1;document.body.prepend(Be.domElement);var ci=new mr,zn=new sn(56,1,.12,1400),Ps=new bi;Ps.rotation.x=-Math.PI/2;ci.add(Ps);var JA={puffy:.595,sunset:.6118,stars:.5989},Og={},KA=new Er,Wg=new ye({side:An,depthWrite:!1,depthTest:!1,uniforms:{...Fu,uPic:{value:null},uTurn:{value:0},uGain:{value:1},uTone:{value:new gt(1,1,1)},uDisc:{value:new gt},uSize:{value:.9995},uGround:{value:new gt(0)},uEnv:{value:0},uBand:{value:.16}},vertexShader:"varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0); }",fragmentShader:`varying vec3 vD; uniform sampler2D uPic; uniform float uTurn, uGain, uSize, uEnv, uBand; uniform vec3 uTone, uDisc, uGround; ${q0}
    void main() { vec3 d = normalize(vD); float e = degrees(asin(clamp(d.y, -1.0, 1.0))); vec2 uv = vec2(atan(d.z, d.x) / 6.2831853 + 0.5 + uTurn, 1.0 - (90.0 - max(e, 0.0)) / 94.0); vec3 c = texture2D(uPic, uv).rgb; c = c * c * uGain * uTone;
      float s = max(dot(d, uSunDir), 0.0); vec3 h = mix(uHaze, uHazeSun, pow(s, 6.0)); c = mix(c, h, exp(-max(d.y, 0.0) / uBand) * 0.92); if (uEnv < 0.5) c += uDisc * (smoothstep(uSize, uSize + 0.00012, s) * 6.0 + 0.10 * pow(s, 900.0) + 0.02 * pow(s, 60.0)); else c = mix(c, uGround, smoothstep(0.02, -0.06, d.y)); gl_FragColor = vec4(c, 1.0); }`}),zu=new Ae(new yr(5,48,32),Wg);zu.frustumCulled=!1;zu.renderOrder=-10;ci.add(zu);var vM=new mr,MM=new Ae(zu.geometry,Wg);MM.frustumCulled=!1;vM.add(MM);var jA=new Pa(Be),Bg=null,Di=new Sa(16777215,3);Di.castShadow=!0;Di.shadow.mapSize.setScalar(kn?2048:4096);Object.assign(Di.shadow.camera,{near:10,far:300,left:-78,right:78,top:70,bottom:-70});Di.shadow.bias=-4e-4;Di.shadow.normalBias=.05;Di.shadow.radius=2.2;Di.target.position.copy(Wl(0,8,0));ci.add(Di,Di.target);var X0=new xa(16777215,16777215,.3);ci.add(X0);var yM=kn?4:8,zg=Array.from({length:yM},()=>{let i=new ya(16752720,0,15,1.7);return i.userData={want:0,have:0,key:-1},ci.add(i),i}),QA={"lamp-red":[16744258,11],"lamp-warm":[16754776,7],"lamp-big":[16745030,22],"lamp-small":[16752720,3.4],"lamp-oil":[16752720,8],stonelamp:[16752720,9]},Bu=[];function SM(i){Bu=[];for(let t of i){let e=QA[t.name];if(!e)continue;let n=[t.p[0],t.p[1],t.p[2]+(t.name==="stonelamp"?2:-.1)],s=Bu.find(r=>Math.hypot(r.p[0]-n[0],r.p[1]-n[1],r.p[2]-n[2])<3.2);s?s.w=Math.min(s.w+e[1]*.45,44):Bu.push({p:n,c:e[0],w:e[1]})}}function bM(i,t,e,n){let s=Math.sin(n),r=Math.cos(n),a=Bu.map((o,l)=>{let c=o.p[0]-i,h=o.p[1]-t,u=Math.hypot(c,h,o.p[2]-e),f=(c*s+h*r)/Math.max(u,.1);return[u*(f>0?1:2.2)/Math.sqrt(o.w),l]}).sort((o,l)=>o[0]-l[0]).slice(0,yM).map(o=>o[1]);for(let o of zg)a.includes(o.userData.key)?a.splice(a.indexOf(o.userData.key),1):o.userData.want=0;for(let o of zg)if(o.userData.want===0&&a.length&&o.userData.have<.02){let l=a.shift(),c=Bu[l];o.userData.key=l,o.userData.want=c.w,o.position.copy(Wl(...c.p)),o.color.setHex(c.c),o.distance=9+c.w*.5}}var Y0={day:{sky:"puffy",sun:[-.52,.6,.62],col:16768170,int:5.2,gain:2.5,tone:[1,1,1.02],ground:[.3,.25,.18],env:.7,hemi:[12571886,12096618,.34],haze:12175832,hazeSun:16048836,at:[.0013,.02],band:.13,disc:[1,.92,.75],exp:1.12,lamp:.13,night:0,deep:1388587,bloom:[.1,1.5],grade:[1.24,1.26,.2],warm:[1.02,1,.97]},evening:{sky:"sunset",sun:[-.6,.27,.66],col:16752728,int:5.4,gain:1.9,tone:[1.06,.93,.92],ground:[.26,.17,.11],env:.62,hemi:[10130360,8411194,.3],haze:11833222,hazeSun:16756848,at:[.0022,.022],band:.11,disc:[1,.55,.25],exp:1,lamp:.75,night:.5,deep:1319970,bloom:[.24,1.2],grade:[1.2,1.2,.26],warm:[1.03,.99,.97]},night:{sky:"stars",sun:[-.42,.62,.5],col:8825062,int:1.15,gain:.1,tone:[.62,.85,1.35],ground:[.012,.012,.016],env:1.4,hemi:[5928102,3813432,.36],haze:1055276,hazeSun:2767448,at:[.004,.03],band:.1,disc:[.55,.65,.85],exp:1.18,lamp:1.05,night:1,deep:329996,bloom:[.3,1],grade:[1.08,1,.3],warm:[1,1,1.02]}},K0="day",Z0=Y0.day;async function qg(i){let t=Y0[i]||Y0.day;if(!Og[t.sky]){let s=await KA.loadAsync(`assets/sky/${t.sky}.webp`);s.wrapS=En,s.generateMipmaps=!1,s.minFilter=s.magFilter=De,Og[t.sky]=s}Z0=t,K0=i;let e=Wg.uniforms;Hl.value.set(t.sun[0],t.sun[1],t.sun[2]).normalize(),e.uPic.value=Og[t.sky],e.uTurn.value=JA[t.sky]-(Math.atan2(Hl.value.z,Hl.value.x)/(2*Math.PI)+.5),e.uGain.value=t.gain,e.uTone.value.setRGB(...t.tone),e.uDisc.value.setRGB(...t.disc).multiplyScalar(i==="night"?.8:4),e.uSize.value=i==="night"?.99975:.99985,e.uGround.value.setRGB(...t.ground),e.uBand.value=t.band,Ng.value.setHex(t.haze),Ug.value.setHex(t.hazeSun),Fg.value.set(t.at[0],t.at[1],0,0),zl.value=t.night,e.uEnv.value=1;let n=Bg;Bg=jA.fromScene(vM,0,.1,20),n?.dispose(),e.uEnv.value=0,ci.environment=Bg.texture,ci.environmentIntensity=t.env,Di.position.copy(Di.target.position).addScaledVector(Hl.value,150),Di.color.setHex(t.col),Di.intensity=t.int,X0.color.setHex(t.hemi[0]),X0.groundColor.setHex(t.hemi[1]),X0.intensity=t.hemi[2],Be.toneMappingExposure=t.exp,Hg.uniforms.uDeep.value.setHex(t.deep),Hg.uniforms.uSun.value.setHex(t.col).multiplyScalar(t.int),Vg.strength=t.bloom[0],Vg.threshold=t.bloom[1],Gl.uniforms.uCon.value=t.grade[0],Gl.uniforms.uSat.value=t.grade[1],Gl.uniforms.uVig.value=t.grade[2],Gl.uniforms.uWarm.value.set(...t.warm),j0()}var j0=()=>{Be.shadowMap.needsUpdate=!0},Xg=new Le(4,4,{type:Je,samples:kn?0:2}),Ii=new sn,TM=new Yt,Hg=new ye({uniforms:{...Fu,uMirror:{value:Xg.texture},uTo:{value:TM},spots:{value:W0},uTime:zr,uDeep:{value:new gt},uSun:{value:new gt},uNight:zl},vertexShader:"uniform mat4 uTo; varying vec4 vM; varying vec3 vWp; varying vec2 vE; attribute vec2 edge; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWp = w.xyz; vE = edge; vM = uTo * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform sampler2D uMirror, spots; uniform float uTime, uNight; uniform vec3 uDeep, uSun; varying vec4 vM; varying vec3 vWp; varying vec2 vE; ${q0}
    vec2 wave(vec2 p, float t) { return (texture2D(spots, p + vec2(t, t * 0.6)).rg - 0.5) + (texture2D(spots, p * 1.9 - vec2(t * 0.8, -t)).gb - 0.5); }
    void main() { vec3 V = cameraPosition - vWp; float l = length(V); V /= l; vec2 p = vWp.xz * vec2(0.045, 0.09); float t = uTime * 0.008; vec2 g = wave(p, t) * 0.9 + wave(p * 4.3, t * 2.4) * 0.75 * smoothstep(90.0, 8.0, l); g *= 0.30 * mix(1.0, 0.35, smoothstep(10.0, 120.0, l)); vec3 N = normalize(vec3(g.x * 0.42, 1.0, g.y * 0.42));
      vec2 uv = vM.xy / vM.w + g * vec2(0.035, 0.075); vec3 r = min(texture2D(uMirror, clamp(uv, 0.002, 0.998)).rgb, vec3(12.0)); float fres = 0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 4.2); float d = 1.0 - smoothstep(0.0, 1.7, vE.x); vec3 body = mix(uDeep, uDeep * vec3(2.6, 2.1, 1.35), d * 0.8) * (0.75 + 0.5 * texture2D(spots, vWp.xz * 0.02).r) * (0.35 + dot(uSun, vec3(0.16)) * max(uSunDir.y, 0.1));
      vec3 c = mix(body, r * vec3(0.90, 0.94, 0.93), clamp(fres * 0.92 + 0.06, 0.0, 1.0)); vec3 H = normalize(uSunDir + V); c += uSun * (pow(max(dot(normalize(vec3(g.x * 0.9, 1.0, g.y * 0.9)), H), 0.0), 420.0) * 1.6); gl_FragColor = vec4(hazed(c, vWp, cameraPosition), 1.0); }`}),ku=[];function Yg(i,t,e,n,{nx:s=1,ny:r=12}={}){let a=new us(e-i,n-t,s,r),o=a.attributes.position,l=new Float32Array(o.count*2);for(let h=0;h<o.count;h++)l[h*2]=Math.min((n-t)/2-Math.abs(o.getY(h)),s>1?(e-i)/2-Math.abs(o.getX(h)):99);a.setAttribute("edge",new _e(l,2));let c=new Ae(a,Hg);return c.position.set((i+e)/2,(t+n)/2,Xa),Ps.add(c),ku.push(c),c}var $0=[];var t3=0,_M=new xe,Qs=new xe,Ou=new fi;function e3(){if(kn&&!vi&&t3++%2||!(zn.position.y>Xa&&ku.some(a=>(a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),a.visible))&&zn.position.z>-14)&&zn.position.y<8)return;Ii.copy(zn),Ii.position.y=2*Xa-zn.position.y;let t=new I(0,0,-1).applyQuaternion(zn.quaternion),e=new I(0,1,0).applyQuaternion(zn.quaternion);t.y*=-1,e.y*=-1,Ii.up.copy(e),Ii.lookAt(Ii.position.clone().add(t)),Ii.updateMatrixWorld(),Ii.projectionMatrix.copy(zn.projectionMatrix),TM.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(Ii.projectionMatrix).multiply(Ii.matrixWorldInverse),Ou.set(new I(0,1,0),-Xa+.02).applyMatrix4(Ii.matrixWorldInverse),Qs.set(Ou.normal.x,Ou.normal.y,Ou.normal.z,Ou.constant);let n=Ii.projectionMatrix,s=n.elements;_M.set((Math.sign(Qs.x)+s[8])/s[0],(Math.sign(Qs.y)+s[9])/s[5],-1,(1+s[10])/s[14]),Qs.multiplyScalar(2/Qs.dot(_M)),s[2]=Qs.x,s[6]=Qs.y,s[10]=Qs.z+1,s[14]=Qs.w,Ii.projectionMatrixInverse.copy(n).invert();let r=Be.toneMapping;Be.toneMapping=wi;for(let a of[...ku,...$0])a.visible=!1;Be.setRenderTarget(Xg),Be.clear(),Be.render(ci,Ii),Be.setRenderTarget(null);for(let a of[...ku,...$0])a.visible=!0;Be.toneMapping=r}function EM(i){let t=kn?180:300,e=34,n=[],s=[],r=[],a=new gt;for(let c=0;c<=e;c++)for(let h=0;h<=t;h++){let u=h/t*2*Math.PI,f=100+780*(c/e)**1.7,d=Math.cos(u)*f,p=Math.sin(u)*f,_=Ri(150,520,f),m=.5+.5*ii(d,p,0,95),g=Math.abs(ii(d,p,40,55)),x=Ri(24,150,Math.abs(p-i)),y=-.3+_*x*(22+105*m*m*_+34*(1-g)*_)+x*Ri(110,170,f)*3*m;n.push(d,p,y);let v=.75+.35*ii(d,p,y,16),T=Ri(.2,.9,ii(d,p,9,40));s.push(...[nt(.045,.1,T)*v,nt(.072,.115,T)*v,nt(.03,.045,T)*v].map(b=>Math.sqrt(b)*200),255)}for(let c=0;c<e;c++)for(let h=0;h<t;h++){let u=c*(t+1)+h;r.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2)}let o=new Kt;o.setAttribute("position",new Dt(n,3)),o.setAttribute("tint",new _e(new Uint8Array(s),4,!0)),o.setAttribute("uv",new Dt(new Float32Array(n.length/3*2),2)),o.setIndex(r),o.computeVertexNormals();let l=new Ae(o,Rs(new Ln({roughness:1,side:Zn}),{colour:"{ float n = sp(vWp.xz * 0.012 + vWp.y * 0.02).r + sp(vWp.xz * 0.05 + vWp.y * 0.06).g * 0.8; diffuseColor.rgb *= 1.0 + 0.28 * n; }"}));l.name="hills",Ps.add(l)}function wM(i,t,e,n=1){let s=new ye({transparent:!0,depthWrite:!1,side:Zn,uniforms:{...Fu,spots:{value:W0},uTime:zr,uNight:zl},vertexShader:"varying vec2 vU; uniform float uTime; void main() { vU = uv; vec4 c = modelMatrix * vec4(0.0, position.y, 0.0, 1.0); c.x += sin(uTime * 0.7 + uv.y * 4.0) * 0.35 * uv.y * uv.y + uv.y * uv.y * 0.9; vec3 s = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0])); c.xyz += s * position.x * (0.25 + uv.y); gl_Position = projectionMatrix * viewMatrix * c; }",fragmentShader:"uniform sampler2D spots; uniform float uTime, uNight; uniform vec3 uHaze; varying vec2 vU; void main() { float a = smoothstep(0.0, 0.5, vU.x) * smoothstep(1.0, 0.5, vU.x) * smoothstep(0.0, 0.06, vU.y) * pow(1.0 - vU.y, 1.3); float n = texture2D(spots, vec2(vU.x * 0.35, vU.y * 0.45 - uTime * 0.05)).r * texture2D(spots, vec2(vU.x * 0.8 + 0.3, vU.y * 0.9 - uTime * 0.085)).g; gl_FragColor = vec4(mix(uHaze * 1.15, vec3(0.05, 0.045, 0.05), uNight * 0.7), clamp(a * smoothstep(0.12, 0.42, n) * 0.75, 0.0, 1.0)); }"}),r=new us(1.3*n,5*n,1,14);r.translate(0,2.5*n,0);let a=new Ae(r,s);a.position.copy(Wl(i,t,e)),a.frustumCulled=!1,ci.add(a),$0.push(a)}function AM(i,t,e,n,s){let r=new Kt,a=new Float32Array(s*3),o=new Float32Array(s);for(let c=0;c<s;c++)a[c*3]=(Math.random()*2-1)*n,a[c*3+1]=Math.random(),a[c*3+2]=(Math.random()*2-1)*n,o[c]=Math.random();r.setAttribute("position",new _e(a,3)),r.setAttribute("seed",new _e(o,1));let l=new ua(r,new ye({transparent:!0,depthWrite:!1,uniforms:{uTime:zr,uNight:zl,uPx:{value:1}},vertexShader:"attribute float seed; uniform float uTime; varying float vS; void main() { vS = seed; float t = fract(position.y + uTime * (0.03 + 0.03 * seed)); vec3 q = vec3(position.x + sin(uTime * 0.8 + seed * 40.0) * 0.8 + t * 3.0, (1.0 - t) * 4.2, position.z + cos(uTime * 0.6 + seed * 70.0) * 0.7); vec4 v = modelViewMatrix * vec4(q, 1.0); gl_Position = projectionMatrix * v; gl_PointSize = clamp(46.0 / -v.z, 1.5, 9.0); }",fragmentShader:"uniform float uNight; varying float vS; void main() { vec2 d = gl_PointCoord - 0.5; if (dot(d, d) * (1.0 + 3.0 * vS) > 0.2) discard; gl_FragColor = vec4(vec3(1.0, 0.62, 0.70) * mix(1.0, 0.12, uNight), 0.9); }"}));l.position.copy(Wl(i,t,e)),l.frustumCulled=!1,ci.add(l),$0.push(l)}var tr=new B0(Be,new Le(4,4,{type:Je,samples:4}));tr.addPass(new k0(ci,zn));var Cs=null;(J0||vi)&&tr.addPass(new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = dot(c.rgb, vec3(1.0)) < 200.0 && min(c.r, min(c.g, c.b)) >= 0.0 ? c : vec4(0.0, 0.0, 0.0, 1.0); }"}));if(J0){Cs=new Iu(ci,zn,4,4),Cs.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:.8,scale:1.1,samples:12}),Cs.blendIntensity=.85;let i=Cs._overrideVisibility.bind(Cs);Cs._overrideVisibility=()=>{i(),ci.traverse(t=>{t.isMesh&&t.visible&&(t===zu||t.name==="hills"||t.name==="tiles"||ku.includes(t)||t.material?.transparent||t.material?.alphaTest>0)&&(t.visible=!1,Cs._visibilityCache.push(t))})},tr.addPass(Cs)}var RM=()=>{Cs&&(Cs.enabled=!1)},Vg=new Bl(new tt(4,4),.1,.6,1.4);tr.addPass(Vg);tr.addPass(new V0);var Gl=new Ga({uniforms:{tDiffuse:{value:null},uCon:{value:1},uSat:{value:1},uVig:{value:.2},uWarm:{value:new I(1,1,1)},uPx:{value:new tt}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float uCon, uSat, uVig; uniform vec3 uWarm; uniform vec2 uPx; varying vec2 vUv; void main() { vec3 c = texture2D(tDiffuse, vUv).rgb, n = (texture2D(tDiffuse, vUv + vec2(uPx.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(uPx.x, 0.0)).rgb + texture2D(tDiffuse, vUv + vec2(0.0, uPx.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, uPx.y)).rgb) * 0.25; c += clamp(c - n, -0.08, 0.08) * 0.35; c *= uWarm; c = (c - 0.46) * uCon + 0.46; float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, uSat); c *= 1.0 - smoothstep(0.35, 0.95, distance(vUv, vec2(0.5))) * uVig; gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0); }"});tr.addPass(Gl);var Gg=1,CM=1,PM=1,Ya=()=>Gg;function Q0(i,t,e=Gg){CM=i,PM=t,Gg=e;let n=Math.min(window.devicePixelRatio||1,kn?2:1.75)*e;Be.setPixelRatio(n),Be.setSize(i,t,!1),Be.domElement.style.width=`${i}px`,Be.domElement.style.height=`${t}px`,zn.aspect=i/t,zn.fov=i<t?68:56,zn.updateProjectionMatrix(),tr.setPixelRatio(n),tr.setSize(i,t),Xg.setSize(Math.round(i*n*(kn?.4:.6)),Math.round(t*n*(kn?.4:.6))),Gl.uniforms.uPx.value.set(1/(i*n),1/(t*n))}var tp=i=>Q0(CM,PM,i),kg=1,IM=1,DM=i=>{IM=i?Z0===Y0.day?2:1.12:1};function er(i){zr.value+=i,kg+=(IM-kg)*(vi?1:Math.min(1,i*2.2)),Be.toneMappingExposure=Z0.exp*kg;for(let t of zg){let e=t.userData;e.have+=(e.want-e.have)*Math.min(1,vi?1:i*5),t.intensity=e.have*Z0.lamp*2.4*(1+.05*Math.sin(zr.value*9+t.id)+.04*Math.sin(zr.value*23+t.id*2))}}function Is(){Be.info.reset(),e3(),tr.render()}var LM=()=>dM().then(gM),NM=()=>({calls:Be.info.render.calls,tris:Be.info.render.triangles});function ep(i){let t=new Kt,e=(n,s,r,a)=>t.setAttribute(n,new _e(s.slice(0,i.k*r),r,a));return e("position",i.p,3),e("normal",i.n,4,!0),e("uv",i.t,2),e("tint",i.c,4,!0),t.setIndex(new _e(i.k>65535?new Uint32Array(i.f):new Uint16Array(i.f),1)),t.computeBoundingSphere(),t}var n3=Object.fromEntries(Object.entries(Ev(kn)).map(([i,t])=>[i,ep(t)])),UM=new Set(["ao","land","paving","earth","petal","mud","grasscard"]),Zg=new Map,ip=[],Za={ms:0,missing:new Set},$g=i=>Math.min(255,Math.sqrt(Math.max(0,i))*200);function FM(i,t,e,n){let s=new Kt;s.index=i.index;for(let l in i.attributes)s.setAttribute(l,i.attributes[l]);s.boundingSphere=i.boundingSphere;let r=new ha(s,t,e.length),a=new Uint8Array(e.length*4),o=new Yt;return e.forEach(({m:l,c,a:h},u)=>{o.set(l[0],l[3],l[6],l[9],l[1],l[4],l[7],l[10],l[2],l[5],l[8],l[11],0,0,0,1),r.setMatrixAt(u,o),a.set([$g(c[0]),$g(c[1]),$g(c[2]),h*255],u*4)}),s.setAttribute("own",new Ji(a,4,!0)),r.castShadow=n,r.receiveShadow=!0,r.computeBoundingSphere(),r}function sp(i,t){let e=new bi;for(let[s,r]of Object.entries(i.shapes)){if(!r.f.length)continue;if(!vn[s]){Za.missing.add(s);continue}let a=new Ae(ep(r),vn[s]);a.castShadow=!UM.has(s),a.receiveShadow=s!=="ao",a.name=s,s==="ao"&&(a.renderOrder=1),e.add(a)}for(let[s,r]of[[i.tiles,vn.tile],[i.glazed,vn.glaze]])for(let[a,o]of Object.entries(s))if(o.length){let l=FM(n3[a],r,o.map(c=>({...c,a:M0([c.m[9],c.m[10],c.m[11]+.04],c.n)})),!1);l.name="tiles",e.add(l)}let n=new Map;for(let s of i.stamps)n.has(s.name)||n.set(s.name,[]),n.get(s.name).push(s);for(let[s,r]of n){let a=`${s}|${t}`;if(!Zg.has(a)){let o=wv(s,t);Zg.set(a,Object.entries(o.shapes).filter(([l,c])=>c.f.length&&(vn[l]||!Za.missing.add(l))).map(([l,c])=>[l,ep(c)]))}for(let[o,l]of Zg.get(a)){let c=FM(l,vn[o],r,!UM.has(o)&&o!=="dark");c.name=`${s}:${o}`,o==="ao"&&(c.renderOrder=1,c.receiveShadow=!1),e.add(c)}}return e}async function OM(i,t,e){let n=performance.now();fg(),hg(!0);for(let s of i)Dr(!1,s.seed,s.make);hg(!1);for(let[s,r]of i.entries()){let a=Dr(!1,r.seed,r.make);r.far=sp(a,!1),Ps.add(r.far),ip.push(r),t?.(s+1,i.length),await e?.()}SM(_i.lamps),Za.ms=performance.now()-n,Za.missing.size&&console.warn("no material for",[...Za.missing].join(", ")),j0()}var np=kn?17:J0?34:24,BM=i=>{np=i},i3=i=>{Ps.remove(i),i.traverse(t=>{t.isInstancedMesh?(t.geometry.deleteAttribute("own"),t.dispose()):t.isMesh&&t.geometry.dispose()})};function Jg(i,t,e,n=!1){let s=!1,r=[];for(let a of ip){if(a.back)continue;let[o,l,c,h]=a.box,u=Math.hypot(Math.max(o-i,0,i-c),Math.max(l-t,0,t-h),Math.max(0,e-14));!a.near&&u<np+9&&r.push([u,a]),a.near&&u>np+(kn?25:60)&&(i3(a.near),a.near=null,a.far.visible=!0,a.close=!1);let f=a.close;a.close=!!a.near&&u<np+(f?3:0),a.near&&a.close!==f&&(a.near.visible=a.close,a.far.visible=!a.close,s=!0)}r.sort((a,o)=>a[0]-o[0]);for(let[,a]of n?r:r.slice(0,1))a.near=sp(Dr(!0,a.seed,a.make),!0),a.near.visible=!1,Ps.add(a.near);return r.length&&n?Jg(i,t,e):(s&&j0(),r.length)}var Xl=5,zM=new Map,HM=new Map,VM=(i,t)=>i*4096+t,s3=[],kM=(i,t,e)=>{for(let n=Math.floor(t[0]/Xl);n<=Math.floor(t[3]/Xl);n++)for(let s=Math.floor(t[1]/Xl);s<=Math.floor(t[4]/Xl);s++){let r=VM(n,s);i.has(r)||i.set(r,[]),i.get(r).push(e)}};function GM(){for(let i of _i.floors)kM(zM,i.s,i);for(let i of _i.bars)kM(HM,i,i)}var WM=(i,t,e)=>i.get(VM(Math.floor(t/Xl),Math.floor(e/Xl)))||s3,ql=.27,Kg=.52,qM=1.72,r3=(i,t,e)=>i.axis<0?i.a:i.a+(i.b-i.a)*((i.axis?e:t)-i.s[i.axis])/Math.max(.01,i.s[i.axis+3]-i.s[i.axis]);function rp(i,t,e){if(i<wu[0]||i>wu[2]||t<wu[1]||t>wu[3])return null;let n=tM.some(s=>i>s[0]&&i<s[2]&&t>s[1]&&t<s[3])?-99:0;e<n-Kg&&(n=-99);for(let s of WM(zM,i,t)){if(i<s.s[0]||i>s.s[3]||t<s.s[1]||t>s.s[4])continue;let r=r3(s,i,t);if(r<=e+Kg)r>n&&(n=r);else if(r<e+qM||s.full)return null}return n<e-1.3?null:n}function jg(i,t,e){for(let n=-1;n<=1;n+=2)for(let s=-1;s<=1;s+=2)for(let r of WM(HM,i+n*ql,t+s*ql))if(i>r[0]-ql&&i<r[3]+ql&&t>r[1]-ql&&t<r[4]+ql&&r[5]>e+Kg&&r[2]<e+qM)return!1;return!0}function Qg([i,t,e],n,s){let r=(a,o)=>{let l=rp(a,o,e);return l!==null&&jg(a,o,l)?[a,o,l]:null};return r(i+n,t+s)||Math.abs(n)>1e-5&&r(i+n,t)||Math.abs(s)>1e-5&&r(i,t+s)||[i,t,e]}var XM=(i,t,e)=>_i.rooms.some(n=>n[6]<.7&&i>n[0]&&i<n[3]&&t>n[1]&&t<n[4]&&e>n[2]&&e<n[5]);var en=null,$a,$M,JM,Ja=!1,YM=0,n1=[0,0],a3=0,t1=[146.8,164.8,196,220,246.9,293.7,329.6,392];function o3(){let i=en.sampleRate*3,t=en.createBuffer(1,i,en.sampleRate),e=t.getChannelData(0),n=0;for(let r=0;r<i;r++)n=(n+.05*(Math.random()*2-1))/1.05,e[r]=n*3;let s=en.createBufferSource();return s.buffer=t,s.loop=!0,s.start(),s}function e1(i,t,e,n,s="triangle"){let r=en.createOscillator(),a=en.createGain();r.type=s,r.frequency.setValueAtTime(i*1.012,t),r.frequency.exponentialRampToValueAtTime(i,t+.06),a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(e,t+.012),a.gain.exponentialRampToValueAtTime(1e-4,t+n),r.connect(a).connect($a),r.start(t),r.stop(t+n+.05)}function ZM(){if(!Ja||en.state!=="running")return;let i=en.currentTime+.1,t=2+Math.floor(Math.random()*4);for(let n=0;n<5+Math.random()*5;n++)t=Math.max(0,Math.min(t1.length-1,t+Math.round(Math.random()*4-2))),e1(t1[t],i,.045,1.9),Math.random()<.25&&e1(t1[t]/2,i,.03,2.4),i+=[.3,.3,.6,.9][Math.floor(Math.random()*4)];let e=Math.hypot(n1[0]+32,n1[1]-17);if(Math.random()<.45)for(let[n,s]of[[1,1],[2.4,.4],[3.9,.15]])e1(98*n,i+1,.16*s/(1+e/35),6/n,"sine")}function KM(){if(!en){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;en=new i,$a=en.createGain(),$a.gain.value=0,$a.connect(en.destination);let t=(e,n,s)=>{let r=en.createBiquadFilter(),a=en.createGain();return r.type=e,r.frequency.value=n,r.Q.value=s,a.gain.value=0,o3().connect(r).connect(a).connect($a),a};$M=t("bandpass",480,.8),JM=t("lowpass",420,.6),document.addEventListener("visibilitychange",()=>{document.hidden?en.suspend():Ja&&en.resume()})}return Ja=!Ja,Ja?(en.resume(),$a.gain.setTargetAtTime(.7,en.currentTime,.4),ZM(),YM=setInterval(ZM,11e3)):($a.gain.setTargetAtTime(0,en.currentTime,.2),clearInterval(YM)),Ja}function jM(i,t,e,n){if(n1=[i,t],a3=n==="night",!en||!Ja)return;let s=Math.min(Math.abs(t+35)-8,Math.hypot(i+28,t)-8);JM.gain.setTargetAtTime(.02+.2*Math.exp(-Math.max(0,s)/9),en.currentTime,.4),$M.gain.setTargetAtTime(.05+Math.min(.12,e*.005)+.03*Math.sin(en.currentTime*.4),en.currentTime,.6)}var rs=i=>document.getElementById(i),ap=rs("say"),i1=rs("hint"),l3=rs("count"),s1=rs("stick"),t2=rs("knob"),Pn=[0,0,0],lp=1.7,nr=0,Vu=0,Ka=!1,e2=0,cp=!1,QM=0,n2=0,i2=1.66;function Yl(){let i=Ka?Pn[2]:lp+Math.sin(n2*7.4)*.022;zn.position.copy(Wl(Pn[0],Pn[1],i)),zn.rotation.set(Vu,-nr,0,"YXZ");let t=[Pn[0],Pn[1],i];Jg(...t,vi),bM(...t,nr),DM(XM(...t)),jM(...t,K0)}function c3(i){i1.textContent=i||"",i1.style.opacity=i?1:0,clearTimeout(QM),i&&(QM=setTimeout(()=>{i1.style.opacity=0},8e3))}function hp(i){let t=Ol[i];e2=i,Ka=!!t.fly,Pn=[...t.at],Ka||(Pn[2]=rp(t.at[0],t.at[1],t.at[2])??t.at[2],lp=Pn[2]+i2),nr=t.yaw,Vu=t.pitch,Yl(),c3(t.hint),[...rs("places").children].forEach((e,n)=>e.setAttribute("aria-pressed",n===i))}Ol.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i.name,e.onclick=()=>{hp(t),vi&&Is()},rs("places").append(e)});var s2=[...document.querySelectorAll("[data-mood]")];async function r2(i){await qg(i),s2.forEach(t=>t.setAttribute("aria-pressed",t.dataset.mood===i)),vi&&cp&&(er(.05),Is())}s2.forEach(i=>{i.onclick=()=>r2(i.dataset.mood)});rs("sound").onclick=()=>{let i=KM();rs("sound").setAttribute("aria-pressed",i),rs("sound").textContent=`Sound: ${i?"on":"off"}`};var up=new Set;addEventListener("keydown",i=>{i.metaKey||i.ctrlKey||i.altKey||(up.add(i.code),(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault(),i.key>="1"&&i.key<=String(Ol.length)&&hp(+i.key-1))});addEventListener("keyup",i=>up.delete(i.code));addEventListener("blur",()=>up.clear());var Gu=null,op=[0,0],Wu=null,Hu=[0,0],qu=[0,0],Xu=Be.domElement;Xu.addEventListener("pointerdown",i=>{Xu.setPointerCapture(i.pointerId),i.pointerType==="touch"&&Wu===null&&i.clientX<innerWidth*.45&&i.clientY>innerHeight*.35?(Wu=i.pointerId,Hu=[i.clientX,i.clientY],qu=[0,0],s1.style.transform=`translate(${Hu[0]-48}px,${Hu[1]-48}px)`,t2.style.transform="",s1.hidden=!1):Gu===null&&(Gu=i.pointerId,op=[i.clientX,i.clientY])});Xu.addEventListener("pointermove",i=>{if(i.pointerId===Wu){let t=i.clientX-Hu[0],e=i.clientY-Hu[1],n=Math.hypot(t,e),s=n>38?38/n:1;qu=[t*s/38,e*s/38],t2.style.transform=`translate(${t*s}px,${e*s}px)`}else if(i.pointerId===Gu){let t=.0042*(i.pointerType==="touch"?1.25:1);nr-=(i.clientX-op[0])*t,Vu=Math.max(-1.35,Math.min(1.35,Vu+(i.clientY-op[1])*t)),op=[i.clientX,i.clientY],vi&&(Yl(),Is())}});var a2=i=>{i.pointerId===Wu&&(Wu=null,qu=[0,0],s1.hidden=!0),i.pointerId===Gu&&(Gu=null)};Xu.addEventListener("pointerup",a2);Xu.addEventListener("pointercancel",a2);function h3(i){let t=(...r)=>r.some(a=>up.has(a)),e=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-qu[1],n=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+qu[0],s=Math.hypot(e,n);if(s>.05){let r=(t("ShiftLeft","ShiftRight")?8.5:3.7)*Math.min(1,s)/s*(Ka?4:1),a=(Math.sin(nr)*e+Math.cos(nr)*n)*r*i,o=(Math.cos(nr)*e-Math.sin(nr)*n)*r*i;if(Ka)Pn[0]=Math.max(-105,Math.min(105,Pn[0]+a)),Pn[1]=Math.max(-93,Math.min(98,Pn[1]+o));else{let l=Math.ceil(Math.hypot(a,o)/.12);for(let c=0;c<l;c++)Pn=Qg(Pn,a/l,o/l);n2+=i*Math.min(1,s)}}Ka||(lp+=(Pn[2]+i2-lp)*Math.min(1,i*9))}var o2=[];function u3(){for(let[i,t]of eM.entries()){let e=sp(Dr(!0,900+i,()=>yg(t.l,t.w,t)),!0);e.position.set(t.x,t.y,Xa-.02),e.rotation.z=t.yaw,Ps.add(e),o2.push([e,i])}}var f3=i=>{for(let[t,e]of o2)t.position.z=Xa-.02+.025*Math.sin(i*.9+e*2),t.rotation.x=.012*Math.sin(i*.7+e),t.rotation.y=.006*Math.cos(i*.5+e*3)};addEventListener("resize",()=>{Q0(innerWidth,innerHeight),vi&&cp&&Is()});window.trial={three:Be,scene:ci,camera:zn,PLACES:Ol,parts:ip,M:vn,THREE:wl,ready:()=>cp,go:i=>{hp(i),er(.05),Yl(),er(.05),vi&&Is()},pose:(i,t,e,n,s,r=null)=>{Ka=!0,Pn=[i,t,e],nr=n,Vu=s,Yl(),er(.05),Yl(),er(.05),vi&&Is()},mood:r2,step:er,draw:Is,walk:Qg,floorAt:rp,free:jg,WALK:_i,feet:()=>Pn,finer:tp,info:()=>({mood:K0,place:Ol[e2].name,at:Pn.map(i=>+i.toFixed(2)),buildMs:Math.round(Za.ms),size:Ya(),...NM()})};async function d3(){Q0(innerWidth,innerHeight);let i=()=>new Promise(h=>setTimeout(h,0));ap.textContent="Building the Tang city\u2026",await i(),Yg(-430,za[0],430,za[1],{ny:16}),Yg(Va[0],Va[1],Va[2],Va[3],{nx:12,ny:10}),EM((za[0]+za[1])/2);let t=LM();await OM(rM,(h,u)=>{ap.textContent=`Building the Tang city\u2026 ${Math.round(h/u*100)}%`},i),GM(),u3();for(let h of nM)wM(...h);for(let h of iM)AM(...h);if(ap.textContent="Loading surfaces and sky\u2026",await t,await qg("day"),hp(0),rs("wait").hidden=!0,cp=!0,er(.05),vi){Is();return}let e=performance.now(),n=0,s=e,r=0,a=0,o=0,l=0,c=h=>{requestAnimationFrame(c);let u=Math.min(.05,(h-e)/1e3);if(e=h,r+=u,h3(u),Yl(),er(u),f3(r),Is(),n++,h-s>1e3){let f=n*1e3/(h-s);l3.textContent=`${Math.round(f)} fps`,n=0,s=h,f<27?(a++,o=0):f>52?(o++,a=0):a=o=0,a>=2&&Ya()<=.7&&l<2?(l++?BM(kn?11:16):RM(),a=0):a>=2&&Ya()>.55&&(tp(Math.max(.55,Ya()-.15)),a=0),o>=8&&Ya()<1&&(tp(Math.min(1,Ya()+.1)),o=0)}};requestAnimationFrame(c)}d3().catch(i=>{console.error(i),window.trialFailed=!0,ap.textContent="This page could not start its 3D picture."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
