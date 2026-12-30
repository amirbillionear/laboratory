var Kp=Object.defineProperty;var $p=(n,t)=>{for(var e in t)Kp(n,e,{get:t[e],enumerable:!0})};var xd=0,ah=1,vd=2;var fo=1,Sd=2,es=3,On=0,ci=1,zi=2,ki=0,is=1,ns=2,lh=3,ch=4,Md=5;var ur=100,Ed=101,Ad=102,Td=103,Rd=104,Cd=200,Pd=201,Id=202,Dd=203,hh=204,uh=205,Fd=206,Nd=207,Ld=208,Ud=209,Bd=210,Od=211,zd=212,kd=213,Gd=214,ba=0,ya=1,xa=2,Vr=3,va=4,Sa=5,Ma=6,Ea=7,dh=0,Vd=1,Hd=2,Qi=0,po=1,_o=2,mo=3,rs=4,go=5,wo=6,bo=7;var fh=300,dr=301,ss=302,sl=303,ol=304,js=1e3,Yi=1001,Aa=1002,Pe=1003,Wd=1004;var yo=1005;var ni=1006,al=1007;var tn=1008;var _i=1009,ph=1010,_h=1011,os=1012,ll=1013,Gi=1014,Ci=1015,ze=1016,cl=1017,hl=1018,fr=1020,mh=35902,gh=35899,wh=1021,bh=1022,Pi=1023,_n=1026,gn=1027,ul=1028,dl=1029,zn=1030,fl=1031;var pl=1033,xo=33776,vo=33777,So=33778,Mo=33779,_l=35840,ml=35841,gl=35842,wl=35843,bl=36196,yl=37492,xl=37496,vl=37488,Sl=37489,Eo=37490,Ml=37491,El=37808,Al=37809,Tl=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Dl=37815,Fl=37816,Nl=37817,Ll=37818,Ul=37819,Bl=37820,Ol=37821,zl=36492,kl=36494,Gl=36495,Vl=36283,Hl=36284,Ao=36285,Wl=36286;var Js=2300,Ta=2301,ga=2302,Qc=2303,th=2400,eh=2401,ih=2402;var Xd=3200,yh=3201;var Xl=0,qd=1,wn="",fi="srgb",Zs="srgb-linear",Ks="linear",ce="srgb";var wa=7680;var Yd=519,jd=512,Jd=513,Zd=514,xh=515,Kd=516,$d=517,vh=518,Sh=519,Qd=35044,tf=35048;var Mh="300 es",Ti=2e3,Hr=2001;function Qp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function t_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){let n=$s("canvas");return n.style.display="block",n}var Hu={},Wr=null;function Eh(...n){let t="THREE."+n.shift();Wr?Wr("log",t,...n):console.log(t,...n)}function nf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=nf(n);let t="THREE."+n.shift();if(Wr)Wr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=nf(n);let t="THREE."+n.shift();if(Wr)Wr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function lr(...n){let t=n.join(" ");t in Hu||(Hu[t]=!0,Bt(...n))}function rf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var sf={[ba]:ba,[xa]:Ma,[va]:va,[Vr]:Sa,[ya]:ya,[Ma]:xa,[Ea]:Ea,[Sa]:Vr},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,qs=Math.PI/180,Xr=180/Math.PI;function as(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Ah(n,t){return(n%t+t)%t}function e_(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function i_(n,t,e){return n!==t?(e-n)/(t-n):0}function Ys(n,t,e){return(1-e)*n+e*t}function n_(n,t,e,i){return Ys(n,t,1-Math.exp(-e*i))}function r_(n,t=1){return t-Math.abs(Ah(n,t*2)-t)}function s_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function o_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function a_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function l_(n,t){return n+Math.random()*(t-n)}function c_(n){return n*(.5-Math.random())}function h_(n){n!==void 0&&(Wu=n);let t=Wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u_(n){return n*qs}function d_(n){return n*Xr}function f_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function p_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Th(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function __(n,t,e,i,r){let s=Math.cos,o=Math.sin,l=s(e/2),c=o(e/2),h=s((t+i)/2),u=o((t+i)/2),f=s((t-i)/2),d=o((t-i)/2),p=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(l*u,c*f,c*d,l*h);break;case"YZY":n.set(c*d,l*u,c*f,l*h);break;case"ZXZ":n.set(c*f,c*d,l*u,l*h);break;case"XZX":n.set(l*u,c*g,c*p,l*h);break;case"YXY":n.set(c*p,l*u,c*g,l*h);break;case"ZYZ":n.set(c*g,c*p,l*u,l*h);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(n,t){if(t.constructor===Float32Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function af(n,t){if(t.constructor===Float32Array)return n;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var lf={DEG2RAD:qs,RAD2DEG:Xr,generateUUID:as,clamp:ne,euclideanModulo:Ah,mapLinear:e_,inverseLerp:i_,lerp:Ys,damp:n_,pingpong:r_,smoothstep:s_,smootherstep:o_,randInt:a_,randFloat:l_,randFloatSpread:c_,seededRandom:h_,degToRad:u_,radToDeg:d_,isPowerOfTwo:f_,ceilPowerOfTwo:p_,floorPowerOfTwo:Th,setQuaternionFromProperEuler:__,normalize:af,denormalize:of},Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,l){let c=i[r+0],h=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(f!==v||c!==d||h!==p||u!==g){let _=c*d+h*p+u*g+f*v;_<0&&(d=-d,p=-p,g=-g,v=-v,_=-_);let m=1-l;if(_<.9995){let S=Math.acos(_),P=Math.sin(S);m=Math.sin(m*S)/P,l=Math.sin(l*S)/P,c=c*m+d*l,h=h*m+p*l,u=u*m+g*l,f=f*m+v*l}else{c=c*m+d*l,h=h*m+p*l,u=u*m+g*l,f=f*m+v*l;let S=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=S,h*=S,u*=S,f*=S}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let l=i[r],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return t[e]=l*g+u*f+c*p-h*d,t[e+1]=c*g+u*d+h*f-l*p,t[e+2]=h*g+u*p+l*d-c*f,t[e+3]=u*g-l*f-c*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,h=l(i/2),u=l(r/2),f=l(s/2),d=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*f+h*p*g,this._y=h*p*f-d*u*g,this._z=h*u*g+d*p*f,this._w=h*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+h*p*g,this._y=h*p*f-d*u*g,this._z=h*u*g-d*p*f,this._w=h*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-h*p*g,this._y=h*p*f+d*u*g,this._z=h*u*g+d*p*f,this._w=h*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-h*p*g,this._y=h*p*f+d*u*g,this._z=h*u*g-d*p*f,this._w=h*u*f+d*p*g;break;case"YZX":this._x=d*u*f+h*p*g,this._y=h*p*f+d*u*g,this._z=h*u*g-d*p*f,this._w=h*u*f-d*p*g;break;case"XZY":this._x=d*u*f-h*p*g,this._y=h*p*f-d*u*g,this._z=h*u*g+d*p*f,this._w=h*u*f+d*p*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=i+l+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-h)*p,this._z=(o-r)*p}else if(i>l&&i>f){let p=2*Math.sqrt(1+i-l-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+h)/p}else if(l>f){let p=2*Math.sqrt(1+l-i-f);this._w=(s-h)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-l);this._w=(o-r)/p,this._x=(s+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+o*l+r*h-s*c,this._y=r*u+o*c+s*l-i*h,this._z=s*u+o*h+i*c-r*l,this._w=o*u-i*l-r*c-s*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(i=-i,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+i*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,h=2*(o*r-l*i),u=2*(l*e-s*r),f=2*(s*i-o*e);return this.x=e+c*h+o*f-l*u,this.y=i+c*u+l*h-s*f,this.z=r+c*f+s*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new H,Xu=new Oi,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,l,c,h)}set(t,e,i,r,s,o,l,c,h){let u=this.elements;return u[0]=t,u[1]=r,u[2]=l,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],l=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],p=i[5],g=i[8],v=r[0],_=r[3],m=r[6],S=r[1],P=r[4],A=r[7],C=r[2],R=r[5],w=r[8];return s[0]=o*v+l*S+c*C,s[3]=o*_+l*P+c*R,s[6]=o*m+l*A+c*w,s[1]=h*v+u*S+f*C,s[4]=h*_+u*P+f*R,s[7]=h*m+u*A+f*w,s[2]=d*v+p*S+g*C,s[5]=d*_+p*P+g*R,s[8]=d*m+p*A+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*l*h-i*s*u+i*l*c+r*s*h-r*o*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],u=t[8],f=u*o-l*h,d=l*c-u*s,p=h*s-o*c,g=e*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(r*h-u*i)*v,t[2]=(l*i-r*o)*v,t[3]=d*v,t[4]=(u*e-r*c)*v,t[5]=(r*s-l*e)*v,t[6]=p*v,t[7]=(i*c-h*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,l){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*o+h*l)+o+t,-r*h,r*c,-r*(-h*o+c*l)+l+e,0,0,1),this}scale(t,e){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new Wt,qu=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m_(){let n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ce&&(r.r=pn(r.r),r.g=pn(r.g),r.b=pn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wn?Ks:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:t,whitePoint:i,transfer:Ks,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),n}var ie=m_();function pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Tr===void 0&&(Tr=$s("canvas")),Tr.width=t.width,Tr.height=t.height;let r=Tr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pn(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(pn(e[i]/255)*255):e[i]=pn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g_=0,qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Nc(r[o].image)):s.push(Nc(r[o]))}else s=Nc(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var w_=0,Lc=new H,ai=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yi,r=Yi,s=ni,o=tn,l=Pi,c=_i,h=n.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=as(),this.name="",this.source=new qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=fh;ai.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],p=c[5],g=c[9],v=c[2],_=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+_)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,A=(p+1)/2,C=(m+1)/2,R=(u+d)/4,w=(f+v)/4,M=(g+_)/4;return P>A&&P>C?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=R/i,s=w/i):A>C?A<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),i=R/r,s=M/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=w/s,r=M/s),this.set(i,r,s,e),this}let S=Math.sqrt((_-g)*(_-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(_-g)/S,this.y=(f-v)/S,this.z=(d-u)/S,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ai({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new qr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qs=class extends ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_)}set(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=l,m[13]=c,m[2]=h,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/Rr.setFromMatrixColumn(t,0).length(),s=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,p=o*f,g=l*u,v=l*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=p+g*h,e[5]=d-v*h,e[9]=-l*c,e[2]=v-d*h,e[6]=g+p*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,p=c*f,g=h*u,v=h*f;e[0]=d+v*l,e[4]=g*l-p,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-l,e[2]=p*l-g,e[6]=v+d*l,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,p=c*f,g=h*u,v=h*f;e[0]=d-v*l,e[4]=-o*f,e[8]=g+p*l,e[1]=p+g*l,e[5]=o*u,e[9]=v-d*l,e[2]=-o*h,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,p=o*f,g=l*u,v=l*f;e[0]=c*u,e[4]=g*h-p,e[8]=d*h+v,e[1]=c*f,e[5]=v*h+d,e[9]=p*h-g,e[2]=-h,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*h,g=l*c,v=l*h;e[0]=c*u,e[4]=v-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-l*u,e[2]=-h*u,e[6]=p*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,p=o*h,g=l*c,v=l*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+v,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=l*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b_,t,y_)}lookAt(t,e,i){let r=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Tn.crossVectors(i,wi),Tn.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Tn.crossVectors(i,wi)),Tn.normalize(),qo.crossVectors(wi,Tn),r[0]=Tn.x,r[4]=qo.x,r[8]=wi.x,r[1]=Tn.y,r[5]=qo.y,r[9]=wi.y,r[2]=Tn.z,r[6]=qo.z,r[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],l=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],p=i[13],g=i[2],v=i[6],_=i[10],m=i[14],S=i[3],P=i[7],A=i[11],C=i[15],R=r[0],w=r[4],M=r[8],G=r[12],N=r[1],U=r[5],W=r[9],Z=r[13],F=r[2],Y=r[6],$=r[10],q=r[14],ot=r[3],J=r[7],nt=r[11],st=r[15];return s[0]=o*R+l*N+c*F+h*ot,s[4]=o*w+l*U+c*Y+h*J,s[8]=o*M+l*W+c*$+h*nt,s[12]=o*G+l*Z+c*q+h*st,s[1]=u*R+f*N+d*F+p*ot,s[5]=u*w+f*U+d*Y+p*J,s[9]=u*M+f*W+d*$+p*nt,s[13]=u*G+f*Z+d*q+p*st,s[2]=g*R+v*N+_*F+m*ot,s[6]=g*w+v*U+_*Y+m*J,s[10]=g*M+v*W+_*$+m*nt,s[14]=g*G+v*Z+_*q+m*st,s[3]=S*R+P*N+A*F+C*ot,s[7]=S*w+P*U+A*Y+C*J,s[11]=S*M+P*W+A*$+C*nt,s[15]=S*G+P*Z+A*q+C*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],p=t[14],g=t[3],v=t[7],_=t[11],m=t[15],S=c*p-h*d,P=l*p-h*f,A=l*d-c*f,C=o*p-h*u,R=o*d-c*u,w=o*f-l*u;return e*(v*S-_*P+m*A)-i*(g*S-_*C+m*R)+r*(g*P-v*C+m*w)-s*(g*A-v*R+_*w)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10];return e*(o*u-l*h)-i*(s*u-l*c)+r*(s*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],p=t[11],g=t[12],v=t[13],_=t[14],m=t[15],S=e*l-i*o,P=e*c-r*o,A=e*h-s*o,C=i*c-r*l,R=i*h-s*l,w=r*h-s*c,M=u*v-f*g,G=u*_-d*g,N=u*m-p*g,U=f*_-d*v,W=f*m-p*v,Z=d*m-p*_,F=S*Z-P*W+A*U+C*N-R*G+w*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/F;return t[0]=(l*Z-c*W+h*U)*Y,t[1]=(r*W-i*Z-s*U)*Y,t[2]=(v*w-_*R+m*C)*Y,t[3]=(d*R-f*w-p*C)*Y,t[4]=(c*N-o*Z-h*G)*Y,t[5]=(e*Z-r*N+s*G)*Y,t[6]=(_*A-g*w-m*P)*Y,t[7]=(u*w-d*A+p*P)*Y,t[8]=(o*W-l*N+h*M)*Y,t[9]=(i*N-e*W-s*M)*Y,t[10]=(g*R-v*A+m*S)*Y,t[11]=(f*A-u*R-p*S)*Y,t[12]=(l*G-o*U-c*M)*Y,t[13]=(e*U-i*G+r*M)*Y,t[14]=(v*P-g*C-_*S)*Y,t[15]=(u*C-f*P+d*S)*Y,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,l=t.y,c=t.z,h=s*o,u=s*l;return this.set(h*o+i,h*l-r*c,h*c+r*l,0,h*l+r*c,u*l+i,u*c-r*o,0,h*c-r*l,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,h=s+s,u=o+o,f=l+l,d=s*h,p=s*u,g=s*f,v=o*u,_=o*f,m=l*f,S=c*h,P=c*u,A=c*f,C=i.x,R=i.y,w=i.z;return r[0]=(1-(v+m))*C,r[1]=(p+A)*C,r[2]=(g-P)*C,r[3]=0,r[4]=(p-A)*R,r[5]=(1-(d+m))*R,r[6]=(_+S)*R,r[7]=0,r[8]=(g+P)*w,r[9]=(_-S)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=Rr.set(r[0],r[1],r[2]).length(),l=Rr.set(r[4],r[5],r[6]).length(),c=Rr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ni.copy(this);let h=1/o,u=1/l,f=1/c;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,e.setFromRotationMatrix(Ni),i.x=o,i.y=l,i.z=c,this}makePerspective(t,e,i,r,s,o,l=Ti,c=!1){let h=this.elements,u=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),p=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(l===Ti)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(l===Hr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,r,s,o,l=Ti,c=!1){let h=this.elements,u=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),p=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(l===Ti)g=-2/(o-s),v=-(o+s)/(o-s);else if(l===Hr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new H,Ni=new ue,b_=new H(0,0,0),y_=new H(1,1,1),Tn=new H,qo=new H,wi=new H,ju=new ue,Ju=new Oi,Ji=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],h=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x_=0,Zu=new H,Cr=new Oi,cn=new ue,Yo=new H,zs=new H,v_=new H,S_=new Oi,Ku=new H(1,0,0),$u=new H(0,1,0),Qu=new H(0,0,1),td={type:"added"},M_={type:"removed"},Pr={type:"childadded",child:null},Uc={type:"childremoved",child:null},Ye=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Ji,i=new Oi,r=new H(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(Ku,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ku,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yo.copy(t):Yo.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(zs,Yo,this.up):cn.lookAt(Yo,zs,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(cn),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M_),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,v_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,S_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(l){let c=[];for(let h in l){let u=l[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ye.DEFAULT_UP=new H(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},E_={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let v of t.hand.values()){let _=e.getJointPose(v,i),m=this._getHandJoint(h,v);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(E_)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ie.workingColorSpace){if(t=Ah(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Bc(o,s,t+1/3),this.g=Bc(o,s,t),this.b=Bc(o,s,t-1/3)}return ie.colorSpaceToWorking(this,r),this}setStyle(t,e=fi){function i(s){s!==void 0&&parseFloat(s)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pn(t.r),this.g=pn(t.g),this.b=pn(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return ie.workingToColorSpace(ii.copy(this),t),Math.round(ne(ii.r*255,0,255))*65536+Math.round(ne(ii.g*255,0,255))*256+Math.round(ne(ii.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ii.copy(this),e);let i=ii.r,r=ii.g,s=ii.b,o=Math.max(i,r,s),l=Math.min(i,r,s),c,h,u=(l+o)/2;if(l===o)c=0,h=0;else{let f=o-l;switch(h=u<=.5?f/(o+l):f/(2-o-l),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=fi){ie.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,r=ii.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(jo);let i=Ys(Rn.h,jo.h,e),r=Ys(Rn.s,jo.s,e),s=Ys(Rn.l,jo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ut;Ut.NAMES=cf;var Ia=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Da=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Li=new H,hn=new H,Oc=new H,un=new H,Ir=new H,Dr=new H,ed=new H,zc=new H,kc=new H,Gc=new H,Vc=new Me,Hc=new Me,Wc=new Me,Dn=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Li.subVectors(t,e),r.cross(Li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Li.subVectors(r,e),hn.subVectors(i,e),Oc.subVectors(t,e);let o=Li.dot(Li),l=Li.dot(hn),c=Li.dot(Oc),h=hn.dot(hn),u=hn.dot(Oc),f=o*h-l*l;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(h*c-l*u)*d,g=(o*u-l*c)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,i,r,s,o,l,c){return this.getBarycoord(t,e,i,r,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,un.x),c.addScaledVector(o,un.y),c.addScaledVector(l,un.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Vc,s.x),o.addScaledVector(Hc,s.y),o.addScaledVector(Wc,s.z),o}static isFrontFacing(t,e,i,r){return Li.subVectors(i,e),hn.subVectors(t,e),Li.cross(hn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Li.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,l;Ir.subVectors(r,i),Dr.subVectors(s,i),zc.subVectors(t,i);let c=Ir.dot(zc),h=Dr.dot(zc);if(c<=0&&h<=0)return e.copy(i);kc.subVectors(t,r);let u=Ir.dot(kc),f=Dr.dot(kc);if(u>=0&&f<=u)return e.copy(r);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(i).addScaledVector(Ir,o);Gc.subVectors(t,s);let p=Ir.dot(Gc),g=Dr.dot(Gc);if(g>=0&&p<=g)return e.copy(s);let v=p*h-c*g;if(v<=0&&h>=0&&g<=0)return l=h/(h-g),e.copy(i).addScaledVector(Dr,l);let _=u*g-p*f;if(_<=0&&f-u>=0&&p-g>=0)return ed.subVectors(s,r),l=(f-u)/(f-u+(p-g)),e.copy(r).addScaledVector(ed,l);let m=1/(_+v+d);return o=v*m,l=d*m,e.copy(i).addScaledVector(Ir,o).addScaledVector(Dr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),Zo.subVectors(this.max,ks),Fr.subVectors(t.a,ks),Nr.subVectors(t.b,ks),Lr.subVectors(t.c,ks),Cn.subVectors(Nr,Fr),Pn.subVectors(Lr,Nr),rr.subVectors(Fr,Lr);let e=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-rr.z,rr.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,rr.z,0,-rr.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-rr.y,rr.x,0];return!Xc(e,Fr,Nr,Lr,Zo)||(e=[1,0,0,0,1,0,0,0,1],!Xc(e,Fr,Nr,Lr,Zo))?!1:(Ko.crossVectors(Cn,Pn),e=[Ko.x,Ko.y,Ko.z],Xc(e,Fr,Nr,Lr,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},dn=[new H,new H,new H,new H,new H,new H,new H,new H],Ui=new H,Jo=new Zi,Fr=new H,Nr=new H,Lr=new H,Cn=new H,Pn=new H,rr=new H,ks=new H,Zo=new H,Ko=new H,sr=new H;function Xc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){sr.fromArray(n,s);let l=r.x*Math.abs(sr.x)+r.y*Math.abs(sr.y)+r.z*Math.abs(sr.z),c=t.dot(sr),h=e.dot(sr),u=i.dot(sr);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}var Le=new H,$o=new Vt,A_=0,Ri=class extends ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qd,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$o.fromBufferAttribute(this,e),$o.applyMatrix3(t),this.setXY(e,$o.x,$o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}};var eo=class extends Ri{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var io=class extends Ri{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qe=class extends Ri{constructor(t,e,i){super(new Float32Array(t),e,i)}},T_=new Zi,Gs=new H,qc=new H,Ki=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):T_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Gs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(qc)),this.expandByPoint(Gs.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R_=0,Ai=new ue,Yc=new Ye,Ur=new H,bi=new Zi,Vs=new Zi,Xe=new H,yi=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?io:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Vs.setFromBufferAttribute(l),this.morphTargetsRelative?(Xe.addVectors(bi.min,Vs.min),bi.expandByPoint(Xe),Xe.addVectors(bi.max,Vs.max),bi.expandByPoint(Xe)):(bi.expandByPoint(Vs.min),bi.expandByPoint(Vs.max))}bi.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)Xe.fromBufferAttribute(l,h),c&&(Ur.fromBufferAttribute(t,h),Xe.add(Ur)),r=Math.max(r,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let l=[],c=[],h=new Uint8Array(i.count);for(let G=0;G<i.count;G++)l[G]=new H,c[G]=new H;let u=new H,f=new H,d=new H,p=new Vt,g=new Vt,v=new Vt,_=new H,m=new H;function S(G,N,U){h[G]=h[N]=h[U]=1,u.fromBufferAttribute(i,G),f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,U),p.fromBufferAttribute(s,G),g.fromBufferAttribute(s,N),v.fromBufferAttribute(s,U),f.sub(u),d.sub(u),g.sub(p),v.sub(p);let W=1/(g.x*v.y-v.x*g.y);isFinite(W)&&(_.copy(f).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(W),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(W),l[G].add(_),l[N].add(_),l[U].add(_),c[G].add(m),c[N].add(m),c[U].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let G=0,N=P.length;G<N;++G){let U=P[G],W=U.start,Z=U.count;for(let F=W,Y=W+Z;F<Y;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new H,C=new H,R=new H,w=new H;function M(G){R.fromBufferAttribute(r,G),w.copy(R);let N=l[G];A.copy(N),A.sub(R.multiplyScalar(R.dot(N))).normalize(),C.crossVectors(w,N);let W=C.dot(c[G])<0?-1:1;o.setXYZW(G,A.x,A.y,A.z,W)}for(let G=0,N=i.count;G<N;++G)h[G]&&M(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ri(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new H,s=new H,o=new H,l=new H,c=new H,h=new H,u=new H,f=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),_=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,_),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,_),l.add(u),c.add(u),h.add(u),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(_,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(l,c){let h=l.array,u=l.itemSize,f=l.normalized,d=new h.constructor(c.length*u),p=0,g=0;for(let v=0,_=c.length;v<_;v++){l.isInterleavedBufferAttribute?p=c[v]*l.data.stride+l.offset:p=c[v]*u;for(let m=0;m<u;m++)d[g++]=h[p++]}return new Ri(d,u,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=t(c,i);e.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,f=h.length;u<f;u++){let d=h[u],p=t(d,i);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let p=h[f];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(e))}let s=t.morphAttributes;for(let h in s){let u=[],f=s[h];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new H,C_=new H,P_=new Wt,Bi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=jc.subVectors(i,e).cross(C_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(jc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||P_.getNormalMatrix(t),r=this.coplanarPoint(jc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I_=0,$i=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=as(),this.name="",this.type="Material",this.blending=is,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fn=new H,Jc=new H,Qo=new H,ta=new H,jr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Jc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(Jc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),l=ta.dot(this.direction),c=-ta.dot(Qo),h=ta.lengthSq(),u=Math.abs(1-o*o),f,d,p,g;if(u>0)if(f=o*c-l,d=o*l-c,g=s*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,p=f*(f+o*d+2*l)+d*(o*f+d+2*c)+h}else d=s,f=Math.max(0,-(o*d+l)),p=-f*f+d*(d+2*c)+h;else d=-s,f=Math.max(0,-(o*d+l)),p=-f*f+d*(d+2*c)+h;else d<=-g?(f=Math.max(0,-(-o*s+l)),d=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+h):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+h):(f=Math.max(0,-(o*s+l)),d=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+d*(d+2*c)+h);else d=o>0?-s:s,f=Math.max(0,-(o*d+l)),p=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Jc).addScaledVector(Qo,d),p}intersectSphere(t,e){if(t.radius<0)return null;fn.subVectors(t.center,this.origin);let i=fn.dot(this.direction),r=fn.dot(fn)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,l,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,r=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,r=(t.min.x-d.x)*h),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(l=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(l=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,l=this.direction,c=l.x,h=l.y,u=l.z,f=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,_=e.z-o.z,m=i.x-o.x,S=i.y-o.y,P=i.z-o.z,A=Math.abs(c),C=Math.abs(h),R=Math.abs(u),w,M,G,N,U,W,Z,F,Y,$,q,ot;if(A>=C&&A>=R?(G=c,W=f,Y=g,ot=m,c>=0?(w=h,M=u,N=d,U=p,Z=v,F=_,$=S,q=P):(w=u,M=h,N=p,U=d,Z=_,F=v,$=P,q=S)):C>=R?(G=h,W=d,Y=v,ot=S,h>=0?(w=u,M=c,N=p,U=f,Z=_,F=g,$=P,q=m):(w=c,M=u,N=f,U=p,Z=g,F=_,$=m,q=P)):(G=u,W=p,Y=_,ot=P,u>=0?(w=c,M=h,N=f,U=d,Z=g,F=v,$=m,q=S):(w=h,M=c,N=d,U=f,Z=v,F=g,$=S,q=m)),G===0)return null;let J=w/G,nt=M/G,st=1/G,Pt=N-J*W,Yt=U-nt*W,tt=Z-J*Y,St=F-nt*Y,Tt=$-J*ot,zt=q-nt*ot,Mt=Tt*St-zt*tt,Jt=Pt*zt-Yt*Tt,Fe=tt*Yt-St*Pt;if(r){if(Mt<0||Jt<0||Fe<0)return null}else if((Mt<0||Jt<0||Fe<0)&&(Mt>0||Jt>0||Fe>0))return null;let Gt=Mt+Jt+Fe;if(Gt===0)return null;let fe=st*(Mt*W+Jt*Y+Fe*ot);return(Gt>0?fe<0:fe>0)?null:this.at(fe/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cr=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new ue,or=new jr,ea=new Ki,nd=new H,ia=new H,na=new H,ra=new H,Zc=new H,sa=new H,rd=new H,oa=new H,li=class extends Ye{constructor(t=new yi,e=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(s&&l){sa.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let u=l[c],f=s[c];u!==0&&(Zc.fromBufferAttribute(f,t),o?sa.addScaledVector(Zc,u):sa.addScaledVector(Zc.sub(e),u))}e.add(sa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),or.copy(t.ray).recast(t.near),!(ea.containsPoint(or.origin)===!1&&(or.intersectSphere(ea,nd)===null||or.origin.distanceToSquared(nd)>(t.far-t.near)**2))&&(id.copy(s).invert(),or.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let _=d[g],m=o[_.materialIndex],S=Math.max(_.start,p.start),P=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let A=S,C=P;A<C;A+=3){let R=l.getX(A),w=l.getX(A+1),M=l.getX(A+2);r=aa(this,m,t,i,h,u,f,R,w,M),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let _=g,m=v;_<m;_+=3){let S=l.getX(_),P=l.getX(_+1),A=l.getX(_+2);r=aa(this,o,t,i,h,u,f,S,P,A),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let _=d[g],m=o[_.materialIndex],S=Math.max(_.start,p.start),P=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let A=S,C=P;A<C;A+=3){let R=A,w=A+1,M=A+2;r=aa(this,m,t,i,h,u,f,R,w,M),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let _=g,m=v;_<m;_+=3){let S=_,P=_+1,A=_+2;r=aa(this,o,t,i,h,u,f,S,P,A),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};function D_(n,t,e,i,r,s,o,l){let c;if(t.side===ci?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,t.side===On,l),c===null)return null;oa.copy(l),oa.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(oa);return h<e.near||h>e.far?null:{distance:h,point:oa.clone(),object:n}}function aa(n,t,e,i,r,s,o,l,c,h){n.getVertexPosition(l,ia),n.getVertexPosition(c,na),n.getVertexPosition(h,ra);let u=D_(n,t,e,i,ia,na,ra,rd);if(u){let f=new H;Dn.getBarycoord(rd,ia,na,ra,f),r&&(u.uv=Dn.getInterpolatedAttribute(r,l,c,h,f,new Vt)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,l,c,h,f,new Vt)),o&&(u.normal=Dn.getInterpolatedAttribute(o,l,c,h,f,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:c,c:h,normal:new H,materialIndex:0};Dn.getNormal(ia,na,ra,d.normal),u.face=d,u.barycoord=f}return u}var Jr=class extends ai{constructor(t=null,e=1,i=1,r,s,o,l,c,h=Pe,u=Pe,f,d){super(null,o,l,c,h,u,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends Ri{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new ue,sd=new ue,la=[],od=new Zi,F_=new ue,Hs=new li,Ws=new Ki,Fa=class extends li{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new no(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,F_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),od.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Br),Ws.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let l=0;l<i.length;l++)i[l]=r[o+l]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(i),t.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Br),sd.multiplyMatrices(i,Br),Hs.matrixWorld=sd,Hs.raycast(t,la);for(let o=0,l=la.length;o<l;o++){let c=la[o];c.instanceId=s,c.object=this,e.push(c)}la.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new no(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(r*this.count),r,this.count,ul,Ci));let s=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new Ki,N_=new Vt(.5,.5),ca=new H,Nn=class{constructor(t=new Bi,e=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],h=s[3],u=s[4],f=s[5],d=s[6],p=s[7],g=s[8],v=s[9],_=s[10],m=s[11],S=s[12],P=s[13],A=s[14],C=s[15];if(r[0].setComponents(h-o,p-u,m-g,C-S).normalize(),r[1].setComponents(h+o,p+u,m+g,C+S).normalize(),r[2].setComponents(h+l,p+f,m+v,C+P).normalize(),r[3].setComponents(h-l,p-f,m-v,C-P).normalize(),i)r[4].setComponents(c,d,_,A).normalize(),r[5].setComponents(h-c,p-d,m-_,C-A).normalize();else if(r[4].setComponents(h-c,p-d,m-_,C-A).normalize(),e===Ti)r[5].setComponents(h+c,p+d,m+_,C+A).normalize();else if(e===Hr)r[5].setComponents(c,d,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=N_.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ca.x=r.normal.x>0?t.max.x:t.min.x,ca.y=r.normal.y>0?t.max.y:t.min.y,ca.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new ue,Na=class n{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];ad.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Nn),i[r].setFromProjectionMatrix(ad,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Nn),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ro=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},La=new H,Ua=new H,ld=new ue,Xs=new jr,ha=new Ki,Kc=new H,cd=new H,Ba=class extends Ye{constructor(t=new yi,e=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)La.fromBufferAttribute(e,r-1),Ua.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=La.distanceTo(Ua);t.setAttribute("lineDistance",new qe(i,1))}else Bt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ha.copy(i.boundingSphere),ha.applyMatrix4(r),ha.radius+=s,t.ray.intersectsSphere(ha)===!1)return;ld.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(ld);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,_=g-1;v<_;v+=h){let m=u.getX(v),S=u.getX(v+1),P=ua(this,t,Xs,c,m,S,v);P&&e.push(P)}if(this.isLineLoop){let v=u.getX(g-1),_=u.getX(p),m=ua(this,t,Xs,c,v,_,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,_=g-1;v<_;v+=h){let m=ua(this,t,Xs,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=ua(this,t,Xs,c,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function ua(n,t,e,i,r,s,o){let l=n.geometry.attributes.position;if(La.fromBufferAttribute(l,r),Ua.fromBufferAttribute(l,s),e.distanceSqToSegment(La,Ua,Kc,cd)>i)return;Kc.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Kc);if(!(h<t.near||h>t.far))return{distance:h,point:cd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var hd=new H,ud=new H,Oa=class extends Ba{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)hd.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+hd.distanceTo(ud);t.setAttribute("lineDistance",new qe(i,1))}else Bt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var za=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dd=new ue,nh=new jr,da=new Ki,fa=new H,ka=class extends Ye{constructor(t=new yi,e=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(r),da.radius+=s,t.ray.intersectsSphere(da)===!1)return;dd.copy(r).invert(),nh.copy(t.ray).applyMatrix4(dd);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let _=h.getX(g);fa.fromBufferAttribute(f,_),fd(fa,_,c,r,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,v=p;g<v;g++)fa.fromBufferAttribute(f,g),fd(fa,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function fd(n,t,e,i,r,s,o){let l=nh.distanceSqToPoint(n);if(l<e){let c=new H;nh.closestPointToPoint(n,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var so=class extends ai{constructor(t=[],e=dr,i,r,s,o,l,c,h,u){super(t,e,i,r,s,o,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends ai{constructor(t,e,i,r,s,o,l,c,h){super(t,e,i,r,s,o,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mn=class extends ai{constructor(t,e,i=Gi,r,s,o,l=Pe,c=Pe,h,u=_n,f=1){if(u!==_n&&u!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,r,s,o,l,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends mn{constructor(t,e=Gi,i=dr,r,s,o=Pe,l=Pe,c,h=_n){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,r,s,o,l,c,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zr=class n extends yi{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(f,2));function g(v,_,m,S,P,A,C,R,w,M,G){let N=A/w,U=C/M,W=A/2,Z=C/2,F=R/2,Y=w+1,$=M+1,q=0,ot=0,J=new H;for(let nt=0;nt<$;nt++){let st=nt*U-Z;for(let Pt=0;Pt<Y;Pt++){let Yt=Pt*N-W;J[v]=Yt*S,J[_]=st*P,J[m]=F,h.push(J.x,J.y,J.z),J[v]=0,J[_]=0,J[m]=R>0?1:-1,u.push(J.x,J.y,J.z),f.push(Pt/w),f.push(1-nt/M),q+=1}}for(let nt=0;nt<M;nt++)for(let st=0;st<w;st++){let Pt=d+st+Y*nt,Yt=d+st+Y*(nt+1),tt=d+(st+1)+Y*(nt+1),St=d+(st+1)+Y*nt;c.push(Pt,Yt,St),c.push(Yt,tt,St),ot+=6}l.addGroup(p,ot,G),p+=ot,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kr=class n extends yi{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(i),c=Math.floor(r),h=l+1,u=c+1,f=t/l,d=e/c,p=[],g=[],v=[],_=[];for(let m=0;m<u;m++){let S=m*d-o;for(let P=0;P<h;P++){let A=P*f-s;g.push(A,-S,0),v.push(0,0,1),_.push(P/l),_.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<l;S++){let P=S+h*m,A=S+h*(m+1),C=S+1+h*(m+1),R=S+1+h*m;p.push(P,A,R),p.push(A,C,R)}this.setIndex(p),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(pd(r))r.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(pd(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function ri(n){let t={};for(let e=0;e<n.length;e++){let i=pr(n[e]);for(let r in i)t[r]=i[r]}return t}function pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function L_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ch(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Vi={clone:pr,merge:ri},U_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U_,this.fragmentShader=B_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=L_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(r.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$r=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Va=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ha=class extends Va{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){lr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Qr=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wa=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function pa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ln=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<r)){for(let l=i+2;;){if(r===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(i=2,s=l);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Ln{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case eh:s=t,l=2*e-i;break;case ih:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,c=2*i-e;break;case ih:o=1,c=i+r[1]-r[0];break;default:o=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(r-e),v=g*g,_=v*g,m=-d*_+2*d*v-d*g,S=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*g+1,P=(-1-p)*_+(1.5+p)*v+.5*g,A=p*_-p*v;for(let C=0;C!==l;++C)s[C]=m*o[u+C]+S*o[h+C]+P*o[c+C]+A*o[f+C];return s}},qa=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=(i-e)/(r-e),f=1-u;for(let d=0;d!==l;++d)s[d]=o[h+d]*f+o[c+d]*u;return s}},Ya=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Ln{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-e)/(r-e),v=1-g;for(let _=0;_!==l;++_)s[_]=o[h+_]*v+o[c+_]*g;return s}let d=l*2,p=t-1;for(let g=0;g!==l;++g){let v=o[h+g],_=o[c+g],m=p*d+g*2,S=f[m],P=f[m+1],A=t*d+g*2,C=u[A],R=u[A+1],w=z_(i,e,S,C,r);s[g]=hf(w,v,P,R,_)}return s}};function hf(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function O_(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function z_(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let l=hf(s,t,e,i,r)-n;if(Math.abs(l)<1e-10)break;let c=O_(s,t,e,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}var xi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),pa(t.settings)&&(i.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break;case Qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;pa(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;pa(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){Ht("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&t_(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){Ht("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ga,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,h=t[l],u=t[l+1];if(h!==u&&(l!==1||h!==t[0]))if(r)c=!0;else{let f=l*i,d=f-i,p=f+i;for(let g=0;g!==i;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[p+g]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let f=l*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let l=s*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,pa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function _d(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Ta;var Un=class extends xi{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Js;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends xi{constructor(t,e,i,r){super(t,e,i,r)}};Ja.prototype.ValueTypeName="color";var Za=class extends xi{constructor(t,e,i,r){super(t,e,i,r)}};Za.prototype.ValueTypeName="number";var Ka=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-e)/(r-e),h=t*l;for(let u=h+l;h!==u;h+=4)Oi.slerpFlat(s,0,o,h-l,o,h,c);return s}},lo=class extends xi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends xi{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=Js;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends xi{constructor(t,e,i,r){super(t,e,i,r)}};$a.prototype.ValueTypeName="vector";var Qa=class{constructor(t,e,i){let r=this,s=!1,o=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let p=h[f],g=h[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Qa,tl=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},el=class extends co{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new ue,gd=new H,wd=new H,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nn,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,h=r?r.y/s.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_a=new H,ma=new Oi,qi=new H,ho=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_a,ma,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ma,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(_a,ma,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ma,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},In=new H,bd=new Vt,yd=new Vt,pi=class extends ho{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,bd,yd),e.subVectors(yd,bd)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hr=class extends ho{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends il{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nl=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zr=-90,kr=1,ts=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pi(zr,kr,t,e);r.layers=this.layers,this.add(r);let s=new pi(zr,kr,t,e);s.layers=this.layers,this.add(s);let o=new pi(zr,kr,t,e);o.layers=this.layers,this.add(o);let l=new pi(zr,kr,t,e);l.layers=this.layers,this.add(l);let c=new pi(zr,kr,t,e);c.layers=this.layers,this.add(c);let h=new pi(zr,kr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,l,c]=e;for(let h of e)this.remove(h);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},rl=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=k_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function k_(){this._document.hidden===!1&&this.reset()}var Ph="\\[\\]\\.:\\/",G_=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",V_="[^"+Ph.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",Ih),W_=/(WCOD+)?/.source.replace("WCOD",V_),X_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),Y_=new RegExp("^"+H_+W_+X_+q_+"$"),j_=["material","materials","bones","map"],sh=class{constructor(t,e,i){let r=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G_,"")}static parseTrackName(t){let e=Y_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);j_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[r];if(o===void 0){let h=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=sh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S0=new Float32Array(1);var oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function Dh(n,t,e,i){let r=J_(i);switch(e){case wh:return n*t;case ul:return n*t/r.components*r.byteLength;case dl:return n*t/r.components*r.byteLength;case zn:return n*t*2/r.components*r.byteLength;case fl:return n*t*2/r.components*r.byteLength;case bh:return n*t*3/r.components*r.byteLength;case Pi:return n*t*4/r.components*r.byteLength;case pl:return n*t*4/r.components*r.byteLength;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:case wl:return Math.max(n,16)*Math.max(t,8)/4;case _l:case gl:return Math.max(n,8)*Math.max(t,8)/2;case bl:case yl:case vl:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xl:case Eo:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zl:case kl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ao:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J_(n){switch(n){case _i:case ph:return{byteLength:1,components:1};case os:case _h:case ze:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Gi:case ll:case Ci:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ff(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function K_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:s,update:o}}var $_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q_=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Jm=`uniform sampler2D dfgLUT;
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
}`,Zm=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tw=`uniform float backgroundBlurriness;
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
}`,ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nw=`#include <common>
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
}`,rw=`#if DEPTH_PACKING == 3200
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
}`,sw=`#define DISTANCE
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
}`,ow=`#define DISTANCE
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
}`,aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cw=`uniform float scale;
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
}`,hw=`uniform vec3 diffuse;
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
}`,uw=`#include <common>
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
}`,dw=`uniform vec3 diffuse;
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
}`,fw=`#define LAMBERT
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
}`,pw=`#define LAMBERT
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
}`,_w=`#define MATCAP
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
}`,mw=`#define MATCAP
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
}`,gw=`#define NORMAL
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
}`,ww=`#define NORMAL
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
}`,bw=`#define PHONG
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
}`,yw=`#define PHONG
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
}`,xw=`#define STANDARD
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
}`,vw=`#define STANDARD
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
}`,Sw=`#define TOON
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
}`,Mw=`#define TOON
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
}`,Ew=`uniform float size;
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
}`,Aw=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,Rw=`uniform vec3 color;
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
}`,Cw=`uniform float rotation;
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
}`,Pw=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:$_,alphahash_pars_fragment:Q_,alphamap_fragment:tm,alphamap_pars_fragment:em,alphatest_fragment:im,alphatest_pars_fragment:nm,aomap_fragment:rm,aomap_pars_fragment:sm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:dm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:wm,color_pars_vertex:bm,color_vertex:ym,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:Sm,displacementmap_vertex:Mm,emissivemap_fragment:Em,emissivemap_pars_fragment:Am,colorspace_fragment:Tm,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Im,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Hm,envmap_vertex:Fm,fog_vertex:Nm,fog_pars_vertex:Lm,fog_fragment:Um,fog_pars_fragment:Bm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:zm,lights_lambert_fragment:km,lights_lambert_pars_fragment:Gm,lights_pars_begin:Vm,lights_toon_fragment:Wm,lights_toon_pars_fragment:Xm,lights_phong_fragment:qm,lights_phong_pars_fragment:Ym,lights_physical_fragment:jm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Zm,lights_fragment_maps:Km,lights_fragment_end:$m,lightprobes_pars_fragment:Qm,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:ng,map_fragment:rg,map_pars_fragment:sg,map_particle_fragment:og,map_particle_pars_fragment:ag,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:dg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:_g,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:wg,normal_vertex:bg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:Mg,opaque_fragment:Eg,packing:Ag,premultiplied_alpha_fragment:Tg,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Pg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ug,skinbase_vertex:Bg,skinning_pars_vertex:Og,skinning_vertex:zg,skinnormal_vertex:kg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:jg,uv_vertex:Jg,worldpos_vertex:Zg,background_vert:Kg,background_frag:$g,backgroundCube_vert:Qg,backgroundCube_frag:tw,cube_vert:ew,cube_frag:iw,depth_vert:nw,depth_frag:rw,distance_vert:sw,distance_frag:ow,equirect_vert:aw,equirect_frag:lw,linedashed_vert:cw,linedashed_frag:hw,meshbasic_vert:uw,meshbasic_frag:dw,meshlambert_vert:fw,meshlambert_frag:pw,meshmatcap_vert:_w,meshmatcap_frag:mw,meshnormal_vert:gw,meshnormal_frag:ww,meshphong_vert:bw,meshphong_frag:yw,meshphysical_vert:xw,meshphysical_frag:vw,meshtoon_vert:Sw,meshtoon_frag:Mw,points_vert:Ew,points_frag:Aw,shadow_vert:Tw,shadow_frag:Rw,sprite_vert:Cw,sprite_frag:Pw},vt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},nn={basic:{uniforms:ri([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ri([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ri([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ri([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ri([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ri([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ri([vt.points,vt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ri([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ri([vt.common,vt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ri([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ri([vt.sprite,vt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:ri([vt.common,vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:ri([vt.lights,vt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};nn.physical={uniforms:ri([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var ql={r:0,b:0,g:0},Iw=new ue,Nf=new Wt;Nf.set(-1,0,0,0,1,0,0,0,1);function Dw(n,t,e,i,r,s){let o=new Ut(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(S){let P=S.isScene===!0?S.background:null;if(P&&P.isTexture){let A=S.backgroundBlurriness>0;P=t.get(P,A)}return P}function g(S){let P=!1,A=p(S);A===null?_(o,l):A&&A.isColor&&(_(A,1),P=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,P){let A=p(P);A&&A.isCubeTexture?(h===void 0&&(h=new li(new Zr(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:pr(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=A,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Iw.makeRotationFromEuler(P.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Nf),h.material.toneMapped=ie.getTransfer(A.colorSpace)!==ce,(u!==A||f!==A.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new li(new Kr(2,2),new De({name:"BackgroundMaterial",uniforms:pr(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=ie.getTransfer(A.colorSpace)!==ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function _(S,P){S.getRGB(ql,Ch(n)),e.buffers.color.setClear(ql.r,ql.g,ql.b,P,s)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,P=1){o.set(S),l=P,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,_(o,l)},render:g,addToRenderList:v,dispose:m}}function Fw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function l(U,W,Z,F,Y){let $=!1,q=f(U,F,Z,W);s!==q&&(s=q,h(s.object)),$=p(U,F,Z,Y),$&&g(U,F,Z,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,A(U,W,Z,F),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return n.createVertexArray()}function h(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function f(U,W,Z,F){let Y=F.wireframe===!0,$=i[W.id];$===void 0&&($={},i[W.id]=$);let q=U.isInstancedMesh===!0?U.id:0,ot=$[q];ot===void 0&&(ot={},$[q]=ot);let J=ot[Z.id];J===void 0&&(J={},ot[Z.id]=J);let nt=J[Y];return nt===void 0&&(nt=d(c()),J[Y]=nt),nt}function d(U){let W=[],Z=[],F=[];for(let Y=0;Y<e;Y++)W[Y]=0,Z[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:F,object:U,attributes:{},index:null}}function p(U,W,Z,F){let Y=s.attributes,$=W.attributes,q=0,ot=Z.getAttributes();for(let J in ot)if(ot[J].location>=0){let st=Y[J],Pt=$[J];if(Pt===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(Pt=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(Pt=U.instanceColor)),st===void 0||st.attribute!==Pt||Pt&&st.data!==Pt.data)return!0;q++}return s.attributesNum!==q||s.index!==F}function g(U,W,Z,F){let Y={},$=W.attributes,q=0,ot=Z.getAttributes();for(let J in ot)if(ot[J].location>=0){let st=$[J];st===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(st=U.instanceColor));let Pt={};Pt.attribute=st,st&&st.data&&(Pt.data=st.data),Y[J]=Pt,q++}s.attributes=Y,s.attributesNum=q,s.index=F}function v(){let U=s.newAttributes;for(let W=0,Z=U.length;W<Z;W++)U[W]=0}function _(U){m(U,0)}function m(U,W){let Z=s.newAttributes,F=s.enabledAttributes,Y=s.attributeDivisors;Z[U]=1,F[U]===0&&(n.enableVertexAttribArray(U),F[U]=1),Y[U]!==W&&(n.vertexAttribDivisor(U,W),Y[U]=W)}function S(){let U=s.newAttributes,W=s.enabledAttributes;for(let Z=0,F=W.length;Z<F;Z++)W[Z]!==U[Z]&&(n.disableVertexAttribArray(Z),W[Z]=0)}function P(U,W,Z,F,Y,$,q){q===!0?n.vertexAttribIPointer(U,W,Z,Y,$):n.vertexAttribPointer(U,W,Z,F,Y,$)}function A(U,W,Z,F){v();let Y=F.attributes,$=Z.getAttributes(),q=W.defaultAttributeValues;for(let ot in $){let J=$[ot];if(J.location>=0){let nt=Y[ot];if(nt===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let st=nt.normalized,Pt=nt.itemSize,Yt=t.get(nt);if(Yt===void 0)continue;let tt=Yt.buffer,St=Yt.type,Tt=Yt.bytesPerElement,zt=St===n.INT||St===n.UNSIGNED_INT||nt.gpuType===ll;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,Jt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Fe=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Gt=0;Gt<J.locationSize;Gt++)m(J.location+Gt,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Gt=0;Gt<J.locationSize;Gt++)_(J.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Gt=0;Gt<J.locationSize;Gt++)P(J.location+Gt,Pt/J.locationSize,St,st,Jt*Tt,(Fe+Pt/J.locationSize*Gt)*Tt,zt)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<J.locationSize;Mt++)m(J.location+Mt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<J.locationSize;Mt++)_(J.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Mt=0;Mt<J.locationSize;Mt++)P(J.location+Mt,Pt/J.locationSize,St,st,Pt*Tt,Pt/J.locationSize*Mt*Tt,zt)}}else if(q!==void 0){let st=q[ot];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(J.location,st);break;case 3:n.vertexAttrib3fv(J.location,st);break;case 4:n.vertexAttrib4fv(J.location,st);break;default:n.vertexAttrib1fv(J.location,st)}}}}S()}function C(){G();for(let U in i){let W=i[U];for(let Z in W){let F=W[Z];for(let Y in F){let $=F[Y];for(let q in $)u($[q].object),delete $[q];delete F[Y]}}delete i[U]}}function R(U){if(i[U.id]===void 0)return;let W=i[U.id];for(let Z in W){let F=W[Z];for(let Y in F){let $=F[Y];for(let q in $)u($[q].object),delete $[q];delete F[Y]}}delete i[U.id]}function w(U){for(let W in i){let Z=i[W];for(let F in Z){let Y=Z[F];if(Y[U.id]===void 0)continue;let $=Y[U.id];for(let q in $)u($[q].object),delete $[q];delete Y[U.id]}}}function M(U){for(let W in i){let Z=i[W],F=U.isInstancedMesh===!0?U.id:0,Y=Z[F];if(Y!==void 0){for(let $ in Y){let q=Y[$];for(let ot in q)u(q[ot].object),delete q[ot];delete Y[$]}delete Z[F],Object.keys(Z).length===0&&delete i[W]}}}function G(){N(),o=!0,s!==r&&(s=r,h(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:G,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:_,disableUnusedAttributes:S}}function Nw(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function Lw(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Pi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(w){let M=w===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==_i&&w!==Ci&&!M&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(Bt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:A,maxSamples:C,samples:R}}function Uw(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Bi,l=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,v=f.clipIntersection,_=f.clipShadows,m=n.get(f);if(!r||g===null||g.length===0||s&&!_)s?u(null):h();else{let S=s?0:i,P=S*4,A=m.clippingState||null;c.value=A,A=u(g,d,P,p);for(let C=0;C!==P;++C)A[C]=e[C];m.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,p,g){let v=f!==null?f.length:0,_=null;if(v!==0){if(_=c.value,g!==!0||_===null){let m=p+v*4,S=d.matrixWorldInverse;l.getNormalMatrix(S),(_===null||_.length<m)&&(_=new Float32Array(m));for(let P=0,A=p;P!==v;++P,A+=4)o.copy(f[P]).applyMatrix4(S,l),o.normal.toArray(_,A),_[A+3]=o.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,_}}var Co=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new so(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zr(5,5,5),s=new De({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:ki});s.uniforms.tEquirect.value=e;let o=new li(r,s),l=e.minFilter;return e.minFilter===tn&&(e.minFilter=ni),new ts(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},df=256,Bw=3,Ow=20,Lf=256,Uf=16,zw=3,kw=new H,Gw=new Ut,Po=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new li(new Zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:l=kw}=s,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Gw));let _=new ts(i,r,u);return _.position.copy(l),_.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(df,Th(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===ss?this._setSize(t.image.length===0?df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ff(t,!1,!1),i=Math.log2(t)-Bw;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ff(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vw(),this._integrationMaterial=Hw());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Uf);for(let o=0;o<=i;o++){let l=n.lodToRoughness(o,i);if(o>i-zw)s.roughness.value=l,this._renderCube(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Lf*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ww());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function ff(n,t,e){return new Co(n,{minFilter:tn,generateMipmaps:t,type:ze,colorSpace:Zs,depthBuffer:e})}function Io(n,t,e){return new De({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:ci,blending:ki,depthTest:!1,depthWrite:!1})}function Vw(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lf}u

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
	`)}function Hw(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function Ww(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ow}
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
	`)}function pf(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xw(n){let t=new WeakMap,e=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===sl||p===ol)if(t.has(d)){let g=t.get(d).texture;return l(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Co(g.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",h),l(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===sl||p===ol,v=p===dr||p===ss;if(g||v){let _=e.get(d),m=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Po(n)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let S=d.image;return g&&S&&S.height>0||v&&S&&c(S)?(i===null&&(i=new Po(n)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function l(d,p){return p===sl?d.mapping=dr:p===ol&&(d.mapping=ss),d}function c(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function qw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&lr("WebGLRenderer: "+i+" extension not supported."),r}}}function Yw(n,t,e,i){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",l),delete r[g.id],o.unregister(g);let v=s.get(g);v&&(t.remove(v),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,v){return r[v.id]!==void 0||(v.addEventListener("dispose",l),r[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(g){let v=g.attributes;for(let _ in v)t.update(v[_],n.ARRAY_BUFFER)}function f(g){let v=g.index,_=g.attributes.position,m=0;if(_===void 0)return;let S=v!==null?v.array.length:_.array.length/3-1,P=_.count>=65535?io:eo,A=new P(Math.ceil(S/3)*6,1),C=A.array;if(v!==null){let w=v.array;m=v.version;for(let M=0,G=0;M<S;M+=3){let N=w[M+0],U=w[M+1],W=w[M+2];C[G++]=N,C[G++]=U,C[G++]=U,C[G++]=W,C[G++]=W,C[G++]=N}}else{m=_.version;for(let w=0,M=0;w<S;w+=3){let G=w+0,N=w+1,U=w+2;C[M++]=G,C[M++]=N,C[M++]=N,C[M++]=U,C[M++]=U,C[M++]=G}}A.version=m;let R=s.get(g);R&&t.remove(R),s.set(g,A)}function d(g){let v=s.get(g);if(v){let _=g.index;_!==null&&v.version<_.version&&f(g)}else f(g);return s.get(g)}function p(){for(let g in r){let v=r[g].deref();v!==void 0&&c(v)}}return{get:h,update:u,getWireframeAttribute:d,dispose:p}}function jw(n,t,e){let i;function r(f){i=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function h(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,f*o,p),e.update(d,i,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,p);let v=0;for(let _=0;_<p;_++)v+=d[_];e.update(v,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function Jw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=l*(s/3);break;case n.LINES:e.lines+=l*(s/2);break;case n.LINE_STRIP:e.lines+=l*(s-1);break;case n.LINE_LOOP:e.lines+=l*s;break;case n.POINTS:e.points+=l*s;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Zw(n,t,e){let i=new WeakMap,r=new Me;function s(o,l,c){let h=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==f){let G=function(){w.dispose(),i.delete(l),l.removeEventListener("dispose",G)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],P=0;p===!0&&(P=1),g===!0&&(P=2),v===!0&&(P=3);let A=l.attributes.position.count*P,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let R=new Float32Array(A*C*4*f),w=new Qs(R,A,C,f);w.type=Ci,w.needsUpdate=!0;let M=P*4;for(let N=0;N<f;N++){let U=_[N],W=m[N],Z=S[N],F=A*C*4*N;for(let Y=0;Y<U.count;Y++){let $=Y*M;p===!0&&(r.fromBufferAttribute(U,Y),R[F+$+0]=r.x,R[F+$+1]=r.y,R[F+$+2]=r.z,R[F+$+3]=0),g===!0&&(r.fromBufferAttribute(W,Y),R[F+$+4]=r.x,R[F+$+5]=r.y,R[F+$+6]=r.z,R[F+$+7]=0),v===!0&&(r.fromBufferAttribute(Z,Y),R[F+$+8]=r.x,R[F+$+9]=r.y,R[F+$+10]=r.z,R[F+$+11]=Z.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new Vt(A,C)},i.set(l,d),l.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Kw(n,t,e,i,r){let s=new WeakMap;function o(h){let u=r.render.frame,f=h.geometry,d=t.get(h,f);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function l(){s=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:l}}var $w={[po]:"LINEAR_TONE_MAPPING",[_o]:"REINHARD_TONE_MAPPING",[mo]:"CINEON_TONE_MAPPING",[rs]:"ACES_FILMIC_TONE_MAPPING",[wo]:"AGX_TONE_MAPPING",[bo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function Qw(n,t,e,i,r,s){let o=new Ie(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,u=new yi;u.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qe([0,2,0,0,2,0],2));let f=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new li(u,f),p=new hr(-1,1,1,-1,0,1),g=null,v=null,_=!1,m,S=null,P=[],A=!1;this.setSize=function(C,R){o.setSize(C,R),l!==null&&l.setSize(C,R),c!==null&&c.setSize(C,R);for(let w=0;w<P.length;w++){let M=P[w];M.setSize&&M.setSize(C,R)}},this.setEffects=function(C){P=C,A=P.length>0&&P[0].isRenderPass===!0;let R=o.width,w=o.height;P.length>0&&l===null&&(l=new Ie(R,w,{type:ze,depthBuffer:!1,stencilBuffer:!1}),c=new Ie(R,w,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&P.some(G=>G.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&h===null&&(h=new mn(R,w),s===!0&&(h.format=gn,h.type=fr)),o.dispose(),o.depthTexture=M?h:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let G=0;G<P.length;G++){let N=P[G];N.setSize&&N.setSize(R,w),M&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(C,R){if(_||C.toneMapping===Qi&&P.length===0)return!1;if(S=R,R!==null){let w=R.width,M=R.height;(o.width!==w||o.height!==M)&&this.setSize(w,M)}return A===!1&&C.setRenderTarget(o),m=C.toneMapping,C.toneMapping=Qi,!0},this.hasRenderPass=function(){return A},this.end=function(C,R){C.toneMapping=m,_=!0;let w=o,M=l;for(let G=0;G<P.length;G++){let N=P[G];N.enabled!==!1&&(N.render(C,M,w,R),N.needsSwap!==!1&&(w=M,M=M===l?c:l))}if(g!==C.outputColorSpace||v!==C.toneMapping){g=C.outputColorSpace,v=C.toneMapping,f.defines={},ie.getTransfer(g)===ce&&(f.defines.SRGB_TRANSFER="");let G=$w[v];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,C.setRenderTarget(S),C.render(d,p),S=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Bf=new ai,Of=new mn(1,1),zf=new oo(1),kf=new Qs,Gf=new Pa,Vf=new so,mf=[],gf=[],wf=new Float32Array(16),bf=new Float32Array(9),yf=new Float32Array(4);function cs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=mf[r];if(s===void 0&&(s=new Float32Array(r),mf[r]=s),t!==0){i.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,n[o].toArray(s,l)}return s}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jl(n,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function rb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),Ge(e,i)}}function sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;bf.set(i),n.uniformMatrix3fv(this.addr,!1,bf),Ge(e,i)}}function ob(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,i))return;wf.set(i),n.uniformMatrix4fv(this.addr,!1,wf),Ge(e,i)}}function ab(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function ub(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function fb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function pb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Jl(n){return n.version===0&&(n.compareFunction=Sh,n.needsUpdate=!0),n}function _b(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Jl(Of):s=Bf,e.setTexture2D(t||s,r)}function mb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Gf,r)}function gb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Jl(zf):s=Vf,e.setTextureCube(t||s,r)}function wb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||kf,r)}function bb(n){switch(n){case 5126:return tb;case 35664:return eb;case 35665:return ib;case 35666:return nb;case 35674:return rb;case 35675:return sb;case 35676:return ob;case 5124:case 35670:return ab;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return hb;case 5125:return ub;case 36294:return db;case 36295:return fb;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return wb}}function yb(n,t){n.uniform1fv(this.addr,t)}function xb(n,t){let e=cs(t,this.size,2);n.uniform2fv(this.addr,e)}function vb(n,t){let e=cs(t,this.size,3);n.uniform3fv(this.addr,e)}function Sb(n,t){let e=cs(t,this.size,4);n.uniform4fv(this.addr,e)}function Mb(n,t){let e=cs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Eb(n,t){let e=cs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ab(n,t){let e=cs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Tb(n,t){n.uniform1iv(this.addr,t)}function Rb(n,t){n.uniform2iv(this.addr,t)}function Cb(n,t){n.uniform3iv(this.addr,t)}function Pb(n,t){n.uniform4iv(this.addr,t)}function Ib(n,t){n.uniform1uiv(this.addr,t)}function Db(n,t){n.uniform2uiv(this.addr,t)}function Fb(n,t){n.uniform3uiv(this.addr,t)}function Nb(n,t){n.uniform4uiv(this.addr,t)}function Lb(n,t,e){let i=this.cache,r=t.length,s=jl(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jl(Of):o=Bf;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function Ub(n,t,e){let i=this.cache,r=t.length,s=jl(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Gf,s[o])}function Bb(n,t,e){let i=this.cache,r=t.length,s=jl(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jl(zf):o=Vf;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function Ob(n,t,e){let i=this.cache,r=t.length,s=jl(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),Ge(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||kf,s[o])}function zb(n){switch(n){case 5126:return yb;case 35664:return xb;case 35665:return vb;case 35666:return Sb;case 35674:return Mb;case 35675:return Eb;case 35676:return Ab;case 5124:case 35670:return Tb;case 35667:case 35671:return Rb;case 35668:case 35672:return Cb;case 35669:case 35673:return Pb;case 5125:return Ib;case 36294:return Db;case 36295:return Fb;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return Ob}}var Lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bb(e.type)}},Uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zb(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],i)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function xf(n,t){n.seq.push(t),n.map[t.id]=t}function kb(n,t,e){let i=n.name,r=i.length;for(Fh.lastIndex=0;;){let s=Fh.exec(i),o=Fh.lastIndex,l=s[1],c=s[2]==="]",h=s[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===r){xf(e,h===void 0?new Lh(l,n,t):new Uh(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new Bh(l),xf(e,f)),e=f}}}var ls=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);kb(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function vf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gb=37297,Vb=0;function Hb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}var Sf=new Wt;function Wb(n){ie._getMatrix(Sf,ie.workingColorSpace,n);let t=`mat3( ${Sf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Ks:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Hb(n.getShaderSource(t),l)}else return s}function Xb(n,t){let e=Wb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qb={[po]:"Linear",[_o]:"Reinhard",[mo]:"Cineon",[rs]:"ACESFilmic",[wo]:"AgX",[bo]:"Neutral",[go]:"Custom"};function Yb(n,t){let e=qb[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new H;function jb(){ie.getLuminanceCoefficients(Yl);let n=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function Zb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:l}}return e}function Ro(n){return n!==""}function Ef(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $b=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(n){return n.replace($b,Qb)}function Qb(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oh(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(n){return n.replace(ty,ey)}function ey(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var iy={[fo]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function ny(n){return iy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ry={[ss]:"ENVMAP_MODE_REFRACTION"};function sy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ry[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oy={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Vd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function ay(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oy[n.combine]||"ENVMAP_BLENDING_NONE"}function ly(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=ny(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sy(e),f=ay(e),d=Jb(e),p=Zb(s),g=r.createProgram(),v,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ro).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ro).join(`
`),_.length>0&&(_+=`
`)):(v=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),_=[Rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Qi?Yb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Xb("linearToOutputTexel",e.outputColorSpace),jb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Oh(o),o=Ef(o,e),o=Af(o,e),l=Oh(l),l=Ef(l,e),l=Af(l,e),o=Tf(o),l=Tf(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let S=m+v+o,P=m+_+l,A=vf(r,r.VERTEX_SHADER,S),C=vf(r,r.FRAGMENT_SHADER,P);r.attachShader(g,A),r.attachShader(g,C),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(N){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(g)||"",W=r.getShaderInfoLog(A)||"",Z=r.getShaderInfoLog(C)||"",F=U.trim(),Y=W.trim(),$=Z.trim(),q=!0,ot=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,C);else{let J=Mf(r,A,"vertex"),nt=Mf(r,C,"fragment");Ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+J+`
`+nt)}else F!==""?Bt("WebGLProgram: Program Info Log:",F):(Y===""||$==="")&&(ot=!1);ot&&(N.diagnostics={runnable:q,programLog:F,vertexShader:{log:Y,prefix:v},fragmentShader:{log:$,prefix:_}})}r.deleteShader(A),r.deleteShader(C),w=new ls(r,g),M=Kb(r,g)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(g,Gb)),G},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}var cy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kh(t),e.set(t,i)),i}},kh=class{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}};function hy(n){return n===zn||n===Eo||n===Ao}function uy(n,t,e,i,r,s){let o=new to,l=new zh,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,G,N,U,W){let Z=N.fog,F=U.geometry,Y=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,$=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,q=t.get(w.envMap||Y,$),ot=d[w.type],J=i.precision;w.precision!==null&&(J=i.getMaxPrecision(w.precision),J!==w.precision&&Bt("WebGLProgram.getParameters:",w.precision,"not supported, using",J,"instead."));let nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,st=nt!==void 0?nt.length:0,Pt=0;F.morphAttributes.position!==void 0&&(Pt=1),F.morphAttributes.normal!==void 0&&(Pt=2),F.morphAttributes.color!==void 0&&(Pt=3);let Yt,tt,St,Tt;if(ot){let xt=nn[ot];Yt=xt.vertexShader,tt=xt.fragmentShader}else{Yt=w.vertexShader,tt=w.fragmentShader;let xt=l.getVertexShaderStage(w),pe=l.getFragmentShaderStage(w);l.update(w,xt,pe),St=xt.id,Tt=pe.id}let zt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Jt=U.isInstancedMesh===!0,Fe=U.isBatchedMesh===!0,Gt=!!w.map,fe=!!w.matcap,_e=!!q,re=_e&&q.isPMREMTexture===!0,Ke=!!w.aoMap,Be=!!w.lightMap,di=!!w.bumpMap&&w.wireframe===!1,Ae=!!w.normalMap,Xi=!!w.displacementMap,Ve=!!w.emissiveMap,vi=!!w.metalnessMap,Si=!!w.roughnessMap,Mi=w.anisotropy>0,L=w.clearcoat>0,Ei=w.diffuseRoughness>0,ve=w.dispersion>0,Se=w.retroreflectivity>0,yt=w.iridescence>0,Oe=w.sheen>0,kt=w.transmission>0,Xt=Mi&&!!w.anisotropyMap,E=L&&!!w.clearcoatMap,b=L&&!!w.clearcoatNormalMap,k=L&&!!w.clearcoatRoughnessMap,at=Ei&&!!w.diffuseRoughnessMap,it=yt&&!!w.iridescenceMap,ft=yt&&!!w.iridescenceThicknessMap,wt=Oe&&!!w.sheenColorMap,K=Oe&&!!w.sheenRoughnessMap,Q=!!w.specularMap,_t=!!w.specularColorMap,I=!!w.specularIntensityMap,et=kt&&!!w.transmissionMap,j=kt&&!!w.thicknessMap,mt=!!w.gradientMap,dt=!!w.alphaMap,pt=w.alphaTest>0,Nt=!!w.alphaHash,te=!!w.extensions,ct=Qi;w.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Lt=re?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,$t={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:tt,defines:w.defines,customVertexShaderID:St,customFragmentShaderID:Tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:J,batching:Fe,batchingColor:Fe&&U._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&U.instanceColor!==null,instancingMorph:Jt&&U.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Gt,matcap:fe,envMap:_e,envMapMode:_e&&q.mapping,envMapPMREM:re,envMapMaxLod:re?Lt.length-1:null,envMapSize:re?Lt[0].width:null,aoMap:Ke,lightMap:Be,bumpMap:di,normalMap:Ae,displacementMap:Xi,emissiveMap:Ve,normalMapObjectSpace:Ae&&w.normalMapType===qd,normalMapTangentSpace:Ae&&w.normalMapType===Xl,packedNormalMap:Ae&&w.normalMapType===Xl&&hy(w.normalMap.format),metalnessMap:vi,roughnessMap:Si,anisotropy:Mi,anisotropyMap:Xt,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:Ei,diffuseRoughnessMap:at,dispersion:ve,retroreflection:Se,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Oe,sheenColorMap:wt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:_t,specularIntensityMap:I,transmission:kt,transmissionMap:et,thicknessMap:j,gradientMap:mt,opaque:w.transparent===!1&&w.blending===is&&w.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:Nt,combine:w.combine,mapUv:Gt&&p(w.map.channel),aoMapUv:Ke&&p(w.aoMap.channel),lightMapUv:Be&&p(w.lightMap.channel),bumpMapUv:di&&p(w.bumpMap.channel),normalMapUv:Ae&&p(w.normalMap.channel),displacementMapUv:Xi&&p(w.displacementMap.channel),emissiveMapUv:Ve&&p(w.emissiveMap.channel),metalnessMapUv:vi&&p(w.metalnessMap.channel),roughnessMapUv:Si&&p(w.roughnessMap.channel),anisotropyMapUv:Xt&&p(w.anisotropyMap.channel),clearcoatMapUv:E&&p(w.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(w.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(w.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(w.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(w.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(w.sheenRoughnessMap.channel),specularMapUv:Q&&p(w.specularMap.channel),specularColorMapUv:_t&&p(w.specularColorMap.channel),specularIntensityMapUv:I&&p(w.specularIntensityMap.channel),transmissionMapUv:et&&p(w.transmissionMap.channel),thicknessMapUv:j&&p(w.thicknessMap.channel),alphaMapUv:dt&&p(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ae||Mi),vertexNormals:!!F.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Gt||dt),fog:!!Z,useFog:w.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||F.attributes.normal===void 0&&Ae===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Pt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:W.filter(xt=>xt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Gt&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:Ve&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===zi,flipSided:w.side===ci,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function v(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let G in w.defines)M.push(G),M.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(_(M,w),m(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapPMREM),w.push(M.envMapMaxLod),w.push(M.envMapSize),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.diffuseRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.numSunLights),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numSunLightShadows),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.numLightProbeGrids),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function m(w,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function S(w){let M=d[w.type],G;if(M){let N=nn[M];G=Vi.clone(N.uniforms)}else G=w.uniforms;return G}function P(w,M){let G=u.get(M);return G!==void 0?++G.usedTimes:(G=new ly(n,M,w,r),h.push(G),u.set(M,G)),G}function A(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),u.delete(w.cacheKey),w.destroy()}}function C(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function dy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function r(o,l,c){n.get(o)[l]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function fy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pf(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,g,v,_,m){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:_,group:m},n[t]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=g,S.materialVariant=o(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=_,S.group=m),t++,S}function c(d,p,g,v,_,m,S){S.reversedDepth===!0&&(_=-_);let P=l(d,p,g,v,_,m);g.transmission>0?i.push(P):g.transparent===!0?r.push(P):e.push(P)}function h(d,p,g,v,_,m){let S=l(d,p,g,v,_,m);g.transmission>0?i.unshift(S):g.transparent===!0?r.unshift(S):e.unshift(S)}function u(d,p){e.length>1&&e.sort(d||fy),i.length>1&&i.sort(p||Cf),r.length>1&&r.sort(p||Cf)}function f(){for(let d=t,p=n.length;d<p;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:c,unshift:h,finish:f,sort:u}}function py(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Pf,n.set(i,[o])):r>=s.length?(o=new Pf,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ut};break;case"SpotLight":e={position:new H,direction:new H,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function my(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gy=0;function wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function by(n){let t=new _y,e=my(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new H);let r=new H,s=new ue,o=new ue;function l(h){let u=0,f=0,d=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let p=0,g=0,v=0,_=0,m=0,S=0,P=0,A=0,C=0,R=0,w=0,M=0,G=0,N=0;h.sort(wy);for(let W=0,Z=h.length;W<Z;W++){let F=h[W],Y=F.color,$=F.intensity,q=F.distance,ot=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===zn?ot=F.shadow.map.texture:ot=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=Y.r*$,f+=Y.g*$,d+=Y.b*$;else if(F.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(F.sh.coefficients[J],$);N++}else if(F.isSunLight){let J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let nt=F.shadow,st=e.get(F);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[g]=st,i.sunShadowMap[g]=ot;let Pt=nt.getViewportCount();for(let Yt=0;Yt<Pt;Yt++)i.sunShadowMatrix[v+Yt]=nt.getMatrix(Yt),i.sunShadowCascade[v+Yt]=nt._cascadeData[Yt];v+=Pt,g++}i.sun[p]=J,p++}else if(F.isDirectionalLight){let J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let nt=F.shadow,st=e.get(F);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,i.directionalShadow[_]=st,i.directionalShadowMap[_]=ot,i.directionalShadowMatrix[_]=F.shadow.matrix,C++}i.directional[_]=J,_++}else if(F.isSpotLight){let J=t.get(F);J.position.setFromMatrixPosition(F.matrixWorld),J.color.copy(Y).multiplyScalar($),J.distance=q,J.coneCos=Math.cos(F.angle),J.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),J.decay=F.decay,i.spot[S]=J;let nt=F.shadow;if(F.map&&(i.spotLightMap[M]=F.map,M++,nt.updateMatrices(F),F.castShadow&&G++),i.spotLightMatrix[S]=nt.matrix,F.castShadow){let st=e.get(F);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,i.spotShadow[S]=st,i.spotShadowMap[S]=ot,w++}S++}else if(F.isRectAreaLight){let J=t.get(F);J.color.copy(Y).multiplyScalar($),J.halfWidth.set(F.width*.5,0,0),J.halfHeight.set(0,F.height*.5,0),i.rectArea[P]=J,P++}else if(F.isPointLight){let J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),J.distance=F.distance,J.decay=F.decay,F.castShadow){let nt=F.shadow,st=e.get(F);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,i.pointShadow[m]=st,i.pointShadowMap[m]=ot,i.pointShadowMatrix[m]=F.shadow.matrix,R++}i.point[m]=J,m++}else if(F.isHemisphereLight){let J=t.get(F);J.skyColor.copy(F.color).multiplyScalar($),J.groundColor.copy(F.groundColor).multiplyScalar($),i.hemi[A]=J,A++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let U=i.hash;(U.sunLength!==p||U.directionalLength!==_||U.pointLength!==m||U.spotLength!==S||U.rectAreaLength!==P||U.hemiLength!==A||U.numSunShadows!==g||U.numDirectionalShadows!==C||U.numPointShadows!==R||U.numSpotShadows!==w||U.numSpotMaps!==M||U.numLightProbes!==N)&&(i.sun.length=p,i.directional.length=_,i.spot.length=S,i.rectArea.length=P,i.point.length=m,i.hemi.length=A,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+M-G,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=G,i.numLightProbes=N,U.sunLength=p,U.directionalLength=_,U.pointLength=m,U.spotLength=S,U.rectAreaLength=P,U.hemiLength=A,U.numSunShadows=g,U.numDirectionalShadows=C,U.numPointShadows=R,U.numSpotShadows=w,U.numSpotMaps=M,U.numLightProbes=N,i.version=gy++)}function c(h,u){let f=0,d=0,p=0,g=0,v=0,_=0,m=u.matrixWorldInverse;for(let S=0,P=h.length;S<P;S++){let A=h[S];if(A.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),f++}else if(A.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),d++}else if(A.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),o.identity(),s.copy(A.matrixWorld),s.premultiply(m),o.extractRotation(s),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(m),p++}else if(A.isHemisphereLight){let C=i.hemi[_];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:i}}function If(n){let t=new by(n),e=[],i=[],r=[];function s(f){u.camera=f,e.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):e.push(f)}function l(f){i.push(f)}function c(){t.setup(e),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function yy(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new If(n),t.set(r,[l])):s>=o.length?(l=new If(n),o.push(l)):l=o[s],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,Sy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],My=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Df=new ue,To=new H,Nh=new H;function Ey(n,t,e){let i=new Nn,r=new Vt,s=new Vt,o=new Me,l=new Qr,c=new Wa,h={},u=e.maxTextureSize,f={[On]:ci,[ci]:On,[zi]:zi},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new yi;g.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new li(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let m=this.type;this.render=function(R,w,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===Sd&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fo);let G=n.getRenderTarget(),N=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ki),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=m!==this.type;Z&&w.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Y=R.length;F<Y;F++){let $=R[F],q=$.shadow;if(q===void 0){Bt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let ot=q.getFrameExtents();r.multiply(ot),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ot.x),r.x=s.x*ot.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ot.y),r.y=s.y*ot.y,q.mapSize.y=s.y));let J=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||Z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===es){if($.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ie(r.x,r.y,{format:zn,type:ze,minFilter:ni,magFilter:ni,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new mn(r.x,r.y,Ci),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=_n,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Pe,q.map.depthTexture.magFilter=Pe}else $.isPointLight?(q.map=new Co(r.x),q.map.depthTexture=new oo(r.x,Gi)):(q.map=new Ie(r.x,r.y),q.map.depthTexture=new mn(r.x,r.y,Gi)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=_n,this.type===fo?(q.map.depthTexture.compareFunction=J?vh:xh,q.map.depthTexture.minFilter=ni,q.map.depthTexture.magFilter=ni):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Pe,q.map.depthTexture.magFilter=Pe);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let nt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,M);let st=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let Pt=0;Pt<nt;Pt++){let Yt=q.getCamera(Pt);if($.isPointLight){let tt=q.camera,St=q.matrix,Tt=$.distance||tt.far;Tt!==tt.far&&(tt.far=Tt,tt.updateProjectionMatrix()),To.setFromMatrixPosition($.matrixWorld),tt.position.copy(To),Nh.copy(tt.position),Nh.add(Sy[Pt]),tt.up.copy(My[Pt]),tt.lookAt(Nh),tt.updateMatrixWorld(),St.makeTranslation(-To.x,-To.y,-To.z),Df.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Df,tt.coordinateSystem,tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Pt),n.clear();else{Pt===0&&(n.setRenderTarget(q.map),n.clear());let tt=q.getViewport(Pt);o.set(s.x*tt.x,s.y*tt.y,s.x*tt.z,s.y*tt.w),W.viewport(o)}i=q.getFrustum(Pt),A(w,M,Yt,$,st,this.type)}q.isPointLightShadow!==!0&&this.type===es&&S(q,M),q.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(G,N,U)};function S(R,w){let M=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ie(r.x,r.y,{format:zn,type:ze}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(w,null,M,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(w,null,M,p,v,null)}function P(R,w,M,G){let N=null,U=M.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)N=U;else if(N=M.isPointLight===!0?c:l,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let W=N.uuid,Z=w.uuid,F=h[W];F===void 0&&(F={},h[W]=F);let Y=F[Z];Y===void 0&&(Y=N.clone(),F[Z]=Y,w.addEventListener("dispose",C)),N=Y}if(N.visible=w.visible,N.wireframe=w.wireframe,G===es?N.side=w.shadowSide!==null?w.shadowSide:w.side:N.side=w.shadowSide!==null?w.shadowSide:f[w.side],N.alphaMap=w.alphaMap,N.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,N.map=w.map,N.clipShadows=w.clipShadows,N.clippingPlanes=w.clippingPlanes,N.clipIntersection=w.clipIntersection,N.displacementMap=w.displacementMap,N.displacementScale=w.displacementScale,N.displacementBias=w.displacementBias,N.wireframeLinewidth=w.wireframeLinewidth,N.linewidth=w.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let W=n.properties.get(N);W.light=M}return N}function A(R,w,M,G,N,U){if(R.visible===!1)return;if(R.layers.test(N)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&U===es)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,R.matrixWorld);let F=t.update(R),Y=R.material;if(Array.isArray(Y)){let $=F.groups;for(let q=0,ot=$.length;q<ot;q++){let J=$[q],nt=Y[J.materialIndex];if(nt&&nt.visible){let st=P(R,nt,G,U);R.onBeforeShadow(n,R,w,M,F,st,J),n.renderBufferDirect(M,null,F,st,R,J),R.onAfterShadow(n,R,w,M,F,st,J)}}}else if(Y.visible){let $=P(R,Y,G,U);R.onBeforeShadow(n,R,w,M,F,$,null),n.renderBufferDirect(M,null,F,$,R,null),R.onAfterShadow(n,R,w,M,F,$,null)}}let Z=R.children;for(let F=0,Y=Z.length;F<Y;F++)A(Z[F],w,M,G,N,U)}function C(R){R.target.removeEventListener("dispose",C);for(let M in h){let G=h[M],N=R.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function Ay(n,t){function e(){let I=!1,et=new Me,j=null,mt=new Me(0,0,0,0);return{setMask:function(dt){j!==dt&&!I&&(n.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){I=dt},setClear:function(dt,pt,Nt,te,ct){ct===!0&&(dt*=te,pt*=te,Nt*=te),et.set(dt,pt,Nt,te),mt.equals(et)===!1&&(n.clearColor(dt,pt,Nt,te),mt.copy(et))},reset:function(){I=!1,j=null,mt.set(-1,0,0,0)}}}function i(){let I=!1,et=!1,j=null,mt=null,dt=null;return{setReversed:function(pt){if(et!==pt){let Nt=t.get("EXT_clip_control");pt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;let te=dt;dt=null,this.setClear(te)}},getReversed:function(){return et},setTest:function(pt){pt?Mt(n.DEPTH_TEST):Jt(n.DEPTH_TEST)},setMask:function(pt){j!==pt&&!I&&(n.depthMask(pt),j=pt)},setFunc:function(pt){if(et&&(pt=sf[pt]),mt!==pt){switch(pt){case ba:n.depthFunc(n.NEVER);break;case ya:n.depthFunc(n.ALWAYS);break;case xa:n.depthFunc(n.LESS);break;case Vr:n.depthFunc(n.LEQUAL);break;case va:n.depthFunc(n.EQUAL);break;case Sa:n.depthFunc(n.GEQUAL);break;case Ma:n.depthFunc(n.GREATER);break;case Ea:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=pt}},setLocked:function(pt){I=pt},setClear:function(pt){dt!==pt&&(dt=pt,et&&(pt=1-pt),n.clearDepth(pt))},reset:function(){I=!1,j=null,mt=null,dt=null,et=!1}}}function r(){let I=!1,et=null,j=null,mt=null,dt=null,pt=null,Nt=null,te=null,ct=null;return{setTest:function(Lt){I||(Lt?Mt(n.STENCIL_TEST):Jt(n.STENCIL_TEST))},setMask:function(Lt){et!==Lt&&!I&&(n.stencilMask(Lt),et=Lt)},setFunc:function(Lt,$t,xt){(j!==Lt||mt!==$t||dt!==xt)&&(n.stencilFunc(Lt,$t,xt),j=Lt,mt=$t,dt=xt)},setOp:function(Lt,$t,xt){(pt!==Lt||Nt!==$t||te!==xt)&&(n.stencilOp(Lt,$t,xt),pt=Lt,Nt=$t,te=xt)},setLocked:function(Lt){I=Lt},setClear:function(Lt){ct!==Lt&&(n.clearStencil(Lt),ct=Lt)},reset:function(){I=!1,et=null,j=null,mt=null,dt=null,pt=null,Nt=null,te=null,ct=null}}}let s=new e,o=new i,l=new r,c={},h=new WeakMap,u={},f={},d={},p=new WeakMap,g=[],v=null,_=!1,m=null,S=null,P=null,A=null,C=null,R=null,w=null,M=new Ut(0,0,0),G=0,N=!1,U=null,W=null,Z=null,F=null,Y=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ot=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ot>=2);let nt=null,st={},Pt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),tt=new Me().fromArray(Pt),St=new Me().fromArray(Yt);function Tt(I,et,j,mt){let dt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(I,pt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<j;Nt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(et+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return pt}let zt={};zt[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Mt(n.DEPTH_TEST),o.setFunc(Vr),di(!1),Ae(ah),Mt(n.CULL_FACE),Ke(ki);function Mt(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Jt(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Fe(I,et){return d[I]!==et?(n.bindFramebuffer(I,et),d[I]=et,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=et),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Gt(I,et){let j=g,mt=!1;if(I){j=p.get(et),j===void 0&&(j=[],p.set(et,j));let dt=I.textures;if(j.length!==dt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Nt=dt.length;pt<Nt;pt++)j[pt]=n.COLOR_ATTACHMENT0+pt;j.length=dt.length,mt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,mt=!0);mt&&n.drawBuffers(j)}function fe(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let _e={[ur]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[Ad]:n.FUNC_REVERSE_SUBTRACT};_e[Td]=n.MIN,_e[Rd]=n.MAX;let re={[Cd]:n.ZERO,[Pd]:n.ONE,[Id]:n.SRC_COLOR,[hh]:n.SRC_ALPHA,[Bd]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[uh]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Nd]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[zd]:n.ONE_MINUS_CONSTANT_COLOR,[kd]:n.CONSTANT_ALPHA,[Gd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(I,et,j,mt,dt,pt,Nt,te,ct,Lt){if(I===ki){_===!0&&(Jt(n.BLEND),_=!1);return}if(_===!1&&(Mt(n.BLEND),_=!0),I!==Md){if(I!==m||Lt!==N){if((S!==ur||C!==ur)&&(n.blendEquation(n.FUNC_ADD),S=ur,C=ur),Lt)switch(I){case is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lh:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}P=null,A=null,R=null,w=null,M.set(0,0,0),G=0,m=I,N=Lt}return}dt=dt||et,pt=pt||j,Nt=Nt||mt,(et!==S||dt!==C)&&(n.blendEquationSeparate(_e[et],_e[dt]),S=et,C=dt),(j!==P||mt!==A||pt!==R||Nt!==w)&&(n.blendFuncSeparate(re[j],re[mt],re[pt],re[Nt]),P=j,A=mt,R=pt,w=Nt),(te.equals(M)===!1||ct!==G)&&(n.blendColor(te.r,te.g,te.b,ct),M.copy(te),G=ct),m=I,N=!1}function Be(I,et){I.side===zi?Jt(n.CULL_FACE):Mt(n.CULL_FACE);let j=I.side===ci;et&&(j=!j),di(j),I.blending===is&&I.transparent===!1?Ke(ki):Ke(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let mt=I.stencilWrite;l.setTest(mt),mt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function di(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function Ae(I){I!==xd?(Mt(n.CULL_FACE),I!==W&&(I===ah?n.cullFace(n.BACK):I===vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Jt(n.CULL_FACE),W=I}function Xi(I){I!==Z&&(q&&n.lineWidth(I),Z=I)}function Ve(I,et,j){I?(Mt(n.POLYGON_OFFSET_FILL),(F!==et||Y!==j)&&(F=et,Y=j,o.getReversed()&&(et=-et,j=-j),n.polygonOffset(et,j))):Jt(n.POLYGON_OFFSET_FILL)}function vi(I){I?Mt(n.SCISSOR_TEST):Jt(n.SCISSOR_TEST)}function Si(I){I===void 0&&(I=n.TEXTURE0+$-1),nt!==I&&(n.activeTexture(I),nt=I)}function Mi(I,et,j){j===void 0&&(nt===null?j=n.TEXTURE0+$-1:j=nt);let mt=st[j];mt===void 0&&(mt={type:void 0,texture:void 0},st[j]=mt),(mt.type!==I||mt.texture!==et)&&(nt!==j&&(n.activeTexture(j),nt=j),n.bindTexture(I,et||zt[I]),mt.type=I,mt.texture=et)}function L(){let I=st[nt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ei(){try{n.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Se(){try{n.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function yt(){try{n.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Xt(){try{n.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function b(){try{n.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function k(){try{n.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function at(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function it(I,et){f[I]!==et&&(n.pixelStorei(I,et),f[I]=et)}function ft(I){tt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function wt(I){St.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function K(I,et){let j=h.get(et);j===void 0&&(j=new WeakMap,h.set(et,j));let mt=j.get(I);mt===void 0&&(mt=n.getUniformBlockIndex(et,I.name),n.uniformBlockBinding(et,mt,mt),j.set(I,mt))}function Q(I,et,j){let dt=h.get(et).get(I);c[dt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,j),c[dt]=j)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},nt=null,st={},d={},c={},p=new WeakMap,g=[],v=null,_=!1,m=null,S=null,P=null,A=null,C=null,R=null,w=null,M=new Ut(0,0,0),G=0,N=!1,U=null,W=null,Z=null,F=null,Y=null,tt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Mt,disable:Jt,bindFramebuffer:Fe,drawBuffers:Gt,useProgram:fe,setBlending:Ke,setMaterial:Be,setFlipSided:di,setCullFace:Ae,setLineWidth:Xi,setPolygonOffset:Ve,setScissorTest:vi,activeTexture:Si,bindTexture:Mi,unbindTexture:L,compressedTexImage2D:Ei,compressedTexImage3D:ve,texImage2D:b,texImage3D:k,pixelStorei:it,getParameter:at,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Xt,texStorage3D:E,texSubImage2D:Se,texSubImage3D:yt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:kt,scissor:ft,viewport:wt,reset:_t}}function Ty(n,t,e,i,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Vt,u=new WeakMap,f=new Set,d,p=new WeakMap,g=new Set,v=new FinalizationRegistry(E=>g.delete(E)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return _?new OffscreenCanvas(E,b):$s("canvas")}function S(E,b,k){let at=1,it=Xt(E);if((it.width>k||it.height>k)&&(at=k/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ft=Math.floor(at*it.width),wt=Math.floor(at*it.height);d===void 0&&(d=m(ft,wt));let K=b?m(ft,wt):d;return K.width=ft,K.height=wt,K.getContext("2d").drawImage(E,0,0,ft,wt),Bt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+wt+")."),K}else return"data"in E&&Bt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),E;return E}function P(E){return E.generateMipmaps}function A(E){n.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(E,b,k,at,it,ft=!1){if(E!==null){if(n[E]!==void 0)return n[E];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let wt;at&&(wt=t.get("EXT_texture_norm16"),wt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8),k===n.UNSIGNED_SHORT&&wt&&(K=wt.R16_EXT),k===n.SHORT&&wt&&(K=wt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),b===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8),k===n.UNSIGNED_SHORT&&wt&&(K=wt.RG16_EXT),k===n.SHORT&&wt&&(K=wt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_SHORT&&wt&&(K=wt.RGB16_EXT),k===n.SHORT&&wt&&(K=wt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ft?Ks:ie.getTransfer(it);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=Q===ce?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&wt&&(K=wt.RGBA16_EXT),k===n.SHORT&&wt&&(K=wt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function w(E,b){let k;return E?b===null||b===Gi||b===fr?k=n.DEPTH24_STENCIL8:b===Ci?k=n.DEPTH32F_STENCIL8:b===os&&(k=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gi||b===fr?k=n.DEPTH_COMPONENT24:b===Ci?k=n.DEPTH_COMPONENT32F:b===os&&(k=n.DEPTH_COMPONENT16),k}function M(E,b){return P(E)===!0||E.isFramebufferTexture&&E.minFilter!==Pe&&E.minFilter!==ni?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function G(E){let b=new WeakRef(E);i.get(E).__ref=b,g.add(b),v.register(E,b,b)}function N(E){let b=i.get(E).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function U(E){Z(E.target)}function W(E){F(E.target)}function Z(E){E.removeEventListener("dispose",U),N(E),$(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function F(E){E.removeEventListener("dispose",W),N(E),ot(E)}function Y(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):Z(b))}g.clear(),f.clear()}function $(E){let b=i.get(E);if(b.__webglInit===void 0)return;let k=E.source,at=p.get(k);if(at){let it=at[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&q(E),Object.keys(at).length===0&&p.delete(k)}i.remove(E)}function q(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let k=E.source,at=p.get(k);delete at[b.__cacheKey],o.memory.textures--}function ot(E){let b=i.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&Z(k),E.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let ft=0;ft<b.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(b.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)n.deleteFramebuffer(b.__webglFramebuffer[it]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let at=E.textures;for(let it=0,ft=at.length;it<ft;it++){let wt=i.get(at[it]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),o.memory.textures--),i.remove(at[it])}i.remove(E)}let J=0;function nt(){J=0}function st(){return J}function Pt(E){J=E}function Yt(){let E=J;return E>=r.maxTextures&&Bt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,E}function tt(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function St(E,b){let k=i.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let at=E.image;if(at===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(k,E,b);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function Tt(E,b){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Be(k,E,b);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function zt(E,b){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Be(k,E,b);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function Mt(E,b){let k=i.get(E);if(E.version>0&&k.__version!==E.version){di(k,E,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let Jt={[js]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Aa]:n.MIRRORED_REPEAT},Fe={[Pe]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[tn]:n.LINEAR_MIPMAP_LINEAR},Gt={[jd]:n.NEVER,[Sh]:n.ALWAYS,[Jd]:n.LESS,[xh]:n.LEQUAL,[Zd]:n.EQUAL,[vh]:n.GEQUAL,[Kd]:n.GREATER,[$d]:n.NOTEQUAL};function fe(E,b){if(b.type===Ci&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ni||b.magFilter===al||b.magFilter===yo||b.magFilter===tn||b.minFilter===ni||b.minFilter===al||b.minFilter===yo||b.minFilter===tn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Jt[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Jt[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Jt[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Fe[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Fe[b.minFilter]),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pe||b.minFilter!==yo&&b.minFilter!==tn||b.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function _e(E,b){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",U),G(b));let at=b.source,it=p.get(at);it===void 0&&(it={},p.set(at,it));let ft=tt(b);if(ft!==E.__cacheKey){it[ft]===void 0&&(it[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[ft].usedTimes++;let wt=it[E.__cacheKey];wt!==void 0&&(it[E.__cacheKey].usedTimes--,wt.usedTimes===0&&q(b)),E.__cacheKey=ft,E.__webglTexture=it[ft].texture}return k}function re(E,b,k){return Math.floor(Math.floor(E/k)/b)}function Ke(E,b,k,at){let ft=E.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,at,b.data);else{ft.sort((I,et)=>I.start-et.start);let wt=0;for(let I=1;I<ft.length;I++){let et=ft[wt],j=ft[I],mt=et.start+et.count,dt=re(j.start,b.width,4),pt=re(et.start,b.width,4);j.start<=mt+1&&dt===pt&&re(j.start+j.count-1,b.width,4)===dt?et.count=Math.max(et.count,j.start+j.count-et.start):(++wt,ft[wt]=j)}ft.length=wt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let I=0,et=ft.length;I<et;I++){let j=ft[I],mt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),pt=mt%b.width,Nt=Math.floor(mt/b.width),te=dt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,pt,Nt,te,ct,k,at,b.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function Be(E,b,k){let at=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(at=n.TEXTURE_3D);let it=_e(E,b),ft=b.source;e.bindTexture(at,E.__webglTexture,n.TEXTURE0+k);let wt=i.get(ft);if(ft.version!==wt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=ie.getPrimaries(ie.workingColorSpace),Lt=b.colorSpace===wn?null:ie.getPrimaries(b.colorSpace),$t=b.colorSpace===wn||ct===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=S(b.image,!1,r.maxTextureSize);Q=kt(b,Q);let _t=s.convert(b.format,b.colorSpace),I=s.convert(b.type),et=R(b.internalFormat,_t,I,b.normalized,b.colorSpace,b.isVideoTexture);fe(at,b);let j,mt=b.mipmaps,dt=b.isVideoTexture!==!0,pt=wt.__version===void 0||it===!0,Nt=ft.dataReady,te=M(b,Q);if(b.isDepthTexture)et=w(b.format===gn,b.type),pt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,_t,I,null));else if(b.isDataTexture)if(mt.length>0){dt&&pt&&e.texStorage2D(n.TEXTURE_2D,te,et,mt[0].width,mt[0].height);for(let ct=0,Lt=mt.length;ct<Lt;ct++)j=mt[ct],dt?Nt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,_t,I,j.data):e.texImage2D(n.TEXTURE_2D,ct,et,j.width,j.height,0,_t,I,j.data);b.generateMipmaps=!1}else dt?(pt&&e.texStorage2D(n.TEXTURE_2D,te,et,Q.width,Q.height),Nt&&Ke(b,Q,_t,I)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,_t,I,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){dt&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,et,mt[0].width,mt[0].height,Q.depth);for(let ct=0,Lt=mt.length;ct<Lt;ct++)if(j=mt[ct],b.format!==Pi)if(_t!==null)if(dt){if(Nt)if(b.layerUpdates.size>0){let $t=Dh(j.width,j.height,b.format,b.type);for(let xt of b.layerUpdates){let pe=j.data.subarray(xt*$t/j.data.BYTES_PER_ELEMENT,(xt+1)*$t/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,xt,j.width,j.height,1,_t,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,Q.depth,_t,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,et,j.width,j.height,Q.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,Q.depth,_t,I,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,et,j.width,j.height,Q.depth,0,_t,I,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{dt&&pt&&e.texStorage2D(n.TEXTURE_2D,te,et,mt[0].width,mt[0].height);for(let ct=0,Lt=mt.length;ct<Lt;ct++)j=mt[ct],b.format!==Pi?_t!==null?dt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,et,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Nt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,_t,I,j.data):e.texImage2D(n.TEXTURE_2D,ct,et,j.width,j.height,0,_t,I,j.data)}else if(b.isDataArrayTexture)if(dt){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,et,Q.width,Q.height,Q.depth),Nt)if(b.layerUpdates.size>0){let ct=Dh(Q.width,Q.height,b.format,b.type);for(let Lt of b.layerUpdates){let $t=Q.data.subarray(Lt*ct/Q.data.BYTES_PER_ELEMENT,(Lt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,Q.width,Q.height,1,_t,I,$t)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,I,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,_t,I,Q.data);else if(b.isData3DTexture)dt?(pt&&e.texStorage3D(n.TEXTURE_3D,te,et,Q.width,Q.height,Q.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,I,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,_t,I,Q.data);else if(b.isFramebufferTexture){if(pt)if(dt)e.texStorage2D(n.TEXTURE_2D,te,et,Q.width,Q.height);else{let ct=Q.width,Lt=Q.height;for(let $t=0;$t<te;$t++)e.texImage2D(n.TEXTURE_2D,$t,et,ct,Lt,0,_t,I,null),ct>>=1,Lt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),f.add(b),ct.onpaint=Lt=>{let $t=Lt.changedElements;for(let xt of f)$t.includes(xt.image)&&(xt.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let $t=n.RGBA,xt=n.RGBA,pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$t,xt,pe,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(dt&&pt){let ct=Xt(mt[0]);e.texStorage2D(n.TEXTURE_2D,te,et,ct.width,ct.height)}for(let ct=0,Lt=mt.length;ct<Lt;ct++)j=mt[ct],dt?Nt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,_t,I,j):e.texImage2D(n.TEXTURE_2D,ct,et,_t,I,j);b.generateMipmaps=!1}else if(dt){if(pt){let ct=Xt(Q);e.texStorage2D(n.TEXTURE_2D,te,et,ct.width,ct.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,I,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,_t,I,Q);P(b)&&b.mipmapsAutoUpdate===!0&&A(at),wt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function di(E,b,k){if(b.image.length!==6)return;let at=_e(E,b),it=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);let ft=i.get(it);if(it.version!==ft.__version||at===!0){e.activeTexture(n.TEXTURE0+k);let wt=ie.getPrimaries(ie.workingColorSpace),K=b.colorSpace===wn?null:ie.getPrimaries(b.colorSpace),Q=b.colorSpace===wn||wt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,et=[];for(let xt=0;xt<6;xt++)!_t&&!I?et[xt]=S(b.image[xt],!0,r.maxCubemapSize):et[xt]=I?b.image[xt].image:b.image[xt],et[xt]=kt(b,et[xt]);let j=et[0],mt=s.convert(b.format,b.colorSpace),dt=s.convert(b.type),pt=R(b.internalFormat,mt,dt,b.normalized,b.colorSpace),Nt=b.isVideoTexture!==!0,te=ft.__version===void 0||at===!0,ct=it.dataReady,Lt=M(b,j);fe(n.TEXTURE_CUBE_MAP,b);let $t;if(b.isDepthTexture){if(pt=w(b.format===gn,b.type),te)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,j.width,j.height,0,mt,dt,null)}else if(_t){Nt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,pt,j.width,j.height);for(let xt=0;xt<6;xt++){$t=et[xt].mipmaps;for(let pe=0;pe<$t.length;pe++){let He=$t[pe];b.format!==Pi?mt!==null?Nt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe,0,0,He.width,He.height,mt,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe,pt,He.width,He.height,0,He.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe,0,0,He.width,He.height,mt,dt,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe,pt,He.width,He.height,0,mt,dt,He.data)}}}else{if($t=b.mipmaps,Nt&&te){$t.length>0&&Lt++;let xt=Xt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(I){Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,et[xt].width,et[xt].height,mt,dt,et[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,et[xt].width,et[xt].height,0,mt,dt,et[xt].data);for(let pe=0;pe<$t.length;pe++){let En=$t[pe].image[xt].image;Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe+1,0,0,En.width,En.height,mt,dt,En.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe+1,pt,En.width,En.height,0,mt,dt,En.data)}}else{Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,mt,dt,et[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,mt,dt,et[xt]);for(let pe=0;pe<$t.length;pe++){let He=$t[pe];Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe+1,0,0,mt,dt,He.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,pe+1,pt,mt,dt,He.image[xt])}}}P(b)&&b.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),ft.__version=it.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ae(E,b,k,at,it,ft){let wt=s.convert(k.format,k.colorSpace),K=s.convert(k.type),Q=R(k.internalFormat,wt,K,k.normalized,k.colorSpace),_t=i.get(b),I=i.get(k);if(I.__renderTarget=b,!_t.__hasExternalTextures){let et=Math.max(1,b.width>>ft),j=Math.max(1,b.height>>ft);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,Q,et,j,b.depth,0,wt,K,null):e.texImage2D(it,ft,Q,et,j,0,wt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),yt(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,it,I.__webglTexture,0,Se(b)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,it,I.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xi(E,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer){let at=b.depthTexture,it=at&&at.isDepthTexture?at.type:null,ft=w(b.stencilBuffer,it),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(b),ft,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(b),ft,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ft,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,E)}else{let at=b.textures;for(let it=0;it<at.length;it++){let ft=at[it],wt=s.convert(ft.format,ft.colorSpace),K=s.convert(ft.type),Q=R(ft.internalFormat,wt,K,ft.normalized,ft.colorSpace);yt(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(b),Q,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(E,b,k){let at=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(b.depthTexture);it.__renderTarget=b;let ft=at?b.depthTexture.image[0]:b.depthTexture.image;(!it.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),at?Mt(b.depthTexture,0):St(b.depthTexture,0);let wt=it.__webglTexture,K=Se(b),Q=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,_t=b.depthTexture.format===gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===_n)yt(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,wt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,wt,0);else if(b.depthTexture.format===gn)yt(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,wt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vi(E){let b=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let at=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),at){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=at}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let at=0;at<6;at++)Ve(b.__webglFramebuffer[at],E,at);else E.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],E,0):Ve(b.__webglFramebuffer,E,0);else if(k){b.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[at]),b.__webglDepthbuffer[at]===void 0)b.__webglDepthbuffer[at]=n.createRenderbuffer(),Xi(b.__webglDepthbuffer[at],E,!1);else{let it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Xi(b.__webglDepthbuffer,E,!1);else{let it=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Si(E,b,k){let at=i.get(E);b!==void 0&&Ae(at.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&vi(E)}function Mi(E){let b=E.texture,k=i.get(E),at=i.get(b);E.addEventListener("dispose",W),G(E);let it=E.textures,ft=E.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=b.version,o.memory.textures++),ft){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Q=0;Q<b.mipmaps.length;Q++)k.__webglFramebuffer[K][Q]=n.createFramebuffer()}else k.__webglFramebuffer[K]=n.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[K]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(wt)for(let K=0,Q=it.length;K<Q;K++){let _t=i.get(it[K]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&yt(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<it.length;K++){let Q=it[K];k.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let _t=s.convert(Q.format,Q.colorSpace),I=s.convert(Q.type),et=R(Q.internalFormat,_t,I,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),j=Se(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,et,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,k.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Xi(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),fe(n.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ae(k.__webglFramebuffer[K][Q],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Ae(k.__webglFramebuffer[K],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);P(b)?A(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let K=0,Q=it.length;K<Q;K++){let _t=it[K],I=i.get(_t),et=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(et=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,I.__webglTexture),fe(et,_t),Ae(k.__webglFramebuffer,E,_t,n.COLOR_ATTACHMENT0+K,et,0),P(_t)&&A(et)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,at.__webglTexture),fe(K,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Ae(k.__webglFramebuffer[Q],E,b,n.COLOR_ATTACHMENT0,K,Q);else Ae(k.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,K,0);P(b)?A(K):b.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&vi(E)}function L(E){let b=E.textures;for(let k=0,at=b.length;k<at;k++){let it=b[k];if(P(it)&&it.mipmapsAutoUpdate===!0){let ft=C(E),wt=i.get(it).__webglTexture;e.bindTexture(ft,wt),A(ft),e.unbindTexture()}}}let Ei=[];function ve(E){if(E.samples>0){if(yt(E)===!1){let b=E.textures,k=E.width,at=E.height,it=n.COLOR_BUFFER_BIT,ft=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(E),K=b.length>1;if(K)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let I=i.get(b[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,k,at,0,0,k,at,it,n.NEAREST),c===!0&&(Ei.length=0,Ei.push(n.COLOR_ATTACHMENT0+_t),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ei.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ei))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let I=i.get(b[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let b=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Se(E){return Math.min(r.maxSamples,E.samples)}function yt(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(E){let b=o.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function kt(E,b){let k=E.colorSpace,at=E.format,it=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Zs&&k!==wn&&(ie.getTransfer(k)===ce?(at!==Pi||it!==_i)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",k)),b}function Xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=Yt,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=Pt,this.setTexture2D=St,this.setTexture2DArray=Tt,this.setTexture3D=zt,this.setTextureCube=Mt,this.rebindTextures=Si,this.setupRenderTarget=Mi,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=vi,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=yt,this.dispose=Y}function Ry(n,t){function e(i,r=wn){let s,o=ie.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return n.BYTE;if(i===_h)return n.SHORT;if(i===os)return n.UNSIGNED_SHORT;if(i===ll)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===ze)return n.HALF_FLOAT;if(i===wh)return n.ALPHA;if(i===bh)return n.RGB;if(i===Pi)return n.RGBA;if(i===_n)return n.DEPTH_COMPONENT;if(i===gn)return n.DEPTH_STENCIL;if(i===ul)return n.RED;if(i===dl)return n.RED_INTEGER;if(i===zn)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===pl)return n.RGBA_INTEGER;if(i===xo||i===vo||i===So||i===Mo)if(o===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===ml||i===gl||i===wl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===yl||i===xl||i===vl||i===Sl||i===Eo||i===Ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bl||i===yl)return o===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vl)return s.COMPRESSED_R11_EAC;if(i===Sl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return s.COMPRESSED_RG11_EAC;if(i===Ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===El||i===Al||i===Tl||i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===Fl||i===Nl||i===Ll||i===Ul||i===Bl||i===Ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===El)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return o===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zl||i===kl||i===Gl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===zl)return o===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Hl||i===Ao||i===Wl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new li(new Kr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends ji{constructor(t,e){super();let i=this,r=null,s=1,o=null,l="local-floor",c=1,h=null,u=null,f=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",_=new Gh,m={},S=e.getContextAttributes(),P=null,A=null,C=[],R=[],w=new Vt,M=null,G=null,N=new pi;N.viewport=new Me;let U=new pi;U.viewport=new Me;let W=[N,U],Z=new rl,F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let St=C[tt];return St===void 0&&(St=new Yr,C[tt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(tt){let St=C[tt];return St===void 0&&(St=new Yr,C[tt]=St),St.getGripSpace()},this.getHand=function(tt){let St=C[tt];return St===void 0&&(St=new Yr,C[tt]=St),St.getHandSpace()};function $(tt){let St=R.indexOf(tt.inputSource);if(St===-1)return;let Tt=C[St];Tt!==void 0&&(Tt.update(tt.inputSource,tt.frame,h||o),Tt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<C.length;tt++){let St=R[tt];St!==null&&(R[tt]=null,C[tt].disconnect(St))}F=null,Y=null,_.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(P),p=null,d=null,f=null,r=null,A=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),G!==null){let tt=G.camera;tt.fov=G.fov,tt.zoom=G.zoom,tt.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){s=tt,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){l=tt,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(tt){if(r=tt,r!==null){if(P=t.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ot),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,Mt=null;S.depth&&(Mt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=S.stencil?gn:_n,zt=S.stencil?fr:Gi);let Jt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Jt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Ie(d.textureWidth,d.textureHeight,{format:Pi,type:_i,depthTexture:new mn(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Tt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,Tt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Ie(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(l),Yt.setContext(r),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ot(tt){for(let St=0;St<tt.removed.length;St++){let Tt=tt.removed[St],zt=R.indexOf(Tt);zt>=0&&(R[zt]=null,C[zt].disconnect(Tt))}for(let St=0;St<tt.added.length;St++){let Tt=tt.added[St],zt=R.indexOf(Tt);if(zt===-1){for(let Jt=0;Jt<C.length;Jt++)if(Jt>=R.length){R.push(Tt),zt=Jt;break}else if(R[Jt]===null){R[Jt]=Tt,zt=Jt;break}if(zt===-1)break}let Mt=C[zt];Mt&&Mt.connect(Tt)}}function J(tt,St){St===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(St.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(r===null)return;let St=tt.near,Tt=tt.far;_.texture!==null&&(_.depthNear>0&&(St=_.depthNear),_.depthFar>0&&(Tt=_.depthFar)),Z.near=U.near=N.near=St,Z.far=U.far=N.far=Tt,(F!==Z.near||Y!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),F=Z.near,Y=Z.far),Z.layers.mask=tt.layers.mask|6,N.layers.mask=Z.layers.mask&-5,U.layers.mask=Z.layers.mask&-3;let zt=tt.parent,Mt=Z.cameras;J(Z,zt);for(let Jt=0;Jt<Mt.length;Jt++)J(Mt[Jt],zt);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&tt.isPerspectiveCamera&&(G={camera:tt,fov:tt.fov,zoom:tt.zoom}),nt(tt,Z,zt)};function nt(tt,St,Tt){Tt===null?tt.matrix.copy(St.matrixWorld):(tt.matrix.copy(Tt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(St.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Xr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Z)},this.getCameraTexture=function(tt){return m[tt]};let st=null;function Pt(tt,St){if(u=St.getViewerPose(h||o),g=St,u!==null){let Tt=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let zt=!1;Tt.length!==Z.cameras.length&&(Z.cameras.length=0,zt=!0);for(let Gt=0;Gt<Tt.length;Gt++){let fe=Tt[Gt],_e=null;if(p!==null)_e=p.getViewport(fe);else{let Ke=f.getViewSubImage(d,fe);_e=Ke.viewport,Gt===0&&(t.setRenderTargetTextures(A,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(A))}let re=W[Gt];re===void 0&&(re=new pi,re.layers.enable(Gt),re.viewport=new Me,W[Gt]=re),re.matrix.fromArray(fe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(fe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(_e.x,_e.y,_e.width,_e.height),Gt===0&&(Z.matrix.copy(re.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),zt===!0&&Z.cameras.push(re)}let Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Gt=f.getDepthInformation(Tt[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(Gt,r.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Gt=0;Gt<Tt.length;Gt++){let fe=Tt[Gt].camera;if(fe){let _e=m[fe];_e||(_e=new ao,m[fe]=_e);let re=f.getCameraImage(fe);_e.sourceTexture=re}}}}for(let Tt=0;Tt<C.length;Tt++){let zt=R[Tt],Mt=C[Tt];zt!==null&&Mt!==void 0&&Mt.update(zt,St,h||o)}st&&st(tt,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),g=null}let Yt=new Ff;Yt.setAnimationLoop(Pt),this.setAnimationLoop=function(tt){st=tt},this.dispose=function(){}}},Iy=new ue,Hf=new Wt;Hf.set(-1,0,0,0,1,0,0,0,1);function Dy(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Ch(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function r(_,m,S,P,A){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(_,m):m.isMeshLambertMaterial?(s(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(_,m),f(_,m)):m.isMeshPhongMaterial?(s(_,m),u(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(_,m),d(_,m),m.isMeshPhysicalMaterial&&p(_,m,A)):m.isMeshMatcapMaterial?(s(_,m),g(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),v(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&l(_,m)):m.isPointsMaterial?c(_,m,S,P):m.isSpriteMaterial?h(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===ci&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===ci&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let S=t.get(m),P=S.envMap,A=S.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Hf),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function l(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function c(_,m,S,P){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*S,_.scale.value=P*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function u(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function f(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function p(_,m,S){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ci&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,m){m.matcap&&(_.matcap.value=m.matcap)}function v(_,m){let S=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Fy(n,t,e,i){let r={},s={};function o(S,P){let A=P.program;i.uniformBlockBinding(S,A,r[S.id])}function l(S,P){let A=r[S.id];A===void 0&&(g(S),A=c(S),r[S.id]=A,S.addEventListener("dispose",_));let C=P.program;i.updateUBOMapping(S,C);let R=t.render.frame;s[S.id]!==R&&(h(S),s[S.id]=R)}function c(S){let P=n.createBuffer(),A=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function h(S){let P=r[S.id],A=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let R=0,w=A.length;R<w;R++){let M=A[R];if(Array.isArray(M))for(let G=0,N=M.length;G<N;G++)u(M[G],R,G,C);else u(M,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,P,A,C){if(d(S,P,A,C)===!0){let R=S.__offset,w=S.value;if(Array.isArray(w)){let M=0;for(let G=0;G<w.length;G++){let N=w[G],U=v(N,!0);f(N,S.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(w,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}function f(S,P,A){typeof S=="number"||typeof S=="boolean"?P[A]=S:S.isMatrix3?(P[A]=S.elements[0],P[A+1]=S.elements[1],P[A+2]=S.elements[2],P[A+3]=0,P[A+4]=S.elements[3],P[A+5]=S.elements[4],P[A+6]=S.elements[5],P[A+7]=0,P[A+8]=S.elements[6],P[A+9]=S.elements[7],P[A+10]=S.elements[8],P[A+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-A),A):S.toArray(P,A)}function d(S,P,A,C){let R=S.value,w=P+"_"+A;if(Array.isArray(R)){C[w]===void 0&&(C[w]=[]);let M=C[w],G=!1;for(let N=0;N<R.length;N++)p(R[N],M,N)===!0&&(G=!0);return G}return p(R,C,w)}function p(S,P,A){if(P[A]===void 0)return typeof S=="number"||typeof S=="boolean"?P[A]=S:ArrayBuffer.isView(S)?P[A]=S.slice():P[A]=S.clone(),!0;{let C=P[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return P[A]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function g(S){let P=S.uniforms,A=0,C=16;for(let w=0,M=P.length;w<M;w++){let G=Array.isArray(P[w])?P[w]:[P[w]];for(let N=0,U=G.length;N<U;N++){let W=G[N],Z=Array.isArray(W.value)?W.value:[W.value],F=Array.isArray(P[w])||Array.isArray(W.value),Y=A;for(let q=0,ot=Z.length;q<ot;q++){let J=Z[q],nt=v(J,F),st=A%C,Pt=st%nt.boundary,Yt=st+Pt;A+=Pt,Yt!==0&&C-Yt<nt.storage&&(A+=C-Yt),q===0&&(Y=A),A+=nt.storage}let $=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new $((A-Y)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Y}}let R=A%C;return R>0&&(A+=C-R),S.__size=A,S.__cache={},this}function v(S,P){let A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=16,A.storage=48):S.isMatrix4?(A.boundary=16,A.storage=64):S.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(S){let P=S.target;P.removeEventListener("dispose",_),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:l,dispose:m}}var Ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),en=null;function Ly(){return en===null&&(en=new Jr(Ny,16,16,zn,ze),en.name="DFG_LUT",en.minFilter=ni,en.magFilter=ni,en.wrapS=Yi,en.wrapT=Yi,en.generateMipmaps=!1,en.needsUpdate=!0),en}var Hh=class{constructor(t={}){let{canvas:e=ef(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=_i}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=p,_=new Set([pl,fl,dl]),m=new Set([_i,Gi,os,fr,cl,hl]),S=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},C=null,R=null,w=[],M=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,U=!1,W=null,Z=null,F=null,Y=null;this._outputColorSpace=fi;let $=0,q=0,ot=null,J=-1,nt=null,st=new Me,Pt=new Me,Yt=null,tt=new Ut(0),St=0,Tt=e.width,zt=e.height,Mt=1,Jt=null,Fe=null,Gt=new Me(0,0,Tt,zt),fe=new Me(0,0,Tt,zt),_e=!1,re=new Nn,Ke=new Na,Be=!1,di=!1,Ae=new ue,Xi=new H,Ve=new Me,vi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Si=!1;function Mi(){return ot===null?Mt:1}let L=i;function Ei(y,D){return e.getContext(y,D)}let ve,Se,yt,Oe,kt,Xt,E,b,k,at,it,ft,wt,K,Q,_t,I,et,j,mt,dt,pt,Nt;try{let y={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let D="webgl2";if(L=Ei(D,y),L===null)throw Ei(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(y){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ht("WebGLRenderer: "+y.message),y}function te(){ve=new qw(L),ve.init(),dt=new Ry(L,ve),Se=new Lw(L,ve,t,dt),yt=new Ay(L,ve),Se.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),Z=L.createFramebuffer(),F=L.createFramebuffer(),Y=L.createFramebuffer(),Oe=new Jw(L),kt=new dy,Xt=new Ty(L,ve,yt,kt,Se,dt,Oe),E=new Xw(N),b=new K_(L),pt=new Fw(L,b),k=new Yw(L,b,Oe,pt),at=new Kw(L,k,b,pt,Oe),et=new Zw(L,Se,Xt),Q=new Uw(kt),it=new uy(N,E,ve,Se,pt,Q),ft=new Dy(N,kt),wt=new py,K=new yy(ve),I=new Dw(N,E,yt,at,g,c),_t=new Ey(N,at,Se),Nt=new Fy(L,Oe,Se,yt),j=new Nw(L,ve,Oe),mt=new jw(L,ve,Oe),Oe.programs=it.programs,N.capabilities=Se,N.extensions=ve,N.properties=kt,N.renderLists=wt,N.shadowMap=_t,N.state=yt,N.info=Oe}v!==_i&&(G=new Qw(v,e.width,e.height,l,r,s));let ct=new Vh(N,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=ve.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ve.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(y){y!==void 0&&(Mt=y,this.setSize(Tt,zt,!1))},this.getSize=function(y){return y.set(Tt,zt)},this.setSize=function(y,D,X=!0){if(ct.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=y,zt=D,e.width=Math.floor(y*Mt),e.height=Math.floor(D*Mt),X===!0&&(e.style.width=y+"px",e.style.height=D+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Tt*Mt,zt*Mt).floor()},this.setDrawingBufferSize=function(y,D,X){Tt=y,zt=D,Mt=X,e.width=Math.floor(y*X),e.height=Math.floor(D*X),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(v===_i){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(st)},this.getViewport=function(y){return y.copy(Gt)},this.setViewport=function(y,D,X,z){y.isVector4?Gt.set(y.x,y.y,y.z,y.w):Gt.set(y,D,X,z),yt.viewport(st.copy(Gt).multiplyScalar(Mi()).round())},this.getScissor=function(y){return y.copy(fe)},this.setScissor=function(y,D,X,z){y.isVector4?fe.set(y.x,y.y,y.z,y.w):fe.set(y,D,X,z),yt.scissor(Pt.copy(fe).multiplyScalar(Mi()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(y){yt.setScissorTest(_e=y)},this.setOpaqueSort=function(y){Jt=y},this.setTransparentSort=function(y){Fe=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,X=!0){let z=0;if(y){let V=!1;if(ot!==null){let bt=ot.texture.format;V=_.has(bt)}if(V){let bt=ot.texture.type,At=m.has(bt),gt=I.getClearColor(),Et=I.getClearAlpha(),It=gt.r,jt=gt.g,se=gt.b;At?(S[0]=It,S[1]=jt,S[2]=se,S[3]=Et,L.clearBufferuiv(L.COLOR,0,S)):(P[0]=It,P[1]=jt,P[2]=se,P[3]=Et,L.clearBufferiv(L.COLOR,0,P))}else z|=L.COLOR_BUFFER_BIT}D&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),W=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I.dispose(),wt.dispose(),K.dispose(),Xt.dispose(),kt.dispose(),E.dispose(),at.dispose(),k.dispose(),pt.dispose(),Nt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Fu),ct.removeEventListener("sessionend",Nu),er.stop()};function Lt(y){y.preventDefault(),Eh("WebGLRenderer: Context Lost."),U=!0}function $t(){Eh("WebGLRenderer: Context Restored."),U=!1;let y=Oe.autoReset,D=_t.enabled,X=_t.autoUpdate,z=_t.needsUpdate,V=_t.type;te(),Oe.autoReset=y,_t.enabled=D,_t.autoUpdate=X,_t.needsUpdate=z,_t.type=V}function xt(y){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function pe(y){let D=y.target;D.removeEventListener("dispose",pe),He(D)}function He(y){En(y),kt.remove(y)}function En(y){let D=kt.get(y).programs;D!==void 0&&(D.forEach(function(X){it.releaseProgram(X)}),y.isShaderMaterial&&it.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,X,z,V,bt){D===null&&(D=vi);let At=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=jp(y,D,X,z,V);yt.setMaterial(z,At);let Et=X.index,It=1;if(z.wireframe===!0){if(Et=k.getWireframeAttribute(X),Et===void 0)return;It=2}let jt=X.drawRange,se=X.attributes.position,Rt=jt.start*It,oe=(jt.start+jt.count)*It;bt!==null&&(Rt=Math.max(Rt,bt.start*It),oe=Math.min(oe,(bt.start+bt.count)*It)),Et!==null?(Rt=Math.max(Rt,0),oe=Math.min(oe,Et.count)):se!=null&&(Rt=Math.max(Rt,0),oe=Math.min(oe,se.count));let Ne=oe-Rt;if(Ne<0||Ne===1/0)return;pt.setup(V,z,gt,X,Et);let ge,me=j;if(Et!==null&&(ge=b.get(Et),me=mt,me.setIndex(ge)),V.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*Mi()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(V.isLine){let Qe=z.linewidth;Qe===void 0&&(Qe=1),yt.setLineWidth(Qe*Mi()),V.isLineSegments?me.setMode(L.LINES):V.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else V.isPoints?me.setMode(L.POINTS):V.isSprite&&me.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Qe=V._multiDrawStarts,Ct=V._multiDrawCounts,oi=V._multiDrawCount,he=Et?b.get(Et).bytesPerElement:1,ir=kt.get(z).currentProgram.getUniforms();for(let ti=0;ti<oi;ti++)ir.setValue(L,"_gl_DrawID",ti),me.render(Qe[ti]/he,Ct[ti])}else if(V.isInstancedMesh)me.renderInstances(Rt,Ne,V.count);else if(X.isInstancedBufferGeometry){let Qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,Qe);me.renderInstances(Rt,Ne,Ct)}else me.render(Rt,Ne)};function Du(y,D,X,z){W!==null&&y.isNodeMaterial&&W.setObject(z,y),Be===!0&&Q.setState(y,X,!1),y.transparent===!0&&y.side===zi&&y.forceSinglePass===!1?(y.side=ci,y.needsUpdate=!0,Os(y,D,z),y.side=On,y.needsUpdate=!0,Os(y,D,z),y.side=zi):Os(y,D,z)}this.compile=function(y,D,X=null){X===null&&(X=y),W!==null&&W.renderStart(y,D,X),R=K.get(X),R.init(D),M.push(R),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),y!==X&&y.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),R.setupLights(),W!==null&&W.updateLights(R.state.lightsArray),di=this.localClippingEnabled,Be=Q.init(this.clippingPlanes,di),Be===!0&&Q.setGlobalState(this.clippingPlanes,D),W!==null&&_t.render(R.state.shadowsArray,X,D);let z=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let bt=V.material;if(bt)if(Array.isArray(bt))for(let At=0;At<bt.length;At++){let gt=bt[At];Du(gt,X,D,V),z.add(gt)}else Du(bt,X,D,V),z.add(bt)}),R=M.pop(),W!==null&&W.renderEnd(),z},this.compileAsync=function(y,D,X=null){let z=this.compile(y,D,X);return new Promise(V=>{function bt(){if(z.forEach(function(At){let Et=kt.get(At).currentProgram;(Et===void 0||Et.isReady())&&z.delete(At)}),z.size===0){V(y);return}setTimeout(bt,10)}ve.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Pc=null;function qp(y){Pc&&Pc(y)}function Fu(){er.stop()}function Nu(){er.start()}let er=new Ff;er.setAnimationLoop(qp),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(y){Pc=y,ct.setAnimationLoop(y),y===null?er.stop():er.start()},ct.addEventListener("sessionstart",Fu),ct.addEventListener("sessionend",Nu),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;W!==null&&W.renderStart(y,D);let X=ct.enabled===!0&&ct.isPresenting===!0,z=G!==null&&(ot===null||X)&&G.begin(N,ot);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(D),D=ct.getCamera()),y.isScene===!0&&y.onBeforeRender(N,y,D,ot),R=K.get(y,M.length),R.init(D),R.state.textureUnits=Xt.getTextureUnits(),M.push(R),Ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ke.setFromArrayCamera(D):re.setFromProjectionMatrix(Ae,Ti,D.reversedDepth),di=this.localClippingEnabled,Be=Q.init(this.clippingPlanes,di),C=wt.get(y,w.length),C.init(),w.push(C),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let At=N.xr.getDepthSensingMesh();At!==null&&Ic(At,D,-1/0,N.sortObjects)}Ic(y,D,0,N.sortObjects),C.finish(),W!==null&&W.updateLights(R.state.lightsArray),N.sortObjects===!0&&C.sort(Jt,Fe),Si=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Si&&I.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Q.beginShadows();let V=R.state.shadowsArray;if(_t.render(V,y,D),Be===!0&&Q.endShadows(),(z&&G.hasRenderPass())===!1){let At=C.opaque,gt=C.transmissive;if(R.setupLights(),D.isArrayCamera){let Et=D.cameras;if(gt.length>0)for(let It=0,jt=Et.length;It<jt;It++){let se=Et[It];Uu(At,gt,y,se)}Si&&I.render(y);for(let It=0,jt=Et.length;It<jt;It++){let se=Et[It];Lu(C,y,se,se.viewport)}}else gt.length>0&&Uu(At,gt,y,D),Si&&I.render(y),Lu(C,y,D)}ot!==null&&q===0&&(Xt.updateMultisampleRenderTarget(ot),Xt.updateRenderTargetMipmap(ot)),z&&G.end(N),y.isScene===!0&&y.onAfterRender(N,y,D),pt.resetDefaultState(),J=-1,nt=null,M.pop(),M.length>0?(R=M[M.length-1],Xt.setTextureUnits(R.state.textureUnits),Be===!0&&Q.setGlobalState(N.clippingPlanes,R.state.camera)):R=null,w.pop(),w.length>0?C=w[w.length-1]:C=null,W!==null&&W.renderEnd()};function Ic(y,D,X,z){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)R.pushLight(y),y.castShadow&&R.pushShadow(y);else if(y.isSprite){let At=D.isArrayCamera?Ke:re;if(!y.frustumCulled||y.intersectsFrustum(At)){z&&Ve.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ae);let gt=at.update(y),Et=y.material;Et.visible&&C.push(y,gt,Et,X,Ve.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let At=D.isArrayCamera?Ke:re;if(!y.frustumCulled||y.intersectsFrustum(At)){let gt=at.update(y),Et=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ve.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ve.copy(gt.boundingSphere.center)),Ve.applyMatrix4(y.matrixWorld).applyMatrix4(Ae)),Array.isArray(Et)){let It=gt.groups;for(let jt=0,se=It.length;jt<se;jt++){let Rt=It[jt],oe=Et[Rt.materialIndex];oe&&oe.visible&&C.push(y,gt,oe,X,Ve.z,Rt,D)}}else Et.visible&&C.push(y,gt,Et,X,Ve.z,null,D)}}}let bt=y.children;for(let At=0,gt=bt.length;At<gt;At++)Ic(bt[At],D,X,z)}function Lu(y,D,X,z){let{opaque:V,transmissive:bt,transparent:At}=y;R.setupLightsView(X),Be===!0&&Q.setGlobalState(N.clippingPlanes,X),z&&yt.viewport(st.copy(z)),V.length>0&&Wo(V,D,X),bt.length>0&&Wo(bt,D,X),At.length>0&&Wo(At,D,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Uu(y,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[z.id]===void 0){let Rt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[z.id]=new Ie(1,1,{generateMipmaps:!0,type:Rt?ze:_i,minFilter:tn,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let bt=R.state.transmissionRenderTarget[z.id],At=z.viewport||st;bt.setSize(At.z*N.transmissionResolutionScale,At.w*N.transmissionResolutionScale);let gt=N.getRenderTarget(),Et=N.getActiveCubeFace(),It=N.getActiveMipmapLevel();N.setRenderTarget(bt),N.getClearColor(tt),St=N.getClearAlpha(),St<1&&N.setClearColor(16777215,.5),N.clear(),Si&&I.render(X);let jt=N.toneMapping;N.toneMapping=Qi;let se=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),R.setupLightsView(z),Be===!0&&Q.setGlobalState(N.clippingPlanes,z),Wo(y,X,z),Xt.updateMultisampleRenderTarget(bt),Xt.updateRenderTargetMipmap(bt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let oe=0,Ne=D.length;oe<Ne;oe++){let ge=D[oe],{object:me,geometry:Qe,material:Ct,group:oi}=ge;if(Ct.side===zi&&me.layers.test(z.layers)){let he=Ct.side;Ct.side=ci,Ct.needsUpdate=!0,Bu(me,X,z,Qe,Ct,oi),Ct.side=he,Ct.needsUpdate=!0,Rt=!0}}Rt===!0&&(Xt.updateMultisampleRenderTarget(bt),Xt.updateRenderTargetMipmap(bt))}N.setRenderTarget(gt,Et,It),N.setClearColor(tt,St),se!==void 0&&(z.viewport=se),N.toneMapping=jt}function Wo(y,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let V=0,bt=y.length;V<bt;V++){let At=y[V],{object:gt,geometry:Et,group:It}=At,jt=At.material;jt.allowOverride===!0&&z!==null&&(jt=z),gt.layers.test(X.layers)&&Bu(gt,D,X,Et,jt,It)}}function Bu(y,D,X,z,V,bt){W!==null&&V.isNodeMaterial&&W.setObject(y,V),y.onBeforeRender(N,D,X,z,V,bt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(N,D,X,z,y,bt),V.transparent===!0&&V.side===zi&&V.forceSinglePass===!1?(V.side=ci,V.needsUpdate=!0,N.renderBufferDirect(X,D,z,V,y,bt),V.side=On,V.needsUpdate=!0,N.renderBufferDirect(X,D,z,V,y,bt),V.side=zi):N.renderBufferDirect(X,D,z,V,y,bt),y.onAfterRender(N,D,X,z,V,bt)}function Ou(y){let D=0;for(let X of y)X.texture!==null&&D++;return D}function Os(y,D,X){D.isScene!==!0&&(D=vi);let z=kt.get(y),V=R.state.lights,bt=R.state.shadowsArray,At=V.state.version,gt=it.getParameters(y,V.state,bt,D,X,R.state.lightProbeGridArray),Et=it.getProgramCacheKey(gt),It=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let jt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=E.get(y.envMap||z.environment,jt),z.envMapRotation=z.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",pe),It=new Map,z.programs=It,z.programVariants=new Map);let se=It.get(Et);if(se!==void 0){if(z.currentProgram===se&&z.lightsStateVersion===At)return ku(y,gt),se}else gt.uniforms=it.getUniforms(y),W!==null&&y.isNodeMaterial&&W.build(y,X,gt),y.onBeforeCompile(gt,N),se=it.acquireProgram(gt,Et),It.set(Et,se),z.uniforms=gt.uniforms;let Rt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),ku(y,gt),z.needsLights=Zp(y),z.lightsStateVersion=At,z.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=Ou(R.state.lightProbeGridArray),z.currentProgram=se,z.uniformsList=null,se}function Yp(y,D,X,z,V){let bt=kt.get(y),At=bt.currentProgram.id+","+z+","+V,gt=bt.programVariants.get(At);return gt===void 0?(gt=Os(y,D,X),bt.programVariants.set(At,gt)):(bt.currentProgram=gt,bt.uniformsList=null,bt.outputColorSpace=z,bt.toneMapping=V),gt}function zu(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=ls.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function ku(y,D){let X=kt.get(y);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function jp(y,D,X,z,V){D.isScene!==!0&&(D=vi),Xt.resetTextureUnits();let bt=D.fog,At=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,gt=ot===null?N.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ie.workingColorSpace,Et=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,It=E.get(z.envMap||At,Et),jt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,ge=Qi;z.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ge=N.toneMapping);let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qe=me!==void 0?me.length:0,Ct=kt.get(z),oi=R.state.lights;if(Be===!0&&(di===!0||y!==nt)){let Te=y===nt&&z.id===J;Q.setState(z,y,Te)}let he=!1,ir=!1;z.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==oi.state.version||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==It||z.fog===!0&&Ct.fog!==bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Q.numPlanes||Ct.numIntersection!==Q.numIntersection)||Ct.vertexAlphas!==jt||Ct.vertexTangents!==se||Ct.morphTargets!==Rt||Ct.morphNormals!==oe||Ct.morphColors!==Ne||Ct.morphTargetsCount!==Qe||Ct.numLightProbeGrids!==Ou(R.state.lightProbeGridArray)?he=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==ge)&&(ir=!0):(he=!0,Ct.__version=z.version);let ti=Ct.currentProgram;(he===!0||ir===!0)&&(ti=ir===!0?Yp(z,D,V,gt,ge):Os(z,D,V),W&&z.isNodeMaterial&&W.onUpdateProgram(z,ti,Ct));let Xo=!1,An=!1,nr=!1,le=ti.getUniforms(),$e=Ct.uniforms;if(yt.useProgram(ti.program)&&(Xo=!0,An=!0,nr=!0),z.id!==J&&(J=z.id,An=!0),Xo||nt!==y){yt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),le.setValue(L,"projectionMatrix",y.projectionMatrix),le.setValue(L,"viewMatrix",y.matrixWorldInverse);let We=le.map.cameraPosition;We!==void 0&&We.setValue(L,Xi.setFromMatrixPosition(y.matrixWorld)),Se.logarithmicDepthBuffer&&le.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),nt!==y&&(nt=y,An=!0,nr=!0)}if(Ct.needsLights&&(oi.state.sunShadowMap.length>0&&le.setValue(L,"sunShadowMap",oi.state.sunShadowMap,Xt),oi.state.directionalShadowMap.length>0&&le.setValue(L,"directionalShadowMap",oi.state.directionalShadowMap,Xt),oi.state.spotShadowMap.length>0&&le.setValue(L,"spotShadowMap",oi.state.spotShadowMap,Xt),oi.state.pointShadowMap.length>0&&le.setValue(L,"pointShadowMap",oi.state.pointShadowMap,Xt)),V.isSkinnedMesh){le.setOptional(L,V,"bindMatrix"),le.setOptional(L,V,"bindMatrixInverse");let Te=V.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),le.setValue(L,"boneTexture",Te.boneTexture,Xt))}V.isBatchedMesh&&(le.setOptional(L,V,"batchingTexture"),le.setValue(L,"batchingTexture",V._matricesTexture,Xt),le.setOptional(L,V,"batchingIdTexture"),le.setValue(L,"batchingIdTexture",V._indirectTexture,Xt),le.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&le.setValue(L,"batchingColorTexture",V._colorsTexture,Xt));let Fi=X.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&et.update(V,X,ti),(An||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,le.setValue(L,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&($e.envMapIntensity.value=D.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Ly()),An){if(le.setValue(L,"toneMappingExposure",N.toneMappingExposure),Ct.needsLights&&Jp($e,nr),bt&&z.fog===!0&&ft.refreshFogUniforms($e,bt),ft.refreshMaterialUniforms($e,z,Mt,zt,R.state.transmissionRenderTarget[y.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Te=A,We=0;for(let ln of R.state.lightProbeGridArray)ln.texture!==null&&(Te.textures[We]=ln.texture,Te.min[We]=ln.boundingBox.min,Te.max[We]=ln.boundingBox.max,Te.resolution[We]=ln.resolution,We++);for(let ln in Te)Te[ln].length=We;$e.probesSH.value=Te.textures,$e.probesMin.value=Te.min,$e.probesMax.value=Te.max,$e.probesResolution.value=Te.resolution}ls.upload(L,zu(Ct),$e,Xt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ls.upload(L,zu(Ct),$e,Xt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(L,"center",V.center),le.setValue(L,"modelViewMatrix",V.modelViewMatrix),le.setValue(L,"normalMatrix",V.normalMatrix),le.setValue(L,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let Te=z.uniformsGroups;for(let We=0,ln=Te.length;We<ln;We++){let Vu=Te[We];Nt.update(Vu,ti),Nt.bind(Vu,ti)}}return ti}function Jp(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Zp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(y,D,X){let z=kt.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),kt.get(y.texture).__webglTexture=D,kt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let X=kt.get(y);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,X=0){ot=y,$=D,q=X;let z=null,V=!1,bt=!1;if(y){let gt=kt.get(y);if(gt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(L.FRAMEBUFFER,gt.__webglFramebuffer),st.copy(y.viewport),Pt.copy(y.scissor),Yt=y.scissorTest,yt.viewport(st),yt.scissor(Pt),yt.setScissorTest(Yt),J=-1;return}else if(gt.__webglFramebuffer===void 0)Xt.setupRenderTarget(y);else if(gt.__hasExternalTextures)Xt.rebindTextures(y,kt.get(y.texture).__webglTexture,kt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let jt=y.depthTexture;if(gt.__boundDepthTexture!==jt){if(jt!==null&&kt.has(jt)&&(y.width!==jt.image.width||y.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(y)}}let Et=y.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(bt=!0);let It=kt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[D])?z=It[D][X]:z=It[D],V=!0):y.samples>0&&Xt.useMultisampledRTT(y)===!1?z=kt.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?z=It[X]:z=It,st.copy(y.viewport),Pt.copy(y.scissor),Yt=y.scissorTest}else st.copy(Gt).multiplyScalar(Mt).floor(),Pt.copy(fe).multiplyScalar(Mt).floor(),Yt=_e;if(X!==0&&(z=Z),yt.bindFramebuffer(L.FRAMEBUFFER,z)&&yt.drawBuffers(y,z),yt.viewport(st),yt.scissor(Pt),yt.setScissorTest(Yt),V){let gt=kt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,X)}else if(bt){let gt=D;for(let Et=0;Et<y.textures.length;Et++){let It=kt.get(y.textures[Et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Et,It.__webglTexture,X,gt)}}else if(y!==null&&X!==0){let gt=kt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gt.__webglTexture,X)}J=-1};function Gu(y){let D=kt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=Se.textureFormatReadable(y.format),D.__typeReadable=Se.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,X,z,V,bt,At,gt=0){if(!(y&&y.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et){yt.bindFramebuffer(L.FRAMEBUFFER,Et);try{let It=y.textures[gt],jt=It.format,se=It.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt);let Rt=Gu(It);if(Rt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-z&&X>=0&&X<=y.height-V&&L.readPixels(D,X,z,V,dt.convert(jt),dt.convert(se),bt)}finally{let It=ot!==null?kt.get(ot).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,D,X,z,V,bt,At,gt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At],Array.isArray(Et)&&(Et=Et[0])),Et)if(D>=0&&D<=y.width-z&&X>=0&&X<=y.height-V){yt.bindFramebuffer(L.FRAMEBUFFER,Et);let It=y.textures[gt],jt=It.format,se=It.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt);let Rt=Gu(It);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.bufferData(L.PIXEL_PACK_BUFFER,bt.byteLength,L.STREAM_READ),L.readPixels(D,X,z,V,dt.convert(jt),dt.convert(se),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Ne=ot!==null?kt.get(ot).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Ne);let ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rf(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,bt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(oe),L.deleteSync(ge),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,X=0){let z=Math.pow(2,-X),V=Math.floor(y.image.width*z),bt=Math.floor(y.image.height*z),At=D!==null?D.x:0,gt=D!==null?D.y:0;Xt.setTexture2D(y,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,At,gt,V,bt),yt.unbindTexture()},this.copyTextureToTexture=function(y,D,X=null,z=null,V=0,bt=0){let At,gt,Et,It,jt,se,Rt,oe,Ne,ge=y.isCompressedTexture?y.mipmaps[bt]:y.image;if(X!==null)At=X.max.x-X.min.x,gt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,jt=X.min.y,se=X.isBox3?X.min.z:0;else{let le=Math.pow(2,-V);At=Math.floor(ge.width*le),gt=Math.floor(ge.height*le),y.isDataArrayTexture?Et=ge.depth:y.isData3DTexture?Et=Math.floor(ge.depth*le):Et=1,It=0,jt=0,se=0}z!==null?(Rt=z.x,oe=z.y,Ne=z.z):(Rt=0,oe=0,Ne=0);let me=dt.convert(D.format),Qe=dt.convert(D.type),Ct;D.isData3DTexture?(Xt.setTexture3D(D,0),Ct=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Xt.setTexture2DArray(D,0),Ct=L.TEXTURE_2D_ARRAY):(Xt.setTexture2D(D,0),Ct=L.TEXTURE_2D),yt.activeTexture(L.TEXTURE0),yt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),yt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),yt.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let oi=yt.getParameter(L.UNPACK_ROW_LENGTH),he=yt.getParameter(L.UNPACK_IMAGE_HEIGHT),ir=yt.getParameter(L.UNPACK_SKIP_PIXELS),ti=yt.getParameter(L.UNPACK_SKIP_ROWS),Xo=yt.getParameter(L.UNPACK_SKIP_IMAGES);yt.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),yt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),yt.pixelStorei(L.UNPACK_SKIP_PIXELS,It),yt.pixelStorei(L.UNPACK_SKIP_ROWS,jt),yt.pixelStorei(L.UNPACK_SKIP_IMAGES,se);let An=y.isDataArrayTexture||y.isData3DTexture,nr=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let le=kt.get(y),$e=kt.get(D),Fi=kt.get(le.__renderTarget),Te=kt.get($e.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Fi.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let We=0;We<Et;We++)An&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(y).__webglTexture,V,se+We),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.get(D).__webglTexture,bt,Ne+We)),L.blitFramebuffer(It,jt,It+At,jt+gt,Rt,oe,Rt+At,oe+gt,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||kt.has(y)){let le=kt.get(y),$e=kt.get(D);yt.bindFramebuffer(L.READ_FRAMEBUFFER,F),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Y);for(let Fi=0;Fi<Et;Fi++)An?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.__webglTexture,V,se+Fi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,le.__webglTexture,V),nr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.__webglTexture,bt,Ne+Fi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$e.__webglTexture,bt),V!==0?L.blitFramebuffer(It,jt,It+At,jt+gt,Rt,oe,Rt+At,oe+gt,L.COLOR_BUFFER_BIT,L.NEAREST):nr?L.copyTexSubImage3D(Ct,bt,Rt,oe,Ne+Fi,It,jt,At,gt):L.copyTexSubImage2D(Ct,bt,Rt,oe,It,jt,At,gt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else nr?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(Ct,bt,Rt,oe,Ne,At,gt,Et,me,Qe,ge.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,bt,Rt,oe,Ne,At,gt,Et,me,ge.data):L.texSubImage3D(Ct,bt,Rt,oe,Ne,At,gt,Et,me,Qe,ge):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,bt,Rt,oe,At,gt,me,Qe,ge.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,bt,Rt,oe,ge.width,ge.height,me,ge.data):L.texSubImage2D(L.TEXTURE_2D,bt,Rt,oe,At,gt,me,Qe,ge);yt.pixelStorei(L.UNPACK_ROW_LENGTH,oi),yt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,he),yt.pixelStorei(L.UNPACK_SKIP_PIXELS,ir),yt.pixelStorei(L.UNPACK_SKIP_ROWS,ti),yt.pixelStorei(L.UNPACK_SKIP_IMAGES,Xo),bt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(Ct),yt.unbindTexture()},this.initRenderTarget=function(y){kt.get(y).__webglFramebuffer===void 0&&Xt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Xt.setTextureCube(y,0):y.isData3DTexture?Xt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Xt.setTexture2DArray(y,0):Xt.setTexture2D(y,0),yt.unbindTexture()},this.resetState=function(){$=0,q=0,ot=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var hs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uy=new hr(-1,1,1,-1,0,1),Wh=class extends yi{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},By=new Wh,rn=class{constructor(t){this._mesh=new li(By,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Uy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Do=class extends hi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vi.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fo=class extends hi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Zl=class extends hi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Vt);this._width=i.width,this._height=i.height,e=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Do(hs),this.copyPass.material.blending=ki,this.timer=new uo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(o instanceof Fo?i=!0:o instanceof Zl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var qh=class extends hi{constructor(t,e,i=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,i){let r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}};var No={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var Yh=class extends hi{constructor(t,e,i){super(),this.scene=t,this.camera=e;let r=i.focus!==void 0?i.focus:1,s=i.aperture!==void 0?i.aperture:.025,o=i.maxblur!==void 0?i.maxblur:1;this._renderTargetDepth=new Ie(1,1,{minFilter:Pe,magFilter:Pe,type:ze}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Qr,this._materialDepth.depthPacking=yh,this._materialDepth.blending=ki;let l=Vi.clone(No.uniforms);l.tDepth.value=this._renderTargetDepth.texture,l.focus.value=r,l.aspect.value=e.aspect,l.aperture.value=s,l.maxblur.value=o,l.nearClip.value=e.near,l.farClip.value=e.far,this.materialBokeh=new De({defines:Object.assign({},No.defines),uniforms:l,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this.uniforms=l,this._fsQuad=new rn(this.materialBokeh),this._oldClearColor=new Ut}render(t,e,i){this.scene.overrideMaterial=this._materialDepth,t.getClearColor(this._oldClearColor);let r=t.getClearAlpha(),s=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this._renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this._fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(r),t.autoClear=s}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this._renderTargetDepth.setSize(t,e)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};var Wf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Lo=class n extends hi{constructor(t,e=1,i,r){super(),this.strength=e,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new Vt(t.x,t.y):new Vt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ie(s,o,{type:ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ie(s,o,{type:ze,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ie(s,o,{type:ze,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let l=Wf;this.highPassUniforms=Vi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Vt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vi.clone(hs.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:hs.vertexShader,fragmentShader:hs.fragmentShader,premultipliedAlpha:!0,blending:ns,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new cr,this._fsQuad=new rn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Vt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let r=[],s=[];for(let o=1;o<t;o+=2){let l=e[o],c=o+1<t?e[o+1]:0,h=l+c;r.push((o*l+(o+1)*c)/h),s.push(h)}return new De({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Vt(.5,.5)},direction:{value:new Vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Lo.BlurDirectionX=new Vt(1,0);Lo.BlurDirectionY=new Vt(0,1);var Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var jh=class extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vi.clone(Uo.uniforms),this.material=new $r({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new rn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pu={};$p(pu,{RawBroadPhase:()=>mi,RawCCDSolver:()=>on,RawCharacterCollision:()=>bn,RawColliderSet:()=>ae,RawColliderShapeCastHit:()=>kn,RawContactForceEvent:()=>_r,RawContactManifold:()=>mr,RawContactPair:()=>gr,RawConvexMeshData:()=>wr,RawDebugRenderPipeline:()=>Gn,RawDeserializedWorld:()=>br,RawDynamicRayCastVehicleController:()=>Vn,RawEventQueue:()=>yn,RawFeatureType:()=>gp,RawGenericJoint:()=>xn,RawImpulseJointSet:()=>je,RawIntegrationParameters:()=>Ii,RawIslandManager:()=>Je,RawJointAxis:()=>Qn,RawJointType:()=>ui,RawKinematicCharacterController:()=>Hn,RawMotorModel:()=>wp,RawMultibodyJointSet:()=>Ze,RawNarrowPhase:()=>ye,RawPhysicsPipeline:()=>Wn,RawPidController:()=>Xn,RawPointColliderProjection:()=>qn,RawPointProjection:()=>Yn,RawRayColliderHit:()=>yr,RawRayColliderIntersection:()=>jn,RawRayIntersection:()=>Jn,RawRigidBodySet:()=>Qt,RawRigidBodyType:()=>bp,RawRotation:()=>qt,RawSdpMatrix3:()=>ds,RawSerializationPipeline:()=>Zn,RawShape:()=>Zt,RawShapeCastHit:()=>Kn,RawShapeContact:()=>vn,RawShapeType:()=>Kt,RawSoftBodyBuilder:()=>$n,RawSoftBodyCellModel:()=>yp,RawSoftBodyMaterial:()=>gi,RawSoftBodySet:()=>si,RawSoftBodySolver:()=>xp,RawSoftBodyTearEvent:()=>Sn,RawSoftEdgePlasticFlow:()=>vp,RawSoftMeshBindingMode:()=>Sp,RawSoftPatchConstraints:()=>Mp,RawSoftRecoverySettings:()=>Hi,RawVHACDParameters:()=>Mn,RawVector:()=>B,__wbg___wbindgen_boolean_get_5b446f51afd21013:()=>Oy,__wbg___wbindgen_is_function_1f9d30630b8b1d3d:()=>zy,__wbg___wbindgen_is_undefined_8865fb403f8fe9d8:()=>ky,__wbg___wbindgen_number_get_2e0e7dee9f701a71:()=>Gy,__wbg___wbindgen_throw_41e9ee4f547fc59a:()=>Vy,__wbg_bind_e7f12e49a3040c89:()=>Hy,__wbg_call_1875a20c43a36133:()=>Wy,__wbg_call_187d372bd5fdd4aa:()=>Xy,__wbg_call_939a2607c4484b0b:()=>qy,__wbg_length_58572db4c38f3c3e:()=>Yy,__wbg_length_7f3c00c40364105e:()=>jy,__wbg_new_from_slice_9a868026ffa4208a:()=>Jy,__wbg_new_with_length_cc0362bfe8499e5a:()=>Zy,__wbg_now_e7c6795a7f81e10f:()=>Ky,__wbg_performance_3fcf6e32a7e1ed0a:()=>$y,__wbg_prototypesetcall_bc27214492979395:()=>Qy,__wbg_rawcontactforceevent_new:()=>t0,__wbg_rawraycolliderintersection_new:()=>e0,__wbg_rawshape_unwrap:()=>i0,__wbg_rawsoftbodytearevent_new:()=>n0,__wbg_set_070bd465f1c195a4:()=>r0,__wbg_set_index_3a9fd81ba7ece0c0:()=>s0,__wbg_set_wasm:()=>fu,__wbg_static_accessor_GLOBAL_266715b9d96ba635:()=>o0,__wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179:()=>a0,__wbg_static_accessor_SELF_0b583911f537483a:()=>l0,__wbg_static_accessor_WINDOW_d7f903d1508cbdc4:()=>c0,__wbindgen_generic_0000000000000001:()=>h0,__wbindgen_object_clone_ref:()=>u0,__wbindgen_object_drop_ref:()=>d0,reserve_memory:()=>hu,version:()=>uu});var mi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Jh.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Jh.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawbroadphase_free(t,0)}castRayAndGetNormal(t,e,i,r,s,o,l,c,h,u,f,d){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,B);let p=a.rawbroadphase_castRayAndGetNormal(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o,l,c,Dt(h)?Number.MAX_SAFE_INTEGER:h>>>0,!Dt(u),Dt(u)?0:u,!Dt(f),Dt(f)?0:f,ut(d));return p===0?void 0:jn.__wrap(p)}finally{rt[lt++]=void 0}}castRay(t,e,i,r,s,o,l,c,h,u,f,d){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,B);let p=a.rawbroadphase_castRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o,l,c,Dt(h)?Number.MAX_SAFE_INTEGER:h>>>0,!Dt(u),Dt(u)?0:u,!Dt(f),Dt(f)?0:f,ut(d));return p===0?void 0:yr.__wrap(p)}finally{rt[lt++]=void 0}}castShape(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,qt),x(o,B),x(l,Zt);let _=a.rawbroadphase_castShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr,c,h,u,f,Dt(d)?Number.MAX_SAFE_INTEGER:d>>>0,!Dt(p),Dt(p)?0:p,!Dt(g),Dt(g)?0:g,ut(v));return _===0?void 0:kn.__wrap(_)}finally{rt[lt++]=void 0}}collidersWithAabbIntersectingAabb(t,e,i,r,s,o){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,B),a.rawbroadphase_collidersWithAabbIntersectingAabb(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,ut(o))}finally{rt[lt++]=void 0}}intersectionWithShape(t,e,i,r,s,o,l,c,h,u,f){try{let g=a.__wbindgen_add_to_stack_pointer(-16);x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,qt),x(o,Zt),a.rawbroadphase_intersectionWithShape(g,this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l,Dt(c)?Number.MAX_SAFE_INTEGER:c>>>0,!Dt(h),Dt(h)?0:h,!Dt(u),Dt(u)?0:u,ut(f));var d=ht().getInt32(g+0,!0),p=ht().getFloat64(g+8,!0);return d===0?void 0:p}finally{a.__wbindgen_add_to_stack_pointer(16),rt[lt++]=void 0}}intersectionsWithPoint(t,e,i,r,s,o,l,c,h,u){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),a.rawbroadphase_intersectionsWithPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,ut(s),o,Dt(l)?Number.MAX_SAFE_INTEGER:l>>>0,!Dt(c),Dt(c)?0:c,!Dt(h),Dt(h)?0:h,ut(u))}finally{rt[lt++]=void 0,rt[lt++]=void 0}}intersectionsWithRay(t,e,i,r,s,o,l,c,h,u,f,d,p){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,B),a.rawbroadphase_intersectionsWithRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o,l,ut(c),h,Dt(u)?Number.MAX_SAFE_INTEGER:u>>>0,!Dt(f),Dt(f)?0:f,!Dt(d),Dt(d)?0:d,ut(p))}finally{rt[lt++]=void 0,rt[lt++]=void 0}}intersectionsWithShape(t,e,i,r,s,o,l,c,h,u,f,d){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B),x(s,qt),x(o,Zt),a.rawbroadphase_intersectionsWithShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,ut(l),c,Dt(h)?Number.MAX_SAFE_INTEGER:h>>>0,!Dt(u),Dt(u)?0:u,!Dt(f),Dt(f)?0:f,ut(d))}finally{rt[lt++]=void 0,rt[lt++]=void 0}}constructor(){let t=a.rawbroadphase_new();return this.__wbg_ptr=t,Jh.register(this,this.__wbg_ptr,this),this}projectPointAndGetFeature(t,e,i,r,s,o,l,c,h){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B);let u=a.rawbroadphase_projectPointAndGetFeature(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,Dt(o)?Number.MAX_SAFE_INTEGER:o>>>0,!Dt(l),Dt(l)?0:l,!Dt(c),Dt(c)?0:c,ut(h));return u===0?void 0:qn.__wrap(u)}finally{rt[lt++]=void 0}}projectPoint(t,e,i,r,s,o,l,c,h,u){try{x(t,ye),x(e,Qt),x(i,ae),x(r,B);let f=a.rawbroadphase_projectPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,o,Dt(l)?Number.MAX_SAFE_INTEGER:l>>>0,!Dt(c),Dt(c)?0:c,!Dt(h),Dt(h)?0:h,ut(u));return f===0?void 0:qn.__wrap(f)}finally{rt[lt++]=void 0}}};Symbol.dispose&&(mi.prototype[Symbol.dispose]=mi.prototype.free);var on=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Xf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawccdsolver_free(t,0)}constructor(){let t=a.rawccdsolver_new();return this.__wbg_ptr=t,Xf.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(on.prototype[Symbol.dispose]=on.prototype.free);var bn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,qf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawcharactercollision_free(t,0)}handle(){return a.rawcharactercollision_handle(this.__wbg_ptr)}constructor(){let t=a.rawcharactercollision_new();return this.__wbg_ptr=t,qf.register(this,this.__wbg_ptr,this),this}toi(){return a.rawcharactercollision_toi(this.__wbg_ptr)}translationDeltaApplied(t){try{a.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}translationDeltaRemaining(t){try{a.rawcharactercollision_translationDeltaRemaining(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldNormal1(t){try{a.rawcharactercollision_worldNormal1(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldNormal2(t){try{a.rawcharactercollision_worldNormal2(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldWitness1(t){try{a.rawcharactercollision_worldWitness1(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldWitness2(t){try{a.rawcharactercollision_worldWitness2(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(bn.prototype[Symbol.dispose]=bn.prototype.free);var ae=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Zh.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Zh.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawcolliderset_free(t,0)}coActiveCollisionTypes(t){return a.rawcolliderset_coActiveCollisionTypes(this.__wbg_ptr,t)}coActiveEvents(t){return a.rawcolliderset_coActiveEvents(this.__wbg_ptr,t)>>>0}coActiveHooks(t){return a.rawcolliderset_coActiveHooks(this.__wbg_ptr,t)>>>0}coCastCollider(t,e,i,r,s,o,l){x(e,B),x(r,B);let c=a.rawcolliderset_coCastCollider(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s,o,l);return c===0?void 0:kn.__wrap(c)}coCastRayAndGetNormal(t,e,i,r,s){x(e,B),x(i,B);let o=a.rawcolliderset_coCastRayAndGetNormal(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s);return o===0?void 0:Jn.__wrap(o)}coCastRay(t,e,i,r,s){return x(e,B),x(i,B),a.rawcolliderset_coCastRay(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s)}coCastShape(t,e,i,r,s,o,l,c,h){x(e,B),x(i,Zt),x(r,B),x(s,qt),x(o,B);let u=a.rawcolliderset_coCastShape(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l,c,h);return u===0?void 0:Kn.__wrap(u)}coCollisionGroups(t){return a.rawcolliderset_coCollisionGroups(this.__wbg_ptr,t)>>>0}coCombineVoxelStates(t,e,i,r,s){a.rawcolliderset_coCombineVoxelStates(this.__wbg_ptr,t,e,i,r,s)}coCompoundFlags(t){let e=a.rawcolliderset_coCompoundFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coContactCollider(t,e,i){let r=a.rawcolliderset_coContactCollider(this.__wbg_ptr,t,e,i);return r===0?void 0:vn.__wrap(r)}coContactForceEventThreshold(t){return a.rawcolliderset_coContactForceEventThreshold(this.__wbg_ptr,t)}coContactShape(t,e,i,r,s){x(e,Zt),x(i,B),x(r,qt);let o=a.rawcolliderset_coContactShape(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s);return o===0?void 0:vn.__wrap(o)}coContactSkin(t){return a.rawcolliderset_coContactSkin(this.__wbg_ptr,t)}coContainsPoint(t,e){return x(e,B),a.rawcolliderset_coContainsPoint(this.__wbg_ptr,t,e.__wbg_ptr)!==0}coDensity(t){return a.rawcolliderset_coDensity(this.__wbg_ptr,t)}coFrictionCombineRule(t){return a.rawcolliderset_coFrictionCombineRule(this.__wbg_ptr,t)>>>0}coFriction(t){return a.rawcolliderset_coFriction(this.__wbg_ptr,t)}coHalfExtents(t,e){try{return a.rawcolliderset_coHalfExtents(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coHalfHeight(t){let e=a.rawcolliderset_coHalfHeight(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHalfspaceNormal(t,e){try{return a.rawcolliderset_coHalfspaceNormal(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coHeightFieldFlags(t){let e=a.rawcolliderset_coHeightFieldFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHeightfieldHeights(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawcolliderset_coHeightfieldHeights(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=sn(e,i).slice(),a.__wbindgen_export2(e,i*4,4)),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}coHeightfieldNCols(t){let e=a.rawcolliderset_coHeightfieldNCols(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHeightfieldNRows(t){let e=a.rawcolliderset_coHeightfieldNRows(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHeightfieldScale(t,e){try{return a.rawcolliderset_coHeightfieldScale(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coIndices(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawcolliderset_coIndices(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=Ue(e,i).slice(),a.__wbindgen_export2(e,i*4,4)),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}coIntersectsRay(t,e,i,r){return x(e,B),x(i,B),a.rawcolliderset_coIntersectsRay(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r)!==0}coIntersectsShape(t,e,i,r){return x(e,Zt),x(i,B),x(r,qt),a.rawcolliderset_coIntersectsShape(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr)!==0}coIsDeformable(t){return a.rawcolliderset_coIsDeformable(this.__wbg_ptr,t)!==0}coIsEnabled(t){return a.rawcolliderset_coIsEnabled(this.__wbg_ptr,t)!==0}coIsSensor(t){return a.rawcolliderset_coIsSensor(this.__wbg_ptr,t)!==0}coMass(t){return a.rawcolliderset_coMass(this.__wbg_ptr,t)}coParent(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawcolliderset_coParent(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{a.__wbindgen_add_to_stack_pointer(16)}}coPolylineFlags(t){let e=a.rawcolliderset_coPolylineFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coProjectPoint(t,e,i){x(e,B);let r=a.rawcolliderset_coProjectPoint(this.__wbg_ptr,t,e.__wbg_ptr,i);return Yn.__wrap(r)}coPropagateVoxelChange(t,e,i,r,s,o,l,c){a.rawcolliderset_coPropagateVoxelChange(this.__wbg_ptr,t,e,i,r,s,o,l,c)}coRadius(t){let e=a.rawcolliderset_coRadius(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coRestitutionCombineRule(t){return a.rawcolliderset_coRestitutionCombineRule(this.__wbg_ptr,t)>>>0}coRestitution(t){return a.rawcolliderset_coRestitution(this.__wbg_ptr,t)}coRotationWrtParent(t,e){try{return a.rawcolliderset_coRotationWrtParent(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coRotation(t,e){try{a.rawcolliderset_coRotation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}coRoundRadius(t){let e=a.rawcolliderset_coRoundRadius(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coSetActiveCollisionTypes(t,e){a.rawcolliderset_coSetActiveCollisionTypes(this.__wbg_ptr,t,e)}coSetActiveEvents(t,e){a.rawcolliderset_coSetActiveEvents(this.__wbg_ptr,t,e)}coSetActiveHooks(t,e){a.rawcolliderset_coSetActiveHooks(this.__wbg_ptr,t,e)}coSetCollisionGroups(t,e){a.rawcolliderset_coSetCollisionGroups(this.__wbg_ptr,t,e)}coSetContactForceEventThreshold(t,e){a.rawcolliderset_coSetContactForceEventThreshold(this.__wbg_ptr,t,e)}coSetContactSkin(t,e){a.rawcolliderset_coSetContactSkin(this.__wbg_ptr,t,e)}coSetDensity(t,e){a.rawcolliderset_coSetDensity(this.__wbg_ptr,t,e)}coSetEnabled(t,e){a.rawcolliderset_coSetEnabled(this.__wbg_ptr,t,e)}coSetFrictionCombineRule(t,e){a.rawcolliderset_coSetFrictionCombineRule(this.__wbg_ptr,t,e)}coSetFriction(t,e){a.rawcolliderset_coSetFriction(this.__wbg_ptr,t,e)}coSetHalfExtents(t,e){x(e,B),a.rawcolliderset_coSetHalfExtents(this.__wbg_ptr,t,e.__wbg_ptr)}coSetHalfHeight(t,e){a.rawcolliderset_coSetHalfHeight(this.__wbg_ptr,t,e)}coSetMassProperties(t,e,i,r,s){x(i,B),x(r,B),x(s,qt),a.rawcolliderset_coSetMassProperties(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr)}coSetMass(t,e){a.rawcolliderset_coSetMass(this.__wbg_ptr,t,e)}coSetRadius(t,e){a.rawcolliderset_coSetRadius(this.__wbg_ptr,t,e)}coSetRestitutionCombineRule(t,e){a.rawcolliderset_coSetRestitutionCombineRule(this.__wbg_ptr,t,e)}coSetRestitution(t,e){a.rawcolliderset_coSetRestitution(this.__wbg_ptr,t,e)}coSetRotationWrtParent(t,e,i,r,s){a.rawcolliderset_coSetRotationWrtParent(this.__wbg_ptr,t,e,i,r,s)}coSetRotation(t,e,i,r,s){a.rawcolliderset_coSetRotation(this.__wbg_ptr,t,e,i,r,s)}coSetRoundRadius(t,e){a.rawcolliderset_coSetRoundRadius(this.__wbg_ptr,t,e)}coSetSensor(t,e){a.rawcolliderset_coSetSensor(this.__wbg_ptr,t,e)}coSetShape(t,e){x(e,Zt),a.rawcolliderset_coSetShape(this.__wbg_ptr,t,e.__wbg_ptr)}coSetSolverGroups(t,e){a.rawcolliderset_coSetSolverGroups(this.__wbg_ptr,t,e)}coSetTranslationWrtParent(t,e,i,r){a.rawcolliderset_coSetTranslationWrtParent(this.__wbg_ptr,t,e,i,r)}coSetTranslation(t,e,i,r){a.rawcolliderset_coSetTranslation(this.__wbg_ptr,t,e,i,r)}coSetVoxel(t,e,i,r,s){a.rawcolliderset_coSetVoxel(this.__wbg_ptr,t,e,i,r,s)}coShapeType(t){return a.rawcolliderset_coShapeType(this.__wbg_ptr,t)}coShape(t){let e=a.rawcolliderset_coShape(this.__wbg_ptr,t);return Zt.__wrap(e)}coSoftBody(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawcolliderset_coSoftBody(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{a.__wbindgen_add_to_stack_pointer(16)}}coSolverGroups(t){return a.rawcolliderset_coSolverGroups(this.__wbg_ptr,t)>>>0}coTranslationWrtParent(t,e){try{return a.rawcolliderset_coTranslationWrtParent(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coTranslation(t,e){try{a.rawcolliderset_coTranslation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}coTriMeshFlags(t){let e=a.rawcolliderset_coTriMeshFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coVertices(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawcolliderset_coVertices(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=sn(e,i).slice(),a.__wbindgen_export2(e,i*4,4)),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}coVolume(t){return a.rawcolliderset_coVolume(this.__wbg_ptr,t)}coVoxelData(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawcolliderset_coVoxelData(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=Ep(e,i).slice(),a.__wbindgen_export2(e,i*4,4)),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}coVoxelSize(t){let e=a.rawcolliderset_coVoxelSize(this.__wbg_ptr,t);return e===0?void 0:B.__wrap(e)}contains(t){return a.rawcolliderset_contains(this.__wbg_ptr,t)!==0}createCollider(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_,m,S,P,A,C,R,w,M,G){try{let W=a.__wbindgen_add_to_stack_pointer(-16);x(e,Zt),x(i,B),x(r,qt),x(l,B),x(c,B),x(h,qt),x(G,Qt),a.rawcolliderset_createCollider(W,this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,o,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u,f,d,p,g,v,_,m,S,P,A,C,R,w,M,G.__wbg_ptr);var N=ht().getInt32(W+0,!0),U=ht().getFloat64(W+8,!0);return N===0?void 0:U}finally{a.__wbindgen_add_to_stack_pointer(16)}}createDeformableCollider(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_,m,S,P,A,C,R,w,M,G,N,U,W,Z){try{let $=a.__wbindgen_add_to_stack_pointer(-16);x(e,Zt),x(i,B),x(r,qt),x(l,B),x(c,B),x(h,qt);let q=be(M,a.__wbindgen_export3),ot=Ot;x(W,Qt),x(Z,si),a.rawcolliderset_createDeformableCollider($,this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,o,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u,f,d,p,g,v,_,m,S,P,A,C,R,w,q,ot,G,N,U,W.__wbg_ptr,Z.__wbg_ptr);var F=ht().getInt32($+0,!0),Y=ht().getFloat64($+8,!0);return F===0?void 0:Y}finally{a.__wbindgen_add_to_stack_pointer(16)}}forEachColliderHandle(t){try{a.rawcolliderset_forEachColliderHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}isHandleValid(t){return a.rawcolliderset_isHandleValid(this.__wbg_ptr,t)!==0}len(){return a.rawcolliderset_len(this.__wbg_ptr)>>>0}constructor(){let t=a.rawcolliderset_new();return this.__wbg_ptr=t,Zh.register(this,this.__wbg_ptr,this),this}remove(t,e,i,r,s){x(e,Je),x(i,Qt),x(r,si),a.rawcolliderset_remove(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s)}};Symbol.dispose&&(ae.prototype[Symbol.dispose]=ae.prototype.free);var kn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Yf.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Yf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawcollidershapecasthit_free(t,0)}colliderHandle(){return a.rawcollidershapecasthit_colliderHandle(this.__wbg_ptr)}getComponents(t){try{a.rawcollidershapecasthit_getComponents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(kn.prototype[Symbol.dispose]=kn.prototype.free);var _r=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,jf.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,jf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawcontactforceevent_free(t,0)}collider1(){return a.rawcontactforceevent_collider1(this.__wbg_ptr)}collider2(){return a.rawcontactforceevent_collider2(this.__wbg_ptr)}max_force_direction(t){try{a.rawcontactforceevent_max_force_direction(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}max_force_magnitude(){return a.rawcontactforceevent_max_force_magnitude(this.__wbg_ptr)}total_force(t){try{a.rawcontactforceevent_total_force(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}total_force_magnitude(){return a.rawcontactforceevent_total_force_magnitude(this.__wbg_ptr)}};Symbol.dispose&&(_r.prototype[Symbol.dispose]=_r.prototype.free);var mr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Jf.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Jf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawcontactmanifold_free(t,0)}contact_dist(t){return a.rawcontactmanifold_contact_dist(this.__wbg_ptr,t)}contact_fid1(t){return a.rawcontactmanifold_contact_fid1(this.__wbg_ptr,t)>>>0}contact_fid2(t){return a.rawcontactmanifold_contact_fid2(this.__wbg_ptr,t)>>>0}contact_impulse(t){return a.rawcontactmanifold_contact_impulse(this.__wbg_ptr,t)}contact_local_p1(t,e){try{return a.rawcontactmanifold_contact_local_p1(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}contact_local_p2(t,e){try{return a.rawcontactmanifold_contact_local_p2(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}contact_tangent_impulse_x(t){return a.rawcontactmanifold_contact_tangent_impulse_x(this.__wbg_ptr,t)}contact_tangent_impulse_y(t){return a.rawcontactmanifold_contact_tangent_impulse_y(this.__wbg_ptr,t)}friction(){return a.rawcontactmanifold_friction(this.__wbg_ptr)}local_n1(t){try{a.rawcontactmanifold_local_n1(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}local_n2(t){try{a.rawcontactmanifold_local_n2(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}normal(t){try{a.rawcontactmanifold_normal(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}num_contacts(){return a.rawcontactmanifold_num_contacts(this.__wbg_ptr)>>>0}num_solver_contacts(){return a.rawcontactmanifold_num_solver_contacts(this.__wbg_ptr)>>>0}restitution(){return a.rawcontactmanifold_restitution(this.__wbg_ptr)}solver_contact_dist(t){return a.rawcontactmanifold_solver_contact_dist(this.__wbg_ptr,t)}solver_contact_point(t,e,i){try{return x(t,Qt),a.rawcontactmanifold_solver_contact_point(this.__wbg_ptr,t.__wbg_ptr,e,ut(i))!==0}finally{rt[lt++]=void 0}}solver_contact_tangent_velocity(t,e){try{a.rawcontactmanifold_solver_contact_tangent_velocity(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}subshape1(){return a.rawcontactmanifold_subshape1(this.__wbg_ptr)>>>0}subshape2(){return a.rawcontactmanifold_subshape2(this.__wbg_ptr)>>>0}};Symbol.dispose&&(mr.prototype[Symbol.dispose]=mr.prototype.free);var gr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Zf.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Zf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawcontactpair_free(t,0)}collider1(){return a.rawcontactpair_collider1(this.__wbg_ptr)}collider2(){return a.rawcontactpair_collider2(this.__wbg_ptr)}contactManifold(t){let e=a.rawcontactpair_contactManifold(this.__wbg_ptr,t);return e===0?void 0:mr.__wrap(e)}numContactManifolds(){return a.rawcontactpair_numContactManifolds(this.__wbg_ptr)>>>0}};Symbol.dispose&&(gr.prototype[Symbol.dispose]=gr.prototype.free);var wr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Kf.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Kf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawconvexmeshdata_free(t,0)}get indices(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.__wbg_get_rawconvexmeshdata_indices(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}get vertices(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.__wbg_get_rawconvexmeshdata_vertices(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=sn(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}set indices(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.__wbg_set_rawconvexmeshdata_indices(this.__wbg_ptr,e,i)}set vertices(t){let e=Re(t,a.__wbindgen_export3),i=Ot;a.__wbg_set_rawconvexmeshdata_vertices(this.__wbg_ptr,e,i)}};Symbol.dispose&&(wr.prototype[Symbol.dispose]=wr.prototype.free);var Gn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,$f.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawdebugrenderpipeline_free(t,0)}colors(){let t=a.rawdebugrenderpipeline_colors(this.__wbg_ptr);return Oo(t)}constructor(){let t=a.rawdebugrenderpipeline_new();return this.__wbg_ptr=t,$f.register(this,this.__wbg_ptr,this),this}render(t,e,i,r,s,o,l,c){try{x(t,Qt),x(e,ae),x(i,si),x(r,je),x(s,Ze),x(o,ye),a.rawdebugrenderpipeline_render(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l,ut(c))}finally{rt[lt++]=void 0}}vertices(){let t=a.rawdebugrenderpipeline_vertices(this.__wbg_ptr);return Oo(t)}};Symbol.dispose&&(Gn.prototype[Symbol.dispose]=Gn.prototype.free);var br=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Qf.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Qf.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawdeserializedworld_free(t,0)}takeBodies(){let t=a.rawdeserializedworld_takeBodies(this.__wbg_ptr);return t===0?void 0:Qt.__wrap(t)}takeBroadPhase(){let t=a.rawdeserializedworld_takeBroadPhase(this.__wbg_ptr);return t===0?void 0:mi.__wrap(t)}takeColliders(){let t=a.rawdeserializedworld_takeColliders(this.__wbg_ptr);return t===0?void 0:ae.__wrap(t)}takeGravity(){let t=a.rawdeserializedworld_takeGravity(this.__wbg_ptr);return t===0?void 0:B.__wrap(t)}takeImpulseJoints(){let t=a.rawdeserializedworld_takeImpulseJoints(this.__wbg_ptr);return t===0?void 0:je.__wrap(t)}takeIntegrationParameters(){let t=a.rawdeserializedworld_takeIntegrationParameters(this.__wbg_ptr);return t===0?void 0:Ii.__wrap(t)}takeIslandManager(){let t=a.rawdeserializedworld_takeIslandManager(this.__wbg_ptr);return t===0?void 0:Je.__wrap(t)}takeMultibodyJoints(){let t=a.rawdeserializedworld_takeMultibodyJoints(this.__wbg_ptr);return t===0?void 0:Ze.__wrap(t)}takeNarrowPhase(){let t=a.rawdeserializedworld_takeNarrowPhase(this.__wbg_ptr);return t===0?void 0:ye.__wrap(t)}takeSoftBodies(){let t=a.rawdeserializedworld_takeSoftBodies(this.__wbg_ptr);return t===0?void 0:si.__wrap(t)}};Symbol.dispose&&(br.prototype[Symbol.dispose]=br.prototype.free);var Vn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,tp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawdynamicraycastvehiclecontroller_free(t,0)}add_wheel(t,e,i,r,s){x(t,B),x(e,B),x(i,B),a.rawdynamicraycastvehiclecontroller_add_wheel(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s)}chassis(){return a.rawdynamicraycastvehiclecontroller_chassis(this.__wbg_ptr)}current_vehicle_speed(){return a.rawdynamicraycastvehiclecontroller_current_vehicle_speed(this.__wbg_ptr)}index_forward_axis(){return a.rawdynamicraycastvehiclecontroller_index_forward_axis(this.__wbg_ptr)>>>0}index_up_axis(){return a.rawdynamicraycastvehiclecontroller_index_up_axis(this.__wbg_ptr)>>>0}constructor(t){let e=a.rawdynamicraycastvehiclecontroller_new(t);return this.__wbg_ptr=e,tp.register(this,this.__wbg_ptr,this),this}num_wheels(){return a.rawdynamicraycastvehiclecontroller_num_wheels(this.__wbg_ptr)>>>0}set_index_forward_axis(t){a.rawdynamicraycastvehiclecontroller_set_index_forward_axis(this.__wbg_ptr,t)}set_index_up_axis(t){a.rawdynamicraycastvehiclecontroller_set_index_up_axis(this.__wbg_ptr,t)}set_wheel_axle_cs(t,e){x(e,B),a.rawdynamicraycastvehiclecontroller_set_wheel_axle_cs(this.__wbg_ptr,t,e.__wbg_ptr)}set_wheel_brake(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_brake(this.__wbg_ptr,t,e)}set_wheel_chassis_connection_point_cs(t,e){x(e,B),a.rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs(this.__wbg_ptr,t,e.__wbg_ptr)}set_wheel_direction_cs(t,e){x(e,B),a.rawdynamicraycastvehiclecontroller_set_wheel_direction_cs(this.__wbg_ptr,t,e.__wbg_ptr)}set_wheel_engine_force(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_engine_force(this.__wbg_ptr,t,e)}set_wheel_friction_slip(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_friction_slip(this.__wbg_ptr,t,e)}set_wheel_max_suspension_force(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force(this.__wbg_ptr,t,e)}set_wheel_max_suspension_travel(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel(this.__wbg_ptr,t,e)}set_wheel_radius(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_radius(this.__wbg_ptr,t,e)}set_wheel_side_friction_stiffness(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness(this.__wbg_ptr,t,e)}set_wheel_steering(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_steering(this.__wbg_ptr,t,e)}set_wheel_suspension_compression(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression(this.__wbg_ptr,t,e)}set_wheel_suspension_relaxation(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation(this.__wbg_ptr,t,e)}set_wheel_suspension_rest_length(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length(this.__wbg_ptr,t,e)}set_wheel_suspension_stiffness(t,e){a.rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness(this.__wbg_ptr,t,e)}update_vehicle(t,e,i,r,s,o,l,c){try{x(e,mi),x(i,ye),x(r,Qt),x(s,ae),a.rawdynamicraycastvehiclecontroller_update_vehicle(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o,Dt(l)?Number.MAX_SAFE_INTEGER:l>>>0,ut(c))}finally{rt[lt++]=void 0}}wheel_axle_cs(t,e){try{return a.rawdynamicraycastvehiclecontroller_wheel_axle_cs(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_brake(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_brake(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_chassis_connection_point_cs(t,e){try{return a.rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_contact_normal_ws(t,e){try{return a.rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_contact_point_ws(t,e){try{return a.rawdynamicraycastvehiclecontroller_wheel_contact_point_ws(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_direction_cs(t,e){try{return a.rawdynamicraycastvehiclecontroller_wheel_direction_cs(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_engine_force(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_engine_force(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_forward_impulse(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_forward_impulse(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_friction_slip(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_friction_slip(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_ground_object(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawdynamicraycastvehiclecontroller_wheel_ground_object(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{a.__wbindgen_add_to_stack_pointer(16)}}wheel_hard_point_ws(t,e){try{return a.rawdynamicraycastvehiclecontroller_wheel_hard_point_ws(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_is_in_contact(t){return a.rawdynamicraycastvehiclecontroller_wheel_is_in_contact(this.__wbg_ptr,t)!==0}wheel_max_suspension_force(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_max_suspension_force(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_max_suspension_travel(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_radius(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_radius(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_rotation(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_rotation(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_side_friction_stiffness(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_side_impulse(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_side_impulse(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_steering(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_steering(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_compression(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_suspension_compression(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_force(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_suspension_force(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_length(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_suspension_length(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_relaxation(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_rest_length(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_stiffness(t){let e=a.rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}};Symbol.dispose&&(Vn.prototype[Symbol.dispose]=Vn.prototype.free);var yn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ep.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_raweventqueue_free(t,0)}clear(){a.raweventqueue_clear(this.__wbg_ptr)}drainCollisionEvents(t){try{a.raweventqueue_drainCollisionEvents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}drainContactForceEvents(t){try{a.raweventqueue_drainContactForceEvents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}drainSoftBodyTearEvents(t){try{a.raweventqueue_drainSoftBodyTearEvents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}constructor(t){let e=a.raweventqueue_new(t);return this.__wbg_ptr=e,ep.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(yn.prototype[Symbol.dispose]=yn.prototype.free);var gp=Object.freeze({Vertex:0,0:"Vertex",Edge:1,1:"Edge",Face:2,2:"Face",Unknown:3,3:"Unknown"}),xn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,ip.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ip.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawgenericjoint_free(t,0)}static fixed(t,e,i,r){x(t,B),x(e,qt),x(i,B),x(r,qt);let s=a.rawgenericjoint_fixed(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr);return n.__wrap(s)}static generic(t,e,i,r){x(t,B),x(e,B),x(i,B);let s=a.rawgenericjoint_generic(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r);return s===0?void 0:n.__wrap(s)}static prismatic(t,e,i,r,s,o){x(t,B),x(e,B),x(i,B);let l=a.rawgenericjoint_prismatic(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s,o);return l===0?void 0:n.__wrap(l)}static revoluteWithAxes(t,e,i,r){x(t,B),x(e,B),x(i,B),x(r,B);let s=a.rawgenericjoint_revoluteWithAxes(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr);return s===0?void 0:n.__wrap(s)}static revolute(t,e,i){x(t,B),x(e,B),x(i,B);let r=a.rawgenericjoint_revolute(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr);return r===0?void 0:n.__wrap(r)}static rope(t,e,i){x(e,B),x(i,B);let r=a.rawgenericjoint_rope(t,e.__wbg_ptr,i.__wbg_ptr);return n.__wrap(r)}static spherical(t,e){x(t,B),x(e,B);let i=a.rawgenericjoint_spherical(t.__wbg_ptr,e.__wbg_ptr);return n.__wrap(i)}static spring(t,e,i,r,s){x(r,B),x(s,B);let o=a.rawgenericjoint_spring(t,e,i,r.__wbg_ptr,s.__wbg_ptr);return n.__wrap(o)}};Symbol.dispose&&(xn.prototype[Symbol.dispose]=xn.prototype.free);var je=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Kh.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Kh.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawimpulsejointset_free(t,0)}contains(t){return a.rawimpulsejointset_contains(this.__wbg_ptr,t)!==0}createJoint(t,e,i,r){return x(t,xn),a.rawimpulsejointset_createJoint(this.__wbg_ptr,t.__wbg_ptr,e,i,r)}forEachJointAttachedToRigidBody(t,e){try{a.rawimpulsejointset_forEachJointAttachedToRigidBody(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}forEachJointHandle(t){try{a.rawimpulsejointset_forEachJointHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}jointAnchor1(t,e){try{a.rawimpulsejointset_jointAnchor1(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointAnchor2(t,e){try{a.rawimpulsejointset_jointAnchor2(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointBodyHandle1(t){return a.rawimpulsejointset_jointBodyHandle1(this.__wbg_ptr,t)}jointBodyHandle2(t){return a.rawimpulsejointset_jointBodyHandle2(this.__wbg_ptr,t)}jointConfigureMotorModel(t,e,i){a.rawimpulsejointset_jointConfigureMotorModel(this.__wbg_ptr,t,e,i)}jointConfigureMotorPosition(t,e,i,r,s){a.rawimpulsejointset_jointConfigureMotorPosition(this.__wbg_ptr,t,e,i,r,s)}jointConfigureMotorVelocity(t,e,i,r){a.rawimpulsejointset_jointConfigureMotorVelocity(this.__wbg_ptr,t,e,i,r)}jointConfigureMotor(t,e,i,r,s,o){a.rawimpulsejointset_jointConfigureMotor(this.__wbg_ptr,t,e,i,r,s,o)}jointContactsEnabled(t){return a.rawimpulsejointset_jointContactsEnabled(this.__wbg_ptr,t)!==0}jointFrameX1(t,e){try{a.rawimpulsejointset_jointFrameX1(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointFrameX2(t,e){try{a.rawimpulsejointset_jointFrameX2(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointLimitsEnabled(t,e){return a.rawimpulsejointset_jointLimitsEnabled(this.__wbg_ptr,t,e)!==0}jointLimitsMax(t,e){return a.rawimpulsejointset_jointLimitsMax(this.__wbg_ptr,t,e)}jointLimitsMin(t,e){return a.rawimpulsejointset_jointLimitsMin(this.__wbg_ptr,t,e)}jointSetAnchor1(t,e){x(e,B),a.rawimpulsejointset_jointSetAnchor1(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetAnchor2(t,e){x(e,B),a.rawimpulsejointset_jointSetAnchor2(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetContactsEnabled(t,e){a.rawimpulsejointset_jointSetContactsEnabled(this.__wbg_ptr,t,e)}jointSetFrameX1(t,e){x(e,qt),a.rawimpulsejointset_jointSetFrameX1(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetFrameX2(t,e){x(e,qt),a.rawimpulsejointset_jointSetFrameX2(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetLimits(t,e,i,r){a.rawimpulsejointset_jointSetLimits(this.__wbg_ptr,t,e,i,r)}jointSetLocalFrame1(t,e,i){x(e,B),x(i,qt),a.rawimpulsejointset_jointSetLocalFrame1(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr)}jointSetLocalFrame2(t,e,i){x(e,B),x(i,qt),a.rawimpulsejointset_jointSetLocalFrame2(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr)}jointSetMotorMaxForce(t,e,i){a.rawimpulsejointset_jointSetMotorMaxForce(this.__wbg_ptr,t,e,i)}jointType(t){return a.rawimpulsejointset_jointType(this.__wbg_ptr,t)}len(){return a.rawimpulsejointset_len(this.__wbg_ptr)>>>0}constructor(){let t=a.rawimpulsejointset_new();return this.__wbg_ptr=t,Kh.register(this,this.__wbg_ptr,this),this}remove(t,e){a.rawimpulsejointset_remove(this.__wbg_ptr,t,e)}};Symbol.dispose&&(je.prototype[Symbol.dispose]=je.prototype.free);var Ii=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,$h.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,$h.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawintegrationparameters_free(t,0)}get contact_erp(){return a.rawintegrationparameters_contact_erp(this.__wbg_ptr)}get dt(){return a.rawintegrationparameters_dt(this.__wbg_ptr)}get lengthUnit(){return a.rawintegrationparameters_lengthUnit(this.__wbg_ptr)}get maxCcdSubsteps(){return a.rawintegrationparameters_maxCcdSubsteps(this.__wbg_ptr)>>>0}constructor(){let t=a.rawintegrationparameters_new();return this.__wbg_ptr=t,$h.register(this,this.__wbg_ptr,this),this}get normalizedAllowedLinearError(){return a.rawintegrationparameters_normalizedAllowedLinearError(this.__wbg_ptr)}get normalizedPredictionDistance(){return a.rawintegrationparameters_normalizedPredictionDistance(this.__wbg_ptr)}get numInternalPgsIterations(){return a.rawintegrationparameters_numInternalPgsIterations(this.__wbg_ptr)>>>0}get numSolverIterations(){return a.rawintegrationparameters_numSolverIterations(this.__wbg_ptr)>>>0}set contact_natural_frequency(t){a.rawintegrationparameters_set_contact_natural_frequency(this.__wbg_ptr,t)}set dt(t){a.rawintegrationparameters_set_dt(this.__wbg_ptr,t)}set lengthUnit(t){a.rawintegrationparameters_set_lengthUnit(this.__wbg_ptr,t)}set maxCcdSubsteps(t){a.rawintegrationparameters_set_maxCcdSubsteps(this.__wbg_ptr,t)}set normalizedAllowedLinearError(t){a.rawintegrationparameters_set_normalizedAllowedLinearError(this.__wbg_ptr,t)}set normalizedPredictionDistance(t){a.rawintegrationparameters_set_normalizedPredictionDistance(this.__wbg_ptr,t)}set numInternalPgsIterations(t){a.rawintegrationparameters_set_numInternalPgsIterations(this.__wbg_ptr,t)}set numSolverIterations(t){a.rawintegrationparameters_set_numSolverIterations(this.__wbg_ptr,t)}set softBodiesContactStiffening(t){a.rawintegrationparameters_set_softBodiesContactStiffening(this.__wbg_ptr,t)}set softBodiesFemLinearTolerance(t){a.rawintegrationparameters_set_softBodiesFemLinearTolerance(this.__wbg_ptr,t)}set softBodiesFemMaxDenseDofs(t){a.rawintegrationparameters_set_softBodiesFemMaxDenseDofs(this.__wbg_ptr,t)}set softBodiesFemMaxLinearIterations(t){a.rawintegrationparameters_set_softBodiesFemMaxLinearIterations(this.__wbg_ptr,t)}set softBodiesMaxExtraSubsteps(t){a.rawintegrationparameters_set_softBodiesMaxExtraSubsteps(this.__wbg_ptr,t)}set softBodiesRecovery(t){x(t,Hi),a.rawintegrationparameters_set_softBodiesRecovery(this.__wbg_ptr,t.__wbg_ptr)}set softBodiesResweepStrain(t){a.rawintegrationparameters_set_softBodiesResweepStrain(this.__wbg_ptr,t)}get softBodiesContactStiffening(){return a.rawintegrationparameters_softBodiesContactStiffening(this.__wbg_ptr)}get softBodiesFemLinearTolerance(){return a.rawintegrationparameters_softBodiesFemLinearTolerance(this.__wbg_ptr)}get softBodiesFemMaxDenseDofs(){return a.rawintegrationparameters_softBodiesFemMaxDenseDofs(this.__wbg_ptr)>>>0}get softBodiesFemMaxLinearIterations(){return a.rawintegrationparameters_softBodiesFemMaxLinearIterations(this.__wbg_ptr)>>>0}get softBodiesMaxExtraSubsteps(){return a.rawintegrationparameters_softBodiesMaxExtraSubsteps(this.__wbg_ptr)>>>0}get softBodiesRecovery(){let t=a.rawintegrationparameters_softBodiesRecovery(this.__wbg_ptr);return Hi.__wrap(t)}get softBodiesResweepStrain(){return a.rawintegrationparameters_softBodiesResweepStrain(this.__wbg_ptr)}};Symbol.dispose&&(Ii.prototype[Symbol.dispose]=Ii.prototype.free);var Je=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Qh.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Qh.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawislandmanager_free(t,0)}forEachActiveRigidBodyHandle(t){try{a.rawislandmanager_forEachActiveRigidBodyHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}constructor(){let t=a.rawislandmanager_new();return this.__wbg_ptr=t,Qh.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(Je.prototype[Symbol.dispose]=Je.prototype.free);var Qn=Object.freeze({LinX:0,0:"LinX",LinY:1,1:"LinY",LinZ:2,2:"LinZ",AngX:3,3:"AngX",AngY:4,4:"AngY",AngZ:5,5:"AngZ"}),ui=Object.freeze({Revolute:0,0:"Revolute",Fixed:1,1:"Fixed",Prismatic:2,2:"Prismatic",Rope:3,3:"Rope",Spring:4,4:"Spring",Spherical:5,5:"Spherical",Generic:6,6:"Generic"}),Hn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,np.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawkinematiccharactercontroller_free(t,0)}autostepEnabled(){return a.rawkinematiccharactercontroller_autostepEnabled(this.__wbg_ptr)!==0}autostepIncludesDynamicBodies(){let t=a.rawkinematiccharactercontroller_autostepIncludesDynamicBodies(this.__wbg_ptr);return t===16777215?void 0:t!==0}autostepMaxHeight(){let t=a.rawkinematiccharactercontroller_autostepMaxHeight(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}autostepMinWidth(){let t=a.rawkinematiccharactercontroller_autostepMinWidth(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}computeColliderMovement(t,e,i,r,s,o,l,c,h,u,f,d){try{x(e,mi),x(i,ye),x(r,Qt),x(s,ae),x(l,B),a.rawkinematiccharactercontroller_computeColliderMovement(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o,l.__wbg_ptr,c,Dt(h)?Number.MAX_SAFE_INTEGER:Math.fround(h),u,Dt(f)?Number.MAX_SAFE_INTEGER:f>>>0,ut(d))}finally{rt[lt++]=void 0}}computedCollision(t,e){return x(e,bn),a.rawkinematiccharactercontroller_computedCollision(this.__wbg_ptr,t,e.__wbg_ptr)!==0}computedGrounded(){return a.rawkinematiccharactercontroller_computedGrounded(this.__wbg_ptr)!==0}computedMovement(t){try{a.rawkinematiccharactercontroller_computedMovement(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}disableAutostep(){a.rawkinematiccharactercontroller_disableAutostep(this.__wbg_ptr)}disableSnapToGround(){a.rawkinematiccharactercontroller_disableSnapToGround(this.__wbg_ptr)}enableAutostep(t,e,i){a.rawkinematiccharactercontroller_enableAutostep(this.__wbg_ptr,t,e,i)}enableSnapToGround(t){a.rawkinematiccharactercontroller_enableSnapToGround(this.__wbg_ptr,t)}maxSlopeClimbAngle(){return a.rawkinematiccharactercontroller_maxSlopeClimbAngle(this.__wbg_ptr)}minSlopeSlideAngle(){return a.rawkinematiccharactercontroller_minSlopeSlideAngle(this.__wbg_ptr)}constructor(t){let e=a.rawkinematiccharactercontroller_new(t);return this.__wbg_ptr=e,np.register(this,this.__wbg_ptr,this),this}normalNudgeFactor(){return a.rawkinematiccharactercontroller_normalNudgeFactor(this.__wbg_ptr)}numComputedCollisions(){return a.rawkinematiccharactercontroller_numComputedCollisions(this.__wbg_ptr)>>>0}offset(){return a.rawkinematiccharactercontroller_offset(this.__wbg_ptr)}setMaxSlopeClimbAngle(t){a.rawkinematiccharactercontroller_setMaxSlopeClimbAngle(this.__wbg_ptr,t)}setMinSlopeSlideAngle(t){a.rawkinematiccharactercontroller_setMinSlopeSlideAngle(this.__wbg_ptr,t)}setNormalNudgeFactor(t){a.rawkinematiccharactercontroller_setNormalNudgeFactor(this.__wbg_ptr,t)}setOffset(t){a.rawkinematiccharactercontroller_setOffset(this.__wbg_ptr,t)}setSlideEnabled(t){a.rawkinematiccharactercontroller_setSlideEnabled(this.__wbg_ptr,t)}setUp(t){x(t,B),a.rawkinematiccharactercontroller_setUp(this.__wbg_ptr,t.__wbg_ptr)}slideEnabled(){return a.rawkinematiccharactercontroller_slideEnabled(this.__wbg_ptr)!==0}snapToGroundDistance(){let t=a.rawkinematiccharactercontroller_snapToGroundDistance(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}snapToGroundEnabled(){return a.rawkinematiccharactercontroller_snapToGroundEnabled(this.__wbg_ptr)!==0}up(){let t=a.rawkinematiccharactercontroller_up(this.__wbg_ptr);return B.__wrap(t)}};Symbol.dispose&&(Hn.prototype[Symbol.dispose]=Hn.prototype.free);var wp=Object.freeze({AccelerationBased:0,0:"AccelerationBased",ForceBased:1,1:"ForceBased"}),Ze=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,tu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,tu.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawmultibodyjointset_free(t,0)}contains(t){return a.rawmultibodyjointset_contains(this.__wbg_ptr,t)!==0}createJoint(t,e,i,r){return x(t,xn),a.rawmultibodyjointset_createJoint(this.__wbg_ptr,t.__wbg_ptr,e,i,r)}forEachJointAttachedToRigidBody(t,e){try{a.rawmultibodyjointset_forEachJointAttachedToRigidBody(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}forEachJointHandle(t){try{a.rawmultibodyjointset_forEachJointHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}jointAnchor1(t){let e=a.rawmultibodyjointset_jointAnchor1(this.__wbg_ptr,t);return B.__wrap(e)}jointAnchor2(t){let e=a.rawmultibodyjointset_jointAnchor2(this.__wbg_ptr,t);return B.__wrap(e)}jointContactsEnabled(t){return a.rawmultibodyjointset_jointContactsEnabled(this.__wbg_ptr,t)!==0}jointFrameX1(t){let e=a.rawmultibodyjointset_jointFrameX1(this.__wbg_ptr,t);return qt.__wrap(e)}jointFrameX2(t){let e=a.rawmultibodyjointset_jointFrameX2(this.__wbg_ptr,t);return qt.__wrap(e)}jointLimitsEnabled(t,e){return a.rawmultibodyjointset_jointLimitsEnabled(this.__wbg_ptr,t,e)!==0}jointLimitsMax(t,e){return a.rawmultibodyjointset_jointLimitsMax(this.__wbg_ptr,t,e)}jointLimitsMin(t,e){return a.rawmultibodyjointset_jointLimitsMin(this.__wbg_ptr,t,e)}jointSetContactsEnabled(t,e){a.rawmultibodyjointset_jointSetContactsEnabled(this.__wbg_ptr,t,e)}jointType(t){return a.rawmultibodyjointset_jointType(this.__wbg_ptr,t)}constructor(){let t=a.rawmultibodyjointset_new();return this.__wbg_ptr=t,tu.register(this,this.__wbg_ptr,this),this}remove(t,e){a.rawmultibodyjointset_remove(this.__wbg_ptr,t,e)}};Symbol.dispose&&(Ze.prototype[Symbol.dispose]=Ze.prototype.free);var ye=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,eu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,eu.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawnarrowphase_free(t,0)}contact_pair(t,e){let i=a.rawnarrowphase_contact_pair(this.__wbg_ptr,t,e);return i===0?void 0:gr.__wrap(i)}contact_pairs_with(t,e){a.rawnarrowphase_contact_pairs_with(this.__wbg_ptr,t,Ee(e))}intersection_pair(t,e){return a.rawnarrowphase_intersection_pair(this.__wbg_ptr,t,e)!==0}intersection_pairs_with(t,e){a.rawnarrowphase_intersection_pairs_with(this.__wbg_ptr,t,Ee(e))}constructor(){let t=a.rawnarrowphase_new();return this.__wbg_ptr=t,eu.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(ye.prototype[Symbol.dispose]=ye.prototype.free);var Wn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,rp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawphysicspipeline_free(t,0)}is_profiler_enabled(){return a.rawphysicspipeline_is_profiler_enabled(this.__wbg_ptr)!==0}constructor(){let t=a.rawphysicspipeline_new();return this.__wbg_ptr=t,rp.register(this,this.__wbg_ptr,this),this}set_profiler_enabled(t){a.rawphysicspipeline_set_profiler_enabled(this.__wbg_ptr,t)}stepWithEvents(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v){x(t,B),x(e,Ii),x(i,Je),x(r,mi),x(s,ye),x(o,Qt),x(l,ae),x(c,si),x(h,je),x(u,Ze),x(f,on),x(d,yn),a.rawphysicspipeline_stepWithEvents(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr,f.__wbg_ptr,d.__wbg_ptr,Ee(p),Ee(g),Ee(v))}step(t,e,i,r,s,o,l,c,h,u,f){x(t,B),x(e,Ii),x(i,Je),x(r,mi),x(s,ye),x(o,Qt),x(l,ae),x(c,si),x(h,je),x(u,Ze),x(f,on),a.rawphysicspipeline_step(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr,f.__wbg_ptr)}timing_broad_phase(){return a.rawphysicspipeline_timing_broad_phase(this.__wbg_ptr)}timing_ccd(){return a.rawphysicspipeline_timing_ccd(this.__wbg_ptr)}timing_ccd_broad_phase(){return a.rawphysicspipeline_timing_ccd_broad_phase(this.__wbg_ptr)}timing_ccd_narrow_phase(){return a.rawphysicspipeline_timing_ccd_narrow_phase(this.__wbg_ptr)}timing_ccd_solver(){return a.rawphysicspipeline_timing_ccd_solver(this.__wbg_ptr)}timing_ccd_toi_computation(){return a.rawphysicspipeline_timing_ccd_toi_computation(this.__wbg_ptr)}timing_collision_detection(){return a.rawphysicspipeline_timing_collision_detection(this.__wbg_ptr)}timing_island_construction(){return a.rawphysicspipeline_timing_island_construction(this.__wbg_ptr)}timing_narrow_phase(){return a.rawphysicspipeline_timing_narrow_phase(this.__wbg_ptr)}timing_solver(){return a.rawphysicspipeline_timing_solver(this.__wbg_ptr)}timing_step(){return a.rawphysicspipeline_timing_step(this.__wbg_ptr)}timing_user_changes(){return a.rawphysicspipeline_timing_user_changes(this.__wbg_ptr)}timing_velocity_assembly(){return a.rawphysicspipeline_timing_velocity_assembly(this.__wbg_ptr)}timing_velocity_resolution(){return a.rawphysicspipeline_timing_velocity_resolution(this.__wbg_ptr)}timing_velocity_update(){return a.rawphysicspipeline_timing_velocity_update(this.__wbg_ptr)}timing_velocity_writeback(){return a.rawphysicspipeline_timing_velocity_writeback(this.__wbg_ptr)}};Symbol.dispose&&(Wn.prototype[Symbol.dispose]=Wn.prototype.free);var Xn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,sp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawpidcontroller_free(t,0)}angular_correction(t,e,i,r,s,o){try{x(e,Qt),x(r,qt),x(s,B),a.rawpidcontroller_angular_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr,ut(o))}finally{rt[lt++]=void 0}}apply_angular_correction(t,e,i,r,s){x(e,Qt),x(r,qt),x(s,B),a.rawpidcontroller_apply_angular_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr)}apply_linear_correction(t,e,i,r,s){x(e,Qt),x(r,B),x(s,B),a.rawpidcontroller_apply_linear_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr)}linear_correction(t,e,i,r,s,o){try{x(e,Qt),x(r,B),x(s,B),a.rawpidcontroller_linear_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr,ut(o))}finally{rt[lt++]=void 0}}constructor(t,e,i,r){let s=a.rawpidcontroller_new(t,e,i,r);return this.__wbg_ptr=s,sp.register(this,this.__wbg_ptr,this),this}reset_integrals(){a.rawpidcontroller_reset_integrals(this.__wbg_ptr)}set_axes_mask(t){a.rawpidcontroller_set_axes_mask(this.__wbg_ptr,t)}set_kd(t,e){a.rawpidcontroller_set_kd(this.__wbg_ptr,t,e)}set_ki(t,e){a.rawpidcontroller_set_ki(this.__wbg_ptr,t,e)}set_kp(t,e){a.rawpidcontroller_set_kp(this.__wbg_ptr,t,e)}};Symbol.dispose&&(Xn.prototype[Symbol.dispose]=Xn.prototype.free);var qn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,op.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,op.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawpointcolliderprojection_free(t,0)}colliderHandle(){return a.rawpointcolliderprojection_colliderHandle(this.__wbg_ptr)}featureId(){let t=a.rawpointcolliderprojection_featureId(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}featureType(){return a.rawpointcolliderprojection_featureType(this.__wbg_ptr)}isInside(){return a.rawpointcolliderprojection_isInside(this.__wbg_ptr)!==0}point(t){try{a.rawpointcolliderprojection_point(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(qn.prototype[Symbol.dispose]=qn.prototype.free);var Yn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,ap.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ap.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawpointprojection_free(t,0)}isInside(){return a.rawpointprojection_isInside(this.__wbg_ptr)!==0}point(t){try{a.rawpointprojection_point(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(Yn.prototype[Symbol.dispose]=Yn.prototype.free);var yr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,lp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,lp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawraycolliderhit_free(t,0)}colliderHandle(){return a.rawraycolliderhit_colliderHandle(this.__wbg_ptr)}timeOfImpact(){return a.rawraycolliderhit_timeOfImpact(this.__wbg_ptr)}};Symbol.dispose&&(yr.prototype[Symbol.dispose]=yr.prototype.free);var jn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,cp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,cp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawraycolliderintersection_free(t,0)}colliderHandle(){return a.rawraycolliderintersection_colliderHandle(this.__wbg_ptr)}featureId(){let t=a.rawraycolliderintersection_featureId(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}featureType(){return a.rawraycolliderintersection_featureType(this.__wbg_ptr)}normal(t){try{a.rawraycolliderintersection_normal(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}time_of_impact(){return a.rawraycolliderintersection_time_of_impact(this.__wbg_ptr)}};Symbol.dispose&&(jn.prototype[Symbol.dispose]=jn.prototype.free);var Jn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,hp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,hp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawrayintersection_free(t,0)}featureId(){let t=a.rawrayintersection_featureId(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}featureType(){return a.rawrayintersection_featureType(this.__wbg_ptr)}normal(t){try{a.rawrayintersection_normal(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}time_of_impact(){return a.rawrayintersection_time_of_impact(this.__wbg_ptr)}};Symbol.dispose&&(Jn.prototype[Symbol.dispose]=Jn.prototype.free);var Qt=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,iu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,iu.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawrigidbodyset_free(t,0)}contains(t){return a.rawrigidbodyset_contains(this.__wbg_ptr,t)!==0}createRigidBody(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_,m,S,P,A,C,R,w,M,G,N,U){return x(e,B),x(i,qt),x(l,B),x(c,B),x(h,B),x(u,B),x(f,qt),a.rawrigidbodyset_createRigidBody(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s,o,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr,f.__wbg_ptr,d,p,g,v,_,m,S,P,A,C,R,w,M,G,N,U)}forEachRigidBodyHandle(t){try{a.rawrigidbodyset_forEachRigidBodyHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}len(){return a.rawrigidbodyset_len(this.__wbg_ptr)>>>0}constructor(){let t=a.rawrigidbodyset_new();return this.__wbg_ptr=t,iu.register(this,this.__wbg_ptr,this),this}propagateModifiedBodyPositionsToColliders(t){x(t,ae),a.rawrigidbodyset_propagateModifiedBodyPositionsToColliders(this.__wbg_ptr,t.__wbg_ptr)}rbAddForceAtPoint(t,e,i,r){x(e,B),x(i,B),a.rawrigidbodyset_rbAddForceAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r)}rbAddForce(t,e,i){x(e,B),a.rawrigidbodyset_rbAddForce(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbAddTorque(t,e,i){x(e,B),a.rawrigidbodyset_rbAddTorque(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbAdditionalPgsIterations(t){return a.rawrigidbodyset_rbAdditionalPgsIterations(this.__wbg_ptr,t)>>>0}rbAdditionalSolverIterations(t){return a.rawrigidbodyset_rbAdditionalSolverIterations(this.__wbg_ptr,t)>>>0}rbAngularDamping(t){return a.rawrigidbodyset_rbAngularDamping(this.__wbg_ptr,t)}rbAngvel(t,e){try{a.rawrigidbodyset_rbAngvel(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbApplyImpulseAtPoint(t,e,i,r){x(e,B),x(i,B),a.rawrigidbodyset_rbApplyImpulseAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r)}rbApplyImpulse(t,e,i){x(e,B),a.rawrigidbodyset_rbApplyImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbApplyTorqueImpulse(t,e,i){x(e,B),a.rawrigidbodyset_rbApplyTorqueImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbBodyType(t){return a.rawrigidbodyset_rbBodyType(this.__wbg_ptr,t)}rbCollider(t,e){return a.rawrigidbodyset_rbCollider(this.__wbg_ptr,t,e)}rbDominanceGroup(t){return a.rawrigidbodyset_rbDominanceGroup(this.__wbg_ptr,t)}rbEffectiveAngularInertia(t,e){try{a.rawrigidbodyset_rbEffectiveAngularInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbEffectiveInvMass(t,e){try{a.rawrigidbodyset_rbEffectiveInvMass(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbEffectiveWorldInvInertia(t,e){try{a.rawrigidbodyset_rbEffectiveWorldInvInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbEnableCcd(t,e){a.rawrigidbodyset_rbEnableCcd(this.__wbg_ptr,t,e)}rbGravityScale(t){return a.rawrigidbodyset_rbGravityScale(this.__wbg_ptr,t)}rbInvMass(t){return a.rawrigidbodyset_rbInvMass(this.__wbg_ptr,t)}rbInvPrincipalInertia(t,e){try{a.rawrigidbodyset_rbInvPrincipalInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbIsCcdEnabled(t){return a.rawrigidbodyset_rbIsCcdEnabled(this.__wbg_ptr,t)!==0}rbIsDynamic(t){return a.rawrigidbodyset_rbIsDynamic(this.__wbg_ptr,t)!==0}rbIsEnabled(t){return a.rawrigidbodyset_rbIsEnabled(this.__wbg_ptr,t)!==0}rbIsFixed(t){return a.rawrigidbodyset_rbIsFixed(this.__wbg_ptr,t)!==0}rbIsKinematic(t){return a.rawrigidbodyset_rbIsKinematic(this.__wbg_ptr,t)!==0}rbIsMoving(t){return a.rawrigidbodyset_rbIsMoving(this.__wbg_ptr,t)!==0}rbIsSleeping(t){return a.rawrigidbodyset_rbIsSleeping(this.__wbg_ptr,t)!==0}rbIsSoftFrame(t){return a.rawrigidbodyset_rbIsSoftFrame(this.__wbg_ptr,t)!==0}rbLinearDamping(t){return a.rawrigidbodyset_rbLinearDamping(this.__wbg_ptr,t)}rbLinvel(t,e){try{a.rawrigidbodyset_rbLinvel(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbLocalCom(t,e){try{a.rawrigidbodyset_rbLocalCom(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbLockRotations(t,e,i){a.rawrigidbodyset_rbLockRotations(this.__wbg_ptr,t,e,i)}rbLockTranslations(t,e,i){a.rawrigidbodyset_rbLockTranslations(this.__wbg_ptr,t,e,i)}rbMass(t){return a.rawrigidbodyset_rbMass(this.__wbg_ptr,t)}rbNextRotation(t,e){try{a.rawrigidbodyset_rbNextRotation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbNextTranslation(t,e){try{a.rawrigidbodyset_rbNextTranslation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbNumColliders(t){return a.rawrigidbodyset_rbNumColliders(this.__wbg_ptr,t)>>>0}rbPrincipalInertiaLocalFrame(t,e){try{a.rawrigidbodyset_rbPrincipalInertiaLocalFrame(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbPrincipalInertia(t,e){try{a.rawrigidbodyset_rbPrincipalInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbRecomputeMassPropertiesFromColliders(t,e){x(e,ae),a.rawrigidbodyset_rbRecomputeMassPropertiesFromColliders(this.__wbg_ptr,t,e.__wbg_ptr)}rbResetForces(t,e){a.rawrigidbodyset_rbResetForces(this.__wbg_ptr,t,e)}rbResetTorques(t,e){a.rawrigidbodyset_rbResetTorques(this.__wbg_ptr,t,e)}rbRotation(t,e){try{a.rawrigidbodyset_rbRotation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbSetAdditionalMassProperties(t,e,i,r,s,o){x(i,B),x(r,B),x(s,qt),a.rawrigidbodyset_rbSetAdditionalMassProperties(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o)}rbSetAdditionalMass(t,e,i){a.rawrigidbodyset_rbSetAdditionalMass(this.__wbg_ptr,t,e,i)}rbSetAdditionalPgsIterations(t,e){a.rawrigidbodyset_rbSetAdditionalPgsIterations(this.__wbg_ptr,t,e)}rbSetAdditionalSolverIterations(t,e){a.rawrigidbodyset_rbSetAdditionalSolverIterations(this.__wbg_ptr,t,e)}rbSetAngularDamping(t,e){a.rawrigidbodyset_rbSetAngularDamping(this.__wbg_ptr,t,e)}rbSetAngvel(t,e,i){x(e,B),a.rawrigidbodyset_rbSetAngvel(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbSetBodyType(t,e,i){a.rawrigidbodyset_rbSetBodyType(this.__wbg_ptr,t,e,i)}rbSetDominanceGroup(t,e){a.rawrigidbodyset_rbSetDominanceGroup(this.__wbg_ptr,t,e)}rbSetEnabledRotations(t,e,i,r,s){a.rawrigidbodyset_rbSetEnabledRotations(this.__wbg_ptr,t,e,i,r,s)}rbSetEnabledTranslations(t,e,i,r,s){a.rawrigidbodyset_rbSetEnabledTranslations(this.__wbg_ptr,t,e,i,r,s)}rbSetEnabled(t,e){a.rawrigidbodyset_rbSetEnabled(this.__wbg_ptr,t,e)}rbSetGravityScale(t,e,i){a.rawrigidbodyset_rbSetGravityScale(this.__wbg_ptr,t,e,i)}rbSetLinearDamping(t,e){a.rawrigidbodyset_rbSetLinearDamping(this.__wbg_ptr,t,e)}rbSetLinvel(t,e,i){x(e,B),a.rawrigidbodyset_rbSetLinvel(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbSetNextKinematicRotation(t,e,i,r,s){a.rawrigidbodyset_rbSetNextKinematicRotation(this.__wbg_ptr,t,e,i,r,s)}rbSetNextKinematicTranslation(t,e,i,r){a.rawrigidbodyset_rbSetNextKinematicTranslation(this.__wbg_ptr,t,e,i,r)}rbSetRotation(t,e,i,r,s,o){a.rawrigidbodyset_rbSetRotation(this.__wbg_ptr,t,e,i,r,s,o)}rbSetSoftCcdPrediction(t,e){a.rawrigidbodyset_rbSetSoftCcdPrediction(this.__wbg_ptr,t,e)}rbSetTranslation(t,e,i,r,s){a.rawrigidbodyset_rbSetTranslation(this.__wbg_ptr,t,e,i,r,s)}rbSetUserData(t,e){a.rawrigidbodyset_rbSetUserData(this.__wbg_ptr,t,e)}rbSleep(t){a.rawrigidbodyset_rbSleep(this.__wbg_ptr,t)}rbSoftBody(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawrigidbodyset_rbSoftBody(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{a.__wbindgen_add_to_stack_pointer(16)}}rbSoftCcdPrediction(t){return a.rawrigidbodyset_rbSoftCcdPrediction(this.__wbg_ptr,t)}rbSoftCluster(t){let e=a.rawrigidbodyset_rbSoftCluster(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}rbTranslation(t,e){try{a.rawrigidbodyset_rbTranslation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbUserData(t){return a.rawrigidbodyset_rbUserData(this.__wbg_ptr,t)>>>0}rbUserForce(t,e){try{a.rawrigidbodyset_rbUserForce(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbUserTorque(t,e){try{a.rawrigidbodyset_rbUserTorque(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbVelocityAtPoint(t,e,i){try{x(e,B),a.rawrigidbodyset_rbVelocityAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,ut(i))}finally{rt[lt++]=void 0}}rbWakeUp(t){a.rawrigidbodyset_rbWakeUp(this.__wbg_ptr,t)}rbWorldCom(t,e){try{a.rawrigidbodyset_rbWorldCom(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}remove(t,e,i,r,s,o){x(e,Je),x(i,ae),x(r,si),x(s,je),x(o,Ze),a.rawrigidbodyset_remove(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr)}};Symbol.dispose&&(Qt.prototype[Symbol.dispose]=Qt.prototype.free);var bp=Object.freeze({Dynamic:0,0:"Dynamic",Fixed:1,1:"Fixed",KinematicPositionBased:2,2:"KinematicPositionBased",KinematicVelocityBased:3,3:"KinematicVelocityBased",SoftFrame:4,4:"SoftFrame"}),qt=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,nu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,nu.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawrotation_free(t,0)}static identity(){let t=a.rawrotation_identity();return n.__wrap(t)}constructor(t,e,i,r){let s=a.rawrotation_new(t,e,i,r);return this.__wbg_ptr=s,nu.register(this,this.__wbg_ptr,this),this}get w(){return a.rawrotation_w(this.__wbg_ptr)}get x(){return a.rawrotation_x(this.__wbg_ptr)}get y(){return a.rawrotation_y(this.__wbg_ptr)}get z(){return a.rawrotation_z(this.__wbg_ptr)}};Symbol.dispose&&(qt.prototype[Symbol.dispose]=qt.prototype.free);var ds=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,f0.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawsdpmatrix3_free(t,0)}elements(){let t=a.rawsdpmatrix3_elements(this.__wbg_ptr);return Oo(t)}};Symbol.dispose&&(ds.prototype[Symbol.dispose]=ds.prototype.free);var Zn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,up.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawserializationpipeline_free(t,0)}deserializeAll(t){let e=a.rawserializationpipeline_deserializeAll(this.__wbg_ptr,Ee(t));return e===0?void 0:br.__wrap(e)}constructor(){let t=a.rawserializationpipeline_new();return this.__wbg_ptr=t,up.register(this,this.__wbg_ptr,this),this}serializeAll(t,e,i,r,s,o,l,c,h,u){x(t,B),x(e,Ii),x(i,Je),x(r,mi),x(s,ye),x(o,Qt),x(l,ae),x(c,si),x(h,je),x(u,Ze);let f=a.rawserializationpipeline_serializeAll(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr);return Oo(f)}};Symbol.dispose&&(Zn.prototype[Symbol.dispose]=Zn.prototype.free);var Zt=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,dp.register(e,e.__wbg_ptr,e),e}static __unwrap(t){return t instanceof n?t.__destroy_into_raw():0}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,dp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawshape_free(t,0)}static ball(t){let e=a.rawshape_ball(t);return n.__wrap(e)}static capsule(t,e){let i=a.rawshape_capsule(t,e);return n.__wrap(i)}castRayAndGetNormal(t,e,i,r,s,o){x(t,B),x(e,qt),x(i,B),x(r,B);let l=a.rawshape_castRayAndGetNormal(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,o);return l===0?void 0:Jn.__wrap(l)}castRay(t,e,i,r,s,o){return x(t,B),x(e,qt),x(i,B),x(r,B),a.rawshape_castRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,o)}castShape(t,e,i,r,s,o,l,c,h,u){x(t,B),x(e,qt),x(i,B),x(r,n),x(s,B),x(o,qt),x(l,B);let f=a.rawshape_castShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr,c,h,u);return f===0?void 0:Kn.__wrap(f)}compoundFlags(){let t=a.rawshape_compoundFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}compoundLen(){let t=a.rawshape_compoundLen(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}compoundRotation(t){let e=a.rawshape_compoundRotation(this.__wbg_ptr,t);return e===0?void 0:qt.__wrap(e)}compoundShape(t){let e=a.rawshape_compoundShape(this.__wbg_ptr,t);return e===0?void 0:n.__wrap(e)}compoundTranslation(t){let e=a.rawshape_compoundTranslation(this.__wbg_ptr,t);return e===0?void 0:B.__wrap(e)}static compound(t,e,i,r){let s=w0(t,a.__wbindgen_export3),o=Ot,l=Re(e,a.__wbindgen_export3),c=Ot,h=Re(i,a.__wbindgen_export3),u=Ot,f=a.rawshape_compound(s,o,l,c,h,u,r);return n.__wrap(f)}static cone(t,e){let i=a.rawshape_cone(t,e);return n.__wrap(i)}contactShape(t,e,i,r,s,o){x(t,B),x(e,qt),x(i,n),x(r,B),x(s,qt);let l=a.rawshape_contactShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o);return l===0?void 0:vn.__wrap(l)}containsPoint(t,e,i){return x(t,B),x(e,qt),x(i,B),a.rawshape_containsPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr)!==0}static convexDecompositionWithParams(t,e,i,r){let s=Re(t,a.__wbindgen_export3),o=Ot,l=be(e,a.__wbindgen_export3),c=Ot;x(i,Mn);let h=a.rawshape_convexDecompositionWithParams(s,o,l,c,i.__wbg_ptr,r);return h===0?void 0:n.__wrap(h)}static convexDecomposition(t,e,i){let r=Re(t,a.__wbindgen_export3),s=Ot,o=be(e,a.__wbindgen_export3),l=Ot,c=a.rawshape_convexDecomposition(r,s,o,l,i);return c===0?void 0:n.__wrap(c)}static convexHull(t){let e=Re(t,a.__wbindgen_export3),i=Ot,r=a.rawshape_convexHull(e,i);return r===0?void 0:n.__wrap(r)}convexMeshData(){let t=a.rawshape_convexMeshData(this.__wbg_ptr);return t===0?void 0:wr.__wrap(t)}static convexMesh(t,e){let i=Re(t,a.__wbindgen_export3),r=Ot,s=be(e,a.__wbindgen_export3),o=Ot,l=a.rawshape_convexMesh(i,r,s,o);return l===0?void 0:n.__wrap(l)}static cuboid(t,e,i){let r=a.rawshape_cuboid(t,e,i);return n.__wrap(r)}static cylinder(t,e){let i=a.rawshape_cylinder(t,e);return n.__wrap(i)}halfExtents(){let t=a.rawshape_halfExtents(this.__wbg_ptr);return t===0?void 0:B.__wrap(t)}halfHeight(){let t=a.rawshape_halfHeight(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}halfspaceNormal(){let t=a.rawshape_halfspaceNormal(this.__wbg_ptr);return t===0?void 0:B.__wrap(t)}static halfspace(t){x(t,B);let e=a.rawshape_halfspace(t.__wbg_ptr);return n.__wrap(e)}heightFieldFlags(){let t=a.rawshape_heightFieldFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}heightfieldHeights(){try{let i=a.__wbindgen_add_to_stack_pointer(-16);a.rawshape_heightfieldHeights(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=sn(t,e).slice(),a.__wbindgen_export2(t,e*4,4)),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}heightfieldNCols(){let t=a.rawshape_heightfieldNCols(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}heightfieldNRows(){let t=a.rawshape_heightfieldNRows(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}heightfieldScale(){let t=a.rawshape_heightfieldScale(this.__wbg_ptr);return t===0?void 0:B.__wrap(t)}static heightfield(t,e,i,r,s){let o=Re(i,a.__wbindgen_export3),l=Ot;x(r,B);let c=a.rawshape_heightfield(t,e,o,l,r.__wbg_ptr,s);return n.__wrap(c)}indices(){try{let i=a.__wbindgen_add_to_stack_pointer(-16);a.rawshape_indices(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=Ue(t,e).slice(),a.__wbindgen_export2(t,e*4,4)),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}intersectsRay(t,e,i,r,s){return x(t,B),x(e,qt),x(i,B),x(r,B),a.rawshape_intersectsRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s)!==0}intersectsShape(t,e,i,r,s){return x(t,B),x(e,qt),x(i,n),x(r,B),x(s,qt),a.rawshape_intersectsShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr)!==0}polylineFlags(){let t=a.rawshape_polylineFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static polyline(t,e,i){let r=Re(t,a.__wbindgen_export3),s=Ot,o=be(e,a.__wbindgen_export3),l=Ot,c=a.rawshape_polyline(r,s,o,l,i);return n.__wrap(c)}projectPoint(t,e,i,r){x(t,B),x(e,qt),x(i,B);let s=a.rawshape_projectPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r);return Yn.__wrap(s)}radius(){let t=a.rawshape_radius(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static roundCone(t,e,i){let r=a.rawshape_roundCone(t,e,i);return n.__wrap(r)}static roundConvexHull(t,e){let i=Re(t,a.__wbindgen_export3),r=Ot,s=a.rawshape_roundConvexHull(i,r,e);return s===0?void 0:n.__wrap(s)}static roundConvexMesh(t,e,i){let r=Re(t,a.__wbindgen_export3),s=Ot,o=be(e,a.__wbindgen_export3),l=Ot,c=a.rawshape_roundConvexMesh(r,s,o,l,i);return c===0?void 0:n.__wrap(c)}static roundCuboid(t,e,i,r){let s=a.rawshape_roundCuboid(t,e,i,r);return n.__wrap(s)}static roundCylinder(t,e,i){let r=a.rawshape_roundCylinder(t,e,i);return n.__wrap(r)}roundRadius(){let t=a.rawshape_roundRadius(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static roundTriangle(t,e,i,r){x(t,B),x(e,B),x(i,B);let s=a.rawshape_roundTriangle(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r);return n.__wrap(s)}static segment(t,e){x(t,B),x(e,B);let i=a.rawshape_segment(t.__wbg_ptr,e.__wbg_ptr);return n.__wrap(i)}shapeType(){return a.rawshape_shapeType(this.__wbg_ptr)}triMeshFlags(){let t=a.rawshape_triMeshFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static triangle(t,e,i){x(t,B),x(e,B),x(i,B);let r=a.rawshape_triangle(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr);return n.__wrap(r)}static trimesh(t,e,i){let r=Re(t,a.__wbindgen_export3),s=Ot,o=be(e,a.__wbindgen_export3),l=Ot,c=a.rawshape_trimesh(r,s,o,l,i);return c===0?void 0:n.__wrap(c)}vertices(){try{let i=a.__wbindgen_add_to_stack_pointer(-16);a.rawshape_vertices(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=sn(t,e).slice(),a.__wbindgen_export2(t,e*4,4)),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}voxelData(){try{let i=a.__wbindgen_add_to_stack_pointer(-16);a.rawshape_voxelData(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=Ep(t,e).slice(),a.__wbindgen_export2(t,e*4,4)),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}voxelSize(){let t=a.rawshape_voxelSize(this.__wbg_ptr);return t===0?void 0:B.__wrap(t)}static voxelsFromPoints(t,e){x(t,B);let i=Re(e,a.__wbindgen_export3),r=Ot,s=a.rawshape_voxelsFromPoints(t.__wbg_ptr,i,r);return n.__wrap(s)}static voxels(t,e){x(t,B);let i=be(e,a.__wbindgen_export3),r=Ot,s=a.rawshape_voxels(t.__wbg_ptr,i,r);return n.__wrap(s)}};Symbol.dispose&&(Zt.prototype[Symbol.dispose]=Zt.prototype.free);var Kn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,fp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,fp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawshapecasthit_free(t,0)}getComponents(t){try{a.rawshapecasthit_getComponents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(Kn.prototype[Symbol.dispose]=Kn.prototype.free);var vn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,pp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,pp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawshapecontact_free(t,0)}getComponents(t){try{a.rawshapecontact_getComponents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(vn.prototype[Symbol.dispose]=vn.prototype.free);var Kt=Object.freeze({Ball:0,0:"Ball",Cuboid:1,1:"Cuboid",Capsule:2,2:"Capsule",Segment:3,3:"Segment",Polyline:4,4:"Polyline",Triangle:5,5:"Triangle",TriMesh:6,6:"TriMesh",HeightField:7,7:"HeightField",Compound:8,8:"Compound",ConvexPolyhedron:9,9:"ConvexPolyhedron",Cylinder:10,10:"Cylinder",Cone:11,11:"Cone",RoundCuboid:12,12:"RoundCuboid",RoundTriangle:13,13:"RoundTriangle",RoundCylinder:14,14:"RoundCylinder",RoundCone:15,15:"RoundCone",RoundConvexPolyhedron:16,16:"RoundConvexPolyhedron",HalfSpace:17,17:"HalfSpace",Voxels:18,18:"Voxels"}),$n=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,ru.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ru.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawsoftbodybuilder_free(t,0)}addEdges(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_addEdges(this.__wbg_ptr,e,i)}append(t){x(t,n),a.rawsoftbodybuilder_append(this.__wbg_ptr,t.__wbg_ptr)}cellEdges(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodybuilder_cellEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}static clothAnisotropic(t,e,i,r,s,o,l,c,h,u,f){x(t,B),x(e,B),x(i,B);let d=a.rawsoftbodybuilder_clothAnisotropic(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s,o,l,c,h,u,f);return n.__wrap(d)}static clothTube(t,e,i,r,s,o){x(t,B),x(e,B);let l=a.rawsoftbodybuilder_clothTube(t.__wbg_ptr,e.__wbg_ptr,i,r,s,o);return n.__wrap(l)}static cloth(t,e,i,r,s){x(t,B),x(e,B),x(i,B);let o=a.rawsoftbodybuilder_cloth(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s);return n.__wrap(o)}static cuboid(t,e,i,r,s){x(t,B),x(e,B);let o=a.rawsoftbodybuilder_cuboid(t.__wbg_ptr,e.__wbg_ptr,i,r,s);return n.__wrap(o)}material(){let t=a.rawsoftbodybuilder_material(this.__wbg_ptr);return gi.__wrap(t)}constructor(t){let e=Re(t,a.__wbindgen_export3),i=Ot,r=a.rawsoftbodybuilder_new(e,i);return this.__wbg_ptr=r,ru.register(this,this.__wbg_ptr,this),this}numParticles(){return a.rawsoftbodybuilder_numParticles(this.__wbg_ptr)>>>0}particlePositions(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodybuilder_particlePositions(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=sn(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}static rope(t,e,i){x(t,B),x(e,B);let r=a.rawsoftbodybuilder_rope(t.__wbg_ptr,e.__wbg_ptr,i);return n.__wrap(r)}setAdditionalPgsIterations(t){a.rawsoftbodybuilder_setAdditionalPgsIterations(this.__wbg_ptr,t)}setAdditionalSolverIterations(t){a.rawsoftbodybuilder_setAdditionalSolverIterations(this.__wbg_ptr,t)}setBendEdges(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setBendEdges(this.__wbg_ptr,e,i)}setCanSleep(t){a.rawsoftbodybuilder_setCanSleep(this.__wbg_ptr,t)}setCellModel(t){a.rawsoftbodybuilder_setCellModel(this.__wbg_ptr,t)}setCells(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setCells(this.__wbg_ptr,e,i)}setDihedrals(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setDihedrals(this.__wbg_ptr,e,i)}setDominanceGroup(t){a.rawsoftbodybuilder_setDominanceGroup(this.__wbg_ptr,t)}setEdgeSoftness(t,e,i){let r=be(t,a.__wbindgen_export3),s=Ot,o=Re(e,a.__wbindgen_export3),l=Ot,c=Re(i,a.__wbindgen_export3),h=Ot;a.rawsoftbodybuilder_setEdgeSoftness(this.__wbg_ptr,r,s,o,l,c,h)}setEdgeTearResistance(t,e){let i=be(t,a.__wbindgen_export3),r=Ot,s=Re(e,a.__wbindgen_export3),o=Ot;a.rawsoftbodybuilder_setEdgeTearResistance(this.__wbg_ptr,i,r,s,o)}setEdges(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setEdges(this.__wbg_ptr,e,i)}setGravityScale(t){a.rawsoftbodybuilder_setGravityScale(this.__wbg_ptr,t)}setLinearDamping(t){a.rawsoftbodybuilder_setLinearDamping(this.__wbg_ptr,t)}setMass(t){a.rawsoftbodybuilder_setMass(this.__wbg_ptr,t)}setMasses(t){let e=Re(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setMasses(this.__wbg_ptr,e,i)}setMaterial(t){x(t,gi),a.rawsoftbodybuilder_setMaterial(this.__wbg_ptr,t.__wbg_ptr)}setNoSurfaceCollider(){a.rawsoftbodybuilder_setNoSurfaceCollider(this.__wbg_ptr)}setOriented(t){a.rawsoftbodybuilder_setOriented(this.__wbg_ptr,t)}setParticleMass(t){a.rawsoftbodybuilder_setParticleMass(this.__wbg_ptr,t)}setParticleRadius(t){a.rawsoftbodybuilder_setParticleRadius(this.__wbg_ptr,t)}setPinnedParticles(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setPinnedParticles(this.__wbg_ptr,e,i)}setPositions(t){let e=Re(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setPositions(this.__wbg_ptr,e,i)}setSelfContacts(t){a.rawsoftbodybuilder_setSelfContacts(this.__wbg_ptr,t)}setShapeMatching(t){a.rawsoftbodybuilder_setShapeMatching(this.__wbg_ptr,t)}setSkinCollision(t){a.rawsoftbodybuilder_setSkinCollision(this.__wbg_ptr,t)}setSkin(t,e){let i=Re(t,a.__wbindgen_export3),r=Ot,s=be(e,a.__wbindgen_export3),o=Ot;a.rawsoftbodybuilder_setSkin(this.__wbg_ptr,i,r,s,o)}setSoftness(t,e){a.rawsoftbodybuilder_setSoftness(this.__wbg_ptr,t,e)}setSolver(t){a.rawsoftbodybuilder_setSolver(this.__wbg_ptr,t)}setSurfaceCollider(t,e,i,r,s,o,l,c,h,u,f,d){a.rawsoftbodybuilder_setSurfaceCollider(this.__wbg_ptr,t,e,i,r,s,o,l,c,h,u,f,d)}setSurface(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setSurface(this.__wbg_ptr,e,i)}setTensionOnly(){a.rawsoftbodybuilder_setTensionOnly(this.__wbg_ptr)}setVolumeFactor(t){a.rawsoftbodybuilder_setVolumeFactor(this.__wbg_ptr,t)}setVolumePreservation(t){a.rawsoftbodybuilder_setVolumePreservation(this.__wbg_ptr,t)}setWire(t){let e=be(t,a.__wbindgen_export3),i=Ot;a.rawsoftbodybuilder_setWire(this.__wbg_ptr,e,i)}static sphere(t,e,i){x(t,B);let r=a.rawsoftbodybuilder_sphere(t.__wbg_ptr,e,i);return n.__wrap(r)}surfaceDihedrals(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodybuilder_surfaceDihedrals(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}surfaceEdges(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodybuilder_surfaceEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}translated(t){x(t,B),a.rawsoftbodybuilder_translated(this.__wbg_ptr,t.__wbg_ptr)}static trimesh(t,e){let i=Re(t,a.__wbindgen_export3),r=Ot,s=be(e,a.__wbindgen_export3),o=Ot,l=a.rawsoftbodybuilder_trimesh(i,r,s,o);return l===0?void 0:n.__wrap(l)}static volumetric(t,e,i,r){let s=Re(t,a.__wbindgen_export3),o=Ot,l=be(e,a.__wbindgen_export3),c=Ot,h=a.rawsoftbodybuilder_volumetric(s,o,l,c,i,r);return h===0?void 0:n.__wrap(h)}};Symbol.dispose&&($n.prototype[Symbol.dispose]=$n.prototype.free);var yp=Object.freeze({Volume:0,0:"Volume",Corotational:1,1:"Corotational",NeoHookean:2,2:"NeoHookean"}),gi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,su.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,su.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawsoftbodymaterial_free(t,0)}get bendDampingRatio(){return a.rawsoftbodymaterial_bendDampingRatio(this.__wbg_ptr)}get bendFrequency(){return a.rawsoftbodymaterial_bendFrequency(this.__wbg_ptr)}get deformationDamping(){return a.rawsoftbodymaterial_deformationDamping(this.__wbg_ptr)}get edgeDampingRatio(){return a.rawsoftbodymaterial_edgeDampingRatio(this.__wbg_ptr)}get edgeFrequency(){return a.rawsoftbodymaterial_edgeFrequency(this.__wbg_ptr)}get edgePlasticCreep(){return a.rawsoftbodymaterial_edgePlasticCreep(this.__wbg_ptr)}get edgePlasticFlow(){return a.rawsoftbodymaterial_edgePlasticFlow(this.__wbg_ptr)}get edgePlasticMax(){return a.rawsoftbodymaterial_edgePlasticMax(this.__wbg_ptr)}get edgePlasticYield(){return a.rawsoftbodymaterial_edgePlasticYield(this.__wbg_ptr)}get elasticDampingRatio(){return a.rawsoftbodymaterial_elasticDampingRatio(this.__wbg_ptr)}get interiorStrength(){return a.rawsoftbodymaterial_interiorStrength(this.__wbg_ptr)}get maxTearsPerStep(){return a.rawsoftbodymaterial_maxTearsPerStep(this.__wbg_ptr)>>>0}get minPiece(){let t=a.rawsoftbodymaterial_minPiece(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}constructor(){let t=a.rawsoftbodymaterial_new();return this.__wbg_ptr=t,su.register(this,this.__wbg_ptr,this),this}get plasticCreep(){return a.rawsoftbodymaterial_plasticCreep(this.__wbg_ptr)}get plasticMax(){return a.rawsoftbodymaterial_plasticMax(this.__wbg_ptr)}get plasticYield(){return a.rawsoftbodymaterial_plasticYield(this.__wbg_ptr)}get poissonRatio(){return a.rawsoftbodymaterial_poissonRatio(this.__wbg_ptr)}set bendDampingRatio(t){a.rawsoftbodymaterial_set_bendDampingRatio(this.__wbg_ptr,t)}set bendFrequency(t){a.rawsoftbodymaterial_set_bendFrequency(this.__wbg_ptr,t)}set deformationDamping(t){a.rawsoftbodymaterial_set_deformationDamping(this.__wbg_ptr,t)}set edgeDampingRatio(t){a.rawsoftbodymaterial_set_edgeDampingRatio(this.__wbg_ptr,t)}set edgeFrequency(t){a.rawsoftbodymaterial_set_edgeFrequency(this.__wbg_ptr,t)}set edgePlasticCreep(t){a.rawsoftbodymaterial_set_edgePlasticCreep(this.__wbg_ptr,t)}set edgePlasticFlow(t){a.rawsoftbodymaterial_set_edgePlasticFlow(this.__wbg_ptr,t)}set edgePlasticMax(t){a.rawsoftbodymaterial_set_edgePlasticMax(this.__wbg_ptr,t)}set edgePlasticYield(t){a.rawsoftbodymaterial_set_edgePlasticYield(this.__wbg_ptr,t)}set elasticDampingRatio(t){a.rawsoftbodymaterial_set_elasticDampingRatio(this.__wbg_ptr,t)}set interiorStrength(t){a.rawsoftbodymaterial_set_interiorStrength(this.__wbg_ptr,t)}set maxTearsPerStep(t){a.rawsoftbodymaterial_set_maxTearsPerStep(this.__wbg_ptr,t)}set minPiece(t){a.rawsoftbodymaterial_set_minPiece(this.__wbg_ptr,Dt(t)?Number.MAX_SAFE_INTEGER:t>>>0)}set plasticCreep(t){a.rawsoftbodymaterial_set_plasticCreep(this.__wbg_ptr,t)}set plasticMax(t){a.rawsoftbodymaterial_set_plasticMax(this.__wbg_ptr,t)}set plasticYield(t){a.rawsoftbodymaterial_set_plasticYield(this.__wbg_ptr,t)}set poissonRatio(t){a.rawsoftbodymaterial_set_poissonRatio(this.__wbg_ptr,t)}set shapeMatchingDampingRatio(t){a.rawsoftbodymaterial_set_shapeMatchingDampingRatio(this.__wbg_ptr,t)}set shapeMatchingFrequency(t){a.rawsoftbodymaterial_set_shapeMatchingFrequency(this.__wbg_ptr,t)}set tearForce(t){a.rawsoftbodymaterial_set_tearForce(this.__wbg_ptr,Dt(t)?Number.MAX_SAFE_INTEGER:Math.fround(t))}set tearSmoothing(t){a.rawsoftbodymaterial_set_tearSmoothing(this.__wbg_ptr,t)}set tearStrain(t){a.rawsoftbodymaterial_set_tearStrain(this.__wbg_ptr,Dt(t)?Number.MAX_SAFE_INTEGER:Math.fround(t))}set volumeDampingRatio(t){a.rawsoftbodymaterial_set_volumeDampingRatio(this.__wbg_ptr,t)}set volumeFrequency(t){a.rawsoftbodymaterial_set_volumeFrequency(this.__wbg_ptr,t)}set youngModulus(t){a.rawsoftbodymaterial_set_youngModulus(this.__wbg_ptr,t)}get shapeMatchingDampingRatio(){return a.rawsoftbodymaterial_shapeMatchingDampingRatio(this.__wbg_ptr)}get shapeMatchingFrequency(){return a.rawsoftbodymaterial_shapeMatchingFrequency(this.__wbg_ptr)}get tearForce(){let t=a.rawsoftbodymaterial_tearForce(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}get tearSmoothing(){return a.rawsoftbodymaterial_tearSmoothing(this.__wbg_ptr)}get tearStrain(){let t=a.rawsoftbodymaterial_tearStrain(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}tears(){return a.rawsoftbodymaterial_tears(this.__wbg_ptr)!==0}static uniform(t,e){let i=a.rawsoftbodymaterial_uniform(t,e);return n.__wrap(i)}get volumeDampingRatio(){return a.rawsoftbodymaterial_volumeDampingRatio(this.__wbg_ptr)}get volumeFrequency(){return a.rawsoftbodymaterial_volumeFrequency(this.__wbg_ptr)}get youngModulus(){return a.rawsoftbodymaterial_youngModulus(this.__wbg_ptr)}};Symbol.dispose&&(gi.prototype[Symbol.dispose]=gi.prototype.free);var si=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,ou.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ou.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawsoftbodyset_free(t,0)}addCluster(t,e,i,r){let s=be(e,a.__wbindgen_export3),o=Ot;x(i,Qt),x(r,ae);let l=a.rawsoftbodyset_addCluster(this.__wbg_ptr,t,s,o,i.__wbg_ptr,r.__wbg_ptr);return l===Number.MAX_SAFE_INTEGER?void 0:l}contains(t){return a.rawsoftbodyset_contains(this.__wbg_ptr,t)!==0}cut(t,e,i,r,s,o,l){let c=Re(e,a.__wbindgen_export3),h=Ot;x(i,Je),x(r,Qt),x(s,ae),x(o,je),x(l,Ze);let u=a.rawsoftbodyset_cut(this.__wbg_ptr,t,c,h,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr);return u===0?void 0:Sn.__wrap(u)}forEachSoftBodyHandle(t){try{a.rawsoftbodyset_forEachSoftBodyHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}insert(t,e,i){return x(t,$n),x(e,Qt),x(i,ae),a.rawsoftbodyset_insert(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr)}len(){return a.rawsoftbodyset_len(this.__wbg_ptr)>>>0}constructor(){let t=a.rawsoftbodyset_new();return this.__wbg_ptr=t,ou.register(this,this.__wbg_ptr,this),this}removeCluster(t,e,i,r,s,o,l){return x(i,Je),x(r,Qt),x(s,ae),x(o,je),x(l,Ze),a.rawsoftbodyset_removeCluster(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr)!==0}remove(t,e,i,r,s,o){x(e,Je),x(i,Qt),x(r,ae),x(s,je),x(o,Ze),a.rawsoftbodyset_remove(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr)}sbAddForce(t,e,i){x(e,B),a.rawsoftbodyset_sbAddForce(this.__wbg_ptr,t,e.__wbg_ptr,i)}sbAddParticleForce(t,e,i,r){x(i,B),a.rawsoftbodyset_sbAddParticleForce(this.__wbg_ptr,t,e,i.__wbg_ptr,r)}sbApplyImpulseAtPoint(t,e,i,r,s){x(e,B),x(i,B),a.rawsoftbodyset_sbApplyImpulseAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s)}sbApplyImpulse(t,e,i){x(e,B),a.rawsoftbodyset_sbApplyImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i)}sbApplyParticleImpulse(t,e,i,r){x(i,B),a.rawsoftbodyset_sbApplyParticleImpulse(this.__wbg_ptr,t,e,i.__wbg_ptr,r)}sbApplyRadialImpulse(t,e,i,r,s){x(e,B),a.rawsoftbodyset_sbApplyRadialImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i,r,s)}sbAttachParticle(t,e,i,r){x(r,Qt),a.rawsoftbodyset_sbAttachParticle(this.__wbg_ptr,t,e,i,r.__wbg_ptr)}sbAttachmentBody(t,e){return a.rawsoftbodyset_sbAttachmentBody(this.__wbg_ptr,t,e)}sbAttachmentParticle(t,e){return a.rawsoftbodyset_sbAttachmentParticle(this.__wbg_ptr,t,e)>>>0}sbBoundary(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbBoundary(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Ue(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbCellModel(t){return a.rawsoftbodyset_sbCellModel(this.__wbg_ptr,t)}sbCellRestVolume(t,e){return a.rawsoftbodyset_sbCellRestVolume(this.__wbg_ptr,t,e)}sbCellStiffnessScale(t,e){return a.rawsoftbodyset_sbCellStiffnessScale(this.__wbg_ptr,t,e)}sbCellStress(t,e){return a.rawsoftbodyset_sbCellStress(this.__wbg_ptr,t,e)}sbCellTearResistance(t,e){return a.rawsoftbodyset_sbCellTearResistance(this.__wbg_ptr,t,e)}sbCells(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbCells(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Ue(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbCenterOfMass(t,e){try{a.rawsoftbodyset_sbCenterOfMass(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}sbClusterParticles(t,e){try{let o=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbClusterParticles(o,this.__wbg_ptr,t,e);var i=ht().getInt32(o+0,!0),r=ht().getInt32(o+4,!0),s=Ue(i,r).slice();return a.__wbindgen_export2(i,r*4,4),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbClusterProxy(t,e){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbClusterProxy(s,this.__wbg_ptr,t,e);var i=ht().getInt32(s+0,!0),r=ht().getFloat64(s+8,!0);return i===0?void 0:r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbClusterShapeMatchingEnabled(t,e){return a.rawsoftbodyset_sbClusterShapeMatchingEnabled(this.__wbg_ptr,t,e)!==0}sbDetachParticle(t,e){return a.rawsoftbodyset_sbDetachParticle(this.__wbg_ptr,t,e)!==0}sbDihedralRestAngle(t,e){return a.rawsoftbodyset_sbDihedralRestAngle(this.__wbg_ptr,t,e)}sbDihedrals(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbDihedrals(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Ue(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbEdgeImpulse(t,e){return a.rawsoftbodyset_sbEdgeImpulse(this.__wbg_ptr,t,e)}sbEdgeIsBend(t,e){return a.rawsoftbodyset_sbEdgeIsBend(this.__wbg_ptr,t,e)!==0}sbEdgePlasticStrain(t,e){return a.rawsoftbodyset_sbEdgePlasticStrain(this.__wbg_ptr,t,e)}sbEdgeRestLength(t,e){return a.rawsoftbodyset_sbEdgeRestLength(this.__wbg_ptr,t,e)}sbEdgeStress(t,e){return a.rawsoftbodyset_sbEdgeStress(this.__wbg_ptr,t,e)}sbEdgeTearResistance(t,e){return a.rawsoftbodyset_sbEdgeTearResistance(this.__wbg_ptr,t,e)}sbEdges(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbEdges(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Ue(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbEnableClusterShapeMatching(t,e,i){a.rawsoftbodyset_sbEnableClusterShapeMatching(this.__wbg_ptr,t,e,i)}sbEnableVolumePreservation(t,e){a.rawsoftbodyset_sbEnableVolumePreservation(this.__wbg_ptr,t,e)}sbGravityScale(t){return a.rawsoftbodyset_sbGravityScale(this.__wbg_ptr,t)}sbHasPendingTears(t){return a.rawsoftbodyset_sbHasPendingTears(this.__wbg_ptr,t)!==0}sbIsClusterLive(t,e){return a.rawsoftbodyset_sbIsClusterLive(this.__wbg_ptr,t,e)!==0}sbIsEnabled(t){return a.rawsoftbodyset_sbIsEnabled(this.__wbg_ptr,t)!==0}sbIsParticleDamaged(t,e){return a.rawsoftbodyset_sbIsParticleDamaged(this.__wbg_ptr,t,e)!==0}sbIsParticleOnSurface(t,e){return a.rawsoftbodyset_sbIsParticleOnSurface(this.__wbg_ptr,t,e)!==0}sbIsParticlePinned(t,e){return a.rawsoftbodyset_sbIsParticlePinned(this.__wbg_ptr,t,e)!==0}sbIsSleeping(t){return a.rawsoftbodyset_sbIsSleeping(this.__wbg_ptr,t)!==0}sbLinearDamping(t){return a.rawsoftbodyset_sbLinearDamping(this.__wbg_ptr,t)}sbMass(t){return a.rawsoftbodyset_sbMass(this.__wbg_ptr,t)}sbMaterial(t){let e=a.rawsoftbodyset_sbMaterial(this.__wbg_ptr,t);return gi.__wrap(e)}sbMeshCluster(t,e){let i=a.rawsoftbodyset_sbMeshCluster(this.__wbg_ptr,t,e);return i===Number.MAX_SAFE_INTEGER?void 0:i}sbMeshCollider(t,e){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbMeshCollider(s,this.__wbg_ptr,t,e);var i=ht().getInt32(s+0,!0),r=ht().getFloat64(s+8,!0);return i===0?void 0:r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbMeshCollisionEnabled(t,e){return a.rawsoftbodyset_sbMeshCollisionEnabled(this.__wbg_ptr,t,e)!==0}sbMeshIndices(t,e){try{let o=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbMeshIndices(o,this.__wbg_ptr,t,e);var i=ht().getInt32(o+0,!0),r=ht().getInt32(o+4,!0),s=Ue(i,r).slice();return a.__wbindgen_export2(i,r*4,4),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbMeshIsOriented(t,e){return a.rawsoftbodyset_sbMeshIsOriented(this.__wbg_ptr,t,e)!==0}sbMeshIsSkinned(t,e){return a.rawsoftbodyset_sbMeshIsSkinned(this.__wbg_ptr,t,e)!==0}sbMeshOfCollider(t,e){let i=a.rawsoftbodyset_sbMeshOfCollider(this.__wbg_ptr,t,e);return i===Number.MAX_SAFE_INTEGER?void 0:i}sbMeshVertices(t,e){try{let o=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbMeshVertices(o,this.__wbg_ptr,t,e);var i=ht().getInt32(o+0,!0),r=ht().getInt32(o+4,!0),s=sn(i,r).slice();return a.__wbindgen_export2(i,r*4,4),s}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbNumAttachments(t){return a.rawsoftbodyset_sbNumAttachments(this.__wbg_ptr,t)>>>0}sbNumCells(t){return a.rawsoftbodyset_sbNumCells(this.__wbg_ptr,t)>>>0}sbNumClusters(t){return a.rawsoftbodyset_sbNumClusters(this.__wbg_ptr,t)>>>0}sbNumDihedrals(t){return a.rawsoftbodyset_sbNumDihedrals(this.__wbg_ptr,t)>>>0}sbNumEdges(t){return a.rawsoftbodyset_sbNumEdges(this.__wbg_ptr,t)>>>0}sbNumMeshes(t){return a.rawsoftbodyset_sbNumMeshes(this.__wbg_ptr,t)>>>0}sbNumParticles(t){return a.rawsoftbodyset_sbNumParticles(this.__wbg_ptr,t)>>>0}sbOrigin(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbOrigin(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbParticleMass(t,e){return a.rawsoftbodyset_sbParticleMass(this.__wbg_ptr,t,e)}sbParticlePosition(t,e,i){try{a.rawsoftbodyset_sbParticlePosition(this.__wbg_ptr,t,e,ut(i))}finally{rt[lt++]=void 0}}sbParticlePositions(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbParticlePositions(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=sn(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbParticleRadius(t){return a.rawsoftbodyset_sbParticleRadius(this.__wbg_ptr,t)}sbParticleRestPosition(t,e,i){try{a.rawsoftbodyset_sbParticleRestPosition(this.__wbg_ptr,t,e,ut(i))}finally{rt[lt++]=void 0}}sbParticleVelocities(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbParticleVelocities(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=sn(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbParticleVelocity(t,e,i){try{a.rawsoftbodyset_sbParticleVelocity(this.__wbg_ptr,t,e,ut(i))}finally{rt[lt++]=void 0}}sbPieces(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodyset_sbPieces(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=_0(e,i).slice();return a.__wbindgen_export2(e,i*8,8),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}sbResetForces(t,e){a.rawsoftbodyset_sbResetForces(this.__wbg_ptr,t,e)}sbResetPlasticity(t){a.rawsoftbodyset_sbResetPlasticity(this.__wbg_ptr,t)}sbRestVolume(t){return a.rawsoftbodyset_sbRestVolume(this.__wbg_ptr,t)}sbRootBody(t){return a.rawsoftbodyset_sbRootBody(this.__wbg_ptr,t)}sbSetAdditionalPgsIterations(t,e){a.rawsoftbodyset_sbSetAdditionalPgsIterations(this.__wbg_ptr,t,e)}sbSetClusterEdgeSoftness(t,e,i,r){a.rawsoftbodyset_sbSetClusterEdgeSoftness(this.__wbg_ptr,t,e,Dt(i)?Number.MAX_SAFE_INTEGER:Math.fround(i),Dt(r)?Number.MAX_SAFE_INTEGER:Math.fround(r))}sbSetClusterKinematicTarget(t,e,i,r){x(i,B),x(r,qt),a.rawsoftbodyset_sbSetClusterKinematicTarget(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr)}sbSetClusterPinned(t,e,i){a.rawsoftbodyset_sbSetClusterPinned(this.__wbg_ptr,t,e,i)}sbSetClusterStiffnessScale(t,e,i){a.rawsoftbodyset_sbSetClusterStiffnessScale(this.__wbg_ptr,t,e,i)}sbSetClusterTearResistance(t,e,i){a.rawsoftbodyset_sbSetClusterTearResistance(this.__wbg_ptr,t,e,i)}sbSetEnabled(t,e){a.rawsoftbodyset_sbSetEnabled(this.__wbg_ptr,t,e)}sbSetMaterial(t,e){x(e,gi),a.rawsoftbodyset_sbSetMaterial(this.__wbg_ptr,t,e.__wbg_ptr)}sbSetParticleKinematicTarget(t,e,i){x(i,B),a.rawsoftbodyset_sbSetParticleKinematicTarget(this.__wbg_ptr,t,e,i.__wbg_ptr)}sbSetParticlePinned(t,e,i){a.rawsoftbodyset_sbSetParticlePinned(this.__wbg_ptr,t,e,i)}sbSetParticlePosition(t,e,i){x(i,B),a.rawsoftbodyset_sbSetParticlePosition(this.__wbg_ptr,t,e,i.__wbg_ptr)}sbSetParticleVelocity(t,e,i){x(i,B),a.rawsoftbodyset_sbSetParticleVelocity(this.__wbg_ptr,t,e,i.__wbg_ptr)}sbSetSolver(t,e){a.rawsoftbodyset_sbSetSolver(this.__wbg_ptr,t,e)}sbSetUserData(t,e){a.rawsoftbodyset_sbSetUserData(this.__wbg_ptr,t,e)}sbSetVolumeFactor(t,e){a.rawsoftbodyset_sbSetVolumeFactor(this.__wbg_ptr,t,e)}sbSolver(t){return a.rawsoftbodyset_sbSolver(this.__wbg_ptr,t)}sbTearCell(t,e){a.rawsoftbodyset_sbTearCell(this.__wbg_ptr,t,e)}sbTearEdge(t,e){a.rawsoftbodyset_sbTearEdge(this.__wbg_ptr,t,e)}sbTopologyVersion(t){return a.rawsoftbodyset_sbTopologyVersion(this.__wbg_ptr,t)>>>0}sbUserData(t){return a.rawsoftbodyset_sbUserData(this.__wbg_ptr,t)}sbVolumeFactor(t){return a.rawsoftbodyset_sbVolumeFactor(this.__wbg_ptr,t)}sbVolumePreservationEnabled(t){return a.rawsoftbodyset_sbVolumePreservationEnabled(this.__wbg_ptr,t)!==0}sbVolume(t){return a.rawsoftbodyset_sbVolume(this.__wbg_ptr,t)}sbWakeUp(t){a.rawsoftbodyset_sbWakeUp(this.__wbg_ptr,t)}tear(t,e,i,r,s,o,l,c){let h=be(e,a.__wbindgen_export3),u=Ot,f=be(i,a.__wbindgen_export3),d=Ot;x(r,Je),x(s,Qt),x(o,ae),x(l,je),x(c,Ze);let p=a.rawsoftbodyset_tear(this.__wbg_ptr,t,h,u,f,d,r.__wbg_ptr,s.__wbg_ptr,o.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr);return p===0?void 0:Sn.__wrap(p)}wakeUp(t,e,i){x(e,Qt),a.rawsoftbodyset_wakeUp(this.__wbg_ptr,t,e.__wbg_ptr,i)}};Symbol.dispose&&(si.prototype[Symbol.dispose]=si.prototype.free);var xp=Object.freeze({Constraints:0,0:"Constraints",Fem:1,1:"Fem"}),Sn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,_p.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,_p.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawsoftbodytearevent_free(t,0)}clusterSplitCluster(t){return a.rawsoftbodytearevent_clusterSplitCluster(this.__wbg_ptr,t)>>>0}clusterSplitKeepsProxy(t){return a.rawsoftbodytearevent_clusterSplitKeepsProxy(this.__wbg_ptr,t)!==0}clusterSplitProxy(t){return a.rawsoftbodytearevent_clusterSplitProxy(this.__wbg_ptr,t)}clusterSplitSoftBody(t){return a.rawsoftbodytearevent_clusterSplitSoftBody(this.__wbg_ptr,t)}clusterSplitSource(t){return a.rawsoftbodytearevent_clusterSplitSource(this.__wbg_ptr,t)>>>0}insertedParticles(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_insertedParticles(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}movedJointFrom(t){return a.rawsoftbodytearevent_movedJointFrom(this.__wbg_ptr,t)}movedJointTo(t){return a.rawsoftbodytearevent_movedJointTo(this.__wbg_ptr,t)}movedJoint(t){return a.rawsoftbodytearevent_movedJoint(this.__wbg_ptr,t)}numClusterSplits(){return a.rawsoftbodytearevent_numClusterSplits(this.__wbg_ptr)>>>0}numMovedJoints(){return a.rawsoftbodytearevent_numMovedJoints(this.__wbg_ptr)>>>0}numPieces(){return a.rawsoftbodytearevent_numPieces(this.__wbg_ptr)>>>0}particleDestinationBody(t){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_particleDestinationBody(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{a.__wbindgen_add_to_stack_pointer(16)}}particleDestinationIndex(t){let e=a.rawsoftbodytearevent_particleDestinationIndex(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}pieceClusters(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_pieceClusters(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Ue(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}pieceParticles(t){try{let s=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_pieceParticles(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Ue(e,i).slice();return a.__wbindgen_export2(e,i*4,4),r}finally{a.__wbindgen_add_to_stack_pointer(16)}}pieceSoftBody(t){return a.rawsoftbodytearevent_pieceSoftBody(this.__wbg_ptr,t)}removedEdges(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_removedEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}seeds(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_seeds(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}softBody(){return a.rawsoftbodytearevent_softBody(this.__wbg_ptr)}splitParticles(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_splitParticles(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}tornCells(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_tornCells(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}tornEdges(){try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.rawsoftbodytearevent_tornEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Ue(t,e).slice();return a.__wbindgen_export2(t,e*4,4),i}finally{a.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(Sn.prototype[Symbol.dispose]=Sn.prototype.free);var vp=Object.freeze({Both:0,0:"Both",Compression:1,1:"Compression",Tension:2,2:"Tension"}),Sp=Object.freeze({Direct:0,0:"Direct",DirectByPosition:1,1:"DirectByPosition",Skinned:2,2:"Skinned"}),Mp=Object.freeze({Keep:0,0:"Keep",StandDown:1,1:"StandDown",AlongNormal:2,2:"AlongNormal"}),Hi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,au.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,au.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawsoftrecoverysettings_free(t,0)}get authoredVelocityMargin(){return a.rawsoftrecoverysettings_authoredVelocityMargin(this.__wbg_ptr)!==0}get crossBodyDetection(){return a.rawsoftrecoverysettings_crossBodyDetection(this.__wbg_ptr)!==0}get crossBodyExpelGate(){return a.rawsoftrecoverysettings_crossBodyExpelGate(this.__wbg_ptr)!==0}get crossingRepulsionGuide(){return a.rawsoftrecoverysettings_crossingRepulsionGuide(this.__wbg_ptr)!==0}get crossingRepulsionSelfGuide(){return a.rawsoftrecoverysettings_crossingRepulsionSelfGuide(this.__wbg_ptr)!==0}get crossingRepulsion(){return a.rawsoftrecoverysettings_crossingRepulsion(this.__wbg_ptr)!==0}get detectionMotionGating(){return a.rawsoftrecoverysettings_detectionMotionGating(this.__wbg_ptr)!==0}get edgeSpeculation(){return a.rawsoftrecoverysettings_edgeSpeculation(this.__wbg_ptr)!==0}get edgeStandDown(){return a.rawsoftrecoverysettings_edgeStandDown(this.__wbg_ptr)!==0}get invertedCellDetection(){return a.rawsoftrecoverysettings_invertedCellDetection(this.__wbg_ptr)!==0}constructor(){let t=a.rawsoftrecoverysettings_new();return this.__wbg_ptr=t,au.register(this,this.__wbg_ptr,this),this}get overlapConstraintPace(){return a.rawsoftrecoverysettings_overlapConstraintPace(this.__wbg_ptr)}get overlapConstraints(){return a.rawsoftrecoverysettings_overlapConstraints(this.__wbg_ptr)!==0}get overlapEdgeStandDown(){return a.rawsoftrecoverysettings_overlapEdgeStandDown(this.__wbg_ptr)!==0}get overlapKeptDepth(){return a.rawsoftrecoverysettings_overlapKeptDepth(this.__wbg_ptr)}get overlapMultiVolume(){return a.rawsoftrecoverysettings_overlapMultiVolume(this.__wbg_ptr)!==0}get overlapNormalPush(){return a.rawsoftrecoverysettings_overlapNormalPush(this.__wbg_ptr)!==0}get overlapPatchConstraints(){return a.rawsoftrecoverysettings_overlapPatchConstraints(this.__wbg_ptr)}get overlapPatience(){return a.rawsoftrecoverysettings_overlapPatience(this.__wbg_ptr)>>>0}get overlapProgressMargin(){return a.rawsoftrecoverysettings_overlapProgressMargin(this.__wbg_ptr)}get overlapRigid(){return a.rawsoftrecoverysettings_overlapRigid(this.__wbg_ptr)!==0}get overlapSelfRegions(){return a.rawsoftrecoverysettings_overlapSelfRegions(this.__wbg_ptr)!==0}get overlapSkinVolume(){return a.rawsoftrecoverysettings_overlapSkinVolume(this.__wbg_ptr)!==0}get overlapSkipSelfTangled(){return a.rawsoftrecoverysettings_overlapSkipSelfTangled(this.__wbg_ptr)!==0}get overlapSplit(){return a.rawsoftrecoverysettings_overlapSplit(this.__wbg_ptr)>>>0}get recoveryPace(){return a.rawsoftrecoverysettings_recoveryPace(this.__wbg_ptr)}get selfCrossingDetection(){return a.rawsoftrecoverysettings_selfCrossingDetection(this.__wbg_ptr)!==0}get selfStandDown(){return a.rawsoftrecoverysettings_selfStandDown(this.__wbg_ptr)!==0}set authoredVelocityMargin(t){a.rawsoftrecoverysettings_set_authoredVelocityMargin(this.__wbg_ptr,t)}set crossBodyDetection(t){a.rawsoftrecoverysettings_set_crossBodyDetection(this.__wbg_ptr,t)}set crossBodyExpelGate(t){a.rawsoftrecoverysettings_set_crossBodyExpelGate(this.__wbg_ptr,t)}set crossingRepulsionGuide(t){a.rawsoftrecoverysettings_set_crossingRepulsionGuide(this.__wbg_ptr,t)}set crossingRepulsionSelfGuide(t){a.rawsoftrecoverysettings_set_crossingRepulsionSelfGuide(this.__wbg_ptr,t)}set crossingRepulsion(t){a.rawsoftrecoverysettings_set_crossingRepulsion(this.__wbg_ptr,t)}set detectionMotionGating(t){a.rawsoftrecoverysettings_set_detectionMotionGating(this.__wbg_ptr,t)}set edgeSpeculation(t){a.rawsoftrecoverysettings_set_edgeSpeculation(this.__wbg_ptr,t)}set edgeStandDown(t){a.rawsoftrecoverysettings_set_edgeStandDown(this.__wbg_ptr,t)}set invertedCellDetection(t){a.rawsoftrecoverysettings_set_invertedCellDetection(this.__wbg_ptr,t)}set overlapConstraintPace(t){a.rawsoftrecoverysettings_set_overlapConstraintPace(this.__wbg_ptr,t)}set overlapConstraints(t){a.rawsoftrecoverysettings_set_overlapConstraints(this.__wbg_ptr,t)}set overlapEdgeStandDown(t){a.rawsoftrecoverysettings_set_overlapEdgeStandDown(this.__wbg_ptr,t)}set overlapKeptDepth(t){a.rawsoftrecoverysettings_set_overlapKeptDepth(this.__wbg_ptr,t)}set overlapMultiVolume(t){a.rawsoftrecoverysettings_set_overlapMultiVolume(this.__wbg_ptr,t)}set overlapNormalPush(t){a.rawsoftrecoverysettings_set_overlapNormalPush(this.__wbg_ptr,t)}set overlapPatchConstraints(t){a.rawsoftrecoverysettings_set_overlapPatchConstraints(this.__wbg_ptr,t)}set overlapPatience(t){a.rawsoftrecoverysettings_set_overlapPatience(this.__wbg_ptr,t)}set overlapProgressMargin(t){a.rawsoftrecoverysettings_set_overlapProgressMargin(this.__wbg_ptr,t)}set overlapRigid(t){a.rawsoftrecoverysettings_set_overlapRigid(this.__wbg_ptr,t)}set overlapSelfRegions(t){a.rawsoftrecoverysettings_set_overlapSelfRegions(this.__wbg_ptr,t)}set overlapSkinVolume(t){a.rawsoftrecoverysettings_set_overlapSkinVolume(this.__wbg_ptr,t)}set overlapSkipSelfTangled(t){a.rawsoftrecoverysettings_set_overlapSkipSelfTangled(this.__wbg_ptr,t)}set overlapSplit(t){a.rawsoftrecoverysettings_set_overlapSplit(this.__wbg_ptr,t)}set recoveryPace(t){a.rawsoftrecoverysettings_set_recoveryPace(this.__wbg_ptr,t)}set selfCrossingDetection(t){a.rawsoftrecoverysettings_set_selfCrossingDetection(this.__wbg_ptr,t)}set selfStandDown(t){a.rawsoftrecoverysettings_set_selfStandDown(this.__wbg_ptr,t)}};Symbol.dispose&&(Hi.prototype[Symbol.dispose]=Hi.prototype.free);var Mn=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,mp.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawvhacdparameters_free(t,0)}get alpha(){return a.rawvhacdparameters_alpha(this.__wbg_ptr)}get beta(){return a.rawvhacdparameters_beta(this.__wbg_ptr)}get concavity(){return a.rawvhacdparameters_concavity(this.__wbg_ptr)}get convex_hull_approximation(){return a.rawvhacdparameters_convex_hull_approximation(this.__wbg_ptr)!==0}get convex_hull_downsampling(){return a.rawvhacdparameters_convex_hull_downsampling(this.__wbg_ptr)>>>0}get max_convex_hulls(){return a.rawvhacdparameters_max_convex_hulls(this.__wbg_ptr)>>>0}constructor(){let t=a.rawvhacdparameters_new();return this.__wbg_ptr=t,mp.register(this,this.__wbg_ptr,this),this}get plane_downsampling(){return a.rawvhacdparameters_plane_downsampling(this.__wbg_ptr)>>>0}get resolution(){return a.rawvhacdparameters_resolution(this.__wbg_ptr)>>>0}set alpha(t){a.rawvhacdparameters_set_alpha(this.__wbg_ptr,t)}set beta(t){a.rawvhacdparameters_set_beta(this.__wbg_ptr,t)}set concavity(t){a.rawvhacdparameters_set_concavity(this.__wbg_ptr,t)}set convex_hull_approximation(t){a.rawvhacdparameters_set_convex_hull_approximation(this.__wbg_ptr,t)}set convex_hull_downsampling(t){a.rawvhacdparameters_set_convex_hull_downsampling(this.__wbg_ptr,t)}set max_convex_hulls(t){a.rawvhacdparameters_set_max_convex_hulls(this.__wbg_ptr,t)}set plane_downsampling(t){a.rawvhacdparameters_set_plane_downsampling(this.__wbg_ptr,t)}set resolution(t){a.rawvhacdparameters_set_resolution(this.__wbg_ptr,t)}};Symbol.dispose&&(Mn.prototype[Symbol.dispose]=Mn.prototype.free);var B=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,lu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,lu.unregister(this),t}free(){let t=this.__destroy_into_raw();a.__wbg_rawvector_free(t,0)}constructor(t,e,i){let r=a.rawvector_new(t,e,i);return this.__wbg_ptr=r,lu.register(this,this.__wbg_ptr,this),this}set x(t){a.rawvector_set_x(this.__wbg_ptr,t)}set y(t){a.rawvector_set_y(this.__wbg_ptr,t)}set z(t){a.rawvector_set_z(this.__wbg_ptr,t)}get x(){return a.rawvector_x(this.__wbg_ptr)}xyz(){let t=a.rawvector_xyz(this.__wbg_ptr);return n.__wrap(t)}xzy(){let t=a.rawvector_xzy(this.__wbg_ptr);return n.__wrap(t)}get y(){return a.rawvector_y(this.__wbg_ptr)}yxz(){let t=a.rawvector_yxz(this.__wbg_ptr);return n.__wrap(t)}yzx(){let t=a.rawvector_yzx(this.__wbg_ptr);return n.__wrap(t)}get z(){return a.rawvector_z(this.__wbg_ptr)}static zero(){let t=a.rawvector_zero();return n.__wrap(t)}zxy(){let t=a.rawvector_zxy(this.__wbg_ptr);return n.__wrap(t)}zyx(){let t=a.rawvector_zyx(this.__wbg_ptr);return n.__wrap(t)}};Symbol.dispose&&(B.prototype[Symbol.dispose]=B.prototype.free);function hu(n){a.reserve_memory(n)}function uu(){let n,t;try{let r=a.__wbindgen_add_to_stack_pointer(-16);a.version(r);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);return n=e,t=i,Rp(e,i)}finally{a.__wbindgen_add_to_stack_pointer(16),a.__wbindgen_export2(n,t,1)}}function Oy(n){let t=de(n),e=typeof t=="boolean"?t:void 0;return Dt(e)?16777215:e?1:0}function zy(n){return typeof de(n)=="function"}function ky(n){return de(n)===void 0}function Gy(n,t){let e=de(t),i=typeof e=="number"?e:void 0;ht().setFloat64(n+8,Dt(i)?0:i,!0),ht().setInt32(n+0,!Dt(i),!0)}function Vy(n,t){throw new Error(Rp(n,t))}function Hy(n,t,e,i){let r=de(n).bind(de(t),de(e),de(i));return Ee(r)}function Wy(){return du(function(n,t,e,i){let r=de(n).call(de(t),de(e),de(i));return Ee(r)},arguments)}function Xy(){return du(function(n,t,e){let i=de(n).call(de(t),de(e));return Ee(i)},arguments)}function qy(){return du(function(n,t,e,i,r){let s=de(n).call(de(t),de(e),de(i),de(r));return Ee(s)},arguments)}function Yy(n){return de(n).length}function jy(n){return de(n).length}function Jy(n,t){let e=new Uint8Array(Ap(n,t));return Ee(e)}function Zy(n){let t=new Float32Array(n>>>0);return Ee(t)}function Ky(n){return de(n).now()}function $y(n){let t=de(n).performance;return Ee(t)}function Qy(n,t,e){Uint8Array.prototype.set.call(Ap(n,t),de(e))}function t0(n){let t=_r.__wrap(n);return Ee(t)}function e0(n){let t=jn.__wrap(n);return Ee(t)}function i0(n){return Zt.__unwrap(de(n))}function n0(n){let t=Sn.__wrap(n);return Ee(t)}function r0(n,t,e){de(n).set(sn(t,e))}function s0(n,t,e){de(n)[t>>>0]=e}function o0(){let n=typeof global>"u"?null:global;return Dt(n)?0:Ee(n)}function a0(){let n=typeof globalThis>"u"?null:globalThis;return Dt(n)?0:Ee(n)}function l0(){let n=typeof self>"u"?null:self;return Dt(n)?0:Ee(n)}function c0(){let n=typeof window>"u"?null:window;return Dt(n)?0:Ee(n)}function h0(n){return Ee(n)}function u0(n){let t=de(n);return Ee(t)}function d0(n){Oo(n)}var Jh=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawbroadphase_free(n,1)),Xf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawccdsolver_free(n,1)),qf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawcharactercollision_free(n,1)),Zh=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawcolliderset_free(n,1)),Yf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawcollidershapecasthit_free(n,1)),jf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawcontactforceevent_free(n,1)),Jf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawcontactmanifold_free(n,1)),Zf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawcontactpair_free(n,1)),Kf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawconvexmeshdata_free(n,1)),$f=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawdebugrenderpipeline_free(n,1)),Qf=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawdeserializedworld_free(n,1)),tp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawdynamicraycastvehiclecontroller_free(n,1)),ep=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_raweventqueue_free(n,1)),ip=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawgenericjoint_free(n,1)),Kh=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawimpulsejointset_free(n,1)),$h=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawintegrationparameters_free(n,1)),Qh=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawislandmanager_free(n,1)),np=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawkinematiccharactercontroller_free(n,1)),tu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawmultibodyjointset_free(n,1)),eu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawnarrowphase_free(n,1)),rp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawphysicspipeline_free(n,1)),sp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawpidcontroller_free(n,1)),op=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawpointcolliderprojection_free(n,1)),ap=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawpointprojection_free(n,1)),lp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawraycolliderhit_free(n,1)),cp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawraycolliderintersection_free(n,1)),hp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawrayintersection_free(n,1)),iu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawrigidbodyset_free(n,1)),nu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawrotation_free(n,1)),f0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawsdpmatrix3_free(n,1)),up=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawserializationpipeline_free(n,1)),dp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawshape_free(n,1)),fp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawshapecasthit_free(n,1)),pp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawshapecontact_free(n,1)),ru=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawsoftbodybuilder_free(n,1)),su=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawsoftbodymaterial_free(n,1)),ou=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawsoftbodyset_free(n,1)),_p=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawsoftbodytearevent_free(n,1)),au=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawsoftrecoverysettings_free(n,1)),mp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawvhacdparameters_free(n,1)),lu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>a.__wbg_rawvector_free(n,1));function Ee(n){Bo===rt.length&&rt.push(rt.length+1);let t=Bo;return Bo=rt[t],rt[t]=n,t}function x(n,t){if(!(n instanceof t))throw new Error(`expected instance of ${t.name}`)}function ut(n){if(lt==1)throw new Error("out of js stack");return rt[--lt]=n,lt}function p0(n){n<1028||(rt[n]=Bo,Bo=n)}function sn(n,t){return n=n>>>0,Tp().subarray(n/4,n/4+t)}function _0(n,t){return n=n>>>0,m0().subarray(n/8,n/8+t)}function Ep(n,t){return n=n>>>0,g0().subarray(n/4,n/4+t)}function Ue(n,t){return n=n>>>0,Cp().subarray(n/4,n/4+t)}function Ap(n,t){return n=n>>>0,Pp().subarray(n/1,n/1+t)}var us=null;function ht(){return(us===null||us.buffer.detached===!0||us.buffer.detached===void 0&&us.buffer!==a.memory.buffer)&&(us=new DataView(a.memory.buffer)),us}var Kl=null;function Tp(){return(Kl===null||Kl.byteLength===0)&&(Kl=new Float32Array(a.memory.buffer)),Kl}var $l=null;function m0(){return($l===null||$l.byteLength===0)&&($l=new Float64Array(a.memory.buffer)),$l}var Ql=null;function g0(){return(Ql===null||Ql.byteLength===0)&&(Ql=new Int32Array(a.memory.buffer)),Ql}function Rp(n,t){return y0(n>>>0,t)}var tc=null;function Cp(){return(tc===null||tc.byteLength===0)&&(tc=new Uint32Array(a.memory.buffer)),tc}var ec=null;function Pp(){return(ec===null||ec.byteLength===0)&&(ec=new Uint8Array(a.memory.buffer)),ec}function de(n){return rt[n]}function du(n,t){try{return n.apply(this,t)}catch(e){a.__wbindgen_export(Ee(e))}}var rt=new Array(1024).fill(void 0);rt.push(void 0,null,!0,!1);var Bo=rt.length;function Dt(n){return n==null}function be(n,t){let e=t(n.length*4,4)>>>0;return Cp().set(n,e/4),Ot=n.length,e}function Re(n,t){let e=t(n.length*4,4)>>>0;return Tp().set(n,e/4),Ot=n.length,e}function w0(n,t){let e=t(n.length*4,4)>>>0,i=ht();for(let r=0;r<n.length;r++)i.setUint32(e+4*r,Ee(n[r]),!0);return Ot=n.length,e}var lt=1024;function Oo(n){let t=de(n);return p0(n),t}var ic=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});ic.decode();var b0=2146435072,cu=0;function y0(n,t){return cu+=t,cu>=b0&&(ic=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),ic.decode(),cu=t),ic.decode(Pp().subarray(n,n+t))}var Ot=0,a;function fu(n){a=n}var O=new Float32Array(16),_u=class{constructor(t,e,i){this.x=t,this.y=e,this.z=i}},T=class n{static new(t,e,i){return new _u(t,e,i)}static intoRaw(t){return new B(t.x,t.y,t.z)}static zeros(){return n.new(0,0,0)}static fromBuffer(t,e){return t?(e??(e=n.zeros()),e.x=t[0],e.y=t[1],e.z=t[2],e):null}static fromRaw(t){if(!t)return null;let e=n.new(t.x,t.y,t.z);return t.free(),e}static copy(t,e){t.x=e.x,t.y=e.y,t.z=e.z}},nc=class{constructor(t,e,i,r){this.x=t,this.y=e,this.z=i,this.w=r}},Ft=class n{static identity(){return new nc(0,0,0,1)}static fromBuffer(t,e){return t?(e??(e=n.identity()),e.x=t[0],e.y=t[1],e.z=t[2],e.w=t[3],e):null}static fromRaw(t){if(!t)return null;let e=new nc(t.x,t.y,t.z,t.w);return t.free(),e}static intoRaw(t){return new qt(t.x,t.y,t.z,t.w)}static copy(t,e){t.x=e.x,t.y=e.y,t.z=e.z,t.w=e.w}},rc=class{get m11(){return this.elements[0]}get m12(){return this.elements[1]}get m21(){return this.m12}get m13(){return this.elements[2]}get m31(){return this.m13}get m22(){return this.elements[3]}get m23(){return this.elements[4]}get m32(){return this.m23}get m33(){return this.elements[5]}constructor(t){this.elements=t}},zo=class{static fromBuffer(t,e){return t?(e??(e=new rc(t)),e.elements[0]=t[0],e.elements[1]=t[1],e.elements[2]=t[2],e.elements[3]=t[3],e.elements[4]=t[4],e.elements[5]=t[5],e):null}static fromRaw(t){let e=new rc(t.elements());return t.free(),e}};var an;(function(n){n[n.Dynamic=0]="Dynamic",n[n.Fixed=1]="Fixed",n[n.KinematicPositionBased=2]="KinematicPositionBased",n[n.KinematicVelocityBased=3]="KinematicVelocityBased",n[n.SoftFrame=4]="SoftFrame"})(an||(an={}));var fs=class{constructor(t,e,i){this.rawSet=t,this.colliderSet=e,this.handle=i}finalizeDeserialization(t){this.colliderSet=t}isValid(){return this.rawSet.contains(this.handle)}lockTranslations(t,e){return this.rawSet.rbLockTranslations(this.handle,t,e)}lockRotations(t,e){return this.rawSet.rbLockRotations(this.handle,t,e)}setEnabledTranslations(t,e,i,r){return this.rawSet.rbSetEnabledTranslations(this.handle,t,e,i,r)}restrictTranslations(t,e,i,r){this.setEnabledTranslations(t,e,i,r)}setEnabledRotations(t,e,i,r){return this.rawSet.rbSetEnabledRotations(this.handle,t,e,i,r)}restrictRotations(t,e,i,r){this.setEnabledRotations(t,e,i,r)}dominanceGroup(){return this.rawSet.rbDominanceGroup(this.handle)}setDominanceGroup(t){this.rawSet.rbSetDominanceGroup(this.handle,t)}additionalSolverIterations(){return this.rawSet.rbAdditionalSolverIterations(this.handle)}additionalPgsIterations(){return this.rawSet.rbAdditionalPgsIterations(this.handle)}setAdditionalPgsIterations(t){this.rawSet.rbSetAdditionalPgsIterations(this.handle,t)}isSoftFrame(){return this.rawSet.rbIsSoftFrame(this.handle)}softBody(){let t=this.rawSet.rbSoftBody(this.handle);return t===void 0?null:t}softCluster(){let t=this.rawSet.rbSoftCluster(this.handle);return t===void 0?null:t}setAdditionalSolverIterations(t){this.rawSet.rbSetAdditionalSolverIterations(this.handle,t)}enableCcd(t){this.rawSet.rbEnableCcd(this.handle,t)}setSoftCcdPrediction(t){this.rawSet.rbSetSoftCcdPrediction(this.handle,t)}softCcdPrediction(){return this.rawSet.rbSoftCcdPrediction(this.handle)}translation(t){return this.rawSet.rbTranslation(this.handle,O),T.fromBuffer(O,t)}rotation(t){return this.rawSet.rbRotation(this.handle,O),Ft.fromBuffer(O,t)}nextTranslation(t){return this.rawSet.rbNextTranslation(this.handle,O),T.fromBuffer(O,t)}nextRotation(t){return this.rawSet.rbNextRotation(this.handle,O),Ft.fromBuffer(O,t)}setTranslation(t,e){this.rawSet.rbSetTranslation(this.handle,t.x,t.y,t.z,e)}setLinvel(t,e){let i=T.intoRaw(t);this.rawSet.rbSetLinvel(this.handle,i,e),i.free()}gravityScale(){return this.rawSet.rbGravityScale(this.handle)}setGravityScale(t,e){this.rawSet.rbSetGravityScale(this.handle,t,e)}setRotation(t,e){this.rawSet.rbSetRotation(this.handle,t.x,t.y,t.z,t.w,e)}setAngvel(t,e){let i=T.intoRaw(t);this.rawSet.rbSetAngvel(this.handle,i,e),i.free()}setNextKinematicTranslation(t){this.rawSet.rbSetNextKinematicTranslation(this.handle,t.x,t.y,t.z)}setNextKinematicRotation(t){this.rawSet.rbSetNextKinematicRotation(this.handle,t.x,t.y,t.z,t.w)}linvel(t){return this.rawSet.rbLinvel(this.handle,O),T.fromBuffer(O,t)}velocityAtPoint(t,e){let i=T.intoRaw(t);return this.rawSet.rbVelocityAtPoint(this.handle,i,O),i.free(),T.fromBuffer(O,e)}angvel(t){return this.rawSet.rbAngvel(this.handle,O),T.fromBuffer(O,t)}mass(){return this.rawSet.rbMass(this.handle)}effectiveInvMass(t){return this.rawSet.rbEffectiveInvMass(this.handle,O),T.fromBuffer(O,t)}invMass(){return this.rawSet.rbInvMass(this.handle)}localCom(t){return this.rawSet.rbLocalCom(this.handle,O),T.fromBuffer(O,t)}worldCom(t){return this.rawSet.rbWorldCom(this.handle,O),T.fromBuffer(O,t)}invPrincipalInertia(t){return this.rawSet.rbInvPrincipalInertia(this.handle,O),T.fromBuffer(O,t)}principalInertia(t){return this.rawSet.rbPrincipalInertia(this.handle,O),T.fromBuffer(O,t)}principalInertiaLocalFrame(t){return this.rawSet.rbPrincipalInertiaLocalFrame(this.handle,O),Ft.fromBuffer(O,t)}effectiveWorldInvInertia(t){return this.rawSet.rbEffectiveWorldInvInertia(this.handle,O),zo.fromBuffer(O,t)}effectiveAngularInertia(t){return this.rawSet.rbEffectiveAngularInertia(this.handle,O),zo.fromBuffer(O,t)}sleep(){this.rawSet.rbSleep(this.handle)}wakeUp(){this.rawSet.rbWakeUp(this.handle)}isCcdEnabled(){return this.rawSet.rbIsCcdEnabled(this.handle)}numColliders(){return this.rawSet.rbNumColliders(this.handle)}collider(t){return this.colliderSet.get(this.rawSet.rbCollider(this.handle,t))}setEnabled(t){this.rawSet.rbSetEnabled(this.handle,t)}isEnabled(){return this.rawSet.rbIsEnabled(this.handle)}bodyType(){return this.rawSet.rbBodyType(this.handle)}setBodyType(t,e){return this.rawSet.rbSetBodyType(this.handle,t,e)}isSleeping(){return this.rawSet.rbIsSleeping(this.handle)}isMoving(){return this.rawSet.rbIsMoving(this.handle)}isFixed(){return this.rawSet.rbIsFixed(this.handle)}isKinematic(){return this.rawSet.rbIsKinematic(this.handle)}isDynamic(){return this.rawSet.rbIsDynamic(this.handle)}linearDamping(){return this.rawSet.rbLinearDamping(this.handle)}angularDamping(){return this.rawSet.rbAngularDamping(this.handle)}setLinearDamping(t){this.rawSet.rbSetLinearDamping(this.handle,t)}recomputeMassPropertiesFromColliders(){this.rawSet.rbRecomputeMassPropertiesFromColliders(this.handle,this.colliderSet.raw)}setAdditionalMass(t,e){this.rawSet.rbSetAdditionalMass(this.handle,t,e)}setAdditionalMassProperties(t,e,i,r,s){let o=T.intoRaw(e),l=T.intoRaw(i),c=Ft.intoRaw(r);this.rawSet.rbSetAdditionalMassProperties(this.handle,t,o,l,c,s),o.free(),l.free(),c.free()}setAngularDamping(t){this.rawSet.rbSetAngularDamping(this.handle,t)}resetForces(t){this.rawSet.rbResetForces(this.handle,t)}resetTorques(t){this.rawSet.rbResetTorques(this.handle,t)}addForce(t,e){let i=T.intoRaw(t);this.rawSet.rbAddForce(this.handle,i,e),i.free()}applyImpulse(t,e){let i=T.intoRaw(t);this.rawSet.rbApplyImpulse(this.handle,i,e),i.free()}addTorque(t,e){let i=T.intoRaw(t);this.rawSet.rbAddTorque(this.handle,i,e),i.free()}applyTorqueImpulse(t,e){let i=T.intoRaw(t);this.rawSet.rbApplyTorqueImpulse(this.handle,i,e),i.free()}addForceAtPoint(t,e,i){let r=T.intoRaw(t),s=T.intoRaw(e);this.rawSet.rbAddForceAtPoint(this.handle,r,s,i),r.free(),s.free()}applyImpulseAtPoint(t,e,i){let r=T.intoRaw(t),s=T.intoRaw(e);this.rawSet.rbApplyImpulseAtPoint(this.handle,r,s,i),r.free(),s.free()}userForce(t){return this.rawSet.rbUserForce(this.handle,O),T.fromBuffer(O,t)}userTorque(t){return this.rawSet.rbUserTorque(this.handle,O),T.fromBuffer(O,t)}},sc=class n{constructor(t){this.enabled=!0,this.status=t,this.translation=T.zeros(),this.rotation=Ft.identity(),this.gravityScale=1,this.linvel=T.zeros(),this.mass=0,this.massOnly=!1,this.centerOfMass=T.zeros(),this.translationsEnabledX=!0,this.translationsEnabledY=!0,this.angvel=T.zeros(),this.principalAngularInertia=T.zeros(),this.angularInertiaLocalFrame=Ft.identity(),this.translationsEnabledZ=!0,this.rotationsEnabledX=!0,this.rotationsEnabledY=!0,this.rotationsEnabledZ=!0,this.linearDamping=0,this.angularDamping=0,this.canSleep=!0,this.sleeping=!1,this.ccdEnabled=!1,this.softCcdPrediction=0,this.dominanceGroup=0,this.additionalSolverIterations=0,this.additionalPgsIterations=0}static dynamic(){return new n(an.Dynamic)}static kinematicPositionBased(){return new n(an.KinematicPositionBased)}static kinematicVelocityBased(){return new n(an.KinematicVelocityBased)}static fixed(){return new n(an.Fixed)}static newDynamic(){return new n(an.Dynamic)}static newKinematicPositionBased(){return new n(an.KinematicPositionBased)}static newKinematicVelocityBased(){return new n(an.KinematicVelocityBased)}static newStatic(){return new n(an.Fixed)}setDominanceGroup(t){return this.dominanceGroup=t,this}setAdditionalSolverIterations(t){return this.additionalSolverIterations=t,this}setAdditionalPgsIterations(t){return this.additionalPgsIterations=t,this}setEnabled(t){return this.enabled=t,this}setTranslation(t,e,i){if(typeof t!="number"||typeof e!="number"||typeof i!="number")throw TypeError("The translation components must be numbers.");return this.translation={x:t,y:e,z:i},this}setRotation(t){return Ft.copy(this.rotation,t),this}setGravityScale(t){return this.gravityScale=t,this}setAdditionalMass(t){return this.mass=t,this.massOnly=!0,this}setLinvel(t,e,i){if(typeof t!="number"||typeof e!="number"||typeof i!="number")throw TypeError("The linvel components must be numbers.");return this.linvel={x:t,y:e,z:i},this}setAngvel(t){return T.copy(this.angvel,t),this}setAdditionalMassProperties(t,e,i,r){return this.mass=t,T.copy(this.centerOfMass,e),T.copy(this.principalAngularInertia,i),Ft.copy(this.angularInertiaLocalFrame,r),this.massOnly=!1,this}enabledTranslations(t,e,i){return this.translationsEnabledX=t,this.translationsEnabledY=e,this.translationsEnabledZ=i,this}restrictTranslations(t,e,i){return this.enabledTranslations(t,e,i)}lockTranslations(){return this.enabledTranslations(!1,!1,!1)}enabledRotations(t,e,i){return this.rotationsEnabledX=t,this.rotationsEnabledY=e,this.rotationsEnabledZ=i,this}restrictRotations(t,e,i){return this.enabledRotations(t,e,i)}lockRotations(){return this.restrictRotations(!1,!1,!1)}setLinearDamping(t){return this.linearDamping=t,this}setAngularDamping(t){return this.angularDamping=t,this}setCanSleep(t){return this.canSleep=t,this}setSleeping(t){return this.sleeping=t,this}setCcdEnabled(t){return this.ccdEnabled=t,this}setSoftCcdPrediction(t){return this.softCcdPrediction=t,this}setUserData(t){return this.userData=t,this}};var Di=class{constructor(){this.fconv=new Float64Array(1),this.uconv=new Uint32Array(this.fconv.buffer),this.data=new Array,this.size=0}set(t,e){let i=this.index(t);for(;this.data.length<=i;)this.data.push(null);this.data[i]==null&&(this.size+=1),this.data[i]=e}len(){return this.size}delete(t){let e=this.index(t);e<this.data.length&&(this.data[e]!=null&&(this.size-=1),this.data[e]=null)}clear(){this.data=new Array}get(t){let e=this.index(t);return e<this.data.length?this.data[e]:null}forEach(t){for(let e of this.data)e!=null&&t(e)}getAll(){return this.data.filter(t=>t!=null)}index(t){return this.fconv[0]=t,this.uconv[0]}};var oc=class{free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}constructor(t){this.raw=t||new Qt,this.map=new Di,t&&t.forEachRigidBodyHandle(e=>{this.map.set(e,new fs(t,null,e))})}finalizeDeserialization(t){this.map.forEach(e=>e.finalizeDeserialization(t))}createRigidBody(t,e){let i=T.intoRaw(e.translation),r=Ft.intoRaw(e.rotation),s=T.intoRaw(e.linvel),o=T.intoRaw(e.centerOfMass),l=T.intoRaw(e.angvel),c=T.intoRaw(e.principalAngularInertia),h=Ft.intoRaw(e.angularInertiaLocalFrame),u=this.raw.createRigidBody(e.enabled,i,r,e.gravityScale,e.mass,e.massOnly,o,s,l,c,h,e.translationsEnabledX,e.translationsEnabledY,e.translationsEnabledZ,e.rotationsEnabledX,e.rotationsEnabledY,e.rotationsEnabledZ,e.linearDamping,e.angularDamping,e.status,e.canSleep,e.sleeping,e.softCcdPrediction,e.ccdEnabled,e.dominanceGroup,e.additionalSolverIterations,e.additionalPgsIterations);i.free(),r.free(),s.free(),o.free(),l.free(),c.free(),h.free();let f=new fs(this.raw,t,u);return f.userData=e.userData,this.map.set(u,f),f}remove(t,e,i,r,s,o){for(let l=0;l<this.raw.rbNumColliders(t);l+=1)i.unmap(this.raw.rbCollider(t,l));s.forEachJointHandleAttachedToRigidBody(t,l=>s.unmap(l)),o.forEachJointHandleAttachedToRigidBody(t,l=>o.unmap(l)),this.raw.remove(t,e.raw,i.raw,r.raw,s.raw,o.raw),this.map.delete(t),i.unmapRemovedColliders()}mapNewBodies(t){this.raw.forEachRigidBodyHandle(e=>{this.map.get(e)||this.map.set(e,new fs(this.raw,t,e))})}unmapRemovedBodies(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}forEachActiveRigidBody(t,e){t.forEachActiveRigidBodyHandle(i=>{e(this.get(i))})}getAll(){return this.map.getAll()}};var xr;(function(n){n[n.Vertex=0]="Vertex",n[n.Edge=1]="Edge",n[n.Face=2]="Face",n[n.Unknown=3]="Unknown"})(xr||(xr={}));var ps=class n{constructor(t,e,i,r){this.featureType=xr.Unknown,this.featureId=void 0,this.timeOfImpact=t,this.normal=e,r!==void 0&&(this.featureId=r),i!==void 0&&(this.featureType=i)}static fromBuffer(t,e){return t?(t.normal(O),e??(e=new n(0,T.zeros())),e.timeOfImpact=t.time_of_impact(),e.normal=T.fromBuffer(O,e.normal),e.featureType=t.featureType(),e.featureId=t.featureId(),t.free(),e):null}},ko=class n{constructor(t,e,i,r,s){this.featureType=xr.Unknown,this.featureId=void 0,this.collider=t,this.timeOfImpact=e,this.normal=i,s!==void 0&&(this.featureId=s),r!==void 0&&(this.featureType=r)}static fromBuffer(t,e,i){return e?(e.normal(O),i??(i=new n(null,0,T.zeros())),i.collider=t.get(e.colliderHandle()),i.timeOfImpact=e.time_of_impact(),i.normal=T.fromBuffer(O,i.normal),i.featureType=e.featureType(),i.featureId=e.featureId(),e.free(),i):null}},ac=class n{constructor(t,e){this.collider=t,this.timeOfImpact=e}static fromRaw(t,e){if(!e)return null;let i=new n(t.get(e.colliderHandle()),e.timeOfImpact());return e.free(),i}};var _s=class n{constructor(t,e){this.point=t,this.isInside=e}static fromBuffer(t,e){return t?(t.point(O),e??(e=new n(T.zeros(),!1)),e.point=T.fromBuffer(O,e.point),e.isInside=t.isInside(),t.free(),e):null}},Go=class n{constructor(t,e,i,r,s){this.featureType=xr.Unknown,this.featureId=void 0,this.collider=t,this.point=e,this.isInside=i,s!==void 0&&(this.featureId=s),r!==void 0&&(this.featureType=r)}static fromBuffer(t,e,i){return e?(e.point(O),i??(i=new n(null,T.zeros(),!1)),i.collider=t.get(e.colliderHandle()),i.point=T.fromBuffer(O,i.point),i.isInside=e.isInside(),i.featureType=e.featureType(),i.featureId=e.featureId(),e.free(),i):null}};var vr=class n{constructor(t,e,i,r,s){this.time_of_impact=t,this.witness1=e,this.witness2=i,this.normal1=r,this.normal2=s}static fromBuffer(t,e,i){return e?(i??(i=new n(0,T.zeros(),T.zeros(),T.zeros(),T.zeros())),i.time_of_impact=e[0],i.witness1.x=e[1],i.witness1.y=e[2],i.witness1.z=e[3],i.witness2.x=e[4],i.witness2.y=e[5],i.witness2.z=e[6],i.normal1.x=e[7],i.normal1.y=e[8],i.normal1.z=e[9],i.normal2.x=e[10],i.normal2.y=e[11],i.normal2.z=e[12],i):null}},ms=class n extends vr{constructor(t,e,i,r,s,o){super(e,i,r,s,o),this.collider=t}static fromBuffer(t,e,i){return e?(i??(i=new n(null,0,T.zeros(),T.zeros(),T.zeros(),T.zeros())),i.collider=t,i.time_of_impact=e[0],i.witness1.x=e[1],i.witness1.y=e[2],i.witness1.z=e[3],i.witness2.x=e[4],i.witness2.y=e[5],i.witness2.z=e[6],i.normal1.x=e[7],i.normal1.y=e[8],i.normal1.z=e[9],i.normal2.x=e[10],i.normal2.y=e[11],i.normal2.z=e[12],i):null}};var lc=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t){this.raw=t||new mi}castRay(t,e,i,r,s,o,l,c,h,u,f){let d=T.intoRaw(r.origin),p=T.intoRaw(r.dir),g=ac.fromRaw(i,this.raw.castRay(t.raw,e.raw,i.raw,d,p,s,o,l,c,h,u,f));return d.free(),p.free(),g}castRayAndGetNormal(t,e,i,r,s,o,l,c,h,u,f,d){let p=T.intoRaw(r.origin),g=T.intoRaw(r.dir),v=ko.fromBuffer(i,this.raw.castRayAndGetNormal(t.raw,e.raw,i.raw,p,g,s,o,l,c,h,u,f),d);return p.free(),g.free(),v}intersectionsWithRay(t,e,i,r,s,o,l,c,h,u,f,d){let p=T.intoRaw(r.origin),g=T.intoRaw(r.dir),v=_=>l(ko.fromBuffer(i,_));this.raw.intersectionsWithRay(t.raw,e.raw,i.raw,p,g,s,o,v,c,h,u,f,d),p.free(),g.free()}intersectionWithShape(t,e,i,r,s,o,l,c,h,u,f){let d=T.intoRaw(r),p=Ft.intoRaw(s),g=o.intoRaw(),v=this.raw.intersectionWithShape(t.raw,e.raw,i.raw,d,p,g,l,c,h,u,f);return d.free(),p.free(),g.free(),v}projectPoint(t,e,i,r,s,o,l,c,h,u,f){let d=T.intoRaw(r),p=Go.fromBuffer(i,this.raw.projectPoint(t.raw,e.raw,i.raw,d,s,o,l,c,h,u),f);return d.free(),p}projectPointAndGetFeature(t,e,i,r,s,o,l,c,h,u){let f=T.intoRaw(r),d=Go.fromBuffer(i,this.raw.projectPointAndGetFeature(t.raw,e.raw,i.raw,f,s,o,l,c,h),u);return f.free(),d}intersectionsWithPoint(t,e,i,r,s,o,l,c,h,u){let f=T.intoRaw(r);this.raw.intersectionsWithPoint(t.raw,e.raw,i.raw,f,s,o,l,c,h,u),f.free()}castShape(t,e,i,r,s,o,l,c,h,u,f,d,p,g,v,_){let m=T.intoRaw(r),S=Ft.intoRaw(s),P=T.intoRaw(o),A=l.intoRaw(),C=this.raw.castShape(t.raw,e.raw,i.raw,m,S,P,A,c,h,u,f,d,p,g,v),R=null;if(C){let w=C.colliderHandle();C.getComponents(O),R=ms.fromBuffer(i.get(w),O,_),C.free()}return m.free(),S.free(),P.free(),A.free(),R}intersectionsWithShape(t,e,i,r,s,o,l,c,h,u,f,d){let p=T.intoRaw(r),g=Ft.intoRaw(s),v=o.intoRaw();this.raw.intersectionsWithShape(t.raw,e.raw,i.raw,p,g,v,l,c,h,u,f,d),p.free(),g.free(),v.free()}collidersWithAabbIntersectingAabb(t,e,i,r,s,o){let l=T.intoRaw(r),c=T.intoRaw(s);this.raw.collidersWithAabbIntersectingAabb(t.raw,e.raw,i.raw,l,c,o),l.free(),c.free()}};var cc=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t){this.raw=t||new ye,this.tempManifold=new mu(null)}contactPairsWith(t,e){this.raw.contact_pairs_with(t,e)}intersectionPairsWith(t,e){this.raw.intersection_pairs_with(t,e)}contactPair(t,e,i,r){let s=this.raw.contact_pair(t,e);if(s){let o=s.collider1()!=t,l;for(l=0;l<s.numContactManifolds();++l)this.tempManifold.bodies=i,this.tempManifold.raw=s.contactManifold(l),this.tempManifold.raw&&r(this.tempManifold,o),this.tempManifold.free();s.free()}}intersectionPair(t,e){return this.raw.intersection_pair(t,e)}},mu=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t,e){this.raw=t,this.bodies=e}normal(t){return this.raw.normal(O),T.fromBuffer(O,t)}localNormal1(t){return this.raw.local_n1(O),T.fromBuffer(O,t)}localNormal2(t){return this.raw.local_n2(O),T.fromBuffer(O,t)}subshape1(){return this.raw.subshape1()}subshape2(){return this.raw.subshape2()}numContacts(){return this.raw.num_contacts()}localContactPoint1(t,e){return this.raw.contact_local_p1(t,O)?T.fromBuffer(O,e):null}localContactPoint2(t,e){return this.raw.contact_local_p2(t,O)?T.fromBuffer(O,e):null}contactDist(t){return this.raw.contact_dist(t)}contactFid1(t){return this.raw.contact_fid1(t)}contactFid2(t){return this.raw.contact_fid2(t)}contactImpulse(t){return this.raw.contact_impulse(t)}contactTangentImpulseX(t){return this.raw.contact_tangent_impulse_x(t)}contactTangentImpulseY(t){return this.raw.contact_tangent_impulse_y(t)}numSolverContacts(){return this.raw.num_solver_contacts()}solverContactPoint(t,e){return this.raw.solver_contact_point(this.bodies.raw,t,O)?T.fromBuffer(O,e):null}solverContactDist(t){return this.raw.solver_contact_dist(t)}friction(){return this.raw.friction()}restitution(){return this.raw.restitution()}solverContactTangentVelocity(t,e){return this.raw.solver_contact_tangent_velocity(t,O),T.fromBuffer(O,e)}};var Sr=class n{constructor(t,e,i,r,s){this.distance=t,this.point1=e,this.point2=i,this.normal1=r,this.normal2=s}static fromBuffer(t,e){return t?(t.getComponents(O),t.free(),e??(e=new n(0,T.zeros(),T.zeros(),T.zeros(),T.zeros())),e.distance=O[0],e.point1.x=O[1],e.point1.y=O[2],e.point1.z=O[3],e.point2.x=O[4],e.point2.y=O[5],e.point2.z=O[6],e.normal1.x=O[7],e.normal1.y=O[8],e.normal1.z=O[9],e.normal2.x=O[10],e.normal2.y=O[11],e.normal2.z=O[12],e):null}};var xe=class{static fromRaw(t,e){let i=t.coShapeType(e);if(i===Kt.Compound)return As.fromRawShape(t.coShape(e));let r,s,o,l,c,h;switch(i){case Kt.Ball:return new gs(t.coRadius(e));case Kt.Cuboid:return t.coHalfExtents(e,O),new ws(O[0],O[1],O[2]);case Kt.RoundCuboid:return r=t.coRoundRadius(e),t.coHalfExtents(e,O),new bs(O[0],O[1],O[2],r);case Kt.Capsule:return l=t.coHalfHeight(e),c=t.coRadius(e),new ys(l,c);case Kt.Segment:return s=t.coVertices(e),new xs(T.new(s[0],s[1],s[2]),T.new(s[3],s[4],s[5]));case Kt.Polyline:return s=t.coVertices(e),o=t.coIndices(e),new Ms(s,o,t.coPolylineFlags(e));case Kt.Triangle:return s=t.coVertices(e),new vs(T.new(s[0],s[1],s[2]),T.new(s[3],s[4],s[5]),T.new(s[6],s[7],s[8]));case Kt.RoundTriangle:return s=t.coVertices(e),r=t.coRoundRadius(e),new Ss(T.new(s[0],s[1],s[2]),T.new(s[3],s[4],s[5]),T.new(s[6],s[7],s[8]),r);case Kt.HalfSpace:return t.coHalfspaceNormal(e,O),h=T.fromBuffer(O),new hc(h);case Kt.Voxels:let u=t.coVoxelData(e),f=t.coVoxelSize(e);return new Es(u,f);case Kt.TriMesh:s=t.coVertices(e),o=t.coIndices(e);let d=t.coTriMeshFlags(e);return new Ts(s,o,d);case Kt.HeightField:let p=t.coHeightfieldHeights(e);t.coHeightfieldScale(e,O);let g={x:O[0],y:O[1],z:O[2]},v=t.coHeightfieldNRows(e),_=t.coHeightfieldNCols(e),m=t.coHeightFieldFlags(e);return new Rs(v,_,p,g,m);case Kt.ConvexPolyhedron:return s=t.coVertices(e),o=t.coIndices(e),new Mr(s,o);case Kt.RoundConvexPolyhedron:return s=t.coVertices(e),o=t.coIndices(e),r=t.coRoundRadius(e),new Er(s,o,r);case Kt.Cylinder:return l=t.coHalfHeight(e),c=t.coRadius(e),new Cs(l,c);case Kt.RoundCylinder:return l=t.coHalfHeight(e),c=t.coRadius(e),r=t.coRoundRadius(e),new Ps(l,c,r);case Kt.Cone:return l=t.coHalfHeight(e),c=t.coRadius(e),new Is(l,c);case Kt.RoundCone:return l=t.coHalfHeight(e),c=t.coRadius(e),r=t.coRoundRadius(e),new Ds(l,c,r);default:throw new Error("unknown shape type: "+i)}}static fromRawShape(t){if(!t)return null;let e,i,r,s,o,l,c,h=t.shapeType();try{switch(h){case Kt.Ball:return new gs(t.radius());case Kt.Cuboid:return e=T.fromRaw(t.halfExtents()),new ws(e.x,e.y,e.z);case Kt.RoundCuboid:return e=T.fromRaw(t.halfExtents()),i=t.roundRadius(),new bs(e.x,e.y,e.z,i);case Kt.Capsule:return o=t.halfHeight(),l=t.radius(),new ys(o,l);case Kt.Segment:return r=t.vertices(),new xs(T.new(r[0],r[1],r[2]),T.new(r[3],r[4],r[5]));case Kt.Polyline:return r=t.vertices(),s=t.indices(),new Ms(r,s,t.polylineFlags());case Kt.Triangle:return r=t.vertices(),new vs(T.new(r[0],r[1],r[2]),T.new(r[3],r[4],r[5]),T.new(r[6],r[7],r[8]));case Kt.RoundTriangle:return r=t.vertices(),i=t.roundRadius(),new Ss(T.new(r[0],r[1],r[2]),T.new(r[3],r[4],r[5]),T.new(r[6],r[7],r[8]),i);case Kt.HalfSpace:return c=T.fromRaw(t.halfspaceNormal()),new hc(c);case Kt.Voxels:let u=t.voxelData(),f=T.fromRaw(t.voxelSize());return new Es(u,f);case Kt.TriMesh:r=t.vertices(),s=t.indices();let d=t.triMeshFlags();return new Ts(r,s,d);case Kt.HeightField:let p=T.fromRaw(t.heightfieldScale()),g=t.heightfieldHeights(),v=t.heightfieldNRows(),_=t.heightfieldNCols(),m=t.heightFieldFlags();return new Rs(v,_,g,p,m);case Kt.ConvexPolyhedron:{let S=t.convexMeshData();if(!S)throw new Error("Failed to compute the convex hull of a convex polyhedron shape.");return r=S.vertices,s=S.indices,S.free(),new Mr(r,s)}case Kt.RoundConvexPolyhedron:{let S=t.convexMeshData();if(!S)throw new Error("Failed to compute the convex hull of a convex polyhedron shape.");return r=S.vertices,s=S.indices,S.free(),i=t.roundRadius(),new Er(r,s,i)}case Kt.Cylinder:return o=t.halfHeight(),l=t.radius(),new Cs(o,l);case Kt.RoundCylinder:return o=t.halfHeight(),l=t.radius(),i=t.roundRadius(),new Ps(o,l,i);case Kt.Cone:return o=t.halfHeight(),l=t.radius(),new Is(o,l);case Kt.RoundCone:return o=t.halfHeight(),l=t.radius(),i=t.roundRadius(),new Ds(o,l,i);case Kt.Compound:return As.fromRawShape(t);default:throw new Error("unknown shape type: "+h)}}finally{h!==Kt.Compound&&t.free()}}castShape(t,e,i,r,s,o,l,c,h,u,f){let d=T.intoRaw(t),p=Ft.intoRaw(e),g=T.intoRaw(i),v=T.intoRaw(s),_=Ft.intoRaw(o),m=T.intoRaw(l),S=this.intoRaw(),P=r.intoRaw(),A=S.castShape(d,p,g,P,v,_,m,c,h,u),C=null;return A&&(A.getComponents(O),C=vr.fromBuffer(null,O,f),A.free()),d.free(),p.free(),g.free(),v.free(),_.free(),m.free(),S.free(),P.free(),C}intersectsShape(t,e,i,r,s){let o=T.intoRaw(t),l=Ft.intoRaw(e),c=T.intoRaw(r),h=Ft.intoRaw(s),u=this.intoRaw(),f=i.intoRaw(),d=u.intersectsShape(o,l,f,c,h);return o.free(),l.free(),c.free(),h.free(),u.free(),f.free(),d}contactShape(t,e,i,r,s,o,l){let c=T.intoRaw(t),h=Ft.intoRaw(e),u=T.intoRaw(r),f=Ft.intoRaw(s),d=this.intoRaw(),p=i.intoRaw(),g=Sr.fromBuffer(d.contactShape(c,h,p,u,f,o),l);return c.free(),h.free(),u.free(),f.free(),d.free(),p.free(),g}containsPoint(t,e,i){let r=T.intoRaw(t),s=Ft.intoRaw(e),o=T.intoRaw(i),l=this.intoRaw(),c=l.containsPoint(r,s,o);return r.free(),s.free(),o.free(),l.free(),c}projectPoint(t,e,i,r,s){let o=T.intoRaw(t),l=Ft.intoRaw(e),c=T.intoRaw(i),h=this.intoRaw(),u=_s.fromBuffer(h.projectPoint(o,l,c,r),s);return o.free(),l.free(),c.free(),h.free(),u}intersectsRay(t,e,i,r){let s=T.intoRaw(e),o=Ft.intoRaw(i),l=T.intoRaw(t.origin),c=T.intoRaw(t.dir),h=this.intoRaw(),u=h.intersectsRay(s,o,l,c,r);return s.free(),o.free(),l.free(),c.free(),h.free(),u}castRay(t,e,i,r,s){let o=T.intoRaw(e),l=Ft.intoRaw(i),c=T.intoRaw(t.origin),h=T.intoRaw(t.dir),u=this.intoRaw(),f=u.castRay(o,l,c,h,r,s);return o.free(),l.free(),c.free(),h.free(),u.free(),f}castRayAndGetNormal(t,e,i,r,s,o){let l=T.intoRaw(e),c=Ft.intoRaw(i),h=T.intoRaw(t.origin),u=T.intoRaw(t.dir),f=this.intoRaw(),d=ps.fromBuffer(f.castRayAndGetNormal(l,c,h,u,r,s),o);return l.free(),c.free(),h.free(),u.free(),f.free(),d}},Ce;(function(n){n[n.Ball=0]="Ball",n[n.Cuboid=1]="Cuboid",n[n.Capsule=2]="Capsule",n[n.Segment=3]="Segment",n[n.Polyline=4]="Polyline",n[n.Triangle=5]="Triangle",n[n.TriMesh=6]="TriMesh",n[n.HeightField=7]="HeightField",n[n.Compound=8]="Compound",n[n.ConvexPolyhedron=9]="ConvexPolyhedron",n[n.Cylinder=10]="Cylinder",n[n.Cone=11]="Cone",n[n.RoundCuboid=12]="RoundCuboid",n[n.RoundTriangle=13]="RoundTriangle",n[n.RoundCylinder=14]="RoundCylinder",n[n.RoundCone=15]="RoundCone",n[n.RoundConvexPolyhedron=16]="RoundConvexPolyhedron",n[n.HalfSpace=17]="HalfSpace",n[n.Voxels=18]="Voxels"})(Ce||(Ce={}));var Ip;(function(n){n[n.FIX_INTERNAL_EDGES=1]="FIX_INTERNAL_EDGES"})(Ip||(Ip={}));var Dp;(function(n){n[n.DEFORMABLE=2]="DEFORMABLE"})(Dp||(Dp={}));var Fp;(function(n){n[n.FIX_INTERNAL_EDGES=1]="FIX_INTERNAL_EDGES"})(Fp||(Fp={}));var Np;(function(n){n[n.DELETE_BAD_TOPOLOGY_TRIANGLES=4]="DELETE_BAD_TOPOLOGY_TRIANGLES",n[n.ORIENTED=8]="ORIENTED",n[n.MERGE_DUPLICATE_VERTICES=16]="MERGE_DUPLICATE_VERTICES",n[n.DELETE_DEGENERATE_TRIANGLES=32]="DELETE_DEGENERATE_TRIANGLES",n[n.DELETE_DUPLICATE_TRIANGLES=64]="DELETE_DUPLICATE_TRIANGLES",n[n.FIX_INTERNAL_EDGES=144]="FIX_INTERNAL_EDGES",n[n.DEFORMABLE=256]="DEFORMABLE",n[n.FIX_INTERNAL_EDGES_TWO_SIDED=656]="FIX_INTERNAL_EDGES_TWO_SIDED"})(Np||(Np={}));var gs=class extends xe{constructor(t){super(),this.type=Ce.Ball,this.radius=t}intoRaw(){return Zt.ball(this.radius)}},hc=class extends xe{constructor(t){super(),this.type=Ce.HalfSpace,this.normal=t}intoRaw(){let t=T.intoRaw(this.normal),e=Zt.halfspace(t);return t.free(),e}},ws=class extends xe{constructor(t,e,i){super(),this.type=Ce.Cuboid,this.halfExtents=T.new(t,e,i)}intoRaw(){return Zt.cuboid(this.halfExtents.x,this.halfExtents.y,this.halfExtents.z)}},bs=class extends xe{constructor(t,e,i,r){super(),this.type=Ce.RoundCuboid,this.halfExtents=T.new(t,e,i),this.borderRadius=r}intoRaw(){return Zt.roundCuboid(this.halfExtents.x,this.halfExtents.y,this.halfExtents.z,this.borderRadius)}},ys=class extends xe{constructor(t,e){super(),this.type=Ce.Capsule,this.halfHeight=t,this.radius=e}intoRaw(){return Zt.capsule(this.halfHeight,this.radius)}},xs=class extends xe{constructor(t,e){super(),this.type=Ce.Segment,this.a=t,this.b=e}intoRaw(){let t=T.intoRaw(this.a),e=T.intoRaw(this.b),i=Zt.segment(t,e);return t.free(),e.free(),i}},vs=class extends xe{constructor(t,e,i){super(),this.type=Ce.Triangle,this.a=t,this.b=e,this.c=i}intoRaw(){let t=T.intoRaw(this.a),e=T.intoRaw(this.b),i=T.intoRaw(this.c),r=Zt.triangle(t,e,i);return t.free(),e.free(),i.free(),r}},Ss=class extends xe{constructor(t,e,i,r){super(),this.type=Ce.RoundTriangle,this.a=t,this.b=e,this.c=i,this.borderRadius=r}intoRaw(){let t=T.intoRaw(this.a),e=T.intoRaw(this.b),i=T.intoRaw(this.c),r=Zt.roundTriangle(t,e,i,this.borderRadius);return t.free(),e.free(),i.free(),r}},Ms=class extends xe{constructor(t,e,i){super(),this.type=Ce.Polyline,this.vertices=t,this.indices=e??new Uint32Array(0),this.flags=i??0}intoRaw(){return Zt.polyline(this.vertices,this.indices,this.flags)}},Es=class extends xe{constructor(t,e){super(),this.type=Ce.Voxels,this.data=t,this.voxelSize=e}intoRaw(){let t=T.intoRaw(this.voxelSize),e;return this.data instanceof Int32Array?e=Zt.voxels(t,this.data):e=Zt.voxelsFromPoints(t,this.data),t.free(),e}},As=class n extends xe{constructor(t,e,i,r){if(super(),this.type=Ce.Compound,t.length!==e.length||t.length!==i.length)throw new Error("shapes, positions, and rotations arrays must have the same length");if(t.length===0)throw new Error("a compound shape must contain at least one shape");if(t.some(s=>s.type===Ce.Compound))throw new Error("nested compound shapes are not allowed");this.shapes=t,this.positions=e,this.rotations=i,this.flags=r??0}static fromRawShape(t){try{let e=t.compoundLen();if(e==null)throw new Error("Expected a raw compound shape.");let i=new Array(e),r=new Array(e),s=new Array(e);for(let o=0;o<e;o++)i[o]=xe.fromRawShape(t.compoundShape(o)),r[o]=T.fromRaw(t.compoundTranslation(o)),s[o]=Ft.fromRaw(t.compoundRotation(o));return new n(i,r,s,t.compoundFlags())}finally{t.free()}}intoRaw(){let t=this.shapes.map(r=>r.intoRaw()),e=new Float32Array(this.positions.length*3);this.positions.forEach((r,s)=>{e[s*3]=r.x,e[s*3+1]=r.y,e[s*3+2]=r.z});let i=new Float32Array(this.rotations.length*4);return this.rotations.forEach((r,s)=>{i[s*4]=r.x,i[s*4+1]=r.y,i[s*4+2]=r.z,i[s*4+3]=r.w}),Zt.compound(t,e,i,this.flags)}},Ts=class extends xe{constructor(t,e,i){super(),this.type=Ce.TriMesh,this.vertices=t,this.indices=e,this.flags=i}intoRaw(){return Zt.trimesh(this.vertices,this.indices,this.flags)}},Mr=class extends xe{constructor(t,e){super(),this.type=Ce.ConvexPolyhedron,this.vertices=t,this.indices=e}intoRaw(){return this.indices?Zt.convexMesh(this.vertices,this.indices):Zt.convexHull(this.vertices)}},Er=class extends xe{constructor(t,e,i){super(),this.type=Ce.RoundConvexPolyhedron,this.vertices=t,this.indices=e,this.borderRadius=i}intoRaw(){return this.indices?Zt.roundConvexMesh(this.vertices,this.indices,this.borderRadius):Zt.roundConvexHull(this.vertices,this.borderRadius)}},Rs=class extends xe{constructor(t,e,i,r,s){super(),this.type=Ce.HeightField,this.nrows=t,this.ncols=e,this.heights=i,this.scale=r,this.flags=s}intoRaw(){let t=T.intoRaw(this.scale),e=Zt.heightfield(this.nrows,this.ncols,this.heights,t,this.flags);return t.free(),e}},Cs=class extends xe{constructor(t,e){super(),this.type=Ce.Cylinder,this.halfHeight=t,this.radius=e}intoRaw(){return Zt.cylinder(this.halfHeight,this.radius)}},Ps=class extends xe{constructor(t,e,i){super(),this.type=Ce.RoundCylinder,this.borderRadius=i,this.halfHeight=t,this.radius=e}intoRaw(){return Zt.roundCylinder(this.halfHeight,this.radius,this.borderRadius)}},Is=class extends xe{constructor(t,e){super(),this.type=Ce.Cone,this.halfHeight=t,this.radius=e}intoRaw(){return Zt.cone(this.halfHeight,this.radius)}},Ds=class extends xe{constructor(t,e,i){super(),this.type=Ce.RoundCone,this.halfHeight=t,this.radius=e,this.borderRadius=i}intoRaw(){return Zt.roundCone(this.halfHeight,this.radius,this.borderRadius)}};var uc=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t){this.raw=t||new Wn}step(t,e,i,r,s,o,l,c,h,u,f,d,p){let g=T.intoRaw(t);d?this.raw.stepWithEvents(g,e.raw,i.raw,r.raw,s.raw,o.raw,l.raw,c.raw,h.raw,u.raw,f.raw,d.raw,p,p?p.filterContactPair:null,p?p.filterIntersectionPair:null):this.raw.step(g,e.raw,i.raw,r.raw,s.raw,o.raw,l.raw,c.raw,h.raw,u.raw,f.raw),g.free()}};var Vo=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t){this.raw=t||new Zn}serializeAll(t,e,i,r,s,o,l,c,h,u){let f=T.intoRaw(t),d=this.raw.serializeAll(f,e.raw,i.raw,r.raw,s.raw,o.raw,l.raw,c.raw,h.raw,u.raw);return f.free(),d}deserializeAll(t){return Fs.fromRaw(this.raw.deserializeAll(t))}};var dc=class{constructor(t,e){this.vertices=t,this.colors=e}},fc=class{free(){this.raw&&this.raw.free(),this.raw=void 0,this.vertices=void 0,this.colors=void 0}constructor(t){this.raw=t||new Gn}render(t,e,i,r,s,o,l,c){this.raw.render(t.raw,e.raw,i.raw,r.raw,s.raw,o.raw,l,e.castClosure(c)),this.vertices=this.raw.vertices(),this.colors=this.raw.colors()}};var gu=class{},pc=class{constructor(t,e,i,r,s,o){this.params=e,this.bodies=s,this.colliders=o,this.broadPhase=i,this.narrowPhase=r,this.raw=new Hn(t),this.rawCharacterCollision=new bn,this._applyImpulsesToDynamicBodies=!1,this._characterMass=null}free(){this.raw&&(this.raw.free(),this.rawCharacterCollision.free()),this.raw=void 0,this.rawCharacterCollision=void 0}up(){return this.raw.up()}setUp(t){let e=T.intoRaw(t);return this.raw.setUp(e)}applyImpulsesToDynamicBodies(){return this._applyImpulsesToDynamicBodies}setApplyImpulsesToDynamicBodies(t){this._applyImpulsesToDynamicBodies=t}characterMass(){return this._characterMass}setCharacterMass(t){this._characterMass=t}offset(){return this.raw.offset()}setOffset(t){this.raw.setOffset(t)}normalNudgeFactor(){return this.raw.normalNudgeFactor()}setNormalNudgeFactor(t){this.raw.setNormalNudgeFactor(t)}slideEnabled(){return this.raw.slideEnabled()}setSlideEnabled(t){this.raw.setSlideEnabled(t)}autostepMaxHeight(){return this.raw.autostepMaxHeight()}autostepMinWidth(){return this.raw.autostepMinWidth()}autostepIncludesDynamicBodies(){return this.raw.autostepIncludesDynamicBodies()}autostepEnabled(){return this.raw.autostepEnabled()}enableAutostep(t,e,i){this.raw.enableAutostep(t,e,i)}disableAutostep(){return this.raw.disableAutostep()}maxSlopeClimbAngle(){return this.raw.maxSlopeClimbAngle()}setMaxSlopeClimbAngle(t){this.raw.setMaxSlopeClimbAngle(t)}minSlopeSlideAngle(){return this.raw.minSlopeSlideAngle()}setMinSlopeSlideAngle(t){this.raw.setMinSlopeSlideAngle(t)}snapToGroundDistance(){return this.raw.snapToGroundDistance()}enableSnapToGround(t){this.raw.enableSnapToGround(t)}disableSnapToGround(){this.raw.disableSnapToGround()}snapToGroundEnabled(){return this.raw.snapToGroundEnabled()}computeColliderMovement(t,e,i,r,s){let o=T.intoRaw(e);this.raw.computeColliderMovement(this.params.dt,this.broadPhase.raw,this.narrowPhase.raw,this.bodies.raw,this.colliders.raw,t.handle,o,this._applyImpulsesToDynamicBodies,this._characterMass,i,r,this.colliders.castClosure(s)),o.free()}computedMovement(t){return this.raw.computedMovement(O),T.fromBuffer(O,t)}computedGrounded(){return this.raw.computedGrounded()}numComputedCollisions(){return this.raw.numComputedCollisions()}computedCollision(t,e){if(this.raw.computedCollision(t,this.rawCharacterCollision)){let i=this.rawCharacterCollision;return e=e??new gu,i.translationDeltaApplied(O),e.translationDeltaApplied=T.fromBuffer(O,e.translationDeltaApplied),i.translationDeltaRemaining(O),e.translationDeltaRemaining=T.fromBuffer(O,e.translationDeltaRemaining),e.toi=i.toi(),i.worldWitness1(O),e.witness1=T.fromBuffer(O,e.witness1),i.worldWitness2(O),e.witness2=T.fromBuffer(O,e.witness2),i.worldNormal1(O),e.normal1=T.fromBuffer(O,e.normal1),i.worldNormal2(O),e.normal2=T.fromBuffer(O,e.normal2),e.collider=this.colliders.get(i.handle()),e}else return null}};var Lp;(function(n){n[n.None=0]="None",n[n.LinX=1]="LinX",n[n.LinY=2]="LinY",n[n.LinZ=4]="LinZ",n[n.AngX=8]="AngX",n[n.AngY=16]="AngY",n[n.AngZ=32]="AngZ",n[n.AllLin=7]="AllLin",n[n.AllAng=56]="AllAng",n[n.All=63]="All"})(Lp||(Lp={}));var _c=class{constructor(t,e,i,r,s,o){this.params=t,this.bodies=e,this.raw=new Xn(i,r,s,o)}free(){this.raw&&this.raw.free(),this.raw=void 0}setKp(t,e){this.raw.set_kp(t,e)}setKi(t,e){this.raw.set_kp(t,e)}setKd(t,e){this.raw.set_kp(t,e)}setAxes(t){this.raw.set_axes_mask(t)}resetIntegrals(){this.raw.reset_integrals()}applyLinearCorrection(t,e,i){let r=T.intoRaw(e),s=T.intoRaw(i);this.raw.apply_linear_correction(this.params.dt,this.bodies.raw,t.handle,r,s),r.free(),s.free()}applyAngularCorrection(t,e,i){let r=Ft.intoRaw(e),s=T.intoRaw(i);this.raw.apply_angular_correction(this.params.dt,this.bodies.raw,t.handle,r,s),r.free(),s.free()}linearCorrection(t,e,i,r){let s=T.intoRaw(e),o=T.intoRaw(i);return this.raw.linear_correction(this.params.dt,this.bodies.raw,t.handle,s,o,O),s.free(),o.free(),T.fromBuffer(O,r)}angularCorrection(t,e,i,r){let s=Ft.intoRaw(e),o=T.intoRaw(i);return this.raw.angular_correction(this.params.dt,this.bodies.raw,t.handle,s,o,O),s.free(),o.free(),T.fromBuffer(O,r)}};var mc=class{constructor(t,e,i,r,s){this.raw=new Vn(t.handle),this.broadPhase=e,this.narrowPhase=i,this.bodies=r,this.colliders=s,this._chassis=t}free(){this.raw&&this.raw.free(),this.raw=void 0}updateVehicle(t,e,i,r){this.raw.update_vehicle(t,this.broadPhase.raw,this.narrowPhase.raw,this.bodies.raw,this.colliders.raw,e,i,this.colliders.castClosure(r))}currentVehicleSpeed(){return this.raw.current_vehicle_speed()}chassis(){return this._chassis}get indexUpAxis(){return this.raw.index_up_axis()}set indexUpAxis(t){this.raw.set_index_up_axis(t)}get indexForwardAxis(){return this.raw.index_forward_axis()}set setIndexForwardAxis(t){this.raw.set_index_forward_axis(t)}addWheel(t,e,i,r,s){let o=T.intoRaw(t),l=T.intoRaw(e),c=T.intoRaw(i);this.raw.add_wheel(o,l,c,r,s),o.free(),l.free(),c.free()}numWheels(){return this.raw.num_wheels()}wheelChassisConnectionPointCs(t,e){return this.raw.wheel_chassis_connection_point_cs(t,O)?T.fromBuffer(O,e):null}setWheelChassisConnectionPointCs(t,e){let i=T.intoRaw(e);this.raw.set_wheel_chassis_connection_point_cs(t,i),i.free()}wheelSuspensionRestLength(t){return this.raw.wheel_suspension_rest_length(t)}setWheelSuspensionRestLength(t,e){this.raw.set_wheel_suspension_rest_length(t,e)}wheelMaxSuspensionTravel(t){return this.raw.wheel_max_suspension_travel(t)}setWheelMaxSuspensionTravel(t,e){this.raw.set_wheel_max_suspension_travel(t,e)}wheelRadius(t){return this.raw.wheel_radius(t)}setWheelRadius(t,e){this.raw.set_wheel_radius(t,e)}wheelSuspensionStiffness(t){return this.raw.wheel_suspension_stiffness(t)}setWheelSuspensionStiffness(t,e){this.raw.set_wheel_suspension_stiffness(t,e)}wheelSuspensionCompression(t){return this.raw.wheel_suspension_compression(t)}setWheelSuspensionCompression(t,e){this.raw.set_wheel_suspension_compression(t,e)}wheelSuspensionRelaxation(t){return this.raw.wheel_suspension_relaxation(t)}setWheelSuspensionRelaxation(t,e){this.raw.set_wheel_suspension_relaxation(t,e)}wheelMaxSuspensionForce(t){return this.raw.wheel_max_suspension_force(t)}setWheelMaxSuspensionForce(t,e){this.raw.set_wheel_max_suspension_force(t,e)}wheelBrake(t){return this.raw.wheel_brake(t)}setWheelBrake(t,e){this.raw.set_wheel_brake(t,e)}wheelSteering(t){return this.raw.wheel_steering(t)}setWheelSteering(t,e){this.raw.set_wheel_steering(t,e)}wheelEngineForce(t){return this.raw.wheel_engine_force(t)}setWheelEngineForce(t,e){this.raw.set_wheel_engine_force(t,e)}wheelDirectionCs(t,e){return this.raw.wheel_direction_cs(t,O)?T.fromBuffer(O,e):null}setWheelDirectionCs(t,e){let i=T.intoRaw(e);this.raw.set_wheel_direction_cs(t,i),i.free()}wheelAxleCs(t,e){return this.raw.wheel_axle_cs(t,O)?T.fromBuffer(O,e):null}setWheelAxleCs(t,e){let i=T.intoRaw(e);this.raw.set_wheel_axle_cs(t,i),i.free()}wheelFrictionSlip(t){return this.raw.wheel_friction_slip(t)}setWheelFrictionSlip(t,e){this.raw.set_wheel_friction_slip(t,e)}wheelSideFrictionStiffness(t){return this.raw.wheel_side_friction_stiffness(t)}setWheelSideFrictionStiffness(t,e){this.raw.set_wheel_side_friction_stiffness(t,e)}wheelRotation(t){return this.raw.wheel_rotation(t)}wheelForwardImpulse(t){return this.raw.wheel_forward_impulse(t)}wheelSideImpulse(t){return this.raw.wheel_side_impulse(t)}wheelSuspensionForce(t){return this.raw.wheel_suspension_force(t)}wheelContactNormal(t,e){return this.raw.wheel_contact_normal_ws(t,O)?T.fromBuffer(O,e):null}wheelContactPoint(t,e){return this.raw.wheel_contact_point_ws(t,O)?T.fromBuffer(O,e):null}wheelSuspensionLength(t){return this.raw.wheel_suspension_length(t)}wheelHardPoint(t,e){return this.raw.wheel_hard_point_ws(t,O)?T.fromBuffer(O,e):null}wheelIsInContact(t){return this.raw.wheel_is_in_contact(t)}wheelGroundObject(t){return this.colliders.get(this.raw.wheel_ground_object(t))}};var Fs=class n{free(){this.integrationParameters.free(),this.islands.free(),this.broadPhase.free(),this.narrowPhase.free(),this.bodies.free(),this.colliders.free(),this.impulseJoints.free(),this.multibodyJoints.free(),this.softBodies.free(),this.ccdSolver.free(),this.physicsPipeline.free(),this.serializationPipeline.free(),this.debugRenderPipeline.free(),this.characterControllers.forEach(t=>t.free()),this.pidControllers.forEach(t=>t.free()),this.vehicleControllers.forEach(t=>t.free()),this.integrationParameters=void 0,this.islands=void 0,this.broadPhase=void 0,this.narrowPhase=void 0,this.bodies=void 0,this.colliders=void 0,this.ccdSolver=void 0,this.impulseJoints=void 0,this.multibodyJoints=void 0,this.softBodies=void 0,this.physicsPipeline=void 0,this.serializationPipeline=void 0,this.debugRenderPipeline=void 0,this.characterControllers=void 0,this.pidControllers=void 0,this.vehicleControllers=void 0}constructor(t,e,i,r,s,o,l,c,h,u,f,d,p,g){this.gravity=t,this.integrationParameters=new wc(e),this.islands=new vc(i),this.broadPhase=new lc(r),this.narrowPhase=new cc(s),this.bodies=new oc(o),this.colliders=new gc(l),this.impulseJoints=new bc(h),this.multibodyJoints=new yc(u),this.softBodies=new Sc(c),this.ccdSolver=new xc(f),this.physicsPipeline=new uc(d),this.serializationPipeline=new Vo(p),this.debugRenderPipeline=new fc(g),this.characterControllers=new Set,this.pidControllers=new Set,this.vehicleControllers=new Set,this.impulseJoints.finalizeDeserialization(this.bodies),this.bodies.finalizeDeserialization(this.colliders),this.colliders.finalizeDeserialization(this.bodies),this.softBodies.finalizeDeserialization(this.bodies,this.colliders)}static fromRaw(t){return t?new n(T.fromRaw(t.takeGravity()),t.takeIntegrationParameters(),t.takeIslandManager(),t.takeBroadPhase(),t.takeNarrowPhase(),t.takeBodies(),t.takeColliders(),t.takeSoftBodies(),t.takeImpulseJoints(),t.takeMultibodyJoints()):null}takeSnapshot(){return this.serializationPipeline.serializeAll(this.gravity,this.integrationParameters,this.islands,this.broadPhase,this.narrowPhase,this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints)}static restoreSnapshot(t){return new Vo().deserializeAll(t)}debugRender(t,e){return this.debugRenderPipeline.render(this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints,this.narrowPhase,t,e),new dc(this.debugRenderPipeline.vertices,this.debugRenderPipeline.colors)}step(t,e){this.physicsPipeline.step(this.gravity,this.integrationParameters,this.islands,this.broadPhase,this.narrowPhase,this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints,this.ccdSolver,t,e),this.mapNewSoftBodies()}mapNewSoftBodies(){this.softBodies.mapNewSoftBodies(this.bodies,this.colliders),this.bodies.mapNewBodies(this.colliders),this.colliders.mapNewColliders(this.bodies),this.bodies.unmapRemovedBodies(),this.colliders.unmapRemovedColliders(),this.impulseJoints.unmapRemovedJoints(),this.multibodyJoints.unmapRemovedJoints()}propagateModifiedBodyPositionsToColliders(){this.bodies.raw.propagateModifiedBodyPositionsToColliders(this.colliders.raw)}get timestep(){return this.integrationParameters.dt}set timestep(t){this.integrationParameters.dt=t}get lengthUnit(){return this.integrationParameters.lengthUnit}set lengthUnit(t){this.integrationParameters.lengthUnit=t}get numSolverIterations(){return this.integrationParameters.numSolverIterations}set numSolverIterations(t){this.integrationParameters.numSolverIterations=t}get numInternalPgsIterations(){return this.integrationParameters.numInternalPgsIterations}set numInternalPgsIterations(t){this.integrationParameters.numInternalPgsIterations=t}get maxCcdSubsteps(){return this.integrationParameters.maxCcdSubsteps}set maxCcdSubsteps(t){this.integrationParameters.maxCcdSubsteps=t}createRigidBody(t){return this.bodies.createRigidBody(this.colliders,t)}createCharacterController(t){let e=new pc(t,this.integrationParameters,this.broadPhase,this.narrowPhase,this.bodies,this.colliders);return this.characterControllers.add(e),e}removeCharacterController(t){this.characterControllers.delete(t),t.free()}createPidController(t,e,i,r){let s=new _c(this.integrationParameters,this.bodies,t,e,i,r);return this.pidControllers.add(s),s}removePidController(t){this.pidControllers.delete(t),t.free()}createVehicleController(t){let e=new mc(t,this.broadPhase,this.narrowPhase,this.bodies,this.colliders);return this.vehicleControllers.add(e),e}removeVehicleController(t){this.vehicleControllers.delete(t),t.free()}createCollider(t,e){let i=e?e.handle:void 0;return this.colliders.createCollider(this.bodies,t,i)}createSoftBody(t){return this.softBodies.createSoftBody(this.bodies,this.colliders,t)}createDeformableCollider(t,e,i){return this.colliders.createDeformableCollider(this.bodies,this.softBodies,t,e,i.handle)}addSoftBodyCluster(t,e){return this.softBodies.addCluster(t.handle,e,this.bodies,this.colliders)}removeSoftBodyCluster(t,e){return this.softBodies.removeCluster(t.handle,e,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}tearSoftBody(t,e,i){return this.softBodies.tear(t.handle,e,i,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}cutSoftBody(t,e){return this.softBodies.cut(t.handle,e,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}wakeUpSoftBody(t,e){this.softBodies.wakeUp(t.handle,this.bodies,e)}createImpulseJoint(t,e,i,r){return this.impulseJoints.createJoint(this.bodies,t,e.handle,i.handle,r)}createMultibodyJoint(t,e,i,r){return this.multibodyJoints.createJoint(t,e.handle,i.handle,r)}getRigidBody(t){return this.bodies.get(t)}getCollider(t){return this.colliders.get(t)}getImpulseJoint(t){return this.impulseJoints.get(t)}getMultibodyJoint(t){return this.multibodyJoints.get(t)}getSoftBody(t){return this.softBodies.get(t)}removeRigidBody(t){this.bodies&&this.bodies.remove(t.handle,this.islands,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints)}removeSoftBody(t){this.softBodies&&this.softBodies.remove(t.handle,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}removeCollider(t,e){this.colliders&&this.colliders.remove(t.handle,this.islands,this.bodies,this.softBodies,e)}removeImpulseJoint(t,e){this.impulseJoints&&this.impulseJoints.remove(t.handle,e)}removeMultibodyJoint(t,e){this.impulseJoints&&this.multibodyJoints.remove(t.handle,e)}forEachCollider(t){this.colliders.forEach(t)}forEachRigidBody(t){this.bodies.forEach(t)}forEachActiveRigidBody(t){this.bodies.forEachActiveRigidBody(this.islands,t)}forEachSoftBody(t){this.softBodies.forEach(t)}castRay(t,e,i,r,s,o,l,c){return this.broadPhase.castRay(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,o?o.handle:null,l?l.handle:null,this.colliders.castClosure(c))}castRayAndGetNormal(t,e,i,r,s,o,l,c){return this.broadPhase.castRayAndGetNormal(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,o?o.handle:null,l?l.handle:null,this.colliders.castClosure(c))}intersectionsWithRay(t,e,i,r,s,o,l,c,h){this.broadPhase.intersectionsWithRay(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,o,l?l.handle:null,c?c.handle:null,this.colliders.castClosure(h))}intersectionWithShape(t,e,i,r,s,o,l,c){let h=this.broadPhase.intersectionWithShape(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,o?o.handle:null,l?l.handle:null,this.colliders.castClosure(c));return h!=null?this.colliders.get(h):null}projectPoint(t,e,i,r,s,o,l){return this.broadPhase.projectPoint(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s?s.handle:null,o?o.handle:null,this.colliders.castClosure(l))}projectPointAndGetFeature(t,e,i,r,s,o){return this.broadPhase.projectPointAndGetFeature(this.narrowPhase,this.bodies,this.colliders,t,e,i,r?r.handle:null,s?s.handle:null,this.colliders.castClosure(o))}intersectionsWithPoint(t,e,i,r,s,o,l){this.broadPhase.intersectionsWithPoint(this.narrowPhase,this.bodies,this.colliders,t,this.colliders.castClosure(e),i,r,s?s.handle:null,o?o.handle:null,this.colliders.castClosure(l))}castShape(t,e,i,r,s,o,l,c,h,u,f,d){return this.broadPhase.castShape(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,o,l,c,h,u?u.handle:null,f?f.handle:null,this.colliders.castClosure(d))}intersectionsWithShape(t,e,i,r,s,o,l,c,h){this.broadPhase.intersectionsWithShape(this.narrowPhase,this.bodies,this.colliders,t,e,i,this.colliders.castClosure(r),s,o,l?l.handle:null,c?c.handle:null,this.colliders.castClosure(h))}collidersWithAabbIntersectingAabb(t,e,i){this.broadPhase.collidersWithAabbIntersectingAabb(this.narrowPhase,this.bodies,this.colliders,t,e,this.colliders.castClosure(i))}contactPairsWith(t,e){this.narrowPhase.contactPairsWith(t.handle,this.colliders.castClosure(e))}intersectionPairsWith(t,e){this.narrowPhase.intersectionPairsWith(t.handle,this.colliders.castClosure(e))}contactPair(t,e,i){this.narrowPhase.contactPair(t.handle,e.handle,this.bodies,i)}intersectionPair(t,e){return this.narrowPhase.intersectionPair(t.handle,e.handle)}set profilerEnabled(t){this.physicsPipeline.raw.set_profiler_enabled(t)}get profilerEnabled(){return this.physicsPipeline.raw.is_profiler_enabled()}timingStep(){return this.physicsPipeline.raw.timing_step()}timingCollisionDetection(){return this.physicsPipeline.raw.timing_collision_detection()}timingBroadPhase(){return this.physicsPipeline.raw.timing_broad_phase()}timingNarrowPhase(){return this.physicsPipeline.raw.timing_narrow_phase()}timingSolver(){return this.physicsPipeline.raw.timing_solver()}timingVelocityAssembly(){return this.physicsPipeline.raw.timing_velocity_assembly()}timingVelocityResolution(){return this.physicsPipeline.raw.timing_velocity_resolution()}timingVelocityUpdate(){return this.physicsPipeline.raw.timing_velocity_update()}timingVelocityWriteback(){return this.physicsPipeline.raw.timing_velocity_writeback()}timingCcd(){return this.physicsPipeline.raw.timing_ccd()}timingCcdToiComputation(){return this.physicsPipeline.raw.timing_ccd_toi_computation()}timingCcdBroadPhase(){return this.physicsPipeline.raw.timing_ccd_broad_phase()}timingCcdNarrowPhase(){return this.physicsPipeline.raw.timing_ccd_narrow_phase()}timingCcdSolver(){return this.physicsPipeline.raw.timing_ccd_solver()}timingIslandConstruction(){return this.physicsPipeline.raw.timing_island_construction()}timingUserChanges(){return this.physicsPipeline.raw.timing_user_changes()}};var Ns;(function(n){n[n.NONE=0]="NONE",n[n.COLLISION_EVENTS=1]="COLLISION_EVENTS",n[n.CONTACT_FORCE_EVENTS=2]="CONTACT_FORCE_EVENTS"})(Ns||(Ns={}));var wu=class{free(){this.raw&&this.raw.free(),this.raw=void 0}collider1(){return this.raw.collider1()}collider2(){return this.raw.collider2()}totalForce(t){return this.raw.total_force(O),T.fromBuffer(O,t)}totalForceMagnitude(){return this.raw.total_force_magnitude()}maxForceDirection(t){return this.raw.max_force_direction(O),T.fromBuffer(O,t)}maxForceMagnitude(){return this.raw.max_force_magnitude()}},Mc=class{constructor(t,e){this.raw=e||new yn(t)}free(){this.raw&&this.raw.free(),this.raw=void 0}drainCollisionEvents(t){this.raw.drainCollisionEvents(t)}drainContactForceEvents(t){let e=new wu;this.raw.drainContactForceEvents(i=>{e.raw=i,t(e),e.free()})}drainSoftBodyTearEvents(t){let e=new Ls;this.raw.drainSoftBodyTearEvents(i=>{e.raw=i,t(e),e.free()})}clear(){this.raw.clear()}};var Ec;(function(n){n[n.NONE=0]="NONE",n[n.FILTER_CONTACT_PAIRS=1]="FILTER_CONTACT_PAIRS",n[n.FILTER_INTERSECTION_PAIRS=2]="FILTER_INTERSECTION_PAIRS"})(Ec||(Ec={}));var Up;(function(n){n[n.EMPTY=0]="EMPTY",n[n.COMPUTE_IMPULSE=1]="COMPUTE_IMPULSE"})(Up||(Up={}));var bu;(function(n){n[n.DYNAMIC_DYNAMIC=1]="DYNAMIC_DYNAMIC",n[n.DYNAMIC_KINEMATIC=12]="DYNAMIC_KINEMATIC",n[n.DYNAMIC_FIXED=2]="DYNAMIC_FIXED",n[n.KINEMATIC_KINEMATIC=52224]="KINEMATIC_KINEMATIC",n[n.KINEMATIC_FIXED=8704]="KINEMATIC_FIXED",n[n.FIXED_FIXED=32]="FIXED_FIXED",n[n.DEFAULT=15]="DEFAULT",n[n.ALL=60943]="ALL"})(bu||(bu={}));var Ar=class{constructor(t,e,i,r){this.colliderSet=t,this.handle=e,this._parent=i,this._shape=r}finalizeDeserialization(t){this.handle!=null&&(this._parent=t.get(this.colliderSet.raw.coParent(this.handle)))}ensureShapeIsCached(){this._shape||(this._shape=xe.fromRaw(this.colliderSet.raw,this.handle))}get shape(){return this.ensureShapeIsCached(),this._shape}clearShapeCache(){this._shape=null}isValid(){return this.colliderSet.raw.contains(this.handle)}translation(t){return this.colliderSet.raw.coTranslation(this.handle,O),T.fromBuffer(O,t)}translationWrtParent(t){return this.colliderSet.raw.coTranslationWrtParent(this.handle,O)?T.fromBuffer(O,t):null}rotation(t){return this.colliderSet.raw.coRotation(this.handle,O),Ft.fromBuffer(O,t)}rotationWrtParent(t){return this.colliderSet.raw.coRotationWrtParent(this.handle,O)?Ft.fromBuffer(O,t):null}isSensor(){return this.colliderSet.raw.coIsSensor(this.handle)}setSensor(t){this.colliderSet.raw.coSetSensor(this.handle,t)}setShape(t){let e=t.intoRaw();this.colliderSet.raw.coSetShape(this.handle,e),e.free(),this._shape=t}setEnabled(t){this.colliderSet.raw.coSetEnabled(this.handle,t)}isEnabled(){return this.colliderSet.raw.coIsEnabled(this.handle)}setRestitution(t){this.colliderSet.raw.coSetRestitution(this.handle,t)}setFriction(t){this.colliderSet.raw.coSetFriction(this.handle,t)}frictionCombineRule(){return this.colliderSet.raw.coFrictionCombineRule(this.handle)}setFrictionCombineRule(t){this.colliderSet.raw.coSetFrictionCombineRule(this.handle,t)}restitutionCombineRule(){return this.colliderSet.raw.coRestitutionCombineRule(this.handle)}setRestitutionCombineRule(t){this.colliderSet.raw.coSetRestitutionCombineRule(this.handle,t)}setCollisionGroups(t){this.colliderSet.raw.coSetCollisionGroups(this.handle,t)}setSolverGroups(t){this.colliderSet.raw.coSetSolverGroups(this.handle,t)}contactSkin(){return this.colliderSet.raw.coContactSkin(this.handle)}setContactSkin(t){return this.colliderSet.raw.coSetContactSkin(this.handle,t)}activeHooks(){return this.colliderSet.raw.coActiveHooks(this.handle)}setActiveHooks(t){this.colliderSet.raw.coSetActiveHooks(this.handle,t)}activeEvents(){return this.colliderSet.raw.coActiveEvents(this.handle)}setActiveEvents(t){this.colliderSet.raw.coSetActiveEvents(this.handle,t)}activeCollisionTypes(){return this.colliderSet.raw.coActiveCollisionTypes(this.handle)}setContactForceEventThreshold(t){return this.colliderSet.raw.coSetContactForceEventThreshold(this.handle,t)}contactForceEventThreshold(){return this.colliderSet.raw.coContactForceEventThreshold(this.handle)}setActiveCollisionTypes(t){this.colliderSet.raw.coSetActiveCollisionTypes(this.handle,t)}setDensity(t){this.colliderSet.raw.coSetDensity(this.handle,t)}setMass(t){this.colliderSet.raw.coSetMass(this.handle,t)}setMassProperties(t,e,i,r){let s=T.intoRaw(e),o=T.intoRaw(i),l=Ft.intoRaw(r);this.colliderSet.raw.coSetMassProperties(this.handle,t,s,o,l),s.free(),o.free(),l.free()}setTranslation(t){this.colliderSet.raw.coSetTranslation(this.handle,t.x,t.y,t.z)}setTranslationWrtParent(t){this.colliderSet.raw.coSetTranslationWrtParent(this.handle,t.x,t.y,t.z)}setRotation(t){this.colliderSet.raw.coSetRotation(this.handle,t.x,t.y,t.z,t.w)}setRotationWrtParent(t){this.colliderSet.raw.coSetRotationWrtParent(this.handle,t.x,t.y,t.z,t.w)}shapeType(){return this.colliderSet.raw.coShapeType(this.handle)}halfExtents(t){return this.colliderSet.raw.coHalfExtents(this.handle,O)?T.fromBuffer(O,t):null}setHalfExtents(t){let e=T.intoRaw(t);this.colliderSet.raw.coSetHalfExtents(this.handle,e)}radius(){return this.colliderSet.raw.coRadius(this.handle)}setRadius(t){this.colliderSet.raw.coSetRadius(this.handle,t)}roundRadius(){return this.colliderSet.raw.coRoundRadius(this.handle)}setRoundRadius(t){this.colliderSet.raw.coSetRoundRadius(this.handle,t)}halfHeight(){return this.colliderSet.raw.coHalfHeight(this.handle)}setHalfHeight(t){this.colliderSet.raw.coSetHalfHeight(this.handle,t)}setVoxel(t,e,i,r){this.colliderSet.raw.coSetVoxel(this.handle,t,e,i,r),this._shape=null}propagateVoxelChange(t,e,i,r,s,o,l){this.colliderSet.raw.coPropagateVoxelChange(this.handle,t.handle,e,i,r,s,o,l),this._shape=null}combineVoxelStates(t,e,i,r){this.colliderSet.raw.coCombineVoxelStates(this.handle,t.handle,e,i,r),this._shape=null}vertices(){return this.colliderSet.raw.coVertices(this.handle)}indices(){return this.colliderSet.raw.coIndices(this.handle)}heightfieldHeights(){return this.colliderSet.raw.coHeightfieldHeights(this.handle)}heightfieldScale(t){return this.colliderSet.raw.coHeightfieldScale(this.handle,O)?T.fromBuffer(O,t):null}heightfieldNRows(){return this.colliderSet.raw.coHeightfieldNRows(this.handle)}heightfieldNCols(){return this.colliderSet.raw.coHeightfieldNCols(this.handle)}parent(){return this._parent}softBody(){let t=this.colliderSet.raw.coSoftBody(this.handle);return t===void 0?null:t}isDeformable(){return this.colliderSet.raw.coIsDeformable(this.handle)}friction(){return this.colliderSet.raw.coFriction(this.handle)}restitution(){return this.colliderSet.raw.coRestitution(this.handle)}density(){return this.colliderSet.raw.coDensity(this.handle)}mass(){return this.colliderSet.raw.coMass(this.handle)}volume(){return this.colliderSet.raw.coVolume(this.handle)}collisionGroups(){return this.colliderSet.raw.coCollisionGroups(this.handle)}solverGroups(){return this.colliderSet.raw.coSolverGroups(this.handle)}containsPoint(t){let e=T.intoRaw(t),i=this.colliderSet.raw.coContainsPoint(this.handle,e);return e.free(),i}projectPoint(t,e,i){let r=T.intoRaw(t),s=_s.fromBuffer(this.colliderSet.raw.coProjectPoint(this.handle,r,e),i);return r.free(),s}intersectsRay(t,e){let i=T.intoRaw(t.origin),r=T.intoRaw(t.dir),s=this.colliderSet.raw.coIntersectsRay(this.handle,i,r,e);return i.free(),r.free(),s}castShape(t,e,i,r,s,o,l,c,h){let u=T.intoRaw(t),f=T.intoRaw(i),d=Ft.intoRaw(r),p=T.intoRaw(s),g=e.intoRaw(),v=this.colliderSet.raw.coCastShape(this.handle,u,g,f,d,p,o,l,c),_=null;return v&&(v.getComponents(O),_=vr.fromBuffer(null,O,h),v.free()),u.free(),f.free(),d.free(),p.free(),g.free(),_}castCollider(t,e,i,r,s,o,l){let c=T.intoRaw(t),h=T.intoRaw(i),u=this.colliderSet.raw.coCastCollider(this.handle,c,e.handle,h,r,s,o),f=null;if(u){let d=u.colliderHandle();u.getComponents(O),f=ms.fromBuffer(this.colliderSet.get(d),O,l),u.free()}return c.free(),h.free(),f}intersectsShape(t,e,i){let r=T.intoRaw(e),s=Ft.intoRaw(i),o=t.intoRaw(),l=this.colliderSet.raw.coIntersectsShape(this.handle,o,r,s);return r.free(),s.free(),o.free(),l}contactShape(t,e,i,r,s){let o=T.intoRaw(e),l=Ft.intoRaw(i),c=t.intoRaw(),h=Sr.fromBuffer(this.colliderSet.raw.coContactShape(this.handle,c,o,l,r),s);return o.free(),l.free(),c.free(),h}contactCollider(t,e,i){return Sr.fromBuffer(this.colliderSet.raw.coContactCollider(this.handle,t.handle,e),i)}castRay(t,e,i){let r=T.intoRaw(t.origin),s=T.intoRaw(t.dir),o=this.colliderSet.raw.coCastRay(this.handle,r,s,e,i);return r.free(),s.free(),o}castRayAndGetNormal(t,e,i,r){let s=T.intoRaw(t.origin),o=T.intoRaw(t.dir),l=ps.fromBuffer(this.colliderSet.raw.coCastRayAndGetNormal(this.handle,s,o,e,i),r);return s.free(),o.free(),l}},Us;(function(n){n[n.Density=0]="Density",n[n.Mass=1]="Mass",n[n.MassProps=2]="MassProps"})(Us||(Us={}));var Ac=class n{constructor(t){this.enabled=!0,this.shape=t,this.massPropsMode=Us.Density,this.density=1,this.friction=.5,this.restitution=0,this.rotation=Ft.identity(),this.translation=T.zeros(),this.isSensor=!1,this.collisionGroups=4294967295,this.solverGroups=4294967295,this.frictionCombineRule=Ho.Average,this.restitutionCombineRule=Ho.Average,this.activeCollisionTypes=bu.DEFAULT,this.activeEvents=Ns.NONE,this.activeHooks=Ec.NONE,this.mass=0,this.centerOfMass=T.zeros(),this.contactForceEventThreshold=0,this.contactSkin=0,this.principalAngularInertia=T.zeros(),this.angularInertiaLocalFrame=Ft.identity()}static ball(t){let e=new gs(t);return new n(e)}static capsule(t,e){let i=new ys(t,e);return new n(i)}static segment(t,e){let i=new xs(t,e);return new n(i)}static triangle(t,e,i){let r=new vs(t,e,i);return new n(r)}static roundTriangle(t,e,i,r){let s=new Ss(t,e,i,r);return new n(s)}static polyline(t,e,i){let r=new Ms(t,e,i);return new n(r)}static voxels(t,e){let i=new Es(t,e);return new n(i)}static trimesh(t,e,i){let r=new Ts(t,e,i);return new n(r)}static cuboid(t,e,i){let r=new ws(t,e,i);return new n(r)}static roundCuboid(t,e,i,r){let s=new bs(t,e,i,r);return new n(s)}static heightfield(t,e,i,r,s){let o=new Rs(t,e,i,r,s);return new n(o)}static cylinder(t,e){let i=new Cs(t,e);return new n(i)}static roundCylinder(t,e,i){let r=new Ps(t,e,i);return new n(r)}static cone(t,e){let i=new Is(t,e);return new n(i)}static roundCone(t,e,i){let r=new Ds(t,e,i);return new n(r)}static convexHull(t){let e=new Mr(t,null);return new n(e)}static convexMesh(t,e){let i=new Mr(t,e);return new n(i)}static roundConvexHull(t,e){let i=new Er(t,null,e);return new n(i)}static roundConvexMesh(t,e,i){let r=new Er(t,e,i);return new n(r)}static compound(t,e,i,r){let s=new As(t,e,i,r);return new n(s)}static convexDecomposition(t,e,i,r){let s,o=r??0;if(i){let c=new Mn;i.alpha!==void 0&&(c.alpha=i.alpha),i.beta!==void 0&&(c.beta=i.beta),i.concavity!==void 0&&(c.concavity=i.concavity),i.planeDownsampling!==void 0&&(c.plane_downsampling=i.planeDownsampling),i.convexHullDownsampling!==void 0&&(c.convex_hull_downsampling=i.convexHullDownsampling),i.maxConvexHulls!==void 0&&(c.max_convex_hulls=i.maxConvexHulls),i.resolution!==void 0&&(c.resolution=i.resolution),i.convexHullApproximation!==void 0&&(c.convex_hull_approximation=i.convexHullApproximation),s=Zt.convexDecompositionWithParams(t,e,c,o),c.free()}else s=Zt.convexDecomposition(t,e,o);if(!s)return null;let l=xe.fromRawShape(s);return new n(l)}setTranslation(t,e,i){if(typeof t!="number"||typeof e!="number"||typeof i!="number")throw TypeError("The translation components must be numbers.");return this.translation={x:t,y:e,z:i},this}setRotation(t){return Ft.copy(this.rotation,t),this}setSensor(t){return this.isSensor=t,this}setEnabled(t){return this.enabled=t,this}setContactSkin(t){return this.contactSkin=t,this}setDensity(t){return this.massPropsMode=Us.Density,this.density=t,this}setMass(t){return this.massPropsMode=Us.Mass,this.mass=t,this}setMassProperties(t,e,i,r){return this.massPropsMode=Us.MassProps,this.mass=t,T.copy(this.centerOfMass,e),T.copy(this.principalAngularInertia,i),Ft.copy(this.angularInertiaLocalFrame,r),this}setRestitution(t){return this.restitution=t,this}setFriction(t){return this.friction=t,this}setFrictionCombineRule(t){return this.frictionCombineRule=t,this}setRestitutionCombineRule(t){return this.restitutionCombineRule=t,this}setCollisionGroups(t){return this.collisionGroups=t,this}setSolverGroups(t){return this.solverGroups=t,this}setActiveHooks(t){return this.activeHooks=t,this}setActiveEvents(t){return this.activeEvents=t,this}setActiveCollisionTypes(t){return this.activeCollisionTypes=t,this}setContactForceEventThreshold(t){return this.contactForceEventThreshold=t,this}};var gc=class{free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}constructor(t){this.raw=t||new ae,this.map=new Di,t&&t.forEachColliderHandle(e=>{this.map.set(e,new Ar(this,e,null))})}castClosure(t){return e=>{if(t)return t(this.get(e))}}finalizeDeserialization(t){this.map.forEach(e=>e.finalizeDeserialization(t))}createCollider(t,e,i){let r=i!=null&&i!=null;if(r&&isNaN(i))throw Error("Cannot create a collider with a parent rigid-body handle that is not a number.");let s=e.shape.intoRaw(),o=T.intoRaw(e.translation),l=Ft.intoRaw(e.rotation),c=T.intoRaw(e.centerOfMass),h=T.intoRaw(e.principalAngularInertia),u=Ft.intoRaw(e.angularInertiaLocalFrame),f=this.raw.createCollider(e.enabled,s,o,l,e.massPropsMode,e.mass,c,h,u,e.density,e.friction,e.restitution,e.frictionCombineRule,e.restitutionCombineRule,e.isSensor,e.collisionGroups,e.solverGroups,e.activeCollisionTypes,e.activeHooks,e.activeEvents,e.contactForceEventThreshold,e.contactSkin,r,r?i:0,t.raw);s.free(),o.free(),l.free(),c.free(),h.free(),u.free();let d=r?t.get(i):null,p=new Ar(this,f,d,e.shape);return this.map.set(f,p),p}createDeformableCollider(t,e,i,r,s){let o=i.shape.intoRaw(),l=T.intoRaw(i.translation),c=Ft.intoRaw(i.rotation),h=T.intoRaw(i.centerOfMass),u=T.intoRaw(i.principalAngularInertia),f=Ft.intoRaw(i.angularInertiaLocalFrame),d=this.raw.createDeformableCollider(i.enabled,o,l,c,i.massPropsMode,i.mass,h,u,f,i.density,i.friction,i.restitution,i.frictionCombineRule,i.restitutionCombineRule,i.isSensor,i.collisionGroups,i.solverGroups,i.activeCollisionTypes,i.activeHooks,i.activeEvents,i.contactForceEventThreshold,i.contactSkin,r.rawMode(),r.particles,r.eps,r.selfContacts,s,t.raw,e.raw);if(o.free(),l.free(),c.free(),h.free(),u.free(),f.free(),d===void 0)return null;let p=t.get(s),g=new Ar(this,d,p,i.shape);return this.map.set(d,g),g}mapNewColliders(t){this.raw.forEachColliderHandle(e=>{if(!this.map.get(e)){let i=this.raw.coParent(e),r=i===void 0?null:t.get(i);this.map.set(e,new Ar(this,e,r))}})}unmapRemovedColliders(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}remove(t,e,i,r,s){this.raw.remove(t,e.raw,i.raw,r.raw,s),this.unmap(t)}unmap(t){this.map.delete(t)}get(t){return this.map.get(t)}len(){return this.map.len()}contains(t){return this.get(t)!=null}forEach(t){this.map.forEach(t)}getAll(){return this.map.getAll()}};var Bp;(function(n){n[n.Volume=0]="Volume",n[n.Corotational=1]="Corotational",n[n.NeoHookean=2]="NeoHookean"})(Bp||(Bp={}));var Op;(function(n){n[n.Both=0]="Both",n[n.Compression=1]="Compression",n[n.Tension=2]="Tension"})(Op||(Op={}));var zp;(function(n){n[n.Constraints=0]="Constraints",n[n.Fem=1]="Fem"})(zp||(zp={}));var kp;(function(n){n[n.Keep=0]="Keep",n[n.StandDown=1]="StandDown",n[n.AlongNormal=2]="AlongNormal"})(kp||(kp={}));var Tc=class n{constructor(){n.copyFromRaw(this,new Hi,!0)}static fromRaw(t){let e=new n;return n.copyFromRaw(e,t,!0),e}static copyFromRaw(t,e,i){t.authoredVelocityMargin=e.authoredVelocityMargin,t.edgeSpeculation=e.edgeSpeculation,t.invertedCellDetection=e.invertedCellDetection,t.selfCrossingDetection=e.selfCrossingDetection,t.detectionMotionGating=e.detectionMotionGating,t.crossBodyDetection=e.crossBodyDetection,t.selfStandDown=e.selfStandDown,t.crossBodyExpelGate=e.crossBodyExpelGate,t.edgeStandDown=e.edgeStandDown,t.crossingRepulsion=e.crossingRepulsion,t.crossingRepulsionGuide=e.crossingRepulsionGuide,t.crossingRepulsionSelfGuide=e.crossingRepulsionSelfGuide,t.overlapConstraints=e.overlapConstraints,t.overlapRigid=e.overlapRigid,t.overlapSkipSelfTangled=e.overlapSkipSelfTangled,t.overlapEdgeStandDown=e.overlapEdgeStandDown,t.overlapSkinVolume=e.overlapSkinVolume,t.overlapSelfRegions=e.overlapSelfRegions,t.overlapNormalPush=e.overlapNormalPush,t.overlapMultiVolume=e.overlapMultiVolume,t.recoveryPace=e.recoveryPace,t.overlapConstraintPace=e.overlapConstraintPace,t.overlapKeptDepth=e.overlapKeptDepth,t.overlapProgressMargin=e.overlapProgressMargin,t.overlapSplit=e.overlapSplit,t.overlapPatience=e.overlapPatience,t.overlapPatchConstraints=e.overlapPatchConstraints,i&&e.free()}intoRaw(){let t=new Hi;return t.authoredVelocityMargin=this.authoredVelocityMargin,t.edgeSpeculation=this.edgeSpeculation,t.invertedCellDetection=this.invertedCellDetection,t.selfCrossingDetection=this.selfCrossingDetection,t.detectionMotionGating=this.detectionMotionGating,t.crossBodyDetection=this.crossBodyDetection,t.selfStandDown=this.selfStandDown,t.crossBodyExpelGate=this.crossBodyExpelGate,t.edgeStandDown=this.edgeStandDown,t.crossingRepulsion=this.crossingRepulsion,t.crossingRepulsionGuide=this.crossingRepulsionGuide,t.crossingRepulsionSelfGuide=this.crossingRepulsionSelfGuide,t.overlapConstraints=this.overlapConstraints,t.overlapRigid=this.overlapRigid,t.overlapSkipSelfTangled=this.overlapSkipSelfTangled,t.overlapEdgeStandDown=this.overlapEdgeStandDown,t.overlapSkinVolume=this.overlapSkinVolume,t.overlapSelfRegions=this.overlapSelfRegions,t.overlapNormalPush=this.overlapNormalPush,t.overlapMultiVolume=this.overlapMultiVolume,t.recoveryPace=this.recoveryPace,t.overlapConstraintPace=this.overlapConstraintPace,t.overlapKeptDepth=this.overlapKeptDepth,t.overlapProgressMargin=this.overlapProgressMargin,t.overlapSplit=this.overlapSplit,t.overlapPatience=this.overlapPatience,t.overlapPatchConstraints=this.overlapPatchConstraints,t}},Gp;(function(n){n[n.Direct=0]="Direct",n[n.DirectByPosition=1]="DirectByPosition",n[n.Skinned=2]="Skinned"})(Gp||(Gp={}));var yu=class n{constructor(){n.copyFromRaw(this,new gi,!0)}static uniform(t,e){let i=new n,r=gi.uniform(t,e);return n.copyFromRaw(i,r,!0),i}static fromRaw(t){let e=new n;return n.copyFromRaw(e,t,!0),e}static copyFromRaw(t,e,i){var r,s,o;t.edgeSoftness={naturalFrequency:e.edgeFrequency,dampingRatio:e.edgeDampingRatio},t.bendSoftness={naturalFrequency:e.bendFrequency,dampingRatio:e.bendDampingRatio},t.volumeSoftness={naturalFrequency:e.volumeFrequency,dampingRatio:e.volumeDampingRatio},t.shapeMatchingSoftness={naturalFrequency:e.shapeMatchingFrequency,dampingRatio:e.shapeMatchingDampingRatio},t.youngModulus=e.youngModulus,t.poissonRatio=e.poissonRatio,t.elasticDampingRatio=e.elasticDampingRatio,t.plasticYield=e.plasticYield,t.plasticCreep=e.plasticCreep,t.plasticMax=e.plasticMax,t.deformationDamping=e.deformationDamping,t.edgePlasticYield=e.edgePlasticYield,t.edgePlasticCreep=e.edgePlasticCreep,t.edgePlasticMax=e.edgePlasticMax,t.edgePlasticFlow=e.edgePlasticFlow,t.tearStrain=(r=e.tearStrain)!==null&&r!==void 0?r:null,t.tearForce=(s=e.tearForce)!==null&&s!==void 0?s:null,t.tearSmoothing=e.tearSmoothing,t.interiorStrength=e.interiorStrength,t.maxTearsPerStep=e.maxTearsPerStep,t.minPiece=(o=e.minPiece)!==null&&o!==void 0?o:null,i&&e.free()}intoRaw(){var t,e,i;let r=new gi;return r.edgeFrequency=this.edgeSoftness.naturalFrequency,r.edgeDampingRatio=this.edgeSoftness.dampingRatio,r.bendFrequency=this.bendSoftness.naturalFrequency,r.bendDampingRatio=this.bendSoftness.dampingRatio,r.volumeFrequency=this.volumeSoftness.naturalFrequency,r.volumeDampingRatio=this.volumeSoftness.dampingRatio,r.shapeMatchingFrequency=this.shapeMatchingSoftness.naturalFrequency,r.shapeMatchingDampingRatio=this.shapeMatchingSoftness.dampingRatio,r.youngModulus=this.youngModulus,r.poissonRatio=this.poissonRatio,r.elasticDampingRatio=this.elasticDampingRatio,r.plasticYield=this.plasticYield,r.plasticCreep=this.plasticCreep,r.plasticMax=this.plasticMax,r.deformationDamping=this.deformationDamping,r.edgePlasticYield=this.edgePlasticYield,r.edgePlasticCreep=this.edgePlasticCreep,r.edgePlasticMax=this.edgePlasticMax,r.edgePlasticFlow=this.edgePlasticFlow,r.tearStrain=(t=this.tearStrain)!==null&&t!==void 0?t:void 0,r.tearForce=(e=this.tearForce)!==null&&e!==void 0?e:void 0,r.tearSmoothing=this.tearSmoothing,r.interiorStrength=this.interiorStrength,r.maxTearsPerStep=this.maxTearsPerStep,r.minPiece=(i=this.minPiece)!==null&&i!==void 0?i:void 0,r}},Bs=class{constructor(t,e,i,r){this.rawSet=t,this.bodies=e,this.colliders=i,this.handle=r}finalizeDeserialization(t,e){this.bodies=t,this.colliders=e}isValid(){return this.rawSet.contains(this.handle)}topologyVersion(){return this.rawSet.sbTopologyVersion(this.handle)}numParticles(){return this.rawSet.sbNumParticles(this.handle)}particlePosition(t,e){return this.rawSet.sbParticlePosition(this.handle,t,O),T.fromBuffer(O,e)}particlePositions(){return this.rawSet.sbParticlePositions(this.handle)}particleVelocity(t,e){return this.rawSet.sbParticleVelocity(this.handle,t,O),T.fromBuffer(O,e)}particleVelocities(){return this.rawSet.sbParticleVelocities(this.handle)}particleRestPosition(t,e){return this.rawSet.sbParticleRestPosition(this.handle,t,O),T.fromBuffer(O,e)}particleMass(t){return this.rawSet.sbParticleMass(this.handle,t)}isParticlePinned(t){return this.rawSet.sbIsParticlePinned(this.handle,t)}isParticleOnSurface(t){return this.rawSet.sbIsParticleOnSurface(this.handle,t)}isParticleDamaged(t){return this.rawSet.sbIsParticleDamaged(this.handle,t)}setParticlePosition(t,e){let i=T.intoRaw(e);this.rawSet.sbSetParticlePosition(this.handle,t,i),i.free()}setParticleVelocity(t,e){let i=T.intoRaw(e);this.rawSet.sbSetParticleVelocity(this.handle,t,i),i.free()}setParticleKinematicTarget(t,e){let i=T.intoRaw(e);this.rawSet.sbSetParticleKinematicTarget(this.handle,t,i),i.free()}setParticlePinned(t,e){this.rawSet.sbSetParticlePinned(this.handle,t,e)}attachParticle(t,e){this.rawSet.sbAttachParticle(this.handle,t,e.handle,this.bodies.raw)}detachParticle(t){return this.rawSet.sbDetachParticle(this.handle,t)}numAttachments(){return this.rawSet.sbNumAttachments(this.handle)}attachmentParticle(t){return this.rawSet.sbAttachmentParticle(this.handle,t)}attachmentBody(t){return this.bodies.get(this.rawSet.sbAttachmentBody(this.handle,t))}numEdges(){return this.rawSet.sbNumEdges(this.handle)}edges(){return this.rawSet.sbEdges(this.handle)}edgeRestLength(t){return this.rawSet.sbEdgeRestLength(this.handle,t)}isEdgeBend(t){return this.rawSet.sbEdgeIsBend(this.handle,t)}edgeImpulse(t){return this.rawSet.sbEdgeImpulse(this.handle,t)}edgeStress(t){return this.rawSet.sbEdgeStress(this.handle,t)}edgePlasticStrain(t){return this.rawSet.sbEdgePlasticStrain(this.handle,t)}edgeTearResistance(t){return this.rawSet.sbEdgeTearResistance(this.handle,t)}numCells(){return this.rawSet.sbNumCells(this.handle)}cells(){return this.rawSet.sbCells(this.handle)}cellRestVolume(t){return this.rawSet.sbCellRestVolume(this.handle,t)}cellStress(t){return this.rawSet.sbCellStress(this.handle,t)}cellStiffnessScale(t){return this.rawSet.sbCellStiffnessScale(this.handle,t)}cellTearResistance(t){return this.rawSet.sbCellTearResistance(this.handle,t)}numDihedrals(){return this.rawSet.sbNumDihedrals(this.handle)}dihedrals(){return this.rawSet.sbDihedrals(this.handle)}dihedralRestAngle(t){return this.rawSet.sbDihedralRestAngle(this.handle,t)}boundary(){return this.rawSet.sbBoundary(this.handle)}material(){return yu.fromRaw(this.rawSet.sbMaterial(this.handle))}setMaterial(t){let e=t.intoRaw();this.rawSet.sbSetMaterial(this.handle,e),e.free()}cellModel(){return this.rawSet.sbCellModel(this.handle)}solver(){return this.rawSet.sbSolver(this.handle)}setSolver(t){this.rawSet.sbSetSolver(this.handle,t)}volumePreservationEnabled(){return this.rawSet.sbVolumePreservationEnabled(this.handle)}enableVolumePreservation(t){this.rawSet.sbEnableVolumePreservation(this.handle,t)}restVolume(){return this.rawSet.sbRestVolume(this.handle)}volume(){return this.rawSet.sbVolume(this.handle)}volumeFactor(){return this.rawSet.sbVolumeFactor(this.handle)}setVolumeFactor(t){this.rawSet.sbSetVolumeFactor(this.handle,t)}particleRadius(){return this.rawSet.sbParticleRadius(this.handle)}resetPlasticity(){this.rawSet.sbResetPlasticity(this.handle)}rootBody(){return this.bodies.get(this.rawSet.sbRootBody(this.handle))}origin(){let t=this.rawSet.sbOrigin(this.handle);return t===void 0?null:t}pieces(){return Array.from(this.rawSet.sbPieces(this.handle))}centerOfMass(t){return this.rawSet.sbCenterOfMass(this.handle,O),T.fromBuffer(O,t)}mass(){return this.rawSet.sbMass(this.handle)}isSleeping(){return this.rawSet.sbIsSleeping(this.handle)}wakeUp(){this.rawSet.sbWakeUp(this.handle)}isEnabled(){return this.rawSet.sbIsEnabled(this.handle)}setEnabled(t){this.rawSet.sbSetEnabled(this.handle,t)}setAdditionalPgsIterations(t){this.rawSet.sbSetAdditionalPgsIterations(this.handle,t)}linearDamping(){return this.rawSet.sbLinearDamping(this.handle)}gravityScale(){return this.rawSet.sbGravityScale(this.handle)}addForce(t,e){let i=T.intoRaw(t);this.rawSet.sbAddForce(this.handle,i,e),i.free()}addParticleForce(t,e,i){let r=T.intoRaw(e);this.rawSet.sbAddParticleForce(this.handle,t,r,i),r.free()}resetForces(t){this.rawSet.sbResetForces(this.handle,t)}applyImpulse(t,e){let i=T.intoRaw(t);this.rawSet.sbApplyImpulse(this.handle,i,e),i.free()}applyParticleImpulse(t,e,i){let r=T.intoRaw(e);this.rawSet.sbApplyParticleImpulse(this.handle,t,r,i),r.free()}applyImpulseAtPoint(t,e,i,r){let s=T.intoRaw(t),o=T.intoRaw(e);this.rawSet.sbApplyImpulseAtPoint(this.handle,s,o,i,r),s.free(),o.free()}applyRadialImpulse(t,e,i,r){let s=T.intoRaw(t);this.rawSet.sbApplyRadialImpulse(this.handle,s,e,i,r),s.free()}tearEdge(t){this.rawSet.sbTearEdge(this.handle,t)}tearCell(t){this.rawSet.sbTearCell(this.handle,t)}hasPendingTears(){return this.rawSet.sbHasPendingTears(this.handle)}numClusters(){return this.rawSet.sbNumClusters(this.handle)}isClusterLive(t){return this.rawSet.sbIsClusterLive(this.handle,t)}clusterProxy(t){let e=this.rawSet.sbClusterProxy(this.handle,t);return e===void 0?null:this.bodies.get(e)}clusterParticles(t){return this.rawSet.sbClusterParticles(this.handle,t)}clusterShapeMatchingEnabled(t){return this.rawSet.sbClusterShapeMatchingEnabled(this.handle,t)}enableClusterShapeMatching(t,e){this.rawSet.sbEnableClusterShapeMatching(this.handle,t,e)}setClusterStiffnessScale(t,e){this.rawSet.sbSetClusterStiffnessScale(this.handle,t,e)}setClusterEdgeSoftness(t,e){this.rawSet.sbSetClusterEdgeSoftness(this.handle,t,e?e.naturalFrequency:void 0,e?e.dampingRatio:void 0)}setClusterTearResistance(t,e){this.rawSet.sbSetClusterTearResistance(this.handle,t,e)}setClusterPinned(t,e){this.rawSet.sbSetClusterPinned(this.handle,t,e)}setClusterKinematicTarget(t,e,i){let r=T.intoRaw(e),s=Ft.intoRaw(i);this.rawSet.sbSetClusterKinematicTarget(this.handle,t,r,s),r.free(),s.free()}numMeshes(){return this.rawSet.sbNumMeshes(this.handle)}meshCluster(t){let e=this.rawSet.sbMeshCluster(this.handle,t);return e===void 0?null:e}meshCollider(t){let e=this.rawSet.sbMeshCollider(this.handle,t);return e===void 0?null:this.colliders.get(e)}isMeshSkinned(t){return this.rawSet.sbMeshIsSkinned(this.handle,t)}meshCollisionEnabled(t){return this.rawSet.sbMeshCollisionEnabled(this.handle,t)}isMeshOriented(t){return this.rawSet.sbMeshIsOriented(this.handle,t)}meshVertices(t){return this.rawSet.sbMeshVertices(this.handle,t)}meshIndices(t){return this.rawSet.sbMeshIndices(this.handle,t)}meshOfCollider(t){let e=this.rawSet.sbMeshOfCollider(this.handle,t.handle);return e===void 0?null:e}};var Ls=class{constructor(t){this.raw=t}free(){this.raw&&this.raw.free(),this.raw=void 0}softBody(){return this.raw.softBody()}tornEdges(){return this.raw.tornEdges()}tornCells(){return this.raw.tornCells()}removedEdges(){return this.raw.removedEdges()}splitParticles(){return this.raw.splitParticles()}insertedParticles(){return this.raw.insertedParticles()}seeds(){return this.raw.seeds()}numPieces(){return this.raw.numPieces()}pieceSoftBody(t){return this.raw.pieceSoftBody(t)}pieceParticles(t){return this.raw.pieceParticles(t)}pieceClusters(t){return this.raw.pieceClusters(t)}numClusterSplits(){return this.raw.numClusterSplits()}clusterSplitSource(t){return this.raw.clusterSplitSource(t)}clusterSplitSoftBody(t){return this.raw.clusterSplitSoftBody(t)}clusterSplitCluster(t){return this.raw.clusterSplitCluster(t)}clusterSplitProxy(t){return this.raw.clusterSplitProxy(t)}clusterSplitKeepsProxy(t){return this.raw.clusterSplitKeepsProxy(t)}numMovedJoints(){return this.raw.numMovedJoints()}movedJoint(t){return this.raw.movedJoint(t)}movedJointFrom(t){return this.raw.movedJointFrom(t)}movedJointTo(t){return this.raw.movedJointTo(t)}particleDestination(t){let e=this.raw.particleDestinationBody(t),i=this.raw.particleDestinationIndex(t);return e===void 0||i===void 0?null:{softBody:e,particle:i}}};var wc=class{constructor(t){this.raw=t||new Ii}free(){this.raw&&this.raw.free(),this.raw=void 0}get dt(){return this.raw.dt}get contact_erp(){return this.raw.contact_erp}get lengthUnit(){return this.raw.lengthUnit}get normalizedAllowedLinearError(){return this.raw.normalizedAllowedLinearError}get normalizedPredictionDistance(){return this.raw.normalizedPredictionDistance}get numSolverIterations(){return this.raw.numSolverIterations}get numInternalPgsIterations(){return this.raw.numInternalPgsIterations}get maxCcdSubsteps(){return this.raw.maxCcdSubsteps}get softBodiesResweepStrain(){return this.raw.softBodiesResweepStrain}get softBodiesMaxExtraSubsteps(){return this.raw.softBodiesMaxExtraSubsteps}get softBodiesContactStiffening(){return this.raw.softBodiesContactStiffening}get softBodiesRecovery(){return Tc.fromRaw(this.raw.softBodiesRecovery)}get softBodiesFemLinearTolerance(){return this.raw.softBodiesFemLinearTolerance}get softBodiesFemMaxLinearIterations(){return this.raw.softBodiesFemMaxLinearIterations}get softBodiesFemMaxDenseDofs(){return this.raw.softBodiesFemMaxDenseDofs}set dt(t){this.raw.dt=t}set softBodiesResweepStrain(t){this.raw.softBodiesResweepStrain=t}set softBodiesMaxExtraSubsteps(t){this.raw.softBodiesMaxExtraSubsteps=t}set softBodiesContactStiffening(t){this.raw.softBodiesContactStiffening=t}set softBodiesRecovery(t){let e=t.intoRaw();this.raw.softBodiesRecovery=e,e.free()}set softBodiesFemLinearTolerance(t){this.raw.softBodiesFemLinearTolerance=t}set softBodiesFemMaxLinearIterations(t){this.raw.softBodiesFemMaxLinearIterations=t}set softBodiesFemMaxDenseDofs(t){this.raw.softBodiesFemMaxDenseDofs=t}set contact_natural_frequency(t){this.raw.contact_natural_frequency=t}set lengthUnit(t){this.raw.lengthUnit=t}set normalizedAllowedLinearError(t){this.raw.normalizedAllowedLinearError=t}set normalizedPredictionDistance(t){this.raw.normalizedPredictionDistance=t}set numSolverIterations(t){this.raw.numSolverIterations=t}set numInternalPgsIterations(t){this.raw.numInternalPgsIterations=t}set maxCcdSubsteps(t){this.raw.maxCcdSubsteps=t}};var Vp;(function(n){n[n.Revolute=0]="Revolute",n[n.Fixed=1]="Fixed",n[n.Prismatic=2]="Prismatic",n[n.Rope=3]="Rope",n[n.Spring=4]="Spring",n[n.Spherical=5]="Spherical",n[n.Generic=6]="Generic"})(Vp||(Vp={}));var Hp;(function(n){n[n.AccelerationBased=0]="AccelerationBased",n[n.ForceBased=1]="ForceBased"})(Hp||(Hp={}));var Wp;(function(n){n[n.LinX=0]="LinX",n[n.LinY=1]="LinY",n[n.LinZ=2]="LinZ",n[n.AngX=3]="AngX",n[n.AngY=4]="AngY",n[n.AngZ=5]="AngZ"})(Wp||(Wp={}));var Xp;(function(n){n[n.LinX=1]="LinX",n[n.LinY=2]="LinY",n[n.LinZ=4]="LinZ",n[n.AngX=8]="AngX",n[n.AngY=16]="AngY",n[n.AngZ=32]="AngZ"})(Xp||(Xp={}));var Wi=class n{constructor(t,e,i){this.rawSet=t,this.bodySet=e,this.handle=i}static newTyped(t,e,i){switch(t.jointType(i)){case ui.Revolute:return new Eu(t,e,i);case ui.Prismatic:return new Mu(t,e,i);case ui.Fixed:return new xu(t,e,i);case ui.Spring:return new Su(t,e,i);case ui.Rope:return new vu(t,e,i);case ui.Spherical:return new Tu(t,e,i);case ui.Generic:return new Au(t,e,i);default:return new n(t,e,i)}}finalizeDeserialization(t){this.bodySet=t}isValid(){return this.rawSet.contains(this.handle)}body1(){return this.bodySet.get(this.rawSet.jointBodyHandle1(this.handle))}body2(){return this.bodySet.get(this.rawSet.jointBodyHandle2(this.handle))}type(){return this.rawSet.jointType(this.handle)}frameX1(t){return this.rawSet.jointFrameX1(this.handle,O),Ft.fromBuffer(O,t)}frameX2(t){return this.rawSet.jointFrameX2(this.handle,O),Ft.fromBuffer(O,t)}anchor1(t){return this.rawSet.jointAnchor1(this.handle,O),T.fromBuffer(O,t)}anchor2(t){return this.rawSet.jointAnchor2(this.handle,O),T.fromBuffer(O,t)}setAnchor1(t){let e=T.intoRaw(t);this.rawSet.jointSetAnchor1(this.handle,e),e.free()}setAnchor2(t){let e=T.intoRaw(t);this.rawSet.jointSetAnchor2(this.handle,e),e.free()}setFrameX1(t){let e=Ft.intoRaw(t);this.rawSet.jointSetFrameX1(this.handle,e),e.free()}setFrameX2(t){let e=Ft.intoRaw(t);this.rawSet.jointSetFrameX2(this.handle,e),e.free()}setLocalFrame1(t,e){let i=T.intoRaw(t),r=Ft.intoRaw(e);this.rawSet.jointSetLocalFrame1(this.handle,i,r),i.free(),r.free()}setLocalFrame2(t,e){let i=T.intoRaw(t),r=Ft.intoRaw(e);this.rawSet.jointSetLocalFrame2(this.handle,i,r),i.free(),r.free()}setContactsEnabled(t){this.rawSet.jointSetContactsEnabled(this.handle,t)}contactsEnabled(){return this.rawSet.jointContactsEnabled(this.handle)}},Rc=class extends Wi{limitsEnabled(){return this.rawSet.jointLimitsEnabled(this.handle,this.rawAxis())}limitsMin(){return this.rawSet.jointLimitsMin(this.handle,this.rawAxis())}limitsMax(){return this.rawSet.jointLimitsMax(this.handle,this.rawAxis())}setLimits(t,e){this.rawSet.jointSetLimits(this.handle,this.rawAxis(),t,e)}configureMotorModel(t){this.rawSet.jointConfigureMotorModel(this.handle,this.rawAxis(),t)}setMotorMaxForce(t){this.rawSet.jointSetMotorMaxForce(this.handle,this.rawAxis(),t)}configureMotorVelocity(t,e){this.rawSet.jointConfigureMotorVelocity(this.handle,this.rawAxis(),t,e)}configureMotorPosition(t,e,i){this.rawSet.jointConfigureMotorPosition(this.handle,this.rawAxis(),t,e,i)}configureMotor(t,e,i,r){this.rawSet.jointConfigureMotor(this.handle,this.rawAxis(),t,e,i,r)}},xu=class extends Wi{},vu=class extends Wi{},Su=class extends Wi{},Mu=class extends Rc{rawAxis(){return Qn.LinX}},Eu=class extends Rc{rawAxis(){return Qn.AngX}},Au=class extends Wi{},Tu=class extends Wi{configureMotorModel(t,e){this.rawSet.jointConfigureMotorModel(this.handle,t,e)}setMotorMaxForce(t,e){this.rawSet.jointSetMotorMaxForce(this.handle,t,e)}configureMotorVelocity(t,e,i){this.rawSet.jointConfigureMotorVelocity(this.handle,t,e,i)}configureMotorPosition(t,e,i,r){this.rawSet.jointConfigureMotorPosition(this.handle,t,e,i,r)}configureMotor(t,e,i,r,s){this.rawSet.jointConfigureMotor(this.handle,t,e,i,r,s)}};var bc=class{free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}constructor(t){this.raw=t||new je,this.map=new Di,t&&t.forEachJointHandle(e=>{this.map.set(e,Wi.newTyped(t,null,e))})}finalizeDeserialization(t){this.map.forEach(e=>e.finalizeDeserialization(t))}createJoint(t,e,i,r,s){let o=e.intoRaw(),l=this.raw.createJoint(o,i,r,s);o.free();let c=Wi.newTyped(this.raw,t,l);return this.map.set(l,c),c}remove(t,e){this.raw.remove(t,e),this.unmap(t)}forEachJointHandleAttachedToRigidBody(t,e){this.raw.forEachJointAttachedToRigidBody(t,e)}unmap(t){this.map.delete(t)}unmapRemovedJoints(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}getAll(){return this.map.getAll()}};var tr=class n{constructor(t,e){this.rawSet=t,this.handle=e}static newTyped(t,e){switch(t.jointType(e)){case ui.Revolute:return new Pu(t,e);case ui.Prismatic:return new Cu(t,e);case ui.Fixed:return new Ru(t,e);case ui.Spherical:return new Iu(t,e);default:return new n(t,e)}}isValid(){return this.rawSet.contains(this.handle)}setContactsEnabled(t){this.rawSet.jointSetContactsEnabled(this.handle,t)}contactsEnabled(){return this.rawSet.jointContactsEnabled(this.handle)}},Cc=class extends tr{},Ru=class extends tr{},Cu=class extends Cc{rawAxis(){return Qn.LinX}},Pu=class extends Cc{rawAxis(){return Qn.AngX}},Iu=class extends tr{};var yc=class{free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}constructor(t){this.raw=t||new Ze,this.map=new Di,t&&t.forEachJointHandle(e=>{this.map.set(e,tr.newTyped(this.raw,e))})}createJoint(t,e,i,r){let s=t.intoRaw(),o=this.raw.createJoint(s,e,i,r);s.free();let l=tr.newTyped(this.raw,o);return this.map.set(o,l),l}remove(t,e){this.raw.remove(t,e),this.map.delete(t)}unmap(t){this.map.delete(t)}unmapRemovedJoints(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}forEachJointHandleAttachedToRigidBody(t,e){this.raw.forEachJointAttachedToRigidBody(t,e)}getAll(){return this.map.getAll()}};var Ho;(function(n){n[n.Average=0]="Average",n[n.Min=1]="Min",n[n.Multiply=2]="Multiply",n[n.Max=3]="Max"})(Ho||(Ho={}));var xc=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t){this.raw=t||new on}};var vc=class{free(){this.raw&&this.raw.free(),this.raw=void 0}constructor(t){this.raw=t||new Je}forEachActiveRigidBodyHandle(t){this.raw.forEachActiveRigidBodyHandle(t)}};var Sc=class{free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}constructor(t){this.raw=t||new si,this.map=new Di,t&&t.forEachSoftBodyHandle(e=>{this.map.set(e,new Bs(t,null,null,e))})}finalizeDeserialization(t,e){this.map.forEach(i=>i.finalizeDeserialization(t,e))}createSoftBody(t,e,i){let r=i.intoRaw(),s=this.raw.insert(r,t.raw,e.raw);r.free(),t.mapNewBodies(e),e.mapNewColliders(t);let o=new Bs(this.raw,t,e,s);return o.userData=i.userData,this.map.set(s,o),o}remove(t,e,i,r,s,o){this.raw.remove(t,e.raw,i.raw,r.raw,s.raw,o.raw),this.map.delete(t),i.unmapRemovedBodies(),r.unmapRemovedColliders(),s.unmapRemovedJoints(),o.unmapRemovedJoints()}addCluster(t,e,i,r){let s=this.raw.addCluster(t,Uint32Array.from(e),i.raw,r.raw);return i.mapNewBodies(r),s===void 0?null:s}removeCluster(t,e,i,r,s,o,l){let c=this.raw.removeCluster(t,e,i.raw,r.raw,s.raw,o.raw,l.raw);return r.unmapRemovedBodies(),s.unmapRemovedColliders(),o.unmapRemovedJoints(),l.unmapRemovedJoints(),c}tear(t,e,i,r,s,o,l,c){let h=this.raw.tear(t,Uint32Array.from(e),Uint32Array.from(i),r.raw,s.raw,o.raw,l.raw,c.raw);return this.finishTopologyChange(h,s,o,l,c)}cut(t,e,i,r,s,o,l){let c=[];for(let u of e)c.push(u.x,u.y),c.push(u.z);let h=this.raw.cut(t,Float32Array.from(c),i.raw,r.raw,s.raw,o.raw,l.raw);return this.finishTopologyChange(h,r,s,o,l)}finishTopologyChange(t,e,i,r,s){return t?(this.mapNewSoftBodies(e,i),e.mapNewBodies(i),i.mapNewColliders(e),e.unmapRemovedBodies(),i.unmapRemovedColliders(),r.unmapRemovedJoints(),s.unmapRemovedJoints(),new Ls(t)):null}mapNewSoftBodies(t,e){this.raw.forEachSoftBodyHandle(i=>{this.map.get(i)||this.map.set(i,new Bs(this.raw,t,e,i))})}wakeUp(t,e,i){this.raw.wakeUp(t,e.raw,i)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}getAll(){return this.map.getAll()}};async function YA(n){if(!n.ok)throw Error("Could not load physics");let t={"./rapier_wasm3d_bg.js":pu},e=WebAssembly.instantiateStreaming&&n.headers.get("content-type")?.includes("application/wasm")?await WebAssembly.instantiateStreaming(n,t):await WebAssembly.instantiate(await n.arrayBuffer(),t);return fu(e.instance.exports),{World:Fs,RigidBodyDesc:sc,ColliderDesc:Ac,ActiveEvents:Ns,EventQueue:Mc}}export{rs as ACESFilmicToneMapping,ns as AdditiveBlending,Yh as BokehPass,Ri as BufferAttribute,yi as BufferGeometry,Ga as CanvasTexture,Ut as Color,Jr as DataTexture,nl as DirectionalLight,zi as DoubleSide,tf as DynamicDrawUsage,Xh as EffectComposer,Ji as Euler,qe as Float32BufferAttribute,Ia as FogExp2,Fn as Group,el as HemisphereLight,Fa as InstancedMesh,ro as LineBasicMaterial,Oa as LineSegments,ni as LinearFilter,tn as LinearMipmapLinearFilter,lf as MathUtils,ue as Matrix4,li as Mesh,cr as MeshBasicMaterial,Ha as MeshPhysicalMaterial,jh as OutputPass,Po as PMREMGenerator,pi as PerspectiveCamera,Kr as PlaneGeometry,ka as Points,Oi as Quaternion,Pi as RGBAFormat,qh as RenderPass,js as RepeatWrapping,fi as SRGBColorSpace,Da as Scene,De as ShaderMaterial,Do as ShaderPass,Lo as UnrealBloomPass,Vt as Vector2,H as Vector3,Hh as WebGLRenderer,YA as physics};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
