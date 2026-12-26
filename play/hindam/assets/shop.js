var vd=Object.defineProperty;var _d=(e,t)=>{for(var i in t)vd(e,i,{get:t[i],enumerable:!0})};var ve={};_d(ve,{ACESFilmicToneMapping:()=>al,AdditiveBlending:()=>po,AgXToneMapping:()=>nl,AmbientLight:()=>im,BackSide:()=>ti,Box3:()=>vr,BoxGeometry:()=>ls,BufferAttribute:()=>zt,BufferGeometry:()=>ii,CanvasTexture:()=>vl,CatmullRomCurve3:()=>ou,CircleGeometry:()=>Wp,ClampToEdgeWrapping:()=>mi,Color:()=>Xe,CylinderGeometry:()=>Xp,DataTexture:()=>os,DirectionalLight:()=>us,DoubleSide:()=>ri,Euler:()=>Fr,ExtrudeGeometry:()=>Mf,FrontSide:()=>pr,Group:()=>Pr,HalfFloatType:()=>Pi,HemisphereLight:()=>bl,InterleavedBufferAttribute:()=>Fp,LinearFilter:()=>ei,LinearMipmapLinearFilter:()=>Ir,MathUtils:()=>yp,Matrix4:()=>bt,Mesh:()=>gi,MeshBasicMaterial:()=>ss,MeshPhysicalMaterial:()=>cs,MeshStandardMaterial:()=>hs,NeutralToneMapping:()=>$a,NoColorSpace:()=>Ti,Object3D:()=>ai,PCFShadowMap:()=>Nr,PMREMGenerator:()=>qa,PerspectiveCamera:()=>Qt,PlaneGeometry:()=>Ya,PointLight:()=>em,Quaternion:()=>gr,Raycaster:()=>fm,RectAreaLight:()=>rm,RepeatWrapping:()=>Ur,SRGBColorSpace:()=>Kt,Scene:()=>as,ShaderChunk:()=>Ke,ShaderMaterial:()=>mr,ShadowMaterial:()=>Pf,Shape:()=>xl,ShapeGeometry:()=>wf,Sphere:()=>ns,SphereGeometry:()=>Rf,SpotLight:()=>Kf,Texture:()=>ni,TextureLoader:()=>Ml,TorusGeometry:()=>Af,TubeGeometry:()=>Cf,VSMShadowMap:()=>la,Vector2:()=>le,Vector3:()=>U,Vector4:()=>St,WebGLRenderTarget:()=>Ci,WebGLRenderer:()=>Cl});var yd=0,ch=1,xd=2,Nr=1,Sd=2,la=3,pr=0,ti=1,ri=2,ha=0,Ua=1,po=2,uh=3,dh=4,Md=5,na=100,bd=101,Ed=102,wd=103,Td=104,Rd=200,Ad=201,Cd=202,Pd=203,wc=204,Tc=205,Ld=206,Nd=207,Dd=208,Ud=209,Id=210,Od=211,Fd=212,Bd=213,zd=214,fo=0,mo=1,go=2,za=3,vo=4,_o=5,yo=6,xo=7,Rc=0,Gd=1,Vd=2,Zi=0,Ac=1,Cc=2,Pc=3,al=4,Lc=5,nl=6,$a=7,Nc=300,fr=301,Dr=302,Gn=303,Vn=304,Ur=1e3,mi=1001,So=1002,At=1003,Us=1004,ph=1005,ei=1006,Hd=1007,Ir=1008,ci=1009,Dc=1010,Uc=1011,Ga=1012,sl=1013,zi=1014,wi=1015,Pi=1016,ol=1017,ll=1018,ua=1020,Ic=35902,Oc=35899,Fc=1021,Bc=1022,Bi=1023,Qi=1026,Ji=1027,zc=1028,hl=1029,Or=1030,cl=1031,ul=1033,Hn=33776,kn=33777,Wn=33778,Xn=33779,Mo=35840,bo=35841,Eo=35842,wo=35843,To=36196,Ro=37492,Ao=37496,Co=37488,Po=37489,$n=37490,Lo=37491,No=37808,Do=37809,Uo=37810,Io=37811,Oo=37812,Fo=37813,Bo=37814,zo=37815,Go=37816,Vo=37817,Ho=37818,ko=37819,Wo=37820,Xo=37821,jo=36492,qo=36494,$o=36495,Yo=36283,Jo=36284,Yn=36285,Zo=36286,Jn=2300,Ko=2301,Is=2302,fh=2303,mh=2400,gh=2401,vh=2402,kd=3200,Qo=0,Wd=1,Ti="",Kt="srgb",Zn="srgb-linear",Kn="linear",mt="srgb",Os=7680,Xd=519,jd=512,qd=513,$d=514,Gc=515,Yd=516,Jd=517,Vc=518,Hc=519,Zd=35044,_h="300 es",Ri=2e3,Va=2001;function Kd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qd.Float16Array=Float16Array);function ep(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ha(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function tp(){let e=Ha("canvas");return e.style.display="block",e}var yh={},da=null;function Qn(...e){let t="THREE."+e.shift();da?da("log",t,...e):console.log(t,...e)}function kc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=kc(e);let t="THREE."+e.shift();if(da)da("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ve(...e){e=kc(e);let t="THREE."+e.shift();if(da)da("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Ai(...e){let t=e.join(" ");t in yh||(yh[t]=!0,He(...e))}function ip(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var rp={[fo]:fo,[go]:yo,[vo]:vo,[za]:_o,[mo]:mo,[yo]:go,[xo]:xo,[_o]:za},zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Ia=Math.PI/180,pa=180/Math.PI;function Gr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Wt[e&255]+Wt[e>>8&255]+Wt[e>>16&255]+Wt[e>>24&255]+"-"+Wt[t&255]+Wt[t>>8&255]+"-"+Wt[t>>16&15|64]+Wt[t>>24&255]+"-"+Wt[i&63|128]+Wt[i>>8&255]+"-"+Wt[i>>16&255]+Wt[i>>24&255]+Wt[r&255]+Wt[r>>8&255]+Wt[r>>16&255]+Wt[r>>24&255]).toLowerCase()}function Qe(e,t,i){return Math.max(t,Math.min(i,e))}function dl(e,t){return(e%t+t)%t}function ap(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function np(e,t,i){return e!==t?(i-e)/(t-e):0}function Oa(e,t,i){return(1-i)*e+i*t}function sp(e,t,i,r){return Oa(e,t,1-Math.exp(-i*r))}function op(e,t=1){return t-Math.abs(dl(e,t*2)-t)}function lp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function hp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function cp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function up(e,t){return e+Math.random()*(t-e)}function dp(e){return e*(.5-Math.random())}function pp(e){e!==void 0&&(xh=e);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fp(e){return e*Ia}function mp(e){return e*pa}function gp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function vp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function es(e){return Math.pow(2,Math.floor(Math.log2(e)))}function _p(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),d=n((t-r)/2),u=s((t-r)/2),g=n((r-t)/2),v=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*d,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*d,o*h);break;case"ZXZ":e.set(l*d,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*v,l*g,o*h);break;case"YXY":e.set(l*g,o*c,l*v,o*h);break;case"ZYZ":e.set(l*v,l*g,o*c,o*h);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function rs(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pl(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=rs(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function fl(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=rs(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var yp={DEG2RAD:Ia,RAD2DEG:pa,generateUUID:Gr,clamp:Qe,euclideanModulo:dl,mapLinear:ap,inverseLerp:np,lerp:Oa,damp:sp,pingpong:op,smoothstep:lp,smootherstep:hp,randInt:cp,randFloat:up,randFloatSpread:dp,seededRandom:pp,degToRad:fp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:vp,floorPowerOfTwo:es,setQuaternionFromProperEuler:_p,normalize:fl,denormalize:pl},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],u=a[n+1],g=a[n+2],v=a[n+3];if(c!==v||o!==d||l!==u||h!==g){let _=o*d+l*u+h*g+c*v;_<0&&(d=-d,u=-u,g=-g,v=-v,_=-_);let f=1-s;if(_<.9995){let p=Math.acos(_),E=Math.sin(p);f=Math.sin(f*p)/E,s=Math.sin(s*p)/E,o=o*f+d*s,l=l*f+u*s,h=h*f+g*s,c=c*f+v*s}else{o=o*f+d*s,l=l*f+u*s,h=h*f+g*s,c=c*f+v*s;let p=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=p,l*=p,h*=p,c*=p}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],u=a[n+2],g=a[n+3];return e[t]=s*g+h*c+o*u-l*d,e[t+1]=o*g+h*d+l*c-s*u,e[t+2]=l*g+h*u+s*d-o*c,e[t+3]=h*g-s*c-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),u=o(r/2),g=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*u*g,this._y=l*u*c-d*h*g,this._z=l*h*g+d*u*c,this._w=l*h*c-d*u*g;break;case"YXZ":this._x=d*h*c+l*u*g,this._y=l*u*c-d*h*g,this._z=l*h*g-d*u*c,this._w=l*h*c+d*u*g;break;case"ZXY":this._x=d*h*c-l*u*g,this._y=l*u*c+d*h*g,this._z=l*h*g+d*u*c,this._w=l*h*c-d*u*g;break;case"ZYX":this._x=d*h*c-l*u*g,this._y=l*u*c+d*h*g,this._z=l*h*g-d*u*c,this._w=l*h*c+d*u*g;break;case"YZX":this._x=d*h*c+l*u*g,this._y=l*u*c+d*h*g,this._z=l*h*g-d*u*c,this._w=l*h*c-d*u*g;break;case"XZY":this._x=d*h*c-l*u*g,this._y=l*u*c-d*h*g,this._z=l*h*g+d*u*c,this._w=l*h*c+d*u*g;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>c){let u=2*Math.sqrt(1+i-s-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>c){let u=2*Math.sqrt(1+s-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),c=2*(a*i-n*t);return this.x=t+o*l+n*c-s*h,this.y=i+o*h+s*l-a*c,this.z=r+o*c+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fs.copy(this).projectOnVector(e),this.sub(Fs)}reflect(e){return this.sub(Fs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fs=new U,Sh=new gr,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],c=i[7],d=i[2],u=i[5],g=i[8],v=r[0],_=r[3],f=r[6],p=r[1],E=r[4],b=r[7],S=r[2],T=r[5],R=r[8];return a[0]=n*v+s*p+o*S,a[3]=n*_+s*E+o*T,a[6]=n*f+s*b+o*R,a[1]=l*v+h*p+c*S,a[4]=l*_+h*E+c*T,a[7]=l*f+h*b+c*R,a[2]=d*v+u*p+g*S,a[5]=d*_+u*E+g*T,a[8]=d*f+u*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],c=h*n-s*l,d=s*o-h*a,u=l*a-n*o,g=t*c+i*d+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=c*v,e[1]=(r*l-h*i)*v,e[2]=(s*i-r*n)*v,e[3]=d*v,e[4]=(h*t-r*o)*v,e[5]=(r*a-s*t)*v,e[6]=u*v,e[7]=(i*o-l*t)*v,e[8]=(n*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bs.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bs.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bs=new Ye,Mh=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let e={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===mt&&(a.r=Ki(a.r),a.g=Ki(a.g),a.b=Ki(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===mt&&(a.r=ca(a.r),a.g=ca(a.g),a.b=ca(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ti?Kn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Zn]:{primaries:t,whitePoint:r,transfer:Kn,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),e}var at=xp();function Ki(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ca(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Xr,Sp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=Ha("canvas")),Xr.width=e.width,Xr.height=e.height;let r=Xr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ki(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mp=0,ml=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(zs(r[n].image)):a.push(zs(r[n]))}else a=zs(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function zs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Sp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var bp=0,Gs=new U,ni=class jn extends zr{constructor(t=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,r=mi,a=mi,n=ei,s=Ir,o=Bi,l=ci,h=jn.DEFAULT_ANISOTROPY,c=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Gr(),this.name="",this.source=new ml(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gs).x}get height(){return this.source.getSize(Gs).y}get depth(){return this.source.getSize(Gs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){He(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){He(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Nc;ni.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],c=n[5],d=n[9],u=n[2],g=n[6],v=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-u)<.01&&Math.abs(d-g)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+u)<.1&&Math.abs(d+g)<.1&&Math.abs(s+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let f=(s+1)/2,p=(c+1)/2,E=(v+1)/2,b=(o+h)/4,S=(l+u)/4,T=(d+g)/4;return f>p&&f>E?f<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(f),r=b/i,a=S/i):p>E?p<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(p),i=b/r,a=T/r):E<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),i=S/a,r=T/a),this.set(i,r,a,t),this}let _=Math.sqrt((g-d)*(g-d)+(l-u)*(l-u)+(h-o)*(h-o));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(l-u)/_,this.z=(h-o)/_,this.w=Math.acos((s+c+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ep=class extends zr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new ni({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ml(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Ep{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wc=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wp=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},bt=class Xc{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,c,d,u,g,v,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,u,g,v,_,f)}set(t,i,r,a,n,s,o,l,h,c,d,u,g,v,_,f){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=g,p[7]=v,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/jr.setFromMatrixColumn(t,0).length(),n=1/jr.setFromMatrixColumn(t,1).length(),s=1/jr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*c,g=s*d,v=o*c,_=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=g+v*h,i[5]=u-_*h,i[9]=-o*l,i[2]=_-u*h,i[6]=v+g*h,i[10]=s*l}else if(t.order==="YXZ"){let u=l*c,g=l*d,v=h*c,_=h*d;i[0]=u+_*o,i[4]=v*o-g,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=g*o-v,i[6]=_+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*c,g=l*d,v=h*c,_=h*d;i[0]=u-_*o,i[4]=-s*d,i[8]=v+g*o,i[1]=g+v*o,i[5]=s*c,i[9]=_-u*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*c,g=s*d,v=o*c,_=o*d;i[0]=l*c,i[4]=v*h-g,i[8]=u*h+_,i[1]=l*d,i[5]=_*h+u,i[9]=g*h-v,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,g=s*h,v=o*l,_=o*h;i[0]=l*c,i[4]=_-u*d,i[8]=v*d+g,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=g*d+v,i[10]=u-_*d}else if(t.order==="XZY"){let u=s*l,g=s*h,v=o*l,_=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=s*c,i[9]=g*d-v,i[2]=v*d-g,i[6]=o*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Rp)}lookAt(t,i,r){let a=this.elements;return li.subVectors(t,i),li.lengthSq()===0&&(li.z=1),li.normalize(),lr.crossVectors(r,li),lr.lengthSq()===0&&(Math.abs(r.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),lr.crossVectors(r,li)),lr.normalize(),un.crossVectors(li,lr),a[0]=lr.x,a[4]=un.x,a[8]=li.x,a[1]=lr.y,a[5]=un.y,a[9]=li.y,a[2]=lr.z,a[6]=un.z,a[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],u=r[9],g=r[13],v=r[2],_=r[6],f=r[10],p=r[14],E=r[3],b=r[7],S=r[11],T=r[15],R=a[0],m=a[4],M=a[8],C=a[12],I=a[1],L=a[5],F=a[9],O=a[13],G=a[2],k=a[6],Y=a[10],H=a[14],te=a[3],X=a[7],j=a[11],Me=a[15];return n[0]=s*R+o*I+l*G+h*te,n[4]=s*m+o*L+l*k+h*X,n[8]=s*M+o*F+l*Y+h*j,n[12]=s*C+o*O+l*H+h*Me,n[1]=c*R+d*I+u*G+g*te,n[5]=c*m+d*L+u*k+g*X,n[9]=c*M+d*F+u*Y+g*j,n[13]=c*C+d*O+u*H+g*Me,n[2]=v*R+_*I+f*G+p*te,n[6]=v*m+_*L+f*k+p*X,n[10]=v*M+_*F+f*Y+p*j,n[14]=v*C+_*O+f*H+p*Me,n[3]=E*R+b*I+S*G+T*te,n[7]=E*m+b*L+S*k+T*X,n[11]=E*M+b*F+S*Y+T*j,n[15]=E*C+b*O+S*H+T*Me,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],g=t[14],v=t[3],_=t[7],f=t[11],p=t[15],E=l*g-h*u,b=o*g-h*d,S=o*u-l*d,T=s*g-h*c,R=s*u-l*c,m=s*d-o*c;return i*(_*E-f*b+p*S)-r*(v*E-f*T+p*R)+a*(v*b-_*T+p*m)-n*(v*S-_*R+f*m)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],g=t[11],v=t[12],_=t[13],f=t[14],p=t[15],E=i*o-r*s,b=i*l-a*s,S=i*h-n*s,T=r*l-a*o,R=r*h-n*o,m=a*h-n*l,M=c*_-d*v,C=c*f-u*v,I=c*p-g*v,L=d*f-u*_,F=d*p-g*_,O=u*p-g*f,G=E*O-b*F+S*L+T*I-R*C+m*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(o*O-l*F+h*L)*k,t[1]=(a*F-r*O-n*L)*k,t[2]=(_*m-f*R+p*T)*k,t[3]=(u*R-d*m-g*T)*k,t[4]=(l*I-s*O-h*C)*k,t[5]=(i*O-a*I+n*C)*k,t[6]=(f*S-v*m-p*b)*k,t[7]=(c*m-u*S+g*b)*k,t[8]=(s*F-o*I+h*M)*k,t[9]=(r*I-i*F-n*M)*k,t[10]=(v*R-_*S+p*E)*k,t[11]=(d*S-c*R-g*E)*k,t[12]=(o*C-s*L-l*M)*k,t[13]=(i*L-r*C+a*M)*k,t[14]=(_*b-v*T-f*E)*k,t[15]=(c*T-d*b+u*E)*k,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,u=n*h,g=n*c,v=n*d,_=s*c,f=s*d,p=o*d,E=l*h,b=l*c,S=l*d,T=r.x,R=r.y,m=r.z;return a[0]=(1-(_+p))*T,a[1]=(g+S)*T,a[2]=(v-b)*T,a[3]=0,a[4]=(g-S)*R,a[5]=(1-(u+p))*R,a[6]=(f+E)*R,a[7]=0,a[8]=(v+b)*m,a[9]=(f-E)*m,a[10]=(1-(u+_))*m,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=jr.set(a[0],a[1],a[2]).length(),o=jr.set(a[4],a[5],a[6]).length(),l=jr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Si.copy(this);let h=1/s,c=1/o,d=1/l;return Si.elements[0]*=h,Si.elements[1]*=h,Si.elements[2]*=h,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,i.setFromRotationMatrix(Si),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Ri,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),g=(r+a)/(r-a),v,_;if(l)v=n/(s-n),_=s*n/(s-n);else if(o===Ri)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===Va)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ri,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),g=-(r+a)/(r-a),v,_;if(l)v=1/(s-n),_=s/(s-n);else if(o===Ri)v=-2/(s-n),_=-(s+n)/(s-n);else if(o===Va)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},jr=new U,Si=new bt,Tp=new U(0,0,0),Rp=new U(1,1,1),lr=new U,un=new U,li=new U,Eh=new bt,wh=new gr,Fr=class jc{constructor(t=0,i=0,r=0,a=jc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],u=a[6],g=a[10];switch(i){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Qe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,g),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fr.DEFAULT_ORDER="XYZ";var gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,Th=new U,qr=new gr,Xi=new bt,dn=new U,Ra=new U,Cp=new U,Pp=new gr,Rh=new U(1,0,0),Ah=new U(0,1,0),Ch=new U(0,0,1),Ph={type:"added"},Lp={type:"removed"},$r={type:"childadded",child:null},Vs={type:"childremoved",child:null},Hs=!0,ks=!0,ai=class qc extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qc.DEFAULT_UP.clone();let t=new U,i=new Fr,r=new gr,a=new U(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ye}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Hs,this.matrixWorldAutoUpdate=ks,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,i){return Th.copy(t).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?dn.copy(t):dn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ra,dn,this.up):Xi.lookAt(dn,Ra,this.up),this.quaternion.setFromRotationMatrix(Xi),a&&(Xi.extractRotation(a.matrixWorld),qr.setFromRotationMatrix(Xi),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),$r.child=t,this.dispatchEvent($r),$r.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Lp),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),$r.child=t,this.dispatchEvent($r),$r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),u=s(t.skeletons),g=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),g.length>0&&(r.animations=g),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hs}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hs=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ks}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ks=t}};ai.DEFAULT_UP=new U(0,1,0);var Pr=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,i),f=this._getHandJoint(l,v);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Xs(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=dl(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Xs(n,a,e+1/3),this.g=Xs(n,a,e),this.b=Xs(n,a,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function i(a){a!==void 0&&parseFloat(a)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=$c[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return at.workingToColorSpace(Xt.copy(this),e),Math.round(Qe(Xt.r*255,0,255))*65536+Math.round(Qe(Xt.g*255,0,255))*256+Math.round(Qe(Xt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,r=Xt.g,a=Xt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Kt){at.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,r=Xt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(wr),Mi.s===0&&(Mi.h=wr.h),wr.s===0&&(wr.h=Mi.h);let i=Oa(Mi.h,wr.h,t),r=Oa(Mi.s,wr.s,t),a=Oa(Mi.l,wr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Xe;Xe.NAMES=$c;var as=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fr,this.environmentIntensity=1,this.environmentRotation=new Fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new U,ji=new U,js=new U,qi=new U,Yr=new U,Jr=new U,Lh=new U,qs=new U,$s=new U,Ys=new U,Js=new St,Zs=new St,Ks=new St,Nh=class sa{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),bi.subVectors(t,i),a.cross(bi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){bi.subVectors(a,i),ji.subVectors(r,i),js.subVectors(t,i);let s=bi.dot(bi),o=bi.dot(ji),l=bi.dot(js),h=ji.dot(ji),c=ji.dot(js),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,g=(h*l-o*c)*u,v=(s*c-o*l)*u;return n.set(1-g-v,v,g)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,qi.x),l.addScaledVector(s,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Js.setScalar(0),Zs.setScalar(0),Ks.setScalar(0),Js.fromBufferAttribute(t,i),Zs.fromBufferAttribute(t,r),Ks.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Js,n.x),s.addScaledVector(Zs,n.y),s.addScaledVector(Ks,n.z),s}static isFrontFacing(t,i,r,a){return bi.subVectors(r,i),ji.subVectors(t,i),bi.cross(ji).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),bi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return sa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return sa.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return sa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Yr.subVectors(a,r),Jr.subVectors(n,r),qs.subVectors(t,r);let l=Yr.dot(qs),h=Jr.dot(qs);if(l<=0&&h<=0)return i.copy(r);$s.subVectors(t,a);let c=Yr.dot($s),d=Jr.dot($s);if(c>=0&&d<=c)return i.copy(a);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(Yr,s);Ys.subVectors(t,n);let g=Yr.dot(Ys),v=Jr.dot(Ys);if(v>=0&&g<=v)return i.copy(n);let _=g*h-l*v;if(_<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(Jr,o);let f=c*v-g*d;if(f<=0&&d-c>=0&&g-v>=0)return Lh.subVectors(n,a),o=(d-c)/(d-c+(g-v)),i.copy(a).addScaledVector(Lh,o);let p=1/(f+_+u);return s=_*p,o=u*p,i.copy(r).addScaledVector(Yr,s).addScaledVector(Jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ei):Ei.fromBufferAttribute(a,n),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pn.copy(i.boundingBox)),pn.applyMatrix4(e.matrixWorld),this.union(pn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Aa),fn.subVectors(this.max,Aa),Zr.subVectors(e.a,Aa),Kr.subVectors(e.b,Aa),Qr.subVectors(e.c,Aa),!Qs(Dp,Zr,Kr,Qr,fn)))return!1;hr.subVectors(Kr,Zr),cr.subVectors(Qr,Kr),Tr.subVectors(Zr,Qr);let t=[0,-hr.z,hr.y,0,-cr.z,cr.y,0,-Tr.z,Tr.y,hr.z,0,-hr.x,cr.z,0,-cr.x,Tr.z,0,-Tr.x,-hr.y,hr.x,0,-cr.y,cr.x,0,-Tr.y,Tr.x,0];return Qs(t,Zr,Kr,Qr,fn)?(mn.crossVectors(hr,cr),t=[mn.x,mn.y,mn.z],Qs(t,Zr,Kr,Qr,fn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new U,new U,new U,new U,new U,new U,new U,new U],Ei=new U,pn=new vr,Zr=new U,Kr=new U,Qr=new U,hr=new U,cr=new U,Tr=new U,Aa=new U,fn=new U,mn=new U,Rr=new U,Dp=[1,0,0,0,1,0,0,0,1];function Qs(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Rr.fromArray(e,n);let o=a.x*Math.abs(Rr.x)+a.y*Math.abs(Rr.y)+a.z*Math.abs(Rr.z),l=t.dot(Rr),h=i.dot(Rr),c=r.dot(Rr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Pt=new U,gn=new le,Up=0,zt=class extends zr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?rs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXY(t,gn.x,gn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fl(e,this.array)}},Yc=class extends zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Jc=class extends zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},gt=class extends zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ip=new vr,Ca=new U,eo=new U,ns=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ip.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(eo)),this.expandByPoint(Ca.copy(e.center).sub(eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,fi=new bt,to=new ai,ea=new U,hi=new vr,Pa=new vr,Ui=new U,vn=new U,_n=new U,ii=class Zc extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?Jc:Yc)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ye().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,i,r){return fi.makeTranslation(t,i,r),this.applyMatrix4(fi),this}scale(t,i,r){return fi.makeScale(t,i,r),this.applyMatrix4(fi),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];hi.setFromBufferAttribute(n),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,hi.min),_n.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(vn),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let r=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(hi.min,Pa.min),_n.addVectors(hi.max,Pa.max),hi.expandByPoint(vn),hi.expandByPoint(_n)):(hi.expandByPoint(Pa.min),hi.expandByPoint(Pa.max))}hi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Ui.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Ui));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ui.fromBufferAttribute(o,h),l&&(ea.fromBufferAttribute(t,h),Ui.add(ea)),a=Math.max(a,r.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new zt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let C=0;C<r.count;C++)o[C]=new U,l[C]=new U;let c=new U,d=new U,u=new U,g=new le,v=new le,_=new le,f=new U,p=new U;function E(C,I,L){h[C]=h[I]=h[L]=1,c.fromBufferAttribute(r,C),d.fromBufferAttribute(r,I),u.fromBufferAttribute(r,L),g.fromBufferAttribute(n,C),v.fromBufferAttribute(n,I),_.fromBufferAttribute(n,L),d.sub(c),u.sub(c),v.sub(g),_.sub(g);let F=1/(v.x*_.y-_.x*v.y);isFinite(F)&&(f.copy(d).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(F),p.copy(u).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(F),o[C].add(f),o[I].add(f),o[L].add(f),l[C].add(p),l[I].add(p),l[L].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,I=b.length;C<I;++C){let L=b[C],F=L.start,O=L.count;for(let G=F,k=Math.min(t.count,F+O);G<k;G+=3)E(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new U,T=new U,R=new U,m=new U;function M(C){R.fromBufferAttribute(a,C),m.copy(R);let I=o[C];S.copy(I),S.sub(R.multiplyScalar(R.dot(I))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),T.crossVectors(m,I);let L=T.dot(l[C])<0?-1:1;s.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,I=r.count;C<I;++C)h[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new zt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,g=r.count;u<g;u++)r.setXYZ(u,0,0,0);let a=new U,n=new U,s=new U,o=new U,l=new U,h=new U,c=new U,d=new U;if(t)for(let u=0,g=t.count;u<g;u+=3){let v=t.getX(u+0),_=t.getX(u+1),f=t.getX(u+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,f),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,_),h.fromBufferAttribute(r,f),o.add(c),l.add(c),h.add(c),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let u=0,g=i.count;u<g;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Ui.fromBufferAttribute(t,i),Ui.normalize(),t.setXYZ(i,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),g=0,v=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*c;for(let p=0;p<c;p++)u[v++]=h[g++]}return new zt(u,c,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Zc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],g=t(u,r);l.push(g)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let g=h[d];c.push(g.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,g=d.length;u<g;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=new U,Fp=class Kc{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t!==void 0?rs(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Jt.fromBufferAttribute(this,i),Jt.applyMatrix4(t),this.setXYZ(i,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Jt.fromBufferAttribute(this,i),Jt.applyNormalMatrix(t),this.setXYZ(i,Jt.x,Jt.y,Jt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Jt.fromBufferAttribute(this,i),Jt.transformDirection(t),this.setXYZ(i,Jt.x,Jt.y,Jt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){Qn("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new zt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Kc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qn("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):pl(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):fl(t,this.data.array)}},io=new U,Bp=new U,zp=new Ye,dr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=io.subVectors(i,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(io),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zp.getNormalMatrix(e),r=this.coplanarPoint(io).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gp=0,va=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Ua,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new dr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yi=new U,ro=new U,yn=new U,xn=new U,Qc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ro.copy(e).add(t).multiplyScalar(.5),yn.copy(t).sub(e).normalize(),xn.copy(this.origin).sub(ro);let a=e.distanceTo(t)*.5,n=-this.direction.dot(yn),s=xn.dot(this.direction),o=-xn.dot(yn),l=xn.lengthSq(),h=Math.abs(1-n*n),c,d,u,g;if(h>0)if(c=n*o-s,d=n*s-o,g=a*h,c>=0)if(d>=-g)if(d<=g){let v=1/h;c*=v,d*=v,u=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;else d<=-g?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l):d<=g?(c=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(ro).addScaledVector(yn,d),u}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,g=t.x-n.x,v=t.y-n.y,_=t.z-n.z,f=i.x-n.x,p=i.y-n.y,E=i.z-n.z,b=Math.abs(o),S=Math.abs(l),T=Math.abs(h),R,m,M,C,I,L,F,O,G,k,Y,H;if(b>=S&&b>=T?(M=o,L=c,G=g,H=f,o>=0?(R=l,m=h,C=d,I=u,F=v,O=_,k=p,Y=E):(R=h,m=l,C=u,I=d,F=_,O=v,k=E,Y=p)):S>=T?(M=l,L=d,G=v,H=p,l>=0?(R=h,m=o,C=u,I=c,F=_,O=g,k=E,Y=f):(R=o,m=h,C=c,I=u,F=g,O=_,k=f,Y=E)):(M=h,L=u,G=_,H=E,h>=0?(R=o,m=l,C=c,I=d,F=g,O=v,k=f,Y=p):(R=l,m=o,C=d,I=c,F=v,O=g,k=p,Y=f)),M===0)return null;let te=R/M,X=m/M,j=1/M,Me=C-te*L,Re=I-X*L,$=F-te*G,re=O-X*G,we=k-te*H,De=Y-X*H,Ue=we*re-De*$,se=Me*De-Re*we,$e=$*Re-re*Me;if(r){if(Ue<0||se<0||$e<0)return null}else if((Ue<0||se<0||$e<0)&&(Ue>0||se>0||$e>0))return null;let st=Ue+se+$e;if(st===0)return null;let Ae=j*(Ue*L+se*G+$e*H);return(st>0?Ae<0:Ae>0)?null:this.at(Ae/st,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dh=new bt,Ar=new Qc,Sn=new ns,Uh=new U,Mn=new U,bn=new U,En=new U,Ih=new U,Oh=new U,Fh=new U,wn=new le,Tn=new le,Rn=new le,ao=new St,An=new St,Bh=new U,Cn=new U,gi=class extends ai{constructor(e=new ii,t=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){An.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(ao.fromBufferAttribute(n[l],t),s?An.addScaledVector(ao,c):An.addScaledVector(ao.sub(i),c))}i.add(An)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sn.copy(i.boundingSphere),Sn.applyMatrix4(a),Ar.copy(e.ray).recast(e.near),!(Sn.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Sn,Uh)===null||Ar.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Dh.copy(a).invert(),Ar.copy(e.ray).applyMatrix4(Dh),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let g=0,v=d.length;g<v;g++){let _=d[g],f=n[_.materialIndex],p=Math.max(_.start,u.start),E=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let b=p,S=E;b<S;b+=3){let T=s.getX(b),R=s.getX(b+1),m=s.getX(b+2);r=Pn(this,f,e,i,l,h,c,T,R,m),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);for(let _=g,f=v;_<f;_+=3){let p=s.getX(_),E=s.getX(_+1),b=s.getX(_+2);r=Pn(this,n,e,i,l,h,c,p,E,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let g=0,v=d.length;g<v;g++){let _=d[g],f=n[_.materialIndex],p=Math.max(_.start,u.start),E=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let b=p,S=E;b<S;b+=3){let T=b,R=b+1,m=b+2;r=Pn(this,f,e,i,l,h,c,T,R,m),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let _=g,f=v;_<f;_+=3){let p=_,E=_+1,b=_+2;r=Pn(this,n,e,i,l,h,c,p,E,b),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Vp(e,t,i,r,a,n,s,o){let l;if(t.side===ti?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===pr,o),l===null)return null;Cn.copy(o),Cn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Cn);return h<i.near||h>i.far?null:{distance:h,point:Cn.clone(),object:e}}function Pn(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,Mn),e.getVertexAttribute("position",l,bn),e.getVertexAttribute("position",h,En);let c=Vp(e,t,i,r,Mn,bn,En,Bh);if(c){let d=new U;Nh.getBarycoord(Bh,Mn,bn,En,d),a&&(e.getVertexAttribute("uv",o,wn),e.getVertexAttribute("uv",l,Tn),e.getVertexAttribute("uv",h,Rn),c.uv=new le().addScaledVector(wn,d.x).addScaledVector(Tn,d.y).addScaledVector(Rn,d.z)),n&&(e.getVertexAttribute("uv1",o,wn),e.getVertexAttribute("uv1",l,Tn),e.getVertexAttribute("uv1",h,Rn),c.uv1=new le().addScaledVector(wn,d.x).addScaledVector(Tn,d.y).addScaledVector(Rn,d.z)),s&&(e.getVertexAttribute("normal",o,Ih),e.getVertexAttribute("normal",l,Oh),e.getVertexAttribute("normal",h,Fh),c.normal=new U().addScaledVector(Ih,d.x).addScaledVector(Oh,d.y).addScaledVector(Fh,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new U,materialIndex:0};Nh.getNormal(Mn,bn,En,u.normal),c.face=u,c.barycoord=d}return c}var os=class extends ni{constructor(e=null,t=1,i=1,r,a,n,s,o,l=At,h=At,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cr=new ns,Hp=new le(.5,.5),Ln=new U,ka=class{constructor(e=new dr,t=new dr,i=new dr,r=new dr,a=new dr,n=new dr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],u=a[7],g=a[8],v=a[9],_=a[10],f=a[11],p=a[12],E=a[13],b=a[14],S=a[15];if(r[0].setComponents(l-n,u-h,f-g,S-p).normalize(),r[1].setComponents(l+n,u+h,f+g,S+p).normalize(),r[2].setComponents(l+s,u+c,f+v,S+E).normalize(),r[3].setComponents(l-s,u-c,f-v,S-E).normalize(),i)r[4].setComponents(o,d,_,b).normalize(),r[5].setComponents(l-o,u-d,f-_,S-b).normalize();else if(r[4].setComponents(l-o,u-d,f-_,S-b).normalize(),t===Ri)r[5].setComponents(l+o,u+d,f+_,S+b).normalize();else if(t===Va)r[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=Hp.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ln.x=r.normal.x>0?e.max.x:e.min.x,Ln.y=r.normal.y>0?e.max.y:e.min.y,Ln.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ln)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new bt,kp=class eu{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new ka),r[a].setFromProjectionMatrix(zh,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new ka),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new eu().copy(this)}},tu=class extends ni{constructor(e=[],t=fr,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends ni{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends ni{constructor(e,t,i=zi,r,a,n,s=At,o=At,l,h=Qi,c=1){if(h!==Qi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},iu=class extends fa{constructor(e,t=zi,i=fr,r,a,n=At,s=At,o,l=Qi){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ru=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ls=class au extends ii{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],u=0,g=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(d,2));function v(_,f,p,E,b,S,T,R,m,M,C){let I=S/m,L=T/M,F=S/2,O=T/2,G=R/2,k=m+1,Y=M+1,H=0,te=0,X=new U;for(let j=0;j<Y;j++){let Me=j*L-O;for(let Re=0;Re<k;Re++){let $=Re*I-F;X[_]=$*E,X[f]=Me*b,X[p]=G,h.push(X.x,X.y,X.z),X[_]=0,X[f]=0,X[p]=R>0?1:-1,c.push(X.x,X.y,X.z),d.push(Re/m),d.push(1-j/M),H+=1}}for(let j=0;j<M;j++)for(let Me=0;Me<m;Me++){let Re=u+Me+k*j,$=u+Me+k*(j+1),re=u+(Me+1)+k*(j+1),we=u+(Me+1)+k*j;l.push(Re,$,we),l.push($,re,we),te+=6}o.addGroup(g,te,C),g+=te,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wp=class nu extends ii{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new U,c=new le;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let g=r+d/i*a;h.x=t*Math.cos(g),h.y=t*Math.sin(g),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[u]/t+1)/2,c.y=(s[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nu(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xp=class su extends ii{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],g=[],v=0,_=[],f=r/2,p=0;E(),s===!1&&(t>0&&b(!0),i>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(g,2));function E(){let S=new U,T=new U,R=0,m=(i-t)/r;for(let M=0;M<=n;M++){let C=[],I=M/n,L=I*(i-t)+t;for(let F=0;F<=a;F++){let O=F/a,G=O*l+o,k=Math.sin(G),Y=Math.cos(G);T.x=L*k,T.y=-I*r+f,T.z=L*Y,d.push(T.x,T.y,T.z),S.set(k,m,Y).normalize(),u.push(S.x,S.y,S.z),g.push(O,1-I),C.push(v++)}_.push(C)}for(let M=0;M<a;M++)for(let C=0;C<n;C++){let I=_[C][M],L=_[C+1][M],F=_[C+1][M+1],O=_[C][M+1];(t>0||C!==0)&&(c.push(I,L,O),R+=3),(i>0||C!==n-1)&&(c.push(L,F,O),R+=3)}h.addGroup(p,R,0),p+=R}function b(S){let T=v,R=new le,m=new U,M=0,C=S===!0?t:i,I=S===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,f*I,0),u.push(0,I,0),g.push(.5,.5),v++;let L=v;for(let F=0;F<=a;F++){let O=F/a*l+o,G=Math.cos(O),k=Math.sin(O);m.x=C*k,m.y=f*I,m.z=C*G,d.push(m.x,m.y,m.z),u.push(0,I,0),R.x=G*.5+.5,R.y=k*.5*I+.5,g.push(R.x,R.y),v++}for(let F=0;F<a;F++){let O=T+F,G=L+F;S===!0?c.push(G,G+1,O):c.push(G+1,G,O),M+=3}h.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new su(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(n-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new le:new U);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,r=[],a=[],n=[],s=new U,o=new bt;for(let u=0;u<=e;u++){let g=u/e;r[u]=this.getTangentAt(g,new U)}a[0]=new U,n[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let g=Math.acos(Qe(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,g))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(Qe(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let g=1;g<=e;g++)a[g].applyMatrix4(o.makeRotationAxis(r[g],u*g)),n[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_l=class extends Gi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new le){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*h-u*c+this.aX,l=d*c+u*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jp=class extends _l{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function yl(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let u=(s-n)/h-(o-n)/(h+c)+(o-s)/c,g=(o-s)/c-(l-s)/(c+d)+(l-o)/d;u*=c,g*=c,a(s,o,u,g)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Gh=new U,Vh=new U,no=new yl,so=new yl,oo=new yl,ou=class extends Gi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Vh.subVectors(r[0],r[1]).add(r[0]),l=Vh);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Gh.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Gh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(c),u),v=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),_<1e-4&&(_=v),no.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,g,v,_),so.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,g,v,_),oo.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,g,v,_)}else this.curveType==="catmullrom"&&(no.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),so.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),oo.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(no.calc(o),so.calc(o),oo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hh(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function qp(e,t){let i=1-e;return i*i*t}function $p(e,t){return 2*(1-e)*e*t}function Yp(e,t){return e*e*t}function Fa(e,t,i,r){return qp(e,t)+$p(e,i)+Yp(e,r)}function Jp(e,t){let i=1-e;return i*i*i*t}function Zp(e,t){let i=1-e;return 3*i*i*e*t}function Kp(e,t){return 3*(1-e)*e*e*t}function Qp(e,t){return e*e*e*t}function Ba(e,t,i,r,a){return Jp(e,t)+Zp(e,i)+Kp(e,r)+Qp(e,a)}var lu=class extends Gi{constructor(e=new le,t=new le,i=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new le){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ba(e,r.x,a.x,n.x,s.x),Ba(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ef=class extends Gi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Ba(e,r.x,a.x,n.x,s.x),Ba(e,r.y,a.y,n.y,s.y),Ba(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends Gi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends Gi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cu=class extends Gi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Fa(e,r.x,a.x,n.x),Fa(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends Gi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(Fa(e,r.x,a.x,n.x),Fa(e,r.y,a.y,n.y),Fa(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Hh(s,o.x,l.x,h.x,c.x),Hh(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},ts=Object.freeze({__proto__:null,ArcCurve:jp,CatmullRomCurve3:ou,CubicBezierCurve:lu,CubicBezierCurve3:ef,EllipseCurve:_l,LineCurve:hu,LineCurve3:tf,QuadraticBezierCurve:cu,QuadraticBezierCurve3:uu,SplineCurve:du}),rf=class extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ts[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new ts[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},kh=class extends rf{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new hu(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new cu(this.currentPoint.clone(),new le(e,t),new le(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new lu(this.currentPoint.clone(),new le(e,t),new le(i,r),new le(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new du(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new _l(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class extends kh{constructor(e){super(e),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new kh().fromJSON(r))}return this}};function af(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=pu(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=hf(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let u=i;u<a;u+=i){let g=e[u],v=e[u+1];g<o&&(o=g),v<l&&(l=v),g>c&&(c=g),v>d&&(d=v)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return Wa(n,s,i,o,l,h,0),s}function pu(e,t,i,r,a){let n;if(a===xf(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Wh(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Wh(s/r|0,e[s],e[s+1],n);return n&&ma(n,n.next)&&(ja(n),n=n.next),n}function Br(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(ma(i,i.next)||Et(i.prev,i,i.next)===0)){if(ja(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Wa(e,t,i,r,a,n,s){if(!e)return;!s&&n&&ff(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?sf(e,r,a,n):nf(e)){t.push(l.i,e.i,h.i),ja(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=of(Br(e),t),Wa(e,t,i,r,a,n,2)):s===2&&lf(e,t,i,r,a,n):Wa(Br(e),t,i,r,a,n,1);break}}}function nf(e){let t=e.prev,i=e,r=e.next;if(Et(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),d=Math.min(o,l,h),u=Math.max(a,n,s),g=Math.max(o,l,h),v=r.next;for(;v!==t;){if(v.x>=c&&v.x<=u&&v.y>=d&&v.y<=g&&Na(a,o,n,l,s,h,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function sf(e,t,i,r){let a=e.prev,n=e,s=e.next;if(Et(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,u=s.y,g=Math.min(o,l,h),v=Math.min(c,d,u),_=Math.max(o,l,h),f=Math.max(c,d,u),p=el(g,v,t,i,r),E=el(_,f,t,i,r),b=e.prevZ,S=e.nextZ;for(;b&&b.z>=p&&S&&S.z<=E;){if(b.x>=g&&b.x<=_&&b.y>=v&&b.y<=f&&b!==a&&b!==s&&Na(o,c,l,d,h,u,b.x,b.y)&&Et(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=g&&S.x<=_&&S.y>=v&&S.y<=f&&S!==a&&S!==s&&Na(o,c,l,d,h,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=p;){if(b.x>=g&&b.x<=_&&b.y>=v&&b.y<=f&&b!==a&&b!==s&&Na(o,c,l,d,h,u,b.x,b.y)&&Et(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=E;){if(S.x>=g&&S.x<=_&&S.y>=v&&S.y<=f&&S!==a&&S!==s&&Na(o,c,l,d,h,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function of(e,t){let i=e;do{let r=i.prev,a=i.next.next;!ma(r,a)&&mu(r,i,i.next,a)&&Xa(r,a)&&Xa(a,r)&&(t.push(r.i,i.i,a.i),ja(i),ja(i.next),i=e=a),i=i.next}while(i!==e);return Br(i)}function lf(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&vf(s,o)){let l=gu(s,o);s=Br(s,s.next),l=Br(l,l.next),Wa(s,t,i,r,a,n,0),Wa(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function hf(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=pu(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(gf(h))}a.sort(cf);for(let n=0;n<a.length;n++)i=uf(a[n],i);return i}function cf(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function uf(e,t){let i=df(e,t);if(!i)return t;let r=gu(i,e);return Br(r,r.next),Br(i,i.next)}function df(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(ma(e,i))return i;do{if(ma(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&fu(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);Xa(i,e)&&(d<c||d===c&&(i.x>s.x||i.x===s.x&&pf(s,i)))&&(s=i,c=d)}i=i.next}while(i!==o);return s}function pf(e,t){return Et(e.prev,e,t.prev)<0&&Et(t.next,e,e.next)<0}function ff(e,t,i,r){let a=e;do a.z===0&&(a.z=el(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,mf(a)}function mf(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function el(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function gf(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function fu(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Na(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&fu(e,t,i,r,a,n,s,o)}function vf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!_f(e,t)&&(Xa(e,t)&&Xa(t,e)&&yf(e,t)&&(Et(e.prev,e,t.prev)||Et(e,t.prev,t))||ma(e,t)&&Et(e.prev,e,e.next)>0&&Et(t.prev,t,t.next)>0)}function Et(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function ma(e,t){return e.x===t.x&&e.y===t.y}function mu(e,t,i,r){let a=Dn(Et(e,t,i)),n=Dn(Et(e,t,r)),s=Dn(Et(i,r,e)),o=Dn(Et(i,r,t));return!!(a!==n&&s!==o||a===0&&Nn(e,i,t)||n===0&&Nn(e,r,t)||s===0&&Nn(i,e,r)||o===0&&Nn(i,t,r))}function Nn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Dn(e){return e>0?1:e<0?-1:0}function _f(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&mu(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Xa(e,t){return Et(e.prev,e,e.next)<0?Et(e,t,e.next)>=0&&Et(e,e.prev,t)>=0:Et(e,t,e.prev)<0||Et(e,e.next,t)<0}function yf(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function gu(e,t){let i=tl(e.i,e.x,e.y),r=tl(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Wh(e,t,i,r){let a=tl(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function tl(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xf(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Sf=class{static triangulate(e,t,i=2){return af(e,t,i)}},Lr=class vu{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return vu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Xh(t),jh(r,t);let s=t.length;i.forEach(Xh);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,jh(r,i[l]);let o=Sf.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Xh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function jh(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Mf=class _u extends ii{constructor(t=new xl([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new gt(a,3)),this.setAttribute("uv",new gt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,g=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:g-.1,_=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,E=i.UVGenerator!==void 0?i.UVGenerator:bf,b,S=!1,T,R,m,M;if(p){b=p.getSpacedPoints(c),S=!0,u=!1;let ae=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,ae),R=new U,m=new U,M=new U}u||(f=0,g=0,v=0,_=0);let C=o.extractPoints(h),I=C.shape,L=C.holes;!Lr.isClockWise(I)&&(I=I.reverse());for(let ae=0,ce=L.length;ae<ce;ae++){let ne=L[ae];Lr.isClockWise(ne)&&(L[ae]=ne.reverse())}function F(ae){let ce=10000000000000001e-36,ne=ae[0];for(let Se=1;Se<=ae.length;Se++){let Te=Se%ae.length,Pe=ae[Te],Ie=Pe.x-ne.x,et=Pe.y-ne.y,tt=Ie*Ie+et*et,ut=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(ne.x),Math.abs(ne.y)),N=ce*ut*ut;if(tt<=N){ae.splice(Te,1),Se--;continue}ne=Pe}}F(I),L.forEach(F);let O=L.length,G=I;for(let ae=0;ae<O;ae++){let ce=L[ae];I=I.concat(ce)}function k(ae,ce,ne){return ce||Ve("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ce,ne)}let Y=I.length;function H(ae,ce,ne){let Se,Te,Pe,Ie=ae.x-ce.x,et=ae.y-ce.y,tt=ne.x-ae.x,ut=ne.y-ae.y,N=Ie*Ie+et*et,Bt=Ie*ut-et*tt;if(Math.abs(Bt)>Number.EPSILON){let Je=Math.sqrt(N),Ct=Math.sqrt(tt*tt+ut*ut),ue=ce.x-et/Je,ft=ce.y+Ie/Je,Ge=ne.x-ut/Ct,We=ne.y+tt/Ct,Nt=((Ge-ue)*ut-(We-ft)*tt)/(Ie*ut-et*tt);Se=ue+Ie*Nt-ae.x,Te=ft+et*Nt-ae.y;let w=Se*Se+Te*Te;if(w<=2)return new le(Se,Te);Pe=Math.sqrt(w/2)}else{let Je=!1;Ie>Number.EPSILON?tt>Number.EPSILON&&(Je=!0):Ie<-Number.EPSILON?tt<-Number.EPSILON&&(Je=!0):Math.sign(et)===Math.sign(ut)&&(Je=!0),Je?(Se=-et,Te=Ie,Pe=Math.sqrt(N)):(Se=Ie,Te=et,Pe=Math.sqrt(N/2))}return new le(Se/Pe,Te/Pe)}let te=[];for(let ae=0,ce=G.length,ne=ce-1,Se=ae+1;ae<ce;ae++,ne++,Se++)ne===ce&&(ne=0),Se===ce&&(Se=0),te[ae]=H(G[ae],G[ne],G[Se]);let X=[],j,Me=te.concat();for(let ae=0,ce=O;ae<ce;ae++){let ne=L[ae];j=[];for(let Se=0,Te=ne.length,Pe=Te-1,Ie=Se+1;Se<Te;Se++,Pe++,Ie++)Pe===Te&&(Pe=0),Ie===Te&&(Ie=0),j[Se]=H(ne[Se],ne[Pe],ne[Ie]);X.push(j),Me=Me.concat(j)}let Re;if(f===0)Re=Lr.triangulateShape(G,L);else{let ae=[],ce=[];for(let ne=0;ne<f;ne++){let Se=ne/f,Te=g*Math.cos(Se*Math.PI/2),Pe=v*Math.sin(Se*Math.PI/2)+_;for(let Ie=0,et=G.length;Ie<et;Ie++){let tt=k(G[Ie],te[Ie],Pe);se(tt.x,tt.y,-Te),Se===0&&ae.push(tt)}for(let Ie=0,et=O;Ie<et;Ie++){let tt=L[Ie];j=X[Ie];let ut=[];for(let N=0,Bt=tt.length;N<Bt;N++){let Je=k(tt[N],j[N],Pe);se(Je.x,Je.y,-Te),Se===0&&ut.push(Je)}Se===0&&ce.push(ut)}}Re=Lr.triangulateShape(ae,ce)}let $=Re.length,re=v+_;for(let ae=0;ae<Y;ae++){let ce=u?k(I[ae],Me[ae],re):I[ae];S?(m.copy(T.normals[0]).multiplyScalar(ce.x),R.copy(T.binormals[0]).multiplyScalar(ce.y),M.copy(b[0]).add(m).add(R),se(M.x,M.y,M.z)):se(ce.x,ce.y,0)}for(let ae=1;ae<=c;ae++)for(let ce=0;ce<Y;ce++){let ne=u?k(I[ce],Me[ce],re):I[ce];S?(m.copy(T.normals[ae]).multiplyScalar(ne.x),R.copy(T.binormals[ae]).multiplyScalar(ne.y),M.copy(b[ae]).add(m).add(R),se(M.x,M.y,M.z)):se(ne.x,ne.y,d/c*ae)}for(let ae=f-1;ae>=0;ae--){let ce=ae/f,ne=g*Math.cos(ce*Math.PI/2),Se=v*Math.sin(ce*Math.PI/2)+_;for(let Te=0,Pe=G.length;Te<Pe;Te++){let Ie=k(G[Te],te[Te],Se);se(Ie.x,Ie.y,d+ne)}for(let Te=0,Pe=L.length;Te<Pe;Te++){let Ie=L[Te];j=X[Te];for(let et=0,tt=Ie.length;et<tt;et++){let ut=k(Ie[et],j[et],Se);S?se(ut.x,ut.y+b[c-1].y,b[c-1].x+ne):se(ut.x,ut.y,d+ne)}}}we(),De();function we(){let ae=a.length/3;if(u){let ce=0,ne=Y*ce;for(let Se=0;Se<$;Se++){let Te=Re[Se];$e(Te[2]+ne,Te[1]+ne,Te[0]+ne)}ce=c+f*2,ne=Y*ce;for(let Se=0;Se<$;Se++){let Te=Re[Se];$e(Te[0]+ne,Te[1]+ne,Te[2]+ne)}}else{for(let ce=0;ce<$;ce++){let ne=Re[ce];$e(ne[2],ne[1],ne[0])}for(let ce=0;ce<$;ce++){let ne=Re[ce];$e(ne[0]+Y*c,ne[1]+Y*c,ne[2]+Y*c)}}r.addGroup(ae,a.length/3-ae,0)}function De(){let ae=a.length/3,ce=0;Ue(G,ce),ce+=G.length;for(let ne=0,Se=L.length;ne<Se;ne++){let Te=L[ne];Ue(Te,ce),ce+=Te.length}r.addGroup(ae,a.length/3-ae,1)}function Ue(ae,ce){let ne=ae.length;for(;--ne>=0;){let Se=ne,Te=ne-1;Te<0&&(Te=ae.length-1);for(let Pe=0,Ie=c+f*2;Pe<Ie;Pe++){let et=Y*Pe,tt=Y*(Pe+1),ut=ce+Se+et,N=ce+Te+et,Bt=ce+Te+tt,Je=ce+Se+tt;st(ut,N,Bt,Je)}}}function se(ae,ce,ne){l.push(ae),l.push(ce),l.push(ne)}function $e(ae,ce,ne){Ae(ae),Ae(ce),Ae(ne);let Se=a.length/3,Te=E.generateTopUV(r,a,Se-3,Se-2,Se-1);vt(Te[0]),vt(Te[1]),vt(Te[2])}function st(ae,ce,ne,Se){Ae(ae),Ae(ce),Ae(Se),Ae(ce),Ae(ne),Ae(Se);let Te=a.length/3,Pe=E.generateSideWallUV(r,a,Te-6,Te-3,Te-2,Te-1);vt(Pe[0]),vt(Pe[1]),vt(Pe[3]),vt(Pe[1]),vt(Pe[2]),vt(Pe[3])}function Ae(ae){a.push(l[ae*3+0]),a.push(l[ae*3+1]),a.push(l[ae*3+2])}function vt(ae){n.push(ae.x),n.push(ae.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Ef(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new ts[a.type]().fromJSON(a)),new _u(r,t.options)}},bf={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new le(n,s),new le(o,l),new le(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],u=t[a*3],g=t[a*3+1],v=t[a*3+2],_=t[n*3],f=t[n*3+1],p=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new le(s,1-l),new le(h,1-d),new le(u,1-v),new le(_,1-p)]:[new le(o,1-l),new le(c,1-d),new le(g,1-v),new le(f,1-p)]}};function Ef(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var Ya=class yu extends ii{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,u=i/l,g=[],v=[],_=[],f=[];for(let p=0;p<c;p++){let E=p*u-s;for(let b=0;b<h;b++){let S=b*d-n;v.push(S,-E,0),_.push(0,0,1),f.push(b/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let b=E+h*p,S=E+h*(p+1),T=E+1+h*(p+1),R=E+1+h*p;g.push(b,S,R),g.push(S,T,R)}this.setIndex(g),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yu(t.width,t.height,t.widthSegments,t.heightSegments)}},wf=class xu extends ii{constructor(t=new xl([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(n,3)),this.setAttribute("uv",new gt(s,2));function h(c){let d=a.length/3,u=c.extractPoints(i),g=u.shape,v=u.holes;Lr.isClockWise(g)===!1&&(g=g.reverse());for(let f=0,p=v.length;f<p;f++){let E=v[f];Lr.isClockWise(E)===!0&&(v[f]=E.reverse())}let _=Lr.triangulateShape(g,v);for(let f=0,p=v.length;f<p;f++){let E=v[f];g=g.concat(E)}for(let f=0,p=g.length;f<p;f++){let E=g[f];a.push(E.x,E.y,0),n.push(0,0,1),s.push(E.x,E.y)}for(let f=0,p=_.length;f<p;f++){let E=_[f],b=E[0]+d,S=E[1]+d,T=E[2]+d;r.push(b,S,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Tf(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new xu(r,t.curveSegments)}};function Tf(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Rf=class Su extends ii{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new U,u=new U,g=[],v=[],_=[],f=[];for(let p=0;p<=r;p++){let E=[],b=p/r,S=s+b*o,T=t*Math.cos(S),R=Math.sqrt(t*t-T*T),m=0;p===0&&s===0?m=.5/i:p===r&&l===Math.PI&&(m=-.5/i);for(let M=0;M<=i;M++){let C=M/i,I=a+C*n;d.x=-R*Math.cos(I),d.y=T,d.z=R*Math.sin(I),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(C+m,1-b),E.push(h++)}c.push(E)}for(let p=0;p<r;p++)for(let E=0;E<i;E++){let b=c[p][E+1],S=c[p][E],T=c[p+1][E],R=c[p+1][E+1];(p!==0||s>0)&&g.push(b,S,R),(p!==r-1||l<Math.PI)&&g.push(S,T,R)}this.setIndex(g),this.setAttribute("position",new gt(v,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Su(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Af=class Mu extends ii{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=new U,g=new U,v=new U;for(let _=0;_<=r;_++){let f=s+_/r*o;for(let p=0;p<=a;p++){let E=p/a*n;g.x=(t+i*Math.cos(f))*Math.cos(E),g.y=(t+i*Math.cos(f))*Math.sin(E),g.z=i*Math.sin(f),h.push(g.x,g.y,g.z),u.x=t*Math.cos(E),u.y=t*Math.sin(E),v.subVectors(g,u).normalize(),c.push(v.x,v.y,v.z),d.push(p/a),d.push(_/r)}}for(let _=1;_<=r;_++)for(let f=1;f<=a;f++){let p=(a+1)*_+f-1,E=(a+1)*(_-1)+f-1,b=(a+1)*(_-1)+f,S=(a+1)*_+f;l.push(p,E,S),l.push(E,b,S)}this.setIndex(l),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Cf=class bu extends ii{constructor(t=new uu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new U,l=new U,h=new le,c=new U,d=[],u=[],g=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(g,2));function _(){for(let b=0;b<i;b++)f(b);f(n===!1?i:0),E(),p()}function f(b){c=t.getPointAt(b/i,c);let S=s.normals[b],T=s.binormals[b];for(let R=0;R<=a;R++){let m=R/a*Math.PI*2,M=Math.sin(m),C=-Math.cos(m);l.x=C*S.x+M*T.x,l.y=C*S.y+M*T.y,l.z=C*S.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=i;b++)for(let S=1;S<=a;S++){let T=(a+1)*(b-1)+(S-1),R=(a+1)*b+(S-1),m=(a+1)*b+S,M=(a+1)*(b-1)+S;v.push(T,R,M),v.push(R,m,M)}}function E(){for(let b=0;b<=i;b++)for(let S=0;S<=a;S++)h.x=b/i,h.y=S/a,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new bu(new ts[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Pf=class extends va{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ga(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(qh(a))a.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(qh(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Zt(e){let t={};for(let i=0;i<e.length;i++){let r=ga(e[i]);for(let a in r)t[a]=r[a]}return t}function qh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Lf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Eu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:at.workingColorSpace}var Nf={clone:ga,merge:Zt},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mr=class extends va{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new St().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},If=class extends mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hs=class extends va{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cs=class extends hs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Of=class extends va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ff=class extends va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Un(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ja=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bf=class extends Ja{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case gh:a=e,s=2*t-i;break;case vh:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case gh:n=e,o=2*i-t;break;case vh:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(r-t),v=g*g,_=v*g,f=-d*_+2*d*v-d*g,p=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*g+1,E=(-1-u)*_+(1.5+u)*v+.5*g,b=u*_-u*v;for(let S=0;S!==s;++S)a[S]=f*n[h+S]+p*n[l+S]+E*n[o+S]+b*n[c+S];return a}},zf=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},Gf=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vf=class extends Ja{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let g=(i-t)/(r-t),v=1-g;for(let _=0;_!==s;++_)a[_]=n[l+_]*v+n[o+_]*g;return a}let d=s*2,u=e-1;for(let g=0;g!==s;++g){let v=n[l+g],_=n[o+g],f=u*d+g*2,p=c[f],E=c[f+1],b=e*d+g*2,S=h[b],T=h[b+1],R=kf(i,t,p,S,r);a[g]=wu(R,v,E,T,_)}return a}};function wu(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function Hf(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function kf(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=wu(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=Hf(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Un(e.settings)&&(i.settings={inTangents:ta(e.settings.inTangents,Array),outTangents:ta(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Jn:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case Is:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jn;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Is;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Un(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Un(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ve("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&ep(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Is,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,u=c+i;for(let g=0;g!==i;++g){let v=t[c+g];if(v!==t[d+g]||v!==t[u+g]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Un(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function $h(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Yh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Vi.prototype.ValueTypeName="";Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=Ko;var Za=class extends Vi{constructor(e,t,i){super(e,t,i)}};Za.prototype.ValueTypeName="bool";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=Jn;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Wf=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}};Wf.prototype.ValueTypeName="color";var Xf=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}};Xf.prototype.ValueTypeName="number";var jf=class extends Ja{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)gr.slerpFlat(a,0,n,l-s,n,l,o);return a}},Tu=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new jf(this.times,this.values,this.getValueSize(),e)}};Tu.prototype.ValueTypeName="quaternion";Tu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Vi{constructor(e,t,i){super(e,t,i)}};Ka.prototype.ValueTypeName="string";Ka.prototype.ValueBufferType=Array;Ka.prototype.DefaultInterpolation=Jn;Ka.prototype.InterpolantFactoryMethodLinear=void 0;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var qf=class extends Vi{constructor(e,t,i,r){super(e,t,i,r)}};qf.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Jh(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Jh(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Jh(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var $f=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let u=l[c],g=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new $f,Sl=class{constructor(e){this.manager=e!==void 0?e:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=new WeakMap,Jf=class extends Sl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=lo.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=ia.get(n);c===void 0&&(c=[],ia.set(n,c)),c.push({onLoad:t,onError:r})}return n}let s=Ha("img");function o(){h(),t&&t(this);let c=ia.get(this)||[];for(let d=0;d<c.length;d++){let u=c[d];u.onLoad&&u.onLoad(this)}ia.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),lo.remove(`image:${e}`);let d=ia.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(c)}ia.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),lo.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Ml=class extends Sl{constructor(e){super(e)}load(e,t,i,r){let a=new ni,n=new Jf(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},_a=class extends ai{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bl=class extends _a{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ho=new bt,Zh=new U,Kh=new U,El=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ho,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Va||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},In=new U,On=new gr,Ii=new U,Ru=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(In,On,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,On,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(In,On,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(In,On,Ii.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ur=new U,Qh=new le,ec=new le,Qt=class extends Ru{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ec),t.subVectors(ec,Qh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zf=class extends El{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=pa*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Kf=class extends _a{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new Zf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qf=class extends El{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},em=class extends _a{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Au=class extends Ru{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tm=class extends El{constructor(){super(new Au(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},im=class extends _a{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},rm=class extends _a{constructor(e,t,i=10,r=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=r}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ra=-90,aa=1,wl=class extends ai{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qt(ra,aa,e,t);r.layers=this.layers,this.add(r);let a=new Qt(ra,aa,e,t);a.layers=this.layers,this.add(a);let n=new Qt(ra,aa,e,t);n.layers=this.layers,this.add(n);let s=new Qt(ra,aa,e,t);s.layers=this.layers,this.add(s);let o=new Qt(ra,aa,e,t);o.layers=this.layers,this.add(o);let l=new Qt(ra,aa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Va)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},am=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tl="\\[\\]\\.:\\/",nm=new RegExp("["+Tl+"]","g"),Rl="[^"+Tl+"]",sm="[^"+Tl.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Rl),lm=/(WCOD+)?/.source.replace("WCOD",sm),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),um=new RegExp("^"+om+lm+hm+cm+"$"),dm=["material","materials","bones","map"],Fn=["__proto__","constructor","prototype"],pm=class{constructor(e,t,i){let r=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class oa{constructor(t,i,r){this.path=i,this.parsedPath=r||oa.parseTrackName(i),this.node=oa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new oa.Composite(t,i,r):new oa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let i=um.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);dm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=oa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fn.includes(r)||Fn.includes(i.objectIndex)||Fn.includes(a)||Fn.includes(n)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;Ve("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=pm;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1),tc=new bt,fm=class{constructor(e,t,i=0,r=1/0){this.ray=new Qc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tc),this}intersectObject(e,t=!0,i=[]){return il(e,this,i,t),i.sort(ic),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)il(e[r],this,i,t);return i.sort(ic),i}};function ic(e,t){return e.distance-t.distance}function il(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)il(n[s],t,i,!0)}}var Uy=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};function rc(e,t,i,r){let a=mm(r);switch(i){case Fc:return e*t;case zc:return e*t/a.components*a.byteLength;case hl:return e*t/a.components*a.byteLength;case Or:return e*t*2/a.components*a.byteLength;case cl:return e*t*2/a.components*a.byteLength;case Bc:return e*t*3/a.components*a.byteLength;case Bi:return e*t*4/a.components*a.byteLength;case ul:return e*t*4/a.components*a.byteLength;case Hn:case kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wn:case Xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bo:case wo:return Math.max(e,16)*Math.max(t,8)/4;case Mo:case Eo:return Math.max(e,8)*Math.max(t,8)/2;case To:case Ro:case Co:case Po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ao:case $n:case Lo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case jo:case qo:case $o:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Yo:case Jo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Yn:case Zo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function mm(e){switch(e){case ci:case Dc:return{byteLength:1,components:1};case Ga:case Uc:case Pi:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case zi:case sl:case wi:return{byteLength:4,components:1};case Ic:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cu(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function gm(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,u=c.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,c,d),l.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,l),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let g=0;for(let v=1;v<u.length;v++){let _=u[g],f=u[v];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++g,u[g]=f)}u.length=g+1;for(let v=0,_=u.length;v<_;v++){let f=u[v];e.bufferSubData(c,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:s,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,mg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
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
}`,bv=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,kv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,$v=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:vm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:xm,alphatest_fragment:Sm,alphatest_pars_fragment:Mm,aomap_fragment:bm,aomap_pars_fragment:Em,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Rm,beginnormal_vertex:Am,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Im,color_fragment:Om,color_pars_fragment:Fm,color_pars_vertex:Bm,color_vertex:zm,common:Gm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:km,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:jm,colorspace_pars_fragment:qm,envmap_fragment:$m,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Jm,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:lg,envmap_vertex:Km,fog_vertex:Qm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ig,gradientmap_pars_fragment:rg,lightmap_pars_fragment:ag,lights_lambert_fragment:ng,lights_lambert_pars_fragment:sg,lights_pars_begin:og,lights_toon_fragment:hg,lights_toon_pars_fragment:cg,lights_phong_fragment:ug,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:fg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:vg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:Mg,map_fragment:bg,map_pars_fragment:Eg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Dg,normal_fragment_begin:Ug,normal_fragment_maps:Ig,normal_pars_fragment:Og,normal_pars_vertex:Fg,normal_vertex:Bg,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:kg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:jg,project_vertex:qg,dithering_fragment:$g,dithering_pars_fragment:Yg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:iv,skinning_pars_vertex:rv,skinning_vertex:av,skinnormal_vertex:nv,specularmap_fragment:sv,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:hv,transmission_fragment:cv,transmission_pars_fragment:uv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:fv,worldpos_vertex:mv,background_vert:gv,background_frag:vv,backgroundCube_vert:_v,backgroundCube_frag:yv,cube_vert:xv,cube_frag:Sv,depth_vert:Mv,depth_frag:bv,distance_vert:Ev,distance_frag:wv,equirect_vert:Tv,equirect_frag:Rv,linedashed_vert:Av,linedashed_frag:Cv,meshbasic_vert:Pv,meshbasic_frag:Lv,meshlambert_vert:Nv,meshlambert_frag:Dv,meshmatcap_vert:Uv,meshmatcap_frag:Iv,meshnormal_vert:Ov,meshnormal_frag:Fv,meshphong_vert:Bv,meshphong_frag:zv,meshphysical_vert:Gv,meshphysical_frag:Vv,meshtoon_vert:Hv,meshtoon_frag:kv,points_vert:Wv,points_frag:Xv,shadow_vert:jv,shadow_frag:qv,sprite_vert:$v,sprite_frag:Yv},Al=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),a=new mr({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:ha});a.uniforms.tEquirect.value=t;let n=new gi(r,a),s=t.minFilter;return t.minFilter===Ir&&(t.minFilter=ei),new wl(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Pu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wl(1,10,null),this._boxMesh=new gi(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===fr||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ac(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function is(e,t,i){return new Al(e,{minFilter:Ir,generateMipmaps:t,type:Pi,colorSpace:Zn,depthBuffer:i})}function ya(e,t,i){return new mr({name:e,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:i,side:ti,blending:ha,depthTest:!1,depthWrite:!1})}function ac(e){return ya(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nc(e){return ya(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jv=256,sc=256,Zv=512,Kv=class{constructor(e){this._cubeMapGenerator=new Pu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(es(6/a),16),Jv),s=Math.min(2*n,sc),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=is(n,!1,!1),i.texture.minFilter=ei);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qv());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===fr||e.mapping===Dr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(es(i),sc),Zv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=is(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qv(){return ya("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ge={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Fi={basic:{uniforms:Zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Zt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Zt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Zt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Zt([ge.points,ge.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Zt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Zt([ge.common,ge.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Zt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Zt([ge.sprite,ge.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Zt([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Zt([ge.lights,ge.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Fi.physical={uniforms:Zt([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Bn={r:0,b:0,g:0},e0=new bt,Lu=new Ye;Lu.set(-1,0,0,0,1,0,0,0,1);function t0(e,t,i,r,a,n){let s=new Xe(0),o=a===!0?0:1,l,h,c=null,d=0,u=null,g=new WeakMap,v=null;function _(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){let m=R.mapping;(m===fr||m===Dr||m===Gn||m===Vn)&&T.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=f(T):R=t.get(R)}return R}function f(T){let R=T.background,m=g.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(T,m));let M=T.backgroundBlurriness;if(m.texture!==R||m.version!==R.pmremVersion||m.blurriness!==M){let C=R.image;if(!(C&&(R.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new Kv(e)),m.renderTarget=v.fromTexture(R,M,m.renderTarget),m.texture!==R&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),R.addEventListener("dispose",m.onTextureDispose),m.texture=R),m.version=R.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function p(T){let R=!1,m=_(T);m===null?b(s,o):m&&m.isColor&&(b(m,1),R=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,n):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(T,R){let m=_(R);m&&m.isCubeTexture?(h===void 0&&(h=new gi(new ls(1,1,1),new mr({name:"BackgroundCubeMaterial",uniforms:ga(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(R.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Lu),h.material.toneMapped=at.getTransfer(m.colorSpace)!==mt,(c!==m||d!==m.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new gi(new Ya(2,2),new mr({name:"BackgroundMaterial",uniforms:ga(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=at.getTransfer(m.colorSpace)!==mt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||d!==m.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,R){T.getRGB(Bn,Eu(e)),i.buffers.color.setClear(Bn.r,Bn.g,Bn.b,R,n)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return s},setClearColor:function(T,R=1){s.set(T),o=R,b(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(s,o)},render:p,addToRenderList:E,dispose:S}}function i0(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(L,F,O,G,k){let Y=!1,H=d(L,G,O,F);n!==H&&(n=H,h(n.object)),Y=g(L,G,O,k),Y&&v(L,G,O,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Y||s)&&(s=!1,S(L,F,O,G),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function h(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function d(L,F,O,G){let k=G.wireframe===!0,Y=r[F.id];Y===void 0&&(Y={},r[F.id]=Y);let H=L.isInstancedMesh===!0?L.id:0,te=Y[H];te===void 0&&(te={},Y[H]=te);let X=te[O.id];X===void 0&&(X={},te[O.id]=X);let j=X[k];return j===void 0&&(j=u(l()),X[k]=j),j}function u(L){let F=[],O=[],G=[];for(let k=0;k<i;k++)F[k]=0,O[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:G,object:L,attributes:{},index:null}}function g(L,F,O,G){let k=n.attributes,Y=F.attributes,H=0,te=O.getAttributes();for(let X in te)if(te[X].location>=0){let j=k[X],Me=Y[X];if(Me===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),j===void 0||j.attribute!==Me||Me&&j.data!==Me.data)return!0;H++}return n.attributesNum!==H||n.index!==G}function v(L,F,O,G){let k={},Y=F.attributes,H=0,te=O.getAttributes();for(let X in te)if(te[X].location>=0){let j=Y[X];j===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let Me={};Me.attribute=j,j&&j.data&&(Me.data=j.data),k[X]=Me,H++}n.attributes=k,n.attributesNum=H,n.index=G}function _(){let L=n.newAttributes;for(let F=0,O=L.length;F<O;F++)L[F]=0}function f(L){p(L,0)}function p(L,F){let O=n.newAttributes,G=n.enabledAttributes,k=n.attributeDivisors;O[L]=1,G[L]===0&&(e.enableVertexAttribArray(L),G[L]=1),k[L]!==F&&(e.vertexAttribDivisor(L,F),k[L]=F)}function E(){let L=n.newAttributes,F=n.enabledAttributes;for(let O=0,G=F.length;O<G;O++)F[O]!==L[O]&&(e.disableVertexAttribArray(O),F[O]=0)}function b(L,F,O,G,k,Y,H){H===!0?e.vertexAttribIPointer(L,F,O,k,Y):e.vertexAttribPointer(L,F,O,G,k,Y)}function S(L,F,O,G){_();let k=G.attributes,Y=O.getAttributes(),H=F.defaultAttributeValues;for(let te in Y){let X=Y[te];if(X.location>=0){let j=k[te];if(j===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let Me=j.normalized,Re=j.itemSize,$=t.get(j);if($===void 0)continue;let re=$.buffer,we=$.type,De=$.bytesPerElement,Ue=we===e.INT||we===e.UNSIGNED_INT||j.gpuType===sl;if(j.isInterleavedBufferAttribute){let se=j.data,$e=se.isInterleavedBuffer===!0?se.stride:se.itemSize,st=j.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ae=0;Ae<X.locationSize;Ae++)p(X.location+Ae,se.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ae=0;Ae<X.locationSize;Ae++)f(X.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ae=0;Ae<X.locationSize;Ae++)b(X.location+Ae,Re/X.locationSize,we,Me,$e*De,(st+Re/X.locationSize*Ae)*De,Ue)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)p(X.location+se,j.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<X.locationSize;se++)f(X.location+se);e.bindBuffer(e.ARRAY_BUFFER,re);for(let se=0;se<X.locationSize;se++)b(X.location+se,Re/X.locationSize,we,Me,Re*De,Re/X.locationSize*se*De,Ue)}}else if(H!==void 0){let Me=H[te];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(X.location,Me);break;case 3:e.vertexAttrib3fv(X.location,Me);break;case 4:e.vertexAttrib4fv(X.location,Me);break;default:e.vertexAttrib1fv(X.location,Me)}}}}E()}function T(){C();for(let L in r){let F=r[L];for(let O in F){let G=F[O];for(let k in G){let Y=G[k];for(let H in Y)c(Y[H].object),delete Y[H];delete G[k]}}delete r[L]}}function R(L){if(r[L.id]===void 0)return;let F=r[L.id];for(let O in F){let G=F[O];for(let k in G){let Y=G[k];for(let H in Y)c(Y[H].object),delete Y[H];delete G[k]}}delete r[L.id]}function m(L){for(let F in r){let O=r[F];for(let G in O){let k=O[G];if(k[L.id]===void 0)continue;let Y=k[L.id];for(let H in Y)c(Y[H].object),delete Y[H];delete k[L.id]}}}function M(L){for(let F in r){let O=r[F],G=L.isInstancedMesh===!0?L.id:0,k=O[G];if(k!==void 0){for(let Y in k){let H=k[Y];for(let te in H)c(H[te].object),delete H[te];delete k[Y]}delete O[G],Object.keys(O).length===0&&delete r[F]}}}function C(){I(),s=!0,n!==a&&(n=a,h(n.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:f,disableUnusedAttributes:E}}function r0(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function a0(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(m){return!(m!==Bi&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ci&&m!==wi&&!M&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(He("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,maxSamples:T,samples:R}}function n0(e){let t=this,i=null,r=0,a=!1,n=!1,s=new dr,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||r!==0||a;return a=u,r=d.length,g},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,g){let v=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,p=e.get(d);if(!a||v===null||v.length===0||n&&!f)n?c(null):h();else{let E=n?0:r,b=E*4,S=p.clippingState||null;l.value=S,S=c(v,u,b,g);for(let T=0;T!==b;++T)S[T]=i[T];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,g,v){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,v!==!0||f===null){let p=g+_*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<p)&&(f=new Float32Array(p));for(let b=0,S=g;b!==_;++b,S+=4)s.copy(d[b]).applyMatrix4(E,o),s.normal.toArray(f,S),f[S+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var oc=256,s0=3,o0=20,Nu=256,Du=16,l0=3,h0=new U,c0=new Xe,qa=class Uu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=h0}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(c0));let f=new wl(r,a,c);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=v,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(oc,es(t))}_fromTexture(t,i){t.mapping===fr||t.mapping===Dr?this._setSize(t.image.length===0?oc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=is(t,!1,!1),r=Math.log2(t)-s0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=is(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u0(),this._integrationMaterial=d0());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Du);for(let s=0;s<=r;s++){let o=Uu.lodToRoughness(s,r);if(s>r-l0)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Nu*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=p0());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function u0(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function d0(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Du}},`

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
	`)}function p0(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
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
	`)}function f0(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,g=!1){return u==null?null:g?s(u):n(u)}function n(u){if(u&&u.isTexture){let g=u.mapping;if(g===Gn||g===Vn)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Al(v.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,v=g===Gn||g===Vn,_=g===fr||g===Dr;if(v||_){let f=i.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return r===null&&(r=new qa(e)),f=v?r.fromEquirectangular(u,f):r.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),f.texture;if(f!==void 0)return f.texture;{let E=u.image;return v&&E&&E.height>0||_&&E&&l(E)?(r===null&&(r=new qa(e)),f=v?r.fromEquirectangular(u):r.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),u.addEventListener("dispose",c),f.texture):null}}}return u}function o(u,g){return g===Gn?u.mapping=fr:g===Vn&&(u.mapping=Dr),u}function l(u){let g=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&g++;return g===v}function h(u){let g=u.target;g.removeEventListener("dispose",h);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function c(u){let g=u.target;g.removeEventListener("dispose",c);let v=i.get(g);v!==void 0&&(i.delete(g),v.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function m0(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Ai("WebGLRenderer: "+r+" extension not supported."),a}}}function g0(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(v=>delete a[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let f in v.attributes)t.remove(v.attributes[f]);v.removeEventListener("dispose",o),delete a[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function c(v){let _=v.attributes;for(let f in _)t.update(_[f],e.ARRAY_BUFFER)}function d(v){let _=v.index,f=v.attributes.position,p=0;if(f===void 0)return;let E=_!==null?_.count:f.count-1,b=f.count>=65535?Jc:Yc,S=new b(Math.ceil(E/3)*6,1),T=S.array;if(_!==null){let m=_.array;p=_.version;for(let M=0,C=0;M<E;M+=3){let I=m[M+0],L=m[M+1],F=m[M+2];T[C++]=I,T[C++]=L,T[C++]=L,T[C++]=F,T[C++]=F,T[C++]=I}}else{p=f.version;for(let m=0,M=0;m<E;m+=3){let C=m+0,I=m+1,L=m+2;T[M++]=C,T[M++]=I,T[M++]=I,T[M++]=L,T[M++]=L,T[M++]=C}}S.version=p;let R=n.get(v);R&&t.remove(R),n.set(v,S)}function u(v){let _=n.get(v);if(_){let f=v.index;f!==null&&_.version<f.version&&d(v)}else d(v);return n.get(v)}function g(){for(let v in a){let _=a[v].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:g}}function v0(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function h(d,u,g){g!==0&&(e.drawElementsInstanced(r,u,n,d*s,g),i.update(u,r,g))}function c(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,g);let v=0;for(let _=0;_<g;_++)v+=u[_];i.update(v,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function _0(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ve("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function y0(e,t,i){let r=new WeakMap,a=new St;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==d){let g=function(){M.dispose(),r.delete(o),o.removeEventListener("dispose",g)};u!==void 0&&u.texture.dispose();let v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;v===!0&&(S=1),_===!0&&(S=2),f===!0&&(S=3);let T=o.attributes.position.count*S,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let m=new Float32Array(T*R*4*d),M=new Wc(m,T,R,d);M.type=wi,M.needsUpdate=!0;let C=S*4;for(let I=0;I<d;I++){let L=p[I],F=E[I],O=b[I],G=T*R*4*I;for(let k=0;k<L.count;k++){let Y=k*C;v===!0&&(a.fromBufferAttribute(L,k),m[G+Y+0]=a.x,m[G+Y+1]=a.y,m[G+Y+2]=a.z,m[G+Y+3]=0),_===!0&&(a.fromBufferAttribute(F,k),m[G+Y+4]=a.x,m[G+Y+5]=a.y,m[G+Y+6]=a.z,m[G+Y+7]=0),f===!0&&(a.fromBufferAttribute(O,k),m[G+Y+8]=a.x,m[G+Y+9]=a.y,m[G+Y+10]=a.z,m[G+Y+11]=O.itemSize===4?a.w:1)}}u={count:d,texture:M,size:new le(T,R)},r.set(o,u),o.addEventListener("dispose",g)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let g=0;for(let _=0;_<h.length;_++)g+=h[_];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function x0(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;n.get(g)!==c&&(g.update(),n.set(g,c))}return u}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}var S0={[Ac]:"LINEAR_TONE_MAPPING",[Cc]:"REINHARD_TONE_MAPPING",[Pc]:"CINEON_TONE_MAPPING",[al]:"ACES_FILMIC_TONE_MAPPING",[nl]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function M0(e,t,i,r,a,n){let s=new Ci(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new ii;c.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new If({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new gi(c,d),g=new Au(-1,1,1,-1,0,1),v=null,_=null,f=!1,p,E=null,b=[],S=!1,T=performance.now();this.setSize=function(R,m){s.setSize(R,m),o!==null&&o.setSize(R,m),l!==null&&l.setSize(R,m);for(let M=0;M<b.length;M++){let C=b[M];C.setSize&&C.setSize(R,m)}},this.setEffects=function(R){b=R,S=b.length>0&&b[0].isRenderPass===!0;let m=s.width,M=s.height;b.length>0&&o===null&&(o=new Ci(m,M,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(m,M,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let C=a===!0&&b.some(I=>I.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&h===null&&(h=new fa(m,M),n===!0&&(h.format=Ji,h.type=ua)),s.dispose(),s.depthTexture=C?h:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let I=0;I<b.length;I++){let L=b[I];L.setSize&&L.setSize(m,M),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(R,m){if(f||R.toneMapping===Zi&&b.length===0)return!1;if(E=m,m!==null){let M=m.width,C=m.height;(s.width!==M||s.height!==C)&&this.setSize(M,C)}return S===!1&&R.setRenderTarget(s),p=R.toneMapping,R.toneMapping=Zi,!0},this.hasRenderPass=function(){return S},this.end=function(R){R.toneMapping=p,f=!0;let m=performance.now(),M=(m-T)/1e3;T=m;let C=s,I=o;for(let L=0;L<b.length;L++){let F=b[L];F.enabled!==!1&&(F.render(R,I,C,M),F.needsSwap!==!1&&(C=I,I=I===o?l:o))}if(v!==R.outputColorSpace||_!==R.toneMapping){v=R.outputColorSpace,_=R.toneMapping,d.defines={},at.getTransfer(v)===mt&&(d.defines.SRGB_TRANSFER="");let L=S0[_];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,R.setRenderTarget(E),R.render(u,g),E=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var Iu=new ni,Ou=new fa(1,1),Fu=new iu(1),Bu=new Wc,zu=new wp,Gu=new tu,lc=[],hc=[],cc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function xa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=lc[a];if(n===void 0&&(n=new Float32Array(a),lc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Dt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Ut(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ds(e,t){let i=hc[t];i===void 0&&(i=new Int32Array(t),hc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function b0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function E0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Dt(i,t))return;e.uniform2fv(this.addr,t),Ut(i,t)}}function w0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Dt(i,t))return;e.uniform3fv(this.addr,t),Ut(i,t)}}function T0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Dt(i,t))return;e.uniform4fv(this.addr,t),Ut(i,t)}}function R0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Dt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(i,t)}else{if(Dt(i,r))return;dc.set(r),e.uniformMatrix2fv(this.addr,!1,dc),Ut(i,r)}}function A0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Dt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(i,t)}else{if(Dt(i,r))return;uc.set(r),e.uniformMatrix3fv(this.addr,!1,uc),Ut(i,r)}}function C0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Dt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(i,t)}else{if(Dt(i,r))return;cc.set(r),e.uniformMatrix4fv(this.addr,!1,cc),Ut(i,r)}}function P0(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function L0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Dt(i,t))return;e.uniform2iv(this.addr,t),Ut(i,t)}}function N0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Dt(i,t))return;e.uniform3iv(this.addr,t),Ut(i,t)}}function D0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Dt(i,t))return;e.uniform4iv(this.addr,t),Ut(i,t)}}function U0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function I0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Dt(i,t))return;e.uniform2uiv(this.addr,t),Ut(i,t)}}function O0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Dt(i,t))return;e.uniform3uiv(this.addr,t),Ut(i,t)}}function F0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Dt(i,t))return;e.uniform4uiv(this.addr,t),Ut(i,t)}}function ps(e){return e.version===0&&(e.compareFunction=Hc,e.needsUpdate=!0),e}function B0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=ps(Ou):n=Iu,i.setTexture2D(t||n,a)}function z0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||zu,a)}function G0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=ps(Fu):n=Gu,i.setTextureCube(t||n,a)}function V0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Bu,a)}function H0(e){switch(e){case 5126:return b0;case 35664:return E0;case 35665:return w0;case 35666:return T0;case 35674:return R0;case 35675:return A0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return N0;case 35669:case 35673:return D0;case 5125:return U0;case 36294:return I0;case 36295:return O0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}}function k0(e,t){e.uniform1fv(this.addr,t)}function W0(e,t){let i=xa(t,this.size,2);e.uniform2fv(this.addr,i)}function X0(e,t){let i=xa(t,this.size,3);e.uniform3fv(this.addr,i)}function j0(e,t){let i=xa(t,this.size,4);e.uniform4fv(this.addr,i)}function q0(e,t){let i=xa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function $0(e,t){let i=xa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Y0(e,t){let i=xa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function J0(e,t){e.uniform1iv(this.addr,t)}function Z0(e,t){e.uniform2iv(this.addr,t)}function K0(e,t){e.uniform3iv(this.addr,t)}function Q0(e,t){e.uniform4iv(this.addr,t)}function e_(e,t){e.uniform1uiv(this.addr,t)}function t_(e,t){e.uniform2uiv(this.addr,t)}function i_(e,t){e.uniform3uiv(this.addr,t)}function r_(e,t){e.uniform4uiv(this.addr,t)}function a_(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=ps(Ou):s=Iu;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function n_(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||zu,n[s])}function s_(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=ps(Fu):s=Gu;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function o_(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Dt(r,n)||(e.uniform1iv(this.addr,n),Ut(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Bu,n[s])}function l_(e){switch(e){case 5126:return k0;case 35664:return W0;case 35665:return X0;case 35666:return j0;case 35674:return q0;case 35675:return $0;case 35676:return Y0;case 5124:case 35670:return J0;case 35667:case 35671:return Z0;case 35668:case 35672:return K0;case 35669:case 35673:return Q0;case 5125:return e_;case 36294:return t_;case 36295:return i_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return o_}}var h_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=H0(t.type)}},c_=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},u_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},co=/(\w+)(\])?(\[|\.)?/g;function pc(e,t){e.seq.push(t),e.map[t.id]=t}function d_(e,t,i){let r=e.name,a=r.length;for(co.lastIndex=0;;){let n=co.exec(r),s=co.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){pc(i,h===void 0?new h_(o,e,t):new c_(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new u_(o),pc(i,c)),i=c}}}var qn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);d_(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function fc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var p_=37297,f_=0;function m_(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var mc=new Ye;function g_(e){at._getMatrix(mc,at.workingColorSpace,e);let t=`mat3( ${mc.elements.map(i=>i.toFixed(4))} )`;switch(at.getTransfer(e)){case Kn:return[t,"LinearTransferOETF"];case mt:return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function gc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+m_(e.getShaderSource(t),s)}else return a}function v_(e,t){let i=g_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[Ac]:"Linear",[Cc]:"Reinhard",[Pc]:"Cineon",[al]:"ACESFilmic",[nl]:"AgX",[$a]:"Neutral",[Lc]:"Custom"};function y_(e,t){let i=__[t];return i===void 0?(He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var zn=new U;function x_(){at.getLuminanceCoefficients(zn);let e=zn.x.toFixed(4),t=zn.y.toFixed(4),i=zn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function M_(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function b_(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Da(e){return e!==""}function vc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _c(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(e){return e.replace(E_,w_)}function w_(e,t){let i=Ke[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rl(i)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(e){return e.replace(T_,R_)}function R_(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function xc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var A_={[Nr]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function C_(e){return A_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P_={[Dr]:"ENVMAP_MODE_REFRACTION"};function L_(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":P_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N_={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function D_(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":N_[e.combine]||"ENVMAP_BLENDING_NONE"}function U_(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=C_(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=L_(i),d=D_(i),u=S_(i),g=M_(n),v=a.createProgram(),_,f,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Da).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Da).join(`
`),f.length>0&&(f+=`
`)):(_=[xc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),f=[xc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zi?"#define TONE_MAPPING":"",i.toneMapping!==Zi?Ke.tonemapping_pars_fragment:"",i.toneMapping!==Zi?y_("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,v_("linearToOutputTexel",i.outputColorSpace),x_(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Da).join(`
`)),s=rl(s),s=vc(s,i),s=_c(s,i),o=rl(o),o=vc(o,i),o=_c(o,i),s=yc(s),o=yc(o),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",i.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=p+_+s,b=p+f+o,S=fc(a,a.VERTEX_SHADER,E),T=fc(a,a.FRAGMENT_SHADER,b);a.attachShader(v,S),a.attachShader(v,T),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function R(I){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(v)||"",F=a.getShaderInfoLog(S)||"",O=a.getShaderInfoLog(T)||"",G=L.trim(),k=F.trim(),Y=O.trim(),H=!0,te=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,S,T);else{let X=gc(a,S,"vertex"),j=gc(a,T,"fragment");Ve("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+X+`
`+j)}else G!==""?He("WebGLProgram: Program Info Log:",G):(k===""||Y==="")&&(te=!1);te&&(I.diagnostics={runnable:H,programLog:G,vertexShader:{log:k,prefix:_},fragmentShader:{log:Y,prefix:f}})}a.deleteShader(S),a.deleteShader(T),m=new qn(a,v),M=b_(a,v)}let m;this.getUniforms=function(){return m===void 0&&R(this),m};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(v,p_)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=T,this}var I_=0,O_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new F_(e),t.set(e,i)),i}},F_=class{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}};function B_(e){return e===Or||e===$n||e===Yn}function z_(e,t,i,r,a,n){let s=new gl,o=new O_,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,M,C,I,L,F){let O=I.fog,G=L.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||k,Y),te=u[m.type],X=r.precision;m.precision!==null&&(X=r.getMaxPrecision(m.precision),X!==m.precision&&He("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=j!==void 0?j.length:0,Re=0;G.morphAttributes.position!==void 0&&(Re=1),G.morphAttributes.normal!==void 0&&(Re=2),G.morphAttributes.color!==void 0&&(Re=3);let $,re,we,De;if(te){let xe=Fi[te];$=xe.vertexShader,re=xe.fragmentShader}else{$=m.vertexShader,re=m.fragmentShader;let xe=o.getVertexShaderStage(m),ot=o.getFragmentShaderStage(m);o.update(m,xe,ot),we=xe.id,De=ot.id}let Ue=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),$e=L.isInstancedMesh===!0,st=L.isBatchedMesh===!0,Ae=!!m.map,vt=!!m.matcap,ae=!!H,ce=ae&&H.isPMREMTexture===!0,ne=!!m.aoMap,Se=!!m.lightMap,Te=!!m.bumpMap&&m.wireframe===!1,Pe=!!m.normalMap,Ie=!!m.displacementMap,et=!!m.emissiveMap,tt=!!m.metalnessMap,ut=!!m.roughnessMap,N=m.anisotropy>0,Bt=m.clearcoat>0,Je=m.diffuseRoughness>0,Ct=m.dispersion>0,ue=m.retroreflectivity>0,ft=m.iridescence>0,Ge=m.sheen>0,We=m.transmission>0,Nt=N&&!!m.anisotropyMap,w=Bt&&!!m.clearcoatMap,y=Bt&&!!m.clearcoatNormalMap,z=Bt&&!!m.clearcoatRoughnessMap,Q=Je&&!!m.diffuseRoughnessMap,q=ft&&!!m.iridescenceMap,pe=ft&&!!m.iridescenceThicknessMap,de=Ge&&!!m.sheenColorMap,D=Ge&&!!m.sheenRoughnessMap,ee=!!m.specularMap,ye=!!m.specularColorMap,Oe=!!m.specularIntensityMap,A=We&&!!m.transmissionMap,ie=We&&!!m.thicknessMap,Z=!!m.gradientMap,he=!!m.alphaMap,be=m.alphaTest>0,_e=!!m.alphaHash,K=!!m.extensions,Fe=Zi;m.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let it=ce?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Be={shaderID:te,shaderType:m.type,shaderName:m.name,vertexShader:$,fragmentShader:re,defines:m.defines,customVertexShaderID:we,customFragmentShaderID:De,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:st,batchingColor:st&&L._colorsTexture!==null,instancing:$e,instancingColor:$e&&L.instanceColor!==null,instancingMorph:$e&&L.morphTexture!==null,outputColorSpace:Ue===null?e.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ae,matcap:vt,envMap:ae,envMapMode:ae&&H.mapping,envMapPMREM:ce,envMapMaxLod:ce?it.length-1:null,envMapSize:ce?it[0].width:null,aoMap:ne,lightMap:Se,bumpMap:Te,normalMap:Pe,displacementMap:Ie,emissiveMap:et,normalMapObjectSpace:Pe&&m.normalMapType===Wd,normalMapTangentSpace:Pe&&m.normalMapType===Qo,packedNormalMap:Pe&&m.normalMapType===Qo&&B_(m.normalMap.format),metalnessMap:tt,roughnessMap:ut,anisotropy:N,anisotropyMap:Nt,clearcoat:Bt,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:Je,diffuseRoughnessMap:Q,dispersion:Ct,retroreflection:ue,iridescence:ft,iridescenceMap:q,iridescenceThicknessMap:pe,sheen:Ge,sheenColorMap:de,sheenRoughnessMap:D,specularMap:ee,specularColorMap:ye,specularIntensityMap:Oe,transmission:We,transmissionMap:A,thicknessMap:ie,gradientMap:Z,opaque:m.transparent===!1&&m.blending===Ua&&m.alphaToCoverage===!1,alphaMap:he,alphaTest:be,alphaHash:_e,combine:m.combine,mapUv:Ae&&g(m.map.channel),aoMapUv:ne&&g(m.aoMap.channel),lightMapUv:Se&&g(m.lightMap.channel),bumpMapUv:Te&&g(m.bumpMap.channel),normalMapUv:Pe&&g(m.normalMap.channel),displacementMapUv:Ie&&g(m.displacementMap.channel),emissiveMapUv:et&&g(m.emissiveMap.channel),metalnessMapUv:tt&&g(m.metalnessMap.channel),roughnessMapUv:ut&&g(m.roughnessMap.channel),anisotropyMapUv:Nt&&g(m.anisotropyMap.channel),clearcoatMapUv:w&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:q&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:de&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:D&&g(m.sheenRoughnessMap.channel),specularMapUv:ee&&g(m.specularMap.channel),specularColorMapUv:ye&&g(m.specularColorMap.channel),specularIntensityMapUv:Oe&&g(m.specularIntensityMap.channel),transmissionMapUv:A&&g(m.transmissionMap.channel),thicknessMapUv:ie&&g(m.thicknessMap.channel),alphaMapUv:he&&g(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Pe||N),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Ae||he),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&Pe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Re,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ae&&m.map.isVideoTexture===!0&&at.getTransfer(m.map.colorSpace)===mt,decodeVideoTextureEmissive:et&&m.emissiveMap.isVideoTexture===!0&&at.getTransfer(m.emissiveMap.colorSpace)===mt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===ri,flipSided:m.side===ti,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:K&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&m.extensions.multiDraw===!0||st)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function _(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)M.push(C),M.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(f(M,m),p(M,m)),M.push(m.customProgramCacheKey),M.join()}function f(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function p(m,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function E(m){let M=u[m.type],C;if(M){let I=Fi[M];C=Nf.clone(I.uniforms)}else C=m.uniforms;return C}function b(m,M){let C=c.get(M);return C!==void 0?++C.usedTimes:(C=new U_(e,M,m,a),h.push(C),c.set(M,C)),C}function S(m){if(--m.usedTimes===0){let M=h.indexOf(m);h[M]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function R(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:E,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:R}}function G_(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function V_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Sc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Mc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,v,_,f,p){let E=e[t];return E===void 0?(E={id:u.id,object:u,geometry:g,material:v,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:p},e[t]=E):(E.id=u.id,E.object=u,E.geometry=g,E.material=v,E.materialVariant=s(u),E.groupOrder=_,E.renderOrder=u.renderOrder,E.z=f,E.group=p),t++,E}function l(u,g,v,_,f,p,E){E.reversedDepth===!0&&(f=-f);let b=o(u,g,v,_,f,p);v.transmission>0?r.push(b):v.transparent===!0?a.push(b):i.push(b)}function h(u,g,v,_,f,p){let E=o(u,g,v,_,f,p);v.transmission>0?r.unshift(E):v.transparent===!0?a.unshift(E):i.unshift(E)}function c(u,g){i.length>1&&i.sort(u||V_),r.length>1&&r.sort(g||Sc),a.length>1&&a.sort(g||Sc)}function d(){for(let u=t,g=e.length;u<g;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function H_(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Mc,e.set(r,[s])):a>=n.length?(s=new Mc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function k_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new U,color:new Xe};break;case"SpotLight":i={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":i={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=i,i}}}function W_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var X_=0;function j_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function q_(e){let t=new k_,i=W_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new U,n=new bt,s=new bt;function o(h){let c=0,d=0,u=0,g=0,v=0,_=0,f=0,p=0,E=0,b=0,S=0,T=0,R=0,m=0,M=0,C=0;h.sort(j_);for(let L=0,F=h.length;L<F;L++){let O=h[L],G=O.color,k=O.intensity,Y=O.distance,H=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Or?H=O.shadow.map.texture:H=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)c+=G.r*k,d+=G.g*k,u+=G.b*k;else if(O.isSunLight){let te=t.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,j=i.get(O);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),r.sunShadow[v]=j,r.sunShadowMap[v]=H;let Me=X.getViewportCount();for(let Re=0;Re<Me;Re++)r.sunShadowMatrix[_+Re]=X.getMatrix(Re),r.sunShadowCascade[_+Re]=X._cascadeData[Re];_+=Me,v++}r.sun[g]=te,g++}else if(O.isDirectionalLight){let te=t.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,j=i.get(O);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,r.directionalShadow[f]=j,r.directionalShadowMap[f]=H,r.directionalShadowMatrix[f]=O.shadow.matrix,T++}r.directional[f]=te,f++}else if(O.isSpotLight){let te=t.get(O);te.position.setFromMatrixPosition(O.matrixWorld),te.color.copy(G).multiplyScalar(k),te.distance=Y,te.coneCos=Math.cos(O.angle),te.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),te.decay=O.decay,r.spot[E]=te;let X=O.shadow;if(O.map&&(r.spotLightMap[M]=O.map,M++,X.updateMatrices(O),O.castShadow&&C++),r.spotLightMatrix[E]=X.matrix,O.castShadow){let j=i.get(O);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,r.spotShadow[E]=j,r.spotShadowMap[E]=H,m++}E++}else if(O.isRectAreaLight){let te=t.get(O);te.color.copy(G).multiplyScalar(k),te.halfWidth.set(O.width*.5,0,0),te.halfHeight.set(0,O.height*.5,0),r.rectArea[b]=te,b++}else if(O.isPointLight){let te=t.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),te.distance=O.distance,te.decay=O.decay,O.castShadow){let X=O.shadow,j=i.get(O);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,r.pointShadow[p]=j,r.pointShadowMap[p]=H,r.pointShadowMatrix[p]=O.shadow.matrix,R++}r.point[p]=te,p++}else if(O.isHemisphereLight){let te=t.get(O);te.skyColor.copy(O.color).multiplyScalar(k),te.groundColor.copy(O.groundColor).multiplyScalar(k),r.hemi[S]=te,S++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ge.LTC_FLOAT_1,r.rectAreaLTC2=ge.LTC_FLOAT_2):(r.rectAreaLTC1=ge.LTC_HALF_1,r.rectAreaLTC2=ge.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let I=r.hash;(I.sunLength!==g||I.directionalLength!==f||I.pointLength!==p||I.spotLength!==E||I.rectAreaLength!==b||I.hemiLength!==S||I.numSunShadows!==v||I.numDirectionalShadows!==T||I.numPointShadows!==R||I.numSpotShadows!==m||I.numSpotMaps!==M)&&(r.sun.length=g,r.directional.length=f,r.spot.length=E,r.rectArea.length=b,r.point.length=p,r.hemi.length=S,r.sunShadow.length=v,r.sunShadowMap.length=v,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=R,r.pointShadowMap.length=R,r.pointShadowMatrix.length=R,r.spotShadow.length=m,r.spotShadowMap.length=m,r.spotLightMatrix.length=m+M-C,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=C,I.sunLength=g,I.directionalLength=f,I.pointLength=p,I.spotLength=E,I.rectAreaLength=b,I.hemiLength=S,I.numSunShadows=v,I.numDirectionalShadows=T,I.numPointShadows=R,I.numSpotShadows=m,I.numSpotMaps=M,r.version=X_++)}function l(h,c){let d=0,u=0,g=0,v=0,_=0,f=0,p=c.matrixWorldInverse;for(let E=0,b=h.length;E<b;E++){let S=h[E];if(S.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(p),u++}else if(S.isSpotLight){let T=r.spot[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(p),v++}else if(S.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),s.identity(),n.copy(S.matrixWorld),n.premultiply(p),s.extractRotation(n),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(S.isPointLight){let T=r.point[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),g++}else if(S.isHemisphereLight){let T=r.hemi[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:r}}function bc(e){let t=new q_(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function $_(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new bc(e),t.set(a,[o])):n>=s.length?(o=new bc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Z_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],K_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ec=new bt,La=new U,uo=new U;function Q_(e,t,i){let r=new ka,a=new le,n=new le,s=new St,o=new Of,l=new Ff,h={},c=i.maxTextureSize,d={[pr]:ti,[ti]:pr,[ri]:ri},u=new mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Y_,fragmentShader:J_}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let v=new ii;v.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gi(v,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let p=this.type;this.render=function(R,m,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Sd&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let C=e.getRenderTarget(),I=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),F=e.state;F.setBlending(ha),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==this.type;O&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=R.length;G<k;G++){let Y=R[G],H=Y.shadow;if(H===void 0){He("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let te=H.getFrameExtents();a.multiply(te),n.copy(H.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/te.x),a.x=n.x*te.x,H.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/te.y),a.y=n.y*te.y,H.mapSize.y=n.y));let X=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||O===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===la){if(Y.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ci(a.x,a.y,{format:Or,type:Pi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new fa(a.x,a.y,wi),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=Qi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=At,H.map.depthTexture.magFilter=At}else Y.isPointLight?(H.map=new Al(a.x),H.map.depthTexture=new iu(a.x,zi)):(H.map=new Ci(a.x,a.y),H.map.depthTexture=new fa(a.x,a.y,zi)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=Qi,this.type===Nr?(H.map.depthTexture.compareFunction=X?Vc:Gc,H.map.depthTexture.minFilter=ei,H.map.depthTexture.magFilter=ei):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=At,H.map.depthTexture.magFilter=At);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==a.x||H.map.height!==a.y)&&H.map.setSize(a.x,a.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,M);let Me=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Re=0;Re<j;Re++){let $=H.getCamera(Re);if(Y.isPointLight){let re=H.camera,we=H.matrix,De=Y.distance||re.far;De!==re.far&&(re.far=De,re.updateProjectionMatrix()),La.setFromMatrixPosition(Y.matrixWorld),re.position.copy(La),uo.copy(re.position),uo.add(Z_[Re]),re.up.copy(K_[Re]),re.lookAt(uo),re.updateMatrixWorld(),we.makeTranslation(-La.x,-La.y,-La.z),Ec.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ec,re.coordinateSystem,re.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Re),e.clear();else{Re===0&&(e.setRenderTarget(H.map),e.clear());let re=H.getViewport(Re);s.set(n.x*re.x,n.y*re.y,n.x*re.z,n.y*re.w),F.viewport(s)}r=H.getFrustum(Re),S(m,M,$,Y,Me,this.type)}H.isPointLightShadow!==!0&&this.type===la&&E(H,M),H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(C,I,L)};function E(R,m){let M=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ci(a.x,a.y,{format:Or,type:Pi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(m,null,M,u,_,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(m,null,M,g,_,null)}function b(R,m,M,C){let I=null,L=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)I=L;else if(I=M.isPointLight===!0?l:o,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=I.uuid,O=m.uuid,G=h[F];G===void 0&&(G={},h[F]=G);let k=G[O];k===void 0&&(k=I.clone(),G[O]=k,m.addEventListener("dispose",T)),I=k}if(I.visible=m.visible,I.wireframe=m.wireframe,C===la?I.side=m.shadowSide!==null?m.shadowSide:m.side:I.side=m.shadowSide!==null?m.shadowSide:d[m.side],I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=e.properties.get(I);F.light=M}return I}function S(R,m,M,C,I,L){if(R.visible===!1)return;if(R.layers.test(I)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&L===la)&&(!R.frustumCulled||R.intersectsFrustum(r))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let O=t.update(R),G=R.material;if(Array.isArray(G)){let k=O.groups;for(let Y=0,H=k.length;Y<H;Y++){let te=k[Y],X=G[te.materialIndex];if(X&&X.visible){let j=b(R,X,C,L);R.onBeforeShadow(e,R,m,M,O,j,te),e.renderBufferDirect(M,null,O,j,R,te),R.onAfterShadow(e,R,m,M,O,j,te)}}}else if(G.visible){let k=b(R,G,C,L);R.onBeforeShadow(e,R,m,M,O,k,null),e.renderBufferDirect(M,null,O,k,R,null),R.onAfterShadow(e,R,m,M,O,k,null)}}let F=R.children;for(let O=0,G=F.length;O<G;O++)S(F[O],m,M,C,I,L)}function T(R){R.target.removeEventListener("dispose",T);for(let m in h){let M=h[m],C=R.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function ey(e,t){function i(){let A=!1,ie=new St,Z=null,he=new St(0,0,0,0);return{setMask:function(be){Z!==be&&!A&&(e.colorMask(be,be,be,be),Z=be)},setLocked:function(be){A=be},setClear:function(be,_e,K,Fe,it){it===!0&&(be*=Fe,_e*=Fe,K*=Fe),ie.set(be,_e,K,Fe),he.equals(ie)===!1&&(e.clearColor(be,_e,K,Fe),he.copy(ie))},reset:function(){A=!1,Z=null,he.set(-1,0,0,0)}}}function r(){let A=!1,ie=!1,Z=null,he=null,be=null;return{setReversed:function(_e){if(ie!==_e){let K=t.get("EXT_clip_control");_e?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),ie=_e;let Fe=be;be=null,this.setClear(Fe)}},getReversed:function(){return ie},setTest:function(_e){_e?se(e.DEPTH_TEST):$e(e.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!A&&(e.depthMask(_e),Z=_e)},setFunc:function(_e){if(ie&&(_e=rp[_e]),he!==_e){switch(_e){case fo:e.depthFunc(e.NEVER);break;case mo:e.depthFunc(e.ALWAYS);break;case go:e.depthFunc(e.LESS);break;case za:e.depthFunc(e.LEQUAL);break;case vo:e.depthFunc(e.EQUAL);break;case _o:e.depthFunc(e.GEQUAL);break;case yo:e.depthFunc(e.GREATER);break;case xo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=_e}},setLocked:function(_e){A=_e},setClear:function(_e){be!==_e&&(be=_e,ie&&(_e=1-_e),e.clearDepth(_e))},reset:function(){A=!1,Z=null,he=null,be=null,ie=!1}}}function a(){let A=!1,ie=null,Z=null,he=null,be=null,_e=null,K=null,Fe=null,it=null;return{setTest:function(Be){A||(Be?se(e.STENCIL_TEST):$e(e.STENCIL_TEST))},setMask:function(Be){ie!==Be&&!A&&(e.stencilMask(Be),ie=Be)},setFunc:function(Be,xe,ot){(Z!==Be||he!==xe||be!==ot)&&(e.stencilFunc(Be,xe,ot),Z=Be,he=xe,be=ot)},setOp:function(Be,xe,ot){(_e!==Be||K!==xe||Fe!==ot)&&(e.stencilOp(Be,xe,ot),_e=Be,K=xe,Fe=ot)},setLocked:function(Be){A=Be},setClear:function(Be){it!==Be&&(e.clearStencil(Be),it=Be)},reset:function(){A=!1,ie=null,Z=null,he=null,be=null,_e=null,K=null,Fe=null,it=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},u={},g=new WeakMap,v=[],_=null,f=!1,p=null,E=null,b=null,S=null,T=null,R=null,m=null,M=new Xe(0,0,0),C=0,I=!1,L=null,F=null,O=null,G=null,k=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=te>=2);let j=null,Me={},Re=e.getParameter(e.SCISSOR_BOX),$=e.getParameter(e.VIEWPORT),re=new St().fromArray(Re),we=new St().fromArray($);function De(A,ie,Z,he){let be=new Uint8Array(4),_e=e.createTexture();e.bindTexture(A,_e),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let K=0;K<Z;K++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(ie,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,be):e.texImage2D(ie+K,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,be);return _e}let Ue={};Ue[e.TEXTURE_2D]=De(e.TEXTURE_2D,e.TEXTURE_2D,1),Ue[e.TEXTURE_CUBE_MAP]=De(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[e.TEXTURE_2D_ARRAY]=De(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ue[e.TEXTURE_3D]=De(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(e.DEPTH_TEST),s.setFunc(za),Pe(!1),Ie(ch),se(e.CULL_FACE),Se(ha);function se(A){c[A]!==!0&&(e.enable(A),c[A]=!0)}function $e(A){c[A]!==!1&&(e.disable(A),c[A]=!1)}function st(A,ie){return A===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===ie&&u[e.READ_FRAMEBUFFER]===ie?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ie),u[e.DRAW_FRAMEBUFFER]=ie,u[e.READ_FRAMEBUFFER]=ie,!0):u[A]===ie?!1:(e.bindFramebuffer(A,ie),u[A]=ie,!0)}function Ae(A){return A===e.FRAMEBUFFER&&(A=e.DRAW_FRAMEBUFFER),u[A]||null}function vt(A,ie){let Z=v,he=!1;if(A){Z=g.get(ie),Z===void 0&&(Z=[],g.set(ie,Z));let be=A.textures;if(Z.length!==be.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,K=be.length;_e<K;_e++)Z[_e]=e.COLOR_ATTACHMENT0+_e;Z.length=be.length,he=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,he=!0);he&&e.drawBuffers(Z)}function ae(A){return _!==A?(e.useProgram(A),_=A,!0):!1}let ce={[na]:e.FUNC_ADD,[bd]:e.FUNC_SUBTRACT,[Ed]:e.FUNC_REVERSE_SUBTRACT};ce[wd]=e.MIN,ce[Td]=e.MAX;let ne={[Rd]:e.ZERO,[Ad]:e.ONE,[Cd]:e.SRC_COLOR,[wc]:e.SRC_ALPHA,[Id]:e.SRC_ALPHA_SATURATE,[Dd]:e.DST_COLOR,[Ld]:e.DST_ALPHA,[Pd]:e.ONE_MINUS_SRC_COLOR,[Tc]:e.ONE_MINUS_SRC_ALPHA,[Ud]:e.ONE_MINUS_DST_COLOR,[Nd]:e.ONE_MINUS_DST_ALPHA,[Od]:e.CONSTANT_COLOR,[Fd]:e.ONE_MINUS_CONSTANT_COLOR,[Bd]:e.CONSTANT_ALPHA,[zd]:e.ONE_MINUS_CONSTANT_ALPHA};function Se(A,ie,Z,he,be,_e,K,Fe,it,Be){if(A===ha){f===!0&&($e(e.BLEND),f=!1);return}if(f===!1&&(se(e.BLEND),f=!0),A!==Md){if(A!==p||Be!==I){if((E!==na||T!==na)&&(e.blendEquation(e.FUNC_ADD),E=na,T=na),Be)switch(A){case Ua:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case po:e.blendFunc(e.ONE,e.ONE);break;case uh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case dh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",A);break}else switch(A){case Ua:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case po:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case uh:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",A);break}b=null,S=null,R=null,m=null,M.set(0,0,0),C=0,p=A,I=Be}return}be=be||ie,_e=_e||Z,K=K||he,(ie!==E||be!==T)&&(e.blendEquationSeparate(ce[ie],ce[be]),E=ie,T=be),(Z!==b||he!==S||_e!==R||K!==m)&&(e.blendFuncSeparate(ne[Z],ne[he],ne[_e],ne[K]),b=Z,S=he,R=_e,m=K),(Fe.equals(M)===!1||it!==C)&&(e.blendColor(Fe.r,Fe.g,Fe.b,it),M.copy(Fe),C=it),p=A,I=!1}function Te(A,ie){A.side===ri?$e(e.CULL_FACE):se(e.CULL_FACE);let Z=A.side===ti;ie&&(Z=!Z),Pe(Z),A.blending===Ua&&A.transparent===!1?Se(ha):Se(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),s.setFunc(A.depthFunc),s.setTest(A.depthTest),s.setMask(A.depthWrite),n.setMask(A.colorWrite);let he=A.stencilWrite;o.setTest(he),he&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),tt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):$e(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(A){L!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),L=A)}function Ie(A){A!==yd?(se(e.CULL_FACE),A!==F&&(A===ch?e.cullFace(e.BACK):A===xd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):$e(e.CULL_FACE),F=A}function et(A){A!==O&&(H&&e.lineWidth(A),O=A)}function tt(A,ie,Z){A?(se(e.POLYGON_OFFSET_FILL),(G!==ie||k!==Z)&&(G=ie,k=Z,s.getReversed()&&(ie=-ie,Z=-Z),e.polygonOffset(ie,Z))):$e(e.POLYGON_OFFSET_FILL)}function ut(A){A?se(e.SCISSOR_TEST):$e(e.SCISSOR_TEST)}function N(A){A===void 0&&(A=e.TEXTURE0+Y-1),j!==A&&(e.activeTexture(A),j=A)}function Bt(A,ie,Z){Z===void 0&&(j===null?Z=e.TEXTURE0+Y-1:Z=j);let he=Me[Z];he===void 0&&(he={type:void 0,texture:void 0},Me[Z]=he),(he.type!==A||he.texture!==ie)&&(j!==Z&&(e.activeTexture(Z),j=Z),e.bindTexture(A,ie||Ue[A]),he.type=A,he.texture=ie)}function Je(){let A=Me[j];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ct(){try{e.compressedTexImage2D(...arguments)}catch(A){Ve("WebGLState:",A)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(A){Ve("WebGLState:",A)}}function ft(){try{e.texSubImage2D(...arguments)}catch(A){Ve("WebGLState:",A)}}function Ge(){try{e.texSubImage3D(...arguments)}catch(A){Ve("WebGLState:",A)}}function We(){try{e.compressedTexSubImage2D(...arguments)}catch(A){Ve("WebGLState:",A)}}function Nt(){try{e.compressedTexSubImage3D(...arguments)}catch(A){Ve("WebGLState:",A)}}function w(){try{e.texStorage2D(...arguments)}catch(A){Ve("WebGLState:",A)}}function y(){try{e.texStorage3D(...arguments)}catch(A){Ve("WebGLState:",A)}}function z(){try{e.texImage2D(...arguments)}catch(A){Ve("WebGLState:",A)}}function Q(){try{e.texImage3D(...arguments)}catch(A){Ve("WebGLState:",A)}}function q(A){return d[A]!==void 0?d[A]:e.getParameter(A)}function pe(A,ie){d[A]!==ie&&(e.pixelStorei(A,ie),d[A]=ie)}function de(A){re.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),re.copy(A))}function D(A){we.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),we.copy(A))}function ee(A,ie){let Z=h.get(ie);Z===void 0&&(Z=new WeakMap,h.set(ie,Z));let he=Z.get(A);he===void 0&&(he=e.getUniformBlockIndex(ie,A.name),e.uniformBlockBinding(ie,he,he),Z.set(A,he))}function ye(A,ie,Z){let he=h.get(ie).get(A);l[he]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,he,Z),l[he]=Z)}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},j=null,Me={},u={},l={},g=new WeakMap,v=[],_=null,f=!1,p=null,E=null,b=null,S=null,T=null,R=null,m=null,M=new Xe(0,0,0),C=0,I=!1,L=null,F=null,O=null,G=null,k=null,re.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:se,disable:$e,bindFramebuffer:st,getBoundFramebuffer:Ae,drawBuffers:vt,useProgram:ae,setBlending:Se,setMaterial:Te,setFlipSided:Pe,setCullFace:Ie,setLineWidth:et,setPolygonOffset:tt,setScissorTest:ut,activeTexture:N,bindTexture:Bt,unbindTexture:Je,compressedTexImage2D:Ct,compressedTexImage3D:ue,texImage2D:z,texImage3D:Q,pixelStorei:pe,getParameter:q,updateUBOMapping:ee,uniformBlockBinding:ye,texStorage2D:w,texStorage3D:y,texSubImage2D:ft,texSubImage3D:Ge,compressedTexSubImage2D:We,compressedTexSubImage3D:Nt,scissor:de,viewport:D,reset:Oe}}function ty(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,c=new WeakMap,d=new Set,u,g=new WeakMap,v=new Set,_=new FinalizationRegistry(w=>v.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,y){return f?new OffscreenCanvas(w,y):Ha("canvas")}function E(w,y,z){let Q=1,q=Nt(w);if((q.width>z||q.height>z)&&(Q=z/Math.max(q.width,q.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let pe=Math.floor(Q*q.width),de=Math.floor(Q*q.height);u===void 0&&(u=p(pe,de));let D=y?p(pe,de):u;return D.width=pe,D.height=de,D.getContext("2d").drawImage(w,0,0,pe,de),He("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+pe+"x"+de+")."),D}else return"data"in w&&He("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),w;return w}function b(w){return w.type===wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(w,y,z,Q,q,pe=!1){if(w!==null){if(e[w]!==void 0)return e[w];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let de;Q&&(de=t.get("EXT_texture_norm16"),de||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=y;if(y===e.RED&&(z===e.FLOAT&&(D=e.R32F),z===e.HALF_FLOAT&&(D=e.R16F),z===e.UNSIGNED_BYTE&&(D=e.R8),z===e.UNSIGNED_SHORT&&de&&(D=de.R16_EXT),z===e.SHORT&&de&&(D=de.R16_SNORM_EXT)),y===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(D=e.R8UI),z===e.UNSIGNED_SHORT&&(D=e.R16UI),z===e.UNSIGNED_INT&&(D=e.R32UI),z===e.BYTE&&(D=e.R8I),z===e.SHORT&&(D=e.R16I),z===e.INT&&(D=e.R32I)),y===e.RG&&(z===e.FLOAT&&(D=e.RG32F),z===e.HALF_FLOAT&&(D=e.RG16F),z===e.UNSIGNED_BYTE&&(D=e.RG8),z===e.UNSIGNED_SHORT&&de&&(D=de.RG16_EXT),z===e.SHORT&&de&&(D=de.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(D=e.RG8UI),z===e.UNSIGNED_SHORT&&(D=e.RG16UI),z===e.UNSIGNED_INT&&(D=e.RG32UI),z===e.BYTE&&(D=e.RG8I),z===e.SHORT&&(D=e.RG16I),z===e.INT&&(D=e.RG32I)),y===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(D=e.RGB8UI),z===e.UNSIGNED_SHORT&&(D=e.RGB16UI),z===e.UNSIGNED_INT&&(D=e.RGB32UI),z===e.BYTE&&(D=e.RGB8I),z===e.SHORT&&(D=e.RGB16I),z===e.INT&&(D=e.RGB32I)),y===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),z===e.UNSIGNED_INT&&(D=e.RGBA32UI),z===e.BYTE&&(D=e.RGBA8I),z===e.SHORT&&(D=e.RGBA16I),z===e.INT&&(D=e.RGBA32I)),y===e.RGB&&(z===e.UNSIGNED_SHORT&&de&&(D=de.RGB16_EXT),z===e.SHORT&&de&&(D=de.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(D=e.R11F_G11F_B10F)),y===e.RGBA){let ee=pe?Kn:at.getTransfer(q);z===e.FLOAT&&(D=e.RGBA32F),z===e.HALF_FLOAT&&(D=e.RGBA16F),z===e.UNSIGNED_BYTE&&(D=ee===mt?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&de&&(D=de.RGBA16_EXT),z===e.SHORT&&de&&(D=de.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return(D===e.R16F||D===e.R32F||D===e.RG16F||D===e.RG32F||D===e.RGBA16F||D===e.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function m(w,y){let z;return w?y===null||y===zi||y===ua?z=e.DEPTH24_STENCIL8:y===wi?z=e.DEPTH32F_STENCIL8:y===Ga&&(z=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zi||y===ua?z=e.DEPTH_COMPONENT24:y===wi?z=e.DEPTH_COMPONENT32F:y===Ga&&(z=e.DEPTH_COMPONENT16),z}function M(w,y){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==At&&w.minFilter!==ei?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function C(w){let y=new WeakRef(w);r.get(w).__ref=y,v.add(y),_.register(w,y,y)}function I(w){let y=r.get(w).__ref;y!==void 0&&(v.delete(y),_.unregister(y))}function L(w){O(w.target)}function F(w){G(w.target)}function O(w){w.removeEventListener("dispose",L),I(w),Y(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&d.delete(w)}function G(w){w.removeEventListener("dispose",F),I(w),te(w)}function k(){for(let w of v){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):O(y))}v.clear(),d.clear()}function Y(w){let y=r.get(w);if(y.__webglInit===void 0)return;let z=w.source,Q=g.get(z);if(Q){let q=Q[y.__cacheKey];q.usedTimes--,q.usedTimes===0&&H(w),Object.keys(Q).length===0&&g.delete(z)}r.remove(w)}function H(w){let y=r.get(w);e.deleteTexture(y.__webglTexture);let z=w.source,Q=g.get(z);delete Q[y.__cacheKey],s.memory.textures--}function te(w){let y=r.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&O(z),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let pe=0;pe<y.__webglFramebuffer[q].length;pe++)e.deleteFramebuffer(y.__webglFramebuffer[q][pe]);else e.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)e.deleteFramebuffer(y.__webglFramebuffer[q]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=w.textures;for(let q=0,pe=Q.length;q<pe;q++){let de=r.get(Q[q]);de.__webglTexture&&(e.deleteTexture(de.__webglTexture),s.memory.textures--),r.remove(Q[q])}r.remove(w)}let X=0;function j(){X=0}function Me(){return X}function Re(w){X=w}function $(){let w=X;return w>=a.maxTextures&&He("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),X+=1,w}function re(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function we(w,y){let z=r.get(w);if(w.isVideoTexture&&Ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let Q=w.image;if(Q===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(z,w,y);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+y)}function De(w,y){let z=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Se(z,w,y);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+y)}function Ue(w,y){let z=r.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Se(z,w,y);return}i.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+y)}function se(w,y){let z=r.get(w);if(w.version>0&&z.__version!==w.version){Te(z,w,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+y)}let $e={[Ur]:e.REPEAT,[mi]:e.CLAMP_TO_EDGE,[So]:e.MIRRORED_REPEAT},st={[At]:e.NEAREST,[Us]:e.NEAREST_MIPMAP_NEAREST,[ph]:e.NEAREST_MIPMAP_LINEAR,[ei]:e.LINEAR,[Hd]:e.LINEAR_MIPMAP_NEAREST,[Ir]:e.LINEAR_MIPMAP_LINEAR},Ae={[jd]:e.NEVER,[Hc]:e.ALWAYS,[qd]:e.LESS,[Gc]:e.LEQUAL,[$d]:e.EQUAL,[Vc]:e.GEQUAL,[Yd]:e.GREATER,[Jd]:e.NOTEQUAL};function vt(w,y){let z=y.magFilter,Q=y.minFilter;if(y.type===wi&&y.format!==Qi&&y.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((z!==At||Q!==At&&Q!==Us)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=At,Q=Q!==At&&Q!==ei&&y.mipmaps.length>0?Us:At),e.texParameteri(w,e.TEXTURE_WRAP_S,$e[y.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,$e[y.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,$e[y.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,st[z]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,st[Q]),y.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Ae[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===At||y.minFilter!==ph&&y.minFilter!==Ir||y.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function ae(w,y){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",L),C(y));let Q=y.source,q=g.get(Q);q===void 0&&(q={},g.set(Q,q));let pe=re(y);if(pe!==w.__cacheKey){q[pe]===void 0&&(q[pe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,z=!0),q[pe].usedTimes++;let de=q[w.__cacheKey];de!==void 0&&(q[w.__cacheKey].usedTimes--,de.usedTimes===0&&H(y)),w.__cacheKey=pe,w.__webglTexture=q[pe].texture}return z}function ce(w,y,z){return Math.floor(Math.floor(w/z)/y)}function ne(w,y,z,Q){let q=w.updateRanges;if(q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,z,Q,y.data);else{q.sort((ye,Oe)=>ye.start-Oe.start);let pe=0;for(let ye=1;ye<q.length;ye++){let Oe=q[pe],A=q[ye],ie=Oe.start+Oe.count,Z=ce(A.start,y.width,4),he=ce(Oe.start,y.width,4);A.start<=ie+1&&Z===he&&ce(A.start+A.count-1,y.width,4)===Z?Oe.count=Math.max(Oe.count,A.start+A.count-Oe.start):(++pe,q[pe]=A)}q.length=pe+1;let de=i.getParameter(e.UNPACK_ROW_LENGTH),D=i.getParameter(e.UNPACK_SKIP_PIXELS),ee=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let ye=0,Oe=q.length;ye<Oe;ye++){let A=q[ye],ie=Math.floor(A.start/4),Z=Math.ceil(A.count/4),he=ie%y.width,be=Math.floor(ie/y.width),_e=Z;i.pixelStorei(e.UNPACK_SKIP_PIXELS,he),i.pixelStorei(e.UNPACK_SKIP_ROWS,be),i.texSubImage2D(e.TEXTURE_2D,0,he,be,_e,1,z,Q,y.data)}w.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,de),i.pixelStorei(e.UNPACK_SKIP_PIXELS,D),i.pixelStorei(e.UNPACK_SKIP_ROWS,ee)}}function Se(w,y,z){let Q=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=e.TEXTURE_3D);let q=ae(w,y),pe=y.source;i.bindTexture(Q,w.__webglTexture,e.TEXTURE0+z);let de=r.get(pe);if(pe.version!==de.__version||q===!0){if(i.activeTexture(e.TEXTURE0+z),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let K=at.getPrimaries(at.workingColorSpace),Fe=y.colorSpace===Ti?null:at.getPrimaries(y.colorSpace),it=y.colorSpace===Ti||K===Fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let D=E(y.image,!1,a.maxTextureSize);D=We(y,D);let ee=n.convert(y.format,y.colorSpace),ye=n.convert(y.type),Oe=R(y.internalFormat,ee,ye,y.normalized,y.colorSpace,y.isVideoTexture);vt(Q,y);let A,ie=y.mipmaps,Z=y.isVideoTexture!==!0,he=de.__version===void 0||q===!0,be=pe.dataReady,_e=M(y,D);if(y.isDepthTexture)Oe=m(y.format===Ji,y.type),he&&(Z?i.texStorage2D(e.TEXTURE_2D,1,Oe,D.width,D.height):i.texImage2D(e.TEXTURE_2D,0,Oe,D.width,D.height,0,ee,ye,null));else if(y.isDataTexture)if(ie.length>0){Z&&he&&i.texStorage2D(e.TEXTURE_2D,_e,Oe,ie[0].width,ie[0].height);for(let K=0,Fe=ie.length;K<Fe;K++)A=ie[K],Z?be&&i.texSubImage2D(e.TEXTURE_2D,K,0,0,A.width,A.height,ee,ye,A.data):i.texImage2D(e.TEXTURE_2D,K,Oe,A.width,A.height,0,ee,ye,A.data);y.generateMipmaps=!1}else Z?(he&&i.texStorage2D(e.TEXTURE_2D,_e,Oe,D.width,D.height),be&&ne(y,D,ee,ye)):i.texImage2D(e.TEXTURE_2D,0,Oe,D.width,D.height,0,ee,ye,D.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Z&&he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Oe,ie[0].width,ie[0].height,D.depth);for(let K=0,Fe=ie.length;K<Fe;K++)if(A=ie[K],y.format!==Bi)if(ee!==null)if(Z){if(be)if(y.layerUpdates.size>0){let it=rc(A.width,A.height,y.format,y.type);for(let Be of y.layerUpdates){let xe=A.data.subarray(Be*it/A.data.BYTES_PER_ELEMENT,(Be+1)*it/A.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,Be,A.width,A.height,1,ee,xe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,A.width,A.height,D.depth,ee,A.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,K,Oe,A.width,A.height,D.depth,0,A.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?be&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,K,0,0,0,A.width,A.height,D.depth,ee,ye,A.data):i.texImage3D(e.TEXTURE_2D_ARRAY,K,Oe,A.width,A.height,D.depth,0,ee,ye,A.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Z&&he&&i.texStorage2D(e.TEXTURE_2D,_e,Oe,ie[0].width,ie[0].height);for(let K=0,Fe=ie.length;K<Fe;K++)A=ie[K],y.format!==Bi?ee!==null?Z?be&&i.compressedTexSubImage2D(e.TEXTURE_2D,K,0,0,A.width,A.height,ee,A.data):i.compressedTexImage2D(e.TEXTURE_2D,K,Oe,A.width,A.height,0,A.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?be&&i.texSubImage2D(e.TEXTURE_2D,K,0,0,A.width,A.height,ee,ye,A.data):i.texImage2D(e.TEXTURE_2D,K,Oe,A.width,A.height,0,ee,ye,A.data)}else if(y.isDataArrayTexture)if(Z){if(he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Oe,D.width,D.height,D.depth),be)if(y.layerUpdates.size>0){let K=rc(D.width,D.height,y.format,y.type);for(let Fe of y.layerUpdates){let it=D.data.subarray(Fe*K/D.data.BYTES_PER_ELEMENT,(Fe+1)*K/D.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Fe,D.width,D.height,1,ee,ye,it)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ee,ye,D.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Oe,D.width,D.height,D.depth,0,ee,ye,D.data);else if(y.isData3DTexture)Z?(he&&i.texStorage3D(e.TEXTURE_3D,_e,Oe,D.width,D.height,D.depth),be&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ee,ye,D.data)):i.texImage3D(e.TEXTURE_3D,0,Oe,D.width,D.height,D.depth,0,ee,ye,D.data);else if(y.isFramebufferTexture){if(he)if(Z)i.texStorage2D(e.TEXTURE_2D,_e,Oe,D.width,D.height);else{let K=D.width,Fe=D.height;for(let it=0;it<_e;it++)i.texImage2D(e.TEXTURE_2D,it,Oe,K,Fe,0,ee,ye,null),K>>=1,Fe>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let K=e.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),D.hasAttribute("drawable")||D.setAttribute("drawable",""),D.parentNode!==K){K.appendChild(D),d.add(y),K.onpaint=xe=>{let ot=xe.changedElements;for(let _t of d)ot.includes(_t.image)&&(_t.needsUpdate=!0)},K.requestPaint();return}let Fe;try{Fe=K.getElementImageDefaultSize(D)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;K.requestPaint();return}let it=Math.ceil(Fe.width),Be=Math.ceil(Fe.height);if(it===0||Be===0)return;(he||w.__width!==it||w.__height!==Be)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,it,Be,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=it,w.__height=Be),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,D,{width:it,height:Be}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(Z&&he){let K=Nt(ie[0]);i.texStorage2D(e.TEXTURE_2D,_e,Oe,K.width,K.height)}for(let K=0,Fe=ie.length;K<Fe;K++)A=ie[K],Z?be&&i.texSubImage2D(e.TEXTURE_2D,K,0,0,ee,ye,A):i.texImage2D(e.TEXTURE_2D,K,Oe,ee,ye,A);y.generateMipmaps=!1}else if(Z){if(he){let K=Nt(D);i.texStorage2D(e.TEXTURE_2D,_e,Oe,K.width,K.height)}be&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ee,ye,D)}else i.texImage2D(e.TEXTURE_2D,0,Oe,ee,ye,D);b(y)&&y.mipmapsAutoUpdate===!0&&S(Q),de.__version=pe.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Te(w,y,z){if(y.image.length!==6)return;let Q=ae(w,y),q=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+z);let pe=r.get(q);if(q.version!==pe.__version||Q===!0){i.activeTexture(e.TEXTURE0+z);let de=at.getPrimaries(at.workingColorSpace),D=y.colorSpace===Ti?null:at.getPrimaries(y.colorSpace),ee=y.colorSpace===Ti||de===D?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ye=y.isCompressedTexture||y.image[0].isCompressedTexture,Oe=y.image[0]&&y.image[0].isDataTexture,A=[];for(let xe=0;xe<6;xe++)!ye&&!Oe?A[xe]=E(y.image[xe],!0,a.maxCubemapSize):A[xe]=Oe?y.image[xe].image:y.image[xe],A[xe]=We(y,A[xe]);let ie=A[0],Z=n.convert(y.format,y.colorSpace),he=n.convert(y.type),be=R(y.internalFormat,Z,he,y.normalized,y.colorSpace),_e=y.isVideoTexture!==!0,K=pe.__version===void 0||Q===!0,Fe=q.dataReady,it=M(y,ie);vt(e.TEXTURE_CUBE_MAP,y);let Be;if(y.isDepthTexture){if(be=m(y.format===Ji,y.type),K)if(_e)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,be,ie.width,ie.height);else for(let xe=0;xe<6;xe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,be,ie.width,ie.height,0,Z,he,null)}else if(ye){_e&&K&&i.texStorage2D(e.TEXTURE_CUBE_MAP,it,be,ie.width,ie.height);for(let xe=0;xe<6;xe++){Be=A[xe].mipmaps;for(let ot=0;ot<Be.length;ot++){let _t=Be[ot];y.format!==Bi?Z!==null?_e?Fe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,_t.width,_t.height,Z,_t.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,be,_t.width,_t.height,0,_t.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,0,0,_t.width,_t.height,Z,he,_t.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot,be,_t.width,_t.height,0,Z,he,_t.data)}}}else{if(Be=y.mipmaps,_e&&K){Be.length>0&&it++;let xe=Nt(A[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,it,be,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Oe){_e?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,A[xe].width,A[xe].height,Z,he,A[xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,be,A[xe].width,A[xe].height,0,Z,he,A[xe].data);for(let ot=0;ot<Be.length;ot++){let _t=Be[ot].image[xe].image;_e?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,_t.width,_t.height,Z,he,_t.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,be,_t.width,_t.height,0,Z,he,_t.data)}}else{_e?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Z,he,A[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,be,Z,he,A[xe]);for(let ot=0;ot<Be.length;ot++){let _t=Be[ot];_e?Fe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,0,0,Z,he,_t.image[xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ot+1,be,Z,he,_t.image[xe])}}}b(y)&&y.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),pe.__version=q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Pe(w,y,z,Q,q,pe){let de=n.convert(z.format,z.colorSpace),D=n.convert(z.type),ee=R(z.internalFormat,de,D,z.normalized,z.colorSpace),ye=r.get(y),Oe=r.get(z);if(Oe.__renderTarget=y,!ye.__hasExternalTextures){let A=Math.max(1,y.width>>pe),ie=Math.max(1,y.height>>pe);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?i.texImage3D(q,pe,ee,A,ie,y.depth,0,de,D,null):i.texImage2D(q,pe,ee,A,ie,0,de,D,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),ft(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,q,Oe.__webglTexture,0,ue(y)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,q,Oe.__webglTexture,pe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(w,y,z){if(e.bindRenderbuffer(e.RENDERBUFFER,w),y.depthBuffer){let Q=y.depthTexture,q=Q&&Q.isDepthTexture?Q.type:null,pe=m(y.stencilBuffer,q),de=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ft(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(y),pe,y.width,y.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(y),pe,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,pe,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,w)}else{let Q=y.textures;for(let q=0;q<Q.length;q++){let pe=Q[q],de=n.convert(pe.format,pe.colorSpace),D=n.convert(pe.type),ee=R(pe.internalFormat,de,D,pe.normalized,pe.colorSpace);ft(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(y),ee,y.width,y.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(y),ee,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,ee,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(w,y,z){let Q=y.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=r.get(y.depthTexture);q.__renderTarget=y;let pe=Q?y.depthTexture.image[0]:y.depthTexture.image;(!q.__webglTexture||pe.width!==y.width||pe.height!==y.height)&&(pe.width=y.width,pe.height=y.height,y.depthTexture.needsUpdate=!0),Q?se(y.depthTexture,0):we(y.depthTexture,0);let de=q.__webglTexture,D=ue(y),ee=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,ye=y.depthTexture.format===Ji?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qi)ft(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,ee,de,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,ye,ee,de,0);else if(y.depthTexture.format===Ji)ft(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ye,ee,de,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,ye,ee,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(w){let y=r.get(w),z=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",q)};Q.addEventListener("dispose",q),y.__depthDisposeCallback=q}y.__boundDepthTexture=Q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let Q=0;Q<6;Q++)et(y.__webglFramebuffer[Q],w,Q);else w.texture.mipmaps.length>0?et(y.__webglFramebuffer[0],w,0):et(y.__webglFramebuffer,w,0);else if(z){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ie(y.__webglDepthbuffer[Q],w,!1);else{let q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=y.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,pe)}}else if(w.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ie(y.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function ut(w,y,z){let Q=r.get(w);y!==void 0&&Pe(Q.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&tt(w)}function N(w){let y=w.texture,z=r.get(w),Q=r.get(y);w.addEventListener("dispose",F),C(w);let q=w.textures,pe=w.isWebGLCubeRenderTarget===!0,de=q.length>1;if(de||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=y.version,s.memory.textures++),pe){z.__webglFramebuffer=[];for(let D=0;D<6;D++)if(y.mipmaps.length>0){z.__webglFramebuffer[D]=[];for(let ee=0;ee<y.mipmaps.length;ee++)z.__webglFramebuffer[D][ee]=e.createFramebuffer()}else z.__webglFramebuffer[D]=e.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let D=0;D<y.mipmaps.length;D++)z.__webglFramebuffer[D]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(de)for(let D=0,ee=q.length;D<ee;D++){let ye=r.get(q[D]);ye.__webglTexture===void 0&&(ye.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&ft(w)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let D=0;D<q.length;D++){let ee=q[D];z.__webglColorRenderbuffer[D]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[D]);let ye=n.convert(ee.format,ee.colorSpace),Oe=n.convert(ee.type),A=R(ee.internalFormat,ye,Oe,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),ie=ue(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,A,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,z.__webglColorRenderbuffer[D])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){i.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),vt(e.TEXTURE_CUBE_MAP,y);for(let D=0;D<6;D++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Pe(z.__webglFramebuffer[D][ee],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,ee);else Pe(z.__webglFramebuffer[D],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);b(y)?S(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}else if(de){for(let D=0,ee=q.length;D<ee;D++){let ye=q[D],Oe=r.get(ye),A=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(A=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(A,Oe.__webglTexture),vt(A,ye),Pe(z.__webglFramebuffer,w,ye,e.COLOR_ATTACHMENT0+D,A,0),b(ye)&&S(A)}i.unbindTexture()}else{let D=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(D,Q.__webglTexture),vt(D,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Pe(z.__webglFramebuffer[ee],w,y,e.COLOR_ATTACHMENT0,D,ee);else Pe(z.__webglFramebuffer,w,y,e.COLOR_ATTACHMENT0,D,0);b(y)?S(D):y.mipmaps.length>0&&e.texParameteri(D,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}w.depthBuffer&&tt(w)}function Bt(w){let y=w.textures;for(let z=0,Q=y.length;z<Q;z++){let q=y[z];if(b(q)&&q.mipmapsAutoUpdate===!0){let pe=T(w),de=r.get(q).__webglTexture;i.bindTexture(pe,de),S(pe),i.unbindTexture()}}}let Je=[];function Ct(w){if(w.samples>0){if(ft(w)===!1){let y=w.textures,z=w.width,Q=w.height,q=e.COLOR_BUFFER_BIT,pe=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=r.get(w),D=y.length>1;if(D)for(let ee=0;ee<y.length;ee++)i.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ee=0;ee<y.length;ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),D){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,de.__webglColorRenderbuffer[ee]);let ye=r.get(y[ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ye,0)}e.blitFramebuffer(0,0,z,Q,0,0,z,Q,q,e.NEAREST),l===!0&&(Je.length=0,Je.push(e.COLOR_ATTACHMENT0+ee),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Je.push(pe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Je))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),D)for(let ee=0;ee<y.length;ee++){i.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,de.__webglColorRenderbuffer[ee]);let ye=r.get(y[ee]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.TEXTURE_2D,ye,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ue(w){return Math.min(a.maxSamples,w.samples)}function ft(w){let y=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ge(w){let y=s.render.frame;c.get(w)!==y&&(c.set(w,y),w.update())}function We(w,y){let z=w.colorSpace,Q=w.format,q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Zn&&z!==Ti&&(at.getTransfer(z)===mt?(Q!==Bi||q!==ci)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",z)),y}function Nt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=$,this.resetTextureUnits=j,this.getTextureUnits=Me,this.setTextureUnits=Re,this.setTexture2D=we,this.setTexture2DArray=De,this.setTexture3D=Ue,this.setTextureCube=se,this.rebindTextures=ut,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ft,this.dispose=k}function iy(e,t){function i(r,a=Ti){let n,s=at.getTransfer(a);if(r===ci)return e.UNSIGNED_BYTE;if(r===ol)return e.UNSIGNED_SHORT_4_4_4_4;if(r===ll)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Ic)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Oc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Dc)return e.BYTE;if(r===Uc)return e.SHORT;if(r===Ga)return e.UNSIGNED_SHORT;if(r===sl)return e.INT;if(r===zi)return e.UNSIGNED_INT;if(r===wi)return e.FLOAT;if(r===Pi)return e.HALF_FLOAT;if(r===Fc)return e.ALPHA;if(r===Bc)return e.RGB;if(r===Bi)return e.RGBA;if(r===Qi)return e.DEPTH_COMPONENT;if(r===Ji)return e.DEPTH_STENCIL;if(r===zc)return e.RED;if(r===hl)return e.RED_INTEGER;if(r===Or)return e.RG;if(r===cl)return e.RG_INTEGER;if(r===ul)return e.RGBA_INTEGER;if(r===Hn||r===kn||r===Wn||r===Xn)if(s===mt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Hn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===kn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Xn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Hn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===kn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Xn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mo||r===bo||r===Eo||r===wo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Mo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Eo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===To||r===Ro||r===Ao||r===Co||r===Po||r===$n||r===Lo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===To||r===Ro)return s===mt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ao)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Co)return n.COMPRESSED_R11_EAC;if(r===Po)return n.COMPRESSED_SIGNED_R11_EAC;if(r===$n)return n.COMPRESSED_RG11_EAC;if(r===Lo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===No||r===Do||r===Uo||r===Io||r===Oo||r===Fo||r===Bo||r===zo||r===Go||r===Vo||r===Ho||r===ko||r===Wo||r===Xo)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===No)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Do)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Io)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Go)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Vo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ho)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ko)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xo)return s===mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jo||r===qo||r===$o)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===jo)return s===mt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===qo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$o)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yo||r===Jo||r===Yn||r===Zo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Yo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Jo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ua?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`,ny=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mr({vertexShader:ry,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gi(new Ya(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sy=class extends zr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",_=new ny,f={},p=t.getContextAttributes(),E=null,b=null,S=[],T=[],R=new le,m=null,M=null,C=new Qt;C.viewport=new St;let I=new Qt;I.viewport=new St;let L=[C,I],F=new am,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=S[$];return re===void 0&&(re=new Ws,S[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=S[$];return re===void 0&&(re=new Ws,S[$]=re),re.getGripSpace()},this.getHand=function($){let re=S[$];return re===void 0&&(re=new Ws,S[$]=re),re.getHandSpace()};function k($){let re=T.indexOf($.inputSource);if(re===-1)return;let we=S[re];we!==void 0&&(we.update($.inputSource,$.frame,l||n),we.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",H);for(let $=0;$<S.length;$++){let re=T[$];re!==null&&(T[$]=null,S[$].disconnect(re))}O=null,G=null,_.reset();for(let $ in f)delete f[$];if(e.setRenderTarget(E),u=null,d=null,c=null,r=null,b=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(R.width,R.height,!1),M!==null){let $=M.camera;$.fov=M.fov,$.zoom=M.zoom,$.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){s=$,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,we=null,De=null;p.depth&&(De=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Ji:Qi,we=p.stencil?ua:zi);let Ue={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Ci(d.textureWidth,d.textureHeight,{format:Bi,type:ci,depthTexture:new fa(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Ci(u.framebufferWidth,u.framebufferHeight,{format:Bi,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Re.setContext(r),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H($){for(let re=0;re<$.removed.length;re++){let we=$.removed[re],De=T.indexOf(we);De>=0&&(T[De]=null,S[De].disconnect(we))}for(let re=0;re<$.added.length;re++){let we=$.added[re],De=T.indexOf(we);if(De===-1){for(let se=0;se<S.length;se++)if(se>=T.length){T.push(we),De=se;break}else if(T[se]===null){T[se]=we,De=se;break}if(De===-1)break}let Ue=S[De];Ue&&Ue.connect(we)}}function te($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,we=$.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(we=_.depthFar)),F.near=I.near=C.near=re,F.far=I.far=C.far=we,(O!==F.near||G!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,G=F.far),F.layers.mask=$.layers.mask|6,C.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let De=$.parent,Ue=F.cameras;te(F,De);for(let se=0;se<Ue.length;se++)te(Ue[se],De);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&$.isPerspectiveCamera&&(M={camera:$,fov:$.fov,zoom:$.zoom}),X($,F,De)};function X($,re,we){we===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(we.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=pa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function($){o=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(F)},this.getCameraTexture=function($){return f[$]};let j=null;function Me($,re){if(h=re.getViewerPose(l||n),g=re,h!==null){let we=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let De=!1;we.length!==F.cameras.length&&(F.cameras.length=0,De=!0);for(let se=0;se<we.length;se++){let $e=we[se],st=null;if(u!==null)st=u.getViewport($e);else{let vt=c.getViewSubImage(d,$e);st=vt.viewport,se===0&&(e.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(b))}let Ae=L[se];Ae===void 0&&(Ae=new Qt,Ae.layers.enable(se),Ae.viewport=new St,L[se]=Ae),Ae.matrix.fromArray($e.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray($e.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(st.x,st.y,st.width,st.height),se===0&&(F.matrix.copy(Ae.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),De===!0&&F.cameras.push(Ae)}let Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();let se=c.getDepthInformation(we[0]);se&&se.isValid&&se.texture&&_.init(se,r.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let se=0;se<we.length;se++){let $e=we[se].camera;if($e){let st=f[$e];st||(st=new ru,f[$e]=st);let Ae=c.getCameraImage($e);st.sourceTexture=Ae}}}}for(let we=0;we<S.length;we++){let De=T[we],Ue=S[we];De!==null&&Ue!==void 0&&Ue.update(De,re,l||n)}j&&j($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let Re=new Cu;Re.setAnimationLoop(Me),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},oy=new bt,Vu=new Ye;Vu.set(-1,0,0,0,1,0,0,0,1);function ly(e,t){function i(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function r(f,p){p.color.getRGB(f.fogColor.value,Eu(e)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function a(f,p,E,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(f,p):p.isMeshLambertMaterial?(n(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(f,p),d(f,p)):p.isMeshPhongMaterial?(n(f,p),c(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,S)):p.isMeshMatcapMaterial?(n(f,p),v(f,p)):p.isMeshDepthMaterial?n(f,p):p.isMeshDistanceMaterial?(n(f,p),_(f,p)):p.isMeshNormalMaterial?n(f,p):p.isLineBasicMaterial?(s(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,E,b):p.isSpriteMaterial?h(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,i(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===ti&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,i(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===ti&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,i(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,i(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let E=t.get(p),b=E.envMap,S=E.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Vu),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,f.aoMapTransform))}function s(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,E,b){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*E,f.scale.value=b*.5,p.map&&(f.map.value=p.map,i(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,E){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let E=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function hy(e,t,i,r){let a={},n={};function s(E,b){let S=b.program;r.uniformBlockBinding(E,S,a[E.id])}function o(E,b){let S=a[E.id];S===void 0&&(v(E),S=l(E),a[E.id]=S,E.addEventListener("dispose",f));let T=b.program;r.updateUBOMapping(E,T);let R=t.render.frame;n[E.id]!==R&&(h(E),n[E.id]=R)}function l(E){let b=e.createBuffer(),S=E.__size,T=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,S,T),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function h(E){let b=a[E.id],S=E.uniforms,T=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let R=0,m=S.length;R<m;R++){let M=S[R];if(Array.isArray(M))for(let C=0,I=M.length;C<I;C++)c(M[C],R,C,T);else c(M,R,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(E,b,S,T){if(u(E,b,S,T)===!0){let R=E.__offset,m=E.value;if(Array.isArray(m)){let M=0;for(let C=0;C<m.length;C++){let I=m[C],L=_(I,!0);d(I,E.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,E.__data)}}function d(E,b,S){typeof E=="number"||typeof E=="boolean"?b[S]=E:E.isMatrix3?(b[S]=E.elements[0],b[S+1]=E.elements[1],b[S+2]=E.elements[2],b[S+3]=0,b[S+4]=E.elements[3],b[S+5]=E.elements[4],b[S+6]=E.elements[5],b[S+7]=0,b[S+8]=E.elements[6],b[S+9]=E.elements[7],b[S+10]=E.elements[8],b[S+11]=0):ArrayBuffer.isView(E)?b.set(E.subarray(0,b.length-S),S):E.toArray(b,S)}function u(E,b,S,T){let R=E.value,m=b+"_"+S;if(Array.isArray(R)){T[m]===void 0&&(T[m]=[]);let M=T[m],C=!1;for(let I=0;I<R.length;I++)g(R[I],M,I)===!0&&(C=!0);return C}return g(R,T,m)}function g(E,b,S){if(b[S]===void 0)return typeof E=="number"||typeof E=="boolean"?b[S]=E:ArrayBuffer.isView(E)?b[S]=E.slice():b[S]=E.clone(),!0;{let T=b[S];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return b[S]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function v(E){let b=E.uniforms,S=0,T=16;for(let m=0,M=b.length;m<M;m++){let C=Array.isArray(b[m])?b[m]:[b[m]];for(let I=0,L=C.length;I<L;I++){let F=C[I],O=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(b[m])||Array.isArray(F.value),k=S;for(let H=0,te=O.length;H<te;H++){let X=O[H],j=_(X,G),Me=S%T,Re=Me%j.boundary,$=Me+Re;S+=Re,$!==0&&T-$<j.storage&&(S+=T-$),H===0&&(k=S),S+=j.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((S-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let R=S%T;return R>0&&(S+=T-R),E.__size=S,E.__cache={},this}function _(E,b){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=16,S.storage=48):E.isMatrix4?(S.boundary=16,S.storage=64):E.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(S.boundary=16,S.storage=E.byteLength):He("WebGLRenderer: Unsupported uniform value type.",E),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(E){let b=E.target;b.removeEventListener("dispose",f),e.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function p(){for(let E in a)e.deleteBuffer(a[E]);a={},n={}}return{bind:s,update:o,dispose:p}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function uy(){return Oi===null&&(Oi=new os(cy,16,16,Or,Pi),Oi.name="DFG_LUT",Oi.minFilter=ei,Oi.magFilter=ei,Oi.wrapS=mi,Oi.wrapT=mi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Cl=class{constructor(e={}){let{canvas:t=tp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ci}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=n;let v=u,_=new Set([ul,cl,hl]),f=new Set([ci,zi,Ga,ua,ol,ll]),p=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,R=[],m=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,L=null,F=null,O=null,G=null;this._outputColorSpace=Kt;let k=0,Y=0,H=null,te=-1,X=null,j=new St,Me=new St,Re=null,$=new Xe(0),re=0,we=t.width,De=t.height,Ue=1,se=null,$e=null,st=new St(0,0,we,De),Ae=new St(0,0,we,De),vt=!1,ae=new ka,ce=new kp,ne=!1,Se=!1,Te=new bt,Pe=new U,Ie=new St,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ut(){return H===null?Ue:1}let N=i;function Bt(x,P){return t.getContext(x,P)}let Je,Ct,ue,ft,Ge,We,Nt,w,y,z,Q,q,pe,de,D,ee,ye,Oe,A,ie,Z,he,be;try{let x={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Be,!1),N===null){let P="webgl2";if(N=Bt(P,x),N===null)throw Bt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(x){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Ve("WebGLRenderer: "+x.message),x}function _e(){Je=new m0(N),Je.init(),Z=new iy(N,Je),Ct=new a0(N,Je,e,Z),ue=new ey(N,Je),Ct.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),F=N.createFramebuffer(),O=N.createFramebuffer(),G=N.createFramebuffer(),ft=new _0(N),Ge=new G_,We=new ty(N,Je,ue,Ge,Ct,Z,ft),Nt=new f0(C),w=new gm(N),he=new i0(N,w),y=new g0(N,w,ft,he),z=new x0(N,y,w,he,ft),Oe=new y0(N,Ct,We),D=new n0(Ge),Q=new z_(C,Nt,Je,Ct,he,D),q=new ly(C,Ge),pe=new H_,de=new $_(Je),ye=new t0(C,Nt,ue,z,g,o),ee=new Q_(C,z,Ct),be=new hy(N,ft,Ct,ue),A=new r0(N,Je,ft),ie=new v0(N,Je,ft),ft.programs=Q.programs,C.capabilities=Ct,C.extensions=Je,C.properties=Ge,C.renderLists=pe,C.shadowMap=ee,C.state=ue,C.info=ft}v!==ci&&(M=new M0(v,t.width,t.height,s,r,a));let K=new sy(C,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let x=Je.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Je.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(x){x===void 0||x===Ue||(Ue=x,this.setSize(we,De,!1))},this.getSize=function(x){return x.set(we,De)},this.setSize=function(x,P,W=!0){if(K.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}we=x,De=P,t.width=Math.floor(x*Ue),t.height=Math.floor(P*Ue),W===!0&&(t.style.width=x+"px",t.style.height=P+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(we*Ue,De*Ue).floor()},this.setDrawingBufferSize=function(x,P,W){we=x,De=P,Ue=W,t.width=Math.floor(x*W),t.height=Math.floor(P*W),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(v===ci){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(j)},this.getViewport=function(x){return x.copy(st)},this.setViewport=function(x,P,W,V){x.isVector4?st.set(x.x,x.y,x.z,x.w):st.set(x,P,W,V),ue.viewport(j.copy(st).multiplyScalar(ut()).round())},this.getScissor=function(x){return x.copy(Ae)},this.setScissor=function(x,P,W,V){x.isVector4?Ae.set(x.x,x.y,x.z,x.w):Ae.set(x,P,W,V),ue.scissor(Me.copy(Ae).multiplyScalar(ut()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(x){ue.setScissorTest(vt=x)},this.setOpaqueSort=function(x){se=x},this.setTransparentSort=function(x){$e=x},this.getClearColor=function(x){return x.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,W=!0){let V=0;if(x){let B=!1;if(H!==null){let oe=H.texture.format;B=_.has(oe)}if(B){let oe=H.texture.type,me=f.has(oe),fe=ye.getClearColor(),Ee=ye.getClearAlpha(),ke=fe.r,Ze=fe.g,lt=fe.b;me?(p[0]=ke,p[1]=Ze,p[2]=lt,p[3]=Ee,N.clearBufferuiv(N.COLOR,0,p)):(E[0]=ke,E[1]=Ze,E[2]=lt,E[3]=Ee,N.clearBufferiv(N.COLOR,0,E))}else V|=N.COLOR_BUFFER_BIT}P&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),L=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),M!==null&&M.dispose(),ye.dispose(),pe.dispose(),de.dispose(),We.dispose(),Ge.dispose(),Nt.dispose(),z.dispose(),y.dispose(),he.dispose(),be.dispose(),Q.dispose(),K.dispose(),K.removeEventListener("sessionstart",eh),K.removeEventListener("sessionend",th),Sr.stop()};function Fe(x){x.preventDefault(),Qn("WebGLRenderer: Context Lost."),I=!0}function it(){Qn("WebGLRenderer: Context Restored."),I=!1;let x=ft.autoReset,P=ee.enabled,W=ee.autoUpdate,V=ee.needsUpdate,B=ee.type;_e(),ft.autoReset=x,ee.enabled=P,ee.autoUpdate=W,ee.needsUpdate=V,ee.type=B}function Be(x){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function xe(x){let P=x.target;P.removeEventListener("dispose",xe),ot(P)}function ot(x){_t(x),Ge.remove(x)}function _t(x){let P=Ge.get(x).programs;P!==void 0&&(P.forEach(function(W){Q.releaseProgram(W)}),(x.isShaderMaterial||x.isNodeMaterial)&&Q.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,W,V,B,oe){P===null&&(P=et);let me=B.isMesh&&B.matrixWorld.determinantAffine()<0,fe=fd(x,P,W,V,B);ue.setMaterial(V,me);let Ee=W.index,ke=1;if(V.wireframe===!0){if(Ee=y.getWireframeAttribute(W),Ee===void 0)return;ke=2}let Ze=W.drawRange,lt=W.attributes.position,Ce=Ze.start*ke,dt=(Ze.start+Ze.count)*ke;oe!==null&&(Ce=Math.max(Ce,oe.start*ke),dt=Math.min(dt,(oe.start+oe.count)*ke)),Ee!==null?(Ce=Math.max(Ce,0),dt=Math.min(dt,Ee.count)):lt!=null&&(Ce=Math.max(Ce,0),dt=Math.min(dt,lt.count));let wt=dt-Ce;if(wt<0||wt===1/0)return;he.setup(B,V,fe,W,Ee);let yt,Mt=A;if(Ee!==null&&(yt=w.get(Ee),Mt=ie,Mt.setIndex(yt)),B.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*ut()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(B.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),ue.setLineWidth(Tt*ut()),B.isLineSegments?Mt.setMode(N.LINES):B.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else B.isPoints?Mt.setMode(N.POINTS):B.isSprite&&Mt.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Mt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Tt=B._multiDrawStarts,Le=B._multiDrawCounts,Yt=B._multiDrawCount,Mr=Ee?w.get(Ee).bytesPerElement:1,br=Ge.get(V).currentProgram.getUniforms();for(let Ht=0;Ht<Yt;Ht++)br.setValue(N,"_gl_DrawID",Ht),Mt.render(Tt[Ht]/Mr,Le[Ht])}else if(B.isInstancedMesh)Mt.renderInstances(Ce,wt,B.count);else if(W.isInstancedBufferGeometry){let Tt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,Tt);Mt.renderInstances(Ce,wt,Le)}else Mt.render(Ce,wt)};function Ql(x,P,W,V){L!==null&&x.isNodeMaterial&&L.setObject(V,x),ne===!0&&D.setState(x,W,!1),x.transparent===!0&&x.side===ri&&x.forceSinglePass===!1?(x.side=ti,x.needsUpdate=!0,Ta(x,P,V),x.side=pr,x.needsUpdate=!0,Ta(x,P,V),x.side=ri):Ta(x,P,V)}this.compile=function(x,P,W=null){W===null&&(W=x),L!==null&&L.renderStart(x,P,W),T=de.get(W),T.init(P),m.push(T),W.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),x!==W&&x.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),Se=this.localClippingEnabled,ne=D.init(this.clippingPlanes,Se),ne===!0&&D.setGlobalState(this.clippingPlanes,P),L!==null&&ee.render(T.state.shadowsArray,W,P);let V=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let oe=B.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let fe=oe[me];Ql(fe,W,P,B),V.add(fe)}else Ql(oe,W,P,B),V.add(oe)}),T=m.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(x,P,W=null){let V=this.compile(x,P,W);return new Promise(B=>{function oe(){if(V.forEach(function(me){let fe=Ge.get(me).currentProgram;(fe===void 0||fe.isReady())&&V.delete(me)}),V.size===0){B(x);return}setTimeout(oe,10)}Je.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ns=null;function dd(x){Ns&&Ns(x)}function eh(){Sr.stop()}function th(){Sr.start()}let Sr=new Cu;Sr.setAnimationLoop(dd),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(x){Ns=x,K.setAnimationLoop(x),x===null?Sr.stop():Sr.start()},K.addEventListener("sessionstart",eh),K.addEventListener("sessionend",th),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(x,P);let W=K.enabled===!0&&K.isPresenting===!0,V=M!==null&&(H===null||W)&&M.begin(C,H);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(P),P=K.getCamera()),x.isScene===!0&&x.onBeforeRender(C,x,P,H),T=de.get(x,m.length),T.init(P),T.state.textureUnits=We.getTextureUnits(),m.push(T),Te.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ce.setFromArrayCamera(P):ae.setFromProjectionMatrix(Te,Ri,P.reversedDepth),Se=this.localClippingEnabled,ne=D.init(this.clippingPlanes,Se),S=pe.get(x,R.length),S.init(),R.push(S),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let oe=C.xr.getDepthSensingMesh();oe!==null&&Ds(oe,P,-1/0,C.sortObjects)}Ds(x,P,0,C.sortObjects),S.finish(),L!==null&&L.updateLights(T.state.lightsArray),C.sortObjects===!0&&S.sort(se,$e),tt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,tt&&ye.addToRenderList(S,x),this.info.autoReset===!0&&this.info.reset(),ne===!0&&D.beginShadows();let B=T.state.shadowsArray;if(ee.render(B,x,P),ne===!0&&D.endShadows(),(V&&M.hasRenderPass())===!1){let oe=S.opaque,me=S.transmissive;if(T.setupLights(),P.isArrayCamera){let fe=P.cameras;if(me.length>0)for(let Ee=0,ke=fe.length;Ee<ke;Ee++){let Ze=fe[Ee];rh(oe,me,x,Ze)}tt&&ye.render(x);for(let Ee=0,ke=fe.length;Ee<ke;Ee++){let Ze=fe[Ee];ih(S,x,Ze,Ze.viewport)}}else me.length>0&&rh(oe,me,x,P),tt&&ye.render(x),ih(S,x,P)}H!==null&&Y===0&&(We.updateMultisampleRenderTarget(H),We.updateRenderTargetMipmap(H)),V&&M.end(C),x.isScene===!0&&x.onAfterRender(C,x,P),he.resetDefaultState(),te=-1,X=null,m.pop(),m.length>0?(T=m[m.length-1],We.setTextureUnits(T.state.textureUnits),ne===!0&&D.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,R.pop(),R.length>0?S=R[R.length-1]:S=null,L!==null&&L.renderEnd()};function Ds(x,P,W,V){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){let oe=P.isArrayCamera?ce:ae;if(!x.frustumCulled||x.intersectsFrustum(oe)){V&&Ie.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Te);let me=z.update(x),fe=x.material;fe.visible&&S.push(x,me,fe,W,Ie.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let oe=P.isArrayCamera?ce:ae;if(!x.frustumCulled||x.intersectsFrustum(oe)){let me=z.update(x),fe=x.material;if(V&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ie.copy(x.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ie.copy(me.boundingSphere.center)),Ie.applyMatrix4(x.matrixWorld).applyMatrix4(Te)),Array.isArray(fe)){let Ee=me.groups;for(let ke=0,Ze=Ee.length;ke<Ze;ke++){let lt=Ee[ke],Ce=fe[lt.materialIndex];Ce&&Ce.visible&&S.push(x,me,Ce,W,Ie.z,lt,P)}}else fe.visible&&S.push(x,me,fe,W,Ie.z,null,P)}}}let B=x.children;for(let oe=0,me=B.length;oe<me;oe++)Ds(B[oe],P,W,V)}function ih(x,P,W,V){let{opaque:B,transmissive:oe,transparent:me}=x;T.setupLightsView(W),ne===!0&&D.setGlobalState(C.clippingPlanes,W),V&&ue.viewport(j.copy(V)),B.length>0&&hn(B,P,W),oe.length>0&&hn(oe,P,W),me.length>0&&hn(me,P,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function rh(x,P,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let lt=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Ci(1,1,{generateMipmaps:!0,type:lt?Pi:ci,minFilter:Ir,samples:Math.max(4,Ct.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let B=T.state.transmissionRenderTarget[V.id],oe=V.viewport||j;B.setSize(oe.z*C.transmissionResolutionScale,oe.w*C.transmissionResolutionScale);let me=C.getRenderTarget(),fe=C.getActiveCubeFace(),Ee=C.getActiveMipmapLevel();C.setRenderTarget(B),C.getClearColor($),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),tt&&ye.render(W);let ke=C.toneMapping;C.toneMapping=Zi;let Ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),ne===!0&&D.setGlobalState(C.clippingPlanes,V),hn(x,W,V),We.updateMultisampleRenderTarget(B),We.updateRenderTargetMipmap(B),Je.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ce=0,dt=P.length;Ce<dt;Ce++){let wt=P[Ce],{object:yt,geometry:Mt,material:Tt,group:Le}=wt;if(Tt.side===ri&&yt.layers.test(V.layers)){let Yt=Tt.side;Tt.side=ti,Tt.needsUpdate=!0,ah(yt,W,V,Mt,Tt,Le),Tt.side=Yt,Tt.needsUpdate=!0,lt=!0}}lt===!0&&(We.updateMultisampleRenderTarget(B),We.updateRenderTargetMipmap(B))}C.setRenderTarget(me,fe,Ee),C.setClearColor($,re),Ze!==void 0&&(V.viewport=Ze),C.toneMapping=ke}function hn(x,P,W){let V=P.isScene===!0?P.overrideMaterial:null;for(let B=0,oe=x.length;B<oe;B++){let me=x[B],{object:fe,geometry:Ee,group:ke}=me,Ze=me.material;Ze.allowOverride===!0&&V!==null&&(Ze=V),fe.layers.test(W.layers)&&ah(fe,P,W,Ee,Ze,ke)}}function ah(x,P,W,V,B,oe){L!==null&&B.isNodeMaterial&&L.setObject(x,B),x.onBeforeRender(C,P,W,V,B,oe),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(C,P,W,V,x,oe),B.transparent===!0&&B.side===ri&&B.forceSinglePass===!1?(B.side=ti,B.needsUpdate=!0,C.renderBufferDirect(W,P,V,B,x,oe),B.side=pr,B.needsUpdate=!0,C.renderBufferDirect(W,P,V,B,x,oe),B.side=ri):C.renderBufferDirect(W,P,V,B,x,oe),x.onAfterRender(C,P,W,V,B,oe)}function nh(x){let P=0;for(let W of x)W.texture!==null&&P++;return P}function Ta(x,P,W){P.isScene!==!0&&(P=et);let V=Ge.get(x),B=T.state.lights,oe=T.state.shadowsArray,me=B.state.version,fe=Q.getParameters(x,B.state,oe,P,W,T.state.lightProbeGridArray),Ee=Q.getProgramCacheKey(fe),ke=V.programs;V.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,V.fog=P.fog;let Ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;V.envMap=Nt.get(x.envMap||V.environment,Ze),V.envMapRotation=V.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,ke===void 0&&(x.addEventListener("dispose",xe),ke=new Map,V.programs=ke,V.programVariants=new Map);let lt=ke.get(Ee);if(lt!==void 0){if(V.currentProgram===lt&&V.lightsStateVersion===me)return oh(x,fe),lt}else fe.uniforms=Q.getUniforms(x),L!==null&&x.isNodeMaterial&&L.build(x,W,fe),x.onBeforeCompile(fe,C),lt=Q.acquireProgram(fe,Ee),ke.set(Ee,lt),V.uniforms=fe.uniforms;let Ce=V.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ce.clippingPlanes=D.uniform),oh(x,fe),V.needsLights=gd(x),V.lightsStateVersion=me,V.needsLights&&(Ce.ambientLightColor.value=B.state.ambient,Ce.sunLights.value=B.state.sun,Ce.sunLightShadows.value=B.state.sunShadow,Ce.directionalLights.value=B.state.directional,Ce.directionalLightShadows.value=B.state.directionalShadow,Ce.spotLights.value=B.state.spot,Ce.spotLightShadows.value=B.state.spotShadow,Ce.rectAreaLights.value=B.state.rectArea,Ce.ltc_1.value=B.state.rectAreaLTC1,Ce.ltc_2.value=B.state.rectAreaLTC2,Ce.pointLights.value=B.state.point,Ce.pointLightShadows.value=B.state.pointShadow,Ce.hemisphereLights.value=B.state.hemi,Ce.sunShadowMatrix.value=B.state.sunShadowMatrix,Ce.sunShadowCascade.value=B.state.sunShadowCascade,Ce.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ce.spotLightMatrix.value=B.state.spotLightMatrix,Ce.spotLightMap.value=B.state.spotLightMap,Ce.pointShadowMatrix.value=B.state.pointShadowMatrix),V.numLightProbeGrids=nh(T.state.lightProbeGridArray),V.currentProgram=lt,V.uniformsList=null,lt}function pd(x,P,W,V,B){let oe=Ge.get(x),me=oe.currentProgram.id+","+V+","+B,fe=oe.programVariants.get(me);return fe===void 0?(fe=Ta(x,P,W),oe.programVariants.set(me,fe)):(oe.currentProgram=fe,oe.uniformsList=null,oe.outputColorSpace=V,oe.toneMapping=B),fe}function sh(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=qn.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function oh(x,P){let W=Ge.get(x);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function fd(x,P,W,V,B){P.isScene!==!0&&(P=et),We.resetTextureUnits();let oe=P.fog,me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?P.environment:null,fe=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ke=Nt.get(V.envMap||me,Ee),Ze=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,lt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!W.morphAttributes.position,dt=!!W.morphAttributes.normal,wt=!!W.morphAttributes.color,yt=Zi;V.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(yt=C.toneMapping);let Mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Tt=Mt!==void 0?Mt.length:0,Le=Ge.get(V),Yt=T.state.lights;if(ne===!0&&(Se===!0||x!==X)){let xt=x===X&&V.id===te;D.setState(V,x,xt)}let Mr=!1,br=!1;V.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Yt.state.version||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==ke||V.fog===!0&&Le.fog!==oe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==D.numPlanes||Le.numIntersection!==D.numIntersection)||Le.vertexAlphas!==Ze||Le.vertexTangents!==lt||Le.morphTargets!==Ce||Le.morphNormals!==dt||Le.morphColors!==wt||Le.morphTargetsCount!==Tt||Le.numLightProbeGrids!==nh(T.state.lightProbeGridArray)?Mr=!0:(Le.outputColorSpace!==fe||Le.toneMapping!==yt)&&(br=!0):(Mr=!0,Le.__version=V.version);let Ht=Le.currentProgram;(Mr===!0||br===!0)&&(Ht=br===!0?pd(V,P,B,fe,yt):Ta(V,P,B),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Ht,Le));let cn=!1,or=!1,Er=!1,ht=Ht.getUniforms(),Ot=Le.uniforms;if(ue.useProgram(Ht.program)&&(cn=!0,or=!0,Er=!0),V.id!==te&&(te=V.id,or=!0),cn||X!==x){ue.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ht.setValue(N,"projectionMatrix",x.projectionMatrix),ht.setValue(N,"viewMatrix",x.matrixWorldInverse);let xt=ht.map.cameraPosition;xt!==void 0&&xt.setValue(N,Pe.setFromMatrixPosition(x.matrixWorld)),Ct.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ht.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),X!==x&&(X=x,or=!0,Er=!0)}if(Le.needsLights&&(Yt.state.sunShadowMap.length>0&&ht.setValue(N,"sunShadowMap",Yt.state.sunShadowMap,We),Yt.state.directionalShadowMap.length>0&&ht.setValue(N,"directionalShadowMap",Yt.state.directionalShadowMap,We),Yt.state.spotShadowMap.length>0&&ht.setValue(N,"spotShadowMap",Yt.state.spotShadowMap,We),Yt.state.pointShadowMap.length>0&&ht.setValue(N,"pointShadowMap",Yt.state.pointShadowMap,We)),B.isSkinnedMesh){ht.setOptional(N,B,"bindMatrix"),ht.setOptional(N,B,"bindMatrixInverse");let xt=B.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),ht.setValue(N,"boneTexture",xt.boneTexture,We))}B.isBatchedMesh&&(ht.setOptional(N,B,"batchingTexture"),ht.setValue(N,"batchingTexture",B._matricesTexture,We),ht.setOptional(N,B,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",B._indirectTexture,We),ht.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",B._colorsTexture,We));let xi=W.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&Oe.update(B,W,Ht),(or||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,ht.setValue(N,"receiveShadow",B.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&P.environment!==null&&(Ot.envMapIntensity.value=P.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=uy()),or){if(ht.setValue(N,"toneMappingExposure",C.toneMappingExposure),Le.needsLights&&md(Ot,Er),oe&&V.fog===!0&&q.refreshFogUniforms(Ot,oe),q.refreshMaterialUniforms(Ot,V,Ue,De,T.state.transmissionRenderTarget[x.id]),Le.needsLights&&Le.numLightProbeGrids>0){let xt=b,kt=0;for(let Di of T.state.lightProbeGridArray)Di.texture!==null&&(xt.textures[kt]=Di.texture,xt.min[kt]=Di.boundingBox.min,xt.max[kt]=Di.boundingBox.max,xt.resolution[kt]=Di.resolution,xt.intensity[kt]=Di.intensity,kt++);for(let Di in xt)xt[Di].length=kt;Ot.probesSH.value=xt.textures,Ot.probesMin.value=xt.min,Ot.probesMax.value=xt.max,Ot.probesResolution.value=xt.resolution,Ot.probesIntensity.value=xt.intensity}qn.upload(N,sh(Le),Ot,We)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qn.upload(N,sh(Le),Ot,We),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ht.setValue(N,"center",B.center),ht.setValue(N,"modelViewMatrix",B.modelViewMatrix),ht.setValue(N,"normalMatrix",B.normalMatrix),ht.setValue(N,"modelMatrix",B.matrixWorld),V.uniformsGroups!==void 0){let xt=V.uniformsGroups;for(let kt=0,Di=xt.length;kt<Di;kt++){let hh=xt[kt];be.update(hh,Ht),be.bind(hh,Ht)}}return Ht}function md(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function gd(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(x,P,W){let V=Ge.get(x);V.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ge.get(x.texture).__webglTexture=P,Ge.get(x.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let W=Ge.get(x);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,W=0){H=x,k=P,Y=W;let V=null,B=!1,oe=!1;if(x){let me=Ge.get(x);if(me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(N.FRAMEBUFFER,me.__webglFramebuffer),j.copy(x.viewport),Me.copy(x.scissor),Re=x.scissorTest,ue.viewport(j),ue.scissor(Me),ue.setScissorTest(Re),te=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(x);else if(me.__hasExternalTextures)We.rebindTextures(x,Ge.get(x.texture).__webglTexture,Ge.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ke=x.depthTexture;if(me.__boundDepthTexture!==ke){if(ke!==null&&Ge.has(ke)&&(x.width!==ke.image.width||x.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(x)}}let fe=x.texture;(fe.isData3DTexture||fe.isDataArrayTexture||fe.isCompressedArrayTexture)&&(oe=!0);let Ee=Ge.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ee[P])?V=Ee[P][W]:V=Ee[P],B=!0):x.samples>0&&We.useMultisampledRTT(x)===!1?V=Ge.get(x).__webglMultisampledFramebuffer:Array.isArray(Ee)?V=Ee[W]:V=Ee,j.copy(x.viewport),Me.copy(x.scissor),Re=x.scissorTest}else j.copy(st).multiplyScalar(Ue).round(),Me.copy(Ae).multiplyScalar(Ue).round(),Re=vt;if(W!==0&&(V=F),ue.bindFramebuffer(N.FRAMEBUFFER,V)&&ue.drawBuffers(x,V),ue.viewport(j),ue.scissor(Me),ue.setScissorTest(Re),B){let me=Ge.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,me.__webglTexture,W)}else if(oe){let me=P;for(let fe=0;fe<x.textures.length;fe++){let Ee=Ge.get(x.textures[fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+fe,Ee.__webglTexture,W,me)}}else if(x!==null&&W!==0){let me=Ge.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,W)}te=-1};function lh(x){let P=Ge.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=Ct.textureFormatReadable(x.format),P.__typeReadable=Ct.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,W,V,B,oe,me,fe=0){if(!(x&&x.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ge.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let ke=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Ee);try{let Ze=x.textures[fe],lt=Ze.format,Ce=Ze.type;x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let dt=lh(Ze);if(dt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-V&&W>=0&&W<=x.height-B&&N.readPixels(P,W,V,B,Z.convert(lt),Z.convert(Ce),oe)}finally{ue.bindFramebuffer(N.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(x,P,W,V,B,oe,me,fe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ge.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(P>=0&&P<=x.width-V&&W>=0&&W<=x.height-B){let ke=ue.getBoundFramebuffer(N.READ_FRAMEBUFFER);ue.bindFramebuffer(N.READ_FRAMEBUFFER,Ee);let Ze=x.textures[fe],lt=Ze.format,Ce=Ze.type;x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let dt=lh(Ze);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.bufferData(N.PIXEL_PACK_BUFFER,oe.byteLength,N.STREAM_READ),N.readPixels(P,W,V,B,Z.convert(lt),Z.convert(Ce),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(N.READ_FRAMEBUFFER,ke);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ip(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,oe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(wt),N.deleteSync(yt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,W=0){let V=Math.pow(2,-W),B=Math.floor(x.image.width*V),oe=Math.floor(x.image.height*V),me=P!==null?P.x:0,fe=P!==null?P.y:0;We.setTexture2D(x,0),ue.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,me,fe,B,oe),ue.unbindTexture()},this.copyTextureToTexture=function(x,P,W=null,V=null,B=0,oe=0){let me,fe,Ee,ke,Ze,lt,Ce,dt,wt,yt=x.isCompressedTexture?x.mipmaps[oe]:x.image;if(W!==null)me=W.max.x-W.min.x,fe=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,Ze=W.min.y,lt=W.isBox3?W.min.z:0;else{let ht=Math.pow(2,-B);me=Math.floor(x.width*ht),fe=Math.floor(x.height*ht),x.isDataArrayTexture?Ee=yt.depth:x.isData3DTexture?Ee=Math.floor(yt.depth*ht):Ee=1,ke=0,Ze=0,lt=0}V!==null?(Ce=V.x,dt=V.y,wt=V.z):(Ce=0,dt=0,wt=0);let Mt=Z.convert(P.format),Tt=Z.convert(P.type),Le;P.isData3DTexture?(We.setTexture3D(P,0),Le=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(We.setTexture2DArray(P,0),Le=N.TEXTURE_2D_ARRAY):(We.setTexture2D(P,0),Le=N.TEXTURE_2D),ue.activeTexture(N.TEXTURE0),ue.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),ue.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ue.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let Yt=ue.getParameter(N.UNPACK_ROW_LENGTH),Mr=ue.getParameter(N.UNPACK_IMAGE_HEIGHT),br=ue.getParameter(N.UNPACK_SKIP_PIXELS),Ht=ue.getParameter(N.UNPACK_SKIP_ROWS),cn=ue.getParameter(N.UNPACK_SKIP_IMAGES);ue.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,lt);let or=x.isDataArrayTexture||x.isData3DTexture,Er=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let ht=Ge.get(x),Ot=Ge.get(P),xi=Ge.get(ht.__renderTarget),xt=Ge.get(Ot.__renderTarget);ue.bindFramebuffer(N.READ_FRAMEBUFFER,xi.__webglFramebuffer),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let kt=0;kt<Ee;kt++)or&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.get(x).__webglTexture,B,lt+kt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.get(P).__webglTexture,oe,wt+kt)),N.blitFramebuffer(ke,Ze,ke+me,Ze+fe,Ce,dt,Ce+me,dt+fe,N.DEPTH_BUFFER_BIT,N.NEAREST);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||Ge.has(x)){let ht=Ge.get(x),Ot=Ge.get(P);ue.bindFramebuffer(N.READ_FRAMEBUFFER,O),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let xi=0;xi<Ee;xi++)or?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ht.__webglTexture,B,lt+xi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,B),Er?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.__webglTexture,oe,wt+xi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,oe),B!==0?N.blitFramebuffer(ke,Ze,ke+me,Ze+fe,Ce,dt,Ce+me,dt+fe,N.COLOR_BUFFER_BIT,N.NEAREST):Er?N.copyTexSubImage3D(Le,oe,Ce,dt,wt+xi,ke,Ze,me,fe):N.copyTexSubImage2D(Le,oe,Ce,dt,ke,Ze,me,fe);ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Er?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Le,oe,Ce,dt,wt,me,fe,Ee,Mt,Tt,yt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,oe,Ce,dt,wt,yt.width,yt.height,Ee,Mt,yt.data):N.texSubImage3D(Le,oe,Ce,dt,wt,me,fe,Ee,Mt,Tt,yt):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,oe,Ce,dt,me,fe,Mt,Tt,yt.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,oe,Ce,dt,yt.width,yt.height,Mt,yt.data):N.texSubImage2D(N.TEXTURE_2D,oe,Ce,dt,me,fe,Mt,Tt,yt);ue.pixelStorei(N.UNPACK_ROW_LENGTH,Yt),ue.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mr),ue.pixelStorei(N.UNPACK_SKIP_PIXELS,br),ue.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),ue.pixelStorei(N.UNPACK_SKIP_IMAGES,cn),oe===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Le),ue.unbindTexture()},this.initRenderTarget=function(x){Ge.get(x).__webglFramebuffer===void 0&&We.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?We.setTextureCube(x,0):x.isData3DTexture?We.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?We.setTexture2DArray(x,0):We.setTexture2D(x,0),ue.unbindTexture()},this.resetState=function(){k=0,Y=0,H=null,ue.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var ku=new URL("../models/",import.meta.url).href,Ft={dress:{slot:"top",who:"f",full:!0,hem:.32,lo:.26,ar:"\u0641\u0633\u062A\u0627\u0646 \u0628\u062D\u0632\u0627\u0645",en:"Belted dress",fabric:"crepe"},maxi:{slot:"top",who:"f",full:!0,hem:.03,lo:0,ar:"\u0641\u0633\u062A\u0627\u0646 \u0633\u0647\u0631\u0629",en:"Evening gown",fabric:"satin"},abaya:{slot:"top",who:"f",full:!0,hem:.03,lo:0,ar:"\u0639\u0628\u0627\u064A\u0629 \u0645\u0637\u0631\u0651\u0632\u0629",en:"Embroidered abaya",fabric:"crepe"},trench:{slot:"top",who:"f",hem:.45,lo:.38,ar:"\u0645\u0639\u0637\u0641 \u0628\u062D\u0632\u0627\u0645",en:"Belted coat",fabric:"cotton"},sweater:{slot:"top",who:"f",hem:1,lo:.8,ar:"\u0643\u0646\u0632\u0629 \u0645\u062D\u0628\u0648\u0643\u0629",en:"Knit sweater",fabric:"knit"},blouse:{slot:"top",who:"f",hem:1.04,tuck:!0,lo:.8,ar:"\u0628\u0644\u0648\u0632\u0629 \u0628\u0631\u0628\u0637\u0629",en:"Bow blouse",fabric:"satin"},topf:{slot:"top",who:"f",hem:1.04,tuck:!0,lo:.8,ar:"\u062A\u0648\u0628 \u0628\u0623\u0643\u0645\u0627\u0645 \u0642\u0635\u064A\u0631\u0629",en:"Short-sleeve top",fabric:"cotton"},skirt:{slot:"bottom",who:"f",hem:.38,lo:.76,ar:"\u062A\u0646\u0648\u0631\u0629 \u0648\u0627\u0633\u0639\u0629",en:"Flowing skirt",fabric:"satin"},pleated:{slot:"bottom",who:"f",hem:.33,lo:.72,ar:"\u062A\u0646\u0648\u0631\u0629 \u0628\u0644\u064A\u0633\u064A\u0647",en:"Pleated skirt",fabric:"crepe"},wide:{slot:"bottom",who:"f",hem:.05,lo:.44,ar:"\u0628\u0646\u0637\u0644\u0648\u0646 \u0648\u0627\u0633\u0639",en:"Wide-leg trousers",fabric:"crepe"},jeansf:{slot:"bottom",who:"f",hem:.12,lo:.52,ar:"\u062C\u064A\u0646\u0632 \u0628\u062E\u0635\u0631 \u0639\u0627\u0644\u064D",en:"High-waist jeans",fabric:"denim"},heel:{slot:"shoes",who:"f",ar:"\u062D\u0630\u0627\u0621 \u0628\u0643\u0639\u0628",en:"Heels",fabric:"leather"},longboot:{slot:"shoes",who:"f",ar:"\u0628\u0648\u062A \u0637\u0648\u064A\u0644",en:"Tall boots",fabric:"suede"},sneakerf:{slot:"shoes",who:"f",clip:.082,ar:"\u0633\u0646\u064A\u0643\u0631\u0632 \u0646\u0633\u0627\u0626\u064A",en:"Women's sneakers",fabric:"leather"},hijab:{slot:"head",who:"f",ar:"\u062D\u062C\u0627\u0628",en:"Hijab",fabric:"crepe"},jacket:{slot:"top",who:"m",hem:.95,lo:.8,ar:"\u062C\u0627\u0643\u064A\u062A \u0628\u0633\u062D\u0651\u0627\u0628",en:"Zip jacket",fabric:"suede"},shirt:{slot:"top",who:"m",hem:.84,lo:.74,ar:"\u0642\u0645\u064A\u0635 \u0628\u0623\u0632\u0631\u0627\u0631",en:"Overshirt",fabric:"cotton"},hoodie:{slot:"top",who:"m",hem:.94,lo:.8,ar:"\u0647\u0648\u062F\u064A",en:"Hoodie",fabric:"fleece"},tee:{slot:"top",who:"m",hem:.84,lo:.76,ar:"\u062A\u064A\u0634\u064A\u0631\u062A",en:"T-shirt",fabric:"cotton"},coat:{slot:"top",who:"m",hem:.49,lo:.42,ar:"\u0645\u0639\u0637\u0641 \u0637\u0648\u064A\u0644",en:"Long coat",fabric:"wool"},thobe:{slot:"top",who:"m",full:!0,hem:.09,lo:.06,ar:"\u062B\u0648\u0628",en:"Thobe",fabric:"linen"},trousers:{slot:"bottom",who:"m",hem:.07,lo:.5,ar:"\u0628\u0646\u0637\u0644\u0648\u0646 \u0628\u0643\u0633\u0631\u0627\u062A",en:"Pleated trousers",fabric:"wool"},jeans:{slot:"bottom",who:"m",hem:.08,lo:.5,ar:"\u062C\u064A\u0646\u0632",en:"Jeans",fabric:"denim"},shorts:{slot:"bottom",who:"m",hem:.49,lo:.9,ar:"\u0634\u0648\u0631\u062A",en:"Shorts",fabric:"cotton"},sneaker:{slot:"shoes",who:"m",clip:.088,ar:"\u0633\u0646\u064A\u0643\u0631\u0632",en:"Sneakers",fabric:"leather"},boot:{slot:"shoes",who:"m",clip:.175,ar:"\u0628\u0648\u062A \u062A\u0634\u064A\u0644\u0633\u064A",en:"Chelsea boots",fabric:"leather"},cap:{slot:"head",who:"m",ar:"\u0642\u0628\u0639\u0629",en:"Cap",fabric:"cotton"}},ms=[9,-9],fs=[-9,9];function gs(e){let t=Ft[e.top],i=Ft[e.bottom],r=Ft[e.shoes],a=t?.full?t.hem:i?.hem;return{top:t?.tuck&&i?[1.083,9,.15]:fs,bottom:!t||t.tuck?fs:t.full?ms:[-9,t.hem+.01],shoes:r&&a!==void 0?[-9,a+.022]:fs,head:fs,body:[r?.clip??-9,9]}}var _r=(e,t,i=t,r=-99)=>e.material.forEach(a=>{let n=a.userData.clip;n&&(n.uA.value.set(t[0],t[1],t[2]??9),n.uB.value.set(i[0],i[1],i[2]??9),n.uL.value=r)}),Wu=()=>({uA:{value:new U(-9,9,9)},uB:{value:new U(-9,9,9)},uL:{value:-99}}),Xu="uniform vec3 uA,uB;uniform float uL;varying float vX;",ju="vec3 cl=vY>uL?uA:uB;if((vY<cl.x&&abs(vX)<cl.z)||vY>cl.y)discard;",qu=e=>{let t=e.userData.clip=Wu();return e.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying float vY;varying float vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vY=position.y;vX=position.x;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vY;`+Xu).replace("#include <map_fragment>",`#include <map_fragment>
`+ju)},e.customProgramCacheKey=()=>"clipped",e},rn={suede:{ar:"\u0634\u0645\u0648\u0627\u0647",en:"Suede",s:.1,n:1.1,r:.96,sh:.45,cr:.09,mo:.22},cotton:{ar:"\u0642\u0637\u0646",en:"Cotton",s:.05,n:.8,r:.94,sh:.08,cr:.04,mo:.02},denim:{ar:"\u062F\u0646\u064A\u0645",en:"Denim",s:.055,n:1.1,r:.92,sh:.04,cr:.08,mo:.2},knit:{ar:"\u0645\u062D\u0628\u0648\u0643",en:"Knit",s:.12,n:1.4,r:.97,sh:.25,cr:.03,mo:.04},fleece:{ar:"\u0641\u0644\u064A\u0633",en:"Fleece",s:.09,n:1.1,r:.98,sh:.22,cr:.04,mo:.04},leather:{ar:"\u062C\u0644\u062F",en:"Leather",s:.07,n:.7,r:.5,sh:0,cc:.2,cr:.05,mo:.16},wool:{ar:"\u0635\u0648\u0641",en:"Wool",s:.1,n:1.1,r:.97,sh:.2,cr:.035,mo:.06},satin:{ar:"\u0633\u0627\u062A\u0627\u0646",en:"Satin",s:.05,n:.3,r:.52,sh:.7,cr:.04,mo:.02},crepe:{ar:"\u0643\u0631\u064A\u0628",en:"Crepe",s:.05,n:.7,r:.86,sh:.12,cr:.06,mo:.04},linen:{ar:"\u0643\u062A\u0627\u0646",en:"Linen",s:.1,n:.9,r:.95,sh:.06,cr:.06,mo:.03}},$u={v:"?v=3"},Pl=new Map,Ll=new Map,dy=new Ml;function vs(e){return Pl.has(e)||Pl.set(e,(async()=>{let t=await fetch(ku+e+".bin"+$u.v);if(!t.ok)throw new Error("model "+e);let i=new Uint8Array(await t.arrayBuffer()),r=i[0]===31&&i[1]===139?await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():i.buffer,a=new DataView(r).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a))),s=new Uint8Array(r),o=4+a,l=n.n,h=(b,S,T,R)=>{let m=new Float32Array(l*b);for(let M=0;M<b;M++){let C=0;for(let I=0;I<l;I++){let L=s[o+I]|s[o+l+I]<<8;C=C+(L&1?-(L+1>>1):L>>1)&65535,m[I*b+M]=T[M]+C/S*(R[M]-T[M])}o+=l*2}return m},c=h(3,32767,n.lo,n.hi),d=h(2,16383,n.ulo,n.uhi),u=h(2,8191,[0,0],[1,1]),g=new Int8Array(l*4);for(let b=0;b<4;b++){let S=0;for(let T=0;T<l;T++)S=S+s[o++]<<24>>24,g[T*4+b]=S}let v=l>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let b=0,S=0,T=n.i;b<T;b++){let R=S-(s[o+b]|s[o+T+b]<<8|s[o+2*T+b]<<16);v[b]=R,R>=S&&(S=R+1)}o+=n.i*4;let _=n.hl?h(3,4095,n.hl,n.hh):new Float32Array(l*3),f=new ii,p=new Int8Array(l*4),E=new Uint8Array(l);for(let b=0;b<l;b++)p[b*4]=g[b*4],p[b*4+1]=g[b*4+1],p[b*4+2]=g[b*4+2],E[b]=g[b*4+3]*2;return f.setAttribute("position",new zt(c,3)),f.setAttribute("normal",new zt(p,4,!0)),f.setAttribute("uv",new zt(d,2)),f.setAttribute("uv1",new zt(u,2)),f.setAttribute("hang",new zt(_,3)),f.setAttribute("ao",new zt(E,1,!0)),f.setIndex(new zt(v,1)),n.g.forEach((b,S)=>f.addGroup(b[1],b[2],S)),f.userData=n,f.computeBoundingBox(),f.computeBoundingSphere(),f})()),Pl.get(e)}function tn(e,t=!0,i=!1){return Ll.has(e)||Ll.set(e,new Promise(r=>dy.load(/^(data:|blob:|https?:|\/)/.test(e)?e:ku+e+$u.v,a=>{a.wrapS=a.wrapT=t?Ur:mi,a.anisotropy=8,a.colorSpace=i?Kt:Ti,r(a)},void 0,()=>r(null)))),Ll.get(e)}var py,Li=()=>py||=(()=>{let e=new os(new Uint8Array([204,0,0,255]),1,1);return e.needsUpdate=!0,e})();function fy(e){let t=new cs({side:ri,roughness:.9,metalness:0}),i=t.userData.clip=Wu(),r=t.userData.u={uFab:{value:Li()},uOv:{value:Li()},uPr:{value:Li()},uS:{value:20},uN:{value:1},uSt:{value:new Xe("#fff")},uBox:{value:new St(-.5,.5,0,1)},uP:{value:new St(0,1.3,.2,0)},uAo:{value:1},uTex:{value:new le(1/2048,1/1024)},uSw:{value:new U(0,0,1.5)},uHang:{value:0},uCr:{value:Li()},uM:{value:new le(.4,.1)}};return t.onBeforeCompile=a=>{Object.assign(a.uniforms,r,i),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1;attribute float ao;attribute vec3 hang;uniform vec3 uSw;uniform float uHang;varying vec2 vU0;varying vec2 vU1;varying float vAo;varying float vY;varying float vX;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU0=uv;vU1=uv1;vAo=ao;vY=position.y;vX=position.x;transformed+=hang*uHang;float hw=max(0.,uSw.z-position.y);transformed.x+=uSw.x*hw*hw;transformed.z+=uSw.y*hw*hw;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU0;varying vec2 vU1;varying float vAo;varying float vY;${Xu}uniform sampler2D uFab,uOv,uPr,uCr;uniform vec2 uM;uniform float uS,uN,uAo;uniform vec3 uSt;uniform vec4 uBox,uP;uniform vec2 uTex;
vec3 pn(vec3 e,vec3 N,vec2 uv,vec3 m){vec3 a=dFdx(e),b=dFdy(e);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a);vec3 t=p*c.x+q*d.x,w=p*c.y+q*d.y;float k=max(dot(t,t),dot(w,w));k=k==0.?0.:inversesqrt(k);return normalize(t*(m.x*k)+w*(m.y*k)+N*m.z);}
float ovStitch;`).replace("#include <map_fragment>",`${ju}vec3 fb=texture2D(uFab,vU0*uS).rgb;vec3 ov=texture2D(uOv,vU1).rgb;vec3 cr=texture2D(uCr,vU0*2.3).rgb;diffuseColor.rgb*=1.+uM.y*(cr.b*2.-1.);
float shade=clamp(ov.r/.8,0.,1.25);diffuseColor.rgb*=(fb.b/.8)*mix(1.,shade,.85);ovStitch=smoothstep(.35,.8,ov.g);diffuseColor.rgb=mix(diffuseColor.rgb,uSt,ovStitch);
if(uP.w>.5&&vU1.x<.5){vec2 w=vec2(mix(uBox.x,uBox.y,vU1.x*2.),mix(uBox.z,uBox.w,vU1.y));vec2 q=(w-uP.xy)/uP.z+.5;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 p=texture2D(uPr,q);diffuseColor.rgb=mix(diffuseColor.rgb,p.rgb*(.75+.25*fb.b/.8),p.a);}}
if(!gl_FrontFacing)diffuseColor.rgb*=.5;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),.7*step(abs(vY-uL),.0035));`).replace("#include <normal_fragment_maps>",`vec3 mn;mn.xy=(texture2D(uFab,vU0*uS).rg*2.-1.)*uN+(cr.rg*2.-1.)*uM.x;mn.z=sqrt(max(.05,1.-dot(mn.xy,mn.xy)));normal=pn(-vViewPosition,normal,vU0,mn);
vec2 hg=vec2(texture2D(uOv,vU1-vec2(uTex.x,0.)).r-texture2D(uOv,vU1+vec2(uTex.x,0.)).r,texture2D(uOv,vU1-vec2(0.,uTex.y)).r-texture2D(uOv,vU1+vec2(0.,uTex.y)).r)*1.1;if(vU1.x>.5)hg.x=hg.x;normal=pn(-vViewPosition,normal,vU1,normalize(vec3(hg,1.)));`).replace("#include <aomap_fragment>","float aoV=mix(1.,vAo*vAo*(1.6-.6*vAo),uAo);reflectedLight.indirectDiffuse*=aoV;reflectedLight.indirectSpecular*=aoV;reflectedLight.directDiffuse*=mix(1.,aoV,.55);reflectedLight.directSpecular*=aoV;")},t.customProgramCacheKey=()=>"cloth",t}var my,gy=()=>my||=(()=>{let e=document.createElement("canvas");e.width=4,e.height=32;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,4,32),t.fillStyle="#4a4a4a",t.fillRect(0,10,4,12);let i=new vl(e);return i.wrapS=i.wrapT=Ur,i.repeat.set(1,260),i.anisotropy=8,i})(),vy=e=>qu(new hs({color:e,metalness:.9,roughness:.32,side:ri,map:gy()})),Sa=e=>{let t=new Xe(e);return .2126*t.r+.7152*t.g+.0722*t.b},Qa=(e,t)=>{let i=new Xe(e),r={};return i.getHSL(r),i.setHSL(r.h,r.s,Math.max(0,Math.min(1,r.l*t))),i},en=(e,t,i,r,a,n)=>{let s=rn[t]||{s:.06,n:1,r:.95,sh:.2},o=e.userData.u;e.color.set(i),e.roughness=s.r,e.sheen=s.sh||0,e.sheenRoughness=.55,e.sheenColor.set(i).lerp(new Xe("#fff"),.25),e.clearcoat=s.cc||0,e.clearcoatRoughness=.45,o.uS.value=1/s.s,o.uN.value=s.n,a&&o.uSt.value.set(a),o.uBox.value.set(...n),o.uM.value.set(s.cr??.1,s.mo??.08)};async function Ma(e){let t=await vs(e.model),i=t.userData,r=i.g.map(([s])=>s===2?vy("#c9c6bf"):fy(s)),a=new gi(t,r);a.castShadow=a.receiveShadow=!0,a.userData={look:{}};let n=await tn(e.model+".webp",!1);return r.forEach((s,o)=>{i.g[o][0]===0&&n&&(s.userData.u.uOv.value=n)}),await Ul(a,e),a}async function Ul(e,t){let i=e.geometry.userData,r=e.userData.look={...e.userData.look,...t},a=Ft[r.model],n=a.slot==="shoes",s=r.fabric||a.fabric,o=r.color||"#777",l=r.trim||(n?/^sneaker/.test(r.model)?"#f1eee6":r.model==="heel"?Qa(o,.75).getStyle():"#1c1917":Qa(o,.82).getStyle()),h=r.stitch||Qa(o,Sa(o)>.4?.72:1.5).getStyle(),[c,d,u]=await Promise.all([tn("f_"+s+".webp"),tn(n?"f_leather.webp":"f_rib.webp"),tn("f_crumple.webp")]);i.g.forEach(([_],f)=>{let p=e.material[f];if(_===2){p.color.set(r.metal||(/^(shirt|thobe|coat|trousers|blouse|trench|wide)$/.test(r.model)?Qa(o,Sa(o)>.5?.8:.45).getStyle():"#cfccc4"));let b=/^(shirt|thobe|coat|trousers|blouse|trench|wide)$/.test(r.model)&&!r.metal;p.metalness=b?0:.9,p.roughness=b?.35:.3;return}let E=p.userData.u;if(E.uCr.value=u||Li(),_===4&&(en(p,"cotton",h,h,h,i.box),E.uFab.value=c||Li(),E.uM.value.set(0,0),E.uAo.value=.3),_===0&&(en(p,s,o,1,h,i.box),E.uFab.value=c||Li()),_===1&&r.model==="maxi"){en(p,s,l,0,h,i.box),E.uFab.value=c||Li();return}_===1&&(en(p,n?"leather":"",l,0,h,i.box),E.uFab.value=d||Li(),n&&(E.uN.value=.15,p.roughness=.7,p.clearcoat=0)),_===3&&(en(p,"fleece",n?Qa(o,.6).getStyle():"#f0ece2",0,h,i.box),E.uFab.value=c||Li())});let g=e.material[i.g.findIndex(_=>_[0]===0)].userData.u,v=r.print?await tn(r.print,!1,!0):null;return g.uPr.value=v||Li(),g.uP.value.set(r.printX||0,r.printY||1.27,r.printS||.22,v?1:0),e}var _s=(e,t)=>e.material.forEach(i=>{i.userData.u&&(i.userData.u.uHang.value=t)});function Vr(e){e.material.forEach(t=>t.dispose())}async function Il(e="#3a3634",t="m"){let i=new gi(await vs(t==="f"?"bodyf":"body"),[qu(new cs({color:e,roughness:.5,clearcoat:.2,clearcoatRoughness:.45}))]);return i.castShadow=i.receiveShadow=!0,i}async function Ol(e){let t=await Il(e,"f");return _r(t,[1.375,9]),t}function Fl(e){let t=new as,i=new qa(e),r=(n,s,o,l,h,c,d)=>{let u=new gi(new Ya(o,l),new ss({color:new Xe(n).multiplyScalar(s),side:ri}));u.position.set(h,c,d),u.lookAt(0,0,0),t.add(u)};t.background=new Xe("#8f9291"),r("#fff6ea",9,3,5,-5,4,4),r("#e6eeff",3,3,6,6,2,2),r("#ffffff",4,8,2,0,7,0),r("#3a3632",1,14,14,0,-5,0);let a=i.fromScene(t,.03).texture;return i.dispose(),a}function Bl(e,t,i=2048){let r=new bl(t?"#7f8ea6":"#ffffff",t?"#1b1a19":"#a9a49b",t?.42:.62),a=new us(t?"#ffe9cf":"#fffaf3",t?2.6:2.35),n=new us(t?"#7fa0d8":"#dfe8ff",t?.8:.4);return a.position.set(-2.3,3.5,2.5),n.position.set(3,1.6,.6),a.castShadow=!0,a.shadow.mapSize.set(i,i),Object.assign(a.shadow.camera,{left:-1.7,right:1.7,top:1.5,bottom:-1.5,near:.5,far:8}),a.target.position.set(0,1,0),a.shadow.radius=5,a.shadow.bias=-6e-4,a.shadow.normalBias=.012,a.shadow.intensity=t?.8:.62,e.add(r,a,n,a.target),[r,a,n]}var Nl,Hu=Promise.resolve(),Dl=new Map;function zl(e,t=360){let i=JSON.stringify([e.model,e.fabric,e.color,e.trim,e.stitch,e.print,e.printY,e.printS,t]);return Dl.has(i)||Dl.set(i,Hu=Hu.catch(()=>{}).then(async()=>{if(!Nl){let f=new Cl({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),p=new as,E=new Qt(20,1,.1,30);f.toneMapping=$a,f.shadowMap.enabled=!0,f.shadowMap.type=Nr,p.environment=Fl(f),p.environmentIntensity=.3,Bl(p,!1,1024),Nl={r:f,s:p,c:E}}let{r,s:a,c:n}=Nl;r.setSize(t,t,!1);let s=await Ma(e),o=new Pr,l=Ft[e.model].slot;o.add(s),a.add(o);let h=e.model==="hijab"&&await Ol("#4a4643");o.rotation.y=l==="shoes"?-.95:l==="head"?.55:-.28,l==="top"&&(s.scale.z=.72,_s(s,1)),o.updateMatrixWorld(!0);let c=new vr().setFromObject(o,!1);h&&o.add(h);let d=c.getCenter(new U),u=c.getSize(new U),g=l==="shoes"?.55:l==="head"?.1:.06,v=Math.max(u.x,u.y)*(l==="shoes"?.52:.54)/Math.tan(Math.PI/18)+u.z/2;n.position.set(d.x,d.y+v*g,d.z+v),n.lookAt(d),r.render(a,n);let _=r.domElement.toDataURL("image/webp",.9);return a.remove(o),Vr(s),h&&Vr(h),_})),Dl.get(i)}var er=ve.Vector3,si=ve.MathUtils.clamp,jt=ve.MathUtils.lerp,vi=1.735,Gt={io:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,out:e=>1-(1-e)**3,in:e=>e*e*e,back:e=>1+2.1*(e-1)**3+1.1*(e-1)**2},_y={top:0,bottom:.49,shoes:1.02,head:-.55},Yu=e=>_y[Ft[e.model].slot]-(Ft[e.model].slot==="bottom"&&Ft[e.model].who==="f"?.05:0),yy={top:1,bottom:1,shoes:1.45,head:1.5},xy=["top","bottom","shoes","head"],Sy={top:.6,bottom:.72,shoes:1,head:1},ba=matchMedia("(prefers-reduced-motion: reduce)").matches,ys=class{constructor(t,i={}){this.o=i,this.cv=t;let r=this.r=new ve.WebGLRenderer({canvas:t,antialias:!0,powerPreference:"high-performance"});r.toneMapping=ve.NeutralToneMapping,r.shadowMap.enabled=!0,r.shadowMap.type=ve.PCFShadowMap,r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.s=new ve.Scene,this.c=new ve.PerspectiveCamera(26,1,.1,40),this.s.environment=Fl(r),this.small=Math.min(innerWidth,innerHeight)<700,this.tw=new Set,this.pos=0,this.vel=0,this.goal=0,this.items=[],this.mode="rail",this.worn={},this.bodies={},this.yaw=0,this.yv=0,this.tilt=0,this.tiltOn=!1,this.up=0,this.tab="top",this.dirty=!0,this.view={x:0,y:1.3,w:1,h:1.2},this.cur={...this.view,cx:0,cy:0,d:4},this.rect={x:0,y:0,w:1,h:1},this.room(),this.railG=new ve.Group,this.s.add(this.railG),this.buildRail(),this.doll=new ve.Group,this.doll.position.y=-2.6,this.doll.visible=!1,this.s.add(this.doll),this.input(),addEventListener("resize",()=>this.size()),this.size();let a=performance.now(),n=s=>{this.raf=requestAnimationFrame(n);let o=Math.min(.05,(s-a)/1e3);a=s,!document.hidden&&!this.paused&&this.step(o)};this.raf=requestAnimationFrame(n)}room(){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d"),r=i.createRadialGradient(118,118,10,128,128,150);r.addColorStop(0,"#fff"),r.addColorStop(.35,"#f4f4f4"),r.addColorStop(1,"#b4b1ae"),i.fillStyle=r,i.fillRect(0,0,256,256);let a=new ve.CanvasTexture(t);a.colorSpace=ve.SRGBColorSpace,this.wall=new ve.Mesh(new ve.PlaneGeometry(9,7),new ve.MeshStandardMaterial({roughness:1,map:a})),this.wall.position.set(0,1.6,-.46);let n=new ve.Mesh(new ve.PlaneGeometry(40,12),this.farM=new ve.MeshStandardMaterial({roughness:1}));n.position.set(0,5,-.47),this.s.add(n),this.wall.receiveShadow=!0,this.floor=new ve.Mesh(new ve.PlaneGeometry(30,10),new ve.MeshStandardMaterial({roughness:.85})),this.floor.rotation.x=-Math.PI/2,this.floor.position.z=4.54,this.floor.receiveShadow=!0;let s=new ve.Mesh(new ve.BoxGeometry(30,.09,.022),this.baseM=new ve.MeshStandardMaterial({roughness:.8}));s.position.set(0,.045,-.45),s.receiveShadow=!0;let o=document.createElement("canvas");o.width=512,o.height=512;let l=o.getContext("2d");l.filter="blur(5px)",l.transform(1,.16,-.34,1,120,-10),l.fillStyle="#fff";for(let h=0;h<2;h++)for(let c=0;c<3;c++)l.fillRect(40+h*148,40+c*132,132,118);this.win=new ve.Mesh(new ve.PlaneGeometry(3.6,3.6),new ve.MeshBasicMaterial({map:new ve.CanvasTexture(o),transparent:!0,opacity:.05,color:"#fff1dc",blending:ve.AdditiveBlending,depthWrite:!1})),this.win.position.set(.35,1.75,-.452),this.s.add(this.wall,this.floor,s,this.win)}theme({wall:t="#ecd9ca",wall_night:i="#4c5056",body:r="#3b3836",rail:a="#8f8a82",night:n=!1}){(this.L||[]).forEach(o=>this.s.remove(o)),this.L=Bl(this.s,n,this.small?1536:2048);let s=new ve.Color(n?i:t);this.s.background=s.clone(),this.wall.material.color.copy(s),this.farM.color.copy(s).multiplyScalar(.47),this.floor.material.color.copy(s).multiplyScalar(n?.8:.88),this.baseM.color.copy(s).multiplyScalar(n?1.25:1.04),this.s.environmentIntensity=n?.2:.3,this.sampled=!1,this.win.visible=!n,this.bodyC=r,Object.values(this.bodies).forEach(o=>o.material[0].color.set(r)),this.metal.color.set(a).lerp(new ve.Color("#d8c8b0"),n?.3:0),this.dirty=!0}buildRail(){this.metal=new ve.MeshStandardMaterial({color:"#23211f",metalness:.75,roughness:.3}),this.wood=new ve.MeshStandardMaterial({color:"#7a4c2c",roughness:.45});let t=(a,n=this.metal)=>{let s=new ve.Mesh(a,n);return s.castShadow=s.receiveShadow=!0,s},i=t(new ve.CylinderGeometry(.0068,.0068,14,16));i.rotation.z=Math.PI/2,i.position.y=vi,this.bar=new ve.Group,this.bar.add(i);for(let a of[-4.2,-1.4,1.4,4.2]){let n=t(new ve.CylinderGeometry(.0055,.0055,.46,10));n.rotation.x=Math.PI/2,n.position.set(a,vi,-.23),this.bar.add(n)}this.shelf=new ve.Group;let r=t(new ve.BoxGeometry(14,.03,.46),this.wood);r.position.set(0,1,-.1),this.shelf.add(r),this.shelf.visible=!1,this.railG.add(this.bar,this.shelf)}hanger(t){let i=new ve.Group,r=(s,o)=>{let l=new ve.Mesh(s,o);return l.castShadow=!0,i.add(l),l},a=s=>new ve.CatmullRomCurve3(s.map(o=>new er(...o))),n=[[0,t==="top"?1.535:1.615,0],[0,vi-.075,0],[.002,vi-.05,0],[.018,vi-.022,0],[.0215,vi,0],[.014,vi+.0165,0],[0,vi+.0215,0],[-.014,vi+.0165,0],[-.0205,vi+.004,0]];if(r(new ve.TubeGeometry(a(n),60,.0019,8),this.metal),t==="top"){let s=r(new ve.TubeGeometry(a([[-.188,1.432,.012],[-.15,1.462,.004],[-.07,1.505,-.004],[0,1.528,-.006],[.07,1.505,-.004],[.15,1.462,.004],[.188,1.432,.012]]),40,.0125,12),this.wood);s.scale.z=1.1}else{let s=r(new ve.CylinderGeometry(.0045,.0045,.33,10),this.metal);s.rotation.z=Math.PI/2,s.position.y=1.615;for(let l of[-.115,.115])r(new ve.BoxGeometry(.03,.085,.03),this.wood).position.set(l,1.578,0);let o=r(new ve.TubeGeometry(a([[-.16,1.615,0],[-.06,1.645,0],[0,1.668,0],[.06,1.645,0],[.16,1.615,0]]),24,.0022,6),this.metal);o.castShadow=!1}return i}async rail(t,i=0,r="top"){let a=this.run=Symbol(),n=this.items;this.tab=r;let s=r==="shoes"||r==="head";n.forEach((h,c)=>this.tween(.32,d=>{h.out=d},Gt.in,()=>{this.railG.remove(h.g),h.mesh&&Vr(h.mesh)})),this.items=t.map(h=>({...h,slot:Ft[h.look.model].slot,g:new ve.Group,a:0,av:0,in:0,out:0})),this.pos=this.goal=si(i,0,Math.max(0,t.length-1)),this.vel=0,this.items.forEach(h=>{h.g.visible=!1,this.railG.add(h.g)}),this.tween(.3,h=>{let c=s?h:1-h;this.shelf.position.y=(1-(s?h:1-h))*-1.4,s?this.shelf.visible=!0:h===1&&(this.shelf.visible=!1),this.barUp=s?h:1-h}),this.aim(),this.emit();let o=this.items.map((h,c)=>c).sort((h,c)=>Math.abs(h-this.pos)-Math.abs(c-this.pos)),l=!0;for(let h of o){let c=this.items[h];try{await this.load(c)}catch(d){console.error(d);continue}if(this.run!==a)return;c.g.visible=!0,c.av+=(Math.random()-.5)*2.2,this.tween(.55,d=>{c.in=d},Gt.back),l&&(l=!1,this.o.onReady?.())}for(let h of t[0]&&Ft[t[0].look.model].who==="f"?["bodyf","wide","skirt","heel"]:["body","trousers","jeans","sneaker"]){if(this.run!==a)return;await vs(h).catch(()=>{})}}async load(t){let i=await Ma(t.look),r=t.slot,a=t.look.model==="hijab",n=a?.92:yy[r];t.mesh=i;let s=new ve.Group;if(t.p=s,i.scale.set(n,n,n*Sy[r]),r==="top"&&_s(i,1),r==="top"||r==="bottom"){i.position.y=Yu(t.look);let o=this.hanger(r);r==="top"&&Ft[t.look.model].who==="f"&&(o.scale.x=.8),s.add(i,o),s.position.y=-vi;let l=new ve.Group;l.position.y=vi,l.add(s),t.g.add(l),t.h=l,i.material.forEach(h=>h.userData.u?.uSw.value.set(0,0,1.5))}else if(r==="shoes")i.rotation.y=-.75,i.position.set(0,1.024,0),t.g.add(i);else{let o=i.geometry.boundingBox;if(i.position.y=1.018-o.min.y*n,i.rotation.y=a?.25:.5,t.g.add(i),a){let l=await Ol(this.bodyC);l.scale.copy(i.scale),l.position.copy(i.position),l.rotation.copy(i.rotation),t.g.add(l)}}}place(t,i,r){if(!t.g.visible)return;let a=i-this.pos,n=Math.abs(a),s=Math.sign(a),o=t.h,l=o?.53:.74,h=o?.37:.66,c=s*(n<1?l*n:l+(n-1)*h);t.g.position.set(c,(1-t.in)*(o?.9:.5)+t.out*1.6,n>5?-9:0),t.g.position.z-=o?Math.min(n,1)*.06:0;let d=n<(this.small?3.6:9);if(t.g.children.forEach(_=>_.visible=d),!o){t.g.rotation.y=-s*Math.min(n,1)*.25,t.g.position.z=-.02;return}let u=-s*Gt.io(Math.min(n,1))*.62;t.g.rotation.y=u;let g=(this.vel-(t.pv??0))/Math.max(r,.008);t.pv=this.vel,t.av+=(-t.a*46-t.av*2.6+si(g*l,-40,40)*.085+this.tilt*3.2)*r,t.a=si(t.a+t.av*r,-.5,.5),o.rotation.z=t.a*Math.cos(u),o.rotation.x=-t.a*Math.sin(u)*.6;let v=si(-t.av*.06+t.a*.25,-.22,.22);t.mesh.material.forEach(_=>_.userData.u?.uSw.value.set(v*Math.cos(u),v*Math.sin(u)*.7,1.5)),(Math.abs(t.av)>.004||Math.abs(t.a-this.tilt*.07)>.002)&&(this.dirty=!0)}focus(t,i){this.goal=si(t,0,this.items.length-1),this.free=!1,i&&(this.pos=this.goal),this.dirty=!0}emit(){let t=si(Math.round(this.pos),0,this.items.length-1);(t!==this.fi||this.fr!==this.run)&&(this.fi=t,this.fr=this.run,this.aim(),this.o.onFocus?.(t))}aim(){if(this.mode==="bag")return this.view={x:0,y:.98,w:.9,h:1.75};if(this.mode==="fit")return this.view=this.zoom?{x:0,y:1.32,w:.8,h:1.15}:{x:0,y:.93,w:.95,h:2};let t=this.items[si(Math.round(this.goal),0,this.items.length-1)],i=t?.look.model,r=Ft[i]?.lo;this.view=r===void 0?{x:0,y:1.17,w:.86,h:.62}:{x:0,y:(r+1.8)/2,w:.92,h:1.8-r}}async fit(t,i={}){if(this.mode!=="rail")return;let r=this.items[Math.round(this.goal)],a=Ft[t.model].slot,n=new er;this.mode="fit",this.busy=!0,this.zoom=!1,this.yaw=this.yv=0;let s=Ft[t.model].who;this.want=null,this.body=this.bodies[s]||=await Il(this.bodyC,s);for(let u of Object.values(this.bodies))u!==this.body&&this.doll.remove(u);this.doll.add(this.body);for(let u of Object.keys(this.worn))this.strip(u);let o=await Ma(t);this.worn[a]=o,this.doll.add(o);for(let[u,g]of Object.entries(i))if(u!==a&&g){let v=await Ma(g);this.worn[u]=v,this.doll.add(v)}this.lay(),this.doll.visible=!0;let l=new er(0,Yu(t),0),h=new er(1,1,1),c=new ve.Quaternion,d=new ve.Quaternion;return r?.mesh&&(r.mesh.getWorldPosition(l),r.mesh.getWorldScale(h),r.mesh.getWorldQuaternion(c),r.mesh.visible=!1),this.aim(),new Promise(u=>this.tween(ba?.01:1.15,(g,v)=>{let _=Gt.in(si(v*1.5,0,1)),f=Gt.out(si((v-.12)/.88,0,1));this.up=_*2.6,this.doll.position.y=jt(-2.6,0,f),this.doll.rotation.y=0;let p=Gt.io(si(v*1.15,0,1));o.position.lerpVectors(l,new er(0,0,0),p).sub(this.doll.position.clone().multiplyScalar(1)),v>=1&&o.position.set(0,0,0),o.scale.lerpVectors(h,new er(1,1,1),p),o.quaternion.slerpQuaternions(c,d,p),a==="top"&&_s(o,1-p)},g=>g,()=>{this.busy=!1,this.railG.visible=!1,u()}))}names(t=this.worn){let i={};for(let r in t)t[r]&&(i[r]=t[r].userData.look.model);return i}lay(){let t=gs(this.names());for(let i in this.worn)_r(this.worn[i],t[i]);this.body&&_r(this.body,t.body),this.dirty=!0}strip(t){let i=this.worn[t];i&&(delete this.worn[t],this.doll.remove(i),Vr(i),this.dirty=!0)}wear(t){return this.want={...this.want,...t},this.sweep&&(this.sweep.d=Math.min(this.sweep.d,this.sweep.t+.1)),this.pump||=this.change().catch(i=>console.error(i)).finally(()=>{this.pump=null,this.o.onWait?.(!1)})}async change(){for(;this.want&&this.mode==="fit";){let t=this.want,i={};this.want=null;for(let s of xy){if(!(s in t))continue;let o=t[s],l=this.worn[s];o&&l&&l.userData.look.id===o.id?this.recolor(l,o):(o||l)&&(i[s]=o)}let r=Object.keys(i);if(!r.length)continue;let a=setTimeout(()=>this.o.onWait?.(!0),180),n={};try{await Promise.all(r.map(async s=>{n[s]=i[s]&&await Ma(i[s])}))}finally{clearTimeout(a)}if(this.want||this.mode!=="fit"){Object.values(n).forEach(s=>s&&Vr(s)),this.want&&(this.want={...t,...this.want});continue}this.o.onWait?.(!1),await this.swap(n)}}swap(t){let i={},r=gs(this.names()),a=Object.keys(t);for(let d of a)i[d]=this.worn[d],t[d]?(this.worn[d]=t[d],this.doll.add(t[d])):delete this.worn[d];let n=gs(this.names()),s=[...Object.values(i),...Object.values(t)].filter(Boolean).map(d=>d.geometry.boundingBox),o=Math.max(...s.map(d=>d.max.y))+.02,l=Math.min(...s.map(d=>d.min.y))-.02,h=d=>{for(let u of a)i[u]&&_r(i[u],ms,r[u],d),t[u]&&_r(t[u],n[u],ms,d);for(let u in this.worn)a.includes(u)||_r(this.worn[u],n[u],r[u],d);_r(this.body,n.body,r.body,d)},c=()=>{for(let d of a)i[d]&&(this.doll.remove(i[d]),Vr(i[d]));this.sweep=null,this.lay()};return ba?c():(h(o),new Promise(d=>{this.sweep=this.tween(.3+.3*(o-l)/1.9,u=>h(jt(o,l,u)),Gt.io,()=>{c(),d()})}))}async recolor(t,i){let r=t.userData.look;if(r.color===i.color&&r.trim===i.trim&&r.stitch===i.stitch)return;let a=t.material.map(s=>s.color.clone());if(await Ul(t,i),ba)return;let n=t.material.map(s=>s.color.clone());t.material.forEach((s,o)=>s.color.copy(a[o])),this.tween(.38,s=>t.material.forEach((o,l)=>o.color.lerpColors(a[l],n[l],s)))}recolorRail(t,i){let r=this.items[t];r&&(r.look=i,r.mesh&&this.recolor(r.mesh,i))}async back(){if(this.mode!=="fit"||this.busy)return;this.busy=!0,this.mode="rail",this.railG.visible=!0,this.items.forEach(i=>{i.mesh&&(i.mesh.visible=!0)}),this.aim();let t=this.yaw;await new Promise(i=>this.tween(ba?.01:.8,r=>{this.up=2.6*(1-Gt.out(r)),this.doll.position.y=-2.6*Gt.in(r),this.doll.rotation.y=t*(1-r)},r=>r,i)),this.doll.visible=!1,this.yaw=0,this.busy=!1}bagMesh(t){let i=new ve.Group,r=new ve.MeshStandardMaterial({color:"#cfae82",roughness:.9,side:ve.DoubleSide}),a=new ve.MeshStandardMaterial({color:"#8f7350",roughness:1,side:ve.DoubleSide}),n=.4,s=.46,o=.2,l=(v,_,f,p,E,b,S=r)=>{let T=new ve.Mesh(new ve.PlaneGeometry(v,_),S);return T.position.set(f,p,E),T.rotation.y=b,T.castShadow=T.receiveShadow=!0,i.add(T),T};l(n,s,0,s/2,o/2,0),l(n,s,0,s/2,-o/2,Math.PI),l(o,s,n/2,s/2,0,Math.PI/2),l(o,s,-n/2,s/2,0,-Math.PI/2),l(n,o,0,.002,0,0,a).rotation.set(-Math.PI/2,0,0);let c=document.createElement("canvas");c.width=512,c.height=256;let d=c.getContext("2d");d.fillStyle=t||"#222",d.textAlign="center",d.textBaseline="middle",d.font="700 120px Alexandria, sans-serif",d.fillText(this.o.name||"",256,128,460);let u=new ve.CanvasTexture(c);u.colorSpace=ve.SRGBColorSpace;let g=l(.3,.15,0,s*.52,o/2+.001,0,new ve.MeshStandardMaterial({map:u,transparent:!0,roughness:.9}));g.castShadow=!1;for(let v of[o/2-.004,-o/2+.004]){let _=new ve.Mesh(new ve.TubeGeometry(new ve.CatmullRomCurve3([[-.085,s-.03,v],[-.075,s+.08,v],[0,s+.125,v],[.075,s+.08,v],[.085,s-.03,v]].map(f=>new er(...f))),30,.0045,8),this.metal);_.castShadow=!0,i.add(_)}return i}async bag(t,i){if(this.busy||ba)return;this.busy=!0,this.mode="bag",this.aim();let r=this.bagMesh(i),a=.34;this.s.add(r);let n=t.map(c=>this.worn[c]).filter(Boolean),s=this.yaw;r.position.set(0,-1.2,.42);let o=n.map((c,d)=>{let u=new ve.Mesh(c.geometry,c.material);u.castShadow=!0,u.position.copy(this.doll.position),u.rotation.y=s,this.s.add(u),c.visible=!1;let g=c.geometry.boundingBox,v=(g.min.y+g.max.y)/2;return{c:u,cy:v,i:d}}),l=o.length,h=c=>[(c-(l-1)/2)*.3,1.42+c%2*.05];await new Promise(c=>this.tween(.75,(d,u)=>{r.position.y=jt(-1.2,a,Gt.back(u)),this.doll.position.y=-2.7*Gt.in(u),o.forEach(({c:g,cy:v,i:_})=>{let f=Gt.io(u),p=jt(1,.36,f),[E,b]=h(_);g.scale.set(p,p,p*jt(1,.8,f)),g.rotation.y=jt(s,-.2,f),g.position.set(E*f,jt(0,b-v*.36,f),.42*f)})},d=>d,c));for(let{c,cy:d}of o){let u=c.position.clone();await new Promise(g=>this.tween(.42,(v,_)=>{let f=Gt.in(_);c.position.set(jt(u.x,0,Gt.out(_)),jt(u.y+Math.sin(Math.min(1,_*2)*Math.PI)*.03,a+.22-d*.3,f),.42);let p=jt(.36,.3,f);c.scale.set(p*jt(1,.8,f),p,p*.45),c.rotation.z=.5*f},v=>v,()=>{c.visible=!1,navigator.vibrate?.(8),this.tween(.32,v=>{let _=Math.sin(v*Math.PI)*.09;r.scale.set(1+_*.6,1-_,1+_*.6)}),g()}))}await new Promise(c=>setTimeout(c,200)),this.o.onBag?.(),await new Promise(c=>this.tween(.55,d=>{r.position.y=jt(a,2.9,d),r.rotation.z=.12*d;let u=1-d*.45;r.scale.setScalar(u)},Gt.in,c)),this.s.remove(r),o.forEach(({c})=>this.s.remove(c)),n.forEach(c=>c.visible=!0),this.lay(),this.mode="fit",this.aim(),this.yaw=0,await new Promise(c=>this.tween(.7,d=>{this.doll.position.y=-2.7*(1-d)},Gt.out,c)),this.busy=!1}tween(t,i,r=Gt.io,a){let n={t:0,d:t,fn:i,e:r,end:a};return this.tw.add(n),n}input(){let t=this.cv,i=null,r,a,n,s,o,l=0;t.style.touchAction="pan-y",t.addEventListener("pointerdown",u=>{i===null&&(i=u.pointerId,r=n=u.clientX,a=u.clientY,s=u.timeStamp,o=!1,l=0,t.setPointerCapture(i))}),t.addEventListener("pointermove",u=>{if(u.pointerId!==i){u.pointerType==="mouse"&&(this.mx=u.clientX/innerWidth-.5,this.dirty=!0);return}let g=u.clientX-n,v=Math.max(1,u.timeStamp-s);if(Math.abs(u.clientX-r)>6&&(o=!0),n=u.clientX,s=u.timeStamp,!this.busy){if(this.mode==="fit")this.yaw+=g*.011,this.yv=g/v*11;else if(o){let _=1/(this.unit||200);this.free=!0;let f=this.pos-g*_,p=this.items.length-1;(f<0||f>p)&&(f=this.pos-g*_*.3),this.pos=f,l=jt(l,-g/v*1e3*_,.5),this.vel=l}this.dirty=!0}});let h=u=>{if(u.pointerId===i&&(i=null,!this.busy)){if(this.mode==="fit"){o||this.tapBody(u);return}o?(u.timeStamp-s>90&&(l=0),this.focus(Math.round(si(this.pos+l*.16,0,this.items.length-1)))):this.tapRail(u)}};t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h);let c=0,d=0;t.addEventListener("wheel",u=>{if(u.preventDefault(),this.busy)return;let g=Math.abs(u.deltaX)>Math.abs(u.deltaY)?u.deltaX:u.deltaY;if(this.mode==="fit"){this.yaw+=g*.003,this.dirty=!0;return}let v=performance.now();v-d<160||(c+=g,Math.abs(c)>40&&(this.focus(this.goal+Math.sign(c)),c=0,d=v))},{passive:!1})}tapBody(t){let i=this.cv.getBoundingClientRect(),r=new ve.Vector2((t.clientX-i.left)/i.width*2-1,1-(t.clientY-i.top)/i.height*2),a=new ve.Raycaster;a.setFromCamera(r,this.c);let n=null;for(let[s,o]of Object.entries(this.worn)){if(!o.visible)continue;let l=a.intersectObject(o,!1)[0];l&&(!n||l.distance<n.d)&&(n={d:l.distance,s})}n&&this.o.onPart?.(n.s)}anchors(){let t=new er,i={};for(let[r,a]of[["head",1.76],["top",1.26],["bottom",.62],["shoes",.07]])t.set(0,a,.1).project(this.c),i[r]=(1-t.y)/2*this.H;return t.set(0,1,.1).project(this.c),i.x=(t.x+1)/2*this.W,t.set(1,1,.1).project(this.c),i.m=(t.x+1)/2*this.W-i.x,i}tapRail(t){let i=this.cv.getBoundingClientRect(),r=new ve.Vector2((t.clientX-i.left)/i.width*2-1,1-(t.clientY-i.top)/i.height*2),a=new ve.Raycaster;a.setFromCamera(r,this.c);let n=null;this.items.forEach((s,o)=>{if(!s.mesh||!s.g.visible)return;let l=new ve.Box3().setFromObject(s.mesh,!1),h=a.ray.intersectBox(l,new er);if(h){let c=h.distanceTo(a.ray.origin);(!n||c<n.d)&&(n={d:c,i:o})}}),n&&(n.i===Math.round(this.goal)?this.o.onPick?.(n.i):this.focus(n.i))}async enableTilt(){let t=window.DeviceOrientationEvent;if(!t)return!1;if(t.requestPermission)try{if(await t.requestPermission()!=="granted")return!1}catch{return!1}return this.tl||(this.tl=i=>{if(i.gamma===null)return;let r=screen.orientation?.angle||0,a=r===90?i.beta:r===270?-i.beta:i.gamma;this.tilt=jt(this.tilt,si(a/30,-1,1),.2),this.seen=!0,this.dirty=!0},addEventListener("deviceorientation",this.tl)),this.tiltOn=!0,!0}disableTilt(){this.tiltOn=!1,this.tl&&(removeEventListener("deviceorientation",this.tl),this.tl=null),this.tilt=0,this.focus(Math.round(this.pos))}setRect(t,i,r,a){this.rect={x:t,y:i,w:r,h:a},this.dirty=!0}size(){let t=this.cv.clientWidth||innerWidth,i=this.cv.clientHeight||innerHeight;this.W=t,this.H=i,this.r.setSize(t,i,!1),this.c.aspect=t/i,this.o.onSize?.(),this.dirty=!0}cam(t){let i=this.rect,r=this.view,a=Math.tan(this.c.fov*Math.PI/360),n=Math.max(r.h/(2*a)*this.H/i.h,r.w/(2*a)*this.H/i.w),s=this.snap?1:1-Math.exp(-t*5.5),o=this.cur,l={x:r.x,y:r.y,d:n,cx:i.x+i.w/2-this.W/2,cy:i.y+i.h/2-this.H/2},h=0;for(let d in l){let u=(l[d]-o[d])*s;o[d]+=u,h+=Math.abs(u)*(d[0]==="c"?.01:1)}h>4e-4&&(this.dirty=!0),this.snap=!1;let c=((this.mx||0)*.18+this.tilt*.16)*(ba?0:1);this.lx=jt(this.lx||0,c,.08),Math.abs(this.lx-c)>.001&&(this.dirty=!0),this.c.position.set(o.x+this.lx,o.y+.1,o.d),this.c.lookAt(o.x,o.y,0),this.c.setViewOffset(this.W,this.H,-o.cx,-o.cy,this.W,this.H),this.unit=.56/(2*a*o.d)*this.H}step(t){for(let i of[...this.tw]){i.t+=t;let r=Math.min(1,i.t/i.d);i.fn(i.e(r),r),this.dirty=!0,r>=1&&(this.tw.delete(i),i.end?.())}if(this.mode==="rail"){let i=this.items.length-1;if(this.tiltOn&&this.seen&&Math.abs(this.tilt)>.28&&!this.busy){this.free=!0;let r=(this.tilt-Math.sign(this.tilt)*.28)*5;this.vel=jt(this.vel,r,.1),this.pos=si(this.pos+this.vel*t,0,i),this.rolling=!0,this.dirty=!0}else this.rolling&&(this.rolling=!1,this.focus(Math.round(this.pos)));if(!this.free){let r=this.pos;this.pos=ve.MathUtils.damp(this.pos,this.goal,7.5,t),Math.abs(this.pos-this.goal)<8e-4&&(this.pos=this.goal),this.vel=(this.pos-r)/Math.max(t,.001),this.pos!==r&&(this.dirty=!0)}this.free&&(this.goal=si(Math.round(this.pos),0,i)),this.items.length&&this.emit()}else this.mode==="fit"&&(Math.abs(this.yv)>.01&&(this.yaw+=this.yv*t,this.yv*=Math.exp(-t*3.2),this.dirty=!0),this.busy||(this.doll.rotation.y=this.yaw));if(this.cam(t),!!this.dirty&&(this.dirty=!1,this.railG.position.y=this.up,this.bar.position.y=(this.barUp||0)*1.4,this.railG.visible&&this.items.forEach((i,r)=>this.place(i,r,t)),this.r.render(this.s,this.c),this.mode==="fit"&&this.o.onAnchors?.(this.anchors()),!this.sampled)){this.sampled=!0;let i=this.r.getContext(),r=new Uint8Array(4);i.readPixels(4,4,1,1,i.RGBA,i.UNSIGNED_BYTE,r),this.o.onWall?.(`rgb(${r[0]},${r[1]},${r[2]})`)}}shot(){return this.r.render(this.s,this.c),new Promise(t=>this.cv.toBlob(t,"image/jpeg",.92))}};var tr={ar:{dir:"rtl",other:"English",home:"\u0627\u0644\u0633\u062A\u0627\u0646\u062F",all:"\u0643\u0644 \u0627\u0644\u0642\u0637\u0639",track:"\u062A\u062A\u0628\u0651\u0639 \u0637\u0644\u0628\u0643",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",close:"\u0625\u063A\u0644\u0627\u0642",cart:"\u0627\u0644\u0633\u0644\u0629",theme:"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A",day:"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u064A",lang:"English",tilt_on:"\u062D\u0631\u0651\u0643 \u0627\u0644\u0633\u062A\u0627\u0646\u062F \u0628\u0625\u0645\u0627\u0644\u0629 \u0627\u0644\u0647\u0627\u062A\u0641",tilt_off:"\u0623\u0648\u0642\u0641 \u0627\u0644\u062D\u0631\u0643\u0629 \u0628\u0627\u0644\u0625\u0645\u0627\u0644\u0629",tilt_no:"\u0647\u0627\u062A\u0641\u0643 \u0644\u0627 \u064A\u0633\u0645\u062D \u0628\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u064A\u0644\u0627\u0646 \u0645\u0646 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.",tilt_ok:"\u0623\u0645\u0650\u0644 \u0647\u0627\u062A\u0641\u0643 \u064A\u0645\u064A\u0646\u0627\u064B \u0623\u0648 \u064A\u0633\u0627\u0631\u0627\u064B.",who:"\u0627\u0644\u0642\u0633\u0645",who_f:"\u0646\u0633\u0627\u0621",who_m:"\u0631\u062C\u0627\u0644",top:"\u0623\u0639\u0644\u0649",bottom:"\u0623\u0633\u0641\u0644",shoes:"\u0623\u062D\u0630\u064A\u0629",head:"\u0631\u0623\u0633",try:"\u062C\u0631\u0651\u0628\u0647\u0627",details:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",next:"\u0627\u0644\u062A\u0627\u0644\u064A",prev:"\u0627\u0644\u0633\u0627\u0628\u0642",back:"\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0633\u062A\u0627\u0646\u062F",match:"\u0646\u0633\u0651\u0642 \u0644\u064A",share:"\u0645\u0634\u0627\u0631\u0643\u0629 \u0627\u0644\u0637\u0642\u0645",photo:"\u062D\u0641\u0638 \u0635\u0648\u0631\u0629",zoom:"\u062A\u0642\u0631\u064A\u0628",unzoom:"\u062A\u0628\u0639\u064A\u062F",none:"\u0628\u062F\u0648\u0646",add:"\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",add_set:"\u0623\u0636\u0641 \u0627\u0644\u0637\u0642\u0645",pick_size:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0642\u0627\u0633",size:"\u0627\u0644\u0645\u0642\u0627\u0633",color:"\u0627\u0644\u0644\u0648\u0646",out:"\u0646\u0641\u062F",left:"\u0628\u0642\u064A {n} \u0641\u0642\u0637",out_all:"\u0646\u0641\u062F\u062A \u0627\u0644\u0643\u0645\u064A\u0629",remove:"\u0625\u0632\u0627\u0644\u0629",wear:"\u0627\u0631\u062A\u062F\u0650",added:"\u0623\u064F\u0636\u064A\u0641\u062A \u0625\u0644\u0649 \u0627\u0644\u0633\u0644\u0629",copied:"\u0646\u064F\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u0637\u0642\u0645",saved:"\u062D\u064F\u0641\u0638\u062A \u0627\u0644\u0635\u0648\u0631\u0629",empty:"\u0633\u0644\u062A\u0643 \u0641\u0627\u0631\u063A\u0629",empty_p:"\u062C\u0631\u0651\u0628 \u0642\u0637\u0639\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0627\u0646\u064A\u0643\u0627\u0646 \u062B\u0645 \u0623\u0636\u0641\u0647\u0627 \u0645\u0646 \u0647\u0646\u0627\u0643.",browse:"\u0627\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0633\u062A\u0627\u0646\u062F",subtotal:"\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0642\u0637\u0639",discount:"\u0627\u0644\u062E\u0635\u0645",shipping:"\u0627\u0644\u062A\u0648\u0635\u064A\u0644",free:"\u0645\u062C\u0627\u0646\u064A",total:"\u0627\u0644\u0645\u062C\u0645\u0648\u0639",checkout:"\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0637\u0644\u0628",qty:"\u0627\u0644\u0643\u0645\u064A\u0629",coupon:"\u0631\u0645\u0632 \u0627\u0644\u062E\u0635\u0645",apply:"\u062A\u0637\u0628\u064A\u0642",search:"\u0627\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629",nothing:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639\u0629 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645.",every:"\u0627\u0644\u0643\u0644",name:"\u0627\u0644\u0627\u0633\u0645",phone:"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641",email:"\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",zone:"\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",choose:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0646\u0637\u0642\u0629",address:"\u0627\u0644\u0639\u0646\u0648\u0627\u0646",note:"\u0645\u0644\u0627\u062D\u0638\u0629 \u0644\u0644\u0637\u0644\u0628 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",pay:"\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639",cod:"\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",stripe:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646",paypal:"PayPal",place:"\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628",go_pay:"\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0625\u0644\u0649 \u0627\u0644\u062F\u0641\u0639",wait:"\u0644\u062D\u0638\u0629\u2026",days:"{n} \u0623\u064A\u0627\u0645",free_over:"\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0645\u062C\u0627\u0646\u064A \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0641\u0648\u0642 {n}",order:"\u0627\u0644\u0637\u0644\u0628",thanks:"\u0648\u0635\u0644\u0646\u0627 \u0637\u0644\u0628\u0643",thanks_p:"\u0627\u062D\u062A\u0641\u0638 \u0628\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628 \u0644\u062A\u062A\u0627\u0628\u0639 \u0648\u0635\u0648\u0644\u0647.",cancelled_p:"\u0623\u064F\u0644\u063A\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.",pending:"\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062F\u0641\u0639",pending_p:"\u0625\u0630\u0627 \u0623\u062A\u0645\u0645\u062A \u0627\u0644\u062F\u0641\u0639 \u0641\u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629 \u0628\u0639\u062F \u0644\u062D\u0638\u0627\u062A.",refresh:"\u062A\u062D\u062F\u064A\u062B",s_new:"\u0627\u0633\u062A\u0644\u0645\u0646\u0627 \u0627\u0644\u0637\u0644\u0628",s_confirmed:"\u0642\u064A\u062F \u0627\u0644\u062A\u062C\u0647\u064A\u0632",s_shipped:"\u0641\u064A \u0627\u0644\u0637\u0631\u064A\u0642 \u0625\u0644\u064A\u0643",s_delivered:"\u062A\u0645 \u0627\u0644\u062A\u0633\u0644\u064A\u0645",s_cancelled:"\u0645\u0644\u063A\u0649",wa:"\u0631\u0627\u0633\u0644\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",order_no:"\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628",find:"\u0639\u0631\u0636 \u0627\u0644\u0637\u0644\u0628",track_p:"\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628 \u0648\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0627\u0644\u0630\u064A \u0637\u0644\u0628\u062A \u0628\u0647.",more:"\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062A\u0633\u0648\u0651\u0642",shipping_p:"\u0627\u0644\u062A\u0648\u0635\u064A\u0644",returns:"\u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0648\u0627\u0644\u062A\u0628\u062F\u064A\u0644",privacy:"\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629",contact:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",demo:"\u0646\u0633\u062E\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0628\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u062D\u0642\u064A\u0642\u064A\u0629",admin:"\u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645",no3d:"\u062C\u0647\u0627\u0632\u0643 \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F\u060C \u0644\u0630\u0644\u0643 \u0646\u0639\u0631\u0636 \u0627\u0644\u0642\u0637\u0639 \u0643\u0642\u0627\u0626\u0645\u0629.",loading:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0633\u062A\u0627\u0646\u062F",full:"\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0639\u0644\u0648\u064A\u0629 \u062A\u063A\u0637\u064A \u0627\u0644\u0623\u0633\u0641\u0644",set:"\u0627\u0644\u0637\u0642\u0645",none_here:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639 \u0647\u0646\u0627 \u0628\u0639\u062F.",e:{net:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",name:"\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643.",phone:"\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D.",email:"\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u063A\u064A\u0631 \u0635\u062D\u064A\u062D.",address:"\u0627\u0643\u062A\u0628 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0628\u0627\u0644\u062A\u0641\u0635\u064A\u0644.",zone:"\u0627\u062E\u062A\u0631 \u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644.",method:"\u0627\u062E\u062A\u0631 \u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639.",gone:"\u0625\u062D\u062F\u0649 \u0627\u0644\u0642\u0637\u0639 \u0644\u0645 \u062A\u0639\u062F \u0645\u062A\u0648\u0641\u0631\u0629. \u0631\u0627\u062C\u0639 \u0633\u0644\u062A\u0643.",size:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0642\u0627\u0633.",stock:"\u0627\u0644\u0643\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629 \u0644\u0627 \u062A\u0643\u0641\u064A \u0645\u0646: {p}",coupon_bad:"\u0631\u0645\u0632 \u0627\u0644\u062E\u0635\u0645 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D.",coupon_expired:"\u0627\u0646\u062A\u0647\u062A \u0645\u062F\u0629 \u0631\u0645\u0632 \u0627\u0644\u062E\u0635\u0645.",coupon_used:"\u0627\u0633\u062A\u064F\u0646\u0641\u062F \u0631\u0645\u0632 \u0627\u0644\u062E\u0635\u0645.",coupon_min:"\u0642\u064A\u0645\u0629 \u0627\u0644\u0633\u0644\u0629 \u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u062D\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0644\u0647\u0630\u0627 \u0627\u0644\u0631\u0645\u0632.",pay:"\u062A\u0639\u0630\u0651\u0631 \u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u062F\u0641\u0639. \u0644\u0645 \u064A\u064F\u062E\u0635\u0645 \u0623\u064A \u0645\u0628\u0644\u063A.",missing:"\u0644\u0645 \u0646\u062C\u062F \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.",too_many:"\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062B\u064A\u0631\u0629. \u0627\u0646\u062A\u0638\u0631 \u0642\u0644\u064A\u0644\u0627\u064B.",server:"\u062D\u062F\u062B \u062E\u0637\u0623. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649."}},en:{dir:"ltr",other:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",home:"The rail",all:"All pieces",track:"Track order",menu:"Menu",close:"Close",cart:"Bag",theme:"Night mode",day:"Day mode",lang:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",tilt_on:"Tilt phone to move the rail",tilt_off:"Stop tilt control",tilt_no:"Your phone does not share tilt with the browser.",tilt_ok:"Tilt your phone left or right.",who:"Section",who_f:"Women",who_m:"Men",top:"Tops",bottom:"Bottoms",shoes:"Shoes",head:"Headwear",try:"Try it on",details:"Details",next:"Next",prev:"Previous",back:"Back to the rail",match:"Style me",share:"Share outfit",photo:"Save photo",zoom:"Zoom in",unzoom:"Zoom out",none:"None",add:"Add to bag",add_set:"Add outfit",pick_size:"Choose a size",size:"Size",color:"Color",out:"Sold out",left:"Only {n} left",out_all:"Sold out",remove:"Remove",wear:"Wear",added:"Added to your bag",copied:"Outfit link copied",saved:"Photo saved",empty:"Your bag is empty",empty_p:"Try something on the mannequin, then add it from there.",browse:"Start at the rail",subtotal:"Items",discount:"Discount",shipping:"Delivery",free:"Free",total:"Total",checkout:"Checkout",qty:"Quantity",coupon:"Discount code",apply:"Apply",search:"Search pieces",nothing:"No piece by that name.",every:"All",name:"Name",phone:"Phone",email:"Email (optional)",zone:"Delivery area",choose:"Choose an area",address:"Address",note:"Order note (optional)",pay:"Payment",cod:"Cash on delivery",stripe:"Credit card",paypal:"PayPal",place:"Place order",go_pay:"Continue to payment",wait:"One moment\u2026",days:"{n} days",free_over:"Free delivery over {n}",order:"Order",thanks:"We got your order",thanks_p:"Keep the order number to follow its delivery.",cancelled_p:"This order was cancelled.",pending:"Waiting for payment",pending_p:"If you have paid, refresh in a moment.",refresh:"Refresh",s_new:"Received",s_confirmed:"Being prepared",s_shipped:"On its way",s_delivered:"Delivered",s_cancelled:"Cancelled",wa:"Message us on WhatsApp",order_no:"Order number",find:"Show order",track_p:"Enter your order number and the phone you ordered with.",more:"Keep shopping",shipping_p:"Delivery",returns:"Returns",privacy:"Privacy",contact:"Contact us",demo:"Demo with sample data",admin:"Admin panel",no3d:"Your device cannot show 3D, so here are the pieces as a list.",loading:"Setting up the rail",full:"Covered by the top piece",set:"Outfit",none_here:"Nothing here yet.",e:{net:"Could not connect. Try again.",name:"Enter your name.",phone:"That phone number is not valid.",email:"That email is not valid.",address:"Enter your full address.",zone:"Choose a delivery area.",method:"Choose a payment method.",gone:"A piece is no longer available. Check your bag.",size:"Choose a size.",stock:"Not enough left of: {p}",coupon_bad:"That code is not valid.",coupon_expired:"That code has expired.",coupon_used:"That code has been used up.",coupon_min:"Your bag is below the minimum for this code.",pay:"Could not open the payment page. You were not charged.",missing:"We could not find that order.",too_many:"Too many attempts. Wait a little.",server:"Something went wrong. Try again."}}};var ze=(e,t=document)=>t.querySelector(e),ln=(e,t=document)=>[...t.querySelectorAll(e)],oi=document.documentElement,je=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),yi={get(e,t){try{return JSON.parse(localStorage.getItem("hd-"+e))??t}catch{return t}},set(e,t){try{localStorage.setItem("hd-"+e,JSON.stringify(t))}catch{}}},di=["top","bottom","shoes","head"],My={info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 8v.010"/>',bag:'<path d="M5 8h14l1 13H4zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>',menu:'<path d="M4 8h16M4 16h16"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',moon:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',fwd:'<path d="m9 5 7 7-7 7"/>',bwd:'<path d="m15 5-7 7 7 7"/>',wand:'<path d="m4 20 11-11M14 4v3M12.500 5.500h3M19 9v3M17.500 10.500h3M19.500 3.500v2M18.500 4.500h2"/>',share:'<path d="M12 15V4M8 7.500 12 4l4 3.500M5 12v8h14v-8"/>',cam:'<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/>',zoom:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500M11 8.500v5M8.500 11h5"/>',find:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',tilt:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.500 8 3 12l1.500 4M19.500 8 21 12l-1.500 4"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',trash:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>'},Vt=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${My[e]}</svg>`,ar=yi.get("who","f"),rt,_i=[],jl=[],nt=oi.lang==="en"?"en":"ar",Ne,ct="top",$t={top:0,bottom:0,shoes:0,head:0},Rs={},qe=null,Hi="top",Lt=yi.get("cart",[]),Vl=yi.get("size",{}),wa=yi.get("coupon",""),J=(e,t={})=>(tr[nt][e]??e).replace(/\{(\w)\}/g,(i,r)=>t[r]??""),Ni=(e,t="name")=>e[t+"_"+nt]||e[t+"_ar"]||"",Wr=e=>nt==="en"&&e.en||e.ar,nr=e=>rt[e+"_"+nt]||rt[e+"_ar"]||"",by=["USD","EUR","ILS","GBP","TRY"],ui=(e,t=rt.currency)=>"\u2066"+new Intl.NumberFormat(nt==="ar"&&!by.includes(t)?"ar-u-nu-latn":"en",{style:"currency",currency:t,currencyDisplay:"narrowSymbol",minimumFractionDigits:e%10**rt.digits?rt.digits:0,maximumFractionDigits:rt.digits}).format(e/10**rt.digits)+"\u2069",As=e=>(tr[nt].e[e?.code]||tr[nt].e.server).replace("{p}",e?.data?.["name_"+nt]||e?.data?.name_ar||"");async function kr(e,t){let i,r;try{i=await fetch("/api/"+e,t?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}:void 0),r=await i.json()}catch{throw{code:"net"}}if(!i.ok)throw{code:r.error,data:r.data};return r}var Ju,Hr=(e,t)=>{let i=ze("#toast");i.innerHTML=`<span>${je(e)}</span>${t?`<button data-a="${t[0]}">${t[1]}</button>`:""}`,i.classList.add("on"),clearTimeout(Ju),Ju=setTimeout(()=>i.classList.remove("on"),3200)},pt=e=>_i.find(t=>t.id===+e),pi=e=>e.colors.find(t=>t.id===Rs[e.id])||e.colors.find(t=>e.sizes.some(i=>e.stock[t.id+"|"+i]>0))||e.colors[0],sr=(e,t=pi(e))=>({id:e.id,model:e.model,fabric:e.fabric,color:t.hex,trim:t.trim,stitch:t.stitch,print:e.print?.img,printY:e.print?.y,printS:e.print?.s,printX:e.print?.x}),xr=(e,t,i)=>e.stock[t.id+"|"+i]||0,Hl=e=>e.colors.some(t=>e.sizes.some(i=>xr(e,t,i)>0)),ki=e=>Ft[e.model].who,nn=e=>!!(e&&Ft[e.model].full),It=e=>_i.filter(t=>t.slot===e&&ki(t)===ar),id=()=>_i.some(e=>ki(e)==="f")&&_i.some(e=>ki(e)==="m"),sn=e=>{let t=pi(e),i=Vl[e.slot],r=e.sizes.filter(a=>xr(e,t,a)>0);return r.includes(i)?i:e.sizes.length===1?r[0]:null},rd=e=>ln("img[data-th]",e).forEach(async t=>{let[i,r]=t.dataset.th.split("|");delete t.dataset.th;let a=pt(i);a&&(t.src=await zl(sr(a,a.colors.find(n=>n.id===r)||pi(a)),320))}),Cs=(e,t)=>`<img data-th="${e.id}|${t||pi(e).id}" alt="" width="160" height="160">`;function rr(){oi.lang=nt,oi.dir=tr[nt].dir,document.title=nr("store")+(nr("tag")?" | "+nr("tag"):"");let e=Lt.reduce((r,a)=>r+a.qty,0),t=oi.dataset.theme==="dark",i=t&&Sa(rt.accent)<.2?`color-mix(in oklab, ${rt.accent} 58%, #fff)`:rt.accent;oi.style.setProperty("--accent",i),oi.style.setProperty("--on-accent",t&&Sa(rt.accent)<.2||Sa(rt.accent)>.38?"#15181d":"#fff"),oi.style.setProperty("--wall",t?rt.wall_night:rt.wall),ze("meta[name=theme-color]").content=t?rt.wall_night:rt.wall,ze("#head").innerHTML=`${qe?`<button class="ic m" data-a="back" aria-label="${J("back")}">${Vt(nt==="ar"?"fwd":"bwd")}</button>`:`<button class="ic m" data-a="menu" aria-label="${J("menu")}">${Vt("menu")}</button>`}<a class="logo" href="#/">${rt.logo?`<img src="${je(rt.logo)}" alt="${je(nr("store"))}">`:je(nr("store"))}</a>
  ${!qe&&id()?`<div class="seg" role="group" aria-label="${J("who")}">${["f","m"].map(r=>`<button data-a="who" data-w="${r}" aria-pressed="${r===ar}">${J("who_"+r)}</button>`).join("")}</div>`:""}<nav class="wide"><a href="#/all">${J("all")}</a><a href="#/track">${J("track")}</a></nav><button class="ic wide" data-a="theme" aria-label="${J(t?"day":"theme")}">${Vt(t?"sun":"moon")}</button><button class="tx wide" data-a="lang" lang="${nt==="ar"?"en":"ar"}">${J("lang")}</button><button class="ic bagb" data-a="cart" aria-label="${J("cart")} (${e})">${Vt("bag")}${e?`<b>${e}</b>`:""}</button>`,rt.demo&&document.body.classList.add("demo")}function ir(){let e=di.filter(t=>It(t).length);ze("#tabs").hidden=!!qe||e.length<2,ze("#tabs").innerHTML=e.map(t=>`<button data-a="tab" data-s="${t}" aria-pressed="${t===ct}">${J(t)}</button>`).join("")+(matchMedia("(pointer: coarse)").matches?`<button class="tl" data-a="tilt" aria-pressed="${!!Ne?.tiltOn}" aria-label="${J(Ne?.tiltOn?"tilt_off":"tilt_on")}">${Vt("tilt")}</button>`:"")}var ql=e=>`<div class="dots" role="group" aria-label="${J("color")}">${e.colors.map(t=>`<button data-a="color" data-p="${e.id}" data-c="${je(t.id)}" style="--c:${t.hex}" aria-pressed="${t===pi(e)}" aria-label="${je(Wr(t))}" title="${je(Wr(t))}"></button>`).join("")}</div>`,ad=e=>{let t=pi(e),i=sn(e);return`<div class="sz" role="group" aria-label="${J("size")}">${e.sizes.map(r=>{let a=xr(e,t,r);return`<button data-a="size" data-p="${e.id}" data-z="${je(r)}" aria-pressed="${r===i}" ${a?"":`disabled aria-label="${je(r)} ${J("out")}"`}>${je(r)}</button>`}).join("")}</div>`},Ps=e=>`<span class="pr">${ui(e.price)}${e.old_price>e.price?` <s>${ui(e.old_price)}</s>`:""}</span>`;function qt(){let e=ze("#panel");if(qe)return Ey(e);let t=It(ct),i=t[$t[ct]];if(e.className="rail",!i)return e.innerHTML=`<p class="mut">${J("none_here")}</p>`,yr();e.innerHTML=`<div class="ttl"><div><h1>${je(Ni(i))}</h1><p class="mut">${je(rn[i.fabric]?.[nt]||"")}${rn[i.fabric]?"\u060C ".replace("\u060C ",nt==="ar"?"\u060C ":", "):""}<span id="cnm">${je(Wr(pi(i)))}</span></p></div>${Ps(i)}</div><p class="ds">${je(Ni(i,"desc"))}</p><div class="opt">${ql(i)}<button class="lnk" data-a="info" data-p="${i.id}">${J("details")}</button></div>
  <div class="act"><button class="btn go" data-a="try">${J("try")}</button></div>
  <div class="step"><button class="ic" data-a="prev" aria-label="${J("prev")}" ${$t[ct]?"":"disabled"}>${Vt(nt==="ar"?"fwd":"bwd")}</button><i aria-hidden="true"><b style="width:${100/t.length}%;inset-inline-start:${$t[ct]*100/t.length}%"></b></i><button class="ic" data-a="next" aria-label="${J("next")}" ${$t[ct]<t.length-1?"":"disabled"}>${Vt(nt==="ar"?"bwd":"fwd")}</button></div>`,yr()}var kl=e=>e==="bottom"&&qe?.top&&nn(pt(qe.top)),nd=()=>di.filter(e=>qe[e]&&!kl(e)).map(e=>pt(qe[e]));function Ey(e){let t=pt(qe[Hi]),i=kl(Hi),r=nd(),a=r.reduce((s,o)=>s+o.price,0);e.className="fit",e.innerHTML=`<div class="ttl"><div><h1>${i?J("full"):t?je(Ni(t)):J(Hi)+": "+J("none")}</h1>${t&&!i?`<p class="mut">${je(rn[t.fabric]?.[nt]||"")}${nt==="ar"?"\u060C ":", "}${je(Wr(pi(t)))}</p>`:""}</div>${t&&!i?Ps(t):""}</div>${t&&!i?`<div class="opt">${ql(t)}${ad(t)}</div>`:""}
  <div class="act"><button class="btn sec" data-a="match">${Vt("wand")}${J("match")}</button><button class="btn go" data-a="addset" ${r.length?"":"disabled"}><span>${J(r.length>1?"add_set":"add")}</span><span class="pr">${ui(a)}</span></button></div>`;let n=s=>Vt(nt==="ar"==s<0?"fwd":"bwd");ze("#ars").innerHTML=`<div class="tools"><button class="tx" data-a="back">${n(-1)}${J("back")}</button><button class="ic" data-a="zoom" aria-pressed="${!!Ne?.zoom}" aria-label="${J(Ne?.zoom?"unzoom":"zoom")}">${Vt("zoom")}</button><button class="ic" data-a="photo" aria-label="${J("photo")}">${Vt("cam")}</button><button class="ic" data-a="share" aria-label="${J("share")}">${Vt("share")}</button></div>`+di.filter(s=>It(s).length&&!kl(s)).map(s=>[-1,1].map(o=>`<button class="ar${s===Hi?" on":""}" data-a="swap" data-s="${s}" data-d="${o}" aria-label="${J(s)}: ${J(o<0?"prev":"next")}">${n(o)}</button>`).join("")).join(""),Ne?.last&&sd(Ne.last),yr()}function sd(e){Ne.last=e;let t=Math.min(e.x-26,e.m*.47),i=nt==="ar";ln("#ars .ar").forEach(r=>{let a=+r.dataset.d*(i?-1:1);r.style.transform=`translate(${e.x+a*t-22}px,${e[r.dataset.s]-22}px)`})}function yr(){if(!Ne)return;let e=ze("#head").getBoundingClientRect(),t=ze("#tabs"),i=Math.max(e.bottom,t.hidden?0:t.getBoundingClientRect().bottom)+6,r=ze("#panel").getBoundingClientRect();if(matchMedia("(min-width:900px),(max-height:500px) and (orientation:landscape)").matches){let n=nt==="ar";Ne.setRect(n?0:r.right,e.bottom,innerWidth-r.width-(n?innerWidth-r.right:r.left),innerHeight-e.bottom-(qe||innerHeight<500?12:76))}else Ne.setRect(0,qe?e.bottom-4:i,innerWidth,document.body.classList.contains("bagging")?innerHeight-i:Math.max(180,r.top-(qe?e.bottom:i)-2))}function Ea(){let e=It(ct);Ne?.rail(e.map(t=>({key:t.id,look:sr(t)})),$t[ct],ct)}async function Ss(e){if(!Ne||Ne.busy)return;let t=di.find(r=>e[r]);on(ki(pt(e[t]))),qe=e,Hi=t,t!==ct&&(ct=t),$t[ct]=Math.max(0,It(ct).findIndex(r=>r.id===qe[t])),rr(),ir(),qt();let i={};di.forEach(r=>{qe[r]&&(i[r]=sr(pt(qe[r])))}),document.body.classList.add("fitting"),await Ne.fit(i[t],i)}var Zu=e=>{let t=parseInt(e.slice(1),16),i=(t>>16)/255,r=(t>>8&255)/255,a=(t&255)/255,n=Math.max(i,r,a),s=Math.min(i,r,a),o=n-s;return{h:o?(n===i?(r-a)/o+6:n===r?(a-i)/o+2:(i-r)/o+4)*60%360:0,s:o?o/(1-Math.abs(n+s-1)):0,l:(n+s)/2}};function Ku(e,t){let i=Zu(e),r=Zu(t),a=i.s<.24||i.l<.17||i.l>.87,n=r.s<.24||r.l<.17||r.l>.87,s=Math.abs(i.l-r.l),o=Math.min(Math.abs(i.h-r.h),360-Math.abs(i.h-r.h)),l=Math.min(s,.4)*1.6;return l+=a||n?1:o<32?.75:o>145?.45:-.35,a&&n&&s<.12&&(l-=.5),l}var xs=[];function an(e){let t=pt(qe[e])||pt(Object.values(qe).find(Boolean));if(!t)return;let i=pi(t).hex,r={[t.slot]:t.id};for(let a of di){if(a===t.slot)continue;if(a==="bottom"&&nn(t.slot==="top"?t:pt(r.top))){r[a]=null;continue}let n=[];for(let l of It(a))for(let h of l.colors){if(!l.sizes.some(d=>xr(l,h,d)>0)||nn(l)&&t.slot==="bottom"||a==="shoes"&&nn(pt(r.top))&&/^sneaker/.test(l.model)||t.model!=="longboot"&&l.model==="longboot"&&/^(wide|jeansf)$/.test(pt(r.bottom)?.model)||t.model==="coat"&&l.model==="shorts"||t.model==="shorts"&&l.model==="coat")continue;let c=Ku(i,h.hex)+Math.random()*.55-(xs.includes(l.id+h.id)?.8:0);for(let d of Object.keys(r))r[d]&&d!==t.slot&&(c+=Ku(pi(pt(r[d])).hex,h.hex)*.5);n.push([c,l,h])}if(n.sort((l,h)=>h[0]-l[0]),!n.length||a==="head"&&pt(r.top)?.model!=="abaya"&&Math.random()<.6){r[a]=null;continue}let[,s,o]=n[0];for(r[a]=s.id,Rs[s.id]=o.id,xs.push(s.id+o.id);xs.length>9;)xs.shift()}return r}function wy(e){let t={};di.forEach(i=>{qe[i]=e[i]??null,t[i]=qe[i]?sr(pt(qe[i])):null}),Ne.wear(t),qt()}function on(e){e!==ar&&(ar=e,yi.set("who",e),It(ct).length||_i.some(t=>ki(t)===ar)||(ar=ar==="f"?"m":"f"),ct=di.find(t=>It(t).length)||"top",di.forEach(t=>$t[t]=Math.max(0,Math.floor((It(t).length-1)/2))))}function Qu(e,t){qe[t]=e?.id??null,Hi=t;let i={[t]:e?sr(e):null};if(!qe.bottom&&!nn(pt(qe.top))&&It("bottom").length){let r=an("top")?.bottom??It("bottom")[0].id;qe.bottom=r,i.bottom=sr(pt(r))}Ne.wear(i),qt()}var Ty=()=>"#/fit/"+di.filter(e=>qe[e]).map(e=>qe[e]+"."+pi(pt(qe[e])).id).join("-"),$l=()=>{yi.set("cart",Lt),rr()};function ed(e,t,i=pi(e)){let r=Lt.find(n=>n.id===e.id&&n.color===i.id&&n.size===t),a=xr(e,i,t);if(r){if(r.qty>=a)return Hr(J("left",{n:a})),!1;r.qty++}else Lt.push({id:e.id,color:i.id,size:t,qty:1});return $l(),!0}function Yl(){let e=Lt.length;Lt=Lt.filter(t=>{let i=pt(t.id),r=i?.colors.find(n=>n.id===t.color),a=r?xr(i,r,t.size):0;return a?(t.qty=Math.min(t.qty,a),!0):!1}),Lt.length!==e&&yi.set("cart",Lt)}var Wl;function Wi(e,t=""){let i=ze("#layer");return i.firstChild||(Wl=document.activeElement),i.innerHTML=`<div class="ov" data-a="close"></div><section class="sheet ${t}" role="dialog" aria-modal="true" tabindex="-1"><button class="ic cl" data-a="close" aria-label="${J("close")}">${Vt("x")}</button>${e}</section>`,document.body.classList.add("modal"),Ne&&(Ne.paused=innerWidth<900),rd(i),ze(".sheet",i).focus({preventScroll:!0}),ze(".sheet",i)}function bs(){ze("#layer").innerHTML="",document.body.classList.remove("modal"),Ne&&(Ne.paused=!1,Ne.dirty=!0),Wl?.isConnected&&Wl.focus({preventScroll:!0})}var Xl=()=>{location.hash.length>2&&history.pushState(null,"","#/"),bs()},Ry=e=>{let t=pt(e.id),i=t.colors.find(a=>a.id===e.color),r=Lt.indexOf(e);return`<li><span class="im">${Cs(t,i.id)}</span><div><b>${je(Ni(t))}</b><p class="mut">${je(Wr(i))}${t.sizes.length>1?`${nt==="ar"?"\u060C ":", "}${je(e.size)}`:""}</p><div class="qt" role="group" aria-label="${J("qty")}"><button data-a="qty" data-i="${r}" data-d="-1" aria-label="\u2212">\u2212</button><span>${e.qty}</span><button data-a="qty" data-i="${r}" data-d="1" aria-label="+" ${e.qty>=xr(t,i,e.size)?"disabled":""}>+</button></div></div><div class="en"><span class="pr">${ui(t.price*e.qty)}</span><button class="ic" data-a="qty" data-i="${r}" data-d="0" aria-label="${J("remove")}">${Vt("trash")}</button></div></li>`};function Ms(){if(Yl(),!Lt.length)return Wi(`<h2>${J("cart")}</h2><div class="none"><p><b>${J("empty")}</b></p><p class="mut">${J("empty_p")}</p><button class="btn" data-a="close">${J("browse")}</button></div>`,"side");let e=Lt.reduce((t,i)=>t+pt(i.id).price*i.qty,0);Wi(`<h2>${J("cart")}</h2><ul class="ln">${Lt.map(Ry).join("")}</ul><div class="ft"><p class="sum"><span>${J("subtotal")}</span><b>${ui(e)}</b></p><a class="btn" href="#/checkout">${J("checkout")}</a></div>`,"side")}function od(e){let t=pi(e),i=sn(e),r=i?xr(e,t,i):9;Wi(`<div class="pd"><div class="gal">${[`<span class="im big">${Cs(e,t.id)}</span>`,...e.images.map(a=>`<img src="${je(a)}" alt="${je(Ni(e))}" loading="lazy">`)].join("")}</div><div class="inf"><h2>${je(Ni(e))}</h2>${Ps(e)}<p>${je(Ni(e,"desc"))}</p><h3>${J("color")}: ${je(Wr(t))}</h3>${ql(e)}<h3>${J("size")}</h3>${ad(e)}<p class="low" role="status">${r&&r<=3?J("left",{n:r}):""}</p><div class="act"><button class="btn" data-a="add1" data-p="${e.id}" ${Hl(e)?"":"disabled"}>${Hl(e)?J("add"):J("out_all")}</button>${Ne?`<button class="btn sec" data-a="tryp" data-p="${e.id}">${J("try")}</button>`:""}</div></div></div>`,"mid").dataset.pd=e.id}var Es="",Jl="",ws="",ld=()=>{let e=Jl.trim().toLowerCase();return _i.filter(i=>(!Es||i.slot===Es)&&(!ws||ki(i)===ws)&&(!e||(i.name_ar+" "+i.name_en).toLowerCase().includes(e))).map(i=>`<a class="card" href="#/p/${i.id}"><span class="im">${Cs(i)}</span><b>${je(Ni(i))}</b><span class="cr">${Ps(i)}<span class="mini" aria-hidden="true">${i.colors.map(r=>`<i style="--c:${r.hex}"></i>`).join("")}</span></span>${Hl(i)?"":`<em>${J("out_all")}</em>`}</a>`).join("")||`<p class="mut">${J("nothing")}</p>`};function Ts(){Wi(`<h2>${J("all")}</h2>${Ne?"":`<p class="mut">${J("no3d")}</p>`}<div class="flt"><label class="fd">${Vt("find")}<input type="search" id="q" value="${je(Jl)}" placeholder="${J("search")}" aria-label="${J("search")}"></label>${id()?`<div class="chips">${["","f","m"].map(e=>`<button data-a="cw" data-w="${e}" aria-pressed="${e===ws}">${J(e?"who_"+e:"every")}</button>`).join("")}</div>`:""}<div class="chips">${["",...di.filter(e=>_i.some(t=>t.slot===e))].map(e=>`<button data-a="cat" data-s="${e}" aria-pressed="${e===Es}">${J(e||"every")}</button>`).join("")}</div></div><div class="grid">${ld()}</div>`,"full")}var hd=e=>`<p><span>${J("subtotal")}</span><span>${ui(e.subtotal)}</span></p>${e.discount?`<p><span>${J("discount")}</span><span>${ui(-e.discount)}</span></p>`:""}${e.zone||e.address?`<p><span>${J("shipping")}</span><span>${e.shipping?ui(e.shipping):J("free")}</span></p>`:""}<p class="tot"><b>${J("total")}</b><b>${ui(e.total)}</b></p>`;function Ay(){if(Yl(),!Lt.length)return Ms();let e=yi.get("form",{}),t=Object.keys(rt.methods).filter(i=>rt.methods[i]);Wi(`<h2>${J("checkout")}</h2><form id="co" novalidate><div class="flds"><label>${J("name")}<input name="name" autocomplete="name" value="${je(e.name)}"></label><label>${J("phone")}<input name="phone" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" value="${je(e.phone)}"></label><label>${J("email")}<input name="email" type="email" dir="ltr" autocomplete="email" value="${je(e.email)}"></label>
  <label>${J("zone")}<select name="zone"><option value="">${J("choose")}</option>${jl.map(i=>`<option value="${i.id}" ${e.zone==i.id?"selected":""}>${je(Ni(i))}: ${i.fee?ui(i.fee):J("free")}${i.days?` (${J("days",{n:i.days})})`:""}</option>`).join("")}</select><small class="mut" id="fo"></small></label><label class="w">${J("address")}<input name="address" autocomplete="street-address" value="${je(e.address)}"></label><label class="w">${J("note")}<textarea name="note" rows="2"></textarea></label>
  <fieldset class="w"><legend>${J("pay")}</legend>${t.map((i,r)=>`<label class="rd"><input type="radio" name="method" value="${i}" ${r?"":"checked"}><span>${J(i)}</span></label>`).join("")}</fieldset></div><aside><ul class="ln s">${Lt.map(i=>{let r=pt(i.id),a=r.colors.find(n=>n.id===i.color);return`<li><span class="im">${Cs(r,a.id)}</span><div><b>${je(Ni(r))}</b><p class="mut">${je(Wr(a))}${nt==="ar"?"\u060C ":", "}${je(i.size)} \xD7 ${i.qty}</p></div><span class="pr">${ui(r.price*i.qty)}</span></li>`}).join("")}</ul><div class="cp"><input name="coupon" value="${je(wa)}" placeholder="${J("coupon")}" aria-label="${J("coupon")}" autocapitalize="characters" dir="auto"><button type="button" class="btn sec" data-a="coupon">${J("apply")}</button></div><p class="er" id="ce" role="alert"></p><div class="sm" id="sm"></div><p class="er" id="fe" role="alert"></p><button class="btn" id="po">${J("place")}</button></aside></form>`,"full"),Kl(),Zl()}var Zl=()=>{let e=ze("#co");e&&(ze("#po").textContent=J(e.method.value==="cod"||rt.demo?"place":"go_pay"))};async function Kl(){let e=ze("#co");if(!e)return;let t=jl.find(i=>i.id==e.zone.value);ze("#fo").textContent=t?.free_over?J("free_over",{n:ui(t.free_over)}):"";try{let i=await kr("quote",{items:Lt,zone:e.zone.value,coupon:wa});if(!ze("#sm"))return;ze("#sm").innerHTML=hd(i),ze("#ce").textContent=i.coupon_error?tr[nt].e[i.coupon_error]:""}catch(i){ze("#fe")&&(ze("#fe").textContent=As(i))}}async function Cy(e){let t=Object.fromEntries(new FormData(e)),i=ze("#po"),r=(a,n)=>{ze("#fe").textContent=tr[nt].e[n];let s=e[a];s.setAttribute("aria-invalid","true"),s.focus()};if(ln("[aria-invalid]",e).forEach(a=>a.removeAttribute("aria-invalid")),ze("#fe").textContent="",t.name.trim().length<2)return r("name","name");if(t.phone.replace(/\D/g,"").length<7)return r("phone","phone");if(!t.zone)return r("zone","zone");if(t.address.trim().length<5)return r("address","address");yi.set("form",{name:t.name,phone:t.phone,email:t.email,zone:t.zone,address:t.address}),i.disabled=!0,i.textContent=J("wait");try{let a=await kr("orders",{...t,items:Lt,coupon:wa});if(Lt=[],wa="",yi.set("coupon",""),$l(),a.url)return location.href=a.url;_i=(await kr("store")).products,location.hash="#/order/"+a.token}catch(a){i.disabled=!1,Zl(),ze("#fe").textContent=As(a),(a.code==="stock"||a.code==="gone")&&(_i=(await kr("store").catch(()=>({products:_i}))).products)}}async function cd(e){let t;try{t=await kr("orders/"+encodeURIComponent(e))}catch(s){return Wi(`<div class="none"><p><b>${As(s)}</b></p><a class="btn" href="#/track">${J("track")}</a></div>`,"mid")}let i=["new","confirmed","shipped","delivered"],r=i.indexOf(t.status),a=t.pay==="pending",n=rt.whatsapp.replace(/\D/g,"");Wi(`<div class="od"><h2>${a?J("pending"):r<0?J("s_cancelled"):J(r?"s_"+t.status:"thanks")}</h2><p class="mut">${a?J("pending_p"):r<0?J("cancelled_p"):J("thanks_p")}</p><p class="no">${J("order_no")} <b dir="ltr">#${t.id}</b></p>${a||r<0?"":`<ol class="tl">${i.map((s,o)=>`<li class="${o<=r?"dn":""}" ${o===r?'aria-current="step"':""}>${o<=r?Vt("ok"):"<i></i>"}<span>${J("s_"+s)}</span></li>`).join("")}</ol>`}<ul class="ln s">${t.items.map(s=>`<li><span class="im"><img data-lk='${je(JSON.stringify({model:s.model,fabric:s.fabric,...s.look}))}' alt="" width="160" height="160"></span><div><b>${je(s["name_"+nt])}</b><p class="mut">${je(s["color_"+nt])}${nt==="ar"?"\u060C ":", "}${je(s.size)} \xD7 ${s.qty}</p></div><span class="pr">${ui(s.price*s.qty,t.currency)}</span></li>`).join("")}</ul><div class="sm">${hd(t)}</div><div class="act">${a?`<button class="btn" data-a="reload">${J("refresh")}</button>`:`<a class="btn" href="#/">${J("more")}</a>`}${n?`<a class="btn sec" target="_blank" rel="noopener" href="https://wa.me/${n}?text=${encodeURIComponent(J("order")+" #"+t.id)}">${J("wa")}</a>`:""}</div></div>`,"mid"),ln("[data-lk]").forEach(async s=>{s.src=await zl(JSON.parse(s.dataset.lk),320)})}var Py=()=>Wi(`<h2>${J("track")}</h2><p class="mut">${J("track_p")}</p><form id="tr" class="flds one" novalidate><label>${J("order_no")}<input name="no" inputmode="numeric" dir="ltr"></label><label>${J("phone")}<input name="phone" type="tel" dir="ltr" autocomplete="tel"></label><p class="er" role="alert"></p><button class="btn">${J("find")}</button></form>`,"mid"),Ly=e=>Wi(`<h2>${J(e==="shipping"?"shipping_p":e)}</h2><div class="tx-b">${je(nr(e)).split(/\n+/).map(t=>`<p>${t}</p>`).join("")}</div>`,"mid");function Gl(){let e=oi.dataset.theme==="dark",t=[["instagram","Instagram"],["tiktok","TikTok"],["facebook","Facebook"]].filter(r=>rt[r[0]]),i=rt.whatsapp.replace(/\D/g,"");Wi(`<nav class="mn"><a href="#/" data-a="close">${J("home")}</a><a href="#/all">${J("all")}</a><a href="#/track">${J("track")}</a>${rt.demo?`<a href="admin/">${J("admin")}</a>`:""}</nav><div class="mn2"><button data-a="theme">${Vt(e?"sun":"moon")}${J(e?"day":"theme")}</button><button data-a="lang" lang="${nt==="ar"?"en":"ar"}">${J("lang")}</button></div><div class="mn3">${["shipping","returns","privacy"].filter(nr).map(r=>`<a href="#/page/${r}">${J(r==="shipping"?"shipping_p":r)}</a>`).join("")}</div><div class="mn3">${i?`<a href="https://wa.me/${i}" target="_blank" rel="noopener">WhatsApp</a>`:""}${rt.phone?`<a href="tel:${je(rt.phone)}" dir="ltr">${je(rt.phone)}</a>`:""}${rt.email?`<a href="mailto:${je(rt.email)}">${je(rt.email)}</a>`:""}${t.map(r=>`<a href="${je(rt[r[0]])}" target="_blank" rel="noopener">${r[1]}</a>`).join("")}</div>`,"side start")}async function ud(){let[,e,t]=location.hash.split("/");if(e==="all")return Ts();if(e==="p"&&pt(t))return od(pt(t));if(e==="checkout")return Ay();if(e==="order"&&t)return cd(t);if(e==="track")return Py();if(e==="page"&&["shipping","returns","privacy"].includes(t))return Ly(t);if(e==="fit"&&t&&!qe){let i={};if(t.split("-").forEach(r=>{let[a,n]=r.split("."),s=pt(a);s&&(i[s.slot]=s.id,s.colors.some(o=>o.id===n)&&(Rs[s.id]=n))}),bs(),Object.keys(i).length&&Ne)return on(ki(pt(Object.values(i)[0]))),Ea(),Ss(i)}bs(),Ne||Ts()}var td=()=>{let e=ze(".sheet[data-pd]");e&&od(pt(e.dataset.pd))},Ls={close:Xl,menu:Gl,cart:Ms,reload:()=>cd(location.hash.split("/")[2]),info:e=>location.hash="#/p/"+e.p,theme(){oi.dataset.theme=oi.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("hd-theme",oi.dataset.theme)}catch{}rr(),Ne?.theme({...rt,night:oi.dataset.theme==="dark"}),ze(".mn")&&Gl()},lang(){nt=nt==="ar"?"en":"ar";try{localStorage.setItem("hd-lang",nt)}catch{}rr(),ir(),qt(),ze(".mn")&&Gl()},tab(e){e.s!==ct&&(ct=e.s,ir(),qt(),Ea())},async tilt(){Ne.tiltOn?Ne.disableTilt():Hr(J(await Ne.enableTilt()?"tilt_ok":"tilt_no")),ir()},prev(){Ne.focus($t[ct]-1)},next(){Ne.focus($t[ct]+1)},try(){let e=It(ct)[$t[ct]];qe={[e.slot]:e.id};let i=an(e.slot);e.model!=="abaya"&&e.slot!=="head"&&(i.head=null),Ss(i)},tryp(e){let t=pt(e.p);if(Xl(),qe&&ki(t)===ar)Qu(t,t.slot);else if(qe){let i={[t.slot]:t.id};Ls.back().then(()=>{on(ki(t)),ct=t.slot,$t[ct]=It(ct).indexOf(t),rr(),ir(),qt(),Ea(),setTimeout(()=>{qe=i;let r=an(t.slot);qe=null,Ss(r)},650)})}else on(ki(t)),rr(),ct=t.slot,$t[ct]=It(ct).indexOf(t),ir(),Ea(),setTimeout(()=>{qe={[t.slot]:t.id};let i=an(t.slot);t.model!=="abaya"&&t.slot!=="head"&&(i.head=null),Ss(i)},650)},async back(){Ne.busy||(qe=null,ze("#ars").innerHTML="",document.body.classList.remove("fitting"),rr(),location.hash.startsWith("#/fit")&&history.replaceState(null,"","#/"),ir(),qt(),Ne.items.forEach((e,t)=>Ne.recolorRail(t,sr(pt(e.key)))),await Ne.back())},zoom(){Ne.zoom=!Ne.zoom,Ne.aim(),Ne.dirty=!0,qt()},open(e){Hi=e.s,qt()},swap(e){let t=[...e.s==="head"?[null]:[],...It(e.s)],i=t.findIndex(a=>(a?.id??null)===(qe[e.s]??null)),r=t[(i+ +e.d+t.length)%t.length];Qu(r,e.s)},who(e){e.w===ar||Ne?.busy||(on(e.w),rr(),ir(),qt(),Ea())},match(){let e=an(Hi||"top");e&&wy(e)},color(e){let t=pt(e.p);Rs[t.id]=e.c,qe?.[t.slot]===t.id?Ne.wear({[t.slot]:sr(t)}):!qe&&t.slot===ct&&Ne?.recolorRail(It(ct).indexOf(t),sr(t)),qt(),td(),ze(`[data-a=color][data-p="${t.id}"][data-c="${CSS.escape(e.c)}"]`,ze(".sheet")||ze("#panel"))?.focus({preventScroll:!0})},size(e){let t=pt(e.p);Vl[t.slot]=e.z,yi.set("size",Vl),qt(),td()},add1(e){let t=pt(e.p),i=sn(t);if(!i)return ze(".sz")?.classList.add("ask"),Hr(J("pick_size"));ed(t,i)&&Hr(J("added"),["cart",J("cart")])},async addset(){if(Ne.busy)return;let e=nd(),t=e.find(r=>!sn(r));if(t)return Hi=t.slot,qt(),ze(".sz")?.classList.add("ask"),Hr(`${J("pick_size")}: ${Ni(t)}`);let i=e.filter(r=>ed(r,sn(r)));i.length&&(document.body.classList.add("bagging"),yr(),await Ne.bag(i.map(r=>r.slot),rt.accent),document.body.classList.remove("bagging"),yr(),Ms())},async share(){let e=location.href.split("#")[0]+Ty();if(navigator.share&&matchMedia("(pointer: coarse)").matches){try{await navigator.share({title:nr("store"),url:e})}catch{}return}try{await navigator.clipboard.writeText(e),Hr(J("copied"))}catch{prompt(J("share"),e)}},async photo(){let e=await Ne.shot(),t=new File([e],"outfit.jpg",{type:"image/jpeg"});if(navigator.canShare?.({files:[t]})&&matchMedia("(pointer: coarse)").matches){try{await navigator.share({files:[t]})}catch{}return}let i=document.createElement("a");i.href=URL.createObjectURL(e),i.download="outfit.jpg",i.click(),Hr(J("saved"))},qty(e){let t=Lt[e.i];t&&(t.qty=+e.d?t.qty+ +e.d:0,t.qty<1&&Lt.splice(e.i,1),$l(),Ms())},cw(e){ws=e.w,Ts()},cat(e){Es=e.s,Ts()},coupon(){wa=ze("#co").coupon.value.trim(),yi.set("coupon",wa),Kl()}};document.addEventListener("click",e=>{let t=e.target.closest("[data-a]");if(!(!t||t.disabled)){if(t.tagName==="A"&&t.dataset.a==="close"){bs();return}Ls[t.dataset.a]?.(t.dataset)}});document.addEventListener("submit",e=>{if(e.preventDefault(),e.target.id==="co"&&Cy(e.target),e.target.id==="tr"){let t=e.target;kr("track",{no:t.no.value,phone:t.phone.value}).then(i=>location.hash="#/order/"+i.token).catch(i=>ze(".er",t).textContent=As(i))}});document.addEventListener("input",e=>{e.target.id==="q"&&(Jl=e.target.value,ze(".grid").innerHTML=ld(),rd(ze(".grid"))),e.target.name==="zone"&&Kl(),e.target.name==="method"&&Zl()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&ze(".sheet"))return Xl();if(e.key==="Tab"&&ze(".sheet")){let i=ln("a[href],button:not([disabled]),input,select,textarea",ze(".sheet"));if(!i.length)return;e.shiftKey&&(document.activeElement===i[0]||document.activeElement===ze(".sheet"))?(e.preventDefault(),i.at(-1).focus()):!e.shiftKey&&document.activeElement===i.at(-1)&&(e.preventDefault(),i[0].focus())}if(ze(".sheet")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!Ne)return;let t=nt==="ar";if(e.key==="ArrowLeft"||e.key==="ArrowRight"){let i=e.key==="ArrowRight"?1:-1;qe?(Ne.yaw+=i*.35,Ne.dirty=!0):Ne.focus($t[ct]+i)}e.key==="Enter"&&e.target===document.body&&!qe&&Ls.try()});addEventListener("hashchange",ud);(async()=>{let e;try{e=await kr("store")}catch{ze("#load").innerHTML=`<p>${tr[nt].e.net}</p><button class="btn" onclick="location.reload()">${tr[nt].refresh}</button>`;return}rt=e.settings,_i=e.products,jl=e.zones,Yl(),rr(),ze("#load span").textContent=J("loading"),ct=di.find(t=>It(t).length)||"top",di.forEach(t=>$t[t]=Math.floor((It(t).length-1)/2)>0?Math.floor((It(t).length-1)/2):0);try{Ne=new ys(ze("#stage"),{name:nr("store"),onFocus(t){($t[ct]!==t||!ze("#panel h1"))&&($t[ct]=t,qe||qt())},onReady(){document.body.classList.add("ready")},onPick(){qe||Ls.try()},onPart(t){qe&&(Hi=t,qt())},onAnchors:sd,onWall:t=>oi.style.setProperty("--wr",t),onSize:()=>requestAnimationFrame(yr),onWait(t){document.body.classList.toggle("waiting",t)},onBag(){ze(".bagb")?.animate([{transform:"scale(1)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],350)}}),window.__stage=Ne,Ne.theme({...rt,night:oi.dataset.theme==="dark"})}catch(t){console.error(t),Ne=null,document.body.classList.add("ready","flat")}ir(),qt(),Ne&&(Ne.snap=!0,location.hash.startsWith("#/fit")||Ea()),_i.length||document.body.classList.add("ready"),ud(),document.fonts?.ready.then(yr),new ResizeObserver(yr).observe(ze("#panel"))})();
