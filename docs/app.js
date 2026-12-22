var Lh=0,Ll=1,Dh=2;var Mr=1,Nh=2,Fs=3,Ii=0,on=1,Dn=2,ns=0,Us=1,Sr=2,Dl=3,Nl=4,br=5;var is=100,Fh=101,Uh=102,Oh=103,Bh=104,Os=200,xi=201,zh=202,kh=203,wr=204,Tr=205,Gh=206,Vh=207,Hh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Jh=214,ya=0,Ma=1,Sa=2,Es=3,ba=4,wa=5,Ta=6,Aa=7,Fl=0,Kh=1,$h=2,ai=0,Ul=1,Ol=2,Bl=3,zl=4,kl=5,Gl=6,Vl=7;var Hl=300,_i=301,Li=302,Ar=303,Er=304,Ki=1e3,Rn=1001,Rs=1002,ge=1003,Ka=1004;var Wl=1005;var Ie=1006,jh=1007;var Nn=1008;var ln=1009,Xl=1010,ql=1011,Bs=1012,$a=1013,Mn=1014,Fn=1015,cn=1016,ja=1017,Qa=1018,ss=1020,Yl=35902,Zl=35899,Jl=1021,Kl=1022,pn=1023,ii=1026,oi=1027,zs=1028,to=1029,Di=1030,eo=1031;var no=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,Lr=37490,fo=37491,po=37808,mo=37809,go=37810,xo=37811,_o=37812,vo=37813,yo=37814,Mo=37815,So=37816,bo=37817,wo=37818,To=37819,Ao=37820,Eo=37821,Ro=36492,Co=36494,Po=36495,Io=36283,Lo=36284,Dr=36285,Do=36286;var nr=2300,Ea=2301,_a=2302,Tl=2303,Al=2400,El=2401,Rl=2402;var Qh=3200;var $l=0,tu=1,hn="",Xe="srgb",$i="srgb-linear",ir="linear",le="srgb";var va=7680;var eu=519,nu=512,iu=513,su=514,Nr=515,ru=516,au=517,jl=518,Ql=519,ou=35044,tc=35048;var ec="300 es",Cn=2e3,sr=2001;function Zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jd.Float16Array=Float16Array);function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=rr("canvas");return i.style.display="block",i}var ah={},Cs=null;function nc(...i){let t="THREE."+i.shift();Cs?Cs("log",t,...i):console.log(t,...i)}function cu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=cu(i);let t="THREE."+i.shift();if(Cs)Cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=cu(i);let t="THREE."+i.shift();if(Cs)Cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in ah||(ah[t]=!0,Bt(...i))}function hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uu={[ya]:ya,[Sa]:Ta,[ba]:ba,[Es]:wa,[Ma]:Ma,[Ta]:Sa,[Aa]:Aa,[wa]:Es},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,Ra=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function $d(i,t){return(i%t+t)%t}function il(i,t,e){return(1-e)*i+e*t}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var lc=class lc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lc.prototype.isVector2=!0;var Wt=lc,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],p=n[s+2],g=n[s+3],d=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(g!==v||l!==d||c!==m||p!==x){let f=l*d+c*m+p*x+g*v;f<0&&(d=-d,m=-m,x=-x,v=-v,f=-f);let h=1-o;if(f<.9995){let _=Math.acos(f),M=Math.sin(_);h=Math.sin(h*_)/M,o=Math.sin(o*_)/M,l=l*h+d*o,c=c*h+m*o,p=p*h+x*o,g=g*h+v*o}else{l=l*h+d*o,c=c*h+m*o,p=p*h+x*o,g=g*h+v*o;let _=1/Math.sqrt(l*l+c*c+p*p+g*g);l*=_,c*=_,p*=_,g*=_}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],p=n[s+3],g=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+p*g+l*m-c*d,t[e+1]=l*x+p*d+c*g-o*m,t[e+2]=c*x+p*m+o*d-l*g,t[e+3]=p*x-o*g-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),p=o(s/2),g=o(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*p*g+c*m*x,this._y=c*m*g-d*p*x,this._z=c*p*x+d*m*g,this._w=c*p*g-d*m*x;break;case"YXZ":this._x=d*p*g+c*m*x,this._y=c*m*g-d*p*x,this._z=c*p*x-d*m*g,this._w=c*p*g+d*m*x;break;case"ZXY":this._x=d*p*g-c*m*x,this._y=c*m*g+d*p*x,this._z=c*p*x+d*m*g,this._w=c*p*g-d*m*x;break;case"ZYX":this._x=d*p*g-c*m*x,this._y=c*m*g+d*p*x,this._z=c*p*x-d*m*g,this._w=c*p*g+d*m*x;break;case"YZX":this._x=d*p*g+c*m*x,this._y=c*m*g+d*p*x,this._z=c*p*x-d*m*g,this._w=c*p*g-d*m*x;break;case"XZY":this._x=d*p*g-c*m*x,this._y=c*m*g-d*p*x,this._z=c*p*x+d*m*g,this._w=c*p*g+d*m*x;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],p=e[6],g=e[10],d=n+o+g;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(p-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(p-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+p)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,p=e._w;return this._x=n*p+a*o+s*c-r*l,this._y=s*p+a*l+r*o-n*c,this._z=r*p+a*c+n*l-s*o,this._w=a*p-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),p=Math.sin(c);l=Math.sin(l*c)/p,e=Math.sin(e*c)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cc=class cc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),p=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*p,this.y=n+l*p+o*c-r*g,this.z=s+l*g+r*p-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sl.copy(this).projectOnVector(t),this.sub(sl)}reflect(t){return this.sub(sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;var H=cc,sl=new H,oh=new dn,hc=class hc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],p=n[4],g=n[7],d=n[2],m=n[5],x=n[8],v=s[0],f=s[3],h=s[6],_=s[1],M=s[4],y=s[7],b=s[2],S=s[5],u=s[8];return r[0]=a*v+o*_+l*b,r[3]=a*f+o*M+l*S,r[6]=a*h+o*y+l*u,r[1]=c*v+p*_+g*b,r[4]=c*f+p*M+g*S,r[7]=c*h+p*y+g*u,r[2]=d*v+m*_+x*b,r[5]=d*f+m*M+x*S,r[8]=d*h+m*y+x*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],p=t[8];return e*a*p-e*o*c-n*r*p+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],p=t[8],g=p*a-o*c,d=o*l-p*r,m=c*r-a*l,x=e*g+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=g*v,t[1]=(s*c-p*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(p*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hc.prototype.isMatrix3=!0;var zt=hc,rl=new zt,lh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var jt=tf();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=rr("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ef=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var nf=0,ol=new H,Ye=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Ie,a=Nn,o=pn,l=ln,c=i.DEFAULT_ANISOTROPY,p=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Fr(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Rs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Rs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Hl;Ye.DEFAULT_ANISOTROPY=1;var uc=class uc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],p=l[4],g=l[8],d=l[1],m=l[5],x=l[9],v=l[2],f=l[6],h=l[10];if(Math.abs(p-d)<.01&&Math.abs(g-v)<.01&&Math.abs(x-f)<.01){if(Math.abs(p+d)<.1&&Math.abs(g+v)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,b=(h+1)/2,S=(p+d)/4,u=(g+v)/4,w=(x+f)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=u/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=u/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((f-x)*(f-x)+(g-v)*(g-v)+(d-p)*(d-p));return Math.abs(_)<.001&&(_=1),this.x=(f-x)/_,this.y=(g-v)/_,this.z=(d-p)/_,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uc.prototype.isVector4=!0;var re=uc,Pa=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ja=class Ja{constructor(t,e,n,s,r,a,o,l,c,p,g,d,m,x,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,p,g,d,m,x,v,f)}set(t,e,n,s,r,a,o,l,c,p,g,d,m,x,v,f){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=p,h[10]=g,h[14]=d,h[3]=m,h[7]=x,h[11]=v,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ja().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let d=a*p,m=a*g,x=o*p,v=o*g;e[0]=l*p,e[4]=-l*g,e[8]=c,e[1]=m+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*p,m=l*g,x=c*p,v=c*g;e[0]=d+v*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*g,e[5]=a*p,e[9]=-o,e[2]=m*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*p,m=l*g,x=c*p,v=c*g;e[0]=d-v*o,e[4]=-a*g,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*p,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*p,m=a*g,x=o*p,v=o*g;e[0]=l*p,e[4]=x*c-m,e[8]=d*c+v,e[1]=l*g,e[5]=v*c+d,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*p,e[4]=v-d*g,e[8]=x*g+m,e[1]=g,e[5]=a*p,e[9]=-o*p,e[2]=-c*p,e[6]=m*g+x,e[10]=d-v*g}else if(t.order==="XZY"){let d=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*p,e[4]=-g,e[8]=c*p,e[1]=d*g+v,e[5]=a*p,e[9]=m*g-x,e[2]=x*g-m,e[6]=o*p,e[10]=v*g+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,rf)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),bi.crossVectors(n,_n),bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),bi.crossVectors(n,_n)),bi.normalize(),Xr.crossVectors(_n,bi),s[0]=bi.x,s[4]=Xr.x,s[8]=_n.x,s[1]=bi.y,s[5]=Xr.y,s[9]=_n.y,s[2]=bi.z,s[6]=Xr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],p=n[1],g=n[5],d=n[9],m=n[13],x=n[2],v=n[6],f=n[10],h=n[14],_=n[3],M=n[7],y=n[11],b=n[15],S=s[0],u=s[4],w=s[8],C=s[12],E=s[1],L=s[5],N=s[9],I=s[13],U=s[2],G=s[6],X=s[10],O=s[14],q=s[3],V=s[7],$=s[11],dt=s[15];return r[0]=a*S+o*E+l*U+c*q,r[4]=a*u+o*L+l*G+c*V,r[8]=a*w+o*N+l*X+c*$,r[12]=a*C+o*I+l*O+c*dt,r[1]=p*S+g*E+d*U+m*q,r[5]=p*u+g*L+d*G+m*V,r[9]=p*w+g*N+d*X+m*$,r[13]=p*C+g*I+d*O+m*dt,r[2]=x*S+v*E+f*U+h*q,r[6]=x*u+v*L+f*G+h*V,r[10]=x*w+v*N+f*X+h*$,r[14]=x*C+v*I+f*O+h*dt,r[3]=_*S+M*E+y*U+b*q,r[7]=_*u+M*L+y*G+b*V,r[11]=_*w+M*N+y*X+b*$,r[15]=_*C+M*I+y*O+b*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],p=t[2],g=t[6],d=t[10],m=t[14],x=t[3],v=t[7],f=t[11],h=t[15],_=l*m-c*d,M=o*m-c*g,y=o*d-l*g,b=a*m-c*p,S=a*d-l*p,u=a*g-o*p;return e*(v*_-f*M+h*y)-n*(x*_-f*b+h*S)+s*(x*M-v*b+h*u)-r*(x*y-v*S+f*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],p=t[10];return e*(a*p-o*c)-n*(r*p-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],p=t[8],g=t[9],d=t[10],m=t[11],x=t[12],v=t[13],f=t[14],h=t[15],_=e*o-n*a,M=e*l-s*a,y=e*c-r*a,b=n*l-s*o,S=n*c-r*o,u=s*c-r*l,w=p*v-g*x,C=p*f-d*x,E=p*h-m*x,L=g*f-d*v,N=g*h-m*v,I=d*h-m*f,U=_*I-M*N+y*L+b*E-S*C+u*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(o*I-l*N+c*L)*G,t[1]=(s*N-n*I-r*L)*G,t[2]=(v*u-f*S+h*b)*G,t[3]=(d*S-g*u-m*b)*G,t[4]=(l*E-a*I-c*C)*G,t[5]=(e*I-s*E+r*C)*G,t[6]=(f*y-x*u-h*M)*G,t[7]=(p*u-d*y+m*M)*G,t[8]=(a*N-o*E+c*w)*G,t[9]=(n*E-e*N-r*w)*G,t[10]=(x*S-v*y+h*_)*G,t[11]=(g*y-p*S-m*_)*G,t[12]=(o*C-a*L-l*w)*G,t[13]=(e*L-n*C+s*w)*G,t[14]=(v*M-x*b-f*_)*G,t[15]=(p*b-g*M+d*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,p=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,p*o+n,p*l-s*a,0,c*l-s*o,p*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,p=a+a,g=o+o,d=r*c,m=r*p,x=r*g,v=a*p,f=a*g,h=o*g,_=l*c,M=l*p,y=l*g,b=n.x,S=n.y,u=n.z;return s[0]=(1-(v+h))*b,s[1]=(m+y)*b,s[2]=(x-M)*b,s[3]=0,s[4]=(m-y)*S,s[5]=(1-(d+h))*S,s[6]=(f+_)*S,s[7]=0,s[8]=(x+M)*u,s[9]=(f-_)*u,s[10]=(1-(d+v))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,p=1/o,g=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=p,Gn.elements[5]*=p,Gn.elements[6]*=p,Gn.elements[8]*=g,Gn.elements[9]*=g,Gn.elements[10]*=g,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,p=2*r/(e-t),g=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Cn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===sr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,l=!1){let c=this.elements,p=2/(e-t),g=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Cn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===sr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ja.prototype.isMatrix4=!0;var ie=Ja,ps=new H,Gn=new ie,sf=new H(0,0,0),rf=new H(1,1,1),bi=new H,Xr=new H,_n=new H,hh=new ie,uh=new dn,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],p=s[9],g=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,m),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},af=0,dh=new H,ms=new dn,ui=new ie,qr=new H,js=new H,of=new H,lf=new dn,fh=new H(1,0,0),ph=new H(0,1,0),mh=new H(0,0,1),gh={type:"added"},cf={type:"removed"},gs={type:"childadded",child:null},ll={type:"childremoved",child:null},cl=!0,hl=!0,qn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Pn,n=new dn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=cl,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(js,qr,this.up):ui.lookAt(qr,js,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ui),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),gs.child=t,this.dispatchEvent(gs),gs.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cf),ll.child=t,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),p=a(t.images),g=a(t.shapes),d=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let p=o[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=t}};qn.DEFAULT_UP=new H(0,1,0);var Ji=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,n),h=this._getHandJoint(c,v);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let p=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=p.position.distanceTo(g.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=$d(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ul(a,r,t+1/3),this.g=ul(a,r,t),this.b=ul(a,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return jt.workingToColorSpace(tn.copy(this),t),Math.round(Qt(tn.r*255,0,255))*65536+Math.round(Qt(tn.g*255,0,255))*256+Math.round(Qt(tn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,p=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=p<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Xe){jt.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Wi),Vn.s===0&&(Vn.h=Wi.h),Wi.s===0&&(Wi.h=Vn.h);let n=il(Vn.h,Wi.h,e),s=il(Vn.s,Wi.s,e),r=il(Vn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new te;te.NAMES=du;var ji=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new H,di=new H,dl=new H,fi=new H,xs=new H,_s=new H,xh=new H,fl=new H,pl=new H,ml=new H,gl=new re,xl=new re,_l=new re,lr=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),di.subVectors(n,e),dl.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(di),l=Hn.dot(dl),c=di.dot(di),p=di.dot(dl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let d=1/g,m=(c*l-o*p)*d,x=(a*p-o*l)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),di.subVectors(t,e),Hn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),_s.subVectors(r,n),fl.subVectors(t,n);let l=xs.dot(fl),c=_s.dot(fl);if(l<=0&&c<=0)return e.copy(n);pl.subVectors(t,s);let p=xs.dot(pl),g=_s.dot(pl);if(p>=0&&g<=p)return e.copy(s);let d=l*g-p*c;if(d<=0&&l>=0&&p<=0&&l-p>0)return a=l/(l-p),e.copy(n).addScaledVector(xs,a);ml.subVectors(t,r);let m=xs.dot(ml),x=_s.dot(ml);if(x>=0&&m<=x)return e.copy(r);let v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(_s,o);let f=p*x-m*g;if(f<=0&&g-p>=0&&m-x>=0)return xh.subVectors(r,s),o=(g-p)/(g-p+(m-x)),e.copy(s).addScaledVector(xh,o);let h=1/(f+v+d);return a=v*h,o=d*h,e.copy(n).addScaledVector(xs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qs),Zr.subVectors(this.max,Qs),vs.subVectors(t.a,Qs),ys.subVectors(t.b,Qs),Ms.subVectors(t.c,Qs),!vl(uf,vs,ys,Ms,Zr)))return!1;wi.subVectors(ys,vs),Ti.subVectors(Ms,ys),Xi.subVectors(vs,Ms);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return vl(e,vs,ys,Ms,Zr)?(Jr.crossVectors(wi,Ti),e=[Jr.x,Jr.y,Jr.z],vl(e,vs,ys,Ms,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new H,new H,new H,new H,new H,new H,new H,new H],Wn=new H,Yr=new ri,vs=new H,ys=new H,Ms=new H,wi=new H,Ti=new H,Xi=new H,Qs=new H,Zr=new H,Jr=new H,qi=new H,uf=[1,0,0,0,1,0,0,0,1];function vl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),p=n.dot(qi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>o)return!1}return!0}var Pe=new H,Kr=new Wt,df=0,Ae=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qd(t,this.array)}};var cr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},ff=new ri,tr=new H,yl=new H,Yn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(yl)),this.expandByPoint(tr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pf=0,En=new ie,Ml=new qn,Ss=new H,vn=new ri,er=new ri,ti=new H,$r=new H,jr=new H,nn=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,vn.min),jr.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?($r.addVectors(vn.min,er.min),jr.addVectors(vn.max,er.max),vn.expandByPoint($r),vn.expandByPoint(jr)):(vn.expandByPoint(er.min),vn.expandByPoint(er.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)ti.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),ti.add(Ss)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ae(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new H,l[C]=new H;let p=new H,g=new H,d=new H,m=new Wt,x=new Wt,v=new Wt,f=new H,h=new H;function _(C,E,L){c[C]=c[E]=c[L]=1,p.fromBufferAttribute(n,C),g.fromBufferAttribute(n,E),d.fromBufferAttribute(n,L),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),g.sub(p),d.sub(p),x.sub(m),v.sub(m);let N=1/(x.x*v.y-v.x*x.y);isFinite(N)&&(f.copy(g).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(N),h.copy(d).multiplyScalar(x.x).addScaledVector(g,-v.x).multiplyScalar(N),o[C].add(f),o[E].add(f),o[L].add(f),l[C].add(h),l[E].add(h),l[L].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,E=M.length;C<E;++C){let L=M[C],N=L.start,I=L.count;for(let U=N,G=Math.min(t.count,N+I);U<G;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new H,b=new H,S=new H,u=new H;function w(C){S.fromBufferAttribute(s,C),u.copy(S);let E=o[C];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(u.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(u,y).normalize()),b.crossVectors(u,E);let N=b.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,E=n.count;C<E;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,p=new H,g=new H;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),p.subVectors(a,r),g.subVectors(s,r),p.cross(g),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(p),l.add(p),c.add(p),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),p.subVectors(a,r),g.subVectors(s,r),p.cross(g),n.setXYZ(d+0,p.x,p.y,p.z),n.setXYZ(d+1,p.x,p.y,p.z),n.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,p=o.itemSize,g=o.normalized,d=new c.constructor(l.length*p),m=0,x=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*p;for(let h=0;h<p;h++)d[x++]=c[m++]}return new Ae(d,p,g)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let p=0,g=c.length;p<g;p++){let d=c[p],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let g=0,d=c.length;g<d;g++){let m=c[g];p.push(m.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],g=r[c];for(let d=0,m=g.length;d<m;d++)p.push(g[d].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,p=a.length;c<p;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new H,mf=new H,gf=new zt,Xn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gf.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xf=0,Ei=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Us,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wr,this.blendDst=Tr,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mi=new H,bl=new H,Qr=new H,ta=new H,ur=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=ta.dot(this.direction),l=-ta.dot(Qr),c=ta.lengthSq(),p=Math.abs(1-a*a),g,d,m,x;if(p>0)if(g=a*l-o,d=a*o-l,x=r*p,g>=0)if(d>=-x)if(d<=x){let v=1/p;g*=v,d*=v,m=g*(g+a*d+2*o)+d*(a*g+d+2*l)+c}else d=r,g=Math.max(0,-(a*d+o)),m=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(a*d+o)),m=-g*g+d*(d+2*l)+c;else d<=-x?(g=Math.max(0,-(-a*r+o)),d=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+d*(d+2*l)+c):d<=x?(g=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(g=Math.max(0,-(a*r+o)),d=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+d*(d+2*l)+c);else d=a>0?-r:r,g=Math.max(0,-(a*d+o)),m=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(bl).addScaledVector(Qr,d),m}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),p>=0?(r=(t.min.y-d.y)*p,a=(t.max.y-d.y)*p):(r=(t.max.y-d.y)*p,a=(t.min.y-d.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-d.z)*g,l=(t.max.z-d.z)*g):(o=(t.max.z-d.z)*g,l=(t.min.z-d.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,p=o.z,g=t.x-a.x,d=t.y-a.y,m=t.z-a.z,x=e.x-a.x,v=e.y-a.y,f=e.z-a.z,h=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(p),u,w,C,E,L,N,I,U,G,X,O,q;if(y>=b&&y>=S?(C=l,N=g,G=x,q=h,l>=0?(u=c,w=p,E=d,L=m,I=v,U=f,X=_,O=M):(u=p,w=c,E=m,L=d,I=f,U=v,X=M,O=_)):b>=S?(C=c,N=d,G=v,q=_,c>=0?(u=p,w=l,E=m,L=g,I=f,U=x,X=M,O=h):(u=l,w=p,E=g,L=m,I=x,U=f,X=h,O=M)):(C=p,N=m,G=f,q=M,p>=0?(u=l,w=c,E=g,L=d,I=x,U=v,X=h,O=_):(u=c,w=l,E=d,L=g,I=v,U=x,X=_,O=h)),C===0)return null;let V=u/C,$=w/C,dt=1/C,Mt=E-V*N,Jt=L-$*N,j=I-V*G,_t=U-$*G,wt=X-V*q,It=O-$*q,vt=wt*_t-It*j,Gt=Mt*It-Jt*wt,Re=j*Jt-_t*Mt;if(s){if(vt<0||Gt<0||Re<0)return null}else if((vt<0||Gt<0||Re<0)&&(vt>0||Gt>0||Re>0))return null;let Dt=vt+Gt+Re;if(Dt===0)return null;let he=dt*(vt*N+Gt*G+Re*q);return(Dt>0?he<0:he>0)?null:this.at(he/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},La=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_h=new ie,Yi=new ur,ea=new Yn,vh=new H,na=new H,ia=new H,sa=new H,yh=new H,Mh=new H,Sh=new H,ra=new Wt,aa=new Wt,oa=new Wt,wl=new re,la=new re,bh=new H,ca=new H,In=class extends qn{constructor(t=new nn,e=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){la.setScalar(0);for(let c=0,p=a.length;c<p;c++){let g=l[c];g!==0&&(wl.fromBufferAttribute(a[c],e),o?la.addScaledVector(wl,g):la.addScaledVector(wl.sub(n),g))}n.add(la)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(ea.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ea,vh)===null||Yi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,g=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let f=d[x],h=a[f.materialIndex],_=Math.max(f.start,m.start),M=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let y=_,b=M;y<b;y+=3){let S=o.getX(y),u=o.getX(y+1),w=o.getX(y+2);s=ha(this,h,t,n,c,p,g,S,u,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=x,h=v;f<h;f+=3){let _=o.getX(f),M=o.getX(f+1),y=o.getX(f+2);s=ha(this,a,t,n,c,p,g,_,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let f=d[x],h=a[f.materialIndex],_=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=_,b=M;y<b;y+=3){let S=y,u=y+1,w=y+2;s=ha(this,h,t,n,c,p,g,S,u,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let f=x,h=v;f<h;f+=3){let _=f,M=f+1,y=f+2;s=ha(this,a,t,n,c,p,g,_,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function _f(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,na),i.getVertexAttribute("position",l,ia),i.getVertexAttribute("position",c,sa);let p=_f(i,t,e,n,na,ia,sa,bh);if(p){let g=new H;lr.getBarycoord(bh,na,ia,sa,g),s&&(i.getVertexAttribute("uv",o,ra),i.getVertexAttribute("uv",l,aa),i.getVertexAttribute("uv",c,oa),p.uv=new Wt().addScaledVector(ra,g.x).addScaledVector(aa,g.y).addScaledVector(oa,g.z)),r&&(i.getVertexAttribute("uv1",o,ra),i.getVertexAttribute("uv1",l,aa),i.getVertexAttribute("uv1",c,oa),p.uv1=new Wt().addScaledVector(ra,g.x).addScaledVector(aa,g.y).addScaledVector(oa,g.z)),a&&(i.getVertexAttribute("normal",o,yh),i.getVertexAttribute("normal",l,Mh),i.getVertexAttribute("normal",c,Sh),p.normal=new H().addScaledVector(yh,g.x).addScaledVector(Mh,g.y).addScaledVector(Sh,g.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new H,materialIndex:0};lr.getNormal(na,ia,sa,d.normal),p.face=d,p.barycoord=g}return p}var Qi=class extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ge,p=ge,g,d){super(null,a,o,l,c,p,s,r,g,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zi=new Yn,vf=new Wt(.5,.5),ua=new H,ts=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],p=r[4],g=r[5],d=r[6],m=r[7],x=r[8],v=r[9],f=r[10],h=r[11],_=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,m-p,h-x,b-_).normalize(),s[1].setComponents(c+a,m+p,h+x,b+_).normalize(),s[2].setComponents(c+o,m+g,h+v,b+M).normalize(),s[3].setComponents(c-o,m-g,h-v,b-M).normalize(),n)s[4].setComponents(l,d,f,y).normalize(),s[5].setComponents(c-l,m-d,h-f,b-y).normalize();else if(s[4].setComponents(c-l,m-d,h-f,b-y).normalize(),e===Cn)s[5].setComponents(c+l,m+d,h+f,b+y).normalize();else if(e===sr)s[5].setComponents(l,d,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=vf.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new ie,Da=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Na=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Th=new ie,Cl=new ur,da=new Yn,fa=new H,fr=class extends qn{constructor(t=new nn,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Th.copy(s).invert(),Cl.copy(t.ray).applyMatrix4(Th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=d,v=m;x<v;x++){let f=c.getX(x);fa.fromBufferAttribute(g,f),Ah(fa,f,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(g.count,a.start+a.count);for(let x=d,v=m;x<v;x++)fa.fromBufferAttribute(g,x),Ah(fa,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(i,t,e,n,s,r,a){let o=Cl.distanceSqToPoint(i);if(o<e){let l=new H;Cl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends Ye{constructor(t=[],e=_i,n,s,r,a,o,l,c,p){super(t,e,n,s,r,a,o,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mr=class extends Ye{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends Ye{constructor(t,e,n=Mn,s,r,a,o=ge,l=ge,c,p=ii,g=1){if(p!==ii&&p!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:g};super(d,s,r,a,o,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends Zn{constructor(t,e=Mn,n=_i,s,r,a=ge,o=ge,l,c=ii){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ls=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],p=[],g=[],d=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(g,2));function x(v,f,h,_,M,y,b,S,u,w,C){let E=y/u,L=b/w,N=y/2,I=b/2,U=S/2,G=u+1,X=w+1,O=0,q=0,V=new H;for(let $=0;$<X;$++){let dt=$*L-I;for(let Mt=0;Mt<G;Mt++){let Jt=Mt*E-N;V[v]=Jt*_,V[f]=dt*M,V[h]=U,c.push(V.x,V.y,V.z),V[v]=0,V[f]=0,V[h]=S>0?1:-1,p.push(V.x,V.y,V.z),g.push(Mt/u),g.push(1-$/w),O+=1}}for(let $=0;$<w;$++)for(let dt=0;dt<u;dt++){let Mt=d+dt+G*$,Jt=d+dt+G*($+1),j=d+(dt+1)+G*($+1),_t=d+(dt+1)+G*$;l.push(Mt,Jt,_t),l.push(Jt,j,_t),q+=6}o.addGroup(m,q,C),m+=q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _r=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],g=[],d=[],m=[],x=0,v=[],f=n/2,h=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(p),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(d,3)),this.setAttribute("uv",new an(m,2));function _(){let y=new H,b=new H,S=0,u=(e-t)/n;for(let w=0;w<=r;w++){let C=[],E=w/r,L=E*(e-t)+t;for(let N=0;N<=s;N++){let I=N/s,U=I*l+o,G=Math.sin(U),X=Math.cos(U);b.x=L*G,b.y=-E*n+f,b.z=L*X,g.push(b.x,b.y,b.z),y.set(G,u,X).normalize(),d.push(y.x,y.y,y.z),m.push(I,1-E),C.push(x++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let E=v[C][w],L=v[C+1][w],N=v[C+1][w+1],I=v[C][w+1];(t>0||C!==0)&&(p.push(E,L,I),S+=3),(e>0||C!==r-1)&&(p.push(L,N,I),S+=3)}c.addGroup(h,S,0),h+=S}function M(y){let b=x,S=new Wt,u=new H,w=0,C=y===!0?t:e,E=y===!0?1:-1;for(let N=1;N<=s;N++)g.push(0,f*E,0),d.push(0,E,0),m.push(.5,.5),x++;let L=x;for(let N=0;N<=s;N++){let U=N/s*l+o,G=Math.cos(U),X=Math.sin(U);u.x=C*X,u.y=f*E,u.z=C*G,g.push(u.x,u.y,u.z),d.push(0,E,0),S.x=G*.5+.5,S.y=X*.5*E+.5,m.push(S.x,S.y),x++}for(let N=0;N<s;N++){let I=b+N,U=L+N;y===!0?p.push(U,U+1,I):p.push(U+1,U,I),w+=3}c.addGroup(h,w,y===!0?1:2),h+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fn=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,p=l+1,g=t/o,d=e/l,m=[],x=[],v=[],f=[];for(let h=0;h<p;h++){let _=h*d-a;for(let M=0;M<c;M++){let y=M*g-r;x.push(y,-_,0),v.push(0,0,1),f.push(M/o),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<o;_++){let M=_+c*h,y=_+c*(h+1),b=_+1+c*(h+1),S=_+1+c*h;m.push(M,y,S),m.push(y,b,S)}this.setIndex(m),this.setAttribute("position",new an(x,3)),this.setAttribute("normal",new an(v,3)),this.setAttribute("uv",new an(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eh(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var fu={clone:rs,merge:sn},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fa=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ua=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=t,o=2*e-n;break;case Rl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=t,l=2*n-e;break;case Rl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,p=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,f=v*x,h=-d*f+2*d*v-d*x,_=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*x+1,M=(-1-m)*f+(1.5+m)*v+.5*x,y=m*f-m*v;for(let b=0;b!==o;++b)r[b]=h*a[p+b]+_*a[c+b]+M*a[l+b]+y*a[g+b];return r}},za=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=(n-e)/(s-e),g=1-p;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*p;return r}},ka=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ga=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=this.inTangents,g=this.outTangents;if(!p||!g){let x=(n-e)/(s-e),v=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*x;return r}let d=o*2,m=t-1;for(let x=0;x!==o;++x){let v=a[c+x],f=a[l+x],h=m*d+x*2,_=g[h],M=g[h+1],y=t*d+x*2,b=p[y],S=p[y+1],u=wf(n,e,_,b,s);r[x]=pu(u,v,M,S,f)}return r}};function pu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(Ch(this.settings.inTangents,t),Ch(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],p=t[o+1];if(c!==p&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,d=g-n,m=g+n;for(let x=0;x!==n;++x){let v=e[g+x];if(v!==e[d+x]||v!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ch(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Ea;var Ci=class extends yn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=nr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="color";var Ha=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Wa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let p=c+o;c!==p;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends yn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=nr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,g){return c.push(p,g),this},this.removeHandler=function(p){let g=c.indexOf(p);return g!==-1&&c.splice(g,2),this},this.getHandler=function(p){for(let g=0,d=c.length;g<d;g+=2){let m=c[g],x=c[g+1];if(m.global&&(m.lastIndex=0),m.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mu=new qa,Ya=class{constructor(t){this.manager=t!==void 0?t:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=new H,ga=new dn,ei=new H,es=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new H,Ph=new Wt,Ih=new Wt,qe=class extends es{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Ph,Ih),e.subVectors(Ih,Ph)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ds=class extends es{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var yr=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ws=-90,Ts=1,Ns=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new qe(ws,Ts,t,e);r.layers=this.layers,this.add(r);let a=new qe(ws,Ts,t,e);a.layers=this.layers,this.add(a);let o=new qe(ws,Ts,t,e);o.layers=this.layers,this.add(o);let l=new qe(ws,Ts,t,e);l.layers=this.layers,this.add(l);let c=new qe(ws,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,p]=this.children,g=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,d,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Za=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rc="\\[\\]\\.:\\/",Tf=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",Af="[^"+rc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",ac),Rf=/(WCOD+)?/.source.replace("WCOD",Af),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),If=new RegExp("^"+Ef+Rf+Cf+Pf+"$"),Lf=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],Pl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(t){let e=If.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(s)||xa.includes(r)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Pl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var dc=class dc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};dc.prototype.isMatrix2=!0;var Il=dc;function oc(i,t,e,n){let s=Df(n);switch(e){case Jl:return i*t;case zs:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case Kl:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case no:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case Lr:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(i){switch(i){case ln:case Xl:return{byteLength:1,components:1};case Bs:case ql:case cn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case Mn:case $a:case Fn:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ou(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ff(i){let t=new WeakMap;function e(l,c){let p=l.array,g=l.usage,d=p.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,p,g),l.onUploadCallback();let x;if(p instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=i.HALF_FLOAT;else if(p instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=i.SHORT;else if(p instanceof Uint32Array)x=i.UNSIGNED_INT;else if(p instanceof Int32Array)x=i.INT;else if(p instanceof Int8Array)x=i.BYTE;else if(p instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:m,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,p){let g=c.array,d=c.updateRanges;if(i.bindBuffer(p,l),d.length===0)i.bufferSubData(p,0,g);else{d.sort(s);let m=0;for(let x=1;x<d.length;x++){let v=d[m],f=d[x];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++m,d[m]=f)}d.length=m+1;for(let x=0,v=d.length;x<v;x++){let f=d[x];i.bufferSubData(p,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let p=t.get(l);if(p===void 0)t.set(l,e(l,c));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,l,c),p.version=l.version}}return{get:r,remove:a,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ANISOTROPY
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Uf,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Hf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ep,envmap_vertex:xp,fog_vertex:_p,fog_pars_vertex:vp,fog_fragment:yp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ap,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Up,lightprobes_pars_fragment:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Hp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:Kp,morphtarget_pars_vertex:$p,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:_m,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:wm,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Em,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Fm,background_frag:Um,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Gm,depth_frag:Vm,distance_vert:Hm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:Km,meshlambert_vert:$m,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:a0,meshtoon_vert:o0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:d0,sprite_vert:f0,sprite_frag:p0},Br=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ns});r.uniforms.tEquirect.value=e;let a=new In(s,r),o=e.minFilter;return e.minFilter===Nn&&(e.minFilter=Ie),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new In(new Ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bo(i,t,e){return new Br(i,{minFilter:Nn,generateMipmaps:t,type:cn,colorSpace:$i,depthBuffer:e})}function Gs(i,t,e){return new Ln({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:on,blending:ns,depthTest:!1,depthWrite:!1})}function gu(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m0=256,_u=256,g0=512,mc=class{constructor(t){this._cubeMapGenerator=new Oo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(No(6/r),16),m0),o=Math.min(2*a,_u),l=2/o,c=2/a,p=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=Ie);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=x0());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(p*p),d.level.value=Math.log2(g.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*p/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_i||t.mapping===Li?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(No(s),_u),g0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function x0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ci={basic:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:sn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:sn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new te(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:sn([xt.points,xt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:sn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:sn([xt.common,xt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:sn([xt.sprite,xt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:sn([xt.common,xt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:sn([xt.lights,xt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ci.physical={uniforms:sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Fo={r:0,b:0,g:0},_0=new ie,Bu=new zt;Bu.set(-1,0,0,0,1,0,0,0,1);function v0(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,p=null,g=0,d=null,m=new WeakMap,x=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let u=S.mapping;(u===_i||u===Li||u===Ar||u===Er)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(b):S=t.get(S)}return S}function f(b){let S=b.background,u=m.get(b);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},m.set(b,u));let w=b.backgroundBlurriness;if(u.texture!==S||u.version!==S.pmremVersion||u.blurriness!==w){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new mc(i)),u.renderTarget=x.fromTexture(S,w,u.renderTarget),u.texture!==S&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),S.addEventListener("dispose",u.onTextureDispose),u.texture=S),u.version=S.pmremVersion,u.blurriness=w}return u.renderTarget.texture}function h(b){let S=!1,u=v(b);u===null?M(a,o):u&&u.isColor&&(M(u,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let u=v(S);u&&u.isCubeTexture?(c===void 0&&(c=new In(new Ls(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:rs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(S.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bu),c.material.toneMapped=jt.getTransfer(u.colorSpace)!==le,(p!==u||g!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,p=u,g=u.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new In(new fn(2,2),new Ln({name:"BackgroundMaterial",uniforms:rs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=jt.getTransfer(u.colorSpace)!==le,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(p!==u||g!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=u,g=u.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,S){b.getRGB(Fo,sc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:h,addToRenderList:_,dispose:y}}function y0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,N,I,U,G){let X=!1,O=g(L,U,I,N);r!==O&&(r=O,c(r.object)),X=m(L,U,I,G),X&&x(L,U,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(L,N,I,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function p(L){return i.deleteVertexArray(L)}function g(L,N,I,U){let G=U.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let O=L.isInstancedMesh===!0?L.id:0,q=X[O];q===void 0&&(q={},X[O]=q);let V=q[I.id];V===void 0&&(V={},q[I.id]=V);let $=V[G];return $===void 0&&($=d(l()),V[G]=$),$}function d(L){let N=[],I=[],U=[];for(let G=0;G<e;G++)N[G]=0,I[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:U,object:L,attributes:{},index:null}}function m(L,N,I,U){let G=r.attributes,X=N.attributes,O=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let dt=G[V],Mt=X[V];if(Mt===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Mt=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Mt=L.instanceColor)),dt===void 0||dt.attribute!==Mt||Mt&&dt.data!==Mt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function x(L,N,I,U){let G={},X=N.attributes,O=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let dt=X[V];dt===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor));let Mt={};Mt.attribute=dt,dt&&dt.data&&(Mt.data=dt.data),G[V]=Mt,O++}r.attributes=G,r.attributesNum=O,r.index=U}function v(){let L=r.newAttributes;for(let N=0,I=L.length;N<I;N++)L[N]=0}function f(L){h(L,0)}function h(L,N){let I=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;I[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),G[L]!==N&&(i.vertexAttribDivisor(L,N),G[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let I=0,U=N.length;I<U;I++)N[I]!==L[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function M(L,N,I,U,G,X,O){O===!0?i.vertexAttribIPointer(L,N,I,G,X):i.vertexAttribPointer(L,N,I,U,G,X)}function y(L,N,I,U){v();let G=U.attributes,X=I.getAttributes(),O=N.defaultAttributeValues;for(let q in X){let V=X[q];if(V.location>=0){let $=G[q];if($===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let dt=$.normalized,Mt=$.itemSize,Jt=t.get($);if(Jt===void 0)continue;let j=Jt.buffer,_t=Jt.type,wt=Jt.bytesPerElement,It=_t===i.INT||_t===i.UNSIGNED_INT||$.gpuType===$a;if($.isInterleavedBufferAttribute){let vt=$.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Re=$.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Dt=0;Dt<V.locationSize;Dt++)h(V.location+Dt,vt.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)f(V.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Dt=0;Dt<V.locationSize;Dt++)M(V.location+Dt,Mt/V.locationSize,_t,dt,Gt*wt,(Re+Mt/V.locationSize*Dt)*wt,It)}else{if($.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)h(V.location+vt,$.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let vt=0;vt<V.locationSize;vt++)f(V.location+vt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let vt=0;vt<V.locationSize;vt++)M(V.location+vt,Mt/V.locationSize,_t,dt,Mt*wt,Mt/V.locationSize*vt*wt,It)}}else if(O!==void 0){let dt=O[q];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(V.location,dt);break;case 3:i.vertexAttrib3fv(V.location,dt);break;case 4:i.vertexAttrib4fv(V.location,dt);break;default:i.vertexAttrib1fv(V.location,dt)}}}}_()}function b(){C();for(let L in n){let N=n[L];for(let I in N){let U=N[I];for(let G in U){let X=U[G];for(let O in X)p(X[O].object),delete X[O];delete U[G]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let I in N){let U=N[I];for(let G in U){let X=U[G];for(let O in X)p(X[O].object),delete X[O];delete U[G]}}delete n[L.id]}function u(L){for(let N in n){let I=n[N];for(let U in I){let G=I[U];if(G[L.id]===void 0)continue;let X=G[L.id];for(let O in X)p(X[O].object),delete X[O];delete G[L.id]}}}function w(L){for(let N in n){let I=n[N],U=L.isInstancedMesh===!0?L.id:0,G=I[U];if(G!==void 0){for(let X in G){let O=G[X];for(let q in O)p(O[q].object),delete O[q];delete G[X]}delete I[U],Object.keys(I).length===0&&delete n[N]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function M0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),e.update(c,n,p))}function o(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let d=0;for(let m=0;m<p;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==pn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let w=u===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==ln&&u!==Fn&&!w&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(Bt("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function b0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let m=g.length!==0||d||n!==0||s;return s=d,n=g.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){e=p(g,d,0)},this.setState=function(g,d,m){let x=g.clippingPlanes,v=g.clipIntersection,f=g.clipShadows,h=i.get(g);if(!s||x===null||x.length===0||r&&!f)r?p(null):c();else{let _=r?0:n,M=_*4,y=h.clippingState||null;l.value=y,y=p(x,d,M,m);for(let b=0;b!==M;++b)y[b]=e[b];h.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,d,m,x){let v=g!==null?g.length:0,f=null;if(v!==0){if(f=l.value,x!==!0||f===null){let h=m+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<h)&&(f=new Float32Array(h));for(let M=0,y=m;M!==v;++M,y+=4)a.copy(g[M]).applyMatrix4(_,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var vu=256,w0=3,T0=20,zu=256,ku=16,A0=3,E0=new H,R0=new te,zo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=E0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(R0));let f=new Ns(n,s,p);return f.position.copy(o),f.update(l,t),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=x,t.background=v,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vu,No(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Li?this._setSize(t.image.length===0?vu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bo(t,!1,!1),n=Math.log2(t)-w0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=P0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-A0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function C0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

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
	`)}function P0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function I0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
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
	`)}function L0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Ar||m===Er)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new Br(x.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,x=m===Ar||m===Er,v=m===_i||m===Li;if(x||v){let f=e.get(d),h=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return n===null&&(n=new zo(i)),f=x?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new zo(i)),f=x?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",p),f.texture):null}}}return d}function o(d,m){return m===Ar?d.mapping=_i:m===Er&&(d.mapping=Li),d}function l(d){let m=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(d){let m=d.target;m.removeEventListener("dispose",p);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function D0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function p(x){let v=x.attributes;for(let f in v)t.update(v[f],i.ARRAY_BUFFER)}function g(x){let v=x.index,f=x.attributes.position,h=0;if(f===void 0)return;let _=v!==null?v.count:f.count-1,M=f.count>=65535?hr:cr,y=new M(Math.ceil(_/3)*6,1),b=y.array;if(v!==null){let u=v.array;h=v.version;for(let w=0,C=0;w<_;w+=3){let E=u[w+0],L=u[w+1],N=u[w+2];b[C++]=E,b[C++]=L,b[C++]=L,b[C++]=N,b[C++]=N,b[C++]=E}}else{h=f.version;for(let u=0,w=0;u<_;u+=3){let C=u+0,E=u+1,L=u+2;b[w++]=C,b[w++]=E,b[w++]=E,b[w++]=L,b[w++]=L,b[w++]=C}}y.version=h;let S=r.get(x);S&&t.remove(S),r.set(x,y)}function d(x){let v=r.get(x);if(v){let f=x.index;f!==null&&v.version<f.version&&g(x)}else g(x);return r.get(x)}function m(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:p,getWireframeAttribute:d,dispose:m}}function F0(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*a),e.update(d,n,1)}function c(g,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,g*a,m),e.update(d,n,m))}function p(g,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,m);let v=0;for(let f=0;f<m;f++)v+=d[f];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function U0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,d=n.get(o);if(d===void 0||d.count!==g){let C=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;m===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*g),u=new ar(S,y,b,g);u.type=Fn,u.needsUpdate=!0;let w=M*4;for(let E=0;E<g;E++){let L=f[E],N=h[E],I=_[E],U=y*b*4*E;for(let G=0;G<L.count;G++){let X=G*w;m===!0&&(s.fromBufferAttribute(L,G),S[U+X+0]=s.x,S[U+X+1]=s.y,S[U+X+2]=s.z,S[U+X+3]=0),x===!0&&(s.fromBufferAttribute(N,G),S[U+X+4]=s.x,S[U+X+5]=s.y,S[U+X+6]=s.z,S[U+X+7]=0),v===!0&&(s.fromBufferAttribute(I,G),S[U+X+8]=s.x,S[U+X+9]=s.y,S[U+X+10]=s.z,S[U+X+11]=I.itemSize===4?s.w:1)}}d={count:g,texture:u,size:new Wt(y,b)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B0(i,t,e,n,s){let r=new WeakMap;function a(c){let p=s.render.frame,g=c.geometry,d=t.get(c,g);if(r.get(d)!==p&&(t.update(d),r.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==p&&(m.update(),r.set(m,p))}return d}function o(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:o}}var z0={[Ul]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[zl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function k0(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,p=new nn;p.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new an([0,2,0,0,2,0],2));let g=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new In(p,g),m=new Ds(-1,1,1,-1,0,1),x=null,v=null,f=!1,h,_=null,M=[],y=!1,b=performance.now();this.setSize=function(S,u){a.setSize(S,u),o!==null&&o.setSize(S,u),l!==null&&l.setSize(S,u);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(S,u)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let u=a.width,w=a.height;M.length>0&&o===null&&(o=new en(u,w,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new en(u,w,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Zn(u,w),r===!0&&(c.format=oi,c.type=ss)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(u,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,u){if(f||S.toneMapping===ai&&M.length===0)return!1;if(_=u,u!==null){let w=u.width,C=u.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return y===!1&&S.setRenderTarget(a),h=S.toneMapping,S.toneMapping=ai,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=h,f=!0;let u=performance.now(),w=(u-b)/1e3;b=u;let C=a,E=o;for(let L=0;L<M.length;L++){let N=M[L];N.enabled!==!1&&(N.render(S,E,C,w),N.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(x!==S.outputColorSpace||v!==S.toneMapping){x=S.outputColorSpace,v=S.toneMapping,g.defines={},jt.getTransfer(x)===le&&(g.defines.SRGB_TRANSFER="");let L=z0[v];L&&(g.defines[L]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(d,m),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),p.dispose(),g.dispose()}}var Gu=new Ye,Vu=new Zn(1,1),Hu=new gr(1),Wu=new ar,Xu=new Ia,qu=new pr,yu=[],Mu=[],Su=new Float32Array(16),bu=new Float32Array(9),wu=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function G0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Oe(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),Oe(e,n)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ue(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),Oe(e,n)}}function Z0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function j0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Vo(i){return i.version===0&&(i.compareFunction=Ql,i.needsUpdate=!0),i}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(Vu):r=Gu,e.setTexture2D(t||r,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(Hu):r=qu,e.setTextureCube(t||r,s)}function rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wu,s)}function ag(i){switch(i){case 5126:return G0;case 35664:return V0;case 35665:return H0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return $0;case 5125:return j0;case 36294:return Q0;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,t){i.uniform1fv(this.addr,t)}function lg(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function cg(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function hg(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function ug(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dg(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fg(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pg(i,t){i.uniform1iv(this.addr,t)}function mg(i,t){i.uniform2iv(this.addr,t)}function gg(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function Mg(i,t){i.uniform4uiv(this.addr,t)}function Sg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(Vu):a=Gu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xu,r[a])}function wg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(Hu):a=qu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wu,r[a])}function Ag(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}var gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ag(e.type)}},xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,t){i.seq.push(t),i.map[t.id]=t}function Eg(i,t,e){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),a=fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tu(e,c===void 0?new gc(o,i,t):new xc(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new _c(o),Tu(e,g)),e=g}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Eg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rg=37297,Cg=0;function Pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Eu=new zt;function Ig(i){jt._getMatrix(Eu,jt.workingColorSpace,i);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(t),o)}else return r}function Lg(i,t){let e=Ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[Ul]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[zl]:"ACESFilmic",[Gl]:"AgX",[Vl]:"Neutral",[kl]:"Custom"};function Ng(i,t){let e=Dg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new H;function Fg(){jt.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Or(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(zg,kg)}function kg(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(Gg,Vg)}function Vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Hg={[Mr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Li]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Jg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=qg(e),g=Zg(e),d=Ug(e),m=Og(r),x=s.createProgram(),v,f,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),f.length>0&&(f+=`
`)):(v=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),f=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Lg("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=vc(a),a=Cu(a,e),a=Pu(a,e),o=vc(o),o=Cu(o,e),o=Pu(o,e),a=Iu(a),o=Iu(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=h+v+a,M=h+f+o,y=Au(s,s.VERTEX_SHADER,_),b=Au(s,s.FRAGMENT_SHADER,M);s.attachShader(x,y),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(b)||"",U=L.trim(),G=N.trim(),X=I.trim(),O=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,b);else{let V=Ru(s,y,"vertex"),$=Ru(s,b,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+V+`
`+$)}else U!==""?Bt("WebGLProgram: Program Info Log:",U):(G===""||X==="")&&(q=!1);q&&(E.diagnostics={runnable:O,programLog:U,vertexShader:{log:G,prefix:v},fragmentShader:{log:X,prefix:f}})}s.deleteShader(y),s.deleteShader(b),u=new ks(s,x),w=Bg(s,x)}let u;this.getUniforms=function(){return u===void 0&&S(this),u};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,Rg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}var Kg=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mc(t),e.set(t,n)),n}},Mc=class{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}};function $g(i){return i===Di||i===Lr||i===Dr}function jg(i,t,e,n,s,r){let a=new or,o=new yc,l=new Set,c=[],p=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(u){return l.add(u),u===0?"uv":`uv${u}`}function x(u,w,C,E,L,N){let I=E.fog,U=L.geometry,G=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?E.environment:null,X=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,O=t.get(u.envMap||G,X),q=d[u.type],V=n.precision;u.precision!==null&&(V=n.getMaxPrecision(u.precision),V!==u.precision&&Bt("WebGLProgram.getParameters:",u.precision,"not supported, using",V,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dt=$!==void 0?$.length:0,Mt=0;U.morphAttributes.position!==void 0&&(Mt=1),U.morphAttributes.normal!==void 0&&(Mt=2),U.morphAttributes.color!==void 0&&(Mt=3);let Jt,j,_t,wt;if(q){let mt=ci[q];Jt=mt.vertexShader,j=mt.fragmentShader}else{Jt=u.vertexShader,j=u.fragmentShader;let mt=o.getVertexShaderStage(u),Ht=o.getFragmentShaderStage(u);o.update(u,mt,Ht),_t=mt.id,wt=Ht.id}let It=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Re=L.isBatchedMesh===!0,Dt=!!u.map,he=!!u.matcap,xe=!!O,Kt=xe&&O.isPMREMTexture===!0,He=!!u.aoMap,we=!!u.lightMap,bn=!!u.bumpMap&&u.wireframe===!1,_e=!!u.normalMap,Bn=!!u.displacementMap,We=!!u.emissiveMap,xn=!!u.metalnessMap,wn=!!u.roughnessMap,Tn=u.anisotropy>0,F=u.clearcoat>0,An=u.diffuseRoughness>0,ve=u.dispersion>0,ye=u.retroreflectivity>0,ot=u.iridescence>0,Ne=u.sheen>0,Nt=u.transmission>0,kt=Tn&&!!u.anisotropyMap,R=F&&!!u.clearcoatMap,T=F&&!!u.clearcoatNormalMap,B=F&&!!u.clearcoatRoughnessMap,tt=An&&!!u.diffuseRoughnessMap,Q=ot&&!!u.iridescenceMap,rt=ot&&!!u.iridescenceThicknessMap,lt=Ne&&!!u.sheenColorMap,J=Ne&&!!u.sheenRoughnessMap,K=!!u.specularMap,at=!!u.specularColorMap,bt=!!u.specularIntensityMap,P=Nt&&!!u.transmissionMap,Z=Nt&&!!u.thicknessMap,et=!!u.gradientMap,it=!!u.alphaMap,ut=u.alphaTest>0,pt=!!u.alphaHash,Ft=!!u.extensions,nt=ai;u.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Vt=Kt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Rt={shaderID:q,shaderType:u.type,shaderName:u.name,vertexShader:Jt,fragmentShader:j,defines:u.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:V,batching:Re,batchingColor:Re&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Dt,matcap:he,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Vt.length-1:null,envMapSize:Kt?Vt[0].width:null,aoMap:He,lightMap:we,bumpMap:bn,normalMap:_e,displacementMap:Bn,emissiveMap:We,normalMapObjectSpace:_e&&u.normalMapType===tu,normalMapTangentSpace:_e&&u.normalMapType===$l,packedNormalMap:_e&&u.normalMapType===$l&&$g(u.normalMap.format),metalnessMap:xn,roughnessMap:wn,anisotropy:Tn,anisotropyMap:kt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:An,diffuseRoughnessMap:tt,dispersion:ve,retroreflection:ye,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:Ne,sheenColorMap:lt,sheenRoughnessMap:J,specularMap:K,specularColorMap:at,specularIntensityMap:bt,transmission:Nt,transmissionMap:P,thicknessMap:Z,gradientMap:et,opaque:u.transparent===!1&&u.blending===Us&&u.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:pt,combine:u.combine,mapUv:Dt&&m(u.map.channel),aoMapUv:He&&m(u.aoMap.channel),lightMapUv:we&&m(u.lightMap.channel),bumpMapUv:bn&&m(u.bumpMap.channel),normalMapUv:_e&&m(u.normalMap.channel),displacementMapUv:Bn&&m(u.displacementMap.channel),emissiveMapUv:We&&m(u.emissiveMap.channel),metalnessMapUv:xn&&m(u.metalnessMap.channel),roughnessMapUv:wn&&m(u.roughnessMap.channel),anisotropyMapUv:kt&&m(u.anisotropyMap.channel),clearcoatMapUv:R&&m(u.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(u.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(u.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&m(u.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(u.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(u.sheenRoughnessMap.channel),specularMapUv:K&&m(u.specularMap.channel),specularColorMapUv:at&&m(u.specularColorMap.channel),specularIntensityMapUv:bt&&m(u.specularIntensityMap.channel),transmissionMapUv:P&&m(u.transmissionMap.channel),thicknessMapUv:Z&&m(u.thicknessMap.channel),alphaMapUv:it&&m(u.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||Tn),vertexNormals:!!U.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Dt||it),fog:!!I,useFog:u.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||U.attributes.normal===void 0&&_e===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Dt&&u.map.isVideoTexture===!0&&jt.getTransfer(u.map.colorSpace)===le,decodeVideoTextureEmissive:We&&u.emissiveMap.isVideoTexture===!0&&jt.getTransfer(u.emissiveMap.colorSpace)===le,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Dn,flipSided:u.side===on,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ft&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&u.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function v(u){let w=[];if(u.shaderID?w.push(u.shaderID):(w.push(u.customVertexShaderID),w.push(u.customFragmentShaderID)),u.defines!==void 0)for(let C in u.defines)w.push(C),w.push(u.defines[C]);return u.isRawShaderMaterial===!1&&(f(w,u),h(w,u)),w.push(u.customProgramCacheKey),w.join()}function f(u,w){u.push(w.precision),u.push(w.outputColorSpace),u.push(w.envMapMode),u.push(w.envMapPMREM),u.push(w.envMapMaxLod),u.push(w.envMapSize),u.push(w.mapUv),u.push(w.alphaMapUv),u.push(w.lightMapUv),u.push(w.aoMapUv),u.push(w.bumpMapUv),u.push(w.normalMapUv),u.push(w.displacementMapUv),u.push(w.emissiveMapUv),u.push(w.metalnessMapUv),u.push(w.roughnessMapUv),u.push(w.anisotropyMapUv),u.push(w.clearcoatMapUv),u.push(w.clearcoatNormalMapUv),u.push(w.clearcoatRoughnessMapUv),u.push(w.diffuseRoughnessMapUv),u.push(w.iridescenceMapUv),u.push(w.iridescenceThicknessMapUv),u.push(w.sheenColorMapUv),u.push(w.sheenRoughnessMapUv),u.push(w.specularMapUv),u.push(w.specularColorMapUv),u.push(w.specularIntensityMapUv),u.push(w.transmissionMapUv),u.push(w.thicknessMapUv),u.push(w.combine),u.push(w.fogExp2),u.push(w.sizeAttenuation),u.push(w.morphTargetsCount),u.push(w.numSunLights),u.push(w.numDirLights),u.push(w.numPointLights),u.push(w.numSpotLights),u.push(w.numSpotLightMaps),u.push(w.numHemiLights),u.push(w.numRectAreaLights),u.push(w.numSunLightShadows),u.push(w.numDirLightShadows),u.push(w.numPointLightShadows),u.push(w.numSpotLightShadows),u.push(w.numSpotLightShadowsWithMaps),u.push(w.numLightProbeGrids),u.push(w.shadowMapType),u.push(w.toneMapping),u.push(w.numClippingPlanes),u.push(w.numClipIntersection),u.push(w.depthPacking)}function h(u,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function _(u){let w=d[u.type],C;if(w){let E=ci[w];C=fu.clone(E.uniforms)}else C=u.uniforms;return C}function M(u,w){let C=p.get(w);return C!==void 0?++C.usedTimes:(C=new Jg(i,w,u,s),c.push(C),p.set(w,C)),C}function y(u){if(--u.usedTimes===0){let w=c.indexOf(u);c[w]=c[c.length-1],c.pop(),p.delete(u.cacheKey),u.destroy()}}function b(u){o.remove(u)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function Qg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,x,v,f,h){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:m,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:h},i[t]=_):(_.id=d.id,_.object=d,_.geometry=m,_.material=x,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=f,_.group=h),t++,_}function l(d,m,x,v,f,h,_){_.reversedDepth===!0&&(f=-f);let M=o(d,m,x,v,f,h);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function c(d,m,x,v,f,h){let _=o(d,m,x,v,f,h);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function p(d,m){e.length>1&&e.sort(d||tx),n.length>1&&n.sort(m||Du),s.length>1&&s.sort(m||Du)}function g(){for(let d=t,m=i.length;d<m;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:p}}function ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nu,i.set(n,[a])):s>=r.length?(a=new Nu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new te};break;case"SpotLight":e={position:new H,direction:new H,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sx=0;function rx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ax(i){let t=new nx,e=ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ie,a=new ie;function o(c){let p=0,g=0,d=0,m=0,x=0,v=0,f=0,h=0,_=0,M=0,y=0,b=0,S=0,u=0,w=0,C=0;c.sort(rx);for(let L=0,N=c.length;L<N;L++){let I=c[L],U=I.color,G=I.intensity,X=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Di?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)p+=U.r*G,g+=U.g*G,d+=U.b*G;else if(I.isSunLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,$=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=O;let dt=V.getViewportCount();for(let Mt=0;Mt<dt;Mt++)n.sunShadowMatrix[v+Mt]=V.getMatrix(Mt),n.sunShadowCascade[v+Mt]=V._cascadeData[Mt];v+=dt,x++}n.sun[m]=q,m++}else if(I.isDirectionalLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,$=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=q,f++}else if(I.isSpotLight){let q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(U).multiplyScalar(G),q.distance=X,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[_]=q;let V=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=V.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=O,u++}_++}else if(I.isRectAreaLight){let q=t.get(I);q.color.copy(U).multiplyScalar(G),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=q,M++}else if(I.isPointLight){let q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let V=I.shadow,$=e.get(I);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[h]=$,n.pointShadowMap[h]=O,n.pointShadowMatrix[h]=I.shadow.matrix,S++}n.point[h]=q,h++}else if(I.isHemisphereLight){let q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(G),q.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[y]=q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=d;let E=n.hash;(E.sunLength!==m||E.directionalLength!==f||E.pointLength!==h||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==x||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==u||E.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=f,n.spot.length=_,n.rectArea.length=M,n.point.length=h,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,E.sunLength=m,E.directionalLength=f,E.pointLength=h,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=x,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=u,E.numSpotMaps=w,n.version=sx++)}function l(c,p){let g=0,d=0,m=0,x=0,v=0,f=0,h=p.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let b=n.sun[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),g++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),d++}else if(y.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),x++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(y.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),m++}else if(y.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),f++}}}return{setup:o,setupView:l,state:n}}function Fu(i){let t=new ax(i),e=[],n=[],s=[];function r(g){p.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fu(i),t.set(s,[o])):r>=a.length?(o=new Fu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,hx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ux=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Uu=new ie,Ur=new H,pc=new H;function dx(i,t,e){let n=new ts,s=new Wt,r=new Wt,a=new re,o=new Ua,l=new Oa,c={},p=e.maxTextureSize,g={[Ii]:on,[on]:Ii,[Dn]:Dn},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new nn;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new In(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let h=this.type;this.render=function(S,u,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Nh&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ns),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=h!==this.type;I&&u.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=S.length;U<G;U++){let X=S[U],O=X.shadow;if(O===void 0){Bt("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Fs){if(X.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new en(s.x,s.y,{format:Di,type:cn,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Zn(s.x,s.y,Fn),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=ii,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ge,O.map.depthTexture.magFilter=ge}else X.isPointLight?(O.map=new Br(s.x),O.map.depthTexture=new gr(s.x,Mn)):(O.map=new en(s.x,s.y),O.map.depthTexture=new Zn(s.x,s.y,Mn)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=ii,this.type===Mr?(O.map.depthTexture.compareFunction=V?jl:Nr,O.map.depthTexture.minFilter=Ie,O.map.depthTexture.magFilter=Ie):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ge,O.map.depthTexture.magFilter=ge);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,w);let dt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let Mt=0;Mt<$;Mt++){let Jt=O.getCamera(Mt);if(X.isPointLight){let j=O.camera,_t=O.matrix,wt=X.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),Ur.setFromMatrixPosition(X.matrixWorld),j.position.copy(Ur),pc.copy(j.position),pc.add(hx[Mt]),j.up.copy(ux[Mt]),j.lookAt(pc),j.updateMatrixWorld(),_t.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Uu.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Uu,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(O.map),i.clear());let j=O.getViewport(Mt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}n=O.getFrustum(Mt),y(u,w,Jt,X,dt,this.type)}O.isPointLightShadow!==!0&&this.type===Fs&&_(O,w),O.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(C,E,L)};function _(S,u){let w=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(s.x,s.y,{format:Di,type:cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(u,null,w,d,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(u,null,w,m,v,null)}function M(S,u,w,C){let E=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let N=E.uuid,I=u.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let G=U[I];G===void 0&&(G=E.clone(),U[I]=G,u.addEventListener("dispose",b)),E=G}if(E.visible=u.visible,E.wireframe=u.wireframe,C===Fs?E.side=u.shadowSide!==null?u.shadowSide:u.side:E.side=u.shadowSide!==null?u.shadowSide:g[u.side],E.alphaMap=u.alphaMap,E.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,E.map=u.map,E.clipShadows=u.clipShadows,E.clippingPlanes=u.clippingPlanes,E.clipIntersection=u.clipIntersection,E.displacementMap=u.displacementMap,E.displacementScale=u.displacementScale,E.displacementBias=u.displacementBias,E.wireframeLinewidth=u.wireframeLinewidth,E.linewidth=u.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=w}return E}function y(S,u,w,C,E,L){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Fs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let U=t.update(S),G=S.material;if(Array.isArray(G)){let X=U.groups;for(let O=0,q=X.length;O<q;O++){let V=X[O],$=G[V.materialIndex];if($&&$.visible){let dt=M(S,$,C,L);S.onBeforeShadow(i,S,u,w,U,dt,V),i.renderBufferDirect(w,null,U,dt,S,V),S.onAfterShadow(i,S,u,w,U,dt,V)}}}else if(G.visible){let X=M(S,G,C,L);S.onBeforeShadow(i,S,u,w,U,X,null),i.renderBufferDirect(w,null,U,X,S,null),S.onAfterShadow(i,S,u,w,U,X,null)}}let I=S.children;for(let U=0,G=I.length;U<G;U++)y(I[U],u,w,C,E,L)}function b(S){S.target.removeEventListener("dispose",b);for(let w in c){let C=c[w],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function fx(i,t){function e(){let P=!1,Z=new re,et=null,it=new re(0,0,0,0);return{setMask:function(ut){et!==ut&&!P&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){P=ut},setClear:function(ut,pt,Ft,nt,Vt){Vt===!0&&(ut*=nt,pt*=nt,Ft*=nt),Z.set(ut,pt,Ft,nt),it.equals(Z)===!1&&(i.clearColor(ut,pt,Ft,nt),it.copy(Z))},reset:function(){P=!1,et=null,it.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,et=null,it=null,ut=null;return{setReversed:function(pt){if(Z!==pt){let Ft=t.get("EXT_clip_control");pt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),Z=pt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(pt){pt?vt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(pt){et!==pt&&!P&&(i.depthMask(pt),et=pt)},setFunc:function(pt){if(Z&&(pt=uu[pt]),it!==pt){switch(pt){case ya:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=pt}},setLocked:function(pt){P=pt},setClear:function(pt){ut!==pt&&(ut=pt,Z&&(pt=1-pt),i.clearDepth(pt))},reset:function(){P=!1,et=null,it=null,ut=null,Z=!1}}}function s(){let P=!1,Z=null,et=null,it=null,ut=null,pt=null,Ft=null,nt=null,Vt=null;return{setTest:function(Rt){P||(Rt?vt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!P&&(i.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,mt,Ht){(et!==Rt||it!==mt||ut!==Ht)&&(i.stencilFunc(Rt,mt,Ht),et=Rt,it=mt,ut=Ht)},setOp:function(Rt,mt,Ht){(pt!==Rt||Ft!==mt||nt!==Ht)&&(i.stencilOp(Rt,mt,Ht),pt=Rt,Ft=mt,nt=Ht)},setLocked:function(Rt){P=Rt},setClear:function(Rt){Vt!==Rt&&(i.clearStencil(Rt),Vt=Rt)},reset:function(){P=!1,Z=null,et=null,it=null,ut=null,pt=null,Ft=null,nt=null,Vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,p={},g={},d={},m=new WeakMap,x=[],v=null,f=!1,h=null,_=null,M=null,y=null,b=null,S=null,u=null,w=new te(0,0,0),C=0,E=!1,L=null,N=null,I=null,U=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2);let $=null,dt={},Mt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),j=new re().fromArray(Mt),_t=new re().fromArray(Jt);function wt(P,Z,et,it){let ut=new Uint8Array(4),pt=i.createTexture();i.bindTexture(P,pt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<et;Ft++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(Z+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return pt}let It={};It[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Es),_e(!1),Bn(Ll),vt(i.CULL_FACE),we(ns);function vt(P){p[P]!==!0&&(i.enable(P),p[P]=!0)}function Gt(P){p[P]!==!1&&(i.disable(P),p[P]=!1)}function Re(P,Z){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[P]===Z?!1:(i.bindFramebuffer(P,Z),d[P]=Z,!0)}function Dt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function he(P,Z){let et=x,it=!1;if(P){et=m.get(Z),et===void 0&&(et=[],m.set(Z,et));let ut=P.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Ft=ut.length;pt<Ft;pt++)et[pt]=i.COLOR_ATTACHMENT0+pt;et.length=ut.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function xe(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Kt={[is]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};Kt[Oh]=i.MIN,Kt[Bh]=i.MAX;let He={[Os]:i.ZERO,[xi]:i.ONE,[zh]:i.SRC_COLOR,[wr]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Tr]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function we(P,Z,et,it,ut,pt,Ft,nt,Vt,Rt){if(P===ns){f===!0&&(Gt(i.BLEND),f=!1);return}if(f===!1&&(vt(i.BLEND),f=!0),P!==br){if(P!==h||Rt!==E){if((_!==is||b!==is)&&(i.blendEquation(i.FUNC_ADD),_=is,b=is),Rt)switch(P){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}M=null,y=null,S=null,u=null,w.set(0,0,0),C=0,h=P,E=Rt}return}ut=ut||Z,pt=pt||et,Ft=Ft||it,(Z!==_||ut!==b)&&(i.blendEquationSeparate(Kt[Z],Kt[ut]),_=Z,b=ut),(et!==M||it!==y||pt!==S||Ft!==u)&&(i.blendFuncSeparate(He[et],He[it],He[pt],He[Ft]),M=et,y=it,S=pt,u=Ft),(nt.equals(w)===!1||Vt!==C)&&(i.blendColor(nt.r,nt.g,nt.b,Vt),w.copy(nt),C=Vt),h=P,E=!1}function bn(P,Z){P.side===Dn?Gt(i.CULL_FACE):vt(i.CULL_FACE);let et=P.side===on;Z&&(et=!et),_e(et),P.blending===Us&&P.transparent===!1?we(ns):we(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Bn(P){P!==Lh?(vt(i.CULL_FACE),P!==N&&(P===Ll?i.cullFace(i.BACK):P===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),N=P}function We(P){P!==I&&(O&&i.lineWidth(P),I=P)}function xn(P,Z,et){P?(vt(i.POLYGON_OFFSET_FILL),(U!==Z||G!==et)&&(U=Z,G=et,a.getReversed()&&(Z=-Z,et=-et),i.polygonOffset(Z,et))):Gt(i.POLYGON_OFFSET_FILL)}function wn(P){P?vt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Tn(P){P===void 0&&(P=i.TEXTURE0+X-1),$!==P&&(i.activeTexture(P),$=P)}function F(P,Z,et){et===void 0&&($===null?et=i.TEXTURE0+X-1:et=$);let it=dt[et];it===void 0&&(it={type:void 0,texture:void 0},dt[et]=it),(it.type!==P||it.texture!==Z)&&($!==et&&(i.activeTexture(et),$=et),i.bindTexture(P,Z||It[P]),it.type=P,it.texture=Z)}function An(){let P=dt[$];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ot(){try{i.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function T(){try{i.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function tt(){try{i.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Q(P){return g[P]!==void 0?g[P]:i.getParameter(P)}function rt(P,Z){g[P]!==Z&&(i.pixelStorei(P,Z),g[P]=Z)}function lt(P){j.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),j.copy(P))}function J(P){_t.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),_t.copy(P))}function K(P,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let it=et.get(P);it===void 0&&(it=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,it,it),et.set(P,it))}function at(P,Z,et){let ut=c.get(Z).get(P);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},$=null,dt={},d={},l={},m=new WeakMap,x=[],v=null,f=!1,h=null,_=null,M=null,y=null,b=null,S=null,u=null,w=new te(0,0,0),C=0,E=!1,L=null,N=null,I=null,U=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Gt,bindFramebuffer:Re,getBoundFramebuffer:Dt,drawBuffers:he,useProgram:xe,setBlending:we,setMaterial:bn,setFlipSided:_e,setCullFace:Bn,setLineWidth:We,setPolygonOffset:xn,setScissorTest:wn,activeTexture:Tn,bindTexture:F,unbindTexture:An,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:B,texImage3D:tt,pixelStorei:rt,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:R,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:Nt,compressedTexSubImage3D:kt,scissor:lt,viewport:J,reset:bt}}function px(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,p=new WeakMap,g=new Set,d,m=new WeakMap,x=new Set,v=new FinalizationRegistry(R=>x.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(R,T){return f?new OffscreenCanvas(R,T):rr("canvas")}function _(R,T,B){let tt=1,Q=kt(R);if((Q.width>B||Q.height>B)&&(tt=B/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(tt*Q.width),lt=Math.floor(tt*Q.height);d===void 0&&(d=h(rt,lt));let J=T?h(rt,lt):d;return J.width=rt,J.height=lt,J.getContext("2d").drawImage(R,0,0,rt,lt),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+lt+")."),J}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function M(R){return R.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,T,B,tt,Q,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8),B===i.UNSIGNED_SHORT&&lt&&(J=lt.R16_EXT),B===i.SHORT&&lt&&(J=lt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),T===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8),B===i.UNSIGNED_SHORT&&lt&&(J=lt.RG16_EXT),B===i.SHORT&&lt&&(J=lt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(B===i.UNSIGNED_SHORT&&lt&&(J=lt.RGB16_EXT),B===i.SHORT&&lt&&(J=lt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=rt?ir:jt.getTransfer(Q);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=K===le?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&lt&&(J=lt.RGBA16_EXT),B===i.SHORT&&lt&&(J=lt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function u(R,T){let B;return R?T===null||T===Mn||T===ss?B=i.DEPTH24_STENCIL8:T===Fn?B=i.DEPTH32F_STENCIL8:T===Bs&&(B=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mn||T===ss?B=i.DEPTH_COMPONENT24:T===Fn?B=i.DEPTH_COMPONENT32F:T===Bs&&(B=i.DEPTH_COMPONENT16),B}function w(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==ge&&R.minFilter!==Ie?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,x.add(T),v.register(R,T,T)}function E(R){let T=n.get(R).__ref;T!==void 0&&(x.delete(T),v.unregister(T))}function L(R){I(R.target)}function N(R){U(R.target)}function I(R){R.removeEventListener("dispose",L),E(R),X(R),R.isVideoTexture&&p.delete(R),R.isHTMLTexture&&g.delete(R)}function U(R){R.removeEventListener("dispose",N),E(R),q(R)}function G(){for(let R of x){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):I(T))}x.clear(),g.clear()}function X(R){let T=n.get(R);if(T.__webglInit===void 0)return;let B=R.source,tt=m.get(B);if(tt){let Q=tt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(R),Object.keys(tt).length===0&&m.delete(B)}n.remove(R)}function O(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let B=R.source,tt=m.get(B);delete tt[T.__cacheKey],a.memory.textures--}function q(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&I(B),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let rt=0;rt<T.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let tt=R.textures;for(let Q=0,rt=tt.length;Q<rt;Q++){let lt=n.get(tt[Q]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[Q])}n.remove(R)}let V=0;function $(){V=0}function dt(){return V}function Mt(R){V=R}function Jt(){let R=V;return R>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function j(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function _t(R,T){let B=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let tt=R.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(B,R,T);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+T)}function wt(R,T){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){we(B,R,T);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+T)}function It(R,T){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){we(B,R,T);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+T)}function vt(R,T){let B=n.get(R);if(R.version>0&&B.__version!==R.version){bn(B,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+T)}let Gt={[Ki]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Rs]:i.MIRRORED_REPEAT},Re={[ge]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[Wl]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[jh]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},Dt={[nu]:i.NEVER,[Ql]:i.ALWAYS,[iu]:i.LESS,[Nr]:i.LEQUAL,[su]:i.EQUAL,[jl]:i.GEQUAL,[ru]:i.GREATER,[au]:i.NOTEQUAL};function he(R,T){let B=T.magFilter,tt=T.minFilter;if(T.type===Fn&&T.format!==ii&&T.format!==oi&&t.has("OES_texture_float_linear")===!1&&((B!==ge||tt!==ge&&tt!==Ka)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ge,tt=tt!==ge&&tt!==Ie&&T.mipmaps.length>0?Ka:ge),i.texParameteri(R,i.TEXTURE_WRAP_S,Gt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Gt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Gt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Re[B]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Re[tt]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ge||T.minFilter!==Wl&&T.minFilter!==Nn||T.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(R,T){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),C(T));let tt=T.source,Q=m.get(tt);Q===void 0&&(Q={},m.set(tt,Q));let rt=j(T);if(rt!==R.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[rt].usedTimes++;let lt=Q[R.__cacheKey];lt!==void 0&&(Q[R.__cacheKey].usedTimes--,lt.usedTimes===0&&O(T)),R.__cacheKey=rt,R.__webglTexture=Q[rt].texture}return B}function Kt(R,T,B){return Math.floor(Math.floor(R/B)/T)}function He(R,T,B,tt){let rt=R.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,B,tt,T.data);else{rt.sort((bt,P)=>bt.start-P.start);let lt=0;for(let bt=1;bt<rt.length;bt++){let P=rt[lt],Z=rt[bt],et=P.start+P.count,it=Kt(Z.start,T.width,4),ut=Kt(P.start,T.width,4);Z.start<=et+1&&it===ut&&Kt(Z.start+Z.count-1,T.width,4)===it?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++lt,rt[lt]=Z)}rt.length=lt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let bt=0,P=rt.length;bt<P;bt++){let Z=rt[bt],et=Math.floor(Z.start/4),it=Math.ceil(Z.count/4),ut=et%T.width,pt=Math.floor(et/T.width),Ft=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,ut,pt,Ft,nt,B,tt,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function we(R,T,B){let tt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=i.TEXTURE_3D);let Q=xe(R,T),rt=T.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+B);let lt=n.get(rt);if(rt.version!==lt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=jt.getPrimaries(jt.workingColorSpace),Vt=T.colorSpace===hn?null:jt.getPrimaries(T.colorSpace),Rt=T.colorSpace===hn||nt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=_(T.image,!1,s.maxTextureSize);K=Nt(T,K);let at=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),P=S(T.internalFormat,at,bt,T.normalized,T.colorSpace,T.isVideoTexture);he(tt,T);let Z,et=T.mipmaps,it=T.isVideoTexture!==!0,ut=lt.__version===void 0||Q===!0,pt=rt.dataReady,Ft=w(T,K);if(T.isDepthTexture)P=u(T.format===oi,T.type),ut&&(it?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,at,bt,null));else if(T.isDataTexture)if(et.length>0){it&&ut&&e.texStorage2D(i.TEXTURE_2D,Ft,P,et[0].width,et[0].height);for(let nt=0,Vt=et.length;nt<Vt;nt++)Z=et[nt],it?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,at,bt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,P,Z.width,Z.height,0,at,bt,Z.data);T.generateMipmaps=!1}else it?(ut&&e.texStorage2D(i.TEXTURE_2D,Ft,P,K.width,K.height),pt&&He(T,K,at,bt)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,at,bt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,P,et[0].width,et[0].height,K.depth);for(let nt=0,Vt=et.length;nt<Vt;nt++)if(Z=et[nt],T.format!==pn)if(at!==null)if(it){if(pt)if(T.layerUpdates.size>0){let Rt=oc(Z.width,Z.height,T.format,T.type);for(let mt of T.layerUpdates){let Ht=Z.data.subarray(mt*Rt/Z.data.BYTES_PER_ELEMENT,(mt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,mt,Z.width,Z.height,1,at,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,at,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,P,Z.width,Z.height,K.depth,0,Z.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,at,bt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,P,Z.width,Z.height,K.depth,0,at,bt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(i.TEXTURE_2D,Ft,P,et[0].width,et[0].height);for(let nt=0,Vt=et.length;nt<Vt;nt++)Z=et[nt],T.format!==pn?at!==null?it?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,at,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,P,Z.width,Z.height,0,Z.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,at,bt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,P,Z.width,Z.height,0,at,bt,Z.data)}else if(T.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,P,K.width,K.height,K.depth),pt)if(T.layerUpdates.size>0){let nt=oc(K.width,K.height,T.format,T.type);for(let Vt of T.layerUpdates){let Rt=K.data.subarray(Vt*nt/K.data.BYTES_PER_ELEMENT,(Vt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,at,bt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,bt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,at,bt,K.data);else if(T.isData3DTexture)it?(ut&&e.texStorage3D(i.TEXTURE_3D,Ft,P,K.width,K.height,K.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,bt,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,at,bt,K.data);else if(T.isFramebufferTexture){if(ut)if(it)e.texStorage2D(i.TEXTURE_2D,Ft,P,K.width,K.height);else{let nt=K.width,Vt=K.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,P,nt,Vt,0,at,bt,null),nt>>=1,Vt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),g.add(T),nt.onpaint=Ht=>{let Ce=Ht.changedElements;for(let zn of g)Ce.includes(zn.image)&&(zn.needsUpdate=!0)},nt.requestPaint();return}let Vt;try{Vt=nt.getElementImageDefaultSize(K)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;nt.requestPaint();return}let Rt=Math.ceil(Vt.width),mt=Math.ceil(Vt.height);if(Rt===0||mt===0)return;(ut||R.__width!==Rt||R.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Rt,R.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Rt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ut){let nt=kt(et[0]);e.texStorage2D(i.TEXTURE_2D,Ft,P,nt.width,nt.height)}for(let nt=0,Vt=et.length;nt<Vt;nt++)Z=et[nt],it?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,bt,Z):e.texImage2D(i.TEXTURE_2D,nt,P,at,bt,Z);T.generateMipmaps=!1}else if(it){if(ut){let nt=kt(K);e.texStorage2D(i.TEXTURE_2D,Ft,P,nt.width,nt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,bt,K)}else e.texImage2D(i.TEXTURE_2D,0,P,at,bt,K);M(T)&&T.mipmapsAutoUpdate===!0&&y(tt),lt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function bn(R,T,B){if(T.image.length!==6)return;let tt=xe(R,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let rt=n.get(Q);if(Q.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let lt=jt.getPrimaries(jt.workingColorSpace),J=T.colorSpace===hn?null:jt.getPrimaries(T.colorSpace),K=T.colorSpace===hn||lt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,P=[];for(let mt=0;mt<6;mt++)!at&&!bt?P[mt]=_(T.image[mt],!0,s.maxCubemapSize):P[mt]=bt?T.image[mt].image:T.image[mt],P[mt]=Nt(T,P[mt]);let Z=P[0],et=r.convert(T.format,T.colorSpace),it=r.convert(T.type),ut=S(T.internalFormat,et,it,T.normalized,T.colorSpace),pt=T.isVideoTexture!==!0,Ft=rt.__version===void 0||tt===!0,nt=Q.dataReady,Vt=w(T,Z);he(i.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(ut=u(T.format===oi,T.type),Ft)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,Z.width,Z.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,Z.width,Z.height,0,et,it,null)}else if(at){pt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ut,Z.width,Z.height);for(let mt=0;mt<6;mt++){Rt=P[mt].mipmaps;for(let Ht=0;Ht<Rt.length;Ht++){let Ce=Rt[Ht];T.format!==pn?et!==null?pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht,0,0,Ce.width,Ce.height,et,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht,ut,Ce.width,Ce.height,0,Ce.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht,0,0,Ce.width,Ce.height,et,it,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht,ut,Ce.width,Ce.height,0,et,it,Ce.data)}}}else{if(Rt=T.mipmaps,pt&&Ft){Rt.length>0&&Vt++;let mt=kt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ut,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(bt){pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,P[mt].width,P[mt].height,et,it,P[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,P[mt].width,P[mt].height,0,et,it,P[mt].data);for(let Ht=0;Ht<Rt.length;Ht++){let zn=Rt[Ht].image[mt].image;pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht+1,0,0,zn.width,zn.height,et,it,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht+1,ut,zn.width,zn.height,0,et,it,zn.data)}}else{pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et,it,P[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,et,it,P[mt]);for(let Ht=0;Ht<Rt.length;Ht++){let Ce=Rt[Ht];pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht+1,0,0,et,it,Ce.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ht+1,ut,et,it,Ce.image[mt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),rt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function _e(R,T,B,tt,Q,rt){let lt=r.convert(B.format,B.colorSpace),J=r.convert(B.type),K=S(B.internalFormat,lt,J,B.normalized,B.colorSpace),at=n.get(T),bt=n.get(B);if(bt.__renderTarget=T,!at.__hasExternalTextures){let P=Math.max(1,T.width>>rt),Z=Math.max(1,T.height>>rt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,K,P,Z,T.depth,0,lt,J,null):e.texImage2D(Q,rt,K,P,Z,0,lt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Q,bt.__webglTexture,0,ye(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Q,bt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bn(R,T,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let tt=T.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,rt=u(T.stencilBuffer,Q),lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(T),rt,T.width,T.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(T),rt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,rt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,R)}else{let tt=T.textures;for(let Q=0;Q<tt.length;Q++){let rt=tt[Q],lt=r.convert(rt.format,rt.colorSpace),J=r.convert(rt.type),K=S(rt.internalFormat,lt,J,rt.normalized,rt.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(T),K,T.width,T.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(R,T,B){let tt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let rt=tt?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||rt.width!==T.width||rt.height!==T.height)&&(rt.width=T.width,rt.height=T.height,T.depthTexture.needsUpdate=!0),tt?vt(T.depthTexture,0):_t(T.depthTexture,0);let lt=Q.__webglTexture,J=ye(T),K=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,at=T.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ii)ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,lt,0);else if(T.depthTexture.format===oi)ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xn(R){let T=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=tt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)We(T.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?We(T.__webglFramebuffer[0],R,0):We(T.__webglFramebuffer,R,0);else if(B){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=i.createRenderbuffer(),Bn(T.__webglDepthbuffer[tt],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Bn(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(R,T,B){let tt=n.get(R);T!==void 0&&_e(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&xn(R)}function Tn(R){let T=R.texture,B=n.get(R),tt=n.get(T);R.addEventListener("dispose",N),C(R);let Q=R.textures,rt=R.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=T.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)B.__webglFramebuffer[J][K]=i.createFramebuffer()}else B.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[J]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(lt)for(let J=0,K=Q.length;J<K;J++){let at=n.get(Q[J]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let K=Q[J];B.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let at=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),P=S(K.internalFormat,at,bt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=ye(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,B.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Bn(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),he(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)_e(B.__webglFramebuffer[J][K],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else _e(B.__webglFramebuffer[J],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let J=0,K=Q.length;J<K;J++){let at=Q[J],bt=n.get(at),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),he(P,at),_e(B.__webglFramebuffer,R,at,i.COLOR_ATTACHMENT0+J,P,0),M(at)&&y(P)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),he(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)_e(B.__webglFramebuffer[K],R,T,i.COLOR_ATTACHMENT0,J,K);else _e(B.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,J,0);M(T)?y(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&xn(R)}function F(R){let T=R.textures;for(let B=0,tt=T.length;B<tt;B++){let Q=T[B];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let rt=b(R),lt=n.get(Q).__webglTexture;e.bindTexture(rt,lt),y(rt),e.unbindTexture()}}}let An=[];function ve(R){if(R.samples>0){if(ot(R)===!1){let T=R.textures,B=R.width,tt=R.height,Q=i.COLOR_BUFFER_BIT,rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(R),J=T.length>1;if(J)for(let at=0;at<T.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<T.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(T[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,B,tt,0,0,B,tt,Q,i.NEAREST),l===!0&&(An.length=0,An.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&An.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let at=0;at<T.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(T[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(R){let T=a.render.frame;p.get(R)!==T&&(p.set(R,T),R.update())}function Nt(R,T){let B=R.colorSpace,tt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==$i&&B!==hn&&(jt.getTransfer(B)===le?(tt!==pn||Q!==ln)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",B)),T}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=$,this.getTextureUnits=dt,this.setTextureUnits=Mt,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=vt,this.rebindTextures=wn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=xn,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ot,this.dispose=G}function mx(i,t){function e(n,s=hn){let r,a=jt.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===ql)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===pn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===zs)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Ir)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===Lr||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===To||n===Ao||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Lo||n===Dr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:gx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new In(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,p=null,g=null,d=null,m=null,x=null,v=typeof XRWebGLBinding<"u",f=new Sc,h={},_=e.getContextAttributes(),M=null,y=null,b=[],S=[],u=new Wt,w=null,C=null,E=new qe;E.viewport=new re;let L=new qe;L.viewport=new re;let N=[E,L],I=new Za,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _t=b[j];return _t===void 0&&(_t=new Is,b[j]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(j){let _t=b[j];return _t===void 0&&(_t=new Is,b[j]=_t),_t.getGripSpace()},this.getHand=function(j){let _t=b[j];return _t===void 0&&(_t=new Is,b[j]=_t),_t.getHandSpace()};function X(j){let _t=S.indexOf(j.inputSource);if(_t===-1)return;let wt=b[_t];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||a),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let j=0;j<b.length;j++){let _t=S[j];_t!==null&&(S[j]=null,b[j].disconnect(_t))}U=null,G=null,f.reset();for(let j in h)delete h[j];if(t.setRenderTarget(M),m=null,d=null,g=null,s=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(u.width,u.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return g===null&&v&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?oi:ii,It=_.stencil?ss:Mn);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new en(d.textureWidth,d.textureHeight,{format:pn,type:ln,depthTexture:new Zn(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new en(m.framebufferWidth,m.framebufferHeight,{format:pn,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q(j){for(let _t=0;_t<j.removed.length;_t++){let wt=j.removed[_t],It=S.indexOf(wt);It>=0&&(S[It]=null,b[It].disconnect(wt))}for(let _t=0;_t<j.added.length;_t++){let wt=j.added[_t],It=S.indexOf(wt);if(It===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=S.length){S.push(wt),It=Gt;break}else if(S[Gt]===null){S[Gt]=wt,It=Gt;break}if(It===-1)break}let vt=b[It];vt&&vt.connect(wt)}}function V(j,_t){_t===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_t.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let _t=j.near,wt=j.far;f.texture!==null&&(f.depthNear>0&&(_t=f.depthNear),f.depthFar>0&&(wt=f.depthFar)),I.near=L.near=E.near=_t,I.far=L.far=E.far=wt,(U!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,G=I.far),I.layers.mask=j.layers.mask|6,E.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let It=j.parent,vt=I.cameras;V(I,It);for(let Gt=0;Gt<vt.length;Gt++)V(vt[Gt],It);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),$(j,I,It)};function $(j,_t,wt){wt===null?j.matrix.copy(_t.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(_t.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_t.projectionMatrix),j.projectionMatrixInverse.copy(_t.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ra*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(j){return h[j]};let dt=null;function Mt(j,_t){if(p=_t.getViewerPose(c||a),x=_t,p!==null){let wt=p.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let It=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let Dt=0;Dt<wt.length;Dt++){let he=wt[Dt],xe=null;if(m!==null)xe=m.getViewport(he);else{let He=g.getViewSubImage(d,he);xe=He.viewport,Dt===0&&(t.setRenderTargetTextures(y,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(y))}let Kt=N[Dt];Kt===void 0&&(Kt=new qe,Kt.layers.enable(Dt),Kt.viewport=new re,N[Dt]=Kt),Kt.matrix.fromArray(he.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(he.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(xe.x,xe.y,xe.width,xe.height),Dt===0&&(I.matrix.copy(Kt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Kt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){g=n.getBinding();let Dt=g.getDepthInformation(wt[0]);Dt&&Dt.isValid&&Dt.texture&&f.init(Dt,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),g=n.getBinding();for(let Dt=0;Dt<wt.length;Dt++){let he=wt[Dt].camera;if(he){let xe=h[he];xe||(xe=new xr,h[he]=xe);let Kt=g.getCameraImage(he);xe.sourceTexture=Kt}}}}for(let wt=0;wt<b.length;wt++){let It=S[wt],vt=b[wt];It!==null&&vt!==void 0&&vt.update(It,_t,c||a)}dt&&dt(j,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),x=null}let Jt=new Ou;Jt.setAnimationLoop(Mt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}},_x=new ie,Yu=new zt;Yu.set(-1,0,0,0,1,0,0,0,1);function vx(i,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,sc(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,_,M,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(f,h):h.isMeshLambertMaterial?(r(f,h),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(f,h),g(f,h)):h.isMeshPhongMaterial?(r(f,h),p(f,h),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(f,h),d(f,h),h.isMeshPhysicalMaterial&&m(f,h,y)):h.isMeshMatcapMaterial?(r(f,h),x(f,h)):h.isMeshDepthMaterial?r(f,h):h.isMeshDistanceMaterial?(r(f,h),v(f,h)):h.isMeshNormalMaterial?r(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?l(f,h,_,M):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===on&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===on&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);let _=t.get(h),M=_.envMap,y=_.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yu),f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,_,M){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*_,f.scale.value=M*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function p(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function g(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function d(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,_){f.ior.value=h.ior,h.diffuseRoughness>0&&(f.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.retroreflectivity>0&&(f.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,h){h.matcap&&(f.matcap.value=h.matcap)}function v(f,h){let _=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(x(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",f));let b=M.program;n.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,u=y.length;S<u;S++){let w=y[S];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)p(w[C],S,C,b);else p(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,M,y,b){if(d(_,M,y,b)===!0){let S=_.__offset,u=_.value;if(Array.isArray(u)){let w=0;for(let C=0;C<u.length;C++){let E=u[C],L=v(E,!0);g(E,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else g(u,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function g(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,b){let S=_.value,u=M+"_"+y;if(Array.isArray(S)){b[u]===void 0&&(b[u]=[]);let w=b[u],C=!1;for(let E=0;E<S.length;E++)m(S[E],w,E)===!0&&(C=!0);return C}return m(S,b,u)}function m(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let b=M[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function x(_){let M=_.uniforms,y=0,b=16;for(let u=0,w=M.length;u<w;u++){let C=Array.isArray(M[u])?M[u]:[M[u]];for(let E=0,L=C.length;E<L;E++){let N=C[E],I=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(M[u])||Array.isArray(N.value),G=y;for(let O=0,q=I.length;O<q;O++){let V=I[O],$=v(V,U),dt=y%b,Mt=dt%$.boundary,Jt=dt+Mt;y+=Mt,Jt!==0&&b-Jt<$.storage&&(y+=b-Jt),O===0&&(G=y),y+=$.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((y-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(_){let M=_.target;M.removeEventListener("dispose",f),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:h}}var Mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function Sx(){return li===null&&(li=new Qi(Mx,16,16,Di,cn),li.name="DFG_LUT",li.minFilter=Ie,li.magFilter=Ie,li.wrapS=Rn,li.wrapT=Rn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var ko=class{constructor(t={}){let{canvas:e=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ln}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=m,f=new Set([no,eo,to]),h=new Set([ln,Mn,Bs,ss,ja,Qa]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,u=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,N=null,I=null,U=null,G=null;this._outputColorSpace=Xe;let X=0,O=0,q=null,V=-1,$=null,dt=new re,Mt=new re,Jt=null,j=new te(0),_t=0,wt=e.width,It=e.height,vt=1,Gt=null,Re=null,Dt=new re(0,0,wt,It),he=new re(0,0,wt,It),xe=!1,Kt=new ts,He=new Da,we=!1,bn=!1,_e=new ie,Bn=new H,We=new re,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function Tn(){return q===null?vt:1}let F=n;function An(A,D){return e.getContext(A,D)}let ve,ye,ot,Ne,Nt,kt,R,T,B,tt,Q,rt,lt,J,K,at,bt,P,Z,et,it,ut,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){let D="webgl2";if(F=An(D,A),F===null)throw An(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(A){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ut("WebGLRenderer: "+A.message),A}function Ft(){ve=new D0(F),ve.init(),it=new mx(F,ve),ye=new S0(F,ve,t,it),ot=new fx(F,ve),ye.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),I=F.createFramebuffer(),U=F.createFramebuffer(),G=F.createFramebuffer(),Ne=new U0(F),Nt=new Qg,kt=new px(F,ve,ot,Nt,ye,it,Ne),R=new L0(E),T=new Ff(F),ut=new y0(F,T),B=new N0(F,T,Ne,ut),tt=new B0(F,B,T,ut,Ne),P=new O0(F,ye,kt),K=new b0(Nt),Q=new jg(E,R,ve,ye,ut,K),rt=new vx(E,Nt),lt=new ex,J=new ox(ve),bt=new v0(E,R,ot,tt,x,l),at=new dx(E,tt,ye),pt=new yx(F,Ne,ye,ot),Z=new M0(F,ve,Ne),et=new F0(F,ve,Ne),Ne.programs=Q.programs,E.capabilities=ye,E.extensions=ve,E.properties=Nt,E.renderLists=lt,E.shadowMap=at,E.state=ot,E.info=Ne}v!==ln&&(C=new k0(v,e.width,e.height,o,s,r));let nt=new bc(E,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(A){A===void 0||A===vt||(vt=A,this.setSize(wt,It,!1))},this.getSize=function(A){return A.set(wt,It)},this.setSize=function(A,D,W=!0){if(nt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,It=D,e.width=Math.floor(A*vt),e.height=Math.floor(D*vt),W===!0&&(e.style.width=A+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(wt*vt,It*vt).floor()},this.setDrawingBufferSize=function(A,D,W){wt=A,It=D,vt=W,e.width=Math.floor(A*W),e.height=Math.floor(D*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(v===ln){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,D,W,z){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,D,W,z),ot.viewport(dt.copy(Dt).multiplyScalar(Tn()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,D,W,z){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,D,W,z),ot.scissor(Mt.copy(he).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(A){ot.setScissorTest(xe=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){Re=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,W=!0){let z=0;if(A){let k=!1;if(q!==null){let ct=q.texture.format;k=f.has(ct)}if(k){let ct=q.texture.type,Tt=h.has(ct),ht=bt.getClearColor(),yt=bt.getClearAlpha(),Ct=ht.r,Ot=ht.g,$t=ht.b;Tt?(_[0]=Ct,_[1]=Ot,_[2]=$t,_[3]=yt,F.clearBufferuiv(F.COLOR,0,_)):(M[0]=Ct,M[1]=Ot,M[2]=$t,M[3]=yt,F.clearBufferiv(F.COLOR,0,M))}else z|=F.COLOR_BUFFER_BIT}D&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),C!==null&&C.dispose(),bt.dispose(),lt.dispose(),J.dispose(),kt.dispose(),Nt.dispose(),R.dispose(),tt.dispose(),B.dispose(),ut.dispose(),pt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Kc),nt.removeEventListener("sessionend",$c),Gi.stop()};function Vt(A){A.preventDefault(),nc("WebGLRenderer: Context Lost."),L=!0}function Rt(){nc("WebGLRenderer: Context Restored."),L=!1;let A=Ne.autoReset,D=at.enabled,W=at.autoUpdate,z=at.needsUpdate,k=at.type;Ft(),Ne.autoReset=A,at.enabled=D,at.autoUpdate=W,at.needsUpdate=z,at.type=k}function mt(A){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ht(A){let D=A.target;D.removeEventListener("dispose",Ht),Ce(D)}function Ce(A){zn(A),Nt.remove(A)}function zn(A){let D=Nt.get(A).programs;D!==void 0&&(D.forEach(function(W){Q.releaseProgram(W)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,W,z,k,ct){D===null&&(D=xn);let Tt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ht=Xd(A,D,W,z,k);ot.setMaterial(z,Tt);let yt=W.index,Ct=1;if(z.wireframe===!0){if(yt=B.getWireframeAttribute(W),yt===void 0)return;Ct=2}let Ot=W.drawRange,$t=W.attributes.position,Et=Ot.start*Ct,qt=(Ot.start+Ot.count)*Ct;ct!==null&&(Et=Math.max(Et,ct.start*Ct),qt=Math.min(qt,(ct.start+ct.count)*Ct)),yt!==null?(Et=Math.max(Et,0),qt=Math.min(qt,yt.count)):$t!=null&&(Et=Math.max(Et,0),qt=Math.min(qt,$t.count));let Te=qt-Et;if(Te<0||Te===1/0)return;ut.setup(k,z,ht,W,yt);let fe,de=Z;if(yt!==null&&(fe=T.get(yt),de=et,de.setIndex(fe)),k.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*Tn()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(k.isLine){let $e=z.linewidth;$e===void 0&&($e=1),ot.setLineWidth($e*Tn()),k.isLineSegments?de.setMode(F.LINES):k.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else k.isPoints?de.setMode(F.POINTS):k.isSprite&&de.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))de.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let $e=k._multiDrawStarts,At=k._multiDrawCounts,rn=k._multiDrawCount,oe=yt?T.get(yt).bytesPerElement:1,Vi=Nt.get(z).currentProgram.getUniforms();for(let je=0;je<rn;je++)Vi.setValue(F,"_gl_DrawID",je),de.render($e[je]/oe,At[je])}else if(k.isInstancedMesh)de.renderInstances(Et,Te,k.count);else if(W.isInstancedBufferGeometry){let $e=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,At=Math.min(W.instanceCount,$e);de.renderInstances(Et,Te,At)}else de.render(Et,Te)};function Jc(A,D,W,z){N!==null&&A.isNodeMaterial&&N.setObject(z,A),we===!0&&K.setState(A,W,!1),A.transparent===!0&&A.side===Dn&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,$s(A,D,z),A.side=Ii,A.needsUpdate=!0,$s(A,D,z),A.side=Dn):$s(A,D,z)}this.compile=function(A,D,W=null){W===null&&(W=A),N!==null&&N.renderStart(A,D,W),S=J.get(W),S.init(D),w.push(S),W.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),bn=this.localClippingEnabled,we=K.init(this.clippingPlanes,bn),we===!0&&K.setGlobalState(this.clippingPlanes,D),N!==null&&at.render(S.state.shadowsArray,W,D);let z=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ct=k.material;if(ct)if(Array.isArray(ct))for(let Tt=0;Tt<ct.length;Tt++){let ht=ct[Tt];Jc(ht,W,D,k),z.add(ht)}else Jc(ct,W,D,k),z.add(ct)}),S=w.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(A,D,W=null){let z=this.compile(A,D,W);return new Promise(k=>{function ct(){if(z.forEach(function(Tt){let yt=Nt.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&z.delete(Tt)}),z.size===0){k(A);return}setTimeout(ct,10)}ve.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let tl=null;function Hd(A){tl&&tl(A)}function Kc(){Gi.stop()}function $c(){Gi.start()}let Gi=new Ou;Gi.setAnimationLoop(Hd),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(A){tl=A,nt.setAnimationLoop(A),A===null?Gi.stop():Gi.start()},nt.addEventListener("sessionstart",Kc),nt.addEventListener("sessionend",$c),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(A,D);let W=nt.enabled===!0&&nt.isPresenting===!0,z=C!==null&&(q===null||W)&&C.begin(E,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,D,q),S=J.get(A,w.length),S.init(D),S.state.textureUnits=kt.getTextureUnits(),w.push(S),_e.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?He.setFromArrayCamera(D):Kt.setFromProjectionMatrix(_e,Cn,D.reversedDepth),bn=this.localClippingEnabled,we=K.init(this.clippingPlanes,bn),b=lt.get(A,u.length),b.init(),u.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=E.xr.getDepthSensingMesh();Tt!==null&&el(Tt,D,-1/0,E.sortObjects)}el(A,D,0,E.sortObjects),b.finish(),N!==null&&N.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(Gt,Re),wn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,wn&&bt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&K.beginShadows();let k=S.state.shadowsArray;if(at.render(k,A,D),we===!0&&K.endShadows(),(z&&C.hasRenderPass())===!1){let Tt=b.opaque,ht=b.transmissive;if(S.setupLights(),D.isArrayCamera){let yt=D.cameras;if(ht.length>0)for(let Ct=0,Ot=yt.length;Ct<Ot;Ct++){let $t=yt[Ct];Qc(Tt,ht,A,$t)}wn&&bt.render(A);for(let Ct=0,Ot=yt.length;Ct<Ot;Ct++){let $t=yt[Ct];jc(b,A,$t,$t.viewport)}}else ht.length>0&&Qc(Tt,ht,A,D),wn&&bt.render(A),jc(b,A,D)}q!==null&&O===0&&(kt.updateMultisampleRenderTarget(q),kt.updateRenderTargetMipmap(q)),z&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,D),ut.resetDefaultState(),V=-1,$=null,w.pop(),w.length>0?(S=w[w.length-1],kt.setTextureUnits(S.state.textureUnits),we===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,u.pop(),u.length>0?b=u[u.length-1]:b=null,N!==null&&N.renderEnd()};function el(A,D,W,z){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Tt=D.isArrayCamera?He:Kt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){z&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let ht=tt.update(A),yt=A.material;yt.visible&&b.push(A,ht,yt,W,We.z,null,D)}}else if(A.isMesh||A.isLine||A.isPoints){let Tt=D.isArrayCamera?He:Kt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){let ht=tt.update(A),yt=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),We.copy(ht.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(yt)){let Ct=ht.groups;for(let Ot=0,$t=Ct.length;Ot<$t;Ot++){let Et=Ct[Ot],qt=yt[Et.materialIndex];qt&&qt.visible&&b.push(A,ht,qt,W,We.z,Et,D)}}else yt.visible&&b.push(A,ht,yt,W,We.z,null,D)}}}let ct=A.children;for(let Tt=0,ht=ct.length;Tt<ht;Tt++)el(ct[Tt],D,W,z)}function jc(A,D,W,z){let{opaque:k,transmissive:ct,transparent:Tt}=A;S.setupLightsView(W),we===!0&&K.setGlobalState(E.clippingPlanes,W),z&&ot.viewport(dt.copy(z)),k.length>0&&Hr(k,D,W),ct.length>0&&Hr(ct,D,W),Tt.length>0&&Hr(Tt,D,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Qc(A,D,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Et=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new en(1,1,{generateMipmaps:!0,type:Et?cn:ln,minFilter:Nn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ct=S.state.transmissionRenderTarget[z.id],Tt=z.viewport||dt;ct.setSize(Tt.z*E.transmissionResolutionScale,Tt.w*E.transmissionResolutionScale);let ht=E.getRenderTarget(),yt=E.getActiveCubeFace(),Ct=E.getActiveMipmapLevel();E.setRenderTarget(ct),E.getClearColor(j),_t=E.getClearAlpha(),_t<1&&E.setClearColor(16777215,.5),E.clear(),wn&&bt.render(W);let Ot=E.toneMapping;E.toneMapping=ai;let $t=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),we===!0&&K.setGlobalState(E.clippingPlanes,z),Hr(A,W,z),kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let qt=0,Te=D.length;qt<Te;qt++){let fe=D[qt],{object:de,geometry:$e,material:At,group:rn}=fe;if(At.side===Dn&&de.layers.test(z.layers)){let oe=At.side;At.side=on,At.needsUpdate=!0,th(de,W,z,$e,At,rn),At.side=oe,At.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct))}E.setRenderTarget(ht,yt,Ct),E.setClearColor(j,_t),$t!==void 0&&(z.viewport=$t),E.toneMapping=Ot}function Hr(A,D,W){let z=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ct=A.length;k<ct;k++){let Tt=A[k],{object:ht,geometry:yt,group:Ct}=Tt,Ot=Tt.material;Ot.allowOverride===!0&&z!==null&&(Ot=z),ht.layers.test(W.layers)&&th(ht,D,W,yt,Ot,Ct)}}function th(A,D,W,z,k,ct){N!==null&&k.isNodeMaterial&&N.setObject(A,k),A.onBeforeRender(E,D,W,z,k,ct),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(E,D,W,z,A,ct),k.transparent===!0&&k.side===Dn&&k.forceSinglePass===!1?(k.side=on,k.needsUpdate=!0,E.renderBufferDirect(W,D,z,k,A,ct),k.side=Ii,k.needsUpdate=!0,E.renderBufferDirect(W,D,z,k,A,ct),k.side=Dn):E.renderBufferDirect(W,D,z,k,A,ct),A.onAfterRender(E,D,W,z,k,ct)}function eh(A){let D=0;for(let W of A)W.texture!==null&&D++;return D}function $s(A,D,W){D.isScene!==!0&&(D=xn);let z=Nt.get(A),k=S.state.lights,ct=S.state.shadowsArray,Tt=k.state.version,ht=Q.getParameters(A,k.state,ct,D,W,S.state.lightProbeGridArray),yt=Q.getProgramCacheKey(ht),Ct=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=R.get(A.envMap||z.environment,Ot),z.envMapRotation=z.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Ct===void 0&&(A.addEventListener("dispose",Ht),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let $t=Ct.get(yt);if($t!==void 0){if(z.currentProgram===$t&&z.lightsStateVersion===Tt)return ih(A,ht),$t}else ht.uniforms=Q.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,W,ht),A.onBeforeCompile(ht,E),$t=Q.acquireProgram(ht,yt),Ct.set(yt,$t),z.uniforms=ht.uniforms;let Et=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Et.clippingPlanes=K.uniform),ih(A,ht),z.needsLights=Yd(A),z.lightsStateVersion=Tt,z.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.sunLights.value=k.state.sun,Et.sunLightShadows.value=k.state.sunShadow,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.sunShadowMatrix.value=k.state.sunShadowMatrix,Et.sunShadowCascade.value=k.state.sunShadowCascade,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=eh(S.state.lightProbeGridArray),z.currentProgram=$t,z.uniformsList=null,$t}function Wd(A,D,W,z,k){let ct=Nt.get(A),Tt=ct.currentProgram.id+","+z+","+k,ht=ct.programVariants.get(Tt);return ht===void 0?(ht=$s(A,D,W),ct.programVariants.set(Tt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=z,ct.toneMapping=k),ht}function nh(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=ks.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function ih(A,D){let W=Nt.get(A);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Xd(A,D,W,z,k){D.isScene!==!0&&(D=xn),kt.resetTextureUnits();let ct=D.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,ht=q===null?E.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:jt.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=R.get(z.envMap||Tt,yt),Ot=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Et=!!W.morphAttributes.position,qt=!!W.morphAttributes.normal,Te=!!W.morphAttributes.color,fe=ai;z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(fe=E.toneMapping);let de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=de!==void 0?de.length:0,At=Nt.get(z),rn=S.state.lights;if(we===!0&&(bn===!0||A!==$)){let pe=A===$&&z.id===V;K.setState(z,A,pe)}let oe=!1,Vi=!1;z.version===At.__version?At.needsLights&&At.lightsStateVersion!==rn.state.version||k.isBatchedMesh&&At.batching===!1||!k.isBatchedMesh&&At.batching===!0||k.isBatchedMesh&&At.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&At.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&At.instancing===!1||!k.isInstancedMesh&&At.instancing===!0||k.isSkinnedMesh&&At.skinning===!1||!k.isSkinnedMesh&&At.skinning===!0||k.isInstancedMesh&&At.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&At.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&At.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&At.instancingMorph===!1&&k.morphTexture!==null||At.envMap!==Ct||z.fog===!0&&At.fog!==ct||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==K.numPlanes||At.numIntersection!==K.numIntersection)||At.vertexAlphas!==Ot||At.vertexTangents!==$t||At.morphTargets!==Et||At.morphNormals!==qt||At.morphColors!==Te||At.morphTargetsCount!==$e||At.numLightProbeGrids!==eh(S.state.lightProbeGridArray)?oe=!0:(At.outputColorSpace!==ht||At.toneMapping!==fe)&&(Vi=!0):(oe=!0,At.__version=z.version);let je=At.currentProgram;(oe===!0||Vi===!0)&&(je=Vi===!0?Wd(z,D,k,ht,fe):$s(z,D,k),N&&z.isNodeMaterial&&N.onUpdateProgram(z,je,At));let Wr=!1,Si=!1,Hi=!1,ne=je.getUniforms(),ze=At.uniforms;if(ot.useProgram(je.program)&&(Wr=!0,Si=!0,Hi=!0),z.id!==V&&(V=z.id,Si=!0),Wr||$!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ne.setValue(F,"projectionMatrix",A.projectionMatrix),ne.setValue(F,"viewMatrix",A.matrixWorldInverse);let Fe=ne.map.cameraPosition;Fe!==void 0&&Fe.setValue(F,Bn.setFromMatrixPosition(A.matrixWorld)),ye.logarithmicDepthBuffer&&ne.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ne.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Si=!0,Hi=!0)}if(At.needsLights&&(rn.state.sunShadowMap.length>0&&ne.setValue(F,"sunShadowMap",rn.state.sunShadowMap,kt),rn.state.directionalShadowMap.length>0&&ne.setValue(F,"directionalShadowMap",rn.state.directionalShadowMap,kt),rn.state.spotShadowMap.length>0&&ne.setValue(F,"spotShadowMap",rn.state.spotShadowMap,kt),rn.state.pointShadowMap.length>0&&ne.setValue(F,"pointShadowMap",rn.state.pointShadowMap,kt)),k.isSkinnedMesh){ne.setOptional(F,k,"bindMatrix"),ne.setOptional(F,k,"bindMatrixInverse");let pe=k.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ne.setValue(F,"boneTexture",pe.boneTexture,kt))}k.isBatchedMesh&&(ne.setOptional(F,k,"batchingTexture"),ne.setValue(F,"batchingTexture",k._matricesTexture,kt),ne.setOptional(F,k,"batchingIdTexture"),ne.setValue(F,"batchingIdTexture",k._indirectTexture,kt),ne.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&ne.setValue(F,"batchingColorTexture",k._colorsTexture,kt));let kn=W.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&P.update(k,W,je),(Si||At.receiveShadow!==k.receiveShadow)&&(At.receiveShadow=k.receiveShadow,ne.setValue(F,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(ze.envMapIntensity.value=D.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Sx()),Si){if(ne.setValue(F,"toneMappingExposure",E.toneMappingExposure),At.needsLights&&qd(ze,Hi),ct&&z.fog===!0&&rt.refreshFogUniforms(ze,ct),rt.refreshMaterialUniforms(ze,z,vt,It,S.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let pe=y,Fe=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(pe.textures[Fe]=Qn.texture,pe.min[Fe]=Qn.boundingBox.min,pe.max[Fe]=Qn.boundingBox.max,pe.resolution[Fe]=Qn.resolution,pe.intensity[Fe]=Qn.intensity,Fe++);for(let Qn in pe)pe[Qn].length=Fe;ze.probesSH.value=pe.textures,ze.probesMin.value=pe.min,ze.probesMax.value=pe.max,ze.probesResolution.value=pe.resolution,ze.probesIntensity.value=pe.intensity}ks.upload(F,nh(At),ze,kt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ks.upload(F,nh(At),ze,kt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ne.setValue(F,"center",k.center),ne.setValue(F,"modelViewMatrix",k.modelViewMatrix),ne.setValue(F,"normalMatrix",k.normalMatrix),ne.setValue(F,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let pe=z.uniformsGroups;for(let Fe=0,Qn=pe.length;Fe<Qn;Fe++){let rh=pe[Fe];pt.update(rh,je),pt.bind(rh,je)}}return je}function qd(A,D){A.ambientLightColor.needsUpdate=D,A.sunLights.needsUpdate=D,A.sunLightShadows.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function Yd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,D,W){let z=Nt.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=D,Nt.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let W=Nt.get(A);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,W=0){q=A,X=D,O=W;let z=null,k=!1,ct=!1;if(A){let ht=Nt.get(A);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),dt.copy(A.viewport),Mt.copy(A.scissor),Jt=A.scissorTest,ot.viewport(dt),ot.scissor(Mt),ot.setScissorTest(Jt),V=-1;return}else if(ht.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(ht.__hasExternalTextures)kt.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(ht.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let yt=A.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ct=!0);let Ct=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ct[D])?z=Ct[D][W]:z=Ct[D],k=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?z=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[W]:z=Ct,dt.copy(A.viewport),Mt.copy(A.scissor),Jt=A.scissorTest}else dt.copy(Dt).multiplyScalar(vt).round(),Mt.copy(he).multiplyScalar(vt).round(),Jt=xe;if(W!==0&&(z=I),ot.bindFramebuffer(F.FRAMEBUFFER,z)&&ot.drawBuffers(A,z),ot.viewport(dt),ot.scissor(Mt),ot.setScissorTest(Jt),k){let ht=Nt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,W)}else if(ct){let ht=D;for(let yt=0;yt<A.textures.length;yt++){let Ct=Nt.get(A.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,W,ht)}}else if(A!==null&&W!==0){let ht=Nt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,W)}V=-1};function sh(A){let D=Nt.get(A);return(D.__readFormat!==A.format||D.__readType!==A.type)&&(D.__readFormat=A.format,D.__readType=A.type,D.__formatReadable=ye.textureFormatReadable(A.format),D.__typeReadable=ye.textureTypeReadable(A.type)),D}this.readRenderTargetPixels=function(A,D,W,z,k,ct,Tt,ht=0){if(!(A&&A.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,yt);try{let Ot=A.textures[ht],$t=Ot.format,Et=Ot.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let qt=sh(Ot);if(qt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-z&&W>=0&&W<=A.height-k&&F.readPixels(D,W,z,k,it.convert($t),it.convert(Et),ct)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(A,D,W,z,k,ct,Tt,ht=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(D>=0&&D<=A.width-z&&W>=0&&W<=A.height-k){let Ct=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,yt);let Ot=A.textures[ht],$t=Ot.format,Et=Ot.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let qt=sh(Ot);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(D,W,z,k,it.convert($t),it.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hu(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Te),F.deleteSync(fe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,W=0){let z=Math.pow(2,-W),k=Math.floor(A.image.width*z),ct=Math.floor(A.image.height*z),Tt=D!==null?D.x:0,ht=D!==null?D.y:0;kt.setTexture2D(A,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Tt,ht,k,ct),ot.unbindTexture()},this.copyTextureToTexture=function(A,D,W=null,z=null,k=0,ct=0){let Tt,ht,yt,Ct,Ot,$t,Et,qt,Te,fe=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(W!==null)Tt=W.max.x-W.min.x,ht=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ot=W.min.y,$t=W.isBox3?W.min.z:0;else{let ne=Math.pow(2,-k);Tt=Math.floor(A.width*ne),ht=Math.floor(A.height*ne),A.isDataArrayTexture?yt=fe.depth:A.isData3DTexture?yt=Math.floor(fe.depth*ne):yt=1,Ct=0,Ot=0,$t=0}z!==null?(Et=z.x,qt=z.y,Te=z.z):(Et=0,qt=0,Te=0);let de=it.convert(D.format),$e=it.convert(D.type),At;D.isData3DTexture?(kt.setTexture3D(D,0),At=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(kt.setTexture2DArray(D,0),At=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(D,0),At=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let rn=ot.getParameter(F.UNPACK_ROW_LENGTH),oe=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=ot.getParameter(F.UNPACK_SKIP_PIXELS),je=ot.getParameter(F.UNPACK_SKIP_ROWS),Wr=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,$t);let Si=A.isDataArrayTexture||A.isData3DTexture,Hi=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let ne=Nt.get(A),ze=Nt.get(D),kn=Nt.get(ne.__renderTarget),pe=Nt.get(ze.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,kn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Fe=0;Fe<yt;Fe++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,k,$t+Fe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(D).__webglTexture,ct,Te+Fe)),F.blitFramebuffer(Ct,Ot,Ct+Tt,Ot+ht,Et,qt,Et+Tt,qt+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||Nt.has(A)){let ne=Nt.get(A),ze=Nt.get(D);ot.bindFramebuffer(F.READ_FRAMEBUFFER,U),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let kn=0;kn<yt;kn++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ne.__webglTexture,k,$t+kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ne.__webglTexture,k),Hi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.__webglTexture,ct,Te+kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,ct),k!==0?F.blitFramebuffer(Ct,Ot,Ct+Tt,Ot+ht,Et,qt,Et+Tt,qt+ht,F.COLOR_BUFFER_BIT,F.NEAREST):Hi?F.copyTexSubImage3D(At,ct,Et,qt,Te+kn,Ct,Ot,Tt,ht):F.copyTexSubImage2D(At,ct,Et,qt,Ct,Ot,Tt,ht);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hi?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(At,ct,Et,qt,Te,Tt,ht,yt,de,$e,fe.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(At,ct,Et,qt,Te,fe.width,fe.height,yt,de,fe.data):F.texSubImage3D(At,ct,Et,qt,Te,Tt,ht,yt,de,$e,fe):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,Et,qt,Tt,ht,de,$e,fe.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,Et,qt,fe.width,fe.height,de,fe.data):F.texSubImage2D(F.TEXTURE_2D,ct,Et,qt,Tt,ht,de,$e,fe);ot.pixelStorei(F.UNPACK_ROW_LENGTH,rn),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),ot.pixelStorei(F.UNPACK_SKIP_ROWS,je),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,Wr),ct===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(At),ot.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){X=0,O=0,q=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var wc=`
precision highp float; uniform vec3 uEye, uSunP, uSunK, uSunC, uSunL, uTop, uMid, uHor, uGlowC, uRamp[5]; uniform vec4 uFog; uniform float uTime, uSunR, uClipY, uExp, uDusk; uniform sampler2D uNoise;
vec3 ramp(float t){ t = clamp(t, 0., 1.)*4.; vec3 c = mix(uRamp[0], uRamp[1], smoothstep(0., 1., t)); c = mix(c, uRamp[2], smoothstep(1., 2., t)); c = mix(c, uRamp[3], smoothstep(2., 3., t)); return mix(c, uRamp[4], smoothstep(3., 4., t)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 skyG(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(uHor, uMid, smoothstep(0., .30, y)); c = mix(c, uTop, smoothstep(.16, .85, y)); float g = max(dot(d, normalize(uSunP - uEye)), 0.); return mix(c, uSunC, pow(g, 7.)*.16 + pow(g, 60.)*.30); }
vec3 air(vec3 c, vec3 p){ vec3 d = p - uEye; float L = length(d); d /= L; float a = 1. - exp(-L*uFog.x*exp(-max(p.y, 0.)*uFog.y)); d.y = abs(d.y)*.45; return mix(c, skyG(normalize(d)), a); }
`,Jn=wc+`vec4 put(vec3 c, float a){ return vec4(max(c, 0.) + (ign(gl_FragCoord.xy) - .5)*.0028, a); }
`,Zu=`
attribute vec4 col, lit; varying vec3 vP, vN; varying vec4 vC; varying vec3 vL; varying vec3 vO;
void main(){ vec4 p = modelMatrix*vec4(position, 1.); vP = p.xyz; vO = position; vN = mat3(modelMatrix)*normal; vC = vec4(col.r, col.g*255./32., col.b, 1.); vL = lit.rgb*lit.rgb*lit.a*lit.a*6.; gl_Position = projectionMatrix*viewMatrix*p; }`,Ju=`
uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM; uniform vec3 uShadowK;
float shade(vec3 p, vec3 n){ if (uShadowK.z < .5) return 1.; vec4 q = uShadowM*vec4(p + n*uShadowK.y, 1.); vec3 s = q.xyz*.5 + .5; if (any(lessThan(s, vec3(0.))) || any(greaterThan(s, vec3(1.)))) return 1.; float a = ign(gl_FragCoord.xy)*6.283, o = 0.; s.z -= .0003; for (int i = 0; i < 6; i++) { float t = a + float(i)*2.4, r = sqrt((float(i) + .5)/6.)*uShadowK.x; o += texture(uShadow, vec3(s.xy + vec2(cos(t), sin(t))*r, s.z)); } return o/6.; }`,Ku=Jn+Ju+`
varying vec3 vP, vN, vO, vL; varying vec4 vC;
vec3 gold(float t){ vec3 a = vec3(.055, .016, .004), b = vec3(.42, .17, .035), c = vec3(.92, .56, .17), d = vec3(1., .90, .62); return t < .4 ? mix(a, b, t/.4) : t < .75 ? mix(b, c, (t - .4)/.35) : mix(c, d, min(1., (t - .75)/.25)); }
void main(){
  if (vP.y < uClipY) discard; vec3 n = normalize(vN), v = normalize(vP - uEye); if (dot(n, v) > 0.) n = -n; int k = int(vC.g + .5); float al = vC.r, dist = distance(vP, uEye);
  if (k == 2) { gl_FragColor = put(air(uGlowC*(.72 + .5*al), vP*vec3(1., 1., 1.)), .5 + .5*al*exp(-dist*uFog.x*.7)); return; }
  float sun = max(dot(n, uSunK), 0.); if (sun > 0.) sun *= shade(vP, normalize(vN)); vec3 L = vL + uSunL*sun; float l = dot(L, vec3(.30, .55, .15));
  if (k == 1) { vec3 r = reflect(v, n); float e = .50 + .42*r.y + .16*sin(r.x*5. + r.y*3.) + .10*sin(r.z*9. + r.x*4.); e = e*(.35 + .75*(1. - exp(-l*1.6))) + pow(max(dot(r, uSunK), 0.), 24.)*.9*step(.01, dot(uSunL, vec3(1.))) + pow(1. - abs(dot(n, v)), 4.)*.35; vec3 c = mix(gold(clamp(e, 0., 1.)), skyG(r), .16); gl_FragColor = put(air(c, vP), .5 + .32*smoothstep(.75, 1.1, e)*exp(-dist*.006)); return; }
  // Laid in courses: every block a slightly different pale, a fine joint between them, gone before it can shimmer.
  float d = 1.; if (vC.b > .5) { vec2 u = abs(n.y) > .7 ? vO.xz : abs(n.x) > abs(n.z) ? vO.zy : vO.xy; vec2 s = abs(n.y) > .7 ? vec2(3.2, 3.2) : vec2(3.4, 1.45); vec2 c = u/s; c.x += .5*mod(floor(c.y), 2.); vec2 id = floor(c), f = fract(c); float h = fract(sin(dot(id, vec2(127.1, 311.7)))*43758.5453), w = max(fwidth(c.x)*s.x, fwidth(c.y)*s.y), z = 1. - smoothstep(.12, .7, w); vec2 e = min(f, 1. - f)*s; float j = 1. - smoothstep(.018, .018 + max(w, .012)*1.2, min(e.x, e.y)); d = 1. + ((h - .5)*.16 - j*.34)*z; }
  if (k == 5) { float h = vO.y/1.15, w = fwidth(h), f = fract(h); d = 1. - .20*floor(mod(h, 2.))*(1. - smoothstep(.3, 1., w)) - .30*(1. - smoothstep(.03, .05 + w, min(f, 1. - f)))*(1. - smoothstep(.25, .8, w)); } vec3 no = texture2D(uNoise, (abs(n.y) > .7 ? vP.xz : vP.xy*vec2(1., .45) + vP.z*vec2(.7, .13))*.021).rgb; d *= .93 + .14*no.r; if (k == 4) { float b = texture2D(uNoise, vec2(atan(vN.z, vN.x)*.9, vO.y*.05 + vO.x*.03)).g; d *= .62 + .8*b; } if (k == 3) d *= .9 + .2*no.g;
  l *= al*d; float t = 1. - exp(-l*uExp); vec3 c = ramp(t); vec3 hue = L/max(l/(al*d), 1e-3); c *= mix(vec3(1.), clamp(hue, .4, 1.8), .22); if (k == 3) { float f = pow(1. - abs(dot(n, v)), 3.); c = c*.75 + skyG(reflect(v, n))*(.03 + .22*f)*min(1., l*6.); }
  gl_FragColor = put(air(c, vP), .5);
}`,$u="void main(){ gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }",ju="varying vec4 q; void main(){ q = vec4(position.xy, 1., 1.); gl_Position = vec4(position.xy, 1., 1.); }",Qu=Jn+`varying vec4 q; uniform mat4 uInv; uniform float uCloud;
void main(){ vec4 h = uInv*q; vec3 d = normalize(h.xyz/h.w - uEye); if (uClipY > -1e8 && d.y < 0.) d.y = -d.y; vec3 s = uSunP - uEye; float D = length(s); s /= D; vec3 c = skyG(d); float g = acos(clamp(dot(d, s), -1., 1.)), r = uSunR/D, w = fwidth(g); float a = .5;
  // Clouds cut from paper: long flat shapes, each lit along its top.
  if (uCloud > 0. && d.y > .004) { float y = d.y; for (int i = 0; i < 4; i++) { float f = float(i), k = .045 + f*.075; vec2 u = vec2(atan(d.x, -d.z)*(1.5 - f*.17) + uTime*.0011*(f + 1.) + f*3.7, f*.31); float n = textureLod(uNoise, u*vec2(.55, 1.), 0.).r*.7 + textureLod(uNoise, u*vec2(1.9, 1.) + .3, 0.).g*.3; float top = k + (n - .52)*.21, m = smoothstep(top + .0016, top - .0016, y)*smoothstep(k - .052 - f*.012, k + .01, y)*step(.0, top - k + .05); float edge = smoothstep(top - .020, top, y); vec3 b = mix(mix(uHor, uMid, .30 + f*.17), uSunC, edge*(.22 + .55*exp(-g*2.2))); c = mix(c, b, m*uCloud*(.62 - f*.09)); } }
  float o = 1. - smoothstep(r - w, r + w, g); if (r > .0015) { c = mix(c, uSunC, o); c += uSunC*.22*exp(-max(g - r, 0.)/(r*.55 + .012))*(1. - o); a = .5 + .5*o; } gl_FragColor = put(c, a); }`,td=wc+`varying vec3 vP; varying vec2 vS; uniform float uY, uSwell;
void main(){ vec3 p = position; p.y = uY; vec2 q = p.xz; vS = vec2(0.);
  #ifdef SEA
  float D = distance(p.xz, uEye.xz), k = uSwell*exp(-D*.006); for (int i = 0; i < 4; i++) { float f = float(i), L = 30./(1. + f*.9), a = .5 + f*1.3; vec2 d = vec2(sin(a)*.6, cos(a)); float w = 6.283/L, A = .42/(1. + f*.8), t = dot(q, d)*w + uTime*sqrt(9.8*w)*.55; p.xz += d*A*cos(t)*k; p.y += A*sin(t)*k; vS += d*w*A*cos(t)*k; }
  #endif
  vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,ed=Jn+`varying vec3 vP; varying vec2 vS; uniform sampler2D uMirror, uFlow; uniform vec2 uRes; uniform vec4 uFlowBox; uniform vec3 uDeep; uniform float uRough;
void main(){ vec3 v = vP - uEye; float D = length(v); v /= D; vec4 fl = texture2D(uFlow, (vP.xz - uFlowBox.xy)/uFlowBox.zw); vec2 f = (fl.xy*4. - 2.)*.06;
  // Flow map: two copies of the ripples, each carried along the current and swapped before it stretches.
  float a = fract(uTime*.11), b = fract(uTime*.11 + .5), m = abs(a - .5)*2.; vec2 u = vP.xz*.045, x = vP.xz*.17; vec2 n = mix(texture2D(uNoise, u - f*a).rg + texture2D(uNoise, x - f*a*3.).ba, texture2D(uNoise, u - f*b + .37).rg + texture2D(uNoise, x - f*b*3. + .61).ba, m) - 1.; n += vS*.9;
  float far = exp(-D*.010); vec2 s = gl_FragCoord.xy/uRes + n*vec2(.05, .16)*uRough*(.25 + .75*far); vec3 r = texture2D(uMirror, clamp(s, .002, .998)).rgb; float F = .10 + .90*pow(1. - max(-v.y, 0.), 4.); vec3 deep = mix(uDeep, uRamp[1], .25 + .5*n.x*uRough); vec3 c = mix(deep, r, clamp(F, 0., .94));
  #ifdef SEA
  vec3 sd = normalize(uSunP - uEye); float tz = max(dot(normalize(vec3(v.x, 0., v.z)), normalize(vec3(sd.x, 0., sd.z))), 0.); vec2 g = texture2D(uNoise, vP.xz*vec2(.11, .30) + uTime*vec2(.01, .05)).rg; float gl = smoothstep(.66, .74, g.x*.6 + g.y*.4 + pow(tz, 40.)*.16)*pow(tz, 18.)*exp(-D*.0016); c = mix(c, uSunC, gl*.9);
  float cr = smoothstep(.30, .44, dot(vS, vec2(.4, 1.))*.8 + n.x*.22)*exp(-D*.014); c = mix(c, uRamp[3], cr*.35); float A = .5 + gl*.30;
  #else
  float A = .5;
  #endif
  #ifndef FLOOR
  float sh = smoothstep(.55, .95, fl.b + n.y*.30); c = mix(c, uRamp[3], sh*.22);
  #endif
  gl_FragColor = put(air(c, vP*vec3(1., 0., 1.)), A); }`,Tc=`attribute vec4 at, cell; attribute float asp; varying vec2 q; varying vec3 vP; varying float vH; uniform vec3 uFace, uEye; uniform float uFlat;
void main(){ vec3 f = uFlat > .5 ? uFace : uEye - at.xyz; vec3 s = normalize(vec3(f.z, 0., -f.x)); vec3 p = at.xyz + s*position.x*at.w*asp + vec3(0., (position.y + .5)*at.w - .02, 0.); q = mix(cell.xy, cell.zw, uv); vH = uv.y; vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,nd=Jn+"uniform sampler2D uFigs; uniform float uLift; varying vec2 q; varying vec3 vP; varying float vH; void main(){ if (vP.y < uClipY) discard; float a = smoothstep(.30, .70, texture2D(uFigs, q).r); if (a < .3) discard; vec3 c = mix(uRamp[0], uRamp[1], .25*vH + uLift); gl_FragColor = vec4(air(c, vP), a); }",id="uniform sampler2D uFigs; varying vec2 q; void main(){ if (texture2D(uFigs, q).r < .5) discard; gl_FragColor = vec4(1.); }",Ac=wc+`attribute vec4 at; attribute vec3 rot; varying vec2 q; varying vec3 vP; varying float vK;
void main(){ float c = cos(rot.x), s = sin(rot.x), e = cos(rot.y), f = sin(rot.y); vec2 p = position.xy*at.w; vec3 X = vec3(c, 0., s), Y = vec3(-s*f, e, c*f); float w = sin(uTime*.7 + at.x*.13 + at.z*.09)*.5 + sin(uTime*1.9 + at.y*.4)*.2; vP = at.xyz + X*p.x + Y*p.y + vec3(w*.16, 0., w*.1); q = uv; vK = rot.z; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,sd=Jn+Ju+"uniform sampler2D uLeaf; varying vec2 q; varying vec3 vP; varying float vK; void main(){ if (vP.y < uClipY) discard; vec4 t = texture2D(uLeaf, q); float a = smoothstep(.32, .62, t.a); if (a < .2) discard; vec3 v = normalize(vP - uEye); float th = pow(max(dot(v, normalize(uSunP - uEye)), 0.), 3.), s = shade(vP, uSunK*.6); float l = (.22 + .5*s + .55*th)*vK*(.55 + .6*t.r)*(.7 + .3*smoothstep(0., 60., vP.y)); gl_FragColor = vec4(air(ramp(clamp(l, .12, .93)), vP), a); }",rd="uniform sampler2D uLeaf; varying vec2 q; void main(){ if (texture2D(uLeaf, q).a < .45) discard; gl_FragColor = vec4(1.); }",ad=Jn+"uniform sampler2D uFence; varying vec2 q; varying vec3 vP; void main(){ if (vP.y < uClipY) discard; float a = texture2D(uFence, q).a; a = smoothstep(.25, .75, a); if (a < .04) discard; gl_FragColor = vec4(air(mix(uRamp[0], uRamp[1], .2), vP), a); }",od=`uniform vec3 uAt, uR, uN, uFrom; uniform vec2 uWH; uniform float uDeepK, uFront; uniform sampler2D uDeepT; varying vec2 q; varying vec3 vP;
void main(){ q = uv; vec3 p = uAt + uR*(uv.x - .5)*uWH.x + vec3(0., (uv.y - .5)*uWH.y, 0.); vec2 e = min(uv, 1. - uv)*uWH/uWH.y; float w = smoothstep(0., .11, min(e.x, e.y)); vec3 t = texture2D(uDeepT, uv).rgb; float d = (uFront > .5 ? max(t.b, t.g + .012) : t.g)*2. - 1.; d = d < 0. ? d*uDeepK : d*uDeepK*.42; d *= w; float D = dot(uFrom - uAt, uN); p = uFrom + (p - uFrom)*(1. - d/D); vP = p; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); if (uFront > .5) gl_Position.z -= .00002*gl_Position.w; }`,ld=Jn+`uniform sampler2D uMap, uBack, uDeepT; uniform float uFront, uAtEye, uCover, uOpen, uShow, uClear; uniform vec4 uLamp, uRot; uniform vec3 uBands; varying vec2 q; varying vec3 vP;
void main(){ if (vP.y < uClipY || uShow < .01) discard; vec2 u = q; vec2 as = vec2(uBands.z, 1.), c = (u - uBands.xy)*as; float r = length(c), line = 0.;
  if (uOpen > 0. && r < uOpen*1.05) discard;
  float turn = abs(uRot.x) + abs(uRot.y) + abs(uRot.z) + abs(uRot.w); if (turn > .0005) { float b = r/.115; float a = b < 1. ? uRot.x : b < 2. ? uRot.y : b < 3. ? uRot.z : b < 4. ? uRot.w : 0.; float s = sin(a), k = cos(a); u = uBands.xy + mat2(k, s, -s, k)*c/as; float w = fwidth(b); if (b < 4.5) line = (1. - smoothstep(.02, .02 + w*1.5, abs(b - floor(b + .5))))*step(.5, b)*smoothstep(0., .3, turn); }
  vec2 gx = dFdx(q), gy = dFdy(q); vec4 t = texture2D(uDeepT, u); vec3 m = textureGrad(uMap, u, gx*.72, gy*.72).rgb; float a = 1.;
  if (uFront > .5) { a = t.r*(1. - smoothstep(.5, 1., uAtEye)); if (a < .01) discard; } else if (t.r > 0. && uAtEye < .5) m = mix(m, textureGrad(uBack, u, gx, gy).rgb, smoothstep(.0, .06, t.r)*(1. - smoothstep(0., .5, uAtEye)));
  if (uCover < 1. && q.y < .5) m *= smoothstep(.012, -.012, q.y - uCover*.52);
  if (uLamp.w < 1.) { vec2 d = (q - uLamp.xy)*as; float s = exp(-dot(d, d)/(uLamp.z*uLamp.z)); m *= mix(.035 + s*1.0, 1., uLamp.w); }
  m = mix(m, vec3(.92, .56, .17), line); float edge = min(min(q.x, 1. - q.x)*as.x, min(q.y, 1. - q.y)); if (uOpen > 0.) m = mix(vec3(.95, .62, .2), m, smoothstep(.0, .012, r - uOpen*1.05)); m *= uShow;
  gl_FragColor = vec4(uClipY > -1e8 ? mix(air(m, vP), m, uClear) : m, uFront > .5 ? a : 0.); }`,cd="attribute vec4 at, turn; varying vec2 q; varying float vK; varying vec3 vP; void main(){ vec3 a = turn.xyz; float c = cos(a.x), s = sin(a.x), e = cos(a.y), f = sin(a.y); vec2 p = position.xy*at.w; p = mat2(cos(a.z), sin(a.z), -sin(a.z), cos(a.z))*p; vP = at.xyz + vec3(c, 0., s)*p.x + vec3(-s*f, e, c*f)*p.y; q = uv; vK = turn.w; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",hd=Jn+"uniform sampler2D uOne; varying vec2 q; varying float vK; varying vec3 vP; void main(){ vec4 t = texture2D(uOne, q); float a = smoothstep(.3, .6, t.a); if (a < .1) discard; vec3 c = vK < .33 ? vec3(.42, .13, .02) : vK < .66 ? vec3(.62, .36, .05) : vec3(.24, .25, .04); gl_FragColor = vec4(air(c*(.5 + .9*t.r), vP), a); }",ud="attribute vec4 seed; uniform vec3 uEye; uniform float uTime, uPx, uDust; varying float vA; void main(){ vec3 b = vec3(60., 34., 60.); vec3 p = seed.xyz*b + vec3(sin(uTime*.13 + seed.w*40.)*2., uTime*(.10 + .25*seed.w)*uDust, cos(uTime*.1 + seed.w*70.)*2.); p = mod(p - uEye + b*.5, b) - b*.5 + uEye; vec4 v = viewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*v; float s = (.018 + .05*pow(seed.w, 6.))*uPx/-v.z; vA = smoothstep(.6, 3., -v.z)*smoothstep(30., 12., -v.z)*min(1., s*s)*(.5 + .5*sin(uTime*(.5 + seed.w) + seed.x*90.)); gl_PointSize = clamp(s, 1., 9.); }",dd="precision highp float; uniform vec3 uSunC; varying float vA; void main(){ vec2 d = gl_PointCoord - .5; float a = smoothstep(.5, .1, length(d))*vA; gl_FragColor = vec4(uSunC*a*.75, a*.3); }",fd="attribute vec4 at; varying vec2 q; varying float vF; uniform vec4 uFog; uniform vec3 uEye; void main(){ q = position.xy*2.; float D = distance(at.xyz, uEye); vF = exp(-D*uFog.x*.8); vec4 v = viewMatrix*vec4(at.xyz, 1.); v.xy += position.xy*at.w*7.; v.z += 1.; gl_Position = projectionMatrix*v; }",pd="precision highp float; uniform vec3 uGlowC; uniform float uHalo; varying vec2 q; varying float vF; void main(){ float r = length(q); float a = pow(max(0., 1. - r), 2.6)*.55 + .22*exp(-r*r*60.); gl_FragColor = vec4(uGlowC*a*vF*uHalo, 0.); }",Ec="varying vec2 q; varying vec3 vP; void main(){ q = uv; vec4 p = modelMatrix*vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",md=Jn+"varying vec2 q; varying vec3 vP; uniform float uK; uniform vec3 uTint; void main(){ float n = texture2D(uNoise, vec2(q.x*1.6 + uTime*.006, q.y*.35 + uTime*.01)).r; float a = smoothstep(0., .35, q.x)*smoothstep(1., .65, q.x)*smoothstep(0., .25, q.y)*smoothstep(1.02, .55, q.y)*(.35 + 1.1*n); a *= smoothstep(2., 16., distance(vP, uEye)); gl_FragColor = vec4(uTint*a*uK, 0.); }";var Kn=i=>()=>(i=i*16807%2147483647)/2147483647,ue=(i,t,e)=>i+(t-i)*e,Le=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Be=(i,t,e)=>(e=Le((e-i)/(t-i)),e*e*(3-2*e)),St=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],ke=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],st=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],mn=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],zr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],as=i=>Math.hypot(...i),Me=i=>st(i,1/(as(i)||1)),Lt={stone:0,gold:1,glow:2,ink:3,bark:4,earth:5},ee={z:{u:[1,0,0],v:[0,1,0],w:[0,0,1]},y:{u:[1,0,0],v:[0,0,-1],w:[0,1,0]},x:{u:[0,0,-1],v:[0,1,0],w:[1,0,0]}},xd=(i,t,e=0)=>{let n=Math.cos,s=Math.sin,r=([a,o,l])=>([a,o]=[a*n(e)-o*s(e),a*s(e)+o*n(e)],[o,l]=[o*n(t)-l*s(t),o*s(t)+l*n(t)],[a,l]=[a*n(i)+l*s(i),-a*s(i)+l*n(i)],[a,o,l]);return{u:r([1,0,0]),v:r([0,1,0]),w:r([0,0,1])}},os=class{constructor(t=3,e=70){Object.assign(this,{tess:t,cell:e,p:[],n:[],c:[],cells:new Map,count:0,eye:[0,0],alb:.8,kind:0,pat:1})}as(t,e=0,n=e===0?1:0){return this.alb=t,this.kind=e,this.pat=n,this}v(t,e,n=this.alb){return this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(Math.round(Le(n)*255),this.kind*32,Math.round(this.pat*255),255),this.count++}tri(t,e,n){let s=this.p;if(this.cell>1e5){let c=this.cells.get("0");c||this.cells.set("0",c=[]),c.push(t,e,n);return}let r=(s[t*3]+s[e*3]+s[n*3])/3,a=(s[t*3+2]+s[e*3+2]+s[n*3+2])/3,o=Math.floor(r/this.cell)+","+Math.floor(a/this.cell),l=this.cells.get(o);l||this.cells.set(o,l=[]),l.push(t,e,n)}step(t){return this.tess*(1+Math.max(0,Math.hypot(t[0],t[1]*.7)-14)/26)}quad(t,e,n,s,r,a,o){zr(mn(ke(e,t),ke(s,t)),r)<0&&([e,s]=[s,e],[a,o]=[o,a]);let l=this.step(st(St(t,n),.5));a??=Math.max(1,Math.min(60,Math.round(as(ke(e,t))/l))),o??=Math.max(1,Math.min(60,Math.round(as(ke(s,t))/l)));let c=this.count;for(let p=0;p<=o;p++)for(let g=0;g<=a;g++){let d=g/a,m=p/o,x=St(t,ke(e,t),d),v=St(s,ke(n,s),d);this.v(St(x,ke(v,x),m),r)}for(let p=0;p<o;p++)for(let g=0;g<a;g++){let d=c+p*(a+1)+g;this.tri(d,d+1,d+a+2),this.tri(d,d+a+2,d+a+1)}}block(t,e,n,s,r=.06,a=""){let o=[as(e),as(n),as(s)],l=[Me(e),Me(n),Me(s)];r=Math.min(r,o[0]*.45,o[1]*.45,o[2]*.45);let c=(p,g)=>{let d=t;for(let m=0;m<3;m++)d=St(d,l[m],p[m]*(g===m?o[m]:o[m]-r));return d};for(let p=0;p<3;p++){let g=(p+1)%3,d=(p+2)%3;for(let m of[-1,1]){if(a.includes("xyz"[p]+(m>0?"+":"-")))continue;let x=(v,f)=>{let h=[0,0,0];return h[p]=m,h[g]=v,h[d]=f,c(h,p)};this.quad(x(-1,-1),x(1,-1),x(1,1),x(-1,1),st(l[p],m))}}if(!(r<.005)){for(let p=0;p<3;p++){let g=(p+1)%3,d=(p+2)%3;for(let m of[-1,1])for(let x of[-1,1]){let v=(_,M)=>{let y=[0,0,0];return y[g]=m,y[d]=x,y[p]=_,c(y,M)},f=Me(St(st(l[g],m),l[d],x)),h=Math.max(1,Math.min(60,Math.round(o[p]*2/this.step(t))));zr(mn(ke(v(1,g),v(-1,g)),ke(v(-1,d),v(-1,g))),f)>0?this.quad(v(-1,g),v(1,g),v(1,d),v(-1,d),f,h,1):this.quad(v(-1,d),v(1,d),v(1,g),v(-1,g),f,h,1)}}for(let p=0;p<8;p++){let g=[p&1?1:-1,p&2?1:-1,p&4?1:-1],d=Me(St(St(st(l[0],g[0]),l[1],g[1]),l[2],g[2])),m=[0,1,2].map(v=>c(g,v));zr(mn(ke(m[1],m[0]),ke(m[2],m[0])),d)<0&&m.reverse();let x=m.map(v=>this.v(v,d));this.tri(...x)}}}box(t,e,n,s,r,a,o=.06,l){this.block([(t+e)/2,(n+s)/2,(r+a)/2],[(e-t)/2,0,0],[0,(s-n)/2,0],[0,0,(a-r)/2],o,l)}beam(t,e,n,s=n,r=.04){let a=ke(e,t),o=as(a),l=st(a,1/o),c=Math.abs(l[1])>.95?[1,0,0]:Me(mn([0,1,0],l));this.block(st(St(t,e),.5),st(c,n/2),st(mn(l,c),s/2),st(l,o/2),r)}band(t,e,n,s,{seg:r=160,a0:a=0,a1:o=Math.PI*2,squash:l=1}={}){let c=0;s.forEach((g,d)=>{let m=s[(d+1)%s.length];c+=g[0]*m[1]-m[0]*g[1]}),c<0&&(s=[...s].reverse());let p=o-a>6.28;s.forEach((g,d)=>{let m=s[(d+1)%s.length],x=m[0]-g[0],v=m[1]-g[1],f=Math.hypot(x,v);if(f<1e-5)return;let h=v/f,_=-x/f,M=Math.max(1,Math.min(24,Math.round(f/Math.max(this.tess,n*.035)))),y=this.count;for(let b=0;b<=M;b++)for(let S=0;S<=r;S++){let u=a+(o-a)*S/r,w=St(st(e.u,Math.cos(u)),e.v,Math.sin(u)*l),C=b/M;this.v(St(St(t,w,n+g[0]+x*C),e.w,g[1]+v*C),Me(St(st(w,h),e.w,_)))}for(let b=0;b<M;b++)for(let S=0;S<r;S++){let u=y+b*(r+1)+S,w=u+1,C=u+r+1,E=C+1;zr(mn(e.u,e.v),e.w)>0?(this.tri(u,w,E),this.tri(u,E,C)):(this.tri(u,E,w),this.tri(u,C,E))}if(!p&&d===0)for(let[b,S]of[[a,-1],[o,1]]){let u=St(st(e.u,Math.cos(b)),e.v,Math.sin(b)),w=st(St(st(e.u,-Math.sin(b)),e.v,Math.cos(b)),S),C=s.map(E=>this.v(St(St(t,u,n+E[0]),e.w,E[1]),w));for(let E=1;E<C.length-1;E++)S>0?this.tri(C[0],C[E+1],C[E]):this.tri(C[0],C[E],C[E+1])}})}around(t,e,n,s,r,a=0,o=Math.PI*2){for(let l=0;l<s;l++){let c=a+(o-a)*(l+.5)/s,p=St(st(e.u,Math.cos(c)),e.v,Math.sin(c)),g=St(st(e.u,-Math.sin(c)),e.v,Math.cos(c));r((d,m,x)=>St(St(St(t,p,n+d),g,m),e.w,x),{e:p,t:g,w:e.w},l,c)}}turn(t,e,{sides:n=28,flutes:s=0,up:r=[0,1,0],deep:a=.07}={}){let o=Math.abs(r[1])>.9?[1,0,0]:Me(mn([0,1,0],r)),l=mn(o,r);s&&(n=s*4);for(let c=0;c<e.length-1;c++){let[p,g,d=0]=e[c],[m,x]=e[c+1],v=x-g,f=m-p,h=Math.hypot(v,f)||1,_=d?Math.max(1,Math.round(Math.abs(v)/this.step(St(t,r,g)))):1,M=this.count;for(let y=0;y<=_;y++)for(let b=0;b<=n;b++){let S=b/n*Math.PI*2,u=St(st(o,Math.cos(S)),l,Math.sin(S)),w=St(st(o,-Math.sin(S)),l,Math.cos(S)),C=d&&s?1-a*(.5-.5*Math.cos(S*s)):1,E=d&&s?a*.5*s*Math.sin(S*s):0;this.v(St(St(t,r,g+v*y/_),u,(p+f*y/_)*C),Me(St(St(st(u,v/h),w,E*v/h),r,-f/h)))}for(let y=0;y<_;y++)for(let b=0;b<n;b++){let S=M+y*(n+1)+b,u=S+1,w=S+n+1,C=w+1;v>=0?(this.tri(S,C,u),this.tri(S,w,C)):(this.tri(S,C,u),this.tri(S,w,C))}}}column(t,e,n,s=14){let r=n*1.32;this.block(St(t,[0,n*.22,0]),[r,0,0],[0,n*.22,0],[0,0,r],.05),this.turn(St(t,[0,n*.44,0]),[[n*1.25,0],[n*1.25,n*.18],[n*1.02,n*.34],[n,n*.42,1],[n*.86,e-n*1.3],[n*.92,e-n*1.25],[n*1.2,e-n*.86],[n*1.2,e-n*.8]],{flutes:s}),this.block(St(t,[0,e-n*.18,0]),[r,0,0],[0,n*.18,0],[0,0,r],.05)}steps(t,e,n,s,r,a,o,l=!0){for(let c=0;c<r;c++)this.box(t,e,n+(c+1)*a-(l?(c+1)*a+1.5:a),n+(c+1)*a,s-(c+1)*o,s-c*o,.035,"y-z-")}tube(t,e,n,s=0){let r=t.length,a=null,o=null;for(let l=0;l<r;l++){let c=Me(ke(t[Math.min(r-1,l+1)],t[Math.max(0,l-1)]));a||(a=Me(mn(Math.abs(c[1])>.9?[1,0,0]:[0,1,0],c))),a=Me(ke(a,st(c,zr(a,c))));let p=mn(c,a),g=[],d=Array.isArray(e)?e[l]:e;for(let m=0;m<=n;m++){let x=m/n*Math.PI*2,v=1+(s?s*Math.sin(x*5+l*.7)+s*.6*Math.sin(x*9-l*.5):0),f=St(st(a,Math.cos(x)),p,Math.sin(x));g.push(this.v(St(t[l],f,d*v),f))}if(o)for(let m=0;m<n;m++)this.tri(o[m],o[m+1],g[m+1]),this.tri(o[m],g[m+1],g[m]);o=g}}sheet(t,e,n){let r=this.count;for(let a=0;a<=n;a++)for(let o=0;o<=e;o++){let l=o/e,c=a/n,p=ke(t(Math.min(1,l+.001),c),t(Math.max(0,l-.001),c)),g=ke(t(l,Math.min(1,c+.001)),t(l,Math.max(0,c-.001)));this.v(t(l,c),Me(mn(p,g)))}for(let a=0;a<n;a++)for(let o=0;o<e;o++){let l=r+a*(e+1)+o,c=l+e+1;this.tri(l,l+1,c+1),this.tri(l,c+1,c)}}frame(t,e,n,s,r,a,o=0){let l=mn(e,n),c=(g,[d,m])=>{let x=[[-1,-1],[1,-1],[1,1],[-1,1]][g%4];return St(St(St(t,e,x[0]*(s/2+d)),n,x[1]*(r/2+d)),l,m+o)},p=0;a.forEach((g,d)=>{let m=a[(d+1)%a.length];p+=g[0]*m[1]-m[0]*g[1]}),p<0&&(a=[...a].reverse());for(let g=0;g<4;g++){let d=[st(n,-1),e,n,st(e,-1)][g];a.forEach((m,x)=>{let v=a[(x+1)%a.length],f=v[0]-m[0],h=v[1]-m[1],_=Math.hypot(f,h);_<1e-5||this.quad(c(g,m),c(g+1,m),c(g+1,v),c(g,v),Me(St(st(d,h/_),l,-f/_)),void 0,1)})}}};function Rc(i,{at:t=[0,0,0],dir:e=[0,1,0],L:n=24,R:s=2,depth:r=6,spread:a=.6,seed:o=1,pull:l=null,roots:c=0,rib:p=.08,sides:g=11}){let d=Kn(o),m=[],x=(f,h,_)=>{let M=Me(mn(Math.abs(f[1])>.9?[1,0,0]:[0,1,0],f)),y=mn(f,M);return Me(St(st(f,Math.cos(h)),St(st(M,Math.cos(_)),y,Math.sin(_)),Math.sin(h)))},v=(f,h,_,M,y)=>{let b=y<2?7:y<4?4:2,S=[f],u=[y?M:M*1.5],w=f,C=h;for(let N=1;N<=b;N++)C=Me(St(C,[(d()-.5)*.34,.04,(d()-.5)*.34])),l&&(C=l(w,C,y)),w=St(w,C,_/b),S.push(w),u.push(ue(M,M*.64,N/b));if(i.tube(S,u,Math.max(4,g-y*2),y<2?p:0),y>=r-2&&m.push([...w,_*.6]),y>=r)return;let E=y<2||d()<.35?3:2,L=d()*6.28;for(let N=0;N<E;N++)v(w,x(C,a*(.5+d()*.8),L+N*6.283/E+(d()-.5)*.7),_*(.62+d()*.2),M*.62*(E===3?.68:.76),y+1)};v(t,e,n,s,0);for(let f=0;f<c;f++){let h=f/c*6.283+d()*.6,_=s*(3+d()*3.2),M=[],y=[];for(let b=0;b<=7;b++){let S=b/7,u=Math.sin(S*5+h)*s*.4*S;M.push(St(t,[Math.cos(h)*_*S-Math.sin(h)*u,s*1.9*(1-S)**2.2-.9*S,Math.sin(h)*_*S+Math.cos(h)*u])),y.push(s*ue(.6,.08,S))}i.tube(M,y,8,.06)}return m}var _d={"120":{w:1700,h:1110,mean:[.4025,.2361,.0995]},"610":{w:2971,h:4456,mean:[.7947,.7947,.7947]},"664":{w:4431,h:2492,mean:[.131,.131,.131]},"480":{w:3223,h:4834,mean:[.1846,.2471,.2545]},"198":{w:5184,h:3456,mean:[.6866,.6866,.6866]},"781":{w:5184,h:3456,mean:[.3783,.3783,.3783]},"534":{w:3249,h:2440,mean:[.1955,.2518,.2514]},"853":{w:5328,h:4e3,mean:[.1089,.1089,.1089]},"848":{w:4485,h:3367,mean:[.1574,.1509,.1471]},"809":{w:3456,h:3456,mean:[.1152,.3914,.5224]},"705":{w:5328,h:4e3,mean:[.0049,.0535,.323]},"703":{w:6e3,h:4e3,mean:[.202,.202,.202]},"875":{w:3932,h:2621,mean:[.8037,.8037,.8037]},"914":{w:3242,h:3242,mean:[.1994,.1994,.1994]}};var kr=_d,Un=[{name:"The evening",beats:[{say:"At 7:42 on a warm evening, somebody dropped a ring off a bridge."},{photo:120,say:"The sun was about to go down. It saw the whole thing, and decided to wait."}]},{name:"The bridge",beats:[{say:"It was a very small ring. It did not feel small."},{photo:610,say:"They had carried it in their coat for nine days, waiting for the right moment. Then the box opened upside down."},{photo:664,act:"tide",say:"It bounced once on the railing and went under the bridge, where nobody could reach.",hint:"Drag up to raise the river",after:"So the river came up and lifted it out. From down there, it was as big as the bridge."}]},{name:"The sea",beats:[{photo:480,say:"The river gave it to the sea. The sea gave it to two swimmers. \u201CYours?\u201D \u201CNo. Yours?\u201D"},{photo:198,act:"throw",say:"Someone on the beach had a hand in the air. They were only dancing.",hint:"Pull the ring back, then let go",after:"They caught it anyway."}]},{name:"The orchard",beats:[{photo:781,say:"Then a crow took it. It wanted the ring more than anyone had wanted anything, for about a mile."},{photo:534,act:"wind",say:"It opened its beak to sing, and the ring fell into the leaves beside someone asleep.",hint:"Brush the leaves away",after:"They woke up holding it, late for the last train."}]},{name:"The last train",beats:[{photo:853,act:"turn",say:"\u201CDid anyone lose this?\u201D The whole carriage looked, and the whole carriage said no.",hint:"Turn the rings until the train runs true",after:"All but one. \u201CThere were two people on a bridge. They were looking at the water.\u201D"},{photo:848,say:"So the ring changed hands, and changed trains, and started back."}]},{name:"The dance",beats:[{photo:809,act:"light",say:"The short way to the bridge went through a dance. Halfway across, it slipped out of a pocket.",hint:"Move the light until you find the ring",after:"Three hundred people stood still, so that nobody would step on it."},{photo:705,say:"A person nobody knew picked it up, held it to the light, and ran."}]},{name:"The bridge, still",beats:[{photo:703,say:"They ran straight at the sun, which had not moved. It was still 7:42."},{photo:875,say:"The lamp was on. The railing was there. So were the two of them, still looking down."},{act:"give",say:"\u201CExcuse me. Is this yours?\u201D",hint:"Press and hold to give it back",after:"It was a very small ring, after all."}]},{name:"7:43",beats:[{photo:914,say:"\u201CYes,\u201D said the other one, before the question."},{say:"Then the sun went down.",end:!0}]}],Cc=[0,1,2,3,4,5,6,0],wx=Un.map(i=>i.beats.filter(t=>t.photo).map(t=>t.photo)),T1=wx.flat();var Se=i=>[1,3,5].map(t=>{let e=parseInt(i.slice(t,t+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}),Hs=Math.PI*2,ls=(i,t,e,n,s,r,a=1,o=1)=>({top:st(Se(i),o),hor:st(Se(t),o),halo:st(Se(e),o),low:st(Se(n),o),dir:Me(s),sun:st(Se(r),a)}),cs=(i,t)=>[[-i,-t],[-i,-t*.78],[-i*.72,-t*.7],[-i*.72,t*.7],[-i,t*.78],[-i,t],[i*.5,t],[i*.5,t*.86],[i,t*.76],[i,-t*.76],[i*.5,-t*.86],[i*.5,-t]];function vd(i){let t=new os(2.6),e={i,kit:t,moving:[],people:[],leaves:[],fences:[],hang:{},lamps:[],water:null,stone:[.8,.78,.74],glow:[1,.8,.5],glowK:6,cast:[-90,90,-20,170,-330,40]},n=(x,v,f,h={})=>{let _=new os(3.4,1e6);f(_),e.moving.push({kit:_,at:x,spin:v,...h})},s=(x,v,f,h,_={})=>{let M=kr[x],y=h*M.w/M.h,b=[Math.cos(f),0,-Math.sin(f)],S=[Math.sin(f),0,Math.cos(f)],u=h/16;e.hang[x]={id:x,at:v,yaw:f,r:b,n:S,h,w:y,..._},t.as(_.gold??.95,Lt.gold),t.frame(v,b,[0,1,0],y,h,[[0,-.35*u],[0,.22*u],[.05*u,.27*u],[.17*u,.27*u],[.17*u,-.35*u]]),t.as(_.alb??.1,_.kind??Lt.ink,0),t.frame(v,b,[0,1,0],y,h,[[.17*u,-.35*u],[.17*u,.08*u],[.3*u,.12*u],[.36*u,.34*u],[.62*u,.4*u],[.68*u,.34*u],[.68*u,-1.3*u],[.17*u,-1.3*u]]);let w=(U,G,X,O,q,V,$=.1)=>t.block(St(St(v,b,U),[S[0]*X,G,S[2]*X]),st(b,O),[0,q,0],st(S,V),$),C=(_.feet??0)-v[1],E=-h/2-.68*u,L=h/2+.68*u,N=y/2+.68*u,I=_.stone??.8;if(_.house==="gate"){t.as(I);for(let q of[-1,1])w(q*(N+1.7*u),(C+L)/2,-1.7*u,1.7*u,(L-C)/2,2.1*u,.16*u),t.as(I*1.08),t.column(St(St(v,b,q*(N+1.75*u)),[S[0]*1.35*u,E,S[2]*1.35*u]),L-E,.92*u,14),t.as(I);w(0,(C+E)/2,-1.2*u,N+.1,(E-C)/2,1.5*u,.1);for(let q=0;q<4;q++)w(0,E-(q+.5)*.62*u,.4*u+q*.55*u,N+3.6*u+q*.35*u,.31*u,2.6*u,.06*u);w(0,(C+E-2.4*u)/2,.3*u,N+3.4*u,Math.max(.1,(E-2.4*u-C)/2),3.4*u,.1),t.as(I*1.06),w(0,L+.55*u,-.4*u,N+3.7*u,.55*u,3.1*u,.1*u),w(0,L+1.75*u,-.6*u,N+3.4*u,.65*u,2.8*u,.1*u);let U=Math.round((y+8*u)/(1.1*u));for(let q=0;q<U;q++)w((q+.5-U/2)*1.1*u,L+2.65*u,.1*u,.32*u,.25*u,2.3*u,.04*u);w(0,L+3.2*u,-.4*u,N+4*u,.3*u,3.2*u,.08*u);let G=St(v,[-S[0]*.8*u,L+3.5*u,-S[2]*.8*u]),X={u:b,v:[0,1,0],w:S},O=N*.78;t.as(I).band(G,X,O,[[-1.1*u,-1.5*u],[-1.1*u,1.5*u],[1.1*u,1.5*u],[1.1*u,-1.5*u]],{seg:60,a0:0,a1:Math.PI}),t.as(I*1.1).around(G,X,O,23,(q,V,$)=>t.block(q($===11?.5*u:0,0,1.55*u),st(V.e,($===11?1.7:1.05)*u),st(V.t,O*.062),st(V.w,($%2?.16:.3)*u),.05*u),0,Math.PI),t.as(1,Lt.gold).band(G,X,O-1.1*u,[[-.16*u,-1.2*u],[-.16*u,1.2*u],[.05*u,1.2*u],[.05*u,-1.2*u]],{seg:60,a0:0,a1:Math.PI})}else if(_.house==="ring"){let U={u:b,v:[0,1,0],w:S},G=Math.hypot(y/2+.7*u,h/2+.7*u)+1.2*u,X=St(v,[-S[0]*.9*u,0,-S[2]*.9*u]);t.as(I).band(X,U,G,cs(1.2*u,1.7*u),{seg:128}),t.as(1,Lt.gold).band(X,U,G-1.22*u,[[-.14*u,-.9*u],[-.14*u,.9*u],[.3*u,.9*u],[.3*u,-.9*u]],{seg:128}),t.as(I*1.08).around(X,U,G,72,(O,q,V)=>t.block(O(.1*u,0,1.72*u),st(q.e,(V%6?.55:.95)*u),st(q.t,(V%6?.16:.42)*u),st(q.w,.16*u),.04*u)),t.as(I*.9);for(let O of[-1,1])for(let q of[-1,1]){let V=[O*y/2,q*h/2],$=Math.hypot(...V),dt=V.map(Mt=>Mt/$*(G-.8*u));t.beam(St(St(X,b,V[0]),[0,V[1],0]),St(St(X,b,dt[0]),[0,dt[1],0]),1.1*u,1.1*u,.1)}if(_.feet!==void 0)for(let O=0;O<5;O++)w(0,C+(O+.5)*.9*u,-.9*u,(13-O*1.7)*u,.45*u,(5.6-O*.7)*u,.1*u)}},r=(x,v,f,h=1)=>{let _=[t.alb,t.kind,t.pat];t.as(.12,Lt.ink),t.turn([x,v,f],[[.55*h,0],[.55*h,.5*h],[.34*h,.7*h],[.3*h,.9*h],[.17*h,1.1*h],[.13*h,4.6*h],[.22*h,4.7*h],[.22*h,4.85*h],[.08*h,5*h]],{sides:12}),t.as(1,Lt.glow),t.turn([x,v+5*h,f],[[.06*h,0],[.24*h,.14*h],[.27*h,.34*h],[.17*h,.56*h],[.01,.64*h]],{sides:12}),e.lamps.push([x,v+5.3*h,f,h]),t.as(..._)},a=x=>{for(let v of x)e.people.push(v)};return[o,l,c,p,g,d,m][i](),e;function o(){let x=[0,54,-250],v=98;Object.assign(e,{name:"gate",exp:1.15,ramp:["#160a18","#4a1a2c","#a83e2e","#f08c46","#ffe6b0"],glow:Se("#ffd28a"),light:ls("#7a2c30","#ffb566","#ffcf7a","#3a1420",[.1,.17,-1],"#ffc27a",3.2),sky:{top:"#5b2233",mid:"#c9573a",hor:"#ffc274",sun:"#fff3cf",clouds:.8},sun:{at:[0,40,-900],r:74},fog:[.003,.012],water:{kind:"sea",deep:"#3a1424",y:0},bloom:.6,rays:.42,text:"#fff4dc",veil:"#2a0d18",cast:[-130,130,-10,175,-290,40]}),t.as(.74).band(x,ee.z,v,cs(8,15),{seg:220}),t.as(1,Lt.gold).band(x,ee.z,v,[[-6.6,-10],[-6.6,10],[-6,10],[-6,-10]],{seg:200}),t.as(.86),t.around(x,ee.z,v,84,(f,h,_)=>{let M=f(-.8,0,15.6);if(t.block(M,st(h.e,5.6),st(h.t,.62),st(h.w,1.1),.12),t.block(f(-6.6,0,15.6),st(h.e,.7),st(h.t,1.05),st(h.w,1.3),.1),t.block(f(4.9,0,15.6),st(h.e,.7),st(h.t,1.05),st(h.w,1.3),.1),_%3!==1){let y=f(-1.4,Hs*v/84/2,15.15);t.as(.1,Lt.ink).block(y,st(h.e,3.4),st(h.t,1.5),st(h.w,.12),.02),_*7%5<3&&t.as(.9,Lt.glow).block(St(y,h.w,.14),st(h.e,2.4),st(h.t,.9),st(h.w,.06),.01),t.as(.86)}}),t.as(.8).around(x,ee.z,v,168,(f,h)=>t.block(f(8.7,0,13.2),st(h.e,.9),st(h.t,.8),st(h.w,1.2),.1)),t.as(.9).band(x,ee.z,v,[[4.6,15],[4.6,17],[7.6,17],[7.6,15]],{seg:200}),t.band(x,ee.z,v,[[-8,15],[-8,17],[-6.9,17],[-6.9,15]],{seg:200}),t.as(.8);for(let f=0;f<6;f++){let h=ue(2.62,.52,f/5),_=[Math.cos(h),Math.sin(h),0],M=St(x,_,v+13),y=[-_[1],_[0],0];t.as(.8).block(St(x,_,v+8),st(_,3),st(y,6.5),[0,0,8],.3),t.as(.86).turn(St(M,[0,0,-7]),[[9,0],[9,1.2],[8.2,1.6],[8.2,12.4],[9,12.8],[9,14],[6.4,14],[6.4,13.2],[0,13.2]],{sides:40,up:[0,0,1]}),t.as(1,Lt.gold).band(St(M,[0,0,7.2]),ee.z,6.6,[[-.5,0],[-.5,.5],[.4,.5],[.4,0]],{seg:40}),t.as(.95,Lt.glow).turn(St(M,[0,0,6.3]),[[5.8,0],[5.8,.15],[0,.15]],{sides:32,up:[0,0,1]}),t.as(.08,Lt.ink);for(let b of[0,Math.PI/2])t.block(St(M,[0,0,6.8]),[Math.cos(b)*5.8,Math.sin(b)*5.8,0],[-Math.sin(b)*.18,Math.cos(b)*.18,0],[0,0,.18],.02)}for(let f of[-1,1]){for(let h=0;h<6;h++){let _=30-h*4;t.as(.72-h*.02).box(f*84-_,f*84+_,h*3.2-4,h*3.2,-250-_*.9,-250+_*.9,.25)}for(let h=0;h<7;h++)t.as(.8).column([f*84+(h-3)*6.4,3.2,-222],11,.9,12);t.as(.8).box(f*84-23,f*84+23,14,16,-226,-218,.2)}t.as(.82);for(let f=44;f>-222;f-=6)if(t.box(-5,5,-2.5,1,f-5.9,f,.09),(44-f)%24===0)for(let h of[-1,1])t.box(h*5.6-.7,h*5.6+.7,-3,2.1,f-3.4,f-2,.1),r(h*5.6,2.1,f-2.7,.82);t.as(.9);for(let f of[-1,1])for(let h=44;h>-222;h-=24)t.box(f*5-.3,f*5+.3,.8,1.35,h-23.6,h,.06);t.as(.84).steps(-14,14,1,-222,10,.5,1.3),t.box(-14,14,-3,6,-262,-235,.2);for(let[f,h,_,M]of[[-190,-430,70,13],[-150,-520,110,15],[205,-470,92,14],[260,-400,52,12],[160,-600,130,18]]){t.as(.6);for(let y=0;y<5;y++)t.box(f-M+y*1.8,f+M-y*1.8,_*y/5-2,_*(y+1)/5,h-M+y*1.8,h+M-y*1.8,.3);t.as(.8,Lt.glow).box(f-1,f+1,_*.82,_*.9,h+M-7.1,h+M-7,.01)}s(120,[27,14.5,-44],0,15,{feet:-3,house:"gate",stone:.7}),s(914,[-24,17,-98],0,18,{feet:-3,house:"gate",stone:.7}),a([["walker",1.4,1,-26,1.75],["pairL",-1.3,1,-84,1.8],["pairR",-.4,1,-84,1.75],["woman",2,1,-128,1.7],["stranger",0,6,-236,1.9],["child1",-2,1,-60,1.2],["wader",3,1,-160,1.7]]),e.cams=[{p:[0,7.5,40],l:[0,43,-250],f:50},{photo:120}],e.exit={p:[0,30,-150],l:[0,46,-400],f:58},e.via={exit:[{p:[3,9,-70],l:[0,40,-250],f:52}]},e.last=[{photo:914},{p:[0,10,64],l:[0,46,-250],f:50}],e.lastStart={p:[-3,7,-30],l:[-8,24,-150],f:50}}function l(){Object.assign(e,{name:"bridge",exp:1.75,ramp:["#050f0e","#113029","#417060","#b3cba9","#f6f3dd"],stone:[.74,.8,.74],glow:Se("#ffe9b4"),light:ls("#16342e","#dfeccb","#f4f6dc","#0a1a17",[.34,.62,-.62],"#f3f2d2",3),sky:{top:"#143a34",mid:"#5f9180",hor:"#f3f1cf",sun:"#ffffff",clouds:.35},sun:{at:[60,150,-900],r:26},fog:[.0032,.012],water:{kind:"still",deep:"#071a17",y:-17},bloom:.55,rays:.7,text:"#f8f6e4",veil:"#06120f",cast:[-75,75,-20,70,-260,50]});let x=9,v=30,f=_=>-34-_*24;for(let _=0;_<x;_++){let M=[0,0,f(_)];t.as(.78).band(M,ee.z,v+3,cs(3,4.6),{seg:72,a0:0,a1:Math.PI}),t.as(.88).around(M,ee.z,v+3,33,(y,b,S)=>t.block(y(S%2?.1:.7,0,4.7),st(b.e,S===16?4.2:2.7+S%2*0),st(b.t,S===16?1.9:1.42),st(b.w,S%2?.28:.5),.1),0,Math.PI),t.as(1,Lt.gold).band(M,ee.z,v-.02,[[-.12,-2.2],[-.12,2.2],[.3,2.2],[.3,-2.2]],{seg:90,a0:0,a1:Math.PI});for(let y of[-1,1])t.as(.7).box(y*33-3.2,y*33+3.2,-20,0,f(_)-5,f(_)+5,.2),t.as(.84).box(y*33-3.8,y*33+3.8,-.6,.5,f(_)-5.6,f(_)+5.6,.15);t.as(.72).box(-62,62,37.4,39,f(_)-6,f(_)+6,.2);for(let y of[-1,1])for(let b=0;b<4;b++){let S=y*(40+b*6.4),u=Math.sqrt(Math.max(0,36.5**2-Math.min(36.4,Math.abs(S))**2));t.as(.76).column([S,u>3?u:.4,f(_)+3.4],37-(u>3?u:.4),1,12)}if(_%2===0)for(let y of[-1,1])r(y*26.2,-1.2,f(_)+8,.9)}for(let _ of[-1,1]){for(let M=44;M>-250;M-=12)t.as(.66).box(_*27.5-2.6,_*27.5+2.6,-20,-1.2,M-11.9,M,.12),t.as(.62).box(_*24-1.4,_*24+1.4,-20,-9,M-11.9,M,.12),t.box(_*46-16,_*46+16,-20,.2,M-11.9,M,.12);e.fences.push({a:[_*25.2,-1.2,44],b:[_*25.2,-1.2,-250],h:1.25}),e.fences.push({a:[_*30,39,10],b:[_*30,39,10],h:1.6})}for(let _=0;_<x;_++)e.fences.push({a:[-60,39,f(_)+5.6],b:[60,39,f(_)+5.6],h:1.7});t.as(.5).sheet((_,M)=>{let y=ue(-24,24,_),b=ue(48,-250,M);return[y,-18.6+1*Math.sin(y*.3+b*.07)*Math.cos(b*.11)+2.4*Be(16,24,Math.abs(y)),b]},26,110);let h=Kn(6);for(let _=0;_<90;_++){let M=(h()-.5)*40,y=40-h()*280,b=.4+h()*1.5;t.as(.55).block([M,-18.2,y],[b,0,b*.4],[0,b*.5,0],[-b*.4,0,b],.12)}t.as(.8).box(-60,60,-20,62,-268,-262,.1),t.as(.84);for(let _=0;_<6;_++)t.box(-30+_*1.6,30-_*1.6,-20+_*3,-17+_*3,-262,-240-_*2,.15);e.fences.push({a:[-40,0,-238],b:[40,0,-238],h:.1}),e.kit.tess=2.6,s(610,[-23,15.6,-4],0,21,{feet:-20,house:"gate",stone:.72}),s(664,[0,15,-249],0,21,{house:"ring",stone:.8}),a([["pairL",-26.6,-1.2,-8,1.8],["walker",26.4,-1.2,-30,1.78],["woman",-27,-1.2,-66,1.7],["runner",27,-1.2,-96,1.75],["waiter",12,39.1,f(1)+4.6,1.8],["pairR",-8,39.1,f(0)+4.6,1.8],["listener",-27,-1.2,-120,1.8],["street",-14,39.1,f(2)+4.6,1.8]]),e.cams=[{p:[9,5,58],l:[0,12,-120],f:52},{photo:610},{photo:664}],e.enter={p:[0,22,96],l:[0,10,-100],f:58},e.via={2:[{p:[4,5,-40],l:[0,9,-240],f:58},{p:[0,7,-120],l:[0,13,-240],f:52}]},e.exit={p:[0,14,-226],l:[0,14,-260],f:46}}function c(){let x=[0,66,-230];Object.assign(e,{name:"sea",exp:1.05,ramp:["#08333f","#17707f","#74bfbd","#ece5cd","#fffaec"],stone:[.86,.84,.78],glow:Se("#fff0c8"),light:ls("#3aa0b0","#fff0d2","#fff4d8","#1d6672",[-.42,.55,-.45],"#fff0d0",2.6,.9),sky:{top:"#2f98a8",mid:"#a4d6d0",hor:"#fff1d6",sun:"#ffffff",clouds:1},sun:{at:[150,170,-900],r:34},fog:[.003,.01],water:{kind:"sea",deep:"#0c5c6a",y:-2},bloom:.4,rays:.35,text:"#06323d",veil:"#eef3e4",cast:[-110,110,-10,160,-320,50]});let v=(f,h,_,M,y,b)=>S=>{S.as(M,y).band([0,0,0],ee.z,f,cs(h,_),{seg:180}),S.as(M,y),S.around([0,0,0],ee.z,f,b,(u,w,C)=>{for(let E of[-1,1])S.block(u(-.1,0,E*(_+.1)),st(w.e,h*(C%6?.5:.95)),st(w.t,C%6?.16:.42),st(w.w,.22),.05)}),S.as(1,Lt.gold).band([0,0,0],ee.z,f,[[-h*.74,-_*.4],[-h*.74,_*.4],[-h*.6,_*.4],[-h*.6,-_*.4]],{seg:160});for(let u of[-1,1])S.as(.95,Lt.gold).turn([u*(f+h),0,0],[[0,-1.8],[1.7,-1.4],[2.2,0],[1.7,1.4],[0,1.8]],{up:[1,0,0],sides:20})};n(x,{ax:[0,1,0],v:.1,a:.5,tilt:0},v(76,3.6,5.2,.84,Lt.stone,144)),n(x,{ax:[1,0,0],v:-.14,a:.9},v(64,2.9,4.2,.8,Lt.stone,120)),n(x,{ax:Me([.7,.7,0]),v:.2,a:.4},v(52.5,2.2,3.2,1,Lt.gold,96)),t.as(.86).turn([0,-4,-230],[[34,0],[34,2],[30,2.4],[30,5],[25,5.4],[25,8],[9,8.6],[7,11],[6,13]],{sides:64});for(let f of[-1,1])t.as(.86).column([f*86,-4,-230],62,5.2,20),t.turn([f*86,58,-230],[[6,0],[7,2],[7,14],[5,17],[0,19]],{sides:32});for(let f=0;f<9;f++){let h=10-f*11;t.as(.88-f%2*.03).box(-60-f*4,60+f*4,-8,1.4-f*.42,h-11,h,.08)}for(let f=0;f<4;f++)t.as(.88).box(-60,60,-8,1.4+f*.45,10+f*5,15+f*5,.08);for(let[f,h,_,M]of[[-46,-50,15,.3],[64,-40,21,-.25],[-34,-96,24,.15]]){let y=xd(M,0);t.as(.9).band([f,-1.5,h],y,_,cs(1.1,1.6),{seg:80,a0:-.05,a1:Math.PI+.05}),t.as(1,Lt.gold).band([f,-1.5,h],y,_,[[-1,-.6],[-1,.6],[-.8,.6],[-.8,-.6]],{seg:80,a0:0,a1:Math.PI})}for(let[f,h,_]of[[-46,2,18],[-46,-20,18],[49,2,24],[49,-20,24]])t.as(.9).column([f,.4,h],_,1.5,16);t.as(.88).box(-48.4,-43.6,18.4,20.4,-23,5,.15),t.box(46.6,51.4,24.4,26.4,-23,5,.15);for(let[f,h,_]of[[-250,-560,1],[230,-620,1.3],[330,-520,.8]])t.as(.5).sheet((M,y)=>{let b=M*Hs,S=90*_*(1-y);return[f+Math.cos(b)*S*1.8,-4+62*_*y**1.3*(1+.2*Math.sin(b*3)),h-Math.sin(b)*S]},24,8);s(480,[-17,15.8,-20],0,21,{feet:.2,house:"gate",stone:.9,kind:Lt.stone,alb:.93}),s(198,[20,17.4,-66],0,18,{feet:-1.8,house:"ring",stone:.92,kind:Lt.stone,alb:.93}),a([["wader",9,1,-8,1.7],["child1",12,1,-10,1.2],["child2",13.4,1,-9,1.15],["walker",-30,-.3,-40,1.8],["bather1",28,-2.6,-104,1.5],["bather2",32,-2.6,-106,1.6],["runner",24,.1,-34,1.8],["pairR",-8,-1.6,-78,1.8],["pairL",-9,-1.6,-78,1.8]]),e.enter={p:[0,34,74],l:[0,50,-230],f:60},e.cams=[{photo:480},{photo:198}],e.via={1:[{p:[1,7,12],l:[2,34,-200],f:58}],exit:[{p:[2,14,-60],l:[0,60,-230],f:56}]},e.exit={p:[0,52,-140],l:[0,66,-300],f:58}}function p(){let x=[0,43,-170],v=38;Object.assign(e,{name:"orchard",exp:.95,ramp:["#11160c","#33431a","#7d8a2f","#dcc968","#fff9dd"],stone:[.7,.72,.5],glow:Se("#fff2b0"),light:ls("#b8ab4c","#fff3bc","#fff6cc","#2c300e",[.36,.55,-.6],"#fff0b0",3.2,.8),sky:{top:"#a9b45a",mid:"#e6dc92",hor:"#fff6d2",sun:"#ffffff",clouds:.2},sun:{at:[110,210,-800],r:40},fog:[.0048,.01],water:{kind:"still",deep:"#24290c",y:.35},bloom:.35,rays:.5,text:"#1a1d08",veil:"#fbf6d6",cast:[-90,90,-5,110,-260,40]});let f=(y,b)=>{let S=Math.hypot(y/30,(b+118)/40),w=Be(10,95,Math.abs(y))*30*(.75+.25*Math.sin(b*.03+y*.02))+Be(-150,-330,b)*12+1.7*Be(.8,1.3,S)-3*Be(1.15,.7,S);return ue(w,Math.min(w,3),Be(1.25,.7,Math.hypot((y-22)/24,(b+72)/26)))};t.as(.62,Lt.earth,0).sheet((y,b)=>{let S=(y-.5)*2,u=Math.sign(S)*(Math.abs(S)*60+120*Math.abs(S)**4),w=ue(46,-340,b);return[u,f(u,w),w]},150,210),e.hill=f;let h=[],_=y=>(b,S,u)=>{let w=ke(b,x),C=Math.atan2(w[1],w[0]),E=Math.hypot(w[0],w[1]),L=[-Math.sin(C)*y,Math.cos(C)*y,0],N=[Math.cos(C)*(v-E)*.09,Math.sin(C)*(v-E)*.09,-w[2]*.1],I=[.62,.5,.34,.16,.05,0][u]??0;return Me(St(S,St(L,N),I*1.6))};t.as(.3,Lt.bark);for(let[y,b]of[[1,-.95],[-1,Math.PI+.95]])for(let S=0;S<7;S++){let u=b+y*S*.56,w=St(x,[Math.cos(u),Math.sin(u),0],v+(S*7%3-1)*1.3);h.push(...Rc(t,{at:St(w,[0,0,(S%3-1)*1.5]),dir:Me([-Math.sin(u)*y,Math.cos(u)*y,0]),L:30,R:ue(3,1.7,S/6),depth:5,spread:.55,seed:11+S*3+(y>0?100:0),pull:_(y),sides:12}))}for(let y of[-1,1]){let b=[y*27,f(y*27,-170)-1,-170];t.tube(Array.from({length:12},(S,u)=>{let w=u/11,C=ue(-.55,-.9,1-w),E=St(x,[Math.cos(C)*v*y,Math.sin(C)*v,0]);return[ue(b[0]*1.02,E[0],w**1.6),ue(b[1],E[1],w),-170+Math.sin(w*4)*.8]}),Array.from({length:12},(S,u)=>ue(5.6,3.2,(u/11)**.6)),18,.1);for(let S=0;S<9;S++){let u=S/9*Hs,w=11+S*5%7;t.tube(Array.from({length:7},(C,E)=>{let L=E/6,N=b[0]+Math.cos(u)*w*L*1.3,I=b[2]+Math.sin(u)*w*L;return[N,Math.max(f(N,I)-.5,b[1])+5*(1-L)**2.4,I]}),Array.from({length:7},(C,E)=>ue(2.4,.25,E/6)),8,.06)}}let M=Kn(77);for(let[y,b,S,u,w]of[[-44,-28,17,6,1],[47,-44,19,6,2],[-58,-86,21,6,3],[62,-110,22,6,4],[-36,18,16,6,5],[40,14,17,6,6],[-74,-150,24,5,7],[80,-190,26,5,8],[-60,-230,25,5,9],[56,-250,26,5,10],[-20,-290,24,5,11],[24,-300,25,5,12]])t.as(.26,Lt.bark),h.push(...Rc(t,{at:[y,f(y,b)-.6,b],L:S,R:S*.085,depth:u,seed:w*17,roots:6}));for(let[y,b,S,u]of h)M()<.92&&e.leaves.push([y,b,S,Le(u,1.7,3.6)]);t.as(.86);for(let y=0;y<16;y++){let b=34-y*5.4,S=4*Math.sin(y*.35);t.box(S-2.4,S+2.4,f(S,b)-1,f(S,b)+.22,b-3.4,b,.1)}t.as(.8).box(-40,-4,-2,5.2,-40,-29,.14),t.box(-40.4,-3.6,5.2,5.9,-40.4,-28.6,.12),s(781,[-21,16.4,-34.4],0,15,{feet:5.4,house:"gate",stone:.74}),s(534,[22,16.2,-84],0,17),t.as(.3,Lt.bark);for(let y=0;y<7;y++){let b=y%2?1:-1,S=22+b*(13.4+y),u=Array.from({length:10},(w,C)=>{let E=C/9;return[S-b*6*Math.sin(E*2.4+y)*E-b*2,ue(0,29+y,E),-84-1.4+Math.sin(E*6+y)*1.1+b*E*2]});t.tube(u,u.map((w,C)=>ue(1.3,.22,C/9)),8,.08),e.leaves.push([...u[9],2.6],[...u[8],2.2])}a([["child1",3,f(3,-20)+.2,-20,1.2],["walker",-2,f(-2,-52)+.2,-52,1.8],["woman",8,f(8,-205),-205,1.7],["stranger",-46,f(-46,-60),-60,1.9]]),e.enter={p:[0,30,62],l:[0,34,-170],f:58},e.cams=[{photo:781},{photo:534}],e.via={1:[{p:[0,7,-14],l:[0,34,-170],f:60}],exit:[{p:[3,12,-92],l:[0,40,-170],f:60}]},e.exit={p:[0,40,-150],l:[0,44,-260],f:60}}function g(){Object.assign(e,{name:"train",exp:1.5,ramp:["#070103","#3c060b","#9c1512","#ee4a22","#ffd3a4"],stone:[.8,.62,.56],glow:Se("#ffb27a"),glowK:9,light:ls("#120203","#2a0506","#000000","#080102",[0,1,.2],"#000000",0),sky:{top:"#160204",mid:"#4a0a0a",hor:"#ff7a3c",sun:"#ffe2bc",clouds:0},sun:{at:[0,0,-900],r:26},fog:[.007,0],water:null,bloom:.95,rays:.5,text:"#ffe9d2",veil:"#120204",cast:null});let x=17;t.tess=3.4,t.as(.3).sheet((f,h)=>{let _=-f*Hs;return[Math.cos(_)*-(x+3.4),Math.sin(_)*(x+3.4),ue(30,-430,h)]},40,120);for(let f=0;f<76;f++){let h=24-f*6,_=[0,0,h];if(f%6===3)t.as(.95,Lt.glow).band(_,ee.z,x,[[-.25,-.35],[-.25,.35],[.3,.35],[.3,-.35]],{seg:72}),t.as(.25,Lt.ink).band(_,ee.z,x+.6,[[-.2,-1],[-.2,1],[1.4,1],[1.4,-1]],{seg:72});else{let M=[1.1,1.7,1.1,0,1.1,2.3][f%6];t.as(.62+f%3*.08).band(_,ee.z,x+1.2,[[-M,-.8],[-M,.8],[-M+.4,1.15],[2.2,1.15],[2.2,-1.15],[-M+.4,-1.15]],{seg:72}),f%6===1&&t.as(.5,Lt.ink).around(_,ee.z,x-.2,36,(y,b)=>t.block(y(0,0,0),st(b.e,.5),st(b.t,.28),st(b.w,1.1),.06))}}for(let f of[.5,1.05,2.09,2.64,-.35,-2.79]){let h=Math.cos(f)*(x-.4),_=Math.sin(f)*(x-.4);for(let M=24;M>-430;M-=40)t.as(.2,Lt.ink).box(h-.22,h+.22,_-.22,_+.22,M-40,M,.04)}for(let f of[-1,1])for(let h=20;h>-430;h-=14)t.as(1,Lt.glow).box(f*5.2-.22,f*5.2+.22,13.9,14.1,h-11,h,.03);for(let f=24;f>-430;f-=3)t.as(.42).box(-5.4,5.4,-11.9,-11.3,f-1.5,f,.06);for(let f of[-1,1])for(let h=24;h>-430;h-=30)t.as(.9,Lt.gold).box(f*3-.14,f*3+.14,-11.3,-10.8,h-30,h,.04),t.as(.55).box(f*9.4-3,f*9.4+3,-13,-9.6,h-29.9,h,.12);for(let[f,h]of[[-58,5],[-94,7],[-206,6],[-262,9]])n([0,0,f],{ax:[0,0,1],v:h%2?.22:-.16,a:0},_=>{_.as(.8).band([0,0,0],ee.z,13.2,cs(.8,1.4),{seg:96}),_.around([0,0,0],ee.z,13.2,h*3,(M,y,b)=>{_.as(b%3?.55:1,b%3?Lt.stone:Lt.glow,0).block(M(1.5,0,0),st(y.e,1.2),st(y.t,b%3?.5:.9),st(y.w,b%3?1.1:.5),.06)}),_.as(1,Lt.gold).band([0,0,0],ee.z,12.35,[[0,-.9],[0,.9],[.12,.9],[.12,-.9]],{seg:96})});let v=(f,h,_)=>{t.as(.16,Lt.ink).band([0,0,f-.6],ee.z,15.2,[[-.5,-.7],[-.5,.7],[.6,.7],[.6,-.7]],{seg:96}),t.as(1,Lt.gold).band([0,0,f+.2],ee.z,14.6,[[-.08,-.2],[-.08,.2],[.1,.2],[.1,-.2]],{seg:96});for(let M of[-1,1])for(let y of[-1,1])t.as(.16,Lt.ink),t.beam([M*h/2,y*_/2,f-.7],st(Me([M*h,y*_,0]),15.2).map((b,S)=>S===2?f-.7:b),.5,.5)};s(853,[0,0,-140],0,15),v(-140,20,15),s(848,[0,0,-322],0,15),v(-322,20,15),a([["spinner",-9.4,-9.6,-30,1.9],["waiter",9,-9.6,-46,1.8],["walker",-9,-9.6,-74,1.8],["woman",9.6,-9.6,-84,1.7],["street",-9.8,-9.6,-104,1.8],["stranger",9.2,-9.6,-118,1.85],["runner",-8.8,-9.6,-190,1.8],["listener",9,-9.6,-232,1.8],["pairL",-9.4,-9.6,-280,1.8],["pairR",-8.4,-9.6,-280,1.8]]),e.enter={p:[0,2,22],l:[0,0,-200],f:74},e.cams=[{photo:853},{photo:848}],e.via={0:[{p:[-3,-2,-34],l:[1,0,-140],f:66}],1:[{p:[0,0,-150],l:[0,0,-260],f:70,open:853},{p:[3,-1,-220],l:[0,0,-322],f:62}]},e.exit={p:[0,0,-338],l:[0,0,-430],f:80,open:848}}function d(){Object.assign(e,{name:"dance",exp:1,ramp:["#02030e","#06174a","#0a47c4","#27b4ff","#e6fcff"],stone:[.6,.7,.86],glow:Se("#7fe4ff"),glowK:5,light:ls("#02081c","#041638","#000000","#01030c",[.1,1,.1],"#000000",0),sky:{top:"#020617",mid:"#06256e",hor:"#1a7dff",sun:"#d8fbff",clouds:0},sun:{at:[0,2e3,0],r:1500},fog:[.0105,.045],water:{kind:"floor",deep:"#020818",y:0},bloom:1,rays:0,text:"#e8fcff",veil:"#02040f",cast:null});let x=[0,0,-52];t.tess=3,t.as(.2).sheet((h,_)=>{let M=-h*Hs;return[x[0]-Math.cos(M)*84,_*86,x[2]+Math.sin(M)*84]},72,22),t.around(x,ee.y,66,30,(h,_,M)=>{let y=h(0,0,0);if(y[2]>6&&Math.abs(y[0])<26)return;t.as(.62).column([y[0],0,y[2]],46,2.1,16),t.as(.5).block(h(0,0,47.4),st(_.e,3.2),st(_.t,7.1),[0,1.5,0],.15),t.as(1,Lt.glow).block(h(-3.3,0,47.1),st(_.e,.06),st(_.t,6.6),[0,.1,0],.01);let b=h(9,0,0);t.as(.42).block([b[0],22,b[2]],st(_.e,.5),st(_.t,4.6),[0,22,0],.1)});for(let h=0;h<4;h++)t.as(.42+h*.04).band([0,49+h*6,-52],ee.y,66-h*9,[[-6,0],[-6,3],[-4,5],[8,5],[8,0]],{seg:96});let v=Kn(5);for(let[h,_,M,y,b]of[[41,35,1.5,.05,150],[29,43,1.2,-.07,110],[17,51,1,.1,70]])n([0,_,-52],{ax:[0,1,0],v:y,a:0},S=>{S.as(.7).band([0,0,0],ee.y,h,cs(M,M*1.1),{seg:160}),S.as(1,Lt.glow).band([0,0,0],ee.y,h,[[-M*.6,-M*1.22],[-M*.6,-M*1.12],[M*.3,-M*1.12],[M*.3,-M*1.22]],{seg:160}),S.as(1,Lt.gold).band([0,0,0],ee.y,h,[[M,-.3],[M,.3],[M+.2,.3],[M+.2,-.3]],{seg:160}),S.around([0,0,0],ee.y,h,b,(u,w)=>{let C=2+v()*11,E=u(0,0,-M*1.2);S.as(.22,Lt.ink).block(St(E,[0,-C/2,0]),st(w.e,.025),st(w.t,.025),[0,C/2,0],0),S.as(.6+v()*.4,Lt.glow).block(St(E,[0,-C-.5,0]),st(w.e,.09),st(w.t,.09),[0,.5,0],.02)})});s(809,[0,20,-106],0,21,{feet:0,house:"ring",stone:.7}),s(705,[44,16.5,-52],-Math.PI/2,16,{feet:0,house:"ring",stone:.7});let f=["walker","waiter","woman","street","pairL","pairR","stranger","runner","spinner","leap","listener"];for(let h=0;h<190;h++){let _=v()*Hs,M=9+44*Math.sqrt(v()),y=Math.cos(_)*M,b=-52+Math.sin(_)*M;Math.abs(y-(b+30)*0)<4.4&&b>-100||b>-34&&Math.abs(y)<11||y>8&&y<40&&Math.abs(b+52-(y-20)*-.1)<6||e.people.push([f[Math.floor(v()*f.length)],y,0,b,1.62+v()*.3])}e.enter={p:[0,26,26],l:[0,26,-70],f:66},e.cams=[{photo:809},{photo:705}],e.via={0:[{p:[0,7,4],l:[0,28,-80],f:66}],1:[{p:[2,6,-46],l:[30,20,-60],f:62}],exit:[{p:[4,14,-40],l:[0,40,-52],f:66}]},e.exit={p:[0,30,-51],l:[0,60,-52.5],f:74}}function m(){let x=[0,39,-340],v=50;Object.assign(e,{name:"still",exp:1.15,ramp:["#1a1233","#533a68","#bb647a","#f8ac8c","#fff1da"],stone:[.84,.76,.76],glow:Se("#ffe2a4"),light:ls("#6a549c","#ffc09a","#ffd9a4","#33234e",[0,.3,-.95],"#ffc79a",3),sky:{top:"#54468a",mid:"#d0809a",hor:"#ffc9a2",sun:"#fffbe8",clouds:.9},sun:{at:[0,102,-342],r:11.5},fog:[.0026,.01],water:{kind:"still",deep:"#2c1e46",y:-13},bloom:.85,rays:.8,text:"#fff3e2",veil:"#241538",cast:[-90,90,-16,150,-350,50]}),n(x,{ax:[0,1,0],v:0,a:0},h=>{h.as(1,Lt.gold).band([0,0,0],ee.z,v,[[-1.9,-3.6],[-2.3,-2.6],[-2.3,2.6],[-1.9,3.6],[.5,4],[1.9,2.8],[2.3,0],[1.9,-2.8],[.5,-4]],{seg:220}),h.around([0,0,0],ee.z,v,120,(_,M,y)=>{for(let b of[-1,1])h.block(_(1.1,0,b*3.55),st(M.e,.42),st(M.t,.55),st(M.w,.42),.16)});for(let _ of[-1,1])for(let M of[-1,1])h.tube([[_*5,v+.5,M*2],[_*9.5,v+5,M*5],[_*12.4,v+11,M*7],[_*11.4,v+17,M*6.6],[_*9.6,v+18.6,M*5.6]],[1.5,1.1,.85,.7,.45],10);h.turn([0,v+1,0],[[5,0],[6,2],[8.4,4],[8.8,5],[8,5.4],[6,4.4]],{sides:32})},{ring:!0});for(let h=40;h>-300;h-=12){t.as(.82).box(-9,9,-1.4,0,h-11.94,h,.08),t.as(.9);for(let _ of[-1,1])t.box(_*8.6-.5,_*8.6+.5,0,.3,h-11.94,h,.06)}for(let h of[-1,1])e.fences.push({a:[h*8.6,.3,40],b:[h*8.6,.3,-300],h:1.35});for(let h=0;h<6;h++){let _=14-h*58;t.as(.76).band([0,-27,_-29],ee.x,23,[[0,-8.4],[0,8.4],[2.2,8.9],[2.2,-8.9]],{seg:40,a0:0,a1:Math.PI});for(let M of[-1,1])t.as(.7).box(M*7-2,M*7+2,-24,-1.3,_-5,_+5,.2);t.as(.7).box(-9,9,-24,-14,_-5.4,_+5.4,.25)}let f=(h,_,M)=>{t.as(.8).box(h-1.5*M,h+1.5*M,0,2*M,_-1.5*M,_+1.5*M,.1),t.as(.1,Lt.ink),t.turn([h,2*M,_],[[1.1*M,0],[1.1*M,.3*M],[.62*M,.8*M],[.5*M,1.1*M],[.42*M,1.3*M],[.34*M,5.4*M,1],[.52*M,5.6*M],[.5*M,6*M],[.2*M,6.4*M],[.12*M,7.3*M],[0,7.5*M]],{flutes:8});for(let y of[-1,1]){let b=8*M;t.as(.1,Lt.ink).tube([[h,b,_],[h+y*1*M,b-.5*M,_],[h+y*2*M,b-.2*M,_],[h+y*2.6*M,b+.8*M,_],[h+y*2.6*M,b+1.5*M,_]],[.2*M,.17*M,.15*M,.12*M,.1*M],8),t.as(1,Lt.glow).turn([h+y*2.6*M,b+1.5*M,_],[[.1*M,0],[.38*M,.2*M],[.42*M,.55*M],[.25*M,.9*M],[.01,1.05*M]],{sides:14}),e.lamps.push([h+y*2.6*M,b+2*M,_,M])}};for(let h=0;h<6;h++)for(let _ of[-1,1])h===0&&_>0||f(_*10.6,14-h*58,1.15);for(let[h,_,M,y]of[[-120,-420,60,18],[-170,-500,100,20],[130,-440,76,18],[190,-520,120,22],[-85,-470,40,14],[100,-540,58,14]]){t.as(.6);for(let b=0;b<4;b++)t.box(h-y+b*2.4,h+y-b*2.4,M*b/4-14,M*(b+1)/4-10,_-y+b*2,_+y-b*2,.3);for(let b=0;b<9;b++)t.as(.7,Lt.glow).box(h-y*.7+b%3*y*.6,h-y*.7+b%3*y*.6+1.2,M*(.15+.22*Math.floor(b/3)),M*(.15+.22*Math.floor(b/3))+2,_+y+.02,_+y+.1,.01)}s(703,[-28.5,14,-34],0,17,{feet:-24,house:"gate",stone:.74}),s(875,[28.5,14,-96],0,17,{feet:-24,house:"gate",stone:.74}),a([["walker",-5,0,-52,1.8],["woman",5,0,-118,1.7],["child2",4,0,-119,1.1],["stranger",-7.5,0,-182,1.85]]),e.two=[0,0,-146],a([["pairL",-.75,0,-146,1.86],["pairR",.75,0,-146,1.78]]),e.enter={p:[0,20,60],l:[0,60,-340],f:58},e.cams=[{photo:703},{photo:875},{p:[0,1.9,-130],l:[0,28,-340],f:60}],e.via={1:[{p:[0,6,-18],l:[0,50,-340],f:60}],2:[{p:[0,5,-96],l:[0,50,-340],f:60}]},e.exit={p:[0,2.6,-138],l:[0,2.2,-146],f:40}}}var Pc={stranger:{photo:703,box:[.465,.09,.72,.995],w:465,h:1100},pairL:{photo:914,box:[.11,.175,.41,.83],w:503,h:1100},pairR:{photo:914,box:[.32,.2,.52,.83],w:349,h:1100},street:{photo:891,box:[.44,.265,.74,.755],w:449,h:1100},bather1:{photo:480,box:[.05,.345,.51,.76],w:813,h:1100},bather2:{photo:480,box:[.54,.27,.97,.76],w:644,h:1100},walker:{photo:659,box:[.57,.505,.652,.7759999999999999],w:352,h:873},wader:{photo:659,box:[.1,.563,.138,.682],w:163,h:383},child1:{photo:659,box:[.16399999999999998,.584,.19,.664],w:112,h:258},child2:{photo:659,box:[.196,.578,.222,.6579999999999999],w:112,h:258},leap:{photo:198,box:[.53,.06,.77,.99],w:426,h:1100},woman:{photo:74,box:[.395,.31,.62,1],w:538,h:1100},waiter:{photo:74,box:[.605,.345,.685,.7],w:304,h:899},crowd:{photo:809,box:[0,.44,.88,1],w:1414,h:900},listener:{photo:172,box:[.09,.08,.45,.78],w:754,h:1099},spinner:{photo:848,box:[.3,.34,.66,1],w:799,h:1100},runner:{photo:234,box:[.455,.275,.575,.72],w:365,h:900},lamp:{photo:165,box:[.31,.2,.69,1],w:784,h:1100},boat:{photo:425,box:[.32,.69,.64,.775],w:753,h:300}};function yd(i=512){let t=new Uint8Array(i*i*4),e=1234567,n=()=>(e=e*1103515245+12345&2147483647)/2147483647;for(let r=0;r<4;r++){let a=new Float32Array(i*i),o=.5;for(let p of[8,16,32,64,128]){let g=Float32Array.from({length:p*p},n),d=new Float32Array(i),m=new Uint16Array(i),x=new Uint16Array(i);for(let v=0;v<i;v++){let f=v/i*p;m[v]=f|0,x[v]=(m[v]+1)%p;let h=f-m[v];d[v]=h*h*(3-2*h)}for(let v=0;v<i;v++){let f=m[v]*p,h=x[v]*p,_=d[v];for(let M=0;M<i;M++){let y=g[f+m[M]],b=g[f+x[M]],S=g[h+m[M]],u=g[h+x[M]];a[v*i+M]+=o*((y+(b-y)*d[M])*(1-_)+(S+(u-S)*d[M])*_)}}o*=.52}let l=9,c=-9;for(let p of a)p<l&&(l=p),p>c&&(c=p);for(let p=0;p<i*i;p++)t[p*4+r]=(a[p]-l)/(c-l)*255}let s=new Qi(t,i,i,pn);return s.wrapS=s.wrapT=Ki,s.minFilter=Nn,s.magFilter=Ie,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var Wo=(i,t)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),Xo=(i,t=Rn)=>{let e=new mr(i);return e.colorSpace=hn,e.wrapS=t,e.generateMipmaps=!0,e.minFilter=Nn,e.anisotropy=8,e};function Md(){let i=Wo(256,256),t=i.getContext("2d"),e=5,n=()=>(e=e*16807%2147483647)/2147483647;t.lineWidth=3,t.strokeStyle="rgba(40,40,40,1)",t.beginPath(),t.moveTo(128,250),t.quadraticCurveTo(110,130,132,20),t.stroke();for(let s=0;s<44;s++){let r=n(),a=242-r*215,o=124+(n()-.5)*30,l=(s%2?1:-1)*(.6+n()*.8)-Math.PI/2,c=26+34*n(),p=c*(.3+.14*n()),g=105+150*n()|0;t.save(),t.translate(o+(n()-.5)*90*Math.sin(r*3),a),t.rotate(l),t.fillStyle=`rgb(${g},${g},${g})`,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(c*.3,-p,c*.8,-p*.8,c,0),t.bezierCurveTo(c*.8,p*.8,c*.3,p,0,0),t.fill(),t.strokeStyle="rgba(60,60,60,.7)",t.lineWidth=1.2,t.beginPath(),t.moveTo(0,0),t.lineTo(c*.9,0),t.stroke(),t.restore()}return Xo(i)}function Sd(){let i=Wo(512,256),t=i.getContext("2d");t.strokeStyle=t.fillStyle="#000",t.lineCap="round",t.fillRect(0,6,512,16),t.fillRect(0,40,512,7),t.fillRect(0,226,512,12),t.fillRect(0,0,14,256),t.fillRect(251,22,10,220);for(let e=0;e<4;e++){let n=12+e*128+58;t.lineWidth=8;for(let s of[-1,1]){t.beginPath();for(let r=0;r<=40;r++){let a=r/40*7.6,o=27*(1-r/52);t.lineTo(n+s*(28+o*Math.cos(a)),92-o*Math.sin(a))}t.stroke(),t.beginPath();for(let r=0;r<=40;r++){let a=r/40*7.6,o=27*(1-r/52);t.lineTo(n+s*(28+o*Math.cos(a)),176+o*Math.sin(a))}t.stroke(),t.beginPath(),t.moveTo(n+s*55,92),t.quadraticCurveTo(n+s*34,134,n+s*55,176),t.stroke()}t.lineWidth=9,t.beginPath(),t.moveTo(n,44),t.lineTo(n,228),t.stroke(),t.beginPath(),t.arc(n,134,13,0,7),t.fill()}return Xo(i,Ki)}function bd(i){let t=Object.keys(i),e=2048,n=Wo(e,e),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,e,e);let r={},a=400,o=4,l=4;for(let p of t){let g=i[p],d=Math.min(1,a/g.height),m=Math.round(g.width*d),x=Math.round(g.height*d);o+m+6>e&&(o=4,l+=a+8),s.drawImage(g,o,l,m,x),r[p]={uv:[o/e,1-(l+x)/e,(o+m)/e,1-l/e],asp:m/x},o+=m+8}return{tex:Xo(n),cells:r}}function wd(){let i=Wo(128,128),t=i.getContext("2d");t.translate(64,122),t.fillStyle="#d8d8d8",t.beginPath(),t.moveTo(0,0);for(let e of[1,-1]){let n=[[10,-14],[26,-26],[15,-38],[36,-54],[20,-64],[34,-84],[15,-90],[0,-114]];(e>0?n:n.slice(0,-1).reverse()).forEach(([s,r],a,o)=>{let l=a?o[a-1]:[0,e>0?0:-114];t.quadraticCurveTo(e*(l[0]+s)/2*1.16,(l[1]+r)/2-3,e*s,r)})}t.closePath(),t.fill(),t.strokeStyle="#6a6a6a",t.lineWidth=2,t.beginPath(),t.moveTo(0,4),t.lineTo(0,-106);for(let e of[-24,-48,-74])for(let n of[-1,1])t.moveTo(0,e+8),t.lineTo(n*22,e-8);return t.stroke(),Xo(i)}function Td(i,t){let[e,n,s,r]=[-90,90,-330,60],a=96,o=208,l=new Uint8Array(a*o*4),c=t.water.kind==="still"&&t.name==="bridge"?0:t.water.y,p=new Map;for(let d of i.parts){let m=d.geometry.attributes.position.array,x=d.geometry.index.array;for(let v=0;v<x.length;v++){let f=x[v]*3;if(Math.abs(m[f+1]-c)<2.4){let h=Math.floor((m[f]-e)/6)+","+Math.floor((m[f+2]-s)/6),_=Math.round(m[f])+","+Math.round(m[f+2]),M=p.get(h);M||p.set(h,M=new Map),M.set(_,[m[f],m[f+2]])}}}for(let d=0;d<o;d++)for(let m=0;m<a;m++){let x=e+(n-e)*m/(a-1),v=s+(r-s)*d/(o-1),f=.12*Math.sin(v*.05+x*.03),h=.62,_=9,M=Math.floor((x-e)/6),y=Math.floor((v-s)/6);for(let S=-1;S<2;S++)for(let u=-1;u<2;u++)for(let w of p.get(M+u+","+(y+S))?.values()??[]){let C=x-w[0],E=v-w[1],L=Math.max(C*C+E*E,1.5);_=Math.min(_,Math.sqrt(L)),h+=.5*(C*C-E*E)/L/L,f-=C*E/L/L}let b=(d*a+m)*4;l[b]=Math.max(0,Math.min(255,(f+2)/4*255)),l[b+1]=Math.max(0,Math.min(255,(h+2)/4*255)),l[b+2]=Math.max(0,1-_/5)*255,l[b+3]=255}let g=new Qi(l,a,o,pn);return g.minFilter=g.magFilter=Ie,g.needsUpdate=!0,{tex:g,box:new re(e,s,n-e,r-s)}}var ft=(i=[0,0,0])=>new H(...i),gt=i=>({value:i}),Pt={uEye:gt(ft()),uSunP:gt(ft([0,1,0])),uSunK:gt(ft([0,1,0])),uSunC:gt(ft()),uSunL:gt(ft()),uTop:gt(ft()),uMid:gt(ft()),uHor:gt(ft()),uGlowC:gt(ft()),uRamp:gt(Array.from({length:5},()=>ft())),uFog:gt(new re),uTime:gt(0),uSunR:gt(0),uClipY:gt(-1e9),uExp:gt(1.5),uDusk:gt(0),uNoise:gt(null),uShadow:gt(null),uShadowM:gt(new ie),uShadowK:gt(ft()),uInv:gt(new ie),uRes:gt(new Wt),uPx:gt(1),uLeaf:gt(null),uOne:gt(null),uFigs:gt(null),uFence:gt(null),uMirror:gt(null),uFace:gt(ft()),uCloud:gt(0),uDust:gt(1),uHalo:gt(1)},Ad=new nn().setAttribute("position",new Ae(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Ax=(i,t)=>`layout(location = 1) out highp vec4 oZ;
`+i.replace(/void main\(\s*\)/,"void main_()")+`
void main(){ main_(); oZ = ${t.blending===Sr||t.blendDst===xi?"vec4(0.)":"vec4(1. - gl_FragCoord.z, 0., 0., gl_FragColor.a)"}; }`,Ze=(i,t,e={},n={})=>new Ln({vertexShader:i,fragmentShader:e.depthTest===!1?t:Ax(t,e),uniforms:{...Pt,...n},side:Dn,...e}),Ed={blending:br,blendSrcAlpha:Os,blendDstAlpha:xi},qo={...Ed,transparent:!0,depthWrite:!1,blendSrc:xi,blendDst:xi},Ws={...Ed,transparent:!0,blendSrc:wr,blendDst:Tr},Gr=(i,t,e)=>{let n=new yr;n.index=i.index;for(let r of["position","uv"])i.attributes[r]&&n.setAttribute(r,i.attributes[r]);let s=0;for(let[r,[a,o]]of Object.entries(t)){let l=new dr(new Float32Array(a),o);e&&l.setUsage(tc),n.setAttribute(r,l),s=a.length/o}return n.instanceCount=s,n},Ge=(i,t,e=0)=>{let n=new In(i,t);return n.renderOrder=e,n.matrixAutoUpdate=n.matrixWorldAutoUpdate=!1,n},Ex=async i=>{let t=await fetch(i);if(!t.ok)throw Error(i);return new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},Yo=class{constructor(t,e){this.R=t;let n=t.getContext(),s=n.getExtension("WEBGL_debug_renderer_info");this.gpu=s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):"",this.aa=4,Pt.uNoise.value=yd(),Pt.uLeaf.value=Md(),Pt.uOne.value=wd(),Pt.uFence.value=Sd(),this.sheet=bd(e),Pt.uFigs.value=this.sheet.tex,this.rooms=[],this.focus=0,this.iris=1,this.fs=new ji,this.fsm=Ge(Ad),this.fsm.frustumCulled=!1,this.fs.add(this.fsm),this.cam1=new es,this.mir=new qe,this.mir.matrixAutoUpdate=this.mir.matrixWorldAutoUpdate=!1,this.mir.layers.set(1);let r=4096,a=new Zn(r,r,Mn);a.compareFunction=Nr,a.minFilter=a.magFilter=Ie,this.shadow=new en(r,r,{depthTexture:a}),this.sun=new Ds,this.m={solid:Ze(Zu,Ku),cast:Ze($u,"void main(){ gl_FragColor = vec4(1.); }"),sky:Ze(ju,Qu,{depthWrite:!1}),people:Ze(Tc,nd,Ws,{uFlat:gt(0),uLift:gt(0)}),peopleC:Ze(Tc,id,{},{uFlat:gt(1)}),leaf:Ze(Ac,sd,Ws),leafC:Ze(Ac,rd),fence:Ze("varying vec2 q; varying vec3 vP; void main(){ q = uv; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",ad,Ws),dust:Ze(ud,dd,qo),halo:Ze(fd,pd,qo)},this.heroGeo=this.geoOf((()=>{let o=new os(.05,1e6);return o.as(1,Lt.gold).band([0,0,0],ee.z,1,[[-.1,-.17],[-.14,-.1],[-.14,.1],[-.1,.17],[.03,.2],[.09,.12],[.11,0],[.09,-.12],[.03,-.2]],{seg:72}),o})(),null)[0],this.post()}post(){let t="varying vec2 q; void main(){ q = position.xy*.5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",e=(a,o={},l={})=>Ze(t,"precision highp float; "+a,{depthTest:!1,depthWrite:!1,...l},o),n=this.S=gt(null),s=this.px=gt(new Wt),r=this.D=gt(null);this.p={rays:e("uniform sampler2D uD; uniform vec4 uAtSun; varying vec2 q; float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); } void main(){ vec2 d = (uAtSun.xy - q); float j = ign(gl_FragCoord.xy), s = 0., w = 0.; for (int i = 0; i < 26; i++) { float t = (float(i) + j)/26.; vec2 u = q + d*t; float k = 1. - t*.55; vec2 e = (u - uAtSun.xy)*vec2(uAtSun.w, 1.); s += k*step(texture2D(uD, clamp(u, .001, .999)).r, .000001)*exp(-dot(e, e)*5.); w += k; } vec2 e = d*vec2(uAtSun.w, 1.); gl_FragColor = vec4(s/w*uAtSun.z*exp(-dot(e, e)*1.1)); }",{uD:r,uAtSun:gt(new re)}),pick:e("uniform sampler2D uS; uniform vec2 uPix; varying vec2 q; void main(){ vec3 a = vec3(0.); for (int i = 0; i < 4; i++) { vec4 c = texture2D(uS, q + (vec2(i & 1, i >> 1) - .5)*2.*uPix); a += c.rgb*smoothstep(.54, .95, c.a); } gl_FragColor = vec4(a/4., 1.); }",{uS:n,uPix:s}),down:e("uniform sampler2D uS; uniform vec2 uPix; varying vec2 q; void main(){ vec3 c = texture2D(uS, q).rgb*4.; for (int i = 0; i < 4; i++) c += texture2D(uS, q + (vec2(i & 1, i >> 1) - .5)*2.*uPix).rgb; gl_FragColor = vec4(c/8., 1.); }",{uS:n,uPix:s}),up:e("uniform sampler2D uS; uniform vec2 uPix; varying vec2 q; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1)*2. - 1.; c += texture2D(uS, q + d*uPix*.5).rgb*2.; } c += (texture2D(uS, q + vec2(uPix.x, 0.)).rgb + texture2D(uS, q - vec2(uPix.x, 0.)).rgb + texture2D(uS, q + vec2(0., uPix.y)).rgb + texture2D(uS, q - vec2(0., uPix.y)).rgb); gl_FragColor = vec4(c/12., 1.); }",{uS:n,uPix:s},{transparent:!0,blending:br,blendSrc:xi,blendDst:xi}),print:e(`uniform sampler2D uS, uB, uA, uD, uFrom; uniform vec2 uPix; uniform vec3 uSunC, uInk, uLast; uniform float uFocus, uBloom, uTime, uIris, uAsp, uLine, uFade; varying vec2 q;
        vec3 enc(vec3 c){ c = clamp(c, 0., 1.); return mix(1.055*pow(c, vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); } float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
        void main(){ float r = length((q - .5)*vec2(uAsp, 1.)); if (uIris < 1. && r > uIris*1.3*max(uAsp, 1.)*.62) { gl_FragColor = vec4(texture2D(uFrom, q).rgb, 1.); return; }
          vec4 c = texture2D(uS, q); vec3 h = c.rgb; float world = smoothstep(0., .5, c.a);
          // An ink line wherever a surface turns or ends. Depth is a flat sheet across any plane, so only edges bend it.
          float z = texture2D(uD, q).r; if (z > .00001) { float a = texture2D(uD, q + vec2(uPix.x, 0.)).r, b = texture2D(uD, q - vec2(uPix.x, 0.)).r, d = texture2D(uD, q + vec2(0., uPix.y)).r, e = texture2D(uD, q - vec2(0., uPix.y)).r; float k = (abs(a + b - 2.*z) + abs(d + e - 2.*z))/z, D = .3/z; h = mix(h, uInk, smoothstep(.006, .036, k)*uLine*world*(1. - smoothstep(.55, .8, c.a))*exp(-D*.0085)); }
          float open = mix(1., world, uFocus); vec3 g = uSunC*texture2D(uA, q).r + texture2D(uB, q).rgb*uBloom; g *= mix(1., .0, uFocus*(1. - world)); h = 1. - (1. - min(h, 1.))*(1. - min(g, .96)*open);
          vec2 v = q - .5; h *= 1. - dot(v, v)*.42*mix(1., world, 1.); float n = ign(gl_FragCoord.xy + fract(uTime*7.)*97.) - .5; h = enc(h); h += n*.022*world*(1. - .55*h.g) + (ign(gl_FragCoord.yx + 13.) - .5)/255.;
          if (uIris < 1.) { float R = uIris*1.3*max(uAsp, 1.)*.62, w = .006 + .02*uIris; h = mix(vec3(1., .86, .55), h, smoothstep(0., w, R - r)); } gl_FragColor = vec4(mix(h, uLast, uFade), 1.); }`,{uS:n,uPix:s,uB:gt(null),uA:gt(null),uD:r,uFrom:gt(null),uFocus:gt(0),uBloom:gt(.5),uIris:gt(1),uAsp:gt(1),uInk:gt(ft()),uLine:gt(.62),uFade:gt(0),uLast:gt(ft([.02,.02,.03]))})}}size(t,e){this.w=t,this.h=e;for(let a of[this.main,this.qr,this.mirror,this.snap,...this.mips??[]])a?.depthTexture?.dispose(),a?.dispose();let n=(a,o,l={})=>new en(Math.max(2,a|0),Math.max(2,o|0),{depthBuffer:!1,...l}),s={type:ln,colorSpace:Xe};this.main=n(t,e,{...s,samples:this.aa,depthBuffer:!0,count:2,resolveDepthBuffer:!1});let r=this.main.textures[1];r.type=cn,r.format=zs,r.colorSpace=hn,r.minFilter=r.magFilter=ge,this.D.value=r,this.mirror=n(t*.5,e*.5,{...s,depthBuffer:!0}),this.snap=n(t,e),this.qr=n(t/4,e/4,{format:zs,type:cn}),this.mips=[];for(let a=0,o=t/4,l=e/4;a<5;a++,o/=2,l/=2)this.mips.push(n(o,l,{type:cn}));Pt.uMirror.value=this.mirror.texture,Pt.uRes.value.set(t,e)}pass(t,e,n){n&&(this.S.value=n.texture,this.px.value.set(1/n.width,1/n.height)),this.fsm.material=t,this.R.setRenderTarget(e),this.R.render(this.fs,this.cam1)}geoOf(t,e){let n=t.count,s=new Ae(new Float32Array(t.p),3),r=new Int8Array(n*4),a=new Ae(new Uint8Array(t.c),4,!0);for(let p=0;p<n;p++)for(let g=0;g<3;g++)r[p*4+g]=Math.round(t.n[p*3+g]*127);let o=new Ae(r,4,!0),l=new Ae(e??new Uint8Array(n*4).fill(150),4,!0),c=[];for(let p of t.cells.values()){let g=new nn;g.setAttribute("position",s),g.setAttribute("normal",o),g.setAttribute("col",a),g.setAttribute("lit",l),g.setIndex(new Ae(new Uint32Array(p),1));let d=new ri,m=ft();for(let x=0;x<p.length;x+=3)d.expandByPoint(m.fromArray(t.p,p[x]*3));g.boundingBox=d,g.boundingSphere=d.getBoundingSphere(new Yn),g.boundingSphere.radius+=3,c.push(g)}return c}load(t){if(this.rooms[t])return this.rooms[t].ready;let e=this.rooms[t]={i:t};return e.ready=this.build(t,e).catch(n=>{throw this.rooms[t]=null,n}),e.ready}async build(t,e){let n=Ex(`data/light${t}.bin`),s=e.w=vd(t),r=await n,a=r.length/4,o=new Uint8Array(r.length);for(let d=0;d<a;d++)for(let m=0;m<4;m++)o[d*4+m]=r[m*a+d];e.scene=new ji,e.cast=new ji;for(let d of[e.scene,e.cast])d.matrixWorldAutoUpdate=!1;let l=(d,m=!0)=>(m&&s.water&&d.layers.enable(1),e.scene.add(d),d),c=0,p=d=>{let m=o.subarray(c*4,(c+d.count)*4);return c+=d.count,m};a!==s.kit.count+s.moving.reduce((d,m)=>d+m.kit.count,0)&&console.warn(`light for room ${t} is from another build: run node bake/bake.mjs`),e.parts=this.geoOf(s.kit,p(s.kit)).map(d=>(e.cast.add(Ge(d,this.m.cast)),l(Ge(d,this.m.solid,1)))),e.moving=s.moving.map(d=>{let m=l(Ge(this.geoOf(d.kit,p(d.kit))[0],this.m.solid,1));return m.frustumCulled=!1,m.info=d,m.turn=d.a,m.matrix.setPosition(...d.at),m.matrixWorld.copy(m.matrix),m}),s.kit=null;for(let d of s.moving)d.kit=null;if(s.leaves.length){let d=Kn(9),m=[],x=[];for(let[f,h,_,M]of s.leaves)for(let y=0;y<2;y++)m.push(f+(d()-.5)*M*.8,h+(d()-.5)*M*.7,_+(d()-.5)*M*.8,M*1.05),x.push(d()*6.28,d()*6.28,.65+.6*d());let v=Gr(new fn(1,1),{at:[m,4],rot:[x,3]});v.boundingSphere=new Yn(ft(),1e4),l(Ge(v,this.m.leaf,3)),e.cast.add(Ge(v,this.m.leafC))}{let d=[],m=[],x=[];for(let[f,h,_,M,y]of s.people){let b=this.sheet.cells[f];d.push(h,_,M,y),m.push(...b.uv),x.push(b.asp)}let v=Gr(new fn(1,1),{at:[d,4],cell:[m,4],asp:[x,1]});v.boundingSphere=new Yn(ft(),1e4),e.people=l(Ge(v,this.m.people,4)),e.cast.add(Ge(v,this.m.peopleC))}if(s.fences.length){let d=[],m=[],x=[];for(let{a:f,b:h,h:_}of s.fences){let M=Math.hypot(h[0]-f[0],h[2]-f[2]);if(M<.1)continue;let y=Math.ceil(M/40);for(let b=0;b<y;b++){let S=b/y,u=(b+1)/y,w=d.length/3,C=(E,L)=>d.push(f[0]+(h[0]-f[0])*E,f[1]+L,f[2]+(h[2]-f[2])*E);C(S,0),C(u,0),C(u,_),C(S,_),m.push(S*M/_/2,0,u*M/_/2,0,u*M/_/2,1,S*M/_/2,1),x.push(w,w+1,w+2,w,w+2,w+3)}}let v=new nn;v.setAttribute("position",new Ae(new Float32Array(d),3)),v.setAttribute("uv",new Ae(new Float32Array(m),2)),v.setIndex(x),l(Ge(v,this.m.fence,5))}if(s.water){let d=s.water.kind,m=d==="sea",x=new fn(1,1,m?170:1,m?220:1),v=x.attributes.position;for(let _=0;_<v.count;_++){let M=v.getX(_)*2,y=v.getY(_)*2;m?v.setXYZ(_,Math.sign(M)*(46*Math.abs(M)+1150*Math.abs(M)**4),0,-120-(150*y+(y>0?1500:160)*Math.sign(y)*Math.abs(y)**5)):v.setXYZ(_,v.getX(_)*(d==="floor"?180:1400),0,v.getY(_)*(d==="floor"?180:1400)-(d==="floor"?52:400))}let f=Td(e,s),h=Ze(td,ed,{defines:{[m?"SEA":d==="floor"?"FLOOR":"STILL"]:1}},{uY:gt(s.water.y),uSwell:gt(m?1:0),uDeep:gt(ft(Se(s.water.deep))),uRough:gt(d==="floor"?.22:1),uFlow:gt(f.tex),uFlowBox:gt(f.box)});e.water=l(Ge(x,h,2),!1),e.water.frustumCulled=!1}let g=l(Ge(Ad,this.m.sky,2));if(g.frustumCulled=!1,s.lamps.length){let d=Gr(new fn(1,1),{at:[s.lamps.flat(),4]}),m=l(Ge(d,this.m.halo,9));m.frustumCulled=!1}{let d=Kn(3),m=new nn,x=900;m.setAttribute("position",new Ae(new Float32Array(x*3),3)),m.setAttribute("seed",new Ae(Float32Array.from({length:x*4},d),4));let v=new fr(m,this.m.dust);v.frustumCulled=!1,v.renderOrder=10,v.matrixAutoUpdate=v.matrixWorldAutoUpdate=!1,e.scene.add(v)}if(e.hero=l(Ge(this.heroGeo,this.m.solid,6)),e.hero.visible=!1,e.hero.frustumCulled=!1,t===3){let d=new fn(1,1).translate(0,.5,0),m=Kn(21),x=Ze(Ec,md,{...qo},{uK:this.beams=gt(.17),uTint:Pt.uSunC});for(let v=0;v<9;v++){let f=Ge(d,x,8),h=-62-v*17,_=(m()-.5)*50;f.matrix.compose(ft([_,0,h]),new dn().setFromEuler(new Pn(0,0,-.42-m()*.12)),ft([7+m()*9,90,1])),f.matrixWorld.copy(f.matrix),f.frustumCulled=!1,e.scene.add(f)}}if(t===5){let d=new _r(.03,1,1,40,1,!0).translate(0,-.5,0),m=Ze(Ec,Jn+"varying vec2 q; varying vec3 vP; void main(){ vec3 n0 = normalize(cross(dFdx(vP), dFdy(vP))); float e = pow(abs(dot(n0, normalize(vP - uEye))), 1.6), n = texture2D(uNoise, vP.xz*.03 + uTime*.01).r; gl_FragColor = vec4(uGlowC*(.05 + .13*n)*e*pow(q.y, 1.4), 0.); }".replace("gl_FragColor = vec4(uGlowC*","gl_FragColor = vec4(uGlowC*uBeam*").replace("varying vec2 q;","uniform float uBeam; varying vec2 q;"),qo,{uBeam:this.beam=gt(1)});e.cone=Ge(d,m,8),e.cone.frustumCulled=!1,e.scene.add(e.cone)}return e}enter(t,e=0){this.q=t;let n=t.w;n.ramp.forEach((s,r)=>Pt.uRamp.value[r].set(...Se(s))),this.p.print.uniforms.uInk.value.copy(Pt.uRamp.value[0]),Pt.uTop.value.set(...Se(n.sky.top)),Pt.uMid.value.set(...Se(n.sky.mid)),Pt.uHor.value.set(...Se(n.sky.hor)),Pt.uSunC.value.set(...Se(n.sky.sun)),Pt.uCloud.value=n.sky.clouds,Pt.uGlowC.value.set(...n.glow),Pt.uSunK.value.set(...n.light.dir),Pt.uSunL.value.set(...n.light.sun),Pt.uSunP.value.set(...n.sun.at),Pt.uSunR.value=n.sun.r,Pt.uFog.value.set(n.fog[0],n.fog[1],0,0),this.p.print.uniforms.uBloom.value=n.bloom,this.rays=n.rays,Pt.uExp.value=n.exp,Pt.uHalo.value=1,this.p.print.uniforms.uFade.value=0,n.cast?this.castShadows(n):Pt.uShadowK.value.z=0}dusk(t){let e=this.q.w,n=(r,a,o)=>{let l=Se(a),c=Se(o);r.value.set(...l.map((p,g)=>p+(c[g]-p)*t))};n(Pt.uTop,e.sky.top,"#0b1030"),n(Pt.uMid,e.sky.mid,"#2a2456"),n(Pt.uHor,e.sky.hor,"#a0506a"),n(Pt.uSunC,e.sky.sun,"#ff9a5c");let s=["#05060f","#141a3c","#343364","#80507a","#f0a080"];e.ramp.forEach((r,a)=>{let o=Se(r),l=Se(s[a]);Pt.uRamp.value[a].set(...o.map((c,p)=>c+(l[p]-c)*t))}),Pt.uSunL.value.set(...e.light.sun).multiplyScalar(1-.9*t),Pt.uSunP.value.y=e.sun.at[1]-t*150,this.rays=e.rays*(1-t),Pt.uHalo.value=1+t*.8,Pt.uExp.value=e.exp*(1-.55*t)}castShadows(t){let e=Pt.uSunK.value,n=this.sun,s=t.cast,r=ft([(s[0]+s[1])/2,(s[2]+s[3])/2,(s[4]+s[5])/2]);n.position.copy(r).addScaledVector(e,800),n.up.set(0,1,0),Math.abs(e.y)>.95&&n.up.set(1,0,0),n.lookAt(r),n.updateMatrixWorld();let a=n.matrixWorld.clone().invert(),o=ft([1e9,1e9,1e9]),l=ft([-1e9,-1e9,-1e9]);for(let p=0;p<8;p++){let g=ft([s[p&1],s[2+(p>>1&1)],s[4+(p>>2)]]).applyMatrix4(a);o.min(g),l.max(g)}n.left=o.x,n.right=l.x,n.bottom=o.y,n.top=l.y,n.near=Math.max(1,-l.z-200),n.far=-o.z+10,n.updateProjectionMatrix(),Pt.uShadowM.value.multiplyMatrices(n.projectionMatrix,a);let c=Math.max(l.x-o.x,l.y-o.y);Pt.uShadowK.value.set(.16/c,.02+c/4096*1.6,1),Pt.uFace.value.set(e.x,0,e.z),this.R.setRenderTarget(this.shadow),this.R.clear(),this.R.render(this.q.cast,n),this.R.setRenderTarget(null)}keepLast(){this.p.print.uniforms.uFrom.value=null,this.iris=1,this.draw(this.lastCam,this.snap),this.p.print.uniforms.uFrom.value=this.snap.texture}draw(t,e=null){this.lastCam=t;let n=this.R,s=this.q,r=s.w,a=this.p,o=t.position;Pt.uEye.value.copy(o),Pt.uPx.value=this.h/(2*Math.tan(t.fov*Math.PI/360)),this.vp??=new ie,this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);for(let d of s.parts){let m=d.geometry.boundingBox;d.renderOrder=1+Math.min(.9,m.distanceToPoint(o)/700)}if(s.water&&!s.seen){let d=n.getContext(),m=s.seen={on:!0,id:d.createQuery(),busy:!1,open:!1};s.water.onBeforeRender=()=>{m.busy||(d.beginQuery(d.ANY_SAMPLES_PASSED_CONSERVATIVE,m.id),m.open=!0)},s.water.onAfterRender=()=>{m.open&&(d.endQuery(d.ANY_SAMPLES_PASSED_CONSERVATIVE),m.open=!1,m.busy=!0)},m.look=()=>{m.busy&&d.getQueryParameter(m.id,d.QUERY_RESULT_AVAILABLE)&&(m.on=!!d.getQueryParameter(m.id,d.QUERY_RESULT),m.busy=!1)}}if(s.seen?.look(),s.water&&(s.seen.on||e)){let d=s.water.material.uniforms.uY.value,m=this.mir;m.projectionMatrix.copy(t.projectionMatrix),m.projectionMatrixInverse.copy(t.projectionMatrixInverse),m.matrixWorldInverse.copy(t.matrixWorldInverse).multiply(new ie().makeTranslation(0,2*d,0)).multiply(new ie().makeScale(1,-1,1)),m.matrixWorld.copy(m.matrixWorldInverse).invert(),Pt.uClipY.value=d-.02,Pt.uInv.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse).invert(),Pt.uEye.value.set(o.x,2*d-o.y,o.z),this.view&&this.view(!0),n.setRenderTarget(this.mirror),n.clear(),n.render(s.scene,m),Pt.uEye.value.copy(o),Pt.uClipY.value=-1e9,this.view&&this.view(!1)}Pt.uInv.value.copy(this.vp).invert(),n.setRenderTarget(this.main),n.clear(),n.render(s.scene,t),this.beams&&(this.beams.value=.17*(1-this.focus));let l=Pt.uSunP.value.clone().applyMatrix4(this.vp),c=ft([0,0,-1]).applyQuaternion(t.quaternion).dot(Pt.uSunP.value.clone().sub(o))>0,p=Math.max(Math.abs(l.x),Math.abs(l.y));a.rays.uniforms.uAtSun.value.set(l.x*.5+.5,l.y*.5+.5,c?this.rays*Math.max(0,1-Math.max(0,p-1)/.7):0,t.aspect),this.pass(a.rays,this.qr),this.pass(a.pick,this.mips[0],this.main);for(let d=1;d<5;d++)this.pass(a.down,this.mips[d],this.mips[d-1]);for(let d=4;d>0;d--)this.pass(a.up,this.mips[d-1],this.mips[d]);let g=a.print.uniforms;g.uA.value=this.qr.texture,g.uB.value=this.mips[0].texture,g.uFocus.value=this.focus,g.uIris.value=e?1:this.iris,g.uAsp.value=t.aspect,this.pass(a.print,e,this.main)}},Zo=class{constructor(t){this.h=t;let{id:e,at:n,r:s,n:r,w:a}=t,o=t.w;this.u={uAt:gt(ft(n)),uR:gt(ft(s)),uN:gt(ft(r)),uFrom:gt(ft(n).addScaledVector(ft(r),30)),uWH:gt(new Wt(o,t.h)),uDeepK:gt(t.h*.3),uDeepT:gt(null),uMap:gt(null),uBack:gt(null),uAtEye:gt(0),uCover:gt(1),uOpen:gt(0),uShow:gt(0),uLamp:gt(new re(.5,.5,.2,1)),uClear:gt(0),uRot:gt(new re(0,0,0,0)),uBands:gt(ft([.555,.485,o/t.h]))};let l=new fn(1,1,80,Math.round(80*t.h/o));this.o=[0,1].map(c=>{let p=Ze(od,ld,c?{...Ws,blendDstAlpha:Os,blendSrcAlpha:Os}:{},{...this.u,uFront:gt(c)}),g=Ge(l,p,c?3.6:.5);return g.frustumCulled=!1,g.layers.enable(1),g})}async load(t){let[e,n,s]=await Promise.all([t(`photo/${this.h.id}.jpg`,!0),t(`back/${this.h.id}.jpg`,!0),t(`deep/${this.h.id}.png`,!1)]);this.u.uMap.value=e,this.u.uBack.value=n,this.u.uDeepT.value=s,this.ready=!0}drop(){for(let t of["uMap","uBack","uDeepT"])this.u[t].value?.image?.close?.(),this.u[t].value?.dispose();for(let t of this.o)t.material.dispose();this.o[0].geometry.dispose()}};var Yt,Ni,Xs,Ee,Rd=[],Ic=!1,qs=[{f:420,q:.5,g:.11,sw:.1,n:[55,98,146.8,220]},{f:300,q:.9,g:.07,sw:.05,n:[58.3,87.3,146.8,233.1]},{f:760,q:.4,g:.1,sw:.13,n:[65.4,98,164.8,246.9]},{f:1600,q:.3,g:.04,sw:.16,n:[73.4,110,174.6,261.6]},{f:150,q:1.2,g:.19,sw:1.7,n:[41.2,61.7,82.4,123.5]},{f:120,q:1.4,g:.12,sw:1,n:[43.7,65.4,103.8,155.6]},{f:520,q:.3,g:.06,sw:.07,n:[65.4,98,130.8,196]},{f:380,q:.5,g:.09,sw:.08,n:[65.4,98,130.8,164.8]}],Cd=(i,t,e,n)=>{let s=Yt.currentTime;i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(e,s+t),i.gain.exponentialRampToValueAtTime(1e-4,s+t+n)},De={start(){if(Yt){Yt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Yt=new i,Ni=Yt.createGain(),Ni.gain.value=Ic?0:.8,Ni.connect(Yt.destination);let t=Yt.sampleRate*3.2,e=Yt.createBuffer(2,t,Yt.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l);for(let p=0;p<t;p++)c[p]=(Math.random()*2-1)*(1-p/t)**3}Xs=Yt.createConvolver(),Xs.buffer=e;let n=Yt.createGain();n.gain.value=.5,Xs.connect(n).connect(Ni);let s=Yt.createBuffer(1,Yt.sampleRate*5,Yt.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<r.length;l++)a=a*.97+(Math.random()*2-1)*.09,r[l]=a+(Math.random()*2-1)*.12;let o=Yt.createBufferSource();o.buffer=s,o.loop=!0,Ee={f:Yt.createBiquadFilter(),g:Yt.createGain(),lfo:Yt.createOscillator(),lg:Yt.createGain()},Ee.f.type="lowpass",Ee.g.gain.value=0,o.connect(Ee.f).connect(Ee.g).connect(Ni),Ee.g.connect(Xs),Ee.lfo.connect(Ee.lg).connect(Ee.g.gain),Ee.lfo.start(),o.start(),this.hall(this.at??0)},hall(i){if(this.at=i,!Yt)return;let t=qs[i],e=Yt.currentTime;Ee.f.frequency.setTargetAtTime(t.f,e,1.5),Ee.f.Q.value=t.q,Ee.g.gain.setTargetAtTime(t.g,e,1.5),Ee.lg.gain.setTargetAtTime(t.g*.6,e,1.5),Ee.lfo.frequency.value=t.sw,Rd.forEach(n=>{n.g.gain.setTargetAtTime(0,e,1.2),n.o.stop(e+7)}),Rd=t.n.map((n,s)=>{let r=Yt.createOscillator(),a=Yt.createGain();return r.type="sine",r.frequency.value=n*(1+(Math.random()-.5)*.004),a.gain.value=0,a.gain.setTargetAtTime(.02/(1+s*.4),e+s*.8,2.5),r.connect(a).connect(Xs),r.start(),{o:r,g:a}})},tone(i,t=.1,e=1.6,n="sine",s=.004){if(!Yt)return;let r=Yt.createOscillator(),a=Yt.createGain();r.type=n,r.frequency.value=i,Cd(a,s,t,e),r.connect(a),a.connect(Ni),a.connect(Xs),r.start(),r.stop(Yt.currentTime+s+e+.1)},pluck(i){let t=[0,2,4,7,9],e=196*2**((Math.floor(i/5)*12+t[i%5])/12);this.tone(e,.16,1.8,"triangle"),this.tone(e*2.003,.05,.7)},thump(i){if(!Yt)return;let t=Yt.createOscillator(),e=Yt.createGain(),n=Yt.currentTime;t.frequency.setValueAtTime(130,n),t.frequency.exponentialRampToValueAtTime(42,n+.16),Cd(e,.003,.6,.5),t.connect(e).connect(Ni),t.start(),t.stop(n+.7),this.tone([220,261.6,329.6,392][i%4],.05,1.4)},wings(){for(let i=0;i<14;i++)setTimeout(()=>this.tone(900+Math.random()*1500,.012,.12,"triangle"),i*45+Math.random()*40)},flow(){if(!Yt)return;let i=Yt.currentTime,t=Ee.f.frequency,e=qs[this.at];t.cancelScheduledValues(i),t.setTargetAtTime(e.f*3.4+500,i,.7),t.setTargetAtTime(e.f,i+2.4,.9),Ee.g.gain.setTargetAtTime(e.g+.07,i,.6),Ee.g.gain.setTargetAtTime(e.g,i+2.4,.8),e.n.forEach((n,s)=>setTimeout(()=>this.tone(n*4,.028,2.4,"sine",.25),250+s*330))},settle(){this.tone(qs[this.at].n[1]*2,.06,3,"sine",.03),this.tone(qs[this.at].n[2]*2,.035,3.4,"sine",.08)},give(){Yt&&([65.4,98,130.8,196,261.6,329.6,392,523.3].forEach((i,t)=>setTimeout(()=>this.tone(i,.07/(1+t*.15),9,"sine",2.2),t*420)),setTimeout(()=>{this.tone(32.7,.5,6,"sine",.02)},3e3))},drop(i){this.tone(392*2**([0,2,4,7,9,12,14,16,19,21][i%10]/12),.05,1.6,"sine")},whoosh(){if(!Yt)return;let i=Yt.currentTime,t=Ee.f.frequency;t.cancelScheduledValues(i),t.setTargetAtTime(2600,i,.08),t.setTargetAtTime(qs[this.at].f,i+.5,.5),Ee.g.gain.setTargetAtTime(.2,i,.05),Ee.g.gain.setTargetAtTime(qs[this.at].g,i+.4,.5)},catch(){[1318.5,1975.5,2637].forEach((i,t)=>setTimeout(()=>this.tone(i,.05/(t+1),3.2),t*40))},click(i){this.thump(i),this.tone([523.3,587.3,659.3,784][i],.05,1.8)},leaves(){for(let i=0;i<8;i++)setTimeout(()=>this.tone(2400+Math.random()*3200,.006,.07,"triangle"),i*28)},rise(i){this.tone(130.8*2**(i*1.5),.045,2.2,"sine",.1)},open(){this.tone(392,.035,1.2),this.tone(587,.02,1.4)},get muted(){return Ic},mute(i){Ic=i,Yt&&Ni.gain.setTargetAtTime(i?0:.8,Yt.currentTime,.15)}};var Lc=(i,t,e,n)=>ue(i,t,1-Math.exp(-e*n)),Pd=i=>Math.atan2(Math.sin(i),Math.cos(i)),Rx=new dn,Id=new ie,Ys=(i,t,e,n)=>{i.matrix.compose(t,Rx.setFromEuler(new Pn(...e)),ft([n,n,n])),i.matrixWorld.copy(i.matrix)},Dc={tide(i){let t=0,e=0,n=0,s=0,r=0,a=i.q.water.material.uniforms,o=i.q.w.water.y;return i.photo.u.uCover.value=0,{down(l){n=l.y,s=e},drag(l){e=Le(Math.max(e,s+(n-l.y)/i.H*1.7))},up(){},self(l){e=Le(e+l*.36)},tick(l){t=Lc(t,e,2.2,l),Math.floor(t*9)>r&&(r=Math.floor(t*9),De.drop(r)),a.uY.value=ue(o,0,Be(0,1,t)),a.uRough.value=ue(1.9,.55,t),i.photo.u.uCover.value=t,e>=1&&t>.985&&(i.photo.u.uCover.value=1,a.uY.value=0,i.done())},skip(){a.uY.value=0,a.uRough.value=.55,i.photo.u.uCover.value=1}}},throw(i){let t=i.q.hero,e=i.cam,n=i.photo.h,s=ft(n.at).addScaledVector(ft(n.r),(.592-.5)*n.w).add(ft([0,(.5-.055)*n.h,0])).addScaledVector(ft(n.n),1.1),r=[0,0],a=!1,o=-1,l,c=0,p=1,g=0,d=n.h*.062;t.visible=!0;let m=()=>{let f=e.far*0,h=e.position,_=ft([0,0,-1]).applyQuaternion(e.quaternion),M=ft([1,0,0]).applyQuaternion(e.quaternion),y=i.wide?-.3:-.05,b=15;return h.clone().addScaledVector(_,b).addScaledVector(M,b*(y+r[0]*.55)).add(ft([0,b*(-.27-r[1]*.34),0]))};return{down(f){o<0&&(a=!0,x=f.x,v=f.y)},drag(f){a&&(r=[Le((f.x-x)/i.H,-.5,.5),Le((f.y-v)/i.H,-.1,.45)])},up(){if(!a)return;a=!1,Math.hypot(...r)>.09?(l=m(),o=0,De.whoosh()):r=[0,0]},self(f){o>=0||(g+=f,a=!0,r=[-.18*Be(0,1.1,g),.3*Be(0,1.1,g)],g>1.4&&this.up())},tick(f){if(c+=f*(o>=0?9:.9),o>=0&&o<1){o=Math.min(1,o+f/1.75);let h=o,_=1-(1-h)**1.7,M=l.clone().lerp(s,_);M.y+=Math.sin(Math.PI*_)*n.h*.34,Ys(t,M,[c*.8,c,.3],ue(1.5,d,_)),o>=1&&(De.catch(),i.done())}else o>=1?(p=Lc(p,0,1.4,f),Ys(t,s,[.35,c*.25,.2],d)):Ys(t,m(),[.5+r[1],c,.25+r[0]],1.5)},skip(){t.visible=!0,o=1,Ys(t,s,[.35,0,.2],d)}};var x,v},wind(i){let t=i.photo.h,e=760,n=Kn(8),s=new Float32Array(e*4),r=new Float32Array(e*4),a=new Float32Array(e*3),o=new Uint8Array(e),l=Float32Array.from({length:e},()=>(n()-.5)*6),c=ft(t.at),p=ft(t.r),g=ft(t.n),d=null,m=0,x=0,v=!1,f=0;for(let u=0;u<e;u++){let w=(n()-.5)*t.w*1.02,C=(n()-.5)*t.h*1.02,E=.5+n()*1.5;s.set([...c.clone().addScaledVector(p,w).add(ft([0,C,0])).addScaledVector(g,E).toArray(),1.5+n()*1.5],u*4),r.set([t.yaw+(n()-.5)*.9,(n()-.5)*.9,n()*6.28,n()],u*4),o[u]=1}let h=Gr(new fn(1,1),{at:[s,4],turn:[r,4]},!0),_=Ge(h,Ze(cd,hd,Ws),7);_.frustumCulled=!1,i.q.scene.add(_),i.extra.push(_);let M=h.attributes.at,y=h.attributes.turn;s.set(M.array);let b=(u,w,C,E,L)=>{for(let N=0;N<e;N++){let I=N*4,U=M.array[I]-c.x,G=M.array[I+2]-c.z,X=U*p.x+G*p.z,O=M.array[I+1]-c.y,q=Math.hypot(X-u,O-w),V=t.h*.19;if(q<V){let $=(1-q/V)*L,dt=C*$+(X-u)/V*5*$,Mt=E*$+(O-w)/V*5*$+3*$;a[N*3]+=p.x*dt+g.x*5*$,a[N*3+1]+=Mt,a[N*3+2]+=p.z*dt+g.z*5*$,$>.1&&o[N]&&(o[N]=0,m++)}}},S=(u,w)=>{let C=i.onPhoto(u);if(!C){d=null;return}let E=(C[0]-.5)*t.w,L=(.5-C[1])*t.h;if(d){let N=E-d[0],I=L-d[1],U=Math.hypot(N,I);U>.02&&(b(E,L,N*9,I*9,Math.min(1,U*1.4)),(f+=U)>4&&(f=0,De.leaves()))}d=[E,L]};return{hover:S,down(u){d=null,S(u)},drag:S,up(){d=null},self(u){x+=u;let w=Math.sin(x*2.6)*t.w*.5,C=ue(-.5,.55,Le(x/3.4))*t.h;b(w,C,Math.cos(x*2.6)*26,5,.75)},tick(u){let w=0;for(let C=0;C<e;C++){if(o[C]){if(!v)continue;o[C]=0,a[C*3]=p.x*9*(n()-.3),a[C*3+1]=4+6*n(),a[C*3+2]=p.z*9*(n()-.3)+g.z*5}let E=C*4;if(M.array[E+1]<-4)continue;w++;let L=Math.exp(-1.1*u);a[C*3]*=L,a[C*3+2]*=L,a[C*3+1]=a[C*3+1]*L-6.2*u;let N=Math.sin(Pt.uTime.value*3+C);M.array[E]+=(a[C*3]+N*.9)*u,M.array[E+1]+=a[C*3+1]*u,M.array[E+2]+=a[C*3+2]*u,y.array[E]+=l[C]*u,y.array[E+1]+=l[C]*.7*u}w&&(M.needsUpdate=y.needsUpdate=!0),!v&&m>e*.72&&(v=!0,De.leaves(),i.done())},skip(){_.visible=!1}}},turn(i){let t=i.photo.u.uRot.value,e=[.95,-1.5,2.2,-.8],n=["x","y","z","w"],s=[0,0,0,0],r=-1,a=0,o=0,l=()=>n.forEach((g,d)=>t[g]=e[d]);l();let c=g=>{let d=i.onPhoto(g,!0),m=i.photo.u.uBands.value,x=(d[0]-m.x)*m.z,v=-(d[1]-(1-m.y));return[Math.hypot(x,v)/.115,Math.atan2(v,x)]},p=g=>{e[g]=0,s[g]=1,De.click(g),s.every(Boolean)&&(l(),i.done())};return{down(g){let[d,m]=c(g);r=Math.min(3,Math.floor(d)),s[r]&&(r=[0,1,2,3].filter(v=>!s[v]).sort((v,f)=>Math.abs(v+.5-d)-Math.abs(f+.5-d))[0]??-1),a=m},drag(g){if(r<0)return;let d=c(g)[1],m=Pd(d-a);a=d,e[r]=Pd(e[r]+m),i.spin(m*14),Math.abs(e[r])<.045&&(p(r),r=-1),l()},up(){r>=0&&Math.abs(e[r])<.17&&p(r),r=-1,l()},self(g){let d=s.findIndex(x=>!x);if(d<0)return;let m=Math.sign(e[d])*g*1.7;Math.abs(e[d])<=Math.abs(m)+.01?p(d):(e[d]-=m,i.spin(-m*10)),l()},tick(g){o+=g},skip(){e.fill(0),l()}}},light(i){let t=i.photo.u.uLamp.value,e=i.photo.h,n=[.415,.735],s=[.72,.3],r=[.72,.3],a=0,o=0,l=0;t.set(...s,.2,0);let c=i.q.hero,p=ft(e.at).addScaledVector(ft(e.r),(n[0]-.5)*e.w).add(ft([0,(.5-n[1])*e.h,0])).addScaledVector(ft(e.n),1.6),g=d=>{let m=i.onPhoto(d,!0);r=[Le(m[0],-.1,1.1),Le(m[1],-.1,1.1)]};return c.visible=!0,{hover:g,down:g,drag:g,up(){},self(d){l+=d,r=l<1.6?[.25+.5*Math.sin(l*1.6)**2,.35]:n.slice()},tick(d){s=s.map((v,f)=>Lc(v,r[f],6,d));let m=Math.hypot(s[0]-n[0],s[1]-n[1]);o?(o=Math.min(1,o+d/2.2),i.beam(1-o)):(a=Le(a+(m<.085?d*1.5:-d)),a>=1&&(o=.001,De.catch(),i.done())),t.set(s[0],1-s[1],ue(.19,.6,o),Be(0,1,o));let x=Math.exp(-m*m/.012);Ys(c,p,[.4,Pt.uTime.value*1.3,.3],(.55+.35*Be(0,1,o))*Be(.05,.5,Math.max(x,o))),i.aim(ft(e.at).addScaledVector(ft(e.r),(s[0]-.5)*e.w).add(ft([0,(.5-s[1])*e.h,0])).addScaledVector(ft(e.n),1),ue(4.4,11,o))},skip(){t.w=1,i.beam(0),c.visible=!0,Ys(c,p,[.4,0,.3],.9)}}},give(i){let t=i.q.moving[0],e=t.matrix.clone(),n=ft(t.info.at),s=i.cam.position.clone(),r=ft([i.q.w.two[0],1.22,i.q.w.two[2]+.35]),a=!1,o=0,l=0,c=0,p=g=>{let d=Math.exp(ue(0,Math.log(9/n.distanceTo(s)),Be(0,.62,g))),m=s.clone().addScaledVector(n.clone().sub(s),d),x=Be(.5,1,g),v=m.lerp(r,x),f=Math.exp(ue(Math.log(d),Math.log(.0036),x));t.matrix.makeScale(f,f,f).premultiply(Id.makeRotationY(x*6.283*1.5)),t.matrix.setPosition(v),t.matrixWorld.copy(t.matrix)};return{down(){a=!0},drag(){},up(){a=!1},self(){a=!0},tick(g){if(l){i.dolly(r,g),t.matrix.multiply(Id.makeRotationY(g*.7)),t.matrixWorld.copy(t.matrix);return}o=Le(o+(a?g/3.6:-g/2.4)),a&&o>c&&(c+=.125,De.rise(c)),p(o),o>=1&&(l=1,De.give(),i.done())},skip(){p(1),l=1},undo(){t.matrix.copy(e),t.matrixWorld.copy(e)}}}};var Zt=i=>document.querySelector(i),Nc=i=>i*i*i*(i*(i*6-15)+10),Ui=(i,t,e,n)=>ue(i,t,1-Math.exp(-e*n)),Ke=document.body,Mi=Zt("#c"),vi=new URLSearchParams(location.search),Ud=matchMedia("(prefers-reduced-motion: reduce)").matches,Y={mode:"load",c:0,b:0,film:!1,scale:+(vi.get("scale")??1),fixed:vi.has("scale"),idle:0,t:0,stay:0,dusk:0,seen:new Set,fast:1,spin:0},Oi,gn,hi,yi,Je,Gc=null,se=null,Ve=null,un=new Map,Ld=0,Uc=[],Fi=null,Jo=0,Oc=0;var be=new qe(50,1,.3,2400);be.matrixAutoUpdate=!0;var ce={p:ft(),l:ft([0,0,-1]),f:50,sx:0,sy:0,d:30},$n={x:0,y:0,tx:0,ty:0,px:0,py:0},Cx=async(i,t)=>{let e=await fetch(i);if(!e.ok)throw Error(i);let n=await createImageBitmap(await e.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:t?"default":"none"}),s=new Ye(n);return s.flipY=!1,s.colorSpace=t?Xe:hn,s.minFilter=Nn,s.anisotropy=8,s.wrapS=s.wrapT=Rs,s.needsUpdate=!0,Oi.initTexture(s),s},Px=i=>Un[i].beats.filter(t=>t.photo).map(t=>t.photo);async function jo(i){let t=await gn.load(Cc[i]);return await Promise.all(Px(i).map(e=>{let n=un.get(e);return n||(n=new Zo(t.w.hang[e]),n.c=i,n.wait=n.load(Cx),un.set(e,n)),n.wait})),t}function Ix(i,t){for(let[e,n]of un)if(n.c===i){for(let s of n.o)t.scene.add(s);n.on=!0}else if(n.on||n.c<i-1){for(let s of n.o)s.parent?.remove(s);n.drop(),un.delete(e)}}var Js=()=>hi/yi>1.02;function Vc(i){let e=Math.tan(40*Math.PI/360),n=hi/yi,s=Js(),r=s?.755:.5,a=s?.6:.88,o=Math.max(i.h/(2*e*r),i.w/(2*e*n*a)),l=i.w/(2*e*o*n),c=s?Math.max(0,1-l-.1)*(i.side??(i.at[0]<-1?-1:1)):0,p=s?0:.3;return{p:ft(i.at).addScaledVector(ft(i.n),o),l:ft(i.at),f:40,sx:c,sy:p,d:o,w:l}}function Bi(i,t){let e=gn.rooms[Cc[i]].w,n=(i===7?e.last:e.cams)[t];return n.photo?{...Vc(e.hang[n.photo]),photo:n.photo}:Vr(n)}var Vr=i=>({p:ft(i.p),l:ft(i.l),f:Js()?i.f:Math.min(82,i.f*1.32),sx:0,sy:0,d:ft(i.p).distanceTo(ft(i.l)),open:i.open});function Bc(i,t,e=[],n){let s=[i,...e.map(Vr),t],r=s.length-1,a=d=>{let m=Math.min(r-1e-6,d*r),x=Math.floor(m),v=m-x,f=b=>s[Le(b,0,r)],h=(b,S,u,w)=>.5*(2*S+(u-b)*v+(2*b-5*S+4*u-w)*v*v+(3*S-b-3*u+w)*v**3),_=[f(x-1),f(x),f(x+1),f(x+2)],M=b=>ft([0,1,2].map(S=>h(..._.map(u=>u[b].getComponent(S))))),y=b=>h(..._.map(S=>S[b]));return{p:M("p"),l:M("l"),f:y("f"),sx:y("sx"),sy:y("sy"),d:Math.max(6,y("d"))}},o=160,l=[0],c=a(0),p=0;for(let d=1;d<=o;d++){let m=a(d/o);p+=c.p.distanceTo(m.p)+c.l.clone().sub(c.p).normalize().distanceTo(m.l.clone().sub(m.p).normalize())*26+.02,l.push(p),c=m}return{look:d=>{let m=d*p,x=1;for(;x<o&&l[x]<m;)x++;return a((x-1+(m-l[x-1])/(l[x]-l[x-1]))/o)},t:0,T:n??Le(p/13,3.4,8.5)*(Ud?.7:1),open:e.find(d=>d.open)?.open}}function us(i,t){let e=Zt("#tell");e.classList.remove("on"),clearTimeout(us.t),i&&(us.t=setTimeout(()=>{Lx(),Zt("#say").textContent=i,Zt("#hint").classList.toggle("on",!!t),Zt("#hint span").textContent=t??"",e.classList.add("on")},e.dataset.used?460:60),e.dataset.used=1)}function Lx(){let i=zi().photo,t=i&&Je.w.hang[i];Ke.classList.toggle("right",!!t&&t.at[0]<-1)}function Od(i,t){let e=Ke.style,n=s=>[1,3,5].map(r=>parseInt(s.slice(r,r+2),16)).join(",");e.setProperty("--text",t?"#ffeede":i.text),e.setProperty("--veil",n(t?"#0b0f26":i.veil)),document.querySelectorAll("#arcs path").forEach((s,r)=>s.classList.toggle("on",r<=Y.c)),Zt("#time").textContent=Y.c===7?"7:43":"7:42"}var zi=()=>Un[Y.c].beats[Y.b];async function Ko(i,t=0,e="iris"){Y.busy=!0;let n=await jo(i);e==="iris"&&Je&&(gn.keepLast(),Fi=0),Gc=null,se?.undo?.(),se=null;for(let r of Uc)r.parent?.remove(r);Uc=[],Je?.hero&&(Je.hero.visible=!1),Je=n,Y.c=i,Y.b=t,Ix(i,n),gn.enter(n),n.water&&(n.water.material.uniforms.uY.value=n.w.water.y,i===1&&t>2&&(n.water.material.uniforms.uY.value=0)),Y.dusk=i===7?.12:0,i===7&&gn.dusk(Y.dusk),De.hall(i);for(let r of n.moving)r.info.ring&&(r.matrix.identity().setPosition(...r.info.at),r.matrixWorld.copy(r.matrix));n.cone&&Bd(ft([0,6,-90]),7);for(let r of un.values())if(r.on){let a=Vc(r.h);r.u.uFrom.value.copy(a.p)}Od(n.w,i===7);let s=n.w;return Dx(),Y.busy=!1,s}function Dx(){let i=zi();if(i?.act&&!Y.seen.has(Y.c+"."+Y.b)){let t=un.get(i.photo);i.act==="tide"&&(t.u.uCover.value=0),i.act==="light"&&t.u.uLamp.value.set(.72,.7,.2,0)}for(let[t,e]of Un[Y.c].beats.entries())if(e.act&&t>Y.b){let n=un.get(e.photo);e.act==="tide"&&(n.u.uCover.value=0),e.act==="light"&&n.u.uLamp.value.set(.72,.7,.2,0),e.act==="turn"&&n.u.uRot.value.set(.95,-1.5,2.2,-.8)}}function zc(i,t){Ve=i,Ve.then=t,Y.mode="move",us(null),Ke.classList.remove("photo","doing","grab")}async function ds(i,t){if(Y.busy)return;if(Ke.classList.remove("title"),i===Y.c&&Je&&Y.mode!=="load"){let s=Je.w,r=t<Y.b;return se&&!se.over&&(se.self=null,se.skip?.()),Gc=se?.over?se:null,se=null,Y.b=t,zc(Bc(Fd(),Bi(i,t),r?[]:i===7?[]:s.via?.[t]),$o)}let e=i===Y.c+1,n=Je.w;Y.busy=!0,jo(i).then(()=>0),e&&Y.c!==7?zc(Bc(Fd(),Vr(n.exit),n.via?.exit,4.6),()=>Dd(i,t)):await Dd(i,t)}async function Dd(i,t){Y.busy=!1;let e=await Ko(i,t),n=t===0?Vr(i===7?e.lastStart:e.enter??{p:[0,12,70],l:[0,40,-250],f:56}):Bi(i,Math.max(0,t-1));hs(n),zc(Bc(n,Bi(i,t),t===0&&i<7?e.via?.[0]:void 0),$o)}function $o(){let i=zi(),t=Y.c+"."+Y.b;Y.mode="stay",Y.stay=0,Ve=null,Ke.classList.toggle("photo",!!i.photo),hs(Bi(Y.c,Y.b)),i.photo&&De.settle(),i.act&&!Y.seen.has(t)?(se=Dc[i.act](Nd(i)),se.name=i.act,us(i.say,i.hint),Ke.classList.add("doing","grab"),Zt("#on").textContent="Show me"):(i.act&&Dc[i.act](Nd(i)).skip(),us(Y.seen.has(t)&&i.after?i.after:i.say),Zt("#on").textContent=i.end?"Begin again":"Go on"),i.end&&(Y.setting=0);let e=Y.c+1;e<Un.length&&setTimeout(()=>jo(e).catch(()=>{}),1400)}var Nd=i=>{let t=0;return{q:Je,cam:be,W:hi,H:yi,wide:Js(),photo:un.get(i.photo),extra:Uc,onPhoto:Ox,aim:Bd,spin:e=>Y.spin+=e,beam(e){gn.beam.value=e},dolly(e,n){if(Y.mode!=="stay")return;let s=e.clone().add(ft([-.6,.35,Js()?5.2:9]));ce.p.lerp(s,1-Math.exp(-.8*n)),ce.l.lerp(e.clone().add(ft([Js()?-.8:0,Js()?.1:-1.2,0])),1-Math.exp(-1.1*n)),ce.f=Ui(ce.f,40,.8,n),ce.d=ce.p.distanceTo(ce.l)},done(){t||(t=1,se.over=!0,Y.seen.add(Y.c+"."+Y.b),Y.stay=0,Ke.classList.remove("doing","grab","held"),Zt("#on").textContent="Go on",us(i.after),i.act!=="give"&&De.settle())}}};function ki(){if(Y.mode==="title")return Hc();if(Y.mode==="move"){Y.fast=2.6;return}if(Y.mode!=="stay"||Y.busy)return;if(se&&!se.over){se.auto=!0;return}let i=Un[Y.c].beats.length;if(Y.b+1<i)return ds(Y.c,Y.b+1);if(Y.c+1<Un.length)return ds(Y.c+1,0);Nx()}function Qo(){if(!(Y.mode!=="stay"||Y.busy)){if(Y.b>0)return ds(Y.c,Y.b-1);Y.c>0&&ds(Y.c-1,Un[Y.c-1].beats.length-1)}}async function Nx(){Y.seen.clear(),await Ko(0,0),hs(Bi(0,0)),Y.mode="title",Ke.classList.add("title"),Ke.classList.remove("photo"),us(null),Y.idle=0,Y.film&&setTimeout(()=>Y.film&&Y.mode==="title"&&ki(),7e3/(Y.quick??1))}function Hc(){De.start(),Y.idle=0,ds(0,1)}function jn(i){Y.film=i,Ke.classList.toggle("film",i),Zt("#film").textContent=i?"Stop":"Watch it play",i&&(De.start(),Y.mode==="title"&&setTimeout(()=>Y.film&&Y.mode==="title"&&ki(),5200))}var Fd=()=>({p:ce.p.clone(),l:ce.l.clone(),f:ce.f,sx:ce.sx,sy:ce.sy,d:ce.d}),hs=i=>{ce.p.copy(i.p),ce.l.copy(i.l),ce.f=i.f,ce.sx=i.sx,ce.sy=i.sy,ce.d=i.d};function Fx(i){$n.x=Ui($n.x,$n.tx,3.2,i),$n.y=Ui($n.y,$n.ty,3.2,i);let t=Ud?0:1,e=Y.t,n=$n.x+t*Math.sin(e*.31)*.16,s=$n.y+t*Math.sin(e*.23+1)*.12,r=Math.min(1,40/ce.d),a=Math.tan(ce.f*Math.PI/360),o=hi/yi;be.fov=ce.f,be.aspect=o,be.position.copy(ce.p),be.up.set(0,1,0),be.lookAt(ce.l);let l=ft([1,0,0]).applyQuaternion(be.quaternion),c=ft([0,1,0]).applyQuaternion(be.quaternion),p=ce.d*.075*r,g=n*p,d=s*p*.55;be.position.addScaledVector(l,g).addScaledVector(c,d),Je?.water&&(be.position.y=Math.max(be.position.y,Je.water.material.uniforms.uY.value+.8)),be.updateMatrixWorld(),be.updateProjectionMatrix();let m=be.projectionMatrix.elements;return m[8]=-(ce.sx+g/(ce.d*a*o)),m[9]=-(ce.sy+d/(ce.d*a)),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),Math.hypot(g,d)/p}var Ux=i=>ft([i.x/hi*2-1,1-i.y/yi*2,0]).unproject(be).sub(be.position).normalize();function Ox(i,t){let e=un.get(zi().photo)?.h;if(!e)return null;let n=Ux(i),s=ft(e.n),r=ft(e.at).sub(be.position).dot(s)/n.dot(s),a=be.position.clone().addScaledVector(n,r).sub(ft(e.at)),o=a.dot(ft(e.r))/e.w+.5,l=.5-a.y/e.h;return t||o>-.1&&o<1.1&&l>-.1&&l<1.1?[o,l]:null}function Bd(i,t){let e=Je.cone,n=ft([0,47,-60]),s=i.clone().sub(n),r=s.length(),a=new ie().makeBasis(...(()=>{let o=s.clone().multiplyScalar(-1/r),l=ft([1,0,0]).cross(o).normalize(),c=l.clone().cross(o);return[l.multiplyScalar(t),o.multiplyScalar(r),c.multiplyScalar(t)]})());a.setPosition(n),e.matrix.copy(a),e.matrixWorld.copy(a)}function zd(i){requestAnimationFrame(zd);let t=Math.min(.1,(i-Ld)/1e3||.016);if(Ld=i,!Je||Y.off||document.hidden)return;let e=Math.min(.05,t);if(Y.t+=e,Pt.uTime.value=Y.t,Y.idle+=e,Ve){Ve.t=Math.min(1,Ve.t+e*Y.fast*(Y.quick??1)/Ve.T);let l=Ve.look(Nc(Ve.t));hs(l);let c=un.get(Ve.open??Ve.opening);if(Ve.open&&(un.get(Ve.open).u.uOpen.value=Be(.02,.42,Ve.t)*.75),Ve.t>=1){let p=Ve.then;Ve=null,Y.fast=1,p?.()}}Y.mode==="stay"&&(Y.stay+=e*(Y.quick??1),se&&(se.auto||Y.film&&Y.stay>4.2)&&(se.over||se.self?.(e)),Y.film&&Y.stay>(se&&!se.over?60:zi().photo?6.2:5)&&ki()),se?.tick(e),Gc?.tick(e),Y.spin*=Math.exp(-1.6*e);for(let l of Je.moving){let c=l.info;c.ring||(l.turn+=(c.v+Y.spin*.25*Math.sign(c.v))*e,l.matrix.makeRotationAxis(ft(c.ax),l.turn),l.matrix.setPosition(...c.at),l.matrixWorld.copy(l.matrix))}if(Y.c===7&&!Y.busy){let l=zi().end&&Y.mode==="stay"?1:.12;Y.dusk=l===1?Math.min(1,Y.dusk+e/9):Ui(Y.dusk,l,1,e),gn.dusk(Nc(Y.dusk))}let n=zi(),s=n?.photo,r=Y.mode==="stay",a=un.get(s);gn.focus=Ui(gn.focus,r&&s?1:0,3,e),Fi!==null&&(Fi=Math.min(1,Fi+e/1.5),gn.iris=Fi>=1?1:Nc(Fi)*.999,Fi>=1&&(Fi=null));let o=Fx(e);for(let l of un.values())l.on&&(l.u.uShow.value=Ui(l.u.uShow.value,1,2,e),l.u.uClear.value=Ui(l.u.uClear.value,l===a?1:0,1.6,e),l.u.uAtEye.value=l===a&&r?1-Be(.02,.09,o):0,l.o[1].visible=l.u.uAtEye.value<.999);gn.draw(be),Oc++,!Y.fixed&&Oc>30&&(Jo=Ui(Jo,t>.0205?1:0,.8,t),Jo>.5&&Y.scale>.62&&(Y.scale=Math.max(.62,Y.scale*.9),Jo=0,kc())),Y.mode==="title"&&Y.idle>100&&vi.get("idle")!=="off"&&!Y.film&&jn(!0)}function kc(){hi=innerWidth,yi=innerHeight;let i=Math.min(devicePixelRatio,hi<800?2:1.5)*Y.scale;Oi.setPixelRatio(1),Oi.setSize(Math.round(hi*i),Math.round(yi*i),!1),gn.size(Math.round(hi*i),Math.round(yi*i))}var Ks=i=>({x:i.clientX,y:i.clientY}),On=null;Mi.addEventListener("pointerdown",i=>{if(Y.film)return jn(!1);De.start(),Y.idle=0,On={...Ks(i),moved:0},Mi.setPointerCapture(i.pointerId),Y.mode==="stay"&&se&&!se.over&&(Ke.classList.add("held"),On.act=se,se.down(Ks(i)))});addEventListener("pointermove",i=>{Y.idle=0;let t=Ks(i);if(Y.film&&i.isTrusted&&i.pointerType==="mouse"){Y.nudge=(Y.nudge??0)+Math.abs(i.movementX)+Math.abs(i.movementY),Y.nudge>260&&(Y.nudge=0,jn(!1));return}(i.pointerType==="mouse"||On)&&($n.tx=t.x/hi*2-1,$n.ty=1-t.y/yi*2),Y.mode==="stay"&&se&&!se.over&&i.target===Mi&&(On?se.drag(t):se.hover?.(t)),On&&(On.moved=Math.max(On.moved,Math.hypot(t.x-On.x,t.y-On.y)))});var kd=i=>{if(!On)return;let t=Ks(i),e=On;if(On=null,Ke.classList.remove("held"),e.act)return e.act.up(t);if(!(Y.mode==="stay"&&se&&!se.over)&&i.type==="pointerup"&&i.target===Mi){let n=e.y-t.y;e.moved<8||n>50?ki():n<-50&&Qo()}};Mi.addEventListener("pointerup",kd);Mi.addEventListener("pointercancel",kd);var Zs=0,Fc=0;Mi.addEventListener("wheel",i=>{if(Y.idle=0,Y.film)return jn(!1);let t=performance.now();t-Fc<700||(Zs=Math.abs(i.deltaY)>1?Zs+i.deltaY:0,Zs>40?(Zs=0,Fc=t,ki()):Zs<-40&&(Zs=0,Fc=t,Qo()))},{passive:!0});addEventListener("keydown",i=>{if(Y.idle=0,i.key==="Escape"){if(Zt("#close").classList.contains("on"))return Gd();if(Zt("#index").classList.contains("on"))return Zc(!1);if(Y.film)return jn(!1)}i.target.closest?.("button")&&(i.key===" "||i.key==="Enter")||Zt("#index").classList.contains("on")||Zt("#close").classList.contains("on")||i.repeat||([" ","Enter","ArrowRight","ArrowDown","ArrowUp","w","W","PageDown"].includes(i.key)?(i.preventDefault(),Y.film&&jn(!1),ki()):["ArrowLeft","s","S","PageUp"].includes(i.key)&&Qo())});Zt("#enter").onclick=Hc;Zt("#play").onclick=()=>{De.start(),jn(!0),Hc()};Zt("#on").onclick=ki;Zt("#film").onclick=()=>jn(!Y.film);Zt("#mute").onclick=i=>{let t=!De.muted;De.mute(t),i.target.textContent=t?"Sound off":"Sound on",i.target.setAttribute("aria-pressed",!t)};var ae={s:1,x:0,y:0,p:new Map},Sn=Zt("#pic"),Wc=()=>Math.min(innerWidth/Sn.naturalWidth,innerHeight/Sn.naturalHeight),Xc=()=>{let i=Sn.naturalWidth*ae.s,t=Sn.naturalHeight*ae.s,e=(n,s,r)=>s<=r?(r-s)/2:Le(n,r-s,0);ae.x=e(ae.x,i,innerWidth),ae.y=e(ae.y,t,innerHeight),Sn.style.transform=`translate(${ae.x}px,${ae.y}px) scale(${ae.s})`},qc=(i,t,e)=>{let n=Le(ae.s*i,Wc(),1/devicePixelRatio*2);ae.x=t-(t-ae.x)*n/ae.s,ae.y=e-(e-ae.y)*n/ae.s,ae.s=n,Xc()};async function Yc(i){Y.off=!0,Sn.alt=`Photograph ${i}`,Sn.src=`full/${i}.jpg`,Zt("#close").classList.add("on"),await Sn.decode().catch(()=>{}),ae.s=Wc(),ae.x=ae.y=0,Xc(),Zt("#shut").focus({preventScroll:!0})}function Gd(){Zt("#close").classList.remove("on"),Y.off=Zt("#index").classList.contains("on")}Zt("#near").onclick=()=>Yc(zi().photo);Zt("#shut").onclick=Gd;Sn.onpointerdown=i=>{Sn.setPointerCapture(i.pointerId),ae.p.set(i.pointerId,Ks(i)),ae.m=0};Sn.onpointermove=i=>{let t=ae.p.get(i.pointerId);if(!t)return;let e=Ks(i),n=[...ae.p.values()].find(s=>s!==t);n&&qc(Math.hypot(e.x-n.x,e.y-n.y)/Math.max(1,Math.hypot(t.x-n.x,t.y-n.y)),(e.x+n.x)/2,(e.y+n.y)/2),ae.x+=(e.x-t.x)/(n?2:1),ae.y+=(e.y-t.y)/(n?2:1),ae.m+=Math.hypot(e.x-t.x,e.y-t.y),ae.p.set(i.pointerId,e),Xc()};Sn.onpointerup=Sn.onpointercancel=i=>{ae.p.delete(i.pointerId),ae.m<6&&i.type==="pointerup"&&qc(ae.s>Wc()*1.05?.001:1/devicePixelRatio/ae.s,i.clientX,i.clientY)};Zt("#close").addEventListener("wheel",i=>qc(Math.exp(-i.deltaY*.0016),i.clientX,i.clientY),{passive:!0});function Zc(i){Zt("#index").classList.toggle("on",i),Ke.classList.toggle("open",i),Zt("#clock").setAttribute("aria-expanded",i),Y.off=i}Zt("#clock").onclick=()=>{jn(!1),Zc(!Zt("#index").classList.contains("on"))};function Vd(i){Un.forEach((t,e)=>{let n=document.createElement("section"),s=document.createElement("h2"),r=document.createElement("div");s.textContent=t.name,n.append(s,r),t.beats.forEach((a,o)=>{if(!a.photo)return;let l=document.createElement("button"),c=new Image,p=document.createElement("span");c.src=`thumb/${a.photo}.jpg`,c.loading="lazy",c.width=kr[a.photo].w,c.height=kr[a.photo].h,c.alt=`Photograph ${a.photo}`,p.textContent=a.say+(i&&a.after?" "+a.after:""),l.append(c,p),l.onclick=()=>{if(i)return Yc(a.photo);Zc(!1),!(Y.mode==="move"||Y.busy)&&ds(e,o)},r.append(l)}),Zt("#grid").append(n)}),Zt("#arcs").innerHTML=Un.map((t,e)=>{let s=e/8*6.2832+.05,r=(e+1)/8*6.2832-.1/2,a=o=>(50+45*Math.cos(o)).toFixed(2)+" "+(50+45*Math.sin(o)).toFixed(2);return`<path d="M${a(s)}A45 45 0 0 1 ${a(r)}"/>`}).join(""),Zt("#first").textContent=Un[0].beats[0].say}async function Bx(){let i=r=>new Promise((a,o)=>{let l=new Image;l.onload=()=>a(l),l.onerror=()=>o(Error(r)),l.src=r});if(Vd(vi.has("plain")),vi.has("plain"))throw Error("plain");Oi=new ko({canvas:Mi,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),Oi.autoClear=!1,Oi.outputColorSpace=$i,Oi.info.autoReset=!0,Mi.addEventListener("webglcontextlost",r=>{r.preventDefault(),location.reload()});let t=Object.keys(Pc),e=Object.fromEntries(await Promise.all(t.map(async r=>[r,await i(`fig/${r}.webp`)])));await document.fonts.ready,gn=new Yo(Oi,e),kc(),addEventListener("resize",()=>{if(kc(),Je){for(let r of un.values())r.on&&r.u.uFrom.value.copy(Vc(r.h).p);(Y.mode==="stay"||Y.mode==="title")&&hs(Bi(Y.c,Y.b))}});let n=Le(+(vi.get("room")??0),0,7),s=+(vi.get("beat")??0);await Ko(n,s,null),hs(Bi(n,s)),vi.has("room")?(Ke.classList.remove("title"),$o()):(Y.mode="title",Od(Je.w)),window.__s={S:Y,E:gn,C:ce,cam:be,U:Pt,photos:un,go:ds,next:ki,prev:Qo,start:Ko,set:hs,spot:Bi,free:Vr,film:jn,mouse:$n,act:()=>se,q:()=>Je,path:()=>Ve,frames:()=>Oc,arrive:$o},requestAnimationFrame(zd),setTimeout(()=>Ke.classList.add("ready"),120),vi.has("film")&&jn(!0),n<7&&setTimeout(()=>jo(n+1).catch(()=>{}),2500)}Bx().catch(i=>{i.message!=="plain"&&console.error(i),Ke.classList.remove("title"),Ke.classList.add("ready"),Zt("#grid").children.length||Vd(!0),Zt("#plain").hidden=!1,Zt("#index").classList.add("on"),Zt("#clock").style.display="none",document.querySelectorAll("#grid button").forEach(t=>{let e=+t.querySelector("img").alt.split(" ")[1];t.onclick=()=>Yc(e)})});
/*! For license information please see app.js.LEGAL.txt */
