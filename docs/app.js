var _h=0,bl=1,vh=2;var ar=1,yh=2,As=3,wi=0,Je=1,nn=2,qi=0,Es=1,wl=2,Tl=3,Al=4,Mh=5;var Yi=100,Sh=101,bh=102,wh=103,Th=104,Ah=200,Eh=201,Rh=202,Ch=203,El=204,Rl=205,Ih=206,Ph=207,Lh=208,Dh=209,Nh=210,Fh=211,Uh=212,Oh=213,Bh=214,ha=0,ua=1,da=2,gs=3,fa=4,pa=5,ma=6,ga=7,Cl=0,zh=1,kh=2,wn=0,Il=1,Pl=2,Ll=3,Dl=4,Nl=5,Fl=6,Ul=7;var Ol=300,oi=301,Ti=302,or=303,lr=304,xs=1e3,Wn=1001,xa=1002,me=1003,ka=1004;var Bl=1005;var Te=1006,Vh=1007;var un=1008;var dn=1009,zl=1010,kl=1011,Rs=1012,Va=1013,fn=1014,Tn=1015,pn=1016,Ga=1017,Ha=1018,Zi=1020,cr=35902,Vl=35899,Gl=1021,hr=1022,mn=1023,qn=1026,$n=1027,ur=1028,Wa=1029,Ai=1030,Xa=1031;var qa=1033,dr=33776,fr=33777,pr=33778,mr=33779,Ya=35840,Za=35841,Ja=35842,$a=35843,Ka=36196,ja=37492,Qa=37496,to=37488,eo=37489,gr=37490,no=37491,io=37808,so=37809,ro=37810,ao=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,xo=37821,_o=36492,vo=36494,yo=36495,Mo=36283,So=36284,xr=36285,bo=36286;var Xs=2300,_a=2301,la=2302,ml=2303,gl=2400,xl=2401,_l=2402;var Gh=3200;var Hl=0,Hh=1,zn="",Xe="srgb",Vi="srgb-linear",qs="linear",te="srgb";var ca=7680;var Wh=519,Xh=512,qh=513,Yh=514,_r=515,Zh=516,Jh=517,Wl=518,Xl=519,$h=35044;var ql="300 es",bn=2e3,Ys=2001;function dd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fd.Float16Array=Float16Array);function pd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kh(){let n=Zs("canvas");return n.style.display="block",n}var Wc={},_s=null;function Yl(...n){let t="THREE."+n.shift();_s?_s("log",t,...n):console.log(t,...n)}function jh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Dt(...n){n=jh(n);let t="THREE."+n.shift();if(_s)_s("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Rt(...n){n=jh(n);let t="THREE."+n.shift();if(_s)_s("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xn(...n){let t=n.join(" ");t in Wc||(Wc[t]=!0,Dt(...n))}function Qh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tu={[ha]:ha,[da]:ma,[fa]:fa,[gs]:pa,[ua]:ua,[ma]:da,[ga]:ga,[pa]:gs},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,va=180/Math.PI;function vr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function md(n,t){return(n%t+t)%t}function Yo(n,t,e){return(1-e)*n+e*t}function wo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function xd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ql=class Ql{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ql.prototype.isVector2=!0;var Nt=Ql,Zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],x=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==x||h!==p){let f=l*u+c*x+h*p+d*y;f<0&&(u=-u,x=-x,p=-p,y=-y,f=-f);let m=1-o;if(f<.9995){let M=Math.acos(f),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+x*o,h=h*m+p*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+x*o,h=h*m+p*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],x=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*x-c*u,t[e+1]=l*p+h*u+c*d-o*x,t[e+2]=c*p+h*x+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),x=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*x*p,this._y=c*x*d-u*h*p,this._z=c*h*p+u*x*d,this._w=c*h*d-u*x*p;break;case"YXZ":this._x=u*h*d+c*x*p,this._y=c*x*d-u*h*p,this._z=c*h*p-u*x*d,this._w=c*h*d+u*x*p;break;case"ZXY":this._x=u*h*d-c*x*p,this._y=c*x*d+u*h*p,this._z=c*h*p+u*x*d,this._w=c*h*d-u*x*p;break;case"ZYX":this._x=u*h*d-c*x*p,this._y=c*x*d+u*h*p,this._z=c*h*p-u*x*d,this._w=c*h*d+u*x*p;break;case"YZX":this._x=u*h*d+c*x*p,this._y=c*x*d+u*h*p,this._z=c*h*p-u*x*d,this._w=c*h*d-u*x*p;break;case"XZY":this._x=u*h*d-c*x*p,this._y=c*x*d-u*h*p,this._z=c*h*p+u*x*d,this._w=c*h*d+u*x*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>d){let x=2*Math.sqrt(1+i-o-d);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>d){let x=2*Math.sqrt(1+o-i-d);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+d-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tc=class tc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tc.prototype.isVector3=!0;var U=tc,Zo=new U,Xc=new Zn,ec=class ec{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],x=i[5],p=i[8],y=s[0],f=s[3],m=s[6],M=s[1],E=s[4],T=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*y+o*M+l*A,r[3]=a*f+o*E+l*b,r[6]=a*m+o*T+l*g,r[1]=c*y+h*M+d*A,r[4]=c*f+h*E+d*b,r[7]=c*m+h*T+d*g,r[2]=u*y+x*M+p*A,r[5]=u*f+x*E+p*b,r[8]=u*m+x*T+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,x=c*r-a*l,p=e*d+i*u+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=x*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ec.prototype.isMatrix3=!0;var Ft=ec,Jo=new Ft,qc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let n={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vi]:{primaries:t,whitePoint:i,transfer:qs,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:te,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var Zt=_d();function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ns,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ns===void 0&&(ns=Zs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ai(e[i]/255)*255):e[i]=ai(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vd=0,vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var yd=0,Ko=new U,Pe=class n extends Yn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=Te,a=un,o=mn,l=dn,c=n.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=vr(),this.name="",this.source=new vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Ol;Pe.DEFAULT_ANISOTROPY=1;var nc=class nc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],x=l[5],p=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+f)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,T=(x+1)/2,A=(m+1)/2,b=(h+u)/4,g=(d+y)/4,S=(p+f)/4;return E>T&&E>A?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=g/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((f-p)*(f-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(f-p)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nc.prototype.isVector4=!0;var Xt=nc,Ma=class extends Yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Pe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Ma{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Js=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var za=class za{constructor(t,e,i,s,r,a,o,l,c,h,d,u,x,p,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,x,p,y,f)}set(t,e,i,s,r,a,o,l,c,h,d,u,x,p,y,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=x,m[7]=p,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new za().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,x=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=x+p*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=p+x*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,x=l*d,p=c*h,y=c*d;e[0]=u+y*o,e[4]=p*o-x,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=x*o-p,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,x=l*d,p=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=p+x*o,e[1]=x+p*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,x=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-x,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=x*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,x=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=p*d+x,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=x*d+p,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,x=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=x*d-p,e[2]=p*d-x,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,Sd)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),fi.crossVectors(i,on),fi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),fi.crossVectors(i,on)),fi.normalize(),Fr.crossVectors(on,fi),s[0]=fi.x,s[4]=Fr.x,s[8]=on.x,s[1]=fi.y,s[5]=Fr.y,s[9]=on.y,s[2]=fi.z,s[6]=Fr.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],x=i[13],p=i[2],y=i[6],f=i[10],m=i[14],M=i[3],E=i[7],T=i[11],A=i[15],b=s[0],g=s[4],S=s[8],D=s[12],C=s[1],N=s[5],G=s[9],L=s[13],V=s[2],q=s[6],X=s[10],k=s[14],j=s[3],W=s[7],Q=s[11],dt=s[15];return r[0]=a*b+o*C+l*V+c*j,r[4]=a*g+o*N+l*q+c*W,r[8]=a*S+o*G+l*X+c*Q,r[12]=a*D+o*L+l*k+c*dt,r[1]=h*b+d*C+u*V+x*j,r[5]=h*g+d*N+u*q+x*W,r[9]=h*S+d*G+u*X+x*Q,r[13]=h*D+d*L+u*k+x*dt,r[2]=p*b+y*C+f*V+m*j,r[6]=p*g+y*N+f*q+m*W,r[10]=p*S+y*G+f*X+m*Q,r[14]=p*D+y*L+f*k+m*dt,r[3]=M*b+E*C+T*V+A*j,r[7]=M*g+E*N+T*q+A*W,r[11]=M*S+E*G+T*X+A*Q,r[15]=M*D+E*L+T*k+A*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],x=t[14],p=t[3],y=t[7],f=t[11],m=t[15],M=l*x-c*u,E=o*x-c*d,T=o*u-l*d,A=a*x-c*h,b=a*u-l*h,g=a*d-o*h;return e*(y*M-f*E+m*T)-i*(p*M-f*A+m*b)+s*(p*E-y*A+m*g)-r*(p*T-y*b+f*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],x=t[11],p=t[12],y=t[13],f=t[14],m=t[15],M=e*o-i*a,E=e*l-s*a,T=e*c-r*a,A=i*l-s*o,b=i*c-r*o,g=s*c-r*l,S=h*y-d*p,D=h*f-u*p,C=h*m-x*p,N=d*f-u*y,G=d*m-x*y,L=u*m-x*f,V=M*L-E*G+T*N+A*C-b*D+g*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return t[0]=(o*L-l*G+c*N)*q,t[1]=(s*G-i*L-r*N)*q,t[2]=(y*g-f*b+m*A)*q,t[3]=(u*b-d*g-x*A)*q,t[4]=(l*C-a*L-c*D)*q,t[5]=(e*L-s*C+r*D)*q,t[6]=(f*T-p*g-m*E)*q,t[7]=(h*g-u*T+x*E)*q,t[8]=(a*G-o*C+c*S)*q,t[9]=(i*C-e*G-r*S)*q,t[10]=(p*b-y*T+m*M)*q,t[11]=(d*T-h*b-x*M)*q,t[12]=(o*D-a*N-l*S)*q,t[13]=(e*N-i*D+s*S)*q,t[14]=(y*E-p*A-f*M)*q,t[15]=(h*A-d*E+u*M)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,x=r*h,p=r*d,y=a*h,f=a*d,m=o*d,M=l*c,E=l*h,T=l*d,A=i.x,b=i.y,g=i.z;return s[0]=(1-(y+m))*A,s[1]=(x+T)*A,s[2]=(p-E)*A,s[3]=0,s[4]=(x-T)*b,s[5]=(1-(u+m))*b,s[6]=(f+M)*b,s[7]=0,s[8]=(p+E)*g,s[9]=(f-M)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,h=1/o,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),x=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===bn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ys)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),x=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===bn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ys)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};za.prototype.isMatrix4=!0;var se=za,is=new U,Ln=new se,Md=new U(0,0,0),Sd=new U(1,1,1),fi=new U,Fr=new U,on=new U,Zc=new se,Jc=new Zn,xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,$c=new U,ss=new Zn,ti=new se,Ur=new U,Vs=new U,wd=new U,Td=new Zn,Kc=new U(1,0,0),jc=new U(0,1,0),Qc=new U(0,0,1),th={type:"added"},Ad={type:"removed"},rs={type:"childadded",child:null},jo={type:"childremoved",child:null},Qo=!0,tl=!0,On=class n extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new xi,i=new Zn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Ft}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=tl,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Vs,Ur,this.up):ti.lookAt(Ur,Vs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ti),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),rs.child=t,this.dispatchEvent(rs),rs.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),x=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),x.length>0&&(i.animations=x),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl=t}};On.DEFAULT_UP=new U(0,1,0);var ri=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),x=.02,p=.005;c.inputState.pinching&&u>x+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=x-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function el(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=md(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=el(a,r,t+1/3),this.g=el(a,r,t),this.b=el(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=eu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Zt.workingToColorSpace(We.copy(this),t),Math.round(Jt(We.r*255,0,255))*65536+Math.round(Jt(We.g*255,0,255))*256+Math.round(Jt(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){Zt.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Ui),Dn.s===0&&(Dn.h=Ui.h),Ui.s===0&&(Ui.h=Dn.h);let i=Yo(Dn.h,Ui.h,e),s=Yo(Dn.s,Ui.s,e),r=Yo(Dn.l,Ui.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new $t;$t.NAMES=eu;var _i=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new U,ei=new U,nl=new U,ni=new U,as=new U,os=new U,eh=new U,il=new U,sl=new U,rl=new U,al=new Xt,ol=new Xt,ll=new Xt,$s=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ei.subVectors(i,e),nl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(ei),l=Nn.dot(nl),c=ei.dot(ei),h=ei.dot(nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,x=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-x-p,p,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,i),ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ei.subVectors(t,e),Nn.cross(ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Nn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,i),os.subVectors(r,i),il.subVectors(t,i);let l=as.dot(il),c=os.dot(il);if(l<=0&&c<=0)return e.copy(i);sl.subVectors(t,s);let h=as.dot(sl),d=os.dot(sl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(as,a);rl.subVectors(t,r);let x=as.dot(rl),p=os.dot(rl);if(p>=0&&x<=p)return e.copy(r);let y=x*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(os,o);let f=h*p-x*d;if(f<=0&&d-h>=0&&x-p>=0)return eh.subVectors(r,s),o=(d-h)/(d-h+(x-p)),e.copy(s).addScaledVector(eh,o);let m=1/(f+y+u);return a=y*m,o=u*m,e.copy(i).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gs),Br.subVectors(this.max,Gs),ls.subVectors(t.a,Gs),cs.subVectors(t.b,Gs),hs.subVectors(t.c,Gs),!cl(Rd,ls,cs,hs,Br)))return!1;pi.subVectors(cs,ls),mi.subVectors(hs,cs),Oi.subVectors(ls,hs);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Oi.z,Oi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Oi.z,0,-Oi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Oi.y,Oi.x,0];return cl(e,ls,cs,hs,Br)?(zr.crossVectors(pi,mi),e=[zr.x,zr.y,zr.z],cl(e,ls,cs,hs,Br)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,Or=new Jn,ls=new U,cs=new U,hs=new U,pi=new U,mi=new U,Oi=new U,Gs=new U,Br=new U,zr=new U,Bi=new U,Rd=[1,0,0,0,1,0,0,0,1];function cl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bi.fromArray(n,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Me=new U,kr=new Nt,Cd=0,cn=class extends Yn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$h,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xd(t,this.array)}};var Ks=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var js=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Id=new Jn,Hs=new U,hl=new U,Gi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Id.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(hl)),this.expandByPoint(Hs.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pd=0,Sn=new se,ul=new On,us=new U,ln=new Jn,Ws=new Jn,Gn=new U,Vr=new U,Gr=new U,tn=class n extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?js:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,ln.min),Gr.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Vr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Vr.addVectors(ln.min,Ws.min),Gr.addVectors(ln.max,Ws.max),ln.expandByPoint(Vr),ln.expandByPoint(Gr)):(ln.expandByPoint(Ws.min),ln.expandByPoint(Ws.max))}ln.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Gn.add(us)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new U,l[D]=new U;let h=new U,d=new U,u=new U,x=new Nt,p=new Nt,y=new Nt,f=new U,m=new U;function M(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,N),x.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),d.sub(h),u.sub(h),p.sub(x),y.sub(x);let G=1/(p.x*y.y-y.x*p.y);isFinite(G)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(G),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(G),o[D].add(f),o[C].add(f),o[N].add(f),l[D].add(m),l[C].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,C=E.length;D<C;++D){let N=E[D],G=N.start,L=N.count;for(let V=G,q=Math.min(t.count,G+L);V<q;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let T=new U,A=new U,b=new U,g=new U;function S(D){b.fromBufferAttribute(s,D),g.copy(b);let C=o[D];T.copy(C),T.sub(b.multiplyScalar(b.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),A.crossVectors(g,C);let G=A.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,G)}for(let D=0,C=i.count;D<C;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,x=i.count;u<x;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,x=t.count;u<x;u+=3){let p=t.getX(u+0),y=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,x=e.count;u<x;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),x=0,p=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[x++]}return new cn(u,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],x=t(u,i);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,x=d.length;u<x;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new U,Ld=new U,Dd=new Ft,Un=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dl.subVectors(i,e).cross(Ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Dd.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Nd=0,vi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Rl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Un().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new U,fl=new U,Hr=new U,Wr=new U,Ss=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Wr.dot(this.direction),l=-Wr.dot(Hr),c=Wr.lengthSq(),h=Math.abs(1-a*a),d,u,x,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,x=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),x=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),x=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),x=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),x=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),x=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),x=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fl).addScaledVector(Hr,u),x}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,x=t.z-a.z,p=e.x-a.x,y=e.y-a.y,f=e.z-a.z,m=i.x-a.x,M=i.y-a.y,E=i.z-a.z,T=Math.abs(l),A=Math.abs(c),b=Math.abs(h),g,S,D,C,N,G,L,V,q,X,k,j;if(T>=A&&T>=b?(D=l,G=d,q=p,j=m,l>=0?(g=c,S=h,C=u,N=x,L=y,V=f,X=M,k=E):(g=h,S=c,C=x,N=u,L=f,V=y,X=E,k=M)):A>=b?(D=c,G=u,q=y,j=M,c>=0?(g=h,S=l,C=x,N=d,L=f,V=p,X=E,k=m):(g=l,S=h,C=d,N=x,L=p,V=f,X=m,k=E)):(D=h,G=x,q=f,j=E,h>=0?(g=l,S=c,C=d,N=u,L=p,V=y,X=m,k=M):(g=c,S=l,C=u,N=d,L=y,V=p,X=M,k=m)),D===0)return null;let W=g/D,Q=S/D,dt=1/D,vt=C-W*G,Ht=N-Q*G,$=L-W*q,ft=V-Q*q,Mt=X-W*j,Et=k-Q*j,xt=Mt*ft-Et*$,Bt=vt*Et-Ht*Mt,ve=$*Ht-ft*vt;if(s){if(xt<0||Bt<0||ve<0)return null}else if((xt<0||Bt<0||ve<0)&&(xt>0||Bt>0||ve>0))return null;let Ct=xt+Bt+ve;if(Ct===0)return null;let ee=dt*(xt*G+Bt*q+ve*j);return(Ct>0?ee<0:ee>0)?null:this.at(ee/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nh=new se,zi=new Ss,Xr=new Gi,ih=new U,qr=new U,Yr=new U,Zr=new U,sh=new U,rh=new U,ah=new U,Jr=new Nt,$r=new Nt,Kr=new Nt,pl=new Xt,jr=new Xt,oh=new U,Qr=new U,ze=class extends On{constructor(t=new tn,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){jr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(pl.fromBufferAttribute(a[c],e),o?jr.addScaledVector(pl,d):jr.addScaledVector(pl.sub(i),d))}i.add(jr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Xr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Xr,ih)===null||zi.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(nh),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let f=u[p],m=a[f.materialIndex],M=Math.max(f.start,x.start),E=Math.min(o.count,Math.min(f.start+f.count,x.start+x.count));for(let T=M,A=E;T<A;T+=3){let b=o.getX(T),g=o.getX(T+1),S=o.getX(T+2);s=ta(this,m,t,i,c,h,d,b,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let f=p,m=y;f<m;f+=3){let M=o.getX(f),E=o.getX(f+1),T=o.getX(f+2);s=ta(this,a,t,i,c,h,d,M,E,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let f=u[p],m=a[f.materialIndex],M=Math.max(f.start,x.start),E=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let T=M,A=E;T<A;T+=3){let b=T,g=T+1,S=T+2;s=ta(this,m,t,i,c,h,d,b,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let f=p,m=y;f<m;f+=3){let M=f,E=f+1,T=f+2;s=ta(this,a,t,i,c,h,d,M,E,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Fd(n,t,e,i,s,r,a,o){let l;if(t.side===Je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===wi,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qr);return c<e.near||c>e.far?null:{distance:c,point:Qr.clone(),object:n}}function ta(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,qr),n.getVertexAttribute("position",l,Yr),n.getVertexAttribute("position",c,Zr);let h=Fd(n,t,e,i,qr,Yr,Zr,oh);if(h){let d=new U;$s.getBarycoord(oh,qr,Yr,Zr,d),s&&(n.getVertexAttribute("uv",o,Jr),n.getVertexAttribute("uv",l,$r),n.getVertexAttribute("uv",c,Kr),h.uv=new Nt().addScaledVector(Jr,d.x).addScaledVector($r,d.y).addScaledVector(Kr,d.z)),r&&(n.getVertexAttribute("uv1",o,Jr),n.getVertexAttribute("uv1",l,$r),n.getVertexAttribute("uv1",c,Kr),h.uv1=new Nt().addScaledVector(Jr,d.x).addScaledVector($r,d.y).addScaledVector(Kr,d.z)),a&&(n.getVertexAttribute("normal",o,sh),n.getVertexAttribute("normal",l,rh),n.getVertexAttribute("normal",c,ah),h.normal=new U().addScaledVector(sh,d.x).addScaledVector(rh,d.y).addScaledVector(ah,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};$s.getNormal(qr,Yr,Zr,u.normal),h.face=u,h.barycoord=d}return h}var Hi=class extends Pe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=me,h=me,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=new Gi,Ud=new Nt(.5,.5),ea=new U,Wi=class{constructor(t=new Un,e=new Un,i=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],x=r[7],p=r[8],y=r[9],f=r[10],m=r[11],M=r[12],E=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,x-h,m-p,A-M).normalize(),s[1].setComponents(c+a,x+h,m+p,A+M).normalize(),s[2].setComponents(c+o,x+d,m+y,A+E).normalize(),s[3].setComponents(c-o,x-d,m-y,A-E).normalize(),i)s[4].setComponents(l,u,f,T).normalize(),s[5].setComponents(c-l,x-u,m-f,A-T).normalize();else if(s[4].setComponents(c-l,x-u,m-f,A-T).normalize(),e===bn)s[5].setComponents(c+l,x+u,m+f,A+T).normalize();else if(e===Ys)s[5].setComponents(l,u,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);let e=Ud.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lh=new se,ba=class n{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wi),i[s].setFromProjectionMatrix(lh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var wa=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ch=new se,vl=new Ss,na=new Gi,ia=new U,Qs=class extends On{constructor(t=new tn,e=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;ch.copy(s).invert(),vl.copy(t.ray).applyMatrix4(ch);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let p=u,y=x;p<y;p++){let f=c.getX(p);ia.fromBufferAttribute(d,f),hh(ia,f,l,s,t,e,this)}}else{let u=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let p=u,y=x;p<y;p++)ia.fromBufferAttribute(d,p),hh(ia,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hh(n,t,e,i,s,r,a){let o=vl.distanceSqToPoint(n);if(o<e){let l=new U;vl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var tr=class extends Pe{constructor(t=[],e=oi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xi=class extends Pe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends Pe{constructor(t,e,i=fn,s,r,a,o=me,l=me,c,h=qn,d=1){if(h!==qn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},er=class extends Bn{constructor(t,e=fn,i=oi,s,r,a=me,o=me,l,c=qn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nr=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ws=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,x=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function p(y,f,m,M,E,T,A,b,g,S,D){let C=T/g,N=A/S,G=T/2,L=A/2,V=b/2,q=g+1,X=S+1,k=0,j=0,W=new U;for(let Q=0;Q<X;Q++){let dt=Q*N-L;for(let vt=0;vt<q;vt++){let Ht=vt*C-G;W[y]=Ht*M,W[f]=dt*E,W[m]=V,c.push(W.x,W.y,W.z),W[y]=0,W[f]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),d.push(vt/g),d.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let dt=0;dt<g;dt++){let vt=u+dt+q*Q,Ht=u+dt+q*(Q+1),$=u+(dt+1)+q*(Q+1),ft=u+(dt+1)+q*Q;l.push(vt,Ht,ft),l.push(Ht,$,ft),j+=6}o.addGroup(x,j,D),x+=j,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var en=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,x=[],p=[],y=[],f=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let T=E*d-r;p.push(T,-M,0),y.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,T=M+c*(m+1),A=M+1+c*(m+1),b=M+1+c*m;x.push(E,T,b),x.push(T,A,b)}this.setIndex(x),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ji(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(uh(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=Ji(n[e]);for(let s in i)t[s]=i[s]}return t}function uh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Od(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var nu={clone:Ji,merge:qe},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ta=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Aa=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var yi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ra=class extends yi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:r=t,o=2*e-i;break;case _l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:a=t,l=2*i-e;break;case _l:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,x=this._weightNext,p=(i-e)/(s-e),y=p*p,f=y*p,m=-u*f+2*u*y-u*p,M=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*p+1,E=(-1-x)*f+(1.5+x)*y+.5*p,T=x*f-x*y;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+M*a[c+A]+E*a[l+A]+T*a[d+A];return r}},Ca=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ia=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends yi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),y=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*p;return r}let u=o*2,x=t-1;for(let p=0;p!==o;++p){let y=a[c+p],f=a[l+p],m=x*u+p*2,M=d[m],E=d[m+1],T=t*u+p*2,A=h[T],b=h[T+1],g=Vd(i,e,M,A,s);r[p]=iu(g,y,E,b,f)}return r}};function iu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function kd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Vd(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=iu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=kd(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),sa(t.settings)&&(i.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case ml:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;sa(this.settings)&&(dh(this.settings.inTangents,t),dh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;sa(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&pd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,x=d+i;for(let p=0;p!==i;++p){let y=e[d+p];if(y!==e[u+p]||y!==e[x+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let x=0;x!==i;++x)e[u+x]=e[d+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function fh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=_a;var Mi=class extends hn{constructor(t,e,i){super(t,e,i)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Xs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="color";var Da=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}};Da.prototype.ValueTypeName="number";var Na=class extends yi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ir=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends hn{constructor(t,e,i){super(t,e,i)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Xs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends hn{constructor(t,e,i,s){super(t,e,i,s)}};Fa.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let x=c[d],p=c[d+1];if(x.global&&(x.lastIndex=0),x.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},su=new Ua,Oa=class{constructor(t){this.manager=t!==void 0?t:su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=new U,aa=new Zn,Hn=new U,sr=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,aa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ra,aa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new U,ph=new Nt,mh=new Nt,Ze=class extends sr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,ph,mh),e.subVectors(mh,ph)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bi=class extends sr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fs=-90,ps=1,Ts=class extends On{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new Ze(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new Ze(fs,ps,t,e);a.layers=this.layers,this.add(a);let o=new Ze(fs,ps,t,e);o.layers=this.layers,this.add(o);let l=new Ze(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new Ze(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,x),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ba=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $l="\\[\\]\\.:\\/",Gd=new RegExp("["+$l+"]","g"),Kl="[^"+$l+"]",Hd="[^"+$l.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Xd=/(WCOD+)?/.source.replace("WCOD",Hd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Zd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Jd=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],yl=class{constructor(t,e,i){let s=i||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gd,"")}static parseTrackName(t){let e=Zd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(i)||oa.includes(e.objectIndex)||oa.includes(s)||oa.includes(r)){Rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=yl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ex=new Float32Array(1);var gh=new se,rr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Rt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(t,e=!0,i=[]){return Ml(t,this,i,e),i.sort(xh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ml(t[s],this,i,e);return i.sort(xh),i}};function xh(n,t){return n.distance-t.distance}function Ml(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ml(r[a],t,e,!0)}}var ic=class ic{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ic.prototype.isMatrix2=!0;var Sl=ic;function jl(n,t,e,i){let s=$d(i);switch(e){case Gl:return n*t;case ur:return n*t/s.components*s.byteLength;case Wa:return n*t/s.components*s.byteLength;case Ai:return n*t*2/s.components*s.byteLength;case Xa:return n*t*2/s.components*s.byteLength;case hr:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case qa:return n*t*4/s.components*s.byteLength;case dr:case fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:case $a:return Math.max(n,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(n,8)*Math.max(t,8)/2;case Ka:case ja:case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case gr:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case co:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case go:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _o:case vo:case yo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mo:case So:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xr:case bo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $d(n){switch(n){case dn:case zl:return{byteLength:1,components:1};case Rs:case kl:case pn:return{byteLength:2,components:1};case Ga:case Ha:return{byteLength:2,components:4};case fn:case Va:case Tn:return{byteLength:4,components:1};case cr:case Vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Au(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jd(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let x=0;for(let p=1;p<u.length;p++){let y=u[x],f=u[p];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++x,u[x]=f)}u.length=x+1;for(let p=0,y=u.length;p<y;p++){let f=u[p];n.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lf=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,pf=`#ifdef USE_BUMPMAP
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xf=`#ifdef USE_ANISOTROPY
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Kf=`uniform sampler2D dfgLUT;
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
}`,jf=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cp=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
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
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform float backgroundBlurriness;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,bm=`#define STANDARD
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define TOON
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
}`,Am=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Qd,alphahash_pars_fragment:tf,alphamap_fragment:ef,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:af,aomap_pars_fragment:of,batching_pars_vertex:lf,batching_vertex:cf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:xf,clipping_planes_vertex:_f,color_fragment:vf,color_pars_fragment:yf,color_pars_vertex:Mf,color_vertex:Sf,common:bf,defaultnormal_vertex:wf,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:Ef,emissivemap_pars_fragment:Rf,colorspace_fragment:Cf,colorspace_pars_fragment:If,envmap_fragment:Pf,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Df,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:Xf,envmap_vertex:Ff,fog_vertex:Uf,fog_pars_vertex:Of,fog_fragment:Bf,fog_pars_fragment:zf,gradientmap_pars_fragment:kf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Hf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:Yf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:$f,lights_physical_pars_fragment:Kf,lights_fragment_begin:jf,lights_fragment_maps:Qf,lights_fragment_end:tp,lightprobes_pars_fragment:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:xp,normal_fragment_maps:_p,normal_pars_fragment:vp,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Ep,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Ip,dithering_fragment:Pp,dithering_pars_fragment:Lp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Up,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:kp,skinning_vertex:Vp,skinnormal_vertex:Gp,specularmap_fragment:Hp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:$p,uv_vertex:Kp,worldpos_vertex:jp,background_vert:Qp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:am,distance_vert:om,distance_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:xm,meshmatcap_frag:_m,meshnormal_vert:vm,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:wm,meshtoon_vert:Tm,meshtoon_frag:Am,points_vert:Em,points_frag:Rm,shadow_vert:Cm,shadow_frag:Im,sprite_vert:Pm,sprite_frag:Lm},Sr=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:qi});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===un&&(e.minFilter=Te),new Ts(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Eo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new ze(new ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===oi||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=au(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ru(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ro(n,t,e){return new Sr(n,{minFilter:un,generateMipmaps:t,type:pn,colorSpace:Vi,depthBuffer:e})}function Is(n,t,e){return new De({name:n,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Je,blending:qi,depthTest:!1,depthWrite:!1})}function ru(n){return Is(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function au(n){return Is(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dm=256,ou=256,Nm=512,ac=class{constructor(t){this._cubeMapGenerator=new Eo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wo(6/r),16),Dm),o=Math.min(2*a,ou),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ro(a,!1,!1),i.texture.minFilter=Te);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===oi||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wo(s),ou),Nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fm(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},jn={basic:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([gt.points,gt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([gt.common,gt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([gt.sprite,gt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:qe([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:qe([gt.lights,gt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};jn.physical={uniforms:qe([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var To={r:0,b:0,g:0},Um=new se,Eu=new Ft;Eu.set(-1,0,0,0,1,0,0,0,1);function Om(n,t,e,i,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,x=new WeakMap,p=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let g=b.mapping;(g===oi||g===Ti||g===or||g===lr)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(A):b=t.get(b)}return b}function f(A){let b=A.background,g=x.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},x.set(A,g));let S=A.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==S){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new ac(n)),g.renderTarget=p.fromTexture(b,S,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function m(A){let b=!1,g=y(A);g===null?E(a,o):g&&g.isColor&&(E(g,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,b){let g=y(b);g&&g.isCubeTexture?(c===void 0&&(c=new ze(new ws(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Ji(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Eu),c.material.toneMapped=Zt.getTransfer(g.colorSpace)!==te,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ze(new en(2,2),new De({name:"BackgroundMaterial",uniforms:Ji(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(g.colorSpace)!==te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,b){A.getRGB(To,Jl(n)),e.buffers.color.setClear(To.r,To.g,To.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:m,addToRenderList:M,dispose:T}}function Bm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,G,L,V,q){let X=!1,k=d(N,V,L,G);r!==k&&(r=k,c(r.object)),X=x(N,V,L,q),X&&p(N,V,L,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,T(N,G,L,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,G,L,V){let q=V.wireframe===!0,X=i[G.id];X===void 0&&(X={},i[G.id]=X);let k=N.isInstancedMesh===!0?N.id:0,j=X[k];j===void 0&&(j={},X[k]=j);let W=j[L.id];W===void 0&&(W={},j[L.id]=W);let Q=W[q];return Q===void 0&&(Q=u(l()),W[q]=Q),Q}function u(N){let G=[],L=[],V=[];for(let q=0;q<e;q++)G[q]=0,L[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:L,attributeDivisors:V,object:N,attributes:{},index:null}}function x(N,G,L,V){let q=r.attributes,X=G.attributes,k=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let dt=q[W],vt=X[W];if(vt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),dt===void 0||dt.attribute!==vt||vt&&dt.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==V}function p(N,G,L,V){let q={},X=G.attributes,k=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let dt=X[W];dt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(dt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(dt=N.instanceColor));let vt={};vt.attribute=dt,dt&&dt.data&&(vt.data=dt.data),q[W]=vt,k++}r.attributes=q,r.attributesNum=k,r.index=V}function y(){let N=r.newAttributes;for(let G=0,L=N.length;G<L;G++)N[G]=0}function f(N){m(N,0)}function m(N,G){let L=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;L[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),q[N]!==G&&(n.vertexAttribDivisor(N,G),q[N]=G)}function M(){let N=r.newAttributes,G=r.enabledAttributes;for(let L=0,V=G.length;L<V;L++)G[L]!==N[L]&&(n.disableVertexAttribArray(L),G[L]=0)}function E(N,G,L,V,q,X,k){k===!0?n.vertexAttribIPointer(N,G,L,q,X):n.vertexAttribPointer(N,G,L,V,q,X)}function T(N,G,L,V){y();let q=V.attributes,X=L.getAttributes(),k=G.defaultAttributeValues;for(let j in X){let W=X[j];if(W.location>=0){let Q=q[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let dt=Q.normalized,vt=Q.itemSize,Ht=t.get(Q);if(Ht===void 0)continue;let $=Ht.buffer,ft=Ht.type,Mt=Ht.bytesPerElement,Et=ft===n.INT||ft===n.UNSIGNED_INT||Q.gpuType===Va;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Bt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ve=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ct=0;Ct<W.locationSize;Ct++)m(W.location+Ct,xt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)f(W.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ct=0;Ct<W.locationSize;Ct++)E(W.location+Ct,vt/W.locationSize,ft,dt,Bt*Mt,(ve+vt/W.locationSize*Ct)*Mt,Et)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<W.locationSize;xt++)f(W.location+xt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let xt=0;xt<W.locationSize;xt++)E(W.location+xt,vt/W.locationSize,ft,dt,vt*Mt,vt/W.locationSize*xt*Mt,Et)}}else if(k!==void 0){let dt=k[j];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(W.location,dt);break;case 3:n.vertexAttrib3fv(W.location,dt);break;case 4:n.vertexAttrib4fv(W.location,dt);break;default:n.vertexAttrib1fv(W.location,dt)}}}}M()}function A(){D();for(let N in i){let G=i[N];for(let L in G){let V=G[L];for(let q in V){let X=V[q];for(let k in X)h(X[k].object),delete X[k];delete V[q]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let L in G){let V=G[L];for(let q in V){let X=V[q];for(let k in X)h(X[k].object),delete X[k];delete V[q]}}delete i[N.id]}function g(N){for(let G in i){let L=i[G];for(let V in L){let q=L[V];if(q[N.id]===void 0)continue;let X=q[N.id];for(let k in X)h(X[k].object),delete X[k];delete q[N.id]}}}function S(N){for(let G in i){let L=i[G],V=N.isInstancedMesh===!0?N.id:0,q=L[V];if(q!==void 0){for(let X in q){let k=q[X];for(let j in k)h(k[j].object),delete k[j];delete q[X]}delete L[V],Object.keys(L).length===0&&delete i[G]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function zm(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let x=0;x<h;x++)u+=c[x];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function km(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==mn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==dn&&g!==Tn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:A,samples:b}}function Vm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Un,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let x=d.length!==0||u||i!==0||s;return s=u,i=d.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,x){let p=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let M=r?0:i,E=M*4,T=m.clippingState||null;l.value=T,T=h(p,u,E,x);for(let A=0;A!==E;++A)T[A]=e[A];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,x,p){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,p!==!0||f===null){let m=x+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,T=x;E!==y;++E,T+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var lu=256,Gm=3,Hm=20,Ru=256,Cu=16,Wm=3,Xm=new U,qm=new $t,Co=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,x=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(qm));let f=new Ts(i,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=x,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lu,wo(t))}_fromTexture(t,e){t.mapping===oi||t.mapping===Ti?this._setSize(t.image.length===0?lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ro(t,!1,!1),i=Math.log2(t)-Gm;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ro(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=Zm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ru*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jm());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ym(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ru}u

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
	`)}function Zm(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cu}},`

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
	`)}function Jm(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hm}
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
	`)}function $m(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,x=!1){return u==null?null:x?a(u):r(u)}function r(u){if(u&&u.isTexture){let x=u.mapping;if(x===or||x===lr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Sr(p.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,p=x===or||x===lr,y=x===oi||x===Ti;if(p||y){let f=e.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Co(n)),f=p?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let M=u.image;return p&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Co(n)),f=p?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,x){return x===or?u.mapping=oi:x===lr&&(u.mapping=Ti),u}function l(u){let x=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&x++;return x===p}function c(u){let x=u.target;x.removeEventListener("dispose",c);let p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function h(u){let x=u.target;x.removeEventListener("dispose",h);let p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Km(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xn("WebGLRenderer: "+i+" extension not supported."),s}}}function jm(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let f in y)t.update(y[f],n.ARRAY_BUFFER)}function d(p){let y=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let M=y!==null?y.count:f.count-1,E=f.count>=65535?js:Ks,T=new E(Math.ceil(M/3)*6,1),A=T.array;if(y!==null){let g=y.array;m=y.version;for(let S=0,D=0;S<M;S+=3){let C=g[S+0],N=g[S+1],G=g[S+2];A[D++]=C,A[D++]=N,A[D++]=N,A[D++]=G,A[D++]=G,A[D++]=C}}else{m=f.version;for(let g=0,S=0;g<M;g+=3){let D=g+0,C=g+1,N=g+2;A[S++]=D,A[S++]=C,A[S++]=C,A[S++]=N,A[S++]=N,A[S++]=D}}T.version=m;let b=r.get(p);b&&t.remove(b),r.set(p,T)}function u(p){let y=r.get(p);if(y){let f=p.index;f!==null&&y.version<f.version&&d(p)}else d(p);return r.get(p)}function x(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:x}}function Qm(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,x){x!==0&&(n.drawElementsInstanced(i,u,r,d*a,x),e.update(u,i,x))}function h(d,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,x);let y=0;for(let f=0;f<x;f++)y+=u[f];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function e0(n,t,e){let i=new WeakMap,s=new Xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let x=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;x===!0&&(E=1),p===!0&&(E=2),y===!0&&(E=3);let T=o.attributes.position.count*E,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*A*4*d),g=new Js(b,T,A,d);g.type=Tn,g.needsUpdate=!0;let S=E*4;for(let C=0;C<d;C++){let N=f[C],G=m[C],L=M[C],V=T*A*4*C;for(let q=0;q<N.count;q++){let X=q*S;x===!0&&(s.fromBufferAttribute(N,q),b[V+X+0]=s.x,b[V+X+1]=s.y,b[V+X+2]=s.z,b[V+X+3]=0),p===!0&&(s.fromBufferAttribute(G,q),b[V+X+4]=s.x,b[V+X+5]=s.y,b[V+X+6]=s.z,b[V+X+7]=0),y===!0&&(s.fromBufferAttribute(L,q),b[V+X+8]=s.x,b[V+X+9]=s.y,b[V+X+10]=s.z,b[V+X+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Nt(T,A)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let x=0;for(let y=0;y<c.length;y++)x+=c[y];let p=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function n0(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i0={[Il]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Dl]:"ACES_FILMIC_TONE_MAPPING",[Fl]:"AGX_TONE_MAPPING",[Ul]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function s0(n,t,e,i,s,r){let a=new Le(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tn;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let d=new Ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(h,d),x=new bi(-1,1,1,-1,0,1),p=null,y=null,f=!1,m,M=null,E=[],T=!1,A=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let S=0;S<E.length;S++){let D=E[S];D.setSize&&D.setSize(b,g)}},this.setEffects=function(b){E=b,T=E.length>0&&E[0].isRenderPass===!0;let g=a.width,S=a.height;E.length>0&&o===null&&(o=new Le(g,S,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new Le(g,S,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Bn(g,S),r===!0&&(c.format=$n,c.type=Zi)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(g,S),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,g){if(f||b.toneMapping===wn&&E.length===0)return!1;if(M=g,g!==null){let S=g.width,D=g.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return T===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=wn,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=m,f=!0;let g=performance.now(),S=(g-A)/1e3;A=g;let D=a,C=o;for(let N=0;N<E.length;N++){let G=E[N];G.enabled!==!1&&(G.render(b,C,D,S),G.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,d.defines={},Zt.getTransfer(p)===te&&(d.defines.SRGB_TRANSFER="");let N=i0[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(u,x),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Iu=new Pe,Pu=new Bn(1,1),Lu=new er(1),Du=new Js,Nu=new Sa,Fu=new tr,cu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cu[s];if(r===void 0&&(r=new Float32Array(s),cu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Po(n,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function o0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function c0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,i))return;fu.set(i),n.uniformMatrix2fv(this.addr,!1,fu),Ee(e,i)}}function h0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,i))return;du.set(i),n.uniformMatrix3fv(this.addr,!1,du),Ee(e,i)}}function u0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,i))return;uu.set(i),n.uniformMatrix4fv(this.addr,!1,uu),Ee(e,i)}}function d0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function f0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function p0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function m0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function g0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function Lo(n){return n.version===0&&(n.compareFunction=Xl,n.needsUpdate=!0),n}function y0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lo(Pu):r=Iu,e.setTexture2D(t||r,s)}function M0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nu,s)}function S0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lo(Lu):r=Fu,e.setTextureCube(t||r,s)}function b0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Du,s)}function w0(n){switch(n){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}function T0(n,t){n.uniform1fv(this.addr,t)}function A0(n,t){let e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function E0(n,t){let e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function R0(n,t){let e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function C0(n,t){let e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function I0(n,t){let e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P0(n,t){let e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L0(n,t){n.uniform1iv(this.addr,t)}function D0(n,t){n.uniform2iv(this.addr,t)}function N0(n,t){n.uniform3iv(this.addr,t)}function F0(n,t){n.uniform4iv(this.addr,t)}function U0(n,t){n.uniform1uiv(this.addr,t)}function O0(n,t){n.uniform2uiv(this.addr,t)}function B0(n,t){n.uniform3uiv(this.addr,t)}function z0(n,t){n.uniform4uiv(this.addr,t)}function k0(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lo(Pu):a=Iu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function V0(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nu,r[a])}function G0(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lo(Lu):a=Fu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H0(n,t,e){let i=this.cache,s=t.length,r=Po(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Du,r[a])}function W0(n){switch(n){case 5126:return T0;case 35664:return A0;case 35665:return E0;case 35666:return R0;case 35674:return C0;case 35675:return I0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return U0;case 36294:return O0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return H0}}var oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}},lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sc=/(\w+)(\])?(\[|\.)?/g;function pu(n,t){n.seq.push(t),n.map[t.id]=t}function X0(n,t,e){let i=n.name,s=i.length;for(sc.lastIndex=0;;){let r=sc.exec(i),a=sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pu(e,c===void 0?new oc(o,n,t):new lc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new cc(o),pu(e,d)),e=d}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function mu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var q0=37297,Y0=0;function Z0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var gu=new Ft;function J0(n){Zt._getMatrix(gu,Zt.workingColorSpace,n);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case qs:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z0(n.getShaderSource(t),o)}else return r}function $0(n,t){let e=J0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K0={[Il]:"Linear",[Pl]:"Reinhard",[Ll]:"Cineon",[Dl]:"ACESFilmic",[Fl]:"AgX",[Ul]:"Neutral",[Nl]:"Custom"};function j0(n,t){let e=K0[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new U;function Q0(){Zt.getLuminanceCoefficients(Ao);let n=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function eg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ng(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Mr(n){return n!==""}function _u(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(ig,sg)}function sg(n,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(n){return n.replace(rg,ag)}function ag(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var og={[ar]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function lg(n){return og[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cg={[Ti]:"ENVMAP_MODE_REFRACTION"};function hg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ug={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function dg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ug[n.combine]||"ENVMAP_BLENDING_NONE"}function fg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hg(e),d=dg(e),u=tg(e),x=eg(r),p=s.createProgram(),y,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Mr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Mr).join(`
`),f.length>0&&(f+=`
`)):(y=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),f=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==wn?j0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),Q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),a=hc(a),a=_u(a,e),a=vu(a,e),o=hc(o),o=_u(o,e),o=vu(o,e),a=yu(a),o=yu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=m+y+a,E=m+f+o,T=mu(s,s.VERTEX_SHADER,M),A=mu(s,s.FRAGMENT_SHADER,E);s.attachShader(p,T),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(A)||"",V=N.trim(),q=G.trim(),X=L.trim(),k=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,A);else{let W=xu(s,T,"vertex"),Q=xu(s,A,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+W+`
`+Q)}else V!==""?Dt("WebGLProgram: Program Info Log:",V):(q===""||X==="")&&(j=!1);j&&(C.diagnostics={runnable:k,programLog:V,vertexShader:{log:q,prefix:y},fragmentShader:{log:X,prefix:f}})}s.deleteShader(T),s.deleteShader(A),g=new Cs(s,p),S=ng(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,q0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=A,this}var pg=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dc(t),e.set(t,i)),i}},dc=class{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}};function mg(n){return n===Ai||n===gr||n===xr}function gg(n,t,e,i,s,r){let a=new ys,o=new uc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,D,C,N,G){let L=C.fog,V=N.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||q,X),j=u[g.type],W=i.precision;g.precision!==null&&(W=i.getMaxPrecision(g.precision),W!==g.precision&&Dt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=Q!==void 0?Q.length:0,vt=0;V.morphAttributes.position!==void 0&&(vt=1),V.morphAttributes.normal!==void 0&&(vt=2),V.morphAttributes.color!==void 0&&(vt=3);let Ht,$,ft,Mt;if(j){let mt=jn[j];Ht=mt.vertexShader,$=mt.fragmentShader}else{Ht=g.vertexShader,$=g.fragmentShader;let mt=o.getVertexShaderStage(g),kt=o.getFragmentShaderStage(g);o.update(g,mt,kt),ft=mt.id,Mt=kt.id}let Et=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Bt=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,Ct=!!g.map,ee=!!g.matcap,he=!!k,qt=he&&k.isPMREMTexture===!0,Oe=!!g.aoMap,ge=!!g.lightMap,_n=!!g.bumpMap&&g.wireframe===!1,ue=!!g.normalMap,Cn=!!g.displacementMap,Be=!!g.emissiveMap,an=!!g.metalnessMap,vn=!!g.roughnessMap,yn=g.anisotropy>0,P=g.clearcoat>0,Mn=g.diffuseRoughness>0,de=g.dispersion>0,fe=g.retroreflectivity>0,ot=g.iridescence>0,be=g.sheen>0,It=g.transmission>0,Ut=yn&&!!g.anisotropyMap,w=P&&!!g.clearcoatMap,_=P&&!!g.clearcoatNormalMap,O=P&&!!g.clearcoatRoughnessMap,tt=Mn&&!!g.diffuseRoughnessMap,K=ot&&!!g.iridescenceMap,rt=ot&&!!g.iridescenceThicknessMap,lt=be&&!!g.sheenColorMap,Z=be&&!!g.sheenRoughnessMap,J=!!g.specularMap,at=!!g.specularColorMap,yt=!!g.specularIntensityMap,R=It&&!!g.transmissionMap,Y=It&&!!g.thicknessMap,et=!!g.gradientMap,it=!!g.alphaMap,ut=g.alphaTest>0,pt=!!g.alphaHash,Pt=!!g.extensions,nt=wn;g.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(nt=n.toneMapping);let zt=qt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Tt={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:$,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:Mt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&N.instanceColor!==null,instancingMorph:Bt&&N.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ct,matcap:ee,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:qt,envMapMaxLod:qt?zt.length-1:null,envMapSize:qt?zt[0].width:null,aoMap:Oe,lightMap:ge,bumpMap:_n,normalMap:ue,displacementMap:Cn,emissiveMap:Be,normalMapObjectSpace:ue&&g.normalMapType===Hh,normalMapTangentSpace:ue&&g.normalMapType===Hl,packedNormalMap:ue&&g.normalMapType===Hl&&mg(g.normalMap.format),metalnessMap:an,roughnessMap:vn,anisotropy:yn,anisotropyMap:Ut,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:Mn,diffuseRoughnessMap:tt,dispersion:de,retroreflection:fe,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:be,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:at,specularIntensityMap:yt,transmission:It,transmissionMap:R,thicknessMap:Y,gradientMap:et,opaque:g.transparent===!1&&g.blending===Es&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:pt,combine:g.combine,mapUv:Ct&&x(g.map.channel),aoMapUv:Oe&&x(g.aoMap.channel),lightMapUv:ge&&x(g.lightMap.channel),bumpMapUv:_n&&x(g.bumpMap.channel),normalMapUv:ue&&x(g.normalMap.channel),displacementMapUv:Cn&&x(g.displacementMap.channel),emissiveMapUv:Be&&x(g.emissiveMap.channel),metalnessMapUv:an&&x(g.metalnessMap.channel),roughnessMapUv:vn&&x(g.roughnessMap.channel),anisotropyMapUv:Ut&&x(g.anisotropyMap.channel),clearcoatMapUv:w&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&x(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&x(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(g.sheenRoughnessMap.channel),specularMapUv:J&&x(g.specularMap.channel),specularColorMapUv:at&&x(g.specularColorMap.channel),specularIntensityMapUv:yt&&x(g.specularIntensityMap.channel),transmissionMapUv:R&&x(g.transmissionMap.channel),thicknessMapUv:Y&&x(g.thicknessMap.channel),alphaMapUv:it&&x(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||yn),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ct||it),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&ue===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ct&&g.map.isVideoTexture===!0&&Zt.getTransfer(g.map.colorSpace)===te,decodeVideoTextureEmissive:Be&&g.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(g.emissiveMap.colorSpace)===te,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===nn,flipSided:g.side===Je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Pt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&g.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)S.push(D),S.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(f(S,g),m(S,g)),S.push(g.customProgramCacheKey),S.join()}function f(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=u[g.type],D;if(S){let C=jn[S];D=nu.clone(C.uniforms)}else D=g.uniforms;return D}function E(g,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new fg(n,S,g,s),c.push(D),h.set(S,D)),D}function T(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:b}}function xg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _g(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Su(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function o(u,x,p,y,f,m){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:x,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},n[t]=M):(M.id=u.id,M.object=u,M.geometry=x,M.material=p,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=f,M.group=m),t++,M}function l(u,x,p,y,f,m,M){M.reversedDepth===!0&&(f=-f);let E=o(u,x,p,y,f,m);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,x,p,y,f,m){let M=o(u,x,p,y,f,m);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,x){e.length>1&&e.sort(u||_g),i.length>1&&i.sort(x||Su),s.length>1&&s.sort(x||Su)}function d(){for(let u=t,x=n.length;u<x;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new bu,n.set(i,[a])):s>=r.length?(a=new bu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function yg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function Mg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Sg=0;function bg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wg(n){let t=new yg,e=Mg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new se,a=new se;function o(c){let h=0,d=0,u=0,x=0,p=0,y=0,f=0,m=0,M=0,E=0,T=0,A=0,b=0,g=0,S=0,D=0;c.sort(bg);for(let N=0,G=c.length;N<G;N++){let L=c[N],V=L.color,q=L.intensity,X=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ai?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*q,d+=V.g*q,u+=V.b*q;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=k;let dt=W.getViewportCount();for(let vt=0;vt<dt;vt++)i.sunShadowMatrix[y+vt]=W.getMatrix(vt),i.sunShadowCascade[y+vt]=W._cascadeData[vt];y+=dt,p++}i.sun[x]=j,x++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=L.shadow.matrix,A++}i.directional[f]=j,f++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(V).multiplyScalar(q),j.distance=X,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[M]=j;let W=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[M]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=k,g++}M++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(V).multiplyScalar(q),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=j,E++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=j,m++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(q),j.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[T]=j,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==x||C.directionalLength!==f||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==E||C.hemiLength!==T||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==S)&&(i.sun.length=x,i.directional.length=f,i.spot.length=M,i.rectArea.length=E,i.point.length=m,i.hemi.length=T,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,C.sunLength=x,C.directionalLength=f,C.pointLength=m,C.spotLength=M,C.rectAreaLength=E,C.hemiLength=T,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=S,i.version=Sg++)}function l(c,h){let d=0,u=0,x=0,p=0,y=0,f=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let T=c[M];if(T.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(T.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=i.point[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(m),x++}else if(T.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function wu(n){let t=new wg(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wu(n),t.set(s,[o])):r>=a.length?(o=new wu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`,Rg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Cg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Tu=new se,yr=new U,rc=new U;function Ig(n,t,e){let i=new Wi,s=new Nt,r=new Nt,a=new Xt,o=new Aa,l=new Ea,c={},h=e.maxTextureSize,d={[wi]:Je,[Je]:wi,[nn]:nn},u=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Ag,fragmentShader:Eg}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let p=new tn;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let m=this.type;this.render=function(b,g,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===yh&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(qi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let L=m!==this.type;L&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=b.length;V<q;V++){let X=b[V],k=X.shadow;if(k===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===As){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Le(s.x,s.y,{format:Ai,type:pn,minFilter:Te,magFilter:Te,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new Bn(s.x,s.y,Tn),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=me,k.map.depthTexture.magFilter=me}else X.isPointLight?(k.map=new Sr(s.x),k.map.depthTexture=new er(s.x,fn)):(k.map=new Le(s.x,s.y),k.map.depthTexture=new Bn(s.x,s.y,fn)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=qn,this.type===ar?(k.map.depthTexture.compareFunction=W?Wl:_r,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=me,k.map.depthTexture.magFilter=me);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,S);let dt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let vt=0;vt<Q;vt++){let Ht=k.getCamera(vt);if(X.isPointLight){let $=k.camera,ft=k.matrix,Mt=X.distance||$.far;Mt!==$.far&&($.far=Mt,$.updateProjectionMatrix()),yr.setFromMatrixPosition(X.matrixWorld),$.position.copy(yr),rc.copy($.position),rc.add(Rg[vt]),$.up.copy(Cg[vt]),$.lookAt(rc),$.updateMatrixWorld(),ft.makeTranslation(-yr.x,-yr.y,-yr.z),Tu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Tu,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(k.map),n.clear());let $=k.getViewport(vt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),G.viewport(a)}i=k.getFrustum(vt),T(g,S,Ht,X,dt,this.type)}k.isPointLightShadow!==!0&&this.type===As&&M(k,S),k.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(D,C,N)};function M(b,g){let S=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null?b.mapPass=new Le(s.x,s.y,{format:Ai,type:pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,S,u,y,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,S,x,y,null)}function E(b,g,S,D){let C=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=C.uuid,L=g.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let q=V[L];q===void 0&&(q=C.clone(),V[L]=q,g.addEventListener("dispose",A)),C=q}if(C.visible=g.visible,C.wireframe=g.wireframe,D===As?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:d[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=n.properties.get(C);G.light=S}return C}function T(b,g,S,D,C,N){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===As)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let V=t.update(b),q=b.material;if(Array.isArray(q)){let X=V.groups;for(let k=0,j=X.length;k<j;k++){let W=X[k],Q=q[W.materialIndex];if(Q&&Q.visible){let dt=E(b,Q,D,N);b.onBeforeShadow(n,b,g,S,V,dt,W),n.renderBufferDirect(S,null,V,dt,b,W),b.onAfterShadow(n,b,g,S,V,dt,W)}}}else if(q.visible){let X=E(b,q,D,N);b.onBeforeShadow(n,b,g,S,V,X,null),n.renderBufferDirect(S,null,V,X,b,null),b.onAfterShadow(n,b,g,S,V,X,null)}}let L=b.children;for(let V=0,q=L.length;V<q;V++)T(L[V],g,S,D,C,N)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let D=c[S],C=b.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function Pg(n,t){function e(){let R=!1,Y=new Xt,et=null,it=new Xt(0,0,0,0);return{setMask:function(ut){et!==ut&&!R&&(n.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){R=ut},setClear:function(ut,pt,Pt,nt,zt){zt===!0&&(ut*=nt,pt*=nt,Pt*=nt),Y.set(ut,pt,Pt,nt),it.equals(Y)===!1&&(n.clearColor(ut,pt,Pt,nt),it.copy(Y))},reset:function(){R=!1,et=null,it.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,et=null,it=null,ut=null;return{setReversed:function(pt){if(Y!==pt){let Pt=t.get("EXT_clip_control");pt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Y=pt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(pt){pt?xt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(pt){et!==pt&&!R&&(n.depthMask(pt),et=pt)},setFunc:function(pt){if(Y&&(pt=tu[pt]),it!==pt){switch(pt){case ha:n.depthFunc(n.NEVER);break;case ua:n.depthFunc(n.ALWAYS);break;case da:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case fa:n.depthFunc(n.EQUAL);break;case pa:n.depthFunc(n.GEQUAL);break;case ma:n.depthFunc(n.GREATER);break;case ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=pt}},setLocked:function(pt){R=pt},setClear:function(pt){ut!==pt&&(ut=pt,Y&&(pt=1-pt),n.clearDepth(pt))},reset:function(){R=!1,et=null,it=null,ut=null,Y=!1}}}function s(){let R=!1,Y=null,et=null,it=null,ut=null,pt=null,Pt=null,nt=null,zt=null;return{setTest:function(Tt){R||(Tt?xt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!R&&(n.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,mt,kt){(et!==Tt||it!==mt||ut!==kt)&&(n.stencilFunc(Tt,mt,kt),et=Tt,it=mt,ut=kt)},setOp:function(Tt,mt,kt){(pt!==Tt||Pt!==mt||nt!==kt)&&(n.stencilOp(Tt,mt,kt),pt=Tt,Pt=mt,nt=kt)},setLocked:function(Tt){R=Tt},setClear:function(Tt){zt!==Tt&&(n.clearStencil(Tt),zt=Tt)},reset:function(){R=!1,Y=null,et=null,it=null,ut=null,pt=null,Pt=null,nt=null,zt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},x=new WeakMap,p=[],y=null,f=!1,m=null,M=null,E=null,T=null,A=null,b=null,g=null,S=new $t(0,0,0),D=0,C=!1,N=null,G=null,L=null,V=null,q=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=j>=2);let Q=null,dt={},vt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),$=new Xt().fromArray(vt),ft=new Xt().fromArray(Ht);function Mt(R,Y,et,it){let ut=new Uint8Array(4),pt=n.createTexture();n.bindTexture(R,pt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<et;Pt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(Y+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return pt}let Et={};Et[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(gs),ue(!1),Cn(bl),xt(n.CULL_FACE),ge(qi);function xt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Bt(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function ve(R,Y){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Y&&u[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),u[n.DRAW_FRAMEBUFFER]=Y,u[n.READ_FRAMEBUFFER]=Y,!0):u[R]===Y?!1:(n.bindFramebuffer(R,Y),u[R]=Y,!0)}function Ct(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function ee(R,Y){let et=p,it=!1;if(R){et=x.get(Y),et===void 0&&(et=[],x.set(Y,et));let ut=R.textures;if(et.length!==ut.length||et[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Pt=ut.length;pt<Pt;pt++)et[pt]=n.COLOR_ATTACHMENT0+pt;et.length=ut.length,it=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,it=!0);it&&n.drawBuffers(et)}function he(R){return y!==R?(n.useProgram(R),y=R,!0):!1}let qt={[Yi]:n.FUNC_ADD,[Sh]:n.FUNC_SUBTRACT,[bh]:n.FUNC_REVERSE_SUBTRACT};qt[wh]=n.MIN,qt[Th]=n.MAX;let Oe={[Ah]:n.ZERO,[Eh]:n.ONE,[Rh]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Nh]:n.SRC_ALPHA_SATURATE,[Lh]:n.DST_COLOR,[Ih]:n.DST_ALPHA,[Ch]:n.ONE_MINUS_SRC_COLOR,[Rl]:n.ONE_MINUS_SRC_ALPHA,[Dh]:n.ONE_MINUS_DST_COLOR,[Ph]:n.ONE_MINUS_DST_ALPHA,[Fh]:n.CONSTANT_COLOR,[Uh]:n.ONE_MINUS_CONSTANT_COLOR,[Oh]:n.CONSTANT_ALPHA,[Bh]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(R,Y,et,it,ut,pt,Pt,nt,zt,Tt){if(R===qi){f===!0&&(Bt(n.BLEND),f=!1);return}if(f===!1&&(xt(n.BLEND),f=!0),R!==Mh){if(R!==m||Tt!==C){if((M!==Yi||A!==Yi)&&(n.blendEquation(n.FUNC_ADD),M=Yi,A=Yi),Tt)switch(R){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wl:n.blendFunc(n.ONE,n.ONE);break;case Tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Al:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Rt("WebGLState: Invalid blending: ",R);break}else switch(R){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tl:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",R);break}E=null,T=null,b=null,g=null,S.set(0,0,0),D=0,m=R,C=Tt}return}ut=ut||Y,pt=pt||et,Pt=Pt||it,(Y!==M||ut!==A)&&(n.blendEquationSeparate(qt[Y],qt[ut]),M=Y,A=ut),(et!==E||it!==T||pt!==b||Pt!==g)&&(n.blendFuncSeparate(Oe[et],Oe[it],Oe[pt],Oe[Pt]),E=et,T=it,b=pt,g=Pt),(nt.equals(S)===!1||zt!==D)&&(n.blendColor(nt.r,nt.g,nt.b,zt),S.copy(nt),D=zt),m=R,C=!1}function _n(R,Y){R.side===nn?Bt(n.CULL_FACE):xt(n.CULL_FACE);let et=R.side===Je;Y&&(et=!et),ue(et),R.blending===Es&&R.transparent===!1?ge(qi):ge(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let it=R.stencilWrite;o.setTest(it),it&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),an(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(R){N!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),N=R)}function Cn(R){R!==_h?(xt(n.CULL_FACE),R!==G&&(R===bl?n.cullFace(n.BACK):R===vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),G=R}function Be(R){R!==L&&(k&&n.lineWidth(R),L=R)}function an(R,Y,et){R?(xt(n.POLYGON_OFFSET_FILL),(V!==Y||q!==et)&&(V=Y,q=et,a.getReversed()&&(Y=-Y,et=-et),n.polygonOffset(Y,et))):Bt(n.POLYGON_OFFSET_FILL)}function vn(R){R?xt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function yn(R){R===void 0&&(R=n.TEXTURE0+X-1),Q!==R&&(n.activeTexture(R),Q=R)}function P(R,Y,et){et===void 0&&(Q===null?et=n.TEXTURE0+X-1:et=Q);let it=dt[et];it===void 0&&(it={type:void 0,texture:void 0},dt[et]=it),(it.type!==R||it.texture!==Y)&&(Q!==et&&(n.activeTexture(et),Q=et),n.bindTexture(R,Y||Et[R]),it.type=R,it.texture=Y)}function Mn(){let R=dt[Q];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function de(){try{n.compressedTexImage2D(...arguments)}catch(R){Rt("WebGLState:",R)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(R){Rt("WebGLState:",R)}}function ot(){try{n.texSubImage2D(...arguments)}catch(R){Rt("WebGLState:",R)}}function be(){try{n.texSubImage3D(...arguments)}catch(R){Rt("WebGLState:",R)}}function It(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Rt("WebGLState:",R)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Rt("WebGLState:",R)}}function w(){try{n.texStorage2D(...arguments)}catch(R){Rt("WebGLState:",R)}}function _(){try{n.texStorage3D(...arguments)}catch(R){Rt("WebGLState:",R)}}function O(){try{n.texImage2D(...arguments)}catch(R){Rt("WebGLState:",R)}}function tt(){try{n.texImage3D(...arguments)}catch(R){Rt("WebGLState:",R)}}function K(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function rt(R,Y){d[R]!==Y&&(n.pixelStorei(R,Y),d[R]=Y)}function lt(R){$.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function Z(R){ft.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ft.copy(R))}function J(R,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let it=et.get(R);it===void 0&&(it=n.getUniformBlockIndex(Y,R.name),n.uniformBlockBinding(Y,it,it),et.set(R,it))}function at(R,Y,et){let ut=c.get(Y).get(R);l[ut]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,et),l[ut]=et)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,dt={},u={},l={},x=new WeakMap,p=[],y=null,f=!1,m=null,M=null,E=null,T=null,A=null,b=null,g=null,S=new $t(0,0,0),D=0,C=!1,N=null,G=null,L=null,V=null,q=null,$.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Bt,bindFramebuffer:ve,getBoundFramebuffer:Ct,drawBuffers:ee,useProgram:he,setBlending:ge,setMaterial:_n,setFlipSided:ue,setCullFace:Cn,setLineWidth:Be,setPolygonOffset:an,setScissorTest:vn,activeTexture:yn,bindTexture:P,unbindTexture:Mn,compressedTexImage2D:de,compressedTexImage3D:fe,texImage2D:O,texImage3D:tt,pixelStorei:rt,getParameter:K,updateUBOMapping:J,uniformBlockBinding:at,texStorage2D:w,texStorage3D:_,texSubImage2D:ot,texSubImage3D:be,compressedTexSubImage2D:It,compressedTexSubImage3D:Ut,scissor:lt,viewport:Z,reset:yt}}function Lg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,d=new Set,u,x=new WeakMap,p=new Set,y=new FinalizationRegistry(w=>p.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,_){return f?new OffscreenCanvas(w,_):Zs("canvas")}function M(w,_,O){let tt=1,K=Ut(w);if((K.width>O||K.height>O)&&(tt=O/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let rt=Math.floor(tt*K.width),lt=Math.floor(tt*K.height);u===void 0&&(u=m(rt,lt));let Z=_?m(rt,lt):u;return Z.width=rt,Z.height=lt,Z.getContext("2d").drawImage(w,0,0,rt,lt),Dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+lt+")."),Z}else return"data"in w&&Dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function E(w){return w.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){n.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,_,O,tt,K,rt=!1){if(w!==null){if(n[w]!==void 0)return n[w];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(O===n.FLOAT&&(Z=n.R32F),O===n.HALF_FLOAT&&(Z=n.R16F),O===n.UNSIGNED_BYTE&&(Z=n.R8),O===n.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),O===n.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.R8UI),O===n.UNSIGNED_SHORT&&(Z=n.R16UI),O===n.UNSIGNED_INT&&(Z=n.R32UI),O===n.BYTE&&(Z=n.R8I),O===n.SHORT&&(Z=n.R16I),O===n.INT&&(Z=n.R32I)),_===n.RG&&(O===n.FLOAT&&(Z=n.RG32F),O===n.HALF_FLOAT&&(Z=n.RG16F),O===n.UNSIGNED_BYTE&&(Z=n.RG8),O===n.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),O===n.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RG8UI),O===n.UNSIGNED_SHORT&&(Z=n.RG16UI),O===n.UNSIGNED_INT&&(Z=n.RG32UI),O===n.BYTE&&(Z=n.RG8I),O===n.SHORT&&(Z=n.RG16I),O===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),O===n.UNSIGNED_INT&&(Z=n.RGB32UI),O===n.BYTE&&(Z=n.RGB8I),O===n.SHORT&&(Z=n.RGB16I),O===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),O===n.UNSIGNED_INT&&(Z=n.RGBA32UI),O===n.BYTE&&(Z=n.RGBA8I),O===n.SHORT&&(Z=n.RGBA16I),O===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(O===n.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),O===n.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let J=rt?qs:Zt.getTransfer(K);O===n.FLOAT&&(Z=n.RGBA32F),O===n.HALF_FLOAT&&(Z=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Z=J===te?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),O===n.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(w,_){let O;return w?_===null||_===fn||_===Zi?O=n.DEPTH24_STENCIL8:_===Tn?O=n.DEPTH32F_STENCIL8:_===Rs&&(O=n.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===fn||_===Zi?O=n.DEPTH_COMPONENT24:_===Tn?O=n.DEPTH_COMPONENT32F:_===Rs&&(O=n.DEPTH_COMPONENT16),O}function S(w,_){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==me&&w.minFilter!==Te?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function D(w){let _=new WeakRef(w);i.get(w).__ref=_,p.add(_),y.register(w,_,_)}function C(w){let _=i.get(w).__ref;_!==void 0&&(p.delete(_),y.unregister(_))}function N(w){L(w.target)}function G(w){V(w.target)}function L(w){w.removeEventListener("dispose",N),C(w),X(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function V(w){w.removeEventListener("dispose",G),C(w),j(w)}function q(){for(let w of p){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):L(_))}p.clear(),d.clear()}function X(w){let _=i.get(w);if(_.__webglInit===void 0)return;let O=w.source,tt=x.get(O);if(tt){let K=tt[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(w),Object.keys(tt).length===0&&x.delete(O)}i.remove(w)}function k(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let O=w.source,tt=x.get(O);delete tt[_.__cacheKey],a.memory.textures--}function j(w){let _=i.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&L(O),w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let rt=0;rt<_.__webglFramebuffer[K].length;rt++)n.deleteFramebuffer(_.__webglFramebuffer[K][rt]);else n.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)n.deleteFramebuffer(_.__webglFramebuffer[K]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let tt=w.textures;for(let K=0,rt=tt.length;K<rt;K++){let lt=i.get(tt[K]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[K])}i.remove(w)}let W=0;function Q(){W=0}function dt(){return W}function vt(w){W=w}function Ht(){let w=W;return w>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function $(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function ft(w,_){let O=i.get(w);if(w.isVideoTexture&&be(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let tt=w.image;if(tt===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(O,w,_);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function Mt(w,_){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ge(O,w,_);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function Et(w,_){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){ge(O,w,_);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function xt(w,_){let O=i.get(w);if(w.version>0&&O.__version!==w.version){_n(O,w,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let Bt={[xs]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[xa]:n.MIRRORED_REPEAT},ve={[me]:n.NEAREST,[ka]:n.NEAREST_MIPMAP_NEAREST,[Bl]:n.NEAREST_MIPMAP_LINEAR,[Te]:n.LINEAR,[Vh]:n.LINEAR_MIPMAP_NEAREST,[un]:n.LINEAR_MIPMAP_LINEAR},Ct={[Xh]:n.NEVER,[Xl]:n.ALWAYS,[qh]:n.LESS,[_r]:n.LEQUAL,[Yh]:n.EQUAL,[Wl]:n.GEQUAL,[Zh]:n.GREATER,[Jh]:n.NOTEQUAL};function ee(w,_){let O=_.magFilter,tt=_.minFilter;if(_.type===Tn&&_.format!==qn&&_.format!==$n&&t.has("OES_texture_float_linear")===!1&&((O!==me||tt!==me&&tt!==ka)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=me,tt=tt!==me&&tt!==Te&&_.mipmaps.length>0?ka:me),n.texParameteri(w,n.TEXTURE_WRAP_S,Bt[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Bt[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Bt[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ve[O]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ve[tt]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ct[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===me||_.minFilter!==Bl&&_.minFilter!==un||_.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function he(w,_){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",N),D(_));let tt=_.source,K=x.get(tt);K===void 0&&(K={},x.set(tt,K));let rt=$(_);if(rt!==w.__cacheKey){K[rt]===void 0&&(K[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[rt].usedTimes++;let lt=K[w.__cacheKey];lt!==void 0&&(K[w.__cacheKey].usedTimes--,lt.usedTimes===0&&k(_)),w.__cacheKey=rt,w.__webglTexture=K[rt].texture}return O}function qt(w,_,O){return Math.floor(Math.floor(w/O)/_)}function Oe(w,_,O,tt){let rt=w.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,O,tt,_.data);else{rt.sort((yt,R)=>yt.start-R.start);let lt=0;for(let yt=1;yt<rt.length;yt++){let R=rt[lt],Y=rt[yt],et=R.start+R.count,it=qt(Y.start,_.width,4),ut=qt(R.start,_.width,4);Y.start<=et+1&&it===ut&&qt(Y.start+Y.count-1,_.width,4)===it?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++lt,rt[lt]=Y)}rt.length=lt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),at=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let yt=0,R=rt.length;yt<R;yt++){let Y=rt[yt],et=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),ut=et%_.width,pt=Math.floor(et/_.width),Pt=it,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(n.TEXTURE_2D,0,ut,pt,Pt,nt,O,tt,_.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,at)}}function ge(w,_,O){let tt=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=n.TEXTURE_3D);let K=he(w,_),rt=_.source;e.bindTexture(tt,w.__webglTexture,n.TEXTURE0+O);let lt=i.get(rt);if(rt.version!==lt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let nt=Zt.getPrimaries(Zt.workingColorSpace),zt=_.colorSpace===zn?null:Zt.getPrimaries(_.colorSpace),Tt=_.colorSpace===zn||nt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let J=M(_.image,!1,s.maxTextureSize);J=It(_,J);let at=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),R=b(_.internalFormat,at,yt,_.normalized,_.colorSpace,_.isVideoTexture);ee(tt,_);let Y,et=_.mipmaps,it=_.isVideoTexture!==!0,ut=lt.__version===void 0||K===!0,pt=rt.dataReady,Pt=S(_,J);if(_.isDepthTexture)R=g(_.format===$n,_.type),ut&&(it?e.texStorage2D(n.TEXTURE_2D,1,R,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,R,J.width,J.height,0,at,yt,null));else if(_.isDataTexture)if(et.length>0){it&&ut&&e.texStorage2D(n.TEXTURE_2D,Pt,R,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)Y=et[nt],it?pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,yt,Y.data):e.texImage2D(n.TEXTURE_2D,nt,R,Y.width,Y.height,0,at,yt,Y.data);_.generateMipmaps=!1}else it?(ut&&e.texStorage2D(n.TEXTURE_2D,Pt,R,J.width,J.height),pt&&Oe(_,J,at,yt)):e.texImage2D(n.TEXTURE_2D,0,R,J.width,J.height,0,at,yt,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,R,et[0].width,et[0].height,J.depth);for(let nt=0,zt=et.length;nt<zt;nt++)if(Y=et[nt],_.format!==mn)if(at!==null)if(it){if(pt)if(_.layerUpdates.size>0){let Tt=jl(Y.width,Y.height,_.format,_.type);for(let mt of _.layerUpdates){let kt=Y.data.subarray(mt*Tt/Y.data.BYTES_PER_ELEMENT,(mt+1)*Tt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,mt,Y.width,Y.height,1,at,kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,at,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,R,Y.width,Y.height,J.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,at,yt,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,R,Y.width,Y.height,J.depth,0,at,yt,Y.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(n.TEXTURE_2D,Pt,R,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)Y=et[nt],_.format!==mn?at!==null?it?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,R,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,yt,Y.data):e.texImage2D(n.TEXTURE_2D,nt,R,Y.width,Y.height,0,at,yt,Y.data)}else if(_.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,R,J.width,J.height,J.depth),pt)if(_.layerUpdates.size>0){let nt=jl(J.width,J.height,_.format,_.type);for(let zt of _.layerUpdates){let Tt=J.data.subarray(zt*nt/J.data.BYTES_PER_ELEMENT,(zt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,J.width,J.height,1,at,yt,Tt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,yt,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,R,J.width,J.height,J.depth,0,at,yt,J.data);else if(_.isData3DTexture)it?(ut&&e.texStorage3D(n.TEXTURE_3D,Pt,R,J.width,J.height,J.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,yt,J.data)):e.texImage3D(n.TEXTURE_3D,0,R,J.width,J.height,J.depth,0,at,yt,J.data);else if(_.isFramebufferTexture){if(ut)if(it)e.texStorage2D(n.TEXTURE_2D,Pt,R,J.width,J.height);else{let nt=J.width,zt=J.height;for(let Tt=0;Tt<Pt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,R,nt,zt,0,at,yt,null),nt>>=1,zt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),d.add(_),nt.onpaint=kt=>{let ye=kt.changedElements;for(let In of d)ye.includes(In.image)&&(In.needsUpdate=!0)},nt.requestPaint();return}let zt;try{zt=nt.getElementImageDefaultSize(J)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;nt.requestPaint();return}let Tt=Math.ceil(zt.width),mt=Math.ceil(zt.height);if(Tt===0||mt===0)return;(ut||w.__width!==Tt||w.__height!==mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Tt,mt,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Tt,w.__height=mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Tt,height:mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ut){let nt=Ut(et[0]);e.texStorage2D(n.TEXTURE_2D,Pt,R,nt.width,nt.height)}for(let nt=0,zt=et.length;nt<zt;nt++)Y=et[nt],it?pt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,at,yt,Y):e.texImage2D(n.TEXTURE_2D,nt,R,at,yt,Y);_.generateMipmaps=!1}else if(it){if(ut){let nt=Ut(J);e.texStorage2D(n.TEXTURE_2D,Pt,R,nt.width,nt.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at,yt,J)}else e.texImage2D(n.TEXTURE_2D,0,R,at,yt,J);E(_)&&_.mipmapsAutoUpdate===!0&&T(tt),lt.__version=rt.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function _n(w,_,O){if(_.image.length!==6)return;let tt=he(w,_),K=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);let rt=i.get(K);if(K.version!==rt.__version||tt===!0){e.activeTexture(n.TEXTURE0+O);let lt=Zt.getPrimaries(Zt.workingColorSpace),Z=_.colorSpace===zn?null:Zt.getPrimaries(_.colorSpace),J=_.colorSpace===zn||lt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=_.isCompressedTexture||_.image[0].isCompressedTexture,yt=_.image[0]&&_.image[0].isDataTexture,R=[];for(let mt=0;mt<6;mt++)!at&&!yt?R[mt]=M(_.image[mt],!0,s.maxCubemapSize):R[mt]=yt?_.image[mt].image:_.image[mt],R[mt]=It(_,R[mt]);let Y=R[0],et=r.convert(_.format,_.colorSpace),it=r.convert(_.type),ut=b(_.internalFormat,et,it,_.normalized,_.colorSpace),pt=_.isVideoTexture!==!0,Pt=rt.__version===void 0||tt===!0,nt=K.dataReady,zt=S(_,Y);ee(n.TEXTURE_CUBE_MAP,_);let Tt;if(_.isDepthTexture){if(ut=g(_.format===$n,_.type),Pt)if(pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,Y.width,Y.height,0,et,it,null)}else if(at){pt&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,ut,Y.width,Y.height);for(let mt=0;mt<6;mt++){Tt=R[mt].mipmaps;for(let kt=0;kt<Tt.length;kt++){let ye=Tt[kt];_.format!==mn?et!==null?pt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,ye.width,ye.height,et,ye.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ut,ye.width,ye.height,0,ye.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,ye.width,ye.height,et,it,ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ut,ye.width,ye.height,0,et,it,ye.data)}}}else{if(Tt=_.mipmaps,pt&&Pt){Tt.length>0&&zt++;let mt=Ut(R[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,ut,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(yt){pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,R[mt].width,R[mt].height,et,it,R[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,R[mt].width,R[mt].height,0,et,it,R[mt].data);for(let kt=0;kt<Tt.length;kt++){let In=Tt[kt].image[mt].image;pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,In.width,In.height,et,it,In.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ut,In.width,In.height,0,et,it,In.data)}}else{pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et,it,R[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,et,it,R[mt]);for(let kt=0;kt<Tt.length;kt++){let ye=Tt[kt];pt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,et,it,ye.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ut,et,it,ye.image[mt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),rt.__version=K.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ue(w,_,O,tt,K,rt){let lt=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),J=b(O.internalFormat,lt,Z,O.normalized,O.colorSpace),at=i.get(_),yt=i.get(O);if(yt.__renderTarget=_,!at.__hasExternalTextures){let R=Math.max(1,_.width>>rt),Y=Math.max(1,_.height>>rt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,J,R,Y,_.depth,0,lt,Z,null):e.texImage2D(K,rt,J,R,Y,0,lt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),ot(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,K,yt.__webglTexture,0,fe(_)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,K,yt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Cn(w,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let tt=_.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,rt=g(_.stencilBuffer,K),lt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(_),rt,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(_),rt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,rt,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,w)}else{let tt=_.textures;for(let K=0;K<tt.length;K++){let rt=tt[K],lt=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),J=b(rt.internalFormat,lt,Z,rt.normalized,rt.colorSpace);ot(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe(_),J,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe(_),J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(w,_,O){let tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(_.depthTexture);K.__renderTarget=_;let rt=tt?_.depthTexture.image[0]:_.depthTexture.image;(!K.__webglTexture||rt.width!==_.width||rt.height!==_.height)&&(rt.width=_.width,rt.height=_.height,_.depthTexture.needsUpdate=!0),tt?xt(_.depthTexture,0):ft(_.depthTexture,0);let lt=K.__webglTexture,Z=fe(_),J=tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,at=_.depthTexture.format===$n?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===qn)ot(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,J,lt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,at,J,lt,0);else if(_.depthTexture.format===$n)ot(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,J,lt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,at,J,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(w){let _=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let tt=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=tt}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)Be(_.__webglFramebuffer[tt],w,tt);else w.texture.mipmaps.length>0?Be(_.__webglFramebuffer[0],w,0):Be(_.__webglFramebuffer,w,0);else if(O){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=n.createRenderbuffer(),Cn(_.__webglDepthbuffer[tt],w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Cn(_.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vn(w,_,O){let tt=i.get(w);_!==void 0&&ue(tt.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&an(w)}function yn(w){let _=w.texture,O=i.get(w),tt=i.get(_);w.addEventListener("dispose",G),D(w);let K=w.textures,rt=w.isWebGLCubeRenderTarget===!0,lt=K.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=_.version,a.memory.textures++),rt){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let J=0;J<_.mipmaps.length;J++)O.__webglFramebuffer[Z][J]=n.createFramebuffer()}else O.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)O.__webglFramebuffer[Z]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(lt)for(let Z=0,J=K.length;Z<J;Z++){let at=i.get(K[Z]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ot(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];O.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let at=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),R=b(J.internalFormat,at,yt,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),Y=fe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,R,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Cn(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),ee(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ue(O.__webglFramebuffer[Z][J],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ue(O.__webglFramebuffer[Z],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(_)?T(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Z=0,J=K.length;Z<J;Z++){let at=K[Z],yt=i.get(at),R=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(R,yt.__webglTexture),ee(R,at),ue(O.__webglFramebuffer,w,at,n.COLOR_ATTACHMENT0+Z,R,0),E(at)&&T(R)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),ee(Z,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ue(O.__webglFramebuffer[J],w,_,n.COLOR_ATTACHMENT0,Z,J);else ue(O.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,Z,0);E(_)?T(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&an(w)}function P(w){let _=w.textures;for(let O=0,tt=_.length;O<tt;O++){let K=_[O];if(E(K)&&K.mipmapsAutoUpdate===!0){let rt=A(w),lt=i.get(K).__webglTexture;e.bindTexture(rt,lt),T(rt),e.unbindTexture()}}}let Mn=[];function de(w){if(w.samples>0){if(ot(w)===!1){let _=w.textures,O=w.width,tt=w.height,K=n.COLOR_BUFFER_BIT,rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(w),Z=_.length>1;if(Z)for(let at=0;at<_.length;at++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<_.length;at++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(_[at]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,O,tt,0,0,O,tt,K,n.NEAREST),l===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+at),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Mn.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<_.length;at++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(_[at]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function fe(w){return Math.min(s.maxSamples,w.samples)}function ot(w){let _=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function be(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function It(w,_){let O=w.colorSpace,tt=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Vi&&O!==zn&&(Zt.getTransfer(O)===te?(tt!==mn||K!==dn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",O)),_}function Ut(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=Q,this.getTextureUnits=dt,this.setTextureUnits=vt,this.setTexture2D=ft,this.setTexture2DArray=Mt,this.setTexture3D=Et,this.setTextureCube=xt,this.rebindTextures=vn,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ot,this.dispose=q}function Dg(n,t){function e(i,s=zn){let r,a=Zt.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===Ga)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ha)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cr)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zl)return n.BYTE;if(i===kl)return n.SHORT;if(i===Rs)return n.UNSIGNED_SHORT;if(i===Va)return n.INT;if(i===fn)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===Gl)return n.ALPHA;if(i===hr)return n.RGB;if(i===mn)return n.RGBA;if(i===qn)return n.DEPTH_COMPONENT;if(i===$n)return n.DEPTH_STENCIL;if(i===ur)return n.RED;if(i===Wa)return n.RED_INTEGER;if(i===Ai)return n.RG;if(i===Xa)return n.RG_INTEGER;if(i===qa)return n.RGBA_INTEGER;if(i===dr||i===fr||i===pr||i===mr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===Za||i===Ja||i===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===ja||i===Qa||i===to||i===eo||i===gr||i===no)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ka||i===ja)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===to)return r.COMPRESSED_R11_EAC;if(i===eo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===gr)return r.COMPRESSED_RG11_EAC;if(i===no)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===io||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===io)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===so)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ro)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ao)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===co)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ho)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===po)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===go)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_o||i===vo||i===yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_o)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mo||i===So||i===xr||i===bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new De({vertexShader:Ng,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Yn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,x=null,p=null,y=typeof XRWebGLBinding<"u",f=new fc,m={},M=e.getContextAttributes(),E=null,T=null,A=[],b=[],g=new Nt,S=null,D=null,C=new Ze;C.viewport=new Xt;let N=new Ze;N.viewport=new Xt;let G=[C,N],L=new Ba,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ft=A[$];return ft===void 0&&(ft=new Ms,A[$]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function($){let ft=A[$];return ft===void 0&&(ft=new Ms,A[$]=ft),ft.getGripSpace()},this.getHand=function($){let ft=A[$];return ft===void 0&&(ft=new Ms,A[$]=ft),ft.getHandSpace()};function X($){let ft=b.indexOf($.inputSource);if(ft===-1)return;let Mt=A[ft];Mt!==void 0&&(Mt.update($.inputSource,$.frame,c||a),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){let ft=b[$];ft!==null&&(b[$]=null,A[$].disconnect(ft))}V=null,q=null,f.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(E),x=null,u=null,d=null,s=null,T=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Et=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?$n:qn,Et=M.stencil?Zi:fn);let Bt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Le(u.textureWidth,u.textureHeight,{format:mn,type:dn,depthTexture:new Bn(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new Le(x.framebufferWidth,x.framebufferHeight,{format:mn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j($){for(let ft=0;ft<$.removed.length;ft++){let Mt=$.removed[ft],Et=b.indexOf(Mt);Et>=0&&(b[Et]=null,A[Et].disconnect(Mt))}for(let ft=0;ft<$.added.length;ft++){let Mt=$.added[ft],Et=b.indexOf(Mt);if(Et===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=b.length){b.push(Mt),Et=Bt;break}else if(b[Bt]===null){b[Bt]=Mt,Et=Bt;break}if(Et===-1)break}let xt=A[Et];xt&&xt.connect(Mt)}}function W($,ft){ft===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ft.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ft=$.near,Mt=$.far;f.texture!==null&&(f.depthNear>0&&(ft=f.depthNear),f.depthFar>0&&(Mt=f.depthFar)),L.near=N.near=C.near=ft,L.far=N.far=C.far=Mt,(V!==L.near||q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,q=L.far),L.layers.mask=$.layers.mask|6,C.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Et=$.parent,xt=L.cameras;W(L,Et);for(let Bt=0;Bt<xt.length;Bt++)W(xt[Bt],Et);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Q($,L,Et)};function Q($,ft,Mt){Mt===null?$.matrix.copy(ft.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ft.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ft.projectionMatrix),$.projectionMatrixInverse.copy(ft.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=va*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&x===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function($){return m[$]};let dt=null;function vt($,ft){if(h=ft.getViewerPose(c||a),p=ft,h!==null){let Mt=h.views;x!==null&&(t.setRenderTargetFramebuffer(T,x.framebuffer),t.setRenderTarget(T));let Et=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let Ct=0;Ct<Mt.length;Ct++){let ee=Mt[Ct],he=null;if(x!==null)he=x.getViewport(ee);else{let Oe=d.getViewSubImage(u,ee);he=Oe.viewport,Ct===0&&(t.setRenderTargetTextures(T,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(T))}let qt=G[Ct];qt===void 0&&(qt=new Ze,qt.layers.enable(Ct),qt.viewport=new Xt,G[Ct]=qt),qt.matrix.fromArray(ee.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(ee.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(he.x,he.y,he.width,he.height),Ct===0&&(L.matrix.copy(qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ct=d.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&f.init(Ct,s.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Ct=0;Ct<Mt.length;Ct++){let ee=Mt[Ct].camera;if(ee){let he=m[ee];he||(he=new nr,m[ee]=he);let qt=d.getCameraImage(ee);he.sourceTexture=qt}}}}for(let Mt=0;Mt<A.length;Mt++){let Et=b[Mt],xt=A[Mt];Et!==null&&xt!==void 0&&xt.update(Et,ft,c||a)}dt&&dt($,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let Ht=new Au;Ht.setAnimationLoop(vt),this.setAnimationLoop=function($){dt=$},this.dispose=function(){}}},Ug=new se,Uu=new Ft;Uu.set(-1,0,0,0,1,0,0,0,1);function Og(n,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Jl(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,E,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&x(f,m,T)):m.isMeshMatcapMaterial?(r(f,m),p(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,M,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Je&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Je&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=t.get(m),E=M.envMap,T=M.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Uu),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,M,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=E*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function x(f,m,M){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bg(n,t,e,i){let s={},r={};function a(M,E){let T=E.program;i.uniformBlockBinding(M,T,s[M.id])}function o(M,E){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",f));let A=E.program;i.updateUBOMapping(M,A);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=n.createBuffer(),T=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],T=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,g=T.length;b<g;b++){let S=T[b];if(Array.isArray(S))for(let D=0,C=S.length;D<C;D++)h(S[D],b,D,A);else h(S,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,E,T,A){if(u(M,E,T,A)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let D=0;D<g.length;D++){let C=g[D],N=y(C,!0);d(C,M.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function d(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function u(M,E,T,A){let b=M.value,g=E+"_"+T;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);let S=A[g],D=!1;for(let C=0;C<b.length;C++)x(b[C],S,C)===!0&&(D=!0);return D}return x(b,A,g)}function x(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let A=E[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function p(M){let E=M.uniforms,T=0,A=16;for(let g=0,S=E.length;g<S;g++){let D=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,N=D.length;C<N;C++){let G=D[C],L=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(E[g])||Array.isArray(G.value),q=T;for(let k=0,j=L.length;k<j;k++){let W=L[k],Q=y(W,V),dt=T%A,vt=dt%Q.boundary,Ht=dt+vt;T+=vt,Ht!==0&&A-Ht<Q.storage&&(T+=A-Ht),k===0&&(q=T),T+=Q.storage}let X=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new X((T-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}let b=T%A;return b>0&&(T+=A-b),M.__size=T,M.__cache={},this}function y(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(M){let E=M.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function kg(){return Kn===null&&(Kn=new Hi(zg,16,16,Ai,pn),Kn.name="DFG_LUT",Kn.minFilter=Te,Kn.magFilter=Te,Kn.wrapS=Wn,Kn.wrapT=Wn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Io=class{constructor(t={}){let{canvas:e=Kh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:x=dn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=x,f=new Set([qa,Xa,Wa]),m=new Set([dn,fn,Rs,Zi,Ga,Ha]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,g=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,G=null,L=null,V=null,q=null;this._outputColorSpace=Xe;let X=0,k=0,j=null,W=-1,Q=null,dt=new Xt,vt=new Xt,Ht=null,$=new $t(0),ft=0,Mt=e.width,Et=e.height,xt=1,Bt=null,ve=null,Ct=new Xt(0,0,Mt,Et),ee=new Xt(0,0,Mt,Et),he=!1,qt=new Wi,Oe=new ba,ge=!1,_n=!1,ue=new se,Cn=new U,Be=new Xt,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vn=!1;function yn(){return j===null?xt:1}let P=i;function Mn(v,I){return e.getContext(v,I)}let de,fe,ot,be,It,Ut,w,_,O,tt,K,rt,lt,Z,J,at,yt,R,Y,et,it,ut,pt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),P===null){let I="webgl2";if(P=Mn(I,v),P===null)throw Mn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(v){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Rt("WebGLRenderer: "+v.message),v}function Pt(){de=new Km(P),de.init(),it=new Dg(P,de),fe=new km(P,de,t,it),ot=new Pg(P,de),fe.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),L=P.createFramebuffer(),V=P.createFramebuffer(),q=P.createFramebuffer(),be=new t0(P),It=new xg,Ut=new Lg(P,de,ot,It,fe,it,be),w=new $m(C),_=new jd(P),ut=new Bm(P,_),O=new jm(P,_,be,ut),tt=new n0(P,O,_,ut,be),R=new e0(P,fe,Ut),J=new Vm(It),K=new gg(C,w,de,fe,ut,J),rt=new Og(C,It),lt=new vg,Z=new Tg(de),yt=new Om(C,w,ot,tt,p,l),at=new Ig(C,tt,fe),pt=new Bg(P,be,fe,ot),Y=new zm(P,de,be),et=new Qm(P,de,be),be.programs=K.programs,C.capabilities=fe,C.extensions=de,C.properties=It,C.renderLists=lt,C.shadowMap=at,C.state=ot,C.info=be}y!==dn&&(D=new s0(y,e.width,e.height,o,s,r));let nt=new pc(C,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=de.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=de.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(v){v===void 0||v===xt||(xt=v,this.setSize(Mt,Et,!1))},this.getSize=function(v){return v.set(Mt,Et)},this.setSize=function(v,I,H=!0){if(nt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=v,Et=I,e.width=Math.floor(v*xt),e.height=Math.floor(I*xt),H===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(Mt*xt,Et*xt).floor()},this.setDrawingBufferSize=function(v,I,H){Mt=v,Et=I,xt=H,e.width=Math.floor(v*H),e.height=Math.floor(I*H),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===dn){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(dt)},this.getViewport=function(v){return v.copy(Ct)},this.setViewport=function(v,I,H,B){v.isVector4?Ct.set(v.x,v.y,v.z,v.w):Ct.set(v,I,H,B),ot.viewport(dt.copy(Ct).multiplyScalar(yn()).round())},this.getScissor=function(v){return v.copy(ee)},this.setScissor=function(v,I,H,B){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,I,H,B),ot.scissor(vt.copy(ee).multiplyScalar(yn()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(v){ot.setScissorTest(he=v)},this.setOpaqueSort=function(v){Bt=v},this.setTransparentSort=function(v){ve=v},this.getClearColor=function(v){return v.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,H=!0){let B=0;if(v){let z=!1;if(j!==null){let ct=j.texture.format;z=f.has(ct)}if(z){let ct=j.texture.type,St=m.has(ct),ht=yt.getClearColor(),_t=yt.getClearAlpha(),At=ht.r,Lt=ht.g,Yt=ht.b;St?(M[0]=At,M[1]=Lt,M[2]=Yt,M[3]=_t,P.clearBufferuiv(P.COLOR,0,M)):(E[0]=At,E[1]=Lt,E[2]=Yt,E[3]=_t,P.clearBufferiv(P.COLOR,0,E))}else B|=P.COLOR_BUFFER_BIT}I&&(B|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),D!==null&&D.dispose(),yt.dispose(),lt.dispose(),Z.dispose(),Ut.dispose(),It.dispose(),w.dispose(),tt.dispose(),O.dispose(),ut.dispose(),pt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Nc),nt.removeEventListener("sessionend",Fc),Di.stop()};function zt(v){v.preventDefault(),Yl("WebGLRenderer: Context Lost."),N=!0}function Tt(){Yl("WebGLRenderer: Context Restored."),N=!1;let v=be.autoReset,I=at.enabled,H=at.autoUpdate,B=at.needsUpdate,z=at.type;Pt(),be.autoReset=v,at.enabled=I,at.autoUpdate=H,at.needsUpdate=B,at.type=z}function mt(v){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function kt(v){let I=v.target;I.removeEventListener("dispose",kt),ye(I)}function ye(v){In(v),It.remove(v)}function In(v){let I=It.get(v).programs;I!==void 0&&(I.forEach(function(H){K.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,H,B,z,ct){I===null&&(I=an);let St=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=cd(v,I,H,B,z);ot.setMaterial(B,St);let _t=H.index,At=1;if(B.wireframe===!0){if(_t=O.getWireframeAttribute(H),_t===void 0)return;At=2}let Lt=H.drawRange,Yt=H.attributes.position,wt=Lt.start*At,Wt=(Lt.start+Lt.count)*At;ct!==null&&(wt=Math.max(wt,ct.start*At),Wt=Math.min(Wt,(ct.start+ct.count)*At)),_t!==null?(wt=Math.max(wt,0),Wt=Math.min(Wt,_t.count)):Yt!=null&&(wt=Math.max(wt,0),Wt=Math.min(Wt,Yt.count));let xe=Wt-wt;if(xe<0||xe===1/0)return;ut.setup(z,B,ht,H,_t);let re,ie=Y;if(_t!==null&&(re=_.get(_t),ie=et,ie.setIndex(re)),z.isMesh)B.wireframe===!0?(ot.setLineWidth(B.wireframeLinewidth*yn()),ie.setMode(P.LINES)):ie.setMode(P.TRIANGLES);else if(z.isLine){let Ve=B.linewidth;Ve===void 0&&(Ve=1),ot.setLineWidth(Ve*yn()),z.isLineSegments?ie.setMode(P.LINES):z.isLineLoop?ie.setMode(P.LINE_LOOP):ie.setMode(P.LINE_STRIP)}else z.isPoints?ie.setMode(P.POINTS):z.isSprite&&ie.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ve=z._multiDrawStarts,bt=z._multiDrawCounts,Ye=z._multiDrawCount,Qt=_t?_.get(_t).bytesPerElement:1,Ni=It.get(B).currentProgram.getUniforms();for(let Ge=0;Ge<Ye;Ge++)Ni.setValue(P,"_gl_DrawID",Ge),ie.render(Ve[Ge]/Qt,bt[Ge])}else if(z.isInstancedMesh)ie.renderInstances(wt,xe,z.count);else if(H.isInstancedBufferGeometry){let Ve=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,bt=Math.min(H.instanceCount,Ve);ie.renderInstances(wt,xe,bt)}else ie.render(wt,xe)};function Dc(v,I,H,B){G!==null&&v.isNodeMaterial&&G.setObject(B,v),ge===!0&&J.setState(v,H,!1),v.transparent===!0&&v.side===nn&&v.forceSinglePass===!1?(v.side=Je,v.needsUpdate=!0,ks(v,I,B),v.side=wi,v.needsUpdate=!0,ks(v,I,B),v.side=nn):ks(v,I,B)}this.compile=function(v,I,H=null){H===null&&(H=v),G!==null&&G.renderStart(v,I,H),b=Z.get(H),b.init(I),S.push(b),H.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),v!==H&&v.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),_n=this.localClippingEnabled,ge=J.init(this.clippingPlanes,_n),ge===!0&&J.setGlobalState(this.clippingPlanes,I),G!==null&&at.render(b.state.shadowsArray,H,I);let B=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ht=ct[St];Dc(ht,H,I,z),B.add(ht)}else Dc(ct,H,I,z),B.add(ct)}),b=S.pop(),G!==null&&G.renderEnd(),B},this.compileAsync=function(v,I,H=null){let B=this.compile(v,I,H);return new Promise(z=>{function ct(){if(B.forEach(function(St){let _t=It.get(St).currentProgram;(_t===void 0||_t.isReady())&&B.delete(St)}),B.size===0){z(v);return}setTimeout(ct,10)}de.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Wo=null;function od(v){Wo&&Wo(v)}function Nc(){Di.stop()}function Fc(){Di.start()}let Di=new Au;Di.setAnimationLoop(od),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(v){Wo=v,nt.setAnimationLoop(v),v===null?Di.stop():Di.start()},nt.addEventListener("sessionstart",Nc),nt.addEventListener("sessionend",Fc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(v,I);let H=nt.enabled===!0&&nt.isPresenting===!0,B=D!==null&&(j===null||H)&&D.begin(C,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,I,j),b=Z.get(v,S.length),b.init(I),b.state.textureUnits=Ut.getTextureUnits(),S.push(b),ue.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Oe.setFromArrayCamera(I):qt.setFromProjectionMatrix(ue,bn,I.reversedDepth),_n=this.localClippingEnabled,ge=J.init(this.clippingPlanes,_n),A=lt.get(v,g.length),A.init(),g.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=C.xr.getDepthSensingMesh();St!==null&&Xo(St,I,-1/0,C.sortObjects)}Xo(v,I,0,C.sortObjects),A.finish(),G!==null&&G.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Bt,ve),vn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,vn&&yt.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),ge===!0&&J.beginShadows();let z=b.state.shadowsArray;if(at.render(z,v,I),ge===!0&&J.endShadows(),(B&&D.hasRenderPass())===!1){let St=A.opaque,ht=A.transmissive;if(b.setupLights(),I.isArrayCamera){let _t=I.cameras;if(ht.length>0)for(let At=0,Lt=_t.length;At<Lt;At++){let Yt=_t[At];Oc(St,ht,v,Yt)}vn&&yt.render(v);for(let At=0,Lt=_t.length;At<Lt;At++){let Yt=_t[At];Uc(A,v,Yt,Yt.viewport)}}else ht.length>0&&Oc(St,ht,v,I),vn&&yt.render(v),Uc(A,v,I)}j!==null&&k===0&&(Ut.updateMultisampleRenderTarget(j),Ut.updateRenderTargetMipmap(j)),B&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,I),ut.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Ut.setTextureUnits(b.state.textureUnits),ge===!0&&J.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,G!==null&&G.renderEnd()};function Xo(v,I,H,B){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let St=I.isArrayCamera?Oe:qt;if(!v.frustumCulled||v.intersectsFrustum(St)){B&&Be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ue);let ht=tt.update(v),_t=v.material;_t.visible&&A.push(v,ht,_t,H,Be.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let St=I.isArrayCamera?Oe:qt;if(!v.frustumCulled||v.intersectsFrustum(St)){let ht=tt.update(v),_t=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Be.copy(v.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Be.copy(ht.boundingSphere.center)),Be.applyMatrix4(v.matrixWorld).applyMatrix4(ue)),Array.isArray(_t)){let At=ht.groups;for(let Lt=0,Yt=At.length;Lt<Yt;Lt++){let wt=At[Lt],Wt=_t[wt.materialIndex];Wt&&Wt.visible&&A.push(v,ht,Wt,H,Be.z,wt,I)}}else _t.visible&&A.push(v,ht,_t,H,Be.z,null,I)}}}let ct=v.children;for(let St=0,ht=ct.length;St<ht;St++)Xo(ct[St],I,H,B)}function Uc(v,I,H,B){let{opaque:z,transmissive:ct,transparent:St}=v;b.setupLightsView(H),ge===!0&&J.setGlobalState(C.clippingPlanes,H),B&&ot.viewport(dt.copy(B)),z.length>0&&Dr(z,I,H),ct.length>0&&Dr(ct,I,H),St.length>0&&Dr(St,I,H),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Oc(v,I,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let wt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new Le(1,1,{generateMipmaps:!0,type:wt?pn:dn,minFilter:un,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let ct=b.state.transmissionRenderTarget[B.id],St=B.viewport||dt;ct.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),_t=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(ct),C.getClearColor($),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),vn&&yt.render(H);let Lt=C.toneMapping;C.toneMapping=wn;let Yt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),ge===!0&&J.setGlobalState(C.clippingPlanes,B),Dr(v,H,B),Ut.updateMultisampleRenderTarget(ct),Ut.updateRenderTargetMipmap(ct),de.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Wt=0,xe=I.length;Wt<xe;Wt++){let re=I[Wt],{object:ie,geometry:Ve,material:bt,group:Ye}=re;if(bt.side===nn&&ie.layers.test(B.layers)){let Qt=bt.side;bt.side=Je,bt.needsUpdate=!0,Bc(ie,H,B,Ve,bt,Ye),bt.side=Qt,bt.needsUpdate=!0,wt=!0}}wt===!0&&(Ut.updateMultisampleRenderTarget(ct),Ut.updateRenderTargetMipmap(ct))}C.setRenderTarget(ht,_t,At),C.setClearColor($,ft),Yt!==void 0&&(B.viewport=Yt),C.toneMapping=Lt}function Dr(v,I,H){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ct=v.length;z<ct;z++){let St=v[z],{object:ht,geometry:_t,group:At}=St,Lt=St.material;Lt.allowOverride===!0&&B!==null&&(Lt=B),ht.layers.test(H.layers)&&Bc(ht,I,H,_t,Lt,At)}}function Bc(v,I,H,B,z,ct){G!==null&&z.isNodeMaterial&&G.setObject(v,z),v.onBeforeRender(C,I,H,B,z,ct),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(C,I,H,B,v,ct),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=Je,z.needsUpdate=!0,C.renderBufferDirect(H,I,B,z,v,ct),z.side=wi,z.needsUpdate=!0,C.renderBufferDirect(H,I,B,z,v,ct),z.side=nn):C.renderBufferDirect(H,I,B,z,v,ct),v.onAfterRender(C,I,H,B,z,ct)}function zc(v){let I=0;for(let H of v)H.texture!==null&&I++;return I}function ks(v,I,H){I.isScene!==!0&&(I=an);let B=It.get(v),z=b.state.lights,ct=b.state.shadowsArray,St=z.state.version,ht=K.getParameters(v,z.state,ct,I,H,b.state.lightProbeGridArray),_t=K.getProgramCacheKey(ht),At=B.programs;B.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Lt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;B.envMap=w.get(v.envMap||B.environment,Lt),B.envMapRotation=B.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,At===void 0&&(v.addEventListener("dispose",kt),At=new Map,B.programs=At,B.programVariants=new Map);let Yt=At.get(_t);if(Yt!==void 0){if(B.currentProgram===Yt&&B.lightsStateVersion===St)return Vc(v,ht),Yt}else ht.uniforms=K.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,H,ht),v.onBeforeCompile(ht,C),Yt=K.acquireProgram(ht,_t),At.set(_t,Yt),B.uniforms=ht.uniforms;let wt=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=J.uniform),Vc(v,ht),B.needsLights=ud(v),B.lightsStateVersion=St,B.needsLights&&(wt.ambientLightColor.value=z.state.ambient,wt.sunLights.value=z.state.sun,wt.sunLightShadows.value=z.state.sunShadow,wt.directionalLights.value=z.state.directional,wt.directionalLightShadows.value=z.state.directionalShadow,wt.spotLights.value=z.state.spot,wt.spotLightShadows.value=z.state.spotShadow,wt.rectAreaLights.value=z.state.rectArea,wt.ltc_1.value=z.state.rectAreaLTC1,wt.ltc_2.value=z.state.rectAreaLTC2,wt.pointLights.value=z.state.point,wt.pointLightShadows.value=z.state.pointShadow,wt.hemisphereLights.value=z.state.hemi,wt.sunShadowMatrix.value=z.state.sunShadowMatrix,wt.sunShadowCascade.value=z.state.sunShadowCascade,wt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,wt.spotLightMatrix.value=z.state.spotLightMatrix,wt.spotLightMap.value=z.state.spotLightMap,wt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=zc(b.state.lightProbeGridArray),B.currentProgram=Yt,B.uniformsList=null,Yt}function ld(v,I,H,B,z){let ct=It.get(v),St=ct.currentProgram.id+","+B+","+z,ht=ct.programVariants.get(St);return ht===void 0?(ht=ks(v,I,H),ct.programVariants.set(St,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=B,ct.toneMapping=z),ht}function kc(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Cs.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Vc(v,I){let H=It.get(v);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function cd(v,I,H,B,z){I.isScene!==!0&&(I=an),Ut.resetTextureUnits();let ct=I.fog,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,ht=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Zt.workingColorSpace,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,At=w.get(B.envMap||St,_t),Lt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Yt=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),wt=!!H.morphAttributes.position,Wt=!!H.morphAttributes.normal,xe=!!H.morphAttributes.color,re=wn;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(re=C.toneMapping);let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ve=ie!==void 0?ie.length:0,bt=It.get(B),Ye=b.state.lights;if(ge===!0&&(_n===!0||v!==Q)){let ae=v===Q&&B.id===W;J.setState(B,v,ae)}let Qt=!1,Ni=!1;B.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ye.state.version||z.isBatchedMesh&&bt.batching===!1||!z.isBatchedMesh&&bt.batching===!0||z.isBatchedMesh&&bt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&bt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&bt.instancing===!1||!z.isInstancedMesh&&bt.instancing===!0||z.isSkinnedMesh&&bt.skinning===!1||!z.isSkinnedMesh&&bt.skinning===!0||z.isInstancedMesh&&bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&bt.instancingMorph===!1&&z.morphTexture!==null||bt.envMap!==At||B.fog===!0&&bt.fog!==ct||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==J.numPlanes||bt.numIntersection!==J.numIntersection)||bt.vertexAlphas!==Lt||bt.vertexTangents!==Yt||bt.morphTargets!==wt||bt.morphNormals!==Wt||bt.morphColors!==xe||bt.morphTargetsCount!==Ve||bt.numLightProbeGrids!==zc(b.state.lightProbeGridArray)?Qt=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==re)&&(Ni=!0):(Qt=!0,bt.__version=B.version);let Ge=bt.currentProgram;(Qt===!0||Ni===!0)&&(Ge=Ni===!0?ld(B,I,z,ht,re):ks(B,I,z),G&&B.isNodeMaterial&&G.onUpdateProgram(B,Ge,bt));let Nr=!1,di=!1,Fi=!1,jt=Ge.getUniforms(),Ie=bt.uniforms;if(ot.useProgram(Ge.program)&&(Nr=!0,di=!0,Fi=!0),B.id!==W&&(W=B.id,di=!0),Nr||Q!==v){ot.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),jt.setValue(P,"projectionMatrix",v.projectionMatrix),jt.setValue(P,"viewMatrix",v.matrixWorldInverse);let we=jt.map.cameraPosition;we!==void 0&&we.setValue(P,Cn.setFromMatrixPosition(v.matrixWorld)),fe.logarithmicDepthBuffer&&jt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&jt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,di=!0,Fi=!0)}if(bt.needsLights&&(Ye.state.sunShadowMap.length>0&&jt.setValue(P,"sunShadowMap",Ye.state.sunShadowMap,Ut),Ye.state.directionalShadowMap.length>0&&jt.setValue(P,"directionalShadowMap",Ye.state.directionalShadowMap,Ut),Ye.state.spotShadowMap.length>0&&jt.setValue(P,"spotShadowMap",Ye.state.spotShadowMap,Ut),Ye.state.pointShadowMap.length>0&&jt.setValue(P,"pointShadowMap",Ye.state.pointShadowMap,Ut)),z.isSkinnedMesh){jt.setOptional(P,z,"bindMatrix"),jt.setOptional(P,z,"bindMatrixInverse");let ae=z.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),jt.setValue(P,"boneTexture",ae.boneTexture,Ut))}z.isBatchedMesh&&(jt.setOptional(P,z,"batchingTexture"),jt.setValue(P,"batchingTexture",z._matricesTexture,Ut),jt.setOptional(P,z,"batchingIdTexture"),jt.setValue(P,"batchingIdTexture",z._indirectTexture,Ut),jt.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&jt.setValue(P,"batchingColorTexture",z._colorsTexture,Ut));let Pn=H.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&R.update(z,H,Ge),(di||bt.receiveShadow!==z.receiveShadow)&&(bt.receiveShadow=z.receiveShadow,jt.setValue(P,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(Ie.envMapIntensity.value=I.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=kg()),di){if(jt.setValue(P,"toneMappingExposure",C.toneMappingExposure),bt.needsLights&&hd(Ie,Fi),ct&&B.fog===!0&&rt.refreshFogUniforms(Ie,ct),rt.refreshMaterialUniforms(Ie,B,xt,Et,b.state.transmissionRenderTarget[v.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ae=T,we=0;for(let Vn of b.state.lightProbeGridArray)Vn.texture!==null&&(ae.textures[we]=Vn.texture,ae.min[we]=Vn.boundingBox.min,ae.max[we]=Vn.boundingBox.max,ae.resolution[we]=Vn.resolution,ae.intensity[we]=Vn.intensity,we++);for(let Vn in ae)ae[Vn].length=we;Ie.probesSH.value=ae.textures,Ie.probesMin.value=ae.min,Ie.probesMax.value=ae.max,Ie.probesResolution.value=ae.resolution,Ie.probesIntensity.value=ae.intensity}Cs.upload(P,kc(bt),Ie,Ut)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Cs.upload(P,kc(bt),Ie,Ut),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&jt.setValue(P,"center",z.center),jt.setValue(P,"modelViewMatrix",z.modelViewMatrix),jt.setValue(P,"normalMatrix",z.normalMatrix),jt.setValue(P,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ae=B.uniformsGroups;for(let we=0,Vn=ae.length;we<Vn;we++){let Hc=ae[we];pt.update(Hc,Ge),pt.bind(Hc,Ge)}}return Ge}function hd(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function ud(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,I,H){let B=It.get(v);B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),It.get(v.texture).__webglTexture=I,It.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let H=It.get(v);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,H=0){j=v,X=I,k=H;let B=null,z=!1,ct=!1;if(v){let ht=It.get(v);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(P.FRAMEBUFFER,ht.__webglFramebuffer),dt.copy(v.viewport),vt.copy(v.scissor),Ht=v.scissorTest,ot.viewport(dt),ot.scissor(vt),ot.setScissorTest(Ht),W=-1;return}else if(ht.__webglFramebuffer===void 0)Ut.setupRenderTarget(v);else if(ht.__hasExternalTextures)Ut.rebindTextures(v,It.get(v.texture).__webglTexture,It.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Lt=v.depthTexture;if(ht.__boundDepthTexture!==Lt){if(Lt!==null&&It.has(Lt)&&(v.width!==Lt.image.width||v.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(v)}}let _t=v.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let At=It.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(At[I])?B=At[I][H]:B=At[I],z=!0):v.samples>0&&Ut.useMultisampledRTT(v)===!1?B=It.get(v).__webglMultisampledFramebuffer:Array.isArray(At)?B=At[H]:B=At,dt.copy(v.viewport),vt.copy(v.scissor),Ht=v.scissorTest}else dt.copy(Ct).multiplyScalar(xt).round(),vt.copy(ee).multiplyScalar(xt).round(),Ht=he;if(H!==0&&(B=L),ot.bindFramebuffer(P.FRAMEBUFFER,B)&&ot.drawBuffers(v,B),ot.viewport(dt),ot.scissor(vt),ot.setScissorTest(Ht),z){let ht=It.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,H)}else if(ct){let ht=I;for(let _t=0;_t<v.textures.length;_t++){let At=It.get(v.textures[_t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+_t,At.__webglTexture,H,ht)}}else if(v!==null&&H!==0){let ht=It.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ht.__webglTexture,H)}W=-1};function Gc(v){let I=It.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=fe.textureFormatReadable(v.format),I.__typeReadable=fe.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,H,B,z,ct,St,ht=0){if(!(v&&v.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let At=ot.getBoundFramebuffer(P.READ_FRAMEBUFFER);ot.bindFramebuffer(P.READ_FRAMEBUFFER,_t);try{let Lt=v.textures[ht],Yt=Lt.format,wt=Lt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ht);let Wt=Gc(Lt);if(Wt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-B&&H>=0&&H<=v.height-z&&P.readPixels(I,H,B,z,it.convert(Yt),it.convert(wt),ct)}finally{ot.bindFramebuffer(P.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(v,I,H,B,z,ct,St,ht=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=It.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(I>=0&&I<=v.width-B&&H>=0&&H<=v.height-z){let At=ot.getBoundFramebuffer(P.READ_FRAMEBUFFER);ot.bindFramebuffer(P.READ_FRAMEBUFFER,_t);let Lt=v.textures[ht],Yt=Lt.format,wt=Lt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ht);let Wt=Gc(Lt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,xe),P.bufferData(P.PIXEL_PACK_BUFFER,ct.byteLength,P.STREAM_READ),P.readPixels(I,H,B,z,it.convert(Yt),it.convert(wt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(P.READ_FRAMEBUFFER,At);let re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Qh(P,re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,xe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ct),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(xe),P.deleteSync(re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,H=0){let B=Math.pow(2,-H),z=Math.floor(v.image.width*B),ct=Math.floor(v.image.height*B),St=I!==null?I.x:0,ht=I!==null?I.y:0;Ut.setTexture2D(v,0),ot.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,St,ht,z,ct),ot.unbindTexture()},this.copyTextureToTexture=function(v,I,H=null,B=null,z=0,ct=0){let St,ht,_t,At,Lt,Yt,wt,Wt,xe,re=v.isCompressedTexture?v.mipmaps[ct]:v.image;if(H!==null)St=H.max.x-H.min.x,ht=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,At=H.min.x,Lt=H.min.y,Yt=H.isBox3?H.min.z:0;else{let jt=Math.pow(2,-z);St=Math.floor(v.width*jt),ht=Math.floor(v.height*jt),v.isDataArrayTexture?_t=re.depth:v.isData3DTexture?_t=Math.floor(re.depth*jt):_t=1,At=0,Lt=0,Yt=0}B!==null?(wt=B.x,Wt=B.y,xe=B.z):(wt=0,Wt=0,xe=0);let ie=it.convert(I.format),Ve=it.convert(I.type),bt;I.isData3DTexture?(Ut.setTexture3D(I,0),bt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ut.setTexture2DArray(I,0),bt=P.TEXTURE_2D_ARRAY):(Ut.setTexture2D(I,0),bt=P.TEXTURE_2D),ot.activeTexture(P.TEXTURE0),ot.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ot.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ot.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Ye=ot.getParameter(P.UNPACK_ROW_LENGTH),Qt=ot.getParameter(P.UNPACK_IMAGE_HEIGHT),Ni=ot.getParameter(P.UNPACK_SKIP_PIXELS),Ge=ot.getParameter(P.UNPACK_SKIP_ROWS),Nr=ot.getParameter(P.UNPACK_SKIP_IMAGES);ot.pixelStorei(P.UNPACK_ROW_LENGTH,re.width),ot.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re.height),ot.pixelStorei(P.UNPACK_SKIP_PIXELS,At),ot.pixelStorei(P.UNPACK_SKIP_ROWS,Lt),ot.pixelStorei(P.UNPACK_SKIP_IMAGES,Yt);let di=v.isDataArrayTexture||v.isData3DTexture,Fi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let jt=It.get(v),Ie=It.get(I),Pn=It.get(jt.__renderTarget),ae=It.get(Ie.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let we=0;we<_t;we++)di&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.get(v).__webglTexture,z,Yt+we),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.get(I).__webglTexture,ct,xe+we)),P.blitFramebuffer(At,Lt,At+St,Lt+ht,wt,Wt,wt+St,Wt+ht,P.DEPTH_BUFFER_BIT,P.NEAREST);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||It.has(v)){let jt=It.get(v),Ie=It.get(I);ot.bindFramebuffer(P.READ_FRAMEBUFFER,V),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,q);for(let Pn=0;Pn<_t;Pn++)di?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,jt.__webglTexture,z,Yt+Pn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,jt.__webglTexture,z),Fi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,ct,xe+Pn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ie.__webglTexture,ct),z!==0?P.blitFramebuffer(At,Lt,At+St,Lt+ht,wt,Wt,wt+St,Wt+ht,P.COLOR_BUFFER_BIT,P.NEAREST):Fi?P.copyTexSubImage3D(bt,ct,wt,Wt,xe+Pn,At,Lt,St,ht):P.copyTexSubImage2D(bt,ct,wt,Wt,At,Lt,St,ht);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Fi?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(bt,ct,wt,Wt,xe,St,ht,_t,ie,Ve,re.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(bt,ct,wt,Wt,xe,re.width,re.height,_t,ie,re.data):P.texSubImage3D(bt,ct,wt,Wt,xe,St,ht,_t,ie,Ve,re):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ct,wt,Wt,St,ht,ie,Ve,re.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ct,wt,Wt,re.width,re.height,ie,re.data):P.texSubImage2D(P.TEXTURE_2D,ct,wt,Wt,St,ht,ie,Ve,re);ot.pixelStorei(P.UNPACK_ROW_LENGTH,Ye),ot.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Qt),ot.pixelStorei(P.UNPACK_SKIP_PIXELS,Ni),ot.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),ot.pixelStorei(P.UNPACK_SKIP_IMAGES,Nr),ct===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(bt),ot.unbindTexture()},this.initRenderTarget=function(v){It.get(v).__webglFramebuffer===void 0&&Ut.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ut.setTextureCube(v,0):v.isData3DTexture?Ut.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ut.setTexture2DArray(v,0):Ut.setTexture2D(v,0),ot.unbindTexture()},this.resetState=function(){X=0,k=0,j=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Ei={"480":{w:3223,h:4834,mean:[.1966,.259,.2672]},"508":{w:3456,h:5184,mean:[.2127,.328,.3512]},"425":{w:3456,h:5184,mean:[.2094,.2094,.2094]},"659":{w:4293,h:3223,mean:[.6739,.6739,.6739]},"914":{w:3242,h:3242,mean:[.2163,.2163,.2163]},"891":{w:3456,h:5184,mean:[.284,.284,.284]},"234":{w:4112,h:2741,mean:[.5116,.5116,.5116]},"74":{w:5184,h:3456,mean:[.3667,.206,.1007]},"809":{w:3456,h:3456,mean:[.116,.3923,.5239]},"172":{w:5328,h:4e3,mean:[.0198,.1032,.3337]},"848":{w:4485,h:3367,mean:[.1726,.1667,.1632]},"165":{w:5184,h:3456,mean:[.7719,.7719,.7719]}};var le=(n,t,e,i,s)=>({o:n,u:t,v:e,mat:i,d:s});function No(n,t,e,i,s,r,a,o,l=""){let c=t-n,h=i-e,d=r-s,u=[];return l.includes("R")||u.push(le([t,e,r],[0,0,-d],[0,h,0],a,o)),l.includes("L")||u.push(le([n,e,s],[0,0,d],[0,h,0],a,o)),l.includes("T")||u.push(le([n,i,r],[c,0,0],[0,0,-d],a,o)),l.includes("B")||u.push(le([n,e,s],[c,0,0],[0,0,d],a,o)),l.includes("F")||u.push(le([n,e,r],[c,0,0],[0,h,0],a,o)),l.includes("K")||u.push(le([t,e,s],[-c,0,0],[0,h,0],a,o)),u}var Ou=(n,t,e,i,s,r,a,o)=>[le([n,e,r],[0,0,s-r],[0,i-e,0],a.wall,o),le([t,e,s],[0,0,r-s],[0,i-e,0],a.wall,o),le([n,e,s],[t-n,0,0],[0,i-e,0],a.end??a.wall,o),le([t,e,r],[n-t,0,0],[0,i-e,0],a.wall,o),...a.ceiling?[le([n,i,s],[t-n,0,0],[0,0,r-s],a.ceiling,o)]:[],...a.floor?[le([n,e,r],[t-n,0,0],[0,0,s-r],a.floor,o*(a.fd??1))]:[]];function Ri(n,{x:t,z:e,yaw:i=0,y0:s=0,h:r,side:a=.5,top:o=.5,foot:l=1.15,depth:c=.34,mat:h,line:d,text:u,d:x=6}){let p=Ei[n],y=r*p.w/p.h,f=y+2*a,m=r+o+l,M=Math.cos(i),E=Math.sin(i),T=(S,D,C)=>[t+S*M+C*E,s+D,e-S*E+C*M],A=(S,D)=>[S*M+D*E,0,-S*E+D*M],b=c,g=[0,m,0];return{patches:[le(T(-f/2,0,0),A(f,0),g,h,x),le(T(f/2,0,-b),A(-f,0),g,h,x),le(T(f/2,0,0),A(0,-b),g,h,x),le(T(-f/2,0,-b),A(0,b),g,h,x),le(T(-f/2,m,0),A(f,0),A(0,-b),h,x)],print:{id:n,w:y,h:r,yaw:i,pos:T(0,l+r/2,.012),n:[E,0,M],line:d,text:u,foot:l,base:T(-y/2,l,.012),solid:{x:t,z:e,yaw:i,hw:f/2,hd:b}}}}var Do=(n,{x:t,y:e,z:i,h:s,line:r,text:a})=>{let o=Ei[n],l=s*o.w/o.h;return{id:n,w:l,h:s,yaw:0,pos:[t,e,i+.012],n:[0,0,1],line:r,text:a,base:[t-l/2,e-s/2,i+.012]}},gc=(n,t)=>{let e=Ei[n.id].mean,i=Math.cos(n.yaw),s=Math.sin(n.yaw);return{shape:"rect",c:[n.pos[0]+.02*s,n.pos[1],n.pos[2]+.02*i],u:[i*n.w/2,0,-s*n.w/2],v:[0,n.h/2,0],emit:e.map(r=>r*t),show:!1}};function Gg(){let n={wall:"petrol",ceiling:"petrolDark",end:"dawn"},t=-78,e=[...Ou(-16,16,0,13,t,8,n,2.2),le([-16,0,8],[32,0,0],[0,0,t-8],"bed",1),le([-1.7,.02,8],[3.4,0,0],[0,0,t-8],"film",3),...No(-14.6,-14.3,11.2,13,t,8,"petrolDark",1.6,"TFK"),...No(14.3,14.6,11.2,13,t,8,"petrolDark",1.6,"TFK")],i=[Ri(480,{x:-6.3,z:-19,yaw:.42,h:5.6,mat:"basalt",line:"dark",text:"Two people walk into the sea before the town is awake."}),Ri(508,{x:6.3,z:-37,yaw:-.42,h:5.6,mat:"basalt",line:"dark",text:"Something large has just gone by."}),Ri(425,{x:-6.3,z:-55,yaw:.42,h:5.6,mat:"basalt",line:"dark",text:"All morning the light is bigger than anything in it."})],s=[{shape:"disc",c:[0,4.9,t+.06],r:5.2,n:[0,0,1],emit:[17,11.2,5.4],show:!0},...[-1,1].map(r=>({shape:"rect",c:[r*15.3,12.7,t/2+4],u:[.45,0,0],v:[0,0,42],emit:[.5,5.4,7],down:!0})),...i.map(r=>gc(r.print,1.6))];return{name:"Morning",patches:[...e,...i.flatMap(r=>r.patches)],lights:s,prints:i.map(r=>r.print),sky:[0,0,0],bounds:[-1.55,1.55,t+.4,5],floorY:.02,spawn:[0,3.5,0],exit:{c:[0,4.9,t],r:5.2,z:t+1.2},mirror:"water"}}function Hg(){let t="plaster",i=[le([-12,0,7],[24,0,0],[0,0,-73],"pavement",7),le([-12,0,7],[0,0,-73],[0,7.4,0],t,5),le([12,0,-66],[0,0,73],[0,7.4,0],t,5),le([-12,0,-66],[24,0,0],[0,9.6,0],t,5),le([12,0,7],[-24,0,0],[0,4.2,0],t,5)],s=[[-10.4,-.6,0,6.5,-13.5,-12.9,"soot"],[1.4,12,0,6.8,-26.6,-26,t],[-12,-2.2,0,8.2,-39.6,-39,t],[1,12,0,6.4,-53.6,-53,t]];for(let l=0;l<13;l++)s.push([-12,12,7.42,7.62,-40.9-l*1,-40.66-l*1,t]);for(let l of s)i.push(...No(...l,5,l[2]===0?"B":""));let r=[Do(659,{x:-5.5,y:3.45,z:-12.9,h:4.7,line:"dark",text:"By noon one of them is dressed and on land, watching the others."}),Do(914,{x:6.7,y:3.55,z:-26,h:4.8,line:"light",text:"The light is so hard now that only their edges get through."}),Do(891,{x:-7.1,y:4.25,z:-39,h:6,line:"light",text:"The sun is standing in the street. They walk past it."}),Do(234,{x:6.5,y:3.45,z:-53,h:4.5,line:"light",text:"Someone runs, and the railings turn into strings."})],a=.4,o=.44;return{name:"Noon",patches:i,boxes:[...s.map(l=>l.slice(0,6)),[-12.4,-12,0,7.4,-66,7],[12,12.4,0,7.4,-66,7],[-12,12,0,4.2,7,7.4]],lights:r.map(l=>gc(l,.8)),prints:r,sky:[.016,.017,.02],sun:{dir:[Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)],col:[5.2,5.1,4.9]},bounds:[-11.6,11.6,-66+.4,5.6],floorY:0,spawn:[0,4.4,0],exit:{c:[0,3.5,-66],r:3.5,z:-66+1.2}}}function Wg(){let e=Ou(-9,9,0,10.5,-104,6,{wall:"tar",ceiling:"tar",floor:"tarFloor",fd:1.4},2.6),i={mat:"tar2",line:"dark"},s=[Ri(74,{x:3.7,z:-21,yaw:-.36,h:4.7,foot:1.1,...i,text:"At dusk every arch is on fire and nobody runs."}),Ri(809,{x:-3.9,z:-43,yaw:.36,h:5.6,foot:1.1,...i,text:"After dark they build a sun of their own, and stand in front of that one too."}),Ri(172,{x:3.8,z:-64,yaw:-.36,h:4.9,foot:1.1,...i,text:"Nobody holds still long enough to be seen. The lights do the drawing."}),Ri(848,{x:-4,z:-83,yaw:.36,h:4.9,foot:1.1,...i,text:"The way home goes round and round."})],r=[];for(let c=0;c<4;c++)r.push({shape:"arch",c:[-8.96,0,-3-c*5.2],u:[0,0,-1],n:[1,0,0],w:3.2,h:6.6,emit:[9.5,3.15,.42],show:!0,tag:"arch"});r.push({shape:"disc",c:[8.94,5.3,-39],r:4.1,n:[-1,0,0],emit:[.12,5.2,8.6],show:!0,tag:"blue"});let a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<22;c++){let h=1.4+o()*6.5,d=-53-o()*18,u=c%2?1:-1;r.push({shape:"rect",c:[u*8.95,.7+o()*7.4,d-h/2],u:[0,0,-u*h/2],v:[0,.022,0],emit:[30,78,170],show:!0,tag:"stroke",seed:o()})}r.push({shape:"disc",c:[0,3.3,-104+.06],r:3.3,n:[0,0,1],emit:[9,9,9],show:!0,tag:"door"});for(let c of s)r.push(gc(c.print,1.5));let l=Array.from({length:9},(c,h)=>({z:-88-h*1.75,r:4.35,seed:h*1.7}));for(let c of l)for(let h=0;h<5;h++){let d=c.seed+h*1.2566,u=3.6+c.r*Math.sin(d);u>.3&&u<10&&r.push({shape:"rect",c:[c.r*Math.cos(d),u,c.z],u:[-Math.sin(d)*.7,Math.cos(d)*.7,0],v:[-Math.cos(d)*.03*0,0,.05],emit:[26,23,19],show:!1,inward:!0})}return{name:"After dark",patches:[...e,...s.flatMap(c=>c.patches)],lights:r,prints:s.map(c=>c.print),rings:l,sky:[0,0,0],bounds:[-8.4,8.4,-104+.4,4.6],floorY:0,spawn:[0,3.6,0],exit:{c:[0,3.3,-104],r:3.3,z:-104+1.2},mirror:"gloss"}}function Xg(){let n=[Ri(165,{x:0,z:-17,h:6.2,side:.06,top:.06,foot:.06,depth:.12,mat:"chalk",line:"light",text:"The last one has both arms up. Go closer: it is a street lamp.",d:6})],t={id:13,w:6.6,h:4.4,yaw:0,pos:[0,2.35,-38+.012],n:[0,0,1],base:[-3.3,.15,-38+.012],line:"light",text:"And you, in front of the sun.",solid:{x:0,z:-38,yaw:0,hw:3.4,hd:.12}};return{name:"White",patches:[le([-40,0,25],[80,0,0],[0,0,-95],"chalkFloor",4),...n.flatMap(i=>i.patches),...No(-3.36,3.36,0,4.61,-38.12,-38,"chalk",6,"B")],lights:[],prints:[n[0].print,t],sky:[1,1,1],bounds:[-13,13,-36,5],floorY:0,spawn:[0,3,0],exit:null}}var Bu={petrol:[.3,.37,.38],petrolDark:[.1,.13,.14],bed:[.02,.05,.055],dawn:[.5,.33,.22],film:[.012,.02,.022],basalt:[.018,.02,.021],plaster:[.8,.8,.795],pavement:[.62,.62,.615],soot:[.022,.022,.023],tar:[.05,.05,.053],tarFloor:[.018,.018,.02],tar2:[.014,.014,.016],chalk:[.93,.93,.925],chalkFloor:[.88,.88,.88]},Ne=[Gg(),Hg(),Wg(),Xg()],Ls=Ei;var xc=[{W:256,H:412,c:[[0,304,191,30],[0,334,191,30],[0,364,72,30],[72,364,72,30],[12,0,72,191],[88,0,33,87],[0,0,12,259],[0,394,139,4],[0,398,139,4],[84,0,2,139],[0,402,139,4],[0,406,139,4],[86,0,2,139],[121,0,30,45],[151,0,30,45],[60,259,4,45],[64,259,4,45],[139,406,30,4],[181,0,30,45],[211,0,30,45],[68,259,4,45],[72,259,4,45],[169,406,30,4],[0,259,30,45],[30,259,30,45],[76,259,4,45],[80,259,4,45],[199,406,30,4]]},{W:448,H:680,c:[[0,0,169,512],[0,512,366,38],[0,550,366,38],[169,0,121,49],[294,588,121,22],[164,588,4,34],[168,588,4,34],[160,623,50,4],[64,588,50,34],[114,588,50,34],[54,588,5,35],[59,588,5,35],[56,623,54,5],[366,550,54,35],[0,588,54,35],[390,0,5,42],[395,0,5,42],[110,623,50,5],[290,0,50,42],[340,0,50,42],[284,588,5,33],[289,588,5,33],[0,623,56,5],[172,588,56,33],[228,588,56,33],[363,676,3,3],[366,676,3,3],[210,623,121,3],[0,628,121,3],[121,628,121,3],[242,628,121,3],[369,676,3,3],[372,676,3,3],[0,631,121,3],[121,631,121,3],[242,631,121,3],[0,634,121,3],[375,676,3,3],[378,676,3,3],[121,634,121,3],[242,634,121,3],[0,637,121,3],[121,637,121,3],[381,676,3,3],[384,676,3,3],[242,637,121,3],[0,640,121,3],[121,640,121,3],[242,640,121,3],[387,676,3,3],[390,676,3,3],[0,643,121,3],[121,643,121,3],[242,643,121,3],[0,646,121,3],[393,676,3,3],[396,676,3,3],[121,646,121,3],[242,646,121,3],[0,649,121,3],[121,649,121,3],[399,676,3,3],[402,676,3,3],[242,649,121,3],[0,652,121,3],[121,652,121,3],[242,652,121,3],[405,676,3,3],[408,676,3,3],[0,655,121,3],[121,655,121,3],[242,655,121,3],[0,658,121,3],[411,676,3,3],[414,676,3,3],[121,658,121,3],[242,658,121,3],[0,661,121,3],[121,661,121,3],[417,676,3,3],[420,676,3,3],[242,661,121,3],[0,664,121,3],[121,664,121,3],[242,664,121,3],[423,676,3,3],[426,676,3,3],[0,667,121,3],[121,667,121,3],[242,667,121,3],[0,670,121,3],[429,676,3,3],[432,676,3,3],[121,670,121,3],[242,670,121,3],[0,673,121,3],[121,673,121,3],[435,676,3,3],[438,676,3,3],[242,673,121,3],[0,676,121,3],[121,676,121,3],[242,676,121,3]]},{W:320,H:532,c:[[0,442,287,29],[0,471,287,29],[0,500,48,29],[48,500,48,29],[67,0,48,287],[0,0,67,402],[110,402,50,39],[160,402,50,39],[210,402,4,39],[214,402,4,39],[96,500,50,4],[115,0,41,45],[156,0,41,45],[197,0,4,45],[201,0,4,45],[240,500,41,4],[205,0,47,40],[252,0,47,40],[94,402,4,40],[98,402,4,40],[146,500,47,4],[0,402,47,40],[47,402,47,40],[102,402,4,40],[106,402,4,40],[193,500,47,4]]},{W:384,H:420,c:[[0,0,321,381],[321,0,58,39],[0,381,58,39],[58,381,2,39],[60,381,2,39],[150,381,58,2],[146,381,2,29],[148,381,2,29],[208,381,42,2],[62,381,42,29],[104,381,42,29]]}];var li={stranger:{photo:703,box:[.465,.09,.72,.995],w:465,h:1100},pairL:{photo:914,box:[.11,.175,.41,.83],w:503,h:1100},pairR:{photo:914,box:[.32,.2,.52,.83],w:349,h:1100},street:{photo:891,box:[.44,.265,.74,.755],w:449,h:1100},bather1:{photo:480,box:[.05,.345,.51,.76],w:813,h:1100},bather2:{photo:480,box:[.54,.27,.97,.76],w:644,h:1100},walker:{photo:659,box:[.57,.505,.652,.7759999999999999],w:352,h:873},wader:{photo:659,box:[.1,.563,.138,.682],w:163,h:383},child1:{photo:659,box:[.16399999999999998,.584,.19,.664],w:112,h:258},child2:{photo:659,box:[.196,.578,.222,.6579999999999999],w:112,h:258},leap:{photo:198,box:[.53,.06,.77,.99],w:426,h:1100},woman:{photo:74,box:[.395,.31,.62,1],w:538,h:1100},waiter:{photo:74,box:[.605,.345,.685,.7],w:304,h:899},crowd:{photo:809,box:[0,.44,.88,1],w:1414,h:900},listener:{photo:172,box:[.09,.08,.45,.78],w:754,h:1099},spinner:{photo:848,box:[.3,.34,.66,1],w:799,h:1100},runner:{photo:234,box:[.455,.275,.575,.72],w:365,h:900},lamp:{photo:165,box:[.31,.2,.69,1],w:784,h:1100},boat:{photo:425,box:[.32,.69,.64,.775],w:753,h:300}};var pe={uEye:{value:new U},uTime:{value:0},uExp:{value:1},uRes:{value:new Nt(1,1)},uMir:{value:0},uLampP:{value:Array.from({length:5},()=>new Xt)},uLampC:{value:Array.from({length:5},()=>new U)},uFog:{value:new Xt(0,0,0,0)},uNoise:{value:null},uYou:{value:new Xt},uSun:{value:new U(0,1,0)},uSunC:{value:new U},uShadow:{value:null},uShadowM:{value:new se},uYouMask:{value:null},uLift:{value:0}},$i=`
uniform vec3 uEye; uniform float uTime, uExp, uMir, uLift; uniform vec2 uRes; uniform vec4 uLampP[5]; uniform vec3 uLampC[5]; uniform vec4 uFog;
vec3 enc(vec3 c){ c = clamp(c, 0., 1.); return mix(1.055*pow(c, vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); }
vec3 film(vec3 x){ x = max(x*uExp, 0.); return (x*(2.51*x + .03))/(x*(2.43*x + .59) + .14); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
// Light scattered toward the eye by the air in front of p: the closed form of 1/d^2 along the view ray, for each lamp.
vec3 air(vec3 p){
  vec3 d = p - uEye, s = vec3(0.); float L = length(d); d /= L;
  for (int i = 0; i < 5; i++) { if (uLampP[i].w <= 0.) break; vec3 l = uLampP[i].xyz - uEye; float b = dot(l, d), h = sqrt(max(dot(l, l) - b*b, uLampP[i].w*uLampP[i].w)); s += uLampC[i]*(atan((L - b)/h) + atan(b/h))/h; }
  return s;
}
vec4 show(vec3 c, vec3 p){ float k = 1. - exp(-uFog.w*max(0., length(p - uEye) - 5.)); c = mix(c + air(p), uFog.rgb, k); return vec4(enc(film(c) + uLift) + (ign(gl_FragCoord.xy) - .5)/200., 1.); }`,zu=`uniform float uMir; attribute vec2 uvl; attribute vec4 mat; varying vec2 vL; varying vec3 vP, vN; varying vec4 vM;
void main(){ vL = uvl; vM = mat; vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }`,Mc=`
uniform sampler2D uLight, uNoise, uYouMask; uniform vec3 uSun, uSunC; uniform vec4 uYou;
#ifdef SUN
uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM;
float sunlit(vec3 p, vec3 n){
  vec4 q = uShadowM*vec4(p + n*.035, 1.); vec3 s = q.xyz*.5 + .5; float a = 0.;
  if (s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) a = 1.; else { vec2 t = vec2(.75/4096.); a = .25*(texture(uShadow, s + vec3(t.x, t.y, 0.)) + texture(uShadow, s + vec3(-t.x, t.y, 0.)) + texture(uShadow, s + vec3(t.x, -t.y, 0.)) + texture(uShadow, s - vec3(t.x, t.y, 0.))); }
  return a;
}
#endif
// The visitor is a stranger too: a flat figure turned square to the sun, tested along the ray from the surface to the light.
float you(vec3 p){
  vec2 f = normalize(uSun.xz); vec3 d = vec3(uYou.xyz) - p; float t = dot(d.xz, f)/length(uSun.xz); if (t < .02 || uYou.w <= 0.) return 0.;
  vec3 h = p + uSun*t; vec2 q = vec2(dot(h.xz - uYou.xz, vec2(-f.y, f.x))/(1.86*FIGA) + .5, (h.y - uYou.y)/1.86); if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) return 0.;
  return textureLod(uYouMask, q, clamp(t*.35, 0., 3.5)).r*uYou.w;
}
vec3 surface(vec3 p, vec3 n, vec3 alb, float id){
  vec2 q = abs(n.y) > .5 ? p.xz : abs(n.x) > .5 ? p.zy : p.xy; vec4 a = texture2D(uNoise, q*.11), b = texture2D(uNoise, q*.83 + a.xy*.03), c = texture2D(uNoise, q*4.1);
  float k = 1. + (a.r - .5)*.10 + (b.g - .5)*.08 + (c.b - .5)*.05;
  if (id > .5 && id < 1.5) { vec2 g = q/vec2(1.5, 1.); g.x += .5*mod(floor(g.y), 2.); vec2 f = abs(fract(g) - .5)*vec2(1.5, 1.), w = fwidth(q)*1.2 + .004; vec2 e = smoothstep(vec2(.75, .5) - w, vec2(.75, .5) - .001, f); k *= 1. - .34*max(e.x, e.y)*clamp(.012/max(w.x, w.y)*2., 0., 1.); k += (texture2D(uNoise, floor(g)*.37).r - .5)*.10; }
  if (id > 1.5 && id < 2.5) { float s = fract(q.x/.62), w = fwidth(q.x/.62) + .004; k *= 1. - .30*(1. - smoothstep(0., w*1.6, min(s, 1. - s)))*clamp(.03/w, 0., 1.); k += (texture2D(uNoise, vec2(floor(q.x/.62)*.071, q.y*.02)).g - .5)*.16; }
  return alb*k; }`,Zg=$i+Mc+`
varying vec2 vL; varying vec3 vP, vN; varying vec4 vM;
void main(){ vec3 L = texture2D(uLight, vL).rgb;
#ifdef SUN
  float c = dot(vN, uSun); if (c > 0.) { float s = sunlit(vP, vN); if (s > 0.) L += uSunC*c*s*(1. - .97*you(vP)); }
#endif
  gl_FragColor = show(surface(vP, vN, vM.rgb, vM.a)*L, vP); }`,Jg=$i+Mc+`
uniform sampler2D uMirror; uniform float uWater; varying vec2 vL; varying vec3 vP, vN; varying vec4 vM;
void main(){ vec3 V = uEye - vP; float D = length(V); V /= D; vec2 r = vec2(0.), q = vP.xz;
  if (uWater > .5) {   // three crossing swells of noise, fading with distance so the far water lies flat
    r += texture2D(uNoise, q*.055 + vec2(uTime*.006, uTime*.011)).rg - .5; r += .6*(texture2D(uNoise, q*.17 - vec2(uTime*.013, uTime*.009)).gb - .5); r += .35*(texture2D(uNoise, q*.6 + vec2(-uTime*.03, uTime*.026)).br - .5); r *= 1.25/(1. + D*.035); if (vM.a > 2.5) r *= .16;
  } else r = (texture2D(uNoise, q*.35).rg - .5)*.10;
  vec2 uv = gl_FragCoord.xy/uRes + r*vec2(.012, uWater > .5 ? .055 : .012); float f = pow(1. - clamp(V.y + r.x*.12, 0., 1.), 5.);
  vec3 R = texture2D(uMirror, uv).rgb; if (uWater < .5) { float k = .004 + .012*clamp(D*.04, 0., 1.); R = (R*2. + texture2D(uMirror, uv + vec2(0., k)).rgb + texture2D(uMirror, uv - vec2(0., k)).rgb)*.25; }
  float F = uWater > .5 ? (vM.a > 2.5 ? .30 + .70*pow(f, .8) : .06 + .94*f) : .10 + .62*f; vec3 c = surface(vP, vN, vM.rgb, vM.a)*texture2D(uLight, vL).rgb*(1. - F);
  gl_FragColor = show(c, vP); vec3 g = gl_FragColor.rgb; g = 1. - (1. - g)*(1. - R*F*(uWater > .5 ? vec3(.86, .95, .96) : vec3(1.))); gl_FragColor.rgb = g + (ign(gl_FragCoord.xy + 7.) - .5)/220.; }`,$g="attribute vec4 emit, info; varying vec4 vE, vI; varying vec2 vQ; varying vec3 vP; void main(){ vE = emit; vI = info; vQ = uv; vP = position; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }",Kg=$i+`uniform sampler2D uNoise; varying vec4 vE, vI; varying vec2 vQ; varying vec3 vP;
void main(){ float a = 1.; vec3 e = vE.rgb; vec2 q = vQ;
  if (vI.x < .5) { float r = length(q), w = fwidth(r); a = 1. - smoothstep(1. - w*1.5, 1., r); float n = texture2D(uNoise, q*.16 + vec2(uTime*.003, -uTime*.002)).r; e *= (.80 + .20*sqrt(max(0., 1. - r*r)))*(.93 + .14*n); if (e.b > e.r*8.) e = mix(vec3(.0, .75, 1.5), vec3(5., 9., 11.), smoothstep(1.05, .25, length(q - vec2(-.22, .18)) + (n - .5)*.5)); if (e.r > e.b*1.6) e *= mix(vec3(1., .74, .46), vec3(1.), smoothstep(-1.15, .15, q.y)); }
  else if (vI.x < 1.5) { vec2 p = q*vI.yz; float r = vI.y*.5, h = vI.z - r, d = p.y > h ? length(p - vec2(0., h)) - r : abs(p.x) - r, w = fwidth(d); a = 1. - smoothstep(-w, 0., d); float up = clamp(p.y/vI.z, 0., 1.), n = texture2D(uNoise, vec2(p.x*.05 + vI.w, p.y*.016 - uTime*.02)).r; float st = texture2D(uNoise, vec2(p.x*.9 + vI.w, p.y*.05)).g, k = up + (n - .5)*.5 + (st - .5)*.35, side = 1. - smoothstep(-.55, .0, d); e = mix(vec3(.55, .055, .0), vec3(2.1, .52, .015), smoothstep(-.05, .35, k)); e = mix(e, vec3(6., 3.6, .9), smoothstep(.35, .85, k)*(.35 + .65*side)); e *= .8 + .5*st; }
  else if (vI.x < 2.5) { float s = fract(vI.w*7.3 + uTime*(.035 + .05*fract(vI.w*31.))), k = q.x*.5 + .5, w = vI.y; float h = smoothstep(0., .02, s*1.35 - k)*smoothstep(0., .4, k + 1.25 - s*1.35); float dash = smoothstep(.25, .45, abs(fract(k*w*9.) - .5)*2. + .28); a = h*mix(1., dash, .75); a *= smoothstep(1., .35, abs(q.y)); if (a < .01) discard; gl_FragColor = vec4(enc(film(e*.12)), a); return; }
  else if (vI.x < 3.5) { float g = atan(q.y, q.x)/6.2831853 + vI.w*.13 + uTime*vI.z; float s = fract(g*5.), t = fract(g*13. + vI.w); a = smoothstep(.0, .5, s)*step(s, .985)*(.55 + .45*t); if (a < .02) discard; gl_FragColor = vec4(enc(film(e*a)), a); return; }
  else { float r = length(q), w = fwidth(r), n = texture2D(uNoise, vec2(atan(q.y, q.x)*.6, r*.13 - uTime*.006)).r; float c = exp(-max(0., r - .72)*9.)*(.55 + .9*n); float in_ = 1. - smoothstep(.72 - w*1.5, .72, r); gl_FragColor = vec4(mix(vec3(1.), vec3(0.), in_), in_ + (1. - in_)*c*.0); a = in_; if (a < .004) discard; gl_FragColor = vec4(vec3(0.), a); return; }
  if (a < .004) discard; gl_FragColor = vec4(show(e, vP).rgb, a); }`,jg=$i+Mc+`uniform sampler2D uPhoto; uniform float uOn, uAim; uniform vec3 uN; varying vec2 vQ; varying vec3 vP;
void main(){ vec3 c = texture2D(uPhoto, vQ).rgb; float s = 1.;
#ifdef SUN
  s = mix(.80, 1., sunlit(vP, uN)*(1. - you(vP)));
#endif
  gl_FragColor = vec4(enc(c*s*uOn) + (ign(gl_FragCoord.xy) - .5)/255., 1.); }`,br="varying vec2 vQ; varying vec3 vP; void main(){ vQ = uv; vP = (vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(position, 1.); }",_c=$i+"uniform sampler2D uMap; uniform vec3 uInk; uniform float uOn; varying vec2 vQ; varying vec3 vP; void main(){ float a = texture2D(uMap, vQ).a*uOn; if (a < .004) discard; gl_FragColor = vec4(uInk, a); }",Qg=`uniform vec3 uAt; uniform vec2 uSize; uniform vec3 uEye; uniform float uFlip; varying vec2 vQ; varying vec3 vP;
void main(){ vQ = vec2(uFlip > 0. ? uv.x : 1. - uv.x, uv.y); vec2 f = normalize(uEye.xz - uAt.xz); vP = uAt + vec3(f.y, 0., -f.x)*position.x*uSize.x + vec3(0., position.y*uSize.y, 0.); gl_Position = projectionMatrix*viewMatrix*modelMatrix*vec4(vP, 1.); }`,tx=$i+`uniform sampler2D uMask, uNoise; uniform float uGone; uniform vec3 uBody; varying vec2 vQ; varying vec3 vP;
void main(){ float m = texture2D(uMask, vQ).r, a = smoothstep(.35, .65, m); if (uGone > 0.) { float in_ = textureLod(uMask, vQ, 5.2).r*.55 + textureLod(uMask, vQ, 6.4).r*.45 + (texture2D(uNoise, vQ*vec2(.25, .6) + vec2(0., -uTime*.012)).r - .5)*.16; a *= smoothstep(uGone*1.15 - .10, uGone*1.15, in_ + .06); } if (a < .01) discard; gl_FragColor = vec4(show(uBody, vP).rgb, a); }`,ci=(n,t,e,i={})=>new De({vertexShader:t,fragmentShader:n,uniforms:{...pe,...e},...i}),ex=n=>Bu[n],nx=new Set(["bed","film","tarFloor"]),ix=n=>n==="pavement"?1:n==="petrol"||n==="dawn"||n==="petrolDark"?2:n==="film"?3:0;function ku(n,t,e){let i=xc[t],s=n.patches.length,r=[],a=[],o=[],l=[],c=[],h=0;for(let u=0;u<s;u++){let x=n.patches[u];if(!e(x))continue;let{o:p,u:y,v:f}=x,[m,M,E,T]=i.c[u],A=new U(...y).cross(new U(...f)).normalize(),b=(m+.5)/i.W,g=(m+E-.5)/i.W,S=(M+.5)/i.H,D=(M+T-.5)/i.H;for(let[C,N]of[[0,0],[1,0],[1,1],[0,1]])r.push(p[0]+y[0]*C+f[0]*N,p[1]+y[1]*C+f[1]*N,p[2]+y[2]*C+f[2]*N),a.push(A.x,A.y,A.z),o.push(C?g:b,N?D:S),l.push(...ex(x.mat),ix(x.mat));c.push(h,h+1,h+2,h,h+2,h+3),h+=4}let d=new tn;return d.setAttribute("position",new _e(r,3)),d.setAttribute("normal",new _e(a,3)),d.setAttribute("uvl",new _e(o,2)),d.setAttribute("mat",new _e(l,4)),d.setIndex(c),d}function sx(n){let t=[],e=[],i=[],s=[],r=[],a=0,o=(c,h,d,u,x,p)=>{for(let[y,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.push(c[0]+h[0]*y+d[0]*f,c[1]+h[1]*y+d[1]*f,c[2]+h[2]*y+d[2]*f),e.push(...u(y,f)),i.push(...x,1),s.push(...p);r.push(a,a+1,a+2,a,a+2,a+3),a+=4};for(let c of n.lights)if(c.show)if(c.shape==="disc"){let h=Math.abs(c.n[2])>.5?[c.r,0,0]:[0,0,c.r],d=c.n.map((u,x)=>c.c[x]+u*.012);o(d,h,[0,c.r,0],(u,x)=>[u,x],c.emit,[0,0,0,0])}else c.shape==="arch"?o([c.c[0]+.012,c.h/2,c.c[2]],[0,0,-c.w/2],[0,c.h/2,0],(h,d)=>[h*.5,d*.5+.5],c.emit,[1,c.w,c.h,c.c[2]*.13]):o(c.c,c.u,[0,.06,0],(h,d)=>[h,d],c.emit,[2,Math.hypot(...c.u)*2,0,c.seed]);for(let c of n.rings??[]){let h=c.r*.045;for(let d=0;d<72;d++)for(let[u,x,p]of[[0,0,1]]){let y=d/72*6.28318531,f=(d+1)/72*6.28318531;for(let[m,M,E]of[[y,c.r,.14],[f,c.r,.14],[f,c.r,-.14],[y,c.r,-.14]])t.push(M*Math.cos(m),3.6+M*Math.sin(m),c.z+E),e.push(Math.cos(m),Math.sin(m)),i.push(16,13.6,10.8,1),s.push(3,0,(c.seed%2>1?1:-1)*(.035+.012*(c.seed%3)),c.seed);r.push(a,a+1,a+2,a,a+2,a+3),a+=4}}if(n.name==="Noon"&&o([0,n.exit.c[1],n.exit.c[2]+.02],[n.exit.r/.72,0,0],[0,n.exit.r/.72,0],(c,h)=>[c,h],[0,0,0],[4,0,0,0]),!a)return null;let l=new tn;return l.setAttribute("position",new _e(t,3)),l.setAttribute("uv",new _e(e,2)),l.setAttribute("emit",new _e(i,4)),l.setAttribute("info",new _e(s,4)),l.setIndex(r),l}function vc(n,t,e,i=0,s=0,r=0){let a=Math.cos(n.yaw),o=Math.sin(n.yaw),l=new en(t,e);return l.applyMatrix4(new se().makeRotationY(n.yaw)),l.translate(n.pos[0]+a*i+o*r,n.pos[1]+s,n.pos[2]-o*i+a*r),l}function Vu(n,t,e,{ink:i=[1,1,1],ppm:s=230,font:r='500 {}px "Familjen Grotesk"',leading:a=1.22}={}){let o=document.createElement("canvas"),l=o.getContext("2d"),c=Math.round(t*s),h=e*s,d=r.replace("{}",h.toFixed(1));l.font=d;let u=[],x="";for(let y of n.split(" ")){let f=x?x+" "+y:y;l.measureText(f).width>c&&x?(u.push(x),x=y):x=f}u.push(x),o.width=c,o.height=Math.ceil(h*a*u.length+h*.3),l.font=d,l.fillStyle="#fff",l.textBaseline="alphabetic",u.forEach((y,f)=>l.fillText(y,0,h*(.95+f*a)));let p=new Xi(o);return p.generateMipmaps=!0,p.minFilter=un,p.anisotropy=16,{t:p,w:t,h:o.height/s}}var rx=[[[0,4.9,-78,4.4,[.7,.36,.12]]],[],[[-8.9,3.4,-3,2,[.045,.013,.001]],[-8.9,3.4,-11,2.4,[.05,.015,.001]],[8.9,5.3,-39,3.4,[.001,.055,.1]],[0,3.3,-104,3,[.16,.155,.15]],[0,4,-62,8,[.004,.016,.05]]],[]],ax=[.66,.4,.95,2.6],yc=[[[0,.02,-70],[0,.02,-74]],[[3.2,0,-21],[-5.5,0,-34],[3.5,0,-48],[0,0,-62]],[[-1,0,-30],[1,0,-52],[-.6,0,-73],[0,0,-99]],[]],ox=[[],[],[],[["pairL",-5.4,-35.5,1.84,1],["pairR",-4.5,-35.9,1.72,1],["street",5,-35.2,1.86,1],["woman",6.3,-36.4,1.74,-1],["walker",-7.6,-37.5,1.82,1],["wader",8.3,-38.2,1.8,1],["runner",-10.4,-34,1.85,1],["child1",-6.4,-37,1.25,1],["child2",7.3,-37.4,1.2,1],["waiter",10.6,-35.4,1.84,1]]],Fo=class{constructor(t,e){this.r=t,this.figs=e,this.halls=[],this.mirror=null,this.shadowReady=!1}async light(t){let e=await fetch(`data/light${t}.bin`);if(!e.ok)throw Error("light "+e.status);let i=xc[t],s=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=new Hi(new Uint32Array(s),i.W,i.H,hr,cr);return r.internalFormat="RGB9_E5",r.minFilter=r.magFilter=Te,r.generateMipmaps=!1,r.needsUpdate=!0,r}async hall(t,e){return this.halls[t]??=this.make(t,e)}async make(t,e){let i=Ne[t],s=await this.light(t),r=new _i,a=new ri,o=!!i.sun;r.add(a),r.matrixWorldAutoUpdate=!0;let l={FIGA:(li.stranger.w/li.stranger.h).toFixed(4),...o?{SUN:1}:{}},c={i:t,h:i,scene:r,root:a,prints:[],people:[],air:rx[t]},h=(p,y,f=0)=>{let m=new ze(p,y);return m.frustumCulled=!1,m.renderOrder=f,m.matrixAutoUpdate=!1,a.add(m),m},d=p=>nx.has(p.mat);c.body=h(ku(i,t,p=>!d(p)),ci(Zg,zu,{uLight:{value:s}},{defines:l})),i.mirror&&(c.floor=h(ku(i,t,d),ci(Jg,zu,{uLight:{value:s},uMirror:{value:null},uWater:{value:i.mirror==="water"?1:0}},{defines:l}))),o&&this.shadow(i,c.body.geometry);let u=sx(i);u&&h(u,ci(Kg,$g,{},{transparent:!0,side:nn,depthWrite:!1}),1);for(let p of i.prints){if(p.id===13){c.you=p,c.prints.push({...p,mesh:null});let E=Vu(p.text,p.w,.42);h(new en(E.w,E.h*2.3).rotateX(-Math.PI/2).translate(p.pos[0],.006,p.pos[2]+.6+E.h*1.15),ci(_c,br,{uMap:{value:E.t},uInk:{value:new U(.055,.055,.06)},uOn:{value:1}},{transparent:!0,depthWrite:!1}),4);continue}let y={...p,on:{value:1}};if(i.sun){let E=h(vc(p,p.w+.5,p.h+.5,.05,-.1,-.008),ci($i+"varying vec2 vQ; varying vec3 vP; uniform vec2 uS; void main(){ vec2 d = abs(vQ - .5)*uS - uS*.5 + .25; float k = length(max(d, 0.)); gl_FragColor = vec4(0., 0., 0., .5*exp(-k*k*70.)); }",br,{uS:{value:new Nt(p.w+.5,p.h+.5)}},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),2);E.name="contact"}y.mesh=h(vc(p,p.w,p.h,0,0,i.sun?.03:0),ci(jg,br,{uPhoto:{value:e(p.id)},uOn:y.on,uN:{value:new U(...p.n)}},{defines:l}),3),y.mesh.userData.print=y;let f=p.line==="dark",m=t===3?.42:p.w>5?.245:.215,M=Vu(p.text,p.w>5?p.w*.8:p.w+.1,m);t===3?h(new en(M.w,M.h*2.3).rotateX(-Math.PI/2).translate(p.pos[0]-(p.w-M.w)/2,.006,p.pos[2]+.6+M.h*1.15),ci(_c,br,{uMap:{value:M.t},uInk:{value:new U(.055,.055,.06)},uOn:{value:1}},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),4):h(vc(p,M.w,M.h,-(p.w-M.w)/2,-p.h/2-.2-M.h/2,.004),ci(_c,br,{uMap:{value:M.t},uInk:{value:new U(...f?[.8,.82,.82]:[.055,.055,.06])},uOn:{value:1}},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),4),c.prints.push(y)}let x=(p,y,f,m=1)=>{let M=li[p],E=new en(1,1).translate(0,.5,0),T={uAt:{value:new U(...y)},uSize:{value:new Nt(f*M.w/M.h,f)},uFlip:{value:m},uMask:{value:this.figs[p]},uGone:{value:0},uBody:{value:new U(.004,.004,.005)}};return{m:h(E,ci(tx,Qg,T,{transparent:!0,side:nn}),5),u:T}};yc[t].length&&(c.stranger={...x("stranger",yc[t][0],1.9),way:yc[t],k:0});for(let[p,y,f,m,M]of ox[t])c.people.push(x(p,[y,0,f],m,M));return i.spawn&&t===3&&(c.fog=[1,1,1,.02]),c}shadow(t,e){let i=new Le(4096,4096,{count:1,format:ur}),s=new Bn(4096,4096,fn);s.compareFunction=_r,s.minFilter=s.magFilter=Te,i.depthTexture=s;let r=new bi,a=new U(...t.sun.dir);r.position.copy(a.clone().multiplyScalar(90)).add(new U(0,0,-30)),r.lookAt(0,0,-30),r.updateMatrixWorld();let o=r.matrixWorldInverse.copy(r.matrixWorld).invert(),l=new Jn;for(let d of[-12.5,12.5])for(let u of[0,9.7])for(let x of[-67,7.5])l.expandByPoint(new U(d,u,x).applyMatrix4(o));r.left=l.min.x,r.right=l.max.x,r.bottom=l.min.y,r.top=l.max.y,r.near=-l.max.z-1,r.far=-l.min.z+1,r.updateProjectionMatrix();let c=new _i,h=new ze(e,new bs({side:nn,colorWrite:!1}));h.frustumCulled=!1,c.add(h),this.r.setRenderTarget(i),this.r.clear(),this.r.render(c,r),this.r.setRenderTarget(null),pe.uShadow.value=s,pe.uShadowM.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),pe.uSun.value.copy(a),pe.uSunC.value.set(...t.sun.col)}enter(t){t.air.concat(Array(5).fill(null)).slice(0,5).forEach((e,i)=>{e?(pe.uLampP.value[i].set(e[0],e[1],e[2],e[3]),pe.uLampC.value[i].set(...e[4])):pe.uLampP.value[i].w=0}),pe.uFog.value.set(...t.fog??[0,0,0,0]),pe.uExp.value=ax[t.i],t.stranger&&(t.stranger.k=0,t.stranger.u.uAt.value.set(...t.stranger.way[0]),t.stranger.u.uGone.value=0)}people(t,e,i,s){let r=t.stranger;if(!r)return;let a=r.u.uAt.value,o=Math.hypot(a.x-e.x,a.z-e.z),l=r.u.uGone,c=!s&&(o<8||e.z<a.z+1);if(l.value=Math.min(1,Math.max(0,l.value+(c?i*.9:-i*.5))),l.value>=1){let h=Math.min(r.way.length-1,r.k+1);h!==r.k&&(r.k=h,a.set(...r.way[h]))}}draw(t,e,i=null,s=.5){let r=this.r,a=t.i===3?16777215:t.i===1?657931:0;if(pe.uEye.value.copy(e.position),t.floor){let o=r.getDrawingBufferSize(new Nt),l=Math.max(2,Math.round(o.x*s)),c=Math.max(2,Math.round(o.y*s));this.mirror??=new Le(l,c,{samples:0,depthBuffer:!0}),(this.mirror.width!==l||this.mirror.height!==c)&&this.mirror.setSize(l,c),t.floor.visible=!1,t.root.scale.y=-1,pe.uEye.value.y*=-1,pe.uMir.value=1,t.root.updateMatrixWorld(!0),r.setRenderTarget(this.mirror),r.setClearColor(a,1),r.clear(),r.render(t.scene,e),t.floor.visible=!0,t.root.scale.y=1,pe.uEye.value.y*=-1,pe.uMir.value=0,t.root.updateMatrixWorld(!0),t.floor.material.uniforms.uMirror.value=this.mirror.texture,pe.uRes.value.copy(o)}r.setRenderTarget(i),r.setClearColor(a,1),r.clear(),r.render(t.scene,e)}};function Gu(n=256){let t=new Uint8Array(n*n*4),e=1234567,i=()=>(e=e*1103515245+12345&2147483647)/2147483647;for(let r=0;r<4;r++){let a=new Float32Array(n*n),o=.5,l=0;for(let d of[8,16,32,64]){let u=Float32Array.from({length:d*d},i);for(let x=0;x<n;x++)for(let p=0;p<n;p++){let y=p/n*d,f=x/n*d,m=y|0,M=f|0,E=y-m,T=f-M;E=E*E*(3-2*E),T=T*T*(3-2*T);let A=u[M*d+m],b=u[M*d+(m+1)%d],g=u[(M+1)%d*d+m],S=u[(M+1)%d*d+(m+1)%d];a[x*n+p]+=o*((A+(b-A)*E)*(1-T)+(g+(S-g)*E)*T)}l+=o,o*=.55}let c=9,h=-9;for(let d of a)c=Math.min(c,d),h=Math.max(h,d);for(let d=0;d<n*n;d++)t[d*4+r]=(a[d]-c)/(h-c)*255}let s=new Hi(t,n,n,mn);return s.wrapS=s.wrapT=xs,s.minFilter=un,s.magFilter=Te,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var Hu=`precision highp float;
uniform sampler2D uPhoto, uNoise, uF0, uF1, uF2, uF3, uF4, uF5, uFb; uniform vec4 uRect, uA, uB, uC, uArr[48], uFig[6]; uniform vec2 uRes, uPtr; uniform float uTime, uOpen, uMix, uAsp, uK; uniform vec3 uGround;
float h1(float x){ return fract(sin(x*127.1)*43758.5453); } float h2(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7)))*43758.5453); }
vec4 nz(vec2 q){ return texture2D(uNoise, q); } float gs(float x, float s){ return exp(-x*x/(s*s)); }
vec3 ph(vec2 q, float l){ return textureLod(uPhoto, vec2(clamp(q.x, .02, .98), clamp(q.y, .01, .99)), l).rgb; }
vec3 srgb(vec3 c){ return mix(1.055*pow(max(c, 0.), vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); }
vec3 pal(vec2 q, float l){ return srgb(ph(q, l)); }
// A figure from the photographs: f = (foot x, foot y, height, width/height). lod softens it.
float fg(sampler2D s, vec2 p, vec4 f, float l){ vec2 v = vec2((p.x - f.x)/(f.z*f.w) + .5, (p.y - f.y)/f.z); vec2 e = step(vec2(0.), v)*step(v, vec2(1.)); return textureLod(s, v, l).r*e.x*e.y; }
float who(int k, vec2 v, float l){ vec2 e = step(vec2(0.), v)*step(v, vec2(1.)); if (e.x*e.y < .5) return 0.; return k == 0 ? textureLod(uF0, v, l).r : k == 1 ? textureLod(uF1, v, l).r : k == 2 ? textureLod(uF2, v, l).r : k == 3 ? textureLod(uF3, v, l).r : k == 4 ? textureLod(uF4, v, l).r : textureLod(uF5, v, l).r; }
float sil(int k, vec2 p, vec2 foot, float H, float l){ float w = k == 0 ? uFig[0].w : k == 1 ? uFig[1].w : k == 2 ? uFig[2].w : k == 3 ? uFig[3].w : k == 4 ? uFig[4].w : uFig[5].w; return who(k, vec2((p.x - foot.x)/(H*w) + .5, (p.y - foot.y)/H), l); }
// Sun on water: threshold noise stretched by perspective, twinkling.
float glit(vec2 p, float hz, float sx, float wid, float t){ float v = max(hz - p.y, .0015), z = .16/v; vec2 g = vec2((p.x - sx)*z*5.2, z*7.5); float a = nz(g*vec2(.09, .21) + vec2(t*.012, t*.05)).r, b = nz(g*vec2(.31, .77) - vec2(t*.02, t*.03)).g, c = nz(g*vec2(.9, 2.1) + t*.05).b; float s = a*.45 + b*.35 + c*.3, k = gs(p.x - sx, wid*(.25 + v*1.5)); return smoothstep(.72 - .42*k, .80 - .30*k, s)*(.15 + .85*k); }
`,lx=`
void main(){ vec2 q = (gl_FragCoord.xy - uRect.xy)/uRect.zw, p = vec2(q.x*uAsp, q.y); vec2 b = max(abs(q - .5) - .5, 0.)*vec2(uAsp, 1.); float d = length(b);
  float r = uOpen*uOpen*3.2, n = nz(p*.35).r*.35; float seen = d <= 0. ? 1. : 1. - smoothstep(r - .18, r, d + n*smoothstep(0., .4, r)); seen *= step(.0005, uOpen);
  vec3 c = uGround; if (seen > 0.) c = mix(c, clamp(world(p, q), 0., 1.), seen);
  if (d <= 0. && uMix > 0.) { vec3 f = srgb(texture2D(uPhoto, q).rgb); c = mix(c, f, uMix); }
  gl_FragColor = vec4(c + (h2(gl_FragCoord.xy + fract(uTime)) - .5)/255., 1.); }`,ne=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),$e=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),wr={480:{figs:["bather1","bather2"],ground:"#04171a",hint:"The tide has pulled them apart. Hold to bring it back in.",init:n=>{n.sep=0,n.sun=0,n.met=0},auto:n=>({x:.33,y:.3,down:n>3}),step(n,t,e){n.t<2.6?n.sep=$e(n.sep,1,1.6,e):n.sep=ne(n.sep+(t.down?-.24:.06)*e*(1-n.met)),n.t>3&&n.sep<.01&&(n.met=1),n.met&&(n.sun=ne(n.sun+e/7)),n.k=n.sun,n.tide=$e(n.tide??0,t.down?1:0,1.2,e),n.A.set(n.sep,n.sun,n.tide,0)},frag:`vec3 world(vec2 p, vec2 q){ float hz = .708, x = p.x, sx = .37, sun = uA.y, sy = mix(.60, .885, 1. - pow(1. - sun, 2.)); float warm = smoothstep(0., .8, sun);
      vec3 sky = mix(vec3(.45, .69, .73), vec3(.03, .52, .60), smoothstep(.70, 1.12, p.y)); vec2 ds = p - vec2(sx, sy); float r = length(ds);
      sky = mix(sky, vec3(1., .80, .52), warm*.85*exp(-r*2.6)); sky = mix(sky, vec3(1., .97, .90), (1. - smoothstep(.066, .069, r))*smoothstep(.0, .12, sun)); sky += warm*vec3(.5, .38, .2)*exp(-r*9.);
      float r1 = .80 + .150*gs(x - .24, .30) + .06*gs(x + .55, .5) + .09*gs(x - 1.35, .45) + (nz(vec2(x*.32, .1)).r - .5)*.045, r2 = .725 + .085*gs(x - .43, .16) + .05*gs(x - 1.05, .3) + .06*gs(x + .3, .28) + (nz(vec2(x*.5, .6)).g - .5)*.03;
      vec3 c = mix(sky, mix(vec3(.17, .50, .56), vec3(.62, .50, .42), warm*.45*exp(-r*1.4)), smoothstep(.0015, -.0015, p.y - r1)); c = mix(c, mix(vec3(.12, .42, .48), vec3(.30, .32, .33), warm*.4), smoothstep(.0015, -.0015, p.y - r2));
      if (p.y < hz) { float v = hz - p.y; vec3 deep = mix(vec3(.06, .20, .24), vec3(.02, .05, .06), smoothstep(0., .35, v)); float g = glit(p, hz, sx, .85 + .4*warm, uTime); float far = smoothstep(.10, .0, v); vec3 hi = mix(vec3(.90, .95, .96), vec3(1., .88, .66), warm*.8); c = mix(deep, hi, clamp(g*1.25 + far*.55*nz(vec2(p.x*3., v*40.)).r, 0., 1.)); c = mix(c, hi, warm*.4*gs(x - sx, .10 + v*.5)); }
      float bob = .006*sin(uTime*1.1), bob2 = .006*sin(uTime*1.1 + 1.7), sp = uA.x*min(.34, uRes.x/uRect.z*uAsp*.5*.56); vec4 a = uFig[0], b = uFig[1]; a.x -= sp; b.x += sp; a.y += bob; b.y += bob2;
      float m = max(fg(uF0, p, a, 0.)*step(a.y + a.z*.36, p.y), fg(uF1, p, b, 0.)*step(b.y + b.z*.36, p.y)); vec3 body = vec3(.075, .045, .035);
      for (int k = 0; k < 2; k++) { vec4 f = k == 0 ? a : b; float wl = f.y + f.z*.37; vec2 u = vec2(p.x + (nz(vec2(p.y*2.6, uTime*.05)).r - .5)*.05*smoothstep(0., .1, wl - p.y), wl + (wl - p.y)*.42); if (p.y < wl) { float dn = (wl - p.y)/.22; m = max(m, (k == 0 ? fg(uF0, u, f, 3.) : fg(uF1, u, f, 3.))*smoothstep(.40 + dn*.26, .46 + dn*.26, nz(vec2(p.x*.55 + float(k)*.3, p.y*4.6 - uTime*.09)).g*.7 + nz(vec2(p.x*1.6, p.y*13. - uTime*.16)).r*.3 + .18*(1. - dn))); } }
      c = mix(c, body, m);
      float fl = .235 + .035*uA.z + .016*sin(uTime*.55) + (nz(vec2(x*.6 + uTime*.004, uTime*.02)).r - .5)*.07; if (p.y < fl + .05) { vec2 mq = vec2(abs(mod(q.x + 1. , 2.) - 1.), min(abs(p.y - (fl - .235) + .010*sin(uTime*.9 + p.x*5.)) + .004, .30)); mq.x = mix(.01, .99, mq.x); mq += (nz(p*.8 + uTime*.012).rg - .5)*.012; vec3 w = srgb(texture2D(uPhoto, mq).rgb); w = mix(w, w*vec3(1.12, .98, .78) + vec3(.08, .05, .0)*w, warm*.7); float e = fl - p.y + (nz(p*vec2(2.1, 1.3) + uTime*.01).g - .5)*.075; c = mix(c, w, smoothstep(-.006, .022, e)); }
      return c; }`},508:{figs:[],ground:"#06262d",fb:!0,hint:"Something large is under the surface. Lead it.",init:n=>{n.x=.33,n.y=.1,n.a=1.57,n.v=.12,n.d=0},auto:n=>({x:.33+.75*Math.sin(n*.62),y:.5+.42*Math.sin(n*.97+1),down:!0}),step(n,t,e){let i=t.x-n.x,s=t.y-n.y,r=Math.atan2(s,i),a=Math.hypot(i,s),o=(r-n.a+9.42478)%6.28318-3.14159;n.a+=ne(o,-1.25*e,1.25*e),n.v=$e(n.v,.1+.3*ne(a*1.6),1.4,e),n.x+=Math.cos(n.a)*n.v*e,n.y+=Math.sin(n.a)*n.v*e,n.d+=n.v*e,n.k=ne(n.d/5.2),n.A.set(n.x,n.y,n.a,n.v),n.B.set(Ds(.75,1,n.k),0,0,0)},fbf:"vec4 feed(vec2 uv, vec2 p){ vec2 w = (nz(p*.45 + uTime*.004).rg - .5)*.0016 + (nz(p*1.9 - uTime*.01).ba - .5)*.0011; vec4 o = textureLod(uFb, uv + w, 0.); o.r *= .9988; vec2 e = p - uA.xy; float c = cos(uA.z), s = sin(uA.z); e = vec2(e.x*c + e.y*s, -e.x*s + e.y*c); float n = nz(p*2.3 + uTime*.05).r; float wake = gs(e.x + .20, .11)*(gs(abs(e.y) - .055, .05) + .5*gs(e.y, .04)) + .55*gs(e.x - .15, .05)*gs(e.y, .05); o.r = min(1.25, o.r + wake*(.02 + .16*smoothstep(.42, .75, n))*smoothstep(.05, .2, uA.w)*1.4); o.g = max(o.g*.97, wake); return o; }",frag:`vec3 world(vec2 p, vec2 q){ vec2 uv = gl_FragCoord.xy/uRes; float f = texture2D(uFb, uv).r; f = max(f, uB.x*1.3); vec2 m = abs(mod(q + 1., 2.) - 1.), dr = (nz(p*.5 + uTime*.006).rg - .5)*.02;
      vec3 foam = srgb(texture2D(uPhoto, clamp(m + dr*(1. - uB.x), .002, .998)).rgb); float n = nz(p*vec2(.8, .6) + vec2(uTime*.004, uTime*.011)).r*.6 + nz(p*3.1 - uTime*.01).g*.4; vec3 deep = mix(vec3(.012, .115, .145), vec3(.05, .37, .43), smoothstep(.25, .8, n)); float net = nz(p*2.2 + dr*6.).r - nz(p*2.2 + dr*6. + .013).r; deep += vec3(.10, .24, .25)*smoothstep(.02, .12, abs(net))*.35;
      vec2 e = p - uA.xy; float c = cos(uA.z), s = sin(uA.z); e = vec2(e.x*c + e.y*s, -e.x*s + e.y*c); float sw = sin(uTime*1.7 + e.x*7.)*.012*smoothstep(.1, -.25, e.x); e.y -= sw; float t = clamp((e.x + .22)/.42, 0., 1.), w = .058*pow(sin(3.14159*pow(t, .72)), .8); float body = max(abs(e.y) - w, max(e.x - .2, -.22 - e.x));
      vec2 fk = vec2(e.x + .235, abs(e.y)); float fluke = max(abs(fk.x + fk.y*.55) - .022*smoothstep(.10, .0, fk.y), fk.y - .09); vec2 fn = vec2(e.x - .055 + (abs(e.y) - .04)*.9, abs(e.y) - .085); float fin = length(fn/vec2(.018, .052)) - 1.; float W = max(smoothstep(.022, -.012, body), max(smoothstep(.016, -.006, fluke), .85*smoothstep(.5, -.2, fin)));
      deep = mix(deep, vec3(.004, .035, .048), W*.93); float a = smoothstep(.10, .85, f*(1.05 + .6*(n - .5))); return mix(deep, foam, a*(1. - W*.72*(1. - uB.x))); }`},425:{figs:["boat"],ground:"#0b0b0b",hint:"Take hold of the sun and pull it under.",init:n=>{n.y=1.12,n.n=0},auto:n=>({x:.33,y:1-n*.11,down:n>1.5}),step(n,t,e){t.down&&n.t>1&&(n.y+=t.dy),n.v=$e(n.v??0,n.y,5,e),n.t<.1&&(n.v=n.y),n.y<.4?n.n=ne(n.n+e/8):n.y-=e*.006,n.y=ne(n.y,-.3,1.2),n.k=n.n,n.A.set(n.v,n.n,0,0)},frag:`float stars(vec2 u){ vec2 g = u*46., i = floor(g), f = fract(g) - .5; float h = h2(i), s = step(.84, h); vec2 o = vec2(h2(i + 3.) - .5, h2(i + 7.) - .5)*.7; float r = length(f - o), b = pow(h2(i + 11.), 5.); return s*(smoothstep(.10 + .22*b, 0., r)*(.65 + 1.6*b))*(.75 + .25*sin(uTime*(1. + 3.*h) + h*40.)); }
      vec3 world(vec2 p, vec2 q){ float hz = .4325, sx = .39, sy = uA.x; float set = smoothstep(hz + .12, hz - .12, sy), nt = smoothstep(.05, .5, uA.y)*set; vec2 d = p - vec2(sx, sy); float r = length(d*vec2(1., .9)); float day = mix(1., .10, set);
        float sky = (.33 - .18*smoothstep(.45, 1.1, p.y))*day + .62*exp(-r*2.7)*mix(1., .55, set) + .5*exp(-r*11.); sky = max(sky, 1. - smoothstep(.052, .054, r)); float sea = .055*day + .015; float v = hz - p.y;
        float g = glit(p, hz, sx, .52 + .3*set, uTime*1.2)*mix(1., .0, smoothstep(hz - .02, hz - .16, sy)); float c = p.y > hz ? sky : sea + .10*exp(-v*9.)*day + g*(.92);
        float band = smoothstep(.16, .0, abs(p.y - hz)); if (nt > 0.) { vec2 rot = p - vec2(sx, hz); float a = uTime*.008; vec2 u = p.y > hz ? rot : vec2(rot.x + (nz(vec2(p.x*.6, p.y*3. - uTime*.03)).r - .5)*.018, -rot.y); u = mat2(cos(a), -sin(a), sin(a), cos(a))*u; float s = stars(u) + stars(u*1.9 + 5.)*.6; float mw = smoothstep(.36, .0, abs(u.x*.62 + u.y*.55 - .08 + (nz(u*.5).r - .5)*.22))*nz(u*1.2).g; s += mw*.62*(.35 + nz(u*2.3).r*nz(u*5.).g) + stars(u*3.7 + 9.)*mw*1.4; c = mix(c, s*(p.y > hz ? 1. : .72) + .02 + .10*gs(p.y - hz, .10), nt); }
        vec4 f = uFig[0]; f.y += .0022*sin(uTime*.9); float b = fg(uF0, p, f, 0.); float wl = f.y + f.z*.13; vec2 u = vec2(p.x + (nz(vec2(p.x*.9, p.y*6. - uTime*.1)).r - .5)*.02, 2.*wl - p.y); if (p.y < wl) b = max(b, fg(uF0, u, f, 1.5)*(.55 + .3*nt)); c = mix(c, .012, b); c += nt*(1.*gs(length(p - vec2(f.x + .012, f.y + f.z*.80)), .0042) + .22*gs(length(p - vec2(f.x + .012, f.y + f.z*.80)), .03));
        return vec3(c)*mix(vec3(1.), vec3(.90, .96, 1.06), nt*.6); }`},659:{figs:["walker","wader","child1","child2","stranger","street"],ground:"#f4f4f4",hint:"They leave when you move. Stay perfectly still.",init:n=>{n.c=0,n.near=0;for(let t=0;t<14;t++)n.arr[t].set(0,0,t%6,Math.random());n.mv=0},auto:n=>({x:n<4?.7+.3*Math.sin(n*2):.7,y:.5,down:!1}),step(n,t,e){n.mv=Math.max(n.mv*Math.exp(-2.2*e),ne(t.speed*2.2));let i=n.t>1.5&&n.mv<.06;n.c=ne(n.c+(i?e/11:-e*.9*n.mv)),n.near=n.c>.985?n.near+e:0,n.k=ne(n.near/3),n.A.set(n.c,n.mv,n.k,0)},frag:`vec3 world(vec2 p, vec2 q){ float hz = .452, c = 1. - .035*smoothstep(1.2, .5, p.y); float v = hz - p.y;
        if (v > 0.) { float w = nz(vec2(p.x*.22 + uTime*.004, v*2.6 + uTime*.012)).r*.6 + nz(vec2(p.x*.8 - uTime*.006, v*9. + uTime*.03)).g*.4; float sea = mix(.62, .22, smoothstep(.45, .72, w)); float foam = smoothstep(.56, .40, w); sea = mix(sea, .93, foam*.9); float wet = .90 - .16*nz(vec2(p.x*.3, v*4.)).r; c = mix(sea, wet, smoothstep(.10, .155, v + (w - .5)*.03)); float dry = .55 - .22*smoothstep(.2, .55, v) + (nz(p*vec2(1.3, 4.)).g - .5)*.16 + (nz(p*vec2(6., 13.)).b - .5)*.12; c = mix(c, dry, smoothstep(.235, .275, v + (nz(vec2(p.x*.3, 0.)).r - .5)*.05 - .04*sin(uTime*.35))); c += .4*smoothstep(.012, .0, v)*(1. - c); }
        c += (h2(floor(gl_FragCoord.xy*.7) + floor(uTime*12.)) - .5)*.05; float dark = 0.;
        for (int k = 0; k < 14; k++) { float fk = float(k), a = h1(fk + 3.), b = h1(fk*1.7 + 9.), z = clamp(uA.x*1.35 - b*.35, 0., 1.), e = z*z*(3. - 2.*z); float H = mix(.050 + .10*b, .60 + .42*a, e*e), side = (fk + .5)/14.*2. - 1.; float x = .66 + side*mix(1.25, 1.02, e) + (a - .5)*.12, y = mix(hz - .035 - .10*b, -.06 - .10*a, e*e); int id = k - (k/6)*6; if (k == 6) { x = .82; } x += .006*sin(uTime*.7 + fk);
          float l = mix(.3, 0., e), m = sil(id, p, vec2(x, y), H, l); float rf = p.y < y ? sil(id, vec2(p.x + (nz(vec2(p.y*7., uTime*.1)).r - .5)*.02, 2.*y - p.y), vec2(x, y), H, 2.)*.62*smoothstep(.55, .0, (y - p.y)/H) : 0.; float haze = mix(.72, 1., e); dark = max(dark, max(m*haze, rf*haze)); }
        return vec3(mix(c, .025, dark)); }`},914:{span:[-1.08,1.86],figs:["pairL","pairR","stranger","street","walker","woman"],ground:"#000",hint:"Carry the light. See who has been standing here.",init:n=>{let t=[[0,.355,.185,.655],[1,.42,.195,.6],[2,1.12,.2,.66],[3,-.38,.16,.74],[4,1.52,.23,.55],[5,-.02,.235,.52],[2,-.78,.22,.6],[3,.8,.255,.47]];t.forEach((e,i)=>n.arr[i].set(e[0]+e[1]*8*0,e[1],e[2],e[3])),n.f=t.map((e,i)=>i<2?1:0)},auto:n=>({x:.4+1.15*Math.sin(n*.42),y:.62+.1*Math.sin(n),down:!1}),step(n,t,e){n.lx=$e(n.lx??.9,t.x,5,e),n.ly=$e(n.ly??.8,ne(t.y,.3,1.05),5,e);let i=0;for(let s=0;s<8;s++){let r=n.arr[s];n.t>2&&Math.abs(r.y-n.lx)<.15&&(n.f[s]=Math.min(1,n.f[s]+e*1.6)),n.f[s]>=1&&i++,n.arr[8+s].set(n.f[s],0,0,0)}i===8&&(n.e=ne((n.e??0)+e/5)),n.k=n.e??0,n.A.set(n.lx,n.ly,n.k,0)},frag:`vec3 world(vec2 p, vec2 q){ float hz = .385, all = uA.z; vec2 L = uA.xy; float c = 0.; vec2 dl = p - L; float lr = length(dl); float glow = .012/(lr*lr + .010);
        float Zl = .62, Xl = (L.x - .5)*Zl/.30, Hl = .95; float gy = hz - p.y;
        if (gy > .004) { float Z = .11/gy, X = (p.x - .5)*Z/.30; vec2 G = vec2(X, Z), D = G - vec2(Xl, Zl); float fall = 1.25/(1. + 5.5*dot(D, D)) + all*.8; vec2 br = vec2(X*1.5, Z*5.); br.x += .5*mod(floor(br.y), 2.); float dash = smoothstep(.30, .62, nz(vec2(X*.42, Z*2.7)).r*.7 + nz(vec2(X*1.9, Z*8.)).g*.42); float jo = smoothstep(.10, .03, abs(fract(br.y) - .5) - .40 + .04*nz(br*.2).r); float lit = fall*(.45 + .75*dash); float sh = 0.;
          for (int k = 0; k < 8; k++) { vec4 a = uArr[k]; float Zi = .11/(hz - a.z), Xi = (a.y - .5)*Zi/.30, s = (Zi - Zl)/(Z - Zl); if (s <= 0. || s > 1.) continue; float xx = mix(Xl, X, s), hh = Hl*(1. - s), Hi = a.w*Zi/.30; float m = sil(int(a.x + .5), vec2((xx - Xi), hh), vec2(0.), Hi*.92, clamp(5.*(1. - s), 0., 4.)); sh = max(sh, m); }
          c = clamp(lit*1.35, 0., 1.)*(1. - sh); c = smoothstep(.10, .62, c); c *= smoothstep(.004, .02, gy)*smoothstep(9., 4., Z); }
        for (int k = 7; k >= 0; k--) { vec4 a = uArr[k]; int id = int(a.x + .5); vec2 f = a.yz; float m = sil(id, p, f, a.w, 0.); vec2 dir = normalize(L - p); float e1 = m*(1. - sil(id, p + dir*.0045, f, a.w, .6)), e2 = m*(1. - sil(id, p + dir*.012 + vec2(0., .003), f, a.w, 2.)); float dd = length(L - (f + vec2(0., a.w*.6))); float near = 1./(1. + 9.*dd*dd), found = uArr[8 + k].x; float rim = (e1*1.5 + e2*.35)*(near*1.7 + found*.35 + all); float hz2 = m*(1. - smoothstep(.0, .010, p.x - f.x + 5.)); c = mix(c, clamp(rim, 0., 1.), smoothstep(.4, .6, m)); }
        c += glow*.55 + .9*smoothstep(.016, .010, lr); return vec3(c); }`},891:{figs:["street"],ground:"#000",hint:"Walk him in front of the sun, and hold him there.",init:n=>{n.x=.4,n.h=0},auto:n=>({x:n<3?.75:.29,y:.4,down:!0}),step(n,t,e){if(n.t>1.2){let r=ne((t.x-n.x)*2.2,-.32,.32);n.x+=r*e,n.wk=$e(n.wk??0,Math.abs(r)*4,6,e)}let s=1-Ds(.004,.085,Math.abs(n.x-.286));n.e=$e(n.e??0,s,3,e),n.h=ne(n.h+(s>.75?e/5.5:-e/4)),n.k=n.h,n.A.set(n.x,n.e,n.h,n.wk??0)},frag:`vec3 world(vec2 p, vec2 q){ vec2 S = vec2(.286, .432), V = vec2(.292, .335); float e = uA.y, tot = smoothstep(.55, 1., e); vec2 d = p - S; float r = length(d), an = atan(d.y, d.x); float open = 1. - .93*e;
        float up = clamp((p.y - .3)/.85, 0., 1.); float sky = mix(1.02, .42, pow(up, 1.3)); sky = mix(sky, .025 + .09*exp(-r*2.2), tot); float cl = smoothstep(.62, .85, nz(p*vec2(.5, 1.1) + vec2(uTime*.002, 0.)).r); sky += cl*.16*(1. - tot)*smoothstep(.75, .95, p.y); float c = sky;
        if (tot > 0.) { vec2 g = p*70., i = floor(g); c += tot*step(.965, h2(i))*smoothstep(.16, 0., length(fract(g) - .5))*.8*smoothstep(.3, .6, p.y); }
        // facades: two walls that run to the vanishing point, with a jagged roofline
        float sl = (V.x - p.x), sr = (p.x - V.x); float nl = nz(vec2(log(max(sl, .004))*.9, .2)).r, nr = nz(vec2(log(max(sr, .004))*.9, .7)).g; float roofL = V.y + sl*(2.9 + 1.4*step(.5, nl) + .5*nl), roofR = V.y + max(sr - .035, 0.)*(1.55 + .9*step(.52, nr) + .4*nr); float wl = step(p.y, roofL)*step(.006, sl), wr = step(p.y, roofR)*step(.04, sr); float win = smoothstep(.62, .7, nz(vec2(log(max(max(sl, sr), .004))*2.3, (p.y - V.y)/max(max(sl, sr), .01)*.35)).b)*.07; float wall = max(wl, wr); c = mix(c, .012 + win*exp(-r*2.)*open, wall);
        float gy = V.y - p.y; if (gy > 0.) { float Z = .10/gy, X = (p.x - V.x)*Z*3.; float row = Z*3.6; vec2 b = vec2(X*1.35 + .5*mod(floor(row), 2.) + h1(floor(row))*.4, row); vec2 f = abs(fract(b) - .5); float ww = clamp(fwidth(row)*1.5, 0., .5); float st = (1. - smoothstep(.40 - ww, .5, f.x))*(1. - smoothstep(.36 - ww, .5, f.y)); float tone = h2(floor(b)); float path = gs(p.x - S.x + (tone - .5)*.05, .035 + gy*.42); c = .010 + st*(path*(.35 + 1.1*tone)*open*1.15 + .03*tone)*smoothstep(0., .015, gy); c += path*.5*open*exp(-gy*16.); }
        float rays = pow(abs(cos(an*7. + .3)), 26.)*.55 + pow(abs(cos(an*11. + 1.1)), 40.)*.35; float s = open*(smoothstep(.040, .020, r) + .55*exp(-r*10.) + rays*exp(-r*7.5)*1.4 + .012/(r + .02));
        float walkb = .004*abs(sin(uTime*5.))*min(uA.w, 1.); vec4 f = uFig[0]; f.x = uA.x; f.y += walkb; float m = fg(uF0, p, f, 0.), hm = 0.; for (int k = 0; k < 5; k++) hm += fg(uF0, p + vec2(0., .002*float(k)), f + vec4(0., -.012*float(k), .024*float(k), 0.), 2.5 + float(k)*.8)*(.36 - .06*float(k));
        float noisec = nz(vec2(an*.55, r*.35 - uTime*.012)).r; float cor = tot*(hm*(1. - m)*1.05*(.65 + .7*noisec) + .62*exp(-r*4.6)*(.35 + 1.1*noisec) + .55*pow(noisec, 2.)*exp(-r*2.4)); c += s; c = mix(c, .0, m*(1. - .0)) ; c += s*.42*m*(1. - tot)*exp(-r*18.); c += cor*(1. - m);
        float sh = 0.; if (p.y < f.y + .02) { vec2 u = vec2(f.x + (p.x - f.x)/(1. + (f.y - p.y)*4.), f.y + (f.y - p.y)*.8); sh = fg(uF0, u, f, 3.); c *= 1. - .85*sh; }
        return vec3(c); }`},234:{span:[-.62,2.14],figs:["runner"],ground:"#000",hint:"Run along the railing. The height of your hand is the note.",init:n=>{for(let t=0;t<40;t++)n.arr[t].set(0,0,0,0);n.x=.77,n.last=-1,n.n=0},auto:n=>({x:.75+1.25*Math.sin(n*.55-.4),y:.82+.13*Math.sin(n*2.3),down:!1}),step(n,t,e,i){let s=n.x;n.x=$e(n.x,ne(t.x,-.55,2.05),3.2,e),n.v=$e(n.v??0,(n.x-s)/e,5,e);let r=l=>Math.floor((l+.55)/2.6*40),a=r(s),o=r(n.x);if(n.t>1.5&&a!==o){let l=ne(o,0,39),c=ne((t.y-.7)/.28),h=Math.round(c*14),d=n.arr[l];d.w||n.n++,d.set(1,.72+h/14*.23,n.t,1),i.pluck(h)}for(let l=0;l<40;l++)n.arr[l].x*=Math.exp(-1.6*e);n.n>33&&(n.e=ne((n.e??0)+e/4)),n.k=Math.max(n.e??0,0),n.A.set(n.x,n.v,n.k,0)},frag:`vec3 world(vec2 p, vec2 q){ float T0 = .622, B0 = .312, c = .975 - .06*smoothstep(1., .6, p.y);
        for (int k = 0; k < 5; k++) { float y = .74 + float(k)*.046; c = mix(c, .80, smoothstep(.0014, .0004, abs(p.y - y))*.55); }
        if (p.y < T0 + .02) { float v = (T0 - p.y)/(T0 - B0); c = p.y < B0 ? 0. : .86 - .20*nz(vec2(p.x*.6, p.y*2.)).r - .10*v;
          for (int k = 0; k < 40; k++) { float x0 = -.55 + (float(k) + .5)/40.*2.6, fan = (x0 - .70)*(1. - v*.10) + .70 - v*(.10 - .10*x0) ; float amp = uArr[k].x*.011*sin(3.14159*clamp(v, 0., 1.)); float d = abs(p.x - fan) ; if (d > .04) continue; float blur = .0022 + amp*1.3, osc = amp*sin(uTime*46. + float(k)); float line = smoothstep(blur + .003, blur*.3, abs(p.x - fan - osc)); float w = .75 + .25*h1(float(k)); c = mix(c, .03, line*w*step(B0, p.y)*step(p.y, T0)*mix(1., .55, clamp(amp*90., 0., 1.))); }
          c = mix(c, .02, smoothstep(.007, .005, abs(p.y - T0))); c = mix(c, .015, smoothstep(.012, -.004, p.y - B0)); float lip = B0 + .018*smoothstep(.0, .3, p.x - 1.3); c = mix(c, 0., smoothstep(.004, -.004, p.y - lip)); }
        for (int k = 0; k < 40; k++) { vec4 a = uArr[k]; if (a.w < .5) continue; vec2 o = vec2(-.55 + (float(k) + .5)/40.*2.6, a.y); float pop = 1. + 1.2*a.x; vec2 d = p - o; if (abs(d.x) > .06 || d.y > .12 || d.y < -.12) continue; vec2 e = mat2(.94, -.34, .34, .94)*d; float head = smoothstep(1.12, .88, length(e/vec2(.0135, .0098)/pop)), dirn = a.y > .84 ? -1. : 1.; float stem = smoothstep(.0022, .0010, abs(d.x - dirn*.0115))*step(0., d.y*dirn)*step(d.y*dirn, .078); c = mix(c, .03, max(head, stem)); }
        float lean = clamp(uA.y*.16, -.12, .12); vec4 f = uFig[0]; f.x = uA.x; vec2 u = p; u.x -= (p.y - f.y)*lean; if (uA.y < -.05) u.x = 2.*f.x - u.x; float bl = clamp(abs(uA.y)*1.6, 0., 2.6), m = fg(uF0, u, f, bl); m = max(m, .5*fg(uF0, u + vec2(sign(uA.y)*.014*min(abs(uA.y), 1.5), 0.), f, bl + 1.)); c = mix(c, .01, smoothstep(.1, .8, m)*step(B0 - .01, p.y)); return vec3(c); }`},74:{figs:["woman","waiter"],ground:"#050100",hint:"Hold to walk. The arches keep burning.",init:n=>{n.z=0,n.v=0},auto:()=>({x:.75,y:.5,down:!0}),step(n,t,e){n.v=$e(n.v,t.down&&n.t>1?1:.05,1.4,e),n.z+=n.v*e*.78,n.k=ne((n.z-11)/3),n.px=$e(n.px??.7,t.x,1.5,e),n.A.set(n.z,n.v,n.k,ne((n.px-.75)*.12,-.1,.1))},frag:`vec3 hue(float t){ t = fract(t); vec3 a = vec3(1., .47, .05), b = vec3(1., .20, .30), c = vec3(.52, .22, 1.), d = vec3(.05, .55, 1.); return t < .25 ? mix(a, b, t*4.) : t < .5 ? mix(b, c, t*4. - 1.) : t < .75 ? mix(c, d, t*4. - 2.) : mix(d, a, t*4. - 3.); }
      vec3 world(vec2 p, vec2 q){ vec2 C = vec2(.755 + uA.w, .50), d = p - C; float an = atan(d.y, d.x), lr = log(length(d) + .002); vec3 c = vec3(0.); float fz = fract(uA.x), iz = floor(uA.x); float streak = textureLod(uNoise, vec2(an*.62, lr*.08 - uA.x*.10), 3.2).r*.8 + textureLod(uNoise, vec2(an*2.4, lr*.12 - uA.x*.16), 2.6).g*.2;
        vec3 core = hue((iz + fz + 5.)*.055); c = mix(vec3(1.6, 1.5, 1.35), core*1.7, smoothstep(.02, .24, length(d) + (streak - .5)*.12));
        for (int k = 6; k >= 0; k--) { float z = float(k) + 1. - fz + .06, s = .92/z; vec2 u = d/s + vec2(0., .06); u.x += .012*sin(z + uTime*.3); float jitter = (streak - .5)*.13; 
          for (int jj = 0; jj < 3; jj++) { int j = jj == 0 ? 0 : jj == 1 ? -1 : 1; float o = float(j)*.98; vec2 w = u - vec2(o, 0.); float R = j == 0 ? .42 : .24, top = j == 0 ? .10 : .02; float da = w.y > top ? length(w - vec2(0., top)) - R : abs(w.x) - R; da += jitter; float soft = .035 + .05*uA.y + .02*z; float hole = smoothstep(soft, -soft, da)*step(-.62, w.y + 2.); 
            if (j == 0) { float wall = 1. - hole; float edge = exp(-max(da, 0.)*7.)*wall; vec3 h = hue((iz + float(k) + 1.)*.055); vec3 lit = h*(edge*1.5*(.55 + streak*.9)); lit += (vec3(.9, .8, .55) + h*.4)*pow(edge, 5.)*1.1; float fog = clamp(z/8., 0., .8); c = mix(c, mix(lit, h*.55, fog*.35), wall*smoothstep(0., .16, z - .05)); }
            else { vec3 h = hue((iz + float(k) + 1.)*.055 + .02); float g = hole*smoothstep(0., .5, z - .4); float dn = smoothstep(-.40, -.36, u.y); vec3 hot = h*(.75 + .9*streak) + vec3(.75, .62, .38)*smoothstep(.02, -.18, da); c = mix(c, hot, g*mix(.0, .95, dn)); } } 
          float fl = -.40 - u.y; if (fl > 0.) { vec3 h = hue((iz + float(k) + 1.)*.055); float path = exp(-abs(u.x)*2.1) + .55*gs(abs(u.x) - .98, .20); c = mix(c, (h + .25)*path*(.35 + .9*streak)*exp(-fl*1.1), smoothstep(0., .05, fl)*.9); } }
        c = c/(1. + max(max(c.r, c.g), c.b)*.28)*1.22; float st = sin(uA.x*8.), bob = .010*abs(st)*uA.y; vec4 w = uFig[1]; w.x += .02*sin(uTime*.2); c = mix(c, vec3(.012, .004, .002), fg(uF1, p, w, 1.5)*smoothstep(1.2, .2, uA.x)); vec4 f = uFig[0]; f.x += .006*sin(uA.x*4.)*uA.y + uA.w*.5; f.y += bob - .012; float m = fg(uF0, vec2(p.x, max(p.y, f.y + .012)), f, 0.); float glow = fg(uF0, p, f + vec4(0., -.02, .05, 0.), 5.); c *= 1. + .25*glow*(1. - m); return mix(c, vec3(.010, .003, .002), m); }`},809:{figs:["crowd","stranger","leap"],ground:"#001018",hint:"Press. Everyone feels the beat.",init:n=>{for(let t=0;t<8;t++)n.arr[t].set(0,0,9,0);n.n=0,n.g=0,n.b=0},auto:n=>({x:.86+.3*Math.sin(n*3),y:.65,down:Math.floor(n*1.1)%2===0}),step(n,t,e,i){t.press&&n.t>1.2&&(n.arr[n.n%8].set(t.x,t.y,0,1),n.n++,n.b=1,i.thump(n.n));for(let s=0;s<8;s++)n.arr[s].z+=e;n.b*=Math.exp(-3.2*e),n.g=$e(n.g,ne(n.n/14),1.2,e),n.n>=14&&(n.e=ne((n.e??0)+e/3.5)),n.k=n.e??0,n.A.set(n.g,n.b,n.k,0)},frag:`vec3 world(vec2 p, vec2 q){ vec2 S = vec2(.86, .665); float g = uA.x, beat = uA.y, r = length(p - S), R = .27 + .16*g + .035*beat; vec3 deep = vec3(.0, .20, .34), cy = vec3(.0, .86, 1.); vec3 c = mix(deep, cy, exp(-max(r - R, 0.)*(1.75 - .7*g))); c = mix(c, vec3(0., .55, .75), .25*smoothstep(.3, 1.2, p.y - .4*p.x)); c = mix(c, vec3(1.), smoothstep(R + .10, R - .12, r)); float smoke = nz(p*vec2(.35, .6) + vec2(uTime*.008, -uTime*.012)).r; c *= .86 + .28*smoke; float ring = 0.;
        for (int k = 0; k < 8; k++) { vec4 a = uArr[k]; if (a.z > 3.) continue; float d = length(p - a.xy) - a.z*.85; ring += (gs(d, .018 + a.z*.03) + .35*gs(d + .09, .05))*exp(-a.z*1.1); } c += vec3(.55, .95, 1.)*ring*.75;
        for (int row = 0; row < 4; row++) { float fr = float(row), dpt = 1. - fr/4.; float H = mix(.60, .30, dpt), y = mix(-.03, .20, dpt) - (row == 3 ? .02 : 0.), w = H*uFig[0].w; float off = fr*.37 + .13; vec2 u = p; float jump = 0.; float cell; if (row == 3) { H = uFig[0].z; y = uFig[0].y; w = H*uFig[0].w; cell = floor((p.x - uFig[0].x)/(w*.975) + .5); u.x = p.x - cell*w*.975; if (mod(abs(cell), 2.) > .5) u.x = 2.*uFig[0].x - u.x; } else { cell = floor((p.x + off)/(w*.95)); u.x = p.x + off - (cell + .5)*w*.95 + uFig[0].x; if (h2(vec2(cell, fr)) > .5) u.x = 2.*uFig[0].x - u.x; y += (h2(vec2(cell, fr + 4.)) - .5)*.05; }
          jump = .028*max(0., sin(uTime*7. + cell*2.1 + fr))*smoothstep(.15, .9, g)*(.4 + beat); vec4 f = vec4(uFig[0].x, y + jump, H, uFig[0].w); float l = row == 3 ? 0. : 1.8 + dpt*2.4; u.x = clamp(u.x, uFig[0].x - w*.488, uFig[0].x + w*.488); u.y = max(p.y, f.y + H*.02); float m = fg(uF0, u, f, l); if (p.y < f.y + H*.22) m = 1.; vec2 dir = normalize(S - p); if (u.x < uFig[0].x == p.x > uFig[0].x) dir.x *= 1.; float edge = m*(1. - fg(uF0, u + dir*.016, f, l + 1.6)); vec3 body = mix(vec3(.0, .015, .04), vec3(.0, .30, .44), dpt*.75*(1. - .35*g)); body += vec3(.25, .85, 1.)*edge*(.10 + 1.3*ring + .55*beat)*step(f.y + H*.24, p.y); c = mix(c, body, smoothstep(.15, .85, m)); }
        c = mix(c, vec3(1.), smoothstep(.0, .25, uA.z)*smoothstep(.45, .25, uA.z)*.85*exp(-r*.7)); return c; }`},172:{figs:["listener"],ground:"#00040f",fb:!0,hint:"The shutter is open while you hold. Write something.",init:n=>{n.d=0,n.e=0},auto:n=>({x:1+.42*Math.sin(n*1.3),y:.5+.38*Math.sin(n*.7+1)+.05*Math.sin(n*5),down:n>2&&n%5<4.4}),step(n,t,e){n.B.set(n.px??t.x,n.py??t.y,t.x,t.y),n.px=t.x,n.py=t.y;let i=t.down&&n.t>1;i&&(n.d+=Math.hypot(n.B.z-n.B.x,n.B.w-n.B.y)),n.d>6.5&&!t.down&&(n.e=ne(n.e+e/3)),n.d>9&&(n.e=ne(n.e+e/3)),n.k=n.e,n.A.set(i?1:0,n.d,n.e,0)},fbf:`vec4 feed(vec2 uv, vec2 p){ vec4 o = textureLod(uFb, uv, 0.)*vec4(.9993, .9993, .9993, 1.); vec2 a = uB.xy, b = uB.zw, ab = b - a; float h = clamp(dot(p - a, ab)/max(dot(ab, ab), 1e-7), 0., 1.), d = length(p - a - ab*h); float ph_ = uA.y - length(ab)*(1. - h); float dash = smoothstep(.30, .42, abs(fract(ph_*42.) - .5)*2.); float k = uA.x*smoothstep(.0042, .0018, d)*(.35 + .65*dash); float gl = uA.x*exp(-d*d*2600.)*.32; o.rgb = max(o.rgb, vec3(.62, .84, 1.)*k); o.a = 1.; o.rgb = max(o.rgb, vec3(.02, .26, .95)*gl);
        for (int j = 0; j < 7; j++) { float fj = float(j), y = .12 + .13*fj + .03*sin(fj*7.), T = 9. + 2.*h1(fj), t = mod(uTime + fj*2.3, T)/T, x = .80 + t*1.15, wob = .010*sin(x*9. + fj) + .012*exp(-pow((x - .84)*18., 2.)); float dd = length((p - vec2(x, y + wob - .02*t))*vec2(1., 1.)); float da = step(.45, fract(uTime*15.)); o.rgb = max(o.rgb, vec3(.42, .72, 1.)*smoothstep(.0045, .0015, dd)*(.35 + .65*da)*step(t, .92)); o.rgb = max(o.rgb, vec3(.0, .16, .62)*exp(-dd*dd*2400.)*.35); } return o; }`,frag:"vec3 world(vec2 p, vec2 q){ vec3 w = texture2D(uFb, gl_FragCoord.xy/uRes).rgb; float n = nz(p*.30 + vec2(uTime*.004, 0.)).r, n2 = nz(p*.9 - uTime*.006).g; vec3 c = mix(vec3(.0, .035, .16), vec3(.0, .24, .72), smoothstep(.25, .85, n*.7 + n2*.3)*smoothstep(2.4, .4, abs(p.x - .95))); c *= smoothstep(-.7, .4, p.x)*.9 + .1; c += w*1.25 + vec3(.0, .02, .10)*w.b; float br = .5 + .5*sin(uTime*.8); vec4 f = uFig[0]; f.y += .003*br; float m = fg(uF0, p, f, 0.); float hd = m, dx_ = abs(p.x - .36); float torso = smoothstep(.022, -.022, p.y - (.285 + .05*gs(dx_, .20) - .85*pow(max(dx_ - .12, 0.), 1.7) + .012*(n2 - .5))); m = max(m*smoothstep(.215, .26, p.y), torso); float rimm = hd*step(.30, p.y)*(1. - fg(uF0, p + vec2(.02, .0), f, 2.5)); vec3 lit = texture2D(uFb, gl_FragCoord.xy/uRes + vec2(.03, 0.)).rgb; vec3 b = vec3(.075, .035, .018)*.8 + vec3(.0, .12, .42)*rimm*.5 + lit*.05; return mix(c, b, smoothstep(.1, .9, m)); }"},848:{figs:["spinner"],ground:"#040303",hint:"Everything is moving too fast to be anything. Hold to slow it down.",init:n=>{n.a=0,n.v=1,n.h=0},auto:n=>({x:.7,y:.5,down:n>2.5}),step(n,t,e){n.v=ne(n.v+(t.down&&n.t>1?-e/5:n.h>0?0:e/4)),n.a+=e*(.04+2.6*n.v*n.v),n.v<.02&&(n.h=ne(n.h+e/5)),n.k=n.h,n.A.set(n.a,n.v,n.h,0)},frag:`vec3 world(vec2 p, vec2 q){ vec2 C = vec2(.665, .50), d = p - C; float r = length(d), an = atan(d.y, d.x)/6.2831853; float v = uA.y; vec3 c = vec3(.012, .010, .009);
        for (int k = 0; k < 13; k++) { float fk = float(k), R = .115*pow(1.215, fk)*(1. + .02*sin(fk*3.)), n = 5. + floor(3.*h1(fk + 2.)), dir = mod(fk, 2.) < .5 ? 1. : -1.; float w = .0032 + .0021*fk*(.5 + .5*h1(fk*3.1)); float dr = abs(r - R); if (dr > w*9. + .03) continue; float tt = an*n + dir*uA.x*(.32 + .25*h1(fk + 5.)) + h1(fk*7.), t = fract(tt), id = mod(floor(tt), n); float arc = mix(.5*w/(6.2831853*R)*n*2., .30 + .55*h1(fk + 8.), pow(v, .7)); float x = abs(t - .5)/n*6.2831853*R, hl = arc/n*6.2831853*R*.5; float dd = length(vec2(max(x - hl, 0.), dr)); float b = mix(1.5, .95*(.45 + .55*h1(fk + id*3.7)), v); vec3 col = mix(vec3(1., .86, .62), vec3(1., .98, .95), h1(fk*2.3)); col = mix(col, vec3(1.), v*.75); c += col*b*(smoothstep(w, w*.45, dd) + .28*exp(-dd*dd/(w*w*7.)) + (1. - v)*.10*exp(-dd*16.)); }
        float floorg = (1. - v)*smoothstep(.10, -.05, p.y)*nz(vec2(p.x*.5, p.y*3.)).r; c += vec3(.16, .12, .08)*floorg; vec4 f = uFig[0]; vec2 u = p; u.x += v*.012*sin(uTime*9.); float m = fg(uF0, u, f, 3.*v); return mix(min(c, 1.), vec3(.008, .006, .005), smoothstep(.12, .85, m)); }`},165:{figs:["lamp"],ground:"#fff",hint:"Touch it.",points:["lamp","stranger","pairL","leap","street","woman","walker","lamp"],init:n=>{n.i=0,n.next=0,n.f=0,n.go=0},auto:n=>({x:.75,y:.5,down:Math.floor(n/1.7)%2===1}),step(n,t,e,i){n.next+=e,n.t>1.2&&t.press&&n.next>1.5&&n.i<7&&(n.i++,n.next=0,i.wings()),n.i===7&&n.next>3&&(n.go=ne(n.go+e/2)),n.k=n.go,n.solid=$e(n.solid??1,n.i===0&&n.t<1||n.i===7&&n.next>2.4?1:n.i>0||n.t>1?0:1,3,e),n.A.set(n.solid,0,0,0)},frag:"vec3 world(vec2 p, vec2 q){ float c = .995 - .02*nz(p*.3 + uTime*.004).r; float m = fg(uF0, p, uFig[0], 0.); return vec3(mix(c, .06, m*uA.x)); }"}};function Ds(n,t,e){return e=ne((e-n)/(t-n)),e*e*(3-2*e)}var Wu="void main(){ gl_Position = vec4(position.xy, 0., 1.); }",Uo=class{constructor(t,e,i,s){this.r=t,this.figs=e,this.photo=i,this.fx=s,this.mats={},this.cam=new bi(-1,1,1,-1,0,1),this.scene=new _i,this.quad=new ze(new en(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.active=null}mat(t){if(this.mats[t])return this.mats[t];let e=wr[t],i=Ei[t].w/Ei[t].h,s=this.figs.stranger,r={uPhoto:{value:this.photo(t)},uNoise:pe.uNoise,uRect:{value:new Xt},uRes:{value:new Nt},uPtr:{value:new Nt},uTime:{value:0},uOpen:{value:0},uMix:{value:1},uAsp:{value:i},uK:{value:0},uGround:{value:new U(...new $t(e.ground).convertLinearToSRGB().toArray())},uA:{value:new Xt},uB:{value:new Xt},uC:{value:new Xt},uArr:{value:Array.from({length:48},()=>new Xt)},uFig:{value:Array.from({length:6},()=>new Xt(0,0,1,1))},uFb:{value:null}};for(let l=0;l<6;l++){let c=e.figs[l],h=li[c];if(r["uF"+l]={value:c?this.figs[c]:s},c){let d=h.box;r.uFig.value[l].set((d[0]+d[2])/2*i,1-d[3],d[3]-d[1],h.w/h.h)}}let a=new De({vertexShader:Wu,fragmentShader:Hu+e.frag+lx,uniforms:r,depthTest:!1,depthWrite:!1}),o=e.fb?new De({vertexShader:Wu,fragmentShader:Hu+e.fbf+"void main(){ vec2 uv = gl_FragCoord.xy/uRes; vec2 q = (uv*uC.xy - uRect.xy)/uRect.zw; gl_FragColor = feed(uv, vec2(q.x*uAsp, q.y)); }",uniforms:{...r,uRes:{value:new Nt}},depthTest:!1,depthWrite:!1}):null;return this.mats[t]={u:r,main:a,feed:o,asp:i}}enter(t,e,i=!1){let s=wr[t],r=this.mat(t),a={id:t,w:s,m:r,t:0,k:0,rect:e,demo:i,arr:r.u.uArr.value,A:r.u.uA.value,B:r.u.uB.value,C:r.u.uC.value,i:0,end:0,zoom:0,pan:.5};if(a.A.set(0,0,0,0),a.B.set(0,0,0,0),s.init(a),this.active=a,this.inp={x:r.asp/2,y:.5,down:!1,press:!1,speed:0,dy:0},this.raw=null,s.fb&&this.rt)for(let o of this.rt)this.r.setRenderTarget(o),this.r.setClearColor(0,0),this.r.clear();return this.r.setRenderTarget(null),s.points&&this.flock(r,s.points),this.fx.world(t,!0),s.hint}leave(){this.active&&!this.active.end&&(this.active.end=1e-4)}pointer(t,e,i){this.raw={px:t,py:e,down:i}}place(t,e){let i=this.active,s=i.rect,r=i.zoom,a=Math.max(1,Math.min(e/s.h,2.6)),o=t/e<i.m.asp?a:1,l=1+(o-1)*r,c=s.w*l,h=s.h*l,d=s.x+s.w/2-c/2,u=i.w.span,x=i.m.asp,p=t/c*x;return u&&p<u[1]-u[0]&&(d=d+(-(u[0]+(u[1]-u[0]-p)*i.pan)/x*c-d)*r),{x:d,y:s.y+s.h/2-h/2,w:c,h}}update(t,e,i){let s=this.active;if(!s)return null;s.t+=t;let r=this.inp,a=s.m.u,o=s.m.asp,l=r.x,c=r.y,h=!1;if(s.demo){let y=s.w.auto(s.t);l=y.x,c=y.y,h=y.down}else if(this.raw){let y=this.place(e,i);l=(this.raw.px-y.x)/y.w*o,c=1-(this.raw.py-y.y)/y.h,h=this.raw.down}let d=s.w.span;d&&(s.pan=$e(s.pan,ne(s.demo?(l-d[0])/(d[1]-d[0]):((this.raw?.px??e/2)/e-.5)*1.25+.5),2.2,t)),r.dy=c-r.y;let u=Math.hypot(l-r.x,c-r.y)/Math.max(t,.001);r.speed=u,r.x=l,r.y=c,r.press=h&&!r.down,r.down=h,this.fx.touch(h,u),s.w.points&&this.fly(s,t),s.end?s.end+=t:(s.w.step(s,r,t,this.fx),s.k>=1&&(s.end=1e-4));let x=Math.min(1,s.end/2.6),p=Ds(.25,2.8,s.t)*(1-Ds(.25,1,x));if(s.zoom=p,a.uOpen.value=p,a.uMix.value=Math.max(1-Ds(.3,1.6,s.t),Ds(0,.55,x)),a.uTime.value=s.t+20,a.uK.value=s.k,a.uPtr.value.set(l,c),s.end>=2.7){let y=s.id;return this.active=null,this.fx.world(y,!1),{done:y,full:s.k>=1}}return null}draw(t,e,i){let s=this.active;if(!s)return;let r=this.r,{u:a,main:o,feed:l}=s.m,c=this.place(t,e);if(a.uRect.value.set(c.x*i,(e-c.y-c.h)*i,c.w*i,c.h*i),r.getDrawingBufferSize(a.uRes.value),l){let h=Math.round(a.uRes.value.x*.75),d=Math.round(a.uRes.value.y*.75);this.rt??=[0,1].map(()=>new Le(h,d,{type:pn,depthBuffer:!1}));for(let u of this.rt)(u.width!==h||u.height!==d)&&u.setSize(h,d);l.uniforms.uRes.value.set(h,d),a.uC.value.set(a.uRes.value.x,a.uRes.value.y,0,0),a.uFb.value=this.rt[0].texture,this.quad.material=l,r.setRenderTarget(this.rt[1]),r.render(this.scene,this.cam),this.rt.reverse(),a.uFb.value=this.rt[0].texture}this.quad.material=o,r.setRenderTarget(null),this.pts&&(this.pts.visible=!!s.w.points),s.w.points&&(this.pm.uniforms.uPx.value=Math.max(3,a.uRect.value.z*.0105)),r.render(this.scene,this.cam)}flock(t,e){if(!this.targets){this.targets=e.map(a=>{let o=li[a],l=document.createElement("canvas"),c=220,h=Math.round(c*o.w/o.h);l.width=h,l.height=c;let d=l.getContext("2d",{willReadFrequently:!0});d.drawImage(this.figs[a].image,0,0,h,c);let u=d.getImageData(0,0,h,c).data,x=[];for(let f=0;f<h*c;f++)u[f*4]>120&&x.push(f);let p=a==="lamp"?t.u.uFig.value[0]:new Xt(.75,.06,.84,o.w/o.h),y=new Float32Array(5200*2);for(let f=0;f<5200;f++){let m=x[Math.random()*x.length|0];y[f*2]=p.x+((m%h+Math.random())/h-.5)*p.z*p.w,y[f*2+1]=p.y+(1-((m/h|0)+Math.random())/c)*p.z}return y});let r=new tn;this.pos=new Float32Array(5200*3),this.vel=new Float32Array(5200*2),this.pos.fill(0),r.setAttribute("position",new cn(this.pos,3)),r.setAttribute("seed",new cn(Float32Array.from({length:5200},Math.random),1)),this.pm=new De({transparent:!0,depthTest:!1,uniforms:{...t.u,uPx:{value:6}},vertexShader:"attribute float seed; uniform vec4 uRect; uniform vec2 uRes; uniform float uAsp, uPx; varying float vS, vA; void main(){ vS = seed; vA = position.z; vec2 f = uRect.xy + vec2(position.x/uAsp, position.y)*uRect.zw; gl_Position = vec4(f/uRes*2. - 1., 0., 1.); gl_PointSize = uPx*(.7 + seed*.8)*(1. + position.z*1.6); }",fragmentShader:"precision highp float; uniform float uTime, uOpen; uniform vec4 uA; varying float vS, vA; void main(){ vec2 q = gl_PointCoord*2. - 1.; q.y = -q.y; float fl = sin(uTime*(9. + 7.*vS) + vS*40.)*.75*vA; float w = abs(q.y - fl*abs(q.x) + .10*(1. - abs(q.x))) - .20*(1. - abs(q.x))*(1. + (1. - vA)); float a = smoothstep(.07, -.05, w)*(1. - uA.x)*step(abs(q.x), .98)*uOpen; if (a < .02) discard; gl_FragColor = vec4(vec3(.05), a); }"}),this.pts=new Qs(r,this.pm),this.pts.frustumCulled=!1,this.pts.renderOrder=2,this.scene.add(this.pts)}let i=this.targets[0];for(let s=0;s<i.length/2;s++)this.pos[s*3]=i[s*2],this.pos[s*3+1]=i[s*2+1],this.pos[s*3+2]=0;this.vel.fill(0)}fly(t,e){let i=this.targets[t.i],s=this.pos,r=this.vel,a=i.length/2,o=Math.max(0,1-t.next/1.1)*(t.i>0?1:0),l=t.i===0?14:2+16*Math.min(1,Math.max(0,t.next-.5)),c=t.t;for(let h=0;h<a;h++){let d=h*3,u=h*2,x=s[d],p=s[d+1],y=Math.sin(x*3.1+c*.9+h*7e-4)*2.4+Math.cos(p*3.7-c*.7)*2.1;r[u]+=((i[u]-x)*l*(1-o)+Math.cos(y)*3.4*o-r[u]*(3.4-2*o))*e,r[u+1]+=((i[u+1]-p)*l*(1-o)+(Math.sin(y)*2.8+.8)*o-r[u+1]*(3.4-2*o))*e,s[d]=x+r[u]*e,s[d+1]=p+r[u+1]*e,s[d+2]=Math.min(1,Math.hypot(r[u],r[u+1])*3.5)}this.pts.geometry.attributes.position.needsUpdate=!0}};var Kt,Ci,Ns,ke,Xu=[],Sc=!1,qu=[{f:420,q:.5,g:.1,sw:.11,n:[98,146.8,220]},{f:2600,q:.3,g:.012,sw:.05,n:[196,293.7]},{f:160,q:.8,g:.1,sw:.07,n:[55,82.4,123.5,185]},{f:5200,q:.2,g:.01,sw:.03,n:[261.6,392,587.3]}],Yu=(n,t,e,i)=>{let s=Kt.currentTime;n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(e,s+t),n.gain.exponentialRampToValueAtTime(1e-4,s+t+i)},gn={start(){if(Kt){Kt.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Kt=new n,Ci=Kt.createGain(),Ci.gain.value=Sc?0:.8,Ci.connect(Kt.destination);let t=Kt.sampleRate*3.2,e=Kt.createBuffer(2,t,Kt.sampleRate);for(let l=0;l<2;l++){let c=e.getChannelData(l);for(let h=0;h<t;h++)c[h]=(Math.random()*2-1)*(1-h/t)**3}Ns=Kt.createConvolver(),Ns.buffer=e;let i=Kt.createGain();i.gain.value=.5,Ns.connect(i).connect(Ci);let s=Kt.createBuffer(1,Kt.sampleRate*5,Kt.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<r.length;l++)a=a*.97+(Math.random()*2-1)*.09,r[l]=a+(Math.random()*2-1)*.12;let o=Kt.createBufferSource();o.buffer=s,o.loop=!0,ke={f:Kt.createBiquadFilter(),g:Kt.createGain(),lfo:Kt.createOscillator(),lg:Kt.createGain()},ke.f.type="lowpass",ke.g.gain.value=0,o.connect(ke.f).connect(ke.g).connect(Ci),ke.g.connect(Ns),ke.lfo.connect(ke.lg).connect(ke.g.gain),ke.lfo.start(),o.start(),this.hall(this.at??0)},hall(n){if(this.at=n,!Kt)return;let t=qu[n],e=Kt.currentTime;ke.f.frequency.setTargetAtTime(t.f,e,1.5),ke.f.Q.value=t.q,ke.g.gain.setTargetAtTime(t.g,e,1.5),ke.lg.gain.setTargetAtTime(t.g*.6,e,1.5),ke.lfo.frequency.value=t.sw,Xu.forEach(i=>{i.g.gain.setTargetAtTime(0,e,1.2),i.o.stop(e+7)}),Xu=t.n.map((i,s)=>{let r=Kt.createOscillator(),a=Kt.createGain();return r.type="sine",r.frequency.value=i*(1+(Math.random()-.5)*.004),a.gain.value=0,a.gain.setTargetAtTime(.02/(1+s*.4),e+s*.8,2.5),r.connect(a).connect(Ns),r.start(),{o:r,g:a}})},tone(n,t=.1,e=1.6,i="sine",s=.004){if(!Kt)return;let r=Kt.createOscillator(),a=Kt.createGain();r.type=i,r.frequency.value=n,Yu(a,s,t,e),r.connect(a),a.connect(Ci),a.connect(Ns),r.start(),r.stop(Kt.currentTime+s+e+.1)},pluck(n){let t=[0,2,4,7,9],e=196*2**((Math.floor(n/5)*12+t[n%5])/12);this.tone(e,.16,1.8,"triangle"),this.tone(e*2.003,.05,.7)},thump(n){if(!Kt)return;let t=Kt.createOscillator(),e=Kt.createGain(),i=Kt.currentTime;t.frequency.setValueAtTime(130,i),t.frequency.exponentialRampToValueAtTime(42,i+.16),Yu(e,.003,.6,.5),t.connect(e).connect(Ci),t.start(),t.stop(i+.7),this.tone([220,261.6,329.6,392][n%4],.05,1.4)},wings(){for(let n=0;n<14;n++)setTimeout(()=>this.tone(900+Math.random()*1500,.012,.12,"triangle"),n*45+Math.random()*40)},world(n,t){t?(this.tone(110,.1,3.5,"sine",.5),this.tone(165,.06,3.5,"sine",.9)):this.tone(220,.07,2.6,"sine",.05)},open(){this.tone(392,.035,1.2),this.tone(587,.02,1.4)},touch(n){!ke||!this.inWorld||ke.f.frequency.setTargetAtTime(qu[this.at].f*(n?2.2:1),Kt.currentTime,.6)},get muted(){return Sc},mute(n){Sc=n,Kt&&Ci.gain.setTargetAtTime(n?0:.8,Kt.currentTime,.15)}};var Oo={480:["#071a1d","#0f7f8c","#cfe6e6","#fff6e2"],508:["#04171c","#12606d","#8fd0d6","#eafcff"],425:["#0a0a0a","#3a3a3a","#b9b9b9","#ffffff"],659:["#8d8d8d","#ececec","#ffffff","#ffffff"],914:["#000000","#050505","#5a5a5a","#ffffff"],891:["#040404","#4b4b4b","#d9d9d9","#ffffff"],234:["#050505","#c9c9c9","#f3f3f3","#ffffff"],74:["#0c0200","#8a2a04","#ff9a1c","#fff3c4"],809:["#00121c","#0077a0","#10d8ff","#f6ffff"],172:["#02030c","#062a86","#2f86ff","#dcedff"],848:["#070605","#2a2521","#c8b08e","#fff6e6"],165:["#d8d8d8","#fbfbfb","#ffffff","#ffffff"]},Zu=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Fs=(n,t)=>`rgba(${Zu(n).join(",")},${t})`;function Bo(n,t,e,i,s=2400){let r=Math.round(s/1.5),a=n.getContext("2d",{willReadFrequently:!0}),o=s/2400,[l,c,h,d]=Oo[e],u=e===165||e===659||e===234;n.width=s,n.height=r;let x=r*.7,p=s*.5,y=r*.47,f=r*.235,m=a.createLinearGradient(0,0,0,x);m.addColorStop(0,c),m.addColorStop(1,h),a.fillStyle=c,a.fillRect(0,0,s,r),a.globalAlpha=.55,a.fillStyle=m,a.fillRect(0,0,s,x),a.globalAlpha=1,m=a.createRadialGradient(p,y,f*.8,p,y,r*.95),m.addColorStop(0,Fs(h,.95)),m.addColorStop(.35,Fs(h,.35)),m.addColorStop(1,Fs(h,0)),a.fillStyle=m,a.fillRect(0,0,s,r),u?(a.fillStyle="#0a0a0a",a.beginPath(),a.arc(p,y,f,0,7),a.fill(),m=a.createRadialGradient(p,y,f,p,y,f*1.12),m.addColorStop(0,"rgba(255,255,255,1)"),m.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=m,a.beginPath(),a.arc(p,y,f*1.12,0,7),a.arc(p,y,f,0,7,!0),a.fill()):(m=a.createRadialGradient(p,y,0,p,y,f),m.addColorStop(0,"#fff"),m.addColorStop(.7,d),m.addColorStop(1,d),a.fillStyle=m,a.beginPath(),a.arc(p,y,f,0,7),a.fill()),m=a.createLinearGradient(0,x,0,r),m.addColorStop(0,Fs(l,.82)),m.addColorStop(1,l),a.fillStyle=c,a.fillRect(0,x,s,r-x),a.fillStyle=m,a.fillRect(0,x,s,r-x);let M=9,E=()=>(M=M*16807%2147483647)/2147483647;a.globalCompositeOperation=u?"multiply":"screen";for(let X=0;X<1500;X++){let k=E()**1.6,j=x+k*(r-x),W=(12+130*k)*E()*o,Q=p+(E()+E()-1)*f*(1+k*1.6);a.fillStyle=u?`rgba(20,20,20,${.25*E()})`:Fs(d,.65*E()*(1-Math.abs(Q-p)/(f*3))),a.fillRect(Q-W/2,j,W,(1+5*k)*o)}let T=t.path,A=T.length;if(a.globalCompositeOperation=u?"multiply":"screen",a.lineCap="round",a.lineJoin="round",A>8)for(let X=0;X<3;X++){a.lineCap=X<2?"butt":"round";let k,j;for(let W=0;W<A;W++){let Q=W/(A-1),dt=(1-Q)**1.5,vt=x+5*o+dt*(r*.905-x),Ht=1-dt**9,$=p+((T[W].x||0)*1.1+Math.sin(T[W].m*.055)*.95+Math.sin(T[W].m*.021+1)*.5)*f*(.1+dt*1.9)*Ht,ft=Oo[T[W].near??e][X?2:3];W&&(a.strokeStyle=u?`rgba(10,10,10,${[.1,.2,.8][X]})`:Fs(ft,[.1,.28,.95][X]),a.lineWidth=[54,20,5][X]*(.1+dt)*o*(T[W].stop?1.7:1),a.beginPath(),a.moveTo(k,j),a.lineTo($,vt),a.stroke()),k=$,j=vt}}a.globalCompositeOperation="source-over";let b=i.stranger.image,g=r*.56,S=g*b.width/b.height,D=r*.925,C=document.createElement("canvas");C.width=b.width,C.height=b.height;let N=C.getContext("2d",{willReadFrequently:!0});N.drawImage(b,0,0);let G=N.getImageData(0,0,C.width,C.height),L=u?[6,6,6]:Zu(l).map(X=>X*.35);for(let X=0;X<G.data.length;X+=4)G.data[X+3]=G.data[X],G.data[X]=L[0],G.data[X+1]=L[1],G.data[X+2]=L[2];N.putImageData(G,0,0),a.save(),a.globalAlpha=.55,a.filter=`blur(${5*o}px)`,a.translate(0,D*2-8*o),a.scale(1,-1),a.drawImage(C,p-S/2,D-g*.5,S,g*.5),a.restore(),a.drawImage(C,p-S/2,D-g,S,g);let V=a.getImageData(0,0,s,r),q=V.data;for(let X=0;X<q.length;X+=4){let k=(Math.random()+Math.random()-1)*13;q[X]+=k,q[X+1]+=k,q[X+2]+=k}return a.putImageData(V,0,0),n}var zo=n=>+(Object.entries(n.dwell).sort((t,e)=>e[1]-t[1])[0]?.[0]??891);var Gt=n=>document.querySelector(n),Rn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ku=(n,t,e)=>n+(t-n)*e,cx=n=>n<.5?4*n**3:1-(-2*n+2)**3/2,Qn=(n,t,e,i)=>Ku(n,t,1-Math.exp(-e*i)),hx=n=>Math.atan2(Math.sin(n),Math.cos(n)),Er=Ne.flatMap((n,t)=>n.prints.filter(e=>e.id!==13).map(e=>({...e,hall:t}))),Ju=Object.fromEntries(Er.map(n=>[n.id,n.text])),ko=new URLSearchParams(location.search),ju=matchMedia("(prefers-reduced-motion: reduce)").matches,ji=matchMedia("(pointer: coarse)").matches,En=document.body,Qi=Gt("#c"),F={mode:"load",hall:null,i:0,film:!1,scale:1,fps:0,veil:1,veilTo:1,idle:0},ce={path:[],dwell:{},metres:0,seen:new Set,t:0},xn,Os,Ue,Se,Tc=1,Re,Ki={},Ac=0,Qe=null,kn=new Ze(58,1,.08,400),st={x:0,y:1.65,z:3.5,yaw:0,pitch:0,vx:0,vz:0,tyaw:0,tpitch:0},je=new Set,Ar={};function Vo(n){if(Ar[n])return Ar[n].tex;let t=new Pe;t.colorSpace=Xe,t.flipY=!1,t.generateMipmaps=!0,t.minFilter=un,t.anisotropy=16;let e=fetch(`photo/${n}.jpg`).then(i=>{if(!i.ok)throw Error(`photo ${n}`);return i.blob()}).then(i=>createImageBitmap(i,{imageOrientation:"flipY",premultiplyAlpha:"none"})).then(i=>{t.image=i,t.needsUpdate=!0,xn.initTexture(t)});return Ar[n]={tex:t,ready:e},t}var Qu=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(Error(n)),i.src=n});async function ux(){await Promise.all(Object.keys(li).map(async n=>{let t=await Qu(`fig/${n}.webp`),e=new Pe(t);e.colorSpace=zn,e.generateMipmaps=!0,e.minFilter=un,e.needsUpdate=!0,Ki[n]=e}))}async function Rr(n){let t=await Os.hall(n,Vo);return await Promise.all(t.h.prints.filter(e=>e.id!==13).map(e=>(Vo(e.id),Ar[e.id].ready))),t.warm||(t.warm=!0,xn.compile(t.scene,kn)),t.you&&!t.thirteen&&xx(t),t}function Ec(n,t,e=0,i=0){Object.assign(st,{x:n,z:t,yaw:e,tyaw:e,pitch:i,tpitch:i,vx:0,vz:0,y:Ne[F.i].floorY+1.65})}async function Pr(n,t){let e=["#fff","#fff","#000","#fff"][n];Gt("#veil").style.background=e,F.veil=F.veilTo=1,Rc();let i=await Rr(n);F.hall=i,F.i=n,Os.enter(i),gn.hall(n),En.dataset.hall=n;let s=t??[i.h.spawn[0],i.h.spawn[1],0];Ec(...s),F.veilTo=0,F.leaving=!1,i.enter=performance.now(),Rr((n+1)%4),F.mode==="walk"&&td(i.h.name)}function Rc(){Gt("#veil").style.opacity=F.veil.toFixed(3)}function td(n){let t=Gt("#chapter");t.textContent=n,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function ui(n,t=6e3){let e=Gt("#hint");clearTimeout(ui.t),e.textContent=n,e.classList.toggle("on",!!n),t&&n&&(ui.t=setTimeout(()=>e.classList.remove("on"),t))}function ts(n,t,e){Qe={from:{x:st.x,y:st.y,z:st.z,yaw:st.yaw,pitch:st.pitch},to:{x:st.x,y:Ne[F.i].floorY+1.65,z:st.z,yaw:st.yaw,pitch:0,...n},t:0,secs:ju?.01:t,done:e},Qe.to.yaw=st.yaw+hx(Qe.to.yaw-st.yaw)}function Cc(n,t){let e=Ne[F.i],i=.5,s=e.bounds;n=Rn(n,s[0],s[1]),t=Rn(t,s[2],s[3]);for(let r of e.boxes??[]){if(r[2]>2)continue;let a=r[0]-i,o=r[1]+i,l=r[4]-i,c=r[5]+i;if(n>a&&n<o&&t>l&&t<c){let h=[n-a,o-n,t-l,c-t],d=Math.min(...h);d===h[0]?n=a:d===h[1]?n=o:d===h[2]?t=l:t=c}}for(let r of e.prints){let a=r.solid;if(!a)continue;let o=Math.cos(a.yaw),l=Math.sin(a.yaw),c=n-a.x,h=t-a.z,d=c*o-h*l,u=c*l+h*o,x=a.hw+i;if(Math.abs(d)<x&&u<i&&u>-a.hd-i){let p=[x-d,d+x,i-u,u+a.hd+i],y=Math.min(...p);y===p[0]?d=x:y===p[1]?d=-x:y===p[2]?u=i:u=-a.hd-i,n=a.x+d*o+u*l,t=a.z-d*l+u*o}}return[n,t]}function dx(n){if(Qe){let h=Qe;h.t=Math.min(1,h.t+n/h.secs);let d=cx(h.t),u=st.x,x=st.z;for(let p of["x","y","z","yaw","pitch"])st[p]=Ku(h.from[p],h.to[p],d);st.tyaw=st.yaw,st.tpitch=st.pitch,st.vx=st.vz=0,F.mode==="walk"&&(ce.metres+=Math.hypot(st.x-u,st.z-x)),h.t>=1&&(Qe=null,h.done?.());return}if(F.mode!=="walk")return;let t=0,e=0;(je.has("KeyW")||je.has("ArrowUp"))&&t++,(je.has("KeyS")||je.has("ArrowDown"))&&t--,je.has("KeyD")&&e++,je.has("KeyA")&&e--,je.has("ArrowLeft")&&(st.tyaw+=1.7*n),je.has("ArrowRight")&&(st.tyaw-=1.7*n);let i=Math.hypot(t,e)||1,s=(je.has("ShiftLeft")||je.has("ShiftRight")?9.5:4.8)/i,r=Math.sin(st.yaw),a=Math.cos(st.yaw),o=t||e?7:9;st.vx=Qn(st.vx,(-r*t+a*e)*s,o,n),st.vz=Qn(st.vz,(-a*t-r*e)*s,o,n),st.yaw=Qn(st.yaw,st.tyaw,26,n),st.pitch=Qn(st.pitch,st.tpitch,26,n);let[l,c]=Cc(st.x+st.vx*n,st.z+st.vz*n);ce.metres+=Math.hypot(l-st.x,c-st.z),st.x=l,st.z=c,st.y=Qn(st.y,Ne[F.i].floorY+1.65,10,n)}function fx(){let n=Ne[F.i].exit;if(!n||F.leaving||F.mode!=="walk")return;let t=st.z-n.z,e=Math.abs(st.x-n.c[0])<n.r?px(7,.6,t):0;F.veilTo<1&&(F.near=e,e>0&&(Gt("#veil").style.background=F.i===1?"#000":"#fff")),t<.35&&e>.5&&(F.leaving=!0,F.near=0,F.veil=1,Rc(),Pr(F.i+1))}var px=(n,t,e)=>(e=Rn((e-n)/(t-n)),e*e*(3-2*e)),rn=Gt("#viewer"),sn=Gt("#pic"),Ot={k:1,x:0,y:0,tk:1,tx:0,ty:0},Ce=null;function es(n){let t=Ls[n].w/Ls[n].h,e=Math.min(Ue,Se)*(Ue<700?.035:.045),i=Ue<700?118:Math.max(76,Se*.085),s=Math.min(Ue-2*e,(Se-e-i)*t),r=s/t;return{x:(Ue-s)/2,y:e+(Se-e-i-r)/2,w:s,h:r}}function Ic(n){let t=es(n.id),e=Math.tan(kn.fov*Math.PI/360),i=n.h*Se/(2*e*t.h),s=(t.y+t.h/2-Se/2)/Se*2*e*i;return{x:n.pos[0]+n.n[0]*i,z:n.pos[2]+n.n[2]*i,y:n.pos[1]+s,yaw:Math.atan2(n.n[0],n.n[2]),pitch:0,d:i}}function Lr(n){if(F.mode!=="walk"||Qe)return;if(n.id===13)return vx();Ce=n,F.mode="dolly",je.clear(),document.exitPointerLock?.(),ui(""),gn.open();let t=Ic(n),e=Math.hypot(t.x-st.x,t.z-st.z);mx(n.id),ts(t,Rn(.7+e*.075,.9,2.4),()=>{F.mode="view",rn.classList.add("on"),Ot.k=Ot.tk=1,Ot.x=Ot.y=Ot.tx=Ot.ty=0,sn.focus?.()})}function mx(n){let t=wr[n].ground,e=n===659||n===165;rn.dataset.light=e?1:0,rn.style.setProperty("--ground",t),sn.src=`photo/${n}.jpg`,sn.alt=Ju[n],sn.dataset.full="",Gt("#line").textContent=Ju[n],Gt("#num").textContent="No. "+n,ed()}function ed(){if(!Ce)return;let n=es(Ce.id);Object.assign(sn.style,{left:n.x+"px",top:n.y+"px",width:n.w+"px",height:n.h+"px"})}function nd(n){let t=es(Ce.id);Ot.k=Qn(Ot.k,Ot.tk,14,n);let e=Math.max(0,(t.w*Ot.tk-Ue)/2+Ue*.08),i=Math.max(0,(t.h*Ot.tk-Se)/2+Se*.08);Ot.tk<=1.001&&(Ot.tx=Ot.ty=0),Ot.tx=Rn(Ot.tx,-e,e),Ot.ty=Rn(Ot.ty,-i,i),Ot.x=Qn(Ot.x,Ot.tx,14,n),Ot.y=Qn(Ot.y,Ot.ty,14,n),sn.style.transform=`translate3d(${Ot.x.toFixed(2)}px,${Ot.y.toFixed(2)}px,0) scale(${Ot.k.toFixed(4)})`,rn.classList.toggle("close",Ot.tk>1.02)}function Pc(n,t,e){let i=es(Ce.id),s=Math.max(3,Ls[Ce.id].w/i.w/devicePixelRatio*1,3),r=Rn(n,1,s),a=t-(i.x+i.w/2),o=e-(i.y+i.h/2),l=r/Ot.tk;if(Ot.tx=a-(a-Ot.tx)*l,Ot.ty=o-(o-Ot.ty)*l,Ot.tk=r,r>1.15&&!sn.dataset.full){let c=Ce.id;sn.dataset.full="loading",Qu(`full/${c}.jpg`).then(h=>h.decode().then(()=>{Ce?.id===c&&(sn.src=h.src,sn.dataset.full="on")})).catch(()=>{sn.dataset.full=""})}}function Bs(){if(F.mode!=="view")return;let n=Ce,t=Ic(n),e=n.w>5?9.5:8;rn.classList.remove("on"),F.mode="walk",F.idle=0;let[i,s]=Cc(n.pos[0]+n.n[0]*e,n.pos[2]+n.n[2]*e);ts({x:i,z:s,yaw:t.yaw},1.3,()=>{Ce=null,F.film&&An.next()})}function zs(n=!1){if(F.mode!=="view")return;Ot.tk=Ot.k=1,Ot.x=Ot.y=Ot.tx=Ot.ty=0,nd(1),F.mode="world";let t=Re.enter(Ce.id,es(Ce.id),n);gn.inWorld=!0,En.classList.add("world"),requestAnimationFrame(()=>requestAnimationFrame(()=>rn.classList.remove("on"))),clearTimeout(zs.t),zs.t=setTimeout(()=>{F.mode==="world"&&!F.film&&ui(ji?t.replace("Hold","Press and hold"):t,9e3)},1700)}function gx(n){F.mode="view",gn.inWorld=!1,En.classList.remove("world"),ui(""),rn.classList.add("on"),n.full&&ce.seen.add(n.done),F.film&&An.next()}function xx(n){let t=n.you,e=document.createElement("canvas"),i=new Xi(e);e.width=12,e.height=8,i.colorSpace=Xe,i.anisotropy=16;let s=new en(t.w,t.h).translate(...t.pos),r=new De({transparent:!0,uniforms:{uPhoto:{value:i},uDev:{value:0},uNoise:pe.uNoise},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:"uniform sampler2D uPhoto, uNoise; uniform float uDev; varying vec2 q; vec3 e(vec3 c){ return mix(1.055*pow(max(c,0.), vec3(1./2.4)) - .055, c*12.92, lessThan(c, vec3(.0031308))); } void main(){ vec3 c = e(texture2D(uPhoto, q).rgb); float n = texture2D(uNoise, q*vec2(.62, .4)).r; float k = smoothstep(n*.75, n*.75 + .35, uDev*1.1); float l = dot(c, vec3(.3, .6, .1)); vec3 w = vec3(.955); c = mix(w, mix(vec3(l), c, smoothstep(.4, 1., uDev)), k*smoothstep(1.15 - uDev*1.6, .0, l*.5)); gl_FragColor = vec4(c, 1.); }"}),a=new ze(s,r);a.renderOrder=6,a.frustumCulled=!1,n.root.add(a),n.thirteen={c:e,t:i,m:r,o:a,dev:0,sun:null};let o=n.prints.find(l=>l.id===13);o.mesh=a,a.userData.print=o}function _x(n){let t=F.hall,e=t?.thirteen;if(!e)return;let i=Math.hypot(st.x-t.you.pos[0],st.z-t.you.pos[2]);i<24&&e.sun===null&&(e.sun=zo(ce),Bo(e.c,ce,e.sun,Ki,1500),e.t.dispose(),e.t.needsUpdate=!0),e.dev=Qn(e.dev,e.sun!==null&&i<19?1:0,.55,n),e.m.uniforms.uDev.value=e.dev}var Us=null;function vx(){if(F.mode!=="walk")return;F.mode="you",je.clear(),document.exitPointerLock?.(),ui(""),gn.open(),Us=F.hall?.thirteen?.sun??zo(ce);let n=Gt("#suns");n.innerHTML="";for(let t of Er){let e=document.createElement("button"),i=Oo[t.id];e.type="button",e.setAttribute("aria-label","The sun from No. "+t.id),e.title="No. "+t.id,e.style.background=`radial-gradient(circle, ${i[3]} 0 34%, ${i[2]} 37%, ${i[1]} 68%, ${i[0]} 100%)`,e.onclick=()=>{Us=t.id,$u()},e.dataset.id=t.id,n.append(e)}$u(),Gt("#you").classList.add("on"),F.film&&setTimeout(()=>{Ho(),An.next()},9e3)}function $u(){Bo(Gt("#yours"),ce,Us,Ki);for(let i of Gt("#suns").children)i.setAttribute("aria-pressed",i.dataset.id==Us);let n=zo(ce),t=Math.round(ce.metres),e=F.hall?.thirteen;Gt("#youline").textContent=(t>3?`You walked ${t} metres`:"You came straight here")+(Object.keys(ce.dwell).length?` and stayed longest with No. ${n}.`:".")+" The line of light is your path.",e&&(e.sun=Us,Bo(e.c,ce,Us,Ki,1500),e.t.dispose(),e.t.needsUpdate=!0)}function Ho(){F.mode==="you"&&(Gt("#you").classList.remove("on"),F.mode="walk")}Gt("#save").onclick=()=>Gt("#yours").toBlob(n=>{let t=document.createElement("a");t.href=URL.createObjectURL(n),t.download="stranger-13.png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)},"image/png");Gt("#again").onclick=()=>{Ho(),Object.assign(ce,{path:[],dwell:{},metres:0}),F.hall?.thirteen&&(F.hall.thirteen.sun=null),Pr(0)};Gt("#youback").onclick=Ho;var yx={659:[[0,-4]],914:[[3.4,-13.2],[3.4,-17]],891:[[-2.6,-26.3],[-3.4,-29]],234:[[1.2,-39.3],[1.6,-43]]},Mx={1:[[-3,-53.3],[0,-58]]},An={q:[],start(){F.film=!0,En.classList.add("film"),ui(""),this.q=[];for(let[n,t]of Ne.entries()){this.q.push({hall:n});for(let e of t.prints){for(let i of yx[e.id]??[])this.q.push({via:i});this.q.push({see:e})}for(let e of Mx[n]??[])this.q.push({via:e});t.exit&&this.q.push({out:t.exit})}this.next()},stop(){F.film&&(F.film=!1,En.classList.remove("film"),clearTimeout(this.t),this.q=[],F.mode==="world"&&Re.leave(),ui(ji?"Tap the floor to walk.":"You have the exhibition back.",3e3))},wait(n,t){clearTimeout(this.t),this.t=setTimeout(()=>F.film&&t(),n)},move(n,t,e,i){let s=Math.hypot(n-st.x,t-st.z);ts({x:n,z:t,yaw:e},Rn(s/3.6,1.6,26),i)},next(){if(!F.film)return;let n=this.q.shift();if(!n)return this.start();if(F.mode==="title"&&(F.mode="walk",En.classList.remove("title")),"hall"in n){if(F.i===n.hall&&F.hall&&F.entered)return this.wait(600,()=>this.next());Pr(n.hall).then(()=>{F.entered=!0,this.wait(1600,()=>this.next())});return}if(n.via)return this.move(n.via[0],n.via[1],0,()=>this.next());if(n.out)return F.entered=!1,this.move(n.out.c[0],n.out.z+.9,0,()=>this.next());let t=n.see,e=10.5,i=Ne[F.i],s=Rn(t.pos[0]+t.n[0]*e,i.bounds[0],i.bounds[1]),r=Math.min(t.pos[2]+t.n[2]*e,4),a=Math.atan2(-(t.pos[0]-s),-(t.pos[2]-r));this.move(s,r,a,()=>this.wait(2600,()=>{let o=F.hall.prints.find(l=>l.id===t.id);Lr(o),t.id!==13&&this.view(0)}))},view(n){if(F.film){if(F.mode!=="view")return this.wait(300,()=>this.view(n));this.wait(5200,()=>{if(n)return Bs();let t=An.next;An.next=()=>{An.next=t,An.view2()},zs(!0)})}},view2(){this.wait(3e3,()=>Bs())}},Tr=new rr,bc=null,hi=null;var Ke=new Map,Ii={x:0,y:0};function Go(n,t){if(!F.hall)return{};Tr.setFromCamera(new Nt(n/Ue*2-1,1-t/Se*2),kn);let e=Tr.intersectObjects(F.hall.prints.map(o=>o.mesh).filter(Boolean))[0],i=Tr.intersectObject(F.hall.body)[0];if(e&&(!i||e.distance<i.distance+.08))return{print:e.object.userData.print,d:e.distance};let s=Tr.ray.origin,r=Tr.ray.direction,a=(Ne[F.i].floorY-s.y)/r.y;return r.y<-.02&&a<45&&(!i||a<i.distance+.3)?{floor:[s.x+r.x*a,s.z+r.z*a]}:{}}var Pi=()=>document.pointerLockElement===Qi;function Sx(n,t){Qe&&F.mode==="walk"&&(Qe=null);let e=Go(n,t);if(e.print)return Lr(e.print);if(e.floor&&(ji||!Pi())){let[i,s]=Cc(...e.floor),r=Math.hypot(i-st.x,s-st.z);if(r>1){let a=Ne[F.i].exit;ts({x:i,z:a&&s<a.z+3&&Math.abs(i)<a.r?a.z+.2:s,pitch:0},Rn(r/5.5,.7,9))}}!ji&&!Pi()&&Qi.requestPointerLock?.()?.catch?.(()=>{})}var Lc=()=>(F.idle=0,F.film?(An.stop(),!0):!1);Qi.addEventListener("pointerdown",n=>{if(!Lc()){if(gn.start(),Ke.set(n.pointerId,n),Pi()||Qi.setPointerCapture?.(n.pointerId),F.mode==="world")return Re.pointer(n.clientX,n.clientY,!0);hi={x:n.clientX,y:n.clientY,d:0,t:performance.now()}}});addEventListener("pointermove",n=>{if(F.film&&Math.hypot(n.movementX,n.movementY)>14&&Lc(),F.film||(F.idle=0),Ii.x=n.clientX,Ii.y=n.clientY,F.mode==="world")return Re.pointer(n.clientX,n.clientY,Ke.size>0||(n.buttons&1)>0);if(F.mode==="view"){if(Ke.has(n.pointerId)){let e=Ke.get(n.pointerId);if(Ke.size===2){let[i,s]=[...Ke.values()];Ke.set(n.pointerId,n);let[r,a]=[...Ke.values()],o=Math.hypot(r.clientX-a.clientX,r.clientY-a.clientY)/Math.max(1,Math.hypot(i.clientX-s.clientX,i.clientY-s.clientY));Pc(Ot.tk*o,(r.clientX+a.clientX)/2,(r.clientY+a.clientY)/2)}else Ot.tx+=n.clientX-e.clientX,Ot.ty+=n.clientY-e.clientY,Ke.set(n.pointerId,n)}return}if(F.mode!=="walk")return;let t=.0021;if(Pi())st.tyaw-=n.movementX*t,st.tpitch=Rn(st.tpitch-n.movementY*t,-1.2,1.2);else if(hi&&Ke.has(n.pointerId)){let e=Ke.get(n.pointerId),i=n.clientX-e.clientX,s=n.clientY-e.clientY;hi.d+=Math.abs(i)+Math.abs(s),hi.d>7&&!Qe&&(st.tyaw+=i*.0042,st.tpitch=Rn(st.tpitch+s*.0042,-1.2,1.2)),Ke.set(n.pointerId,n)}});addEventListener("pointerup",n=>{if(Ke.delete(n.pointerId),F.mode==="world"){Re.pointer(n.clientX,n.clientY,!1);return}F.mode==="walk"&&hi&&n.target===Qi&&(Pi()||hi.d<9)&&Sx(Pi()?Ue/2:n.clientX,Pi()?Se/2:n.clientY),hi=null});addEventListener("pointercancel",n=>{Ke.delete(n.pointerId),hi=null,F.mode==="world"&&Re.pointer(Ii.x,Ii.y,!1)});sn.addEventListener("pointerdown",n=>{n.preventDefault(),Ke.set(n.pointerId,n),sn.setPointerCapture(n.pointerId)});sn.addEventListener("dblclick",n=>Pc(Ot.tk>1.1?1:99,n.clientX,n.clientY));rn.addEventListener("wheel",n=>{n.preventDefault(),Pc(Ot.tk*Math.exp(-n.deltaY*.0016),n.clientX,n.clientY)},{passive:!1});addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||n.code!=="KeyF"&&Lc())return;F.idle=0;let t=n.code,e=document.activeElement?.tagName==="BUTTON";if(t==="Escape"){if(Gt("#index").classList.contains("on"))return Cr(!1);F.mode==="world"?Re.leave():F.mode==="view"?Bs():F.mode==="you"&&Ho();return}if(t==="KeyM")return sd(!gn.muted);if(t==="KeyF"){F.film?An.stop():Li(!0);return}if(t==="KeyI")return Cr();if(F.mode==="title"&&!e&&(t==="Enter"||t==="Space"))return Li();if(F.mode==="view"&&!e&&(t==="Enter"||t==="Space"))return n.preventDefault(),zs();if(F.mode==="walk"&&!e&&(t==="Enter"||t==="Space")){n.preventDefault();let i=id();return i&&Lr(i)}/^(Arrow|Space)/.test(t)&&n.preventDefault(),Qe&&F.mode==="walk"&&/^(Key[WASD]|Arrow)/.test(t)&&(Qe=null),je.add(t)});addEventListener("keyup",n=>je.delete(n.code));addEventListener("blur",()=>je.clear());function id(){let n=null,t=15;for(let e of F.hall?.prints??[]){let i=e.pos[0]-st.x,s=e.pos[2]-st.z,r=Math.hypot(i,s),a=(i*-Math.sin(st.yaw)+s*-Math.cos(st.yaw))/r,o=-(i*e.n[0]+s*e.n[2])/r;r<t&&a>.55&&o>.2&&(t=r,n=e)}return n}function sd(n){gn.mute(n),n||gn.start(),Gt("#mute").textContent=n?"Sound off":"Sound on",Gt("#mute").setAttribute("aria-pressed",!n)}Gt("#mute").onclick=()=>sd(!gn.muted);Gt("#film").onclick=n=>{n.stopPropagation(),Li(!0)};Gt("#play").onclick=()=>Li(!0);Gt("#enter").onclick=()=>Li();Gt("#in").onclick=()=>zs();Gt("#out").onclick=Bs;Gt("#leave").onclick=()=>Re.leave();Gt("#all").onclick=()=>Cr();function Cr(n=!Gt("#index").classList.contains("on")){Gt("#index").classList.toggle("on",n),Gt("#index").inert=!n,Gt("#all").setAttribute("aria-expanded",n),n&&(document.exitPointerLock?.(),Gt("#index button")?.focus())}function bx(){let n=Gt("#grid");for(let t of Er){let e=document.createElement("button");e.type="button",e.innerHTML=`<img loading="lazy" src="thumb/${t.id}.jpg" alt="" width="${Ls[t.id].w}" height="${Ls[t.id].h}"><span></span>`,e.lastChild.textContent=t.text,e.onclick=()=>rd(t),n.append(e)}Gt("#index").inert=!0}async function rd(n){if(Cr(!1),!xn){window.open(`full/${n.id}.jpg`,"_self");return}F.mode==="world"&&(Re.active=null,En.classList.remove("world")),rn.classList.remove("on"),Gt("#you").classList.remove("on"),En.classList.remove("title"),Qe=null,F.film=!1,F.mode="walk";let[t,e]=[n.pos[0]+n.n[0]*9,n.pos[2]+n.n[2]*9];await Pr(n.hall,[t,e,Math.atan2(n.n[0],n.n[2])]),setTimeout(()=>Lr(F.hall.prints.find(i=>i.id===n.id)),500)}function Li(n=!1){if(F.mode==="load")return;gn.start(),document.activeElement&&document.activeElement.blur(),F.idle=0;let t=F.mode==="title";if(t)En.classList.remove("title"),F.mode="walk",!n&&!ji&&Qi.requestPointerLock?.()?.catch?.(()=>{});else if(!n)return;if(n){if(F.mode==="view"&&Bs(),F.mode!=="walk")return;F.entered=t,t?ts({x:0,z:3.5,yaw:0,pitch:0},6.5,()=>An.start()):An.start();return}td(Ne[0].name),ts({x:0,z:3.5,yaw:0,pitch:.02},5.2,()=>ui(ji?"Drag to look. Tap the floor to walk, tap a photograph to go to it.":"Walk with W A S D, look with the mouse. Click a photograph to go to it. The way out is the sun.",11e3))}function Ir(){Ue=innerWidth,Se=innerHeight;let n=Ue/Se;if(kn.aspect=n,kn.fov=n>1.1?58:n>.8?66:76,kn.updateProjectionMatrix(),Tc=Math.min(devicePixelRatio||1,Math.sqrt(37e5/(Ue*Se)),2)*F.scale,xn.setPixelRatio(Tc),xn.setSize(Ue,Se),ed(),Ce&&F.mode==="view"){let t=Ic(Ce);Object.assign(st,{x:t.x,y:t.y,z:t.z,yaw:t.yaw})}Re?.active&&(Re.active.rect=es(Re.active.id))}var Fe={n:0,slow:0,good:0,sum:0,log:[]};function wx(n){if(n>250||document.hidden||(Fe.log.push(n),Fe.log.length>600&&Fe.log.shift(),Fe.n++,Fe.sum+=n,n>21&&Fe.slow++,Fe.n<75))return;F.fps=1e3*Fe.n/Fe.sum;let t=Fe.slow/Fe.n;t>.14&&F.scale>.5?(F.scale=Math.max(.5,F.scale*(t>.5?.8:.9)),F.cap=F.scale,Fe.good=0,Ir()):t<.02&&F.scale<1&&++Fe.good>10&&F.scale*1.08<(F.cap??1)*1.02&&(F.scale=Math.min(1,F.scale*1.08),Fe.good=0,Ir()),Fe.n=Fe.slow=Fe.sum=0}var wc=new U;function Tx(){let n=Ne[0].exit,t=(a,o)=>(wc.set(n.c[0]+a,n.c[1]+o,-77.93).project(kn),[(wc.x*.5+.5)*Ue,(.5-wc.y*.5)*Se]),e=t(0,n.r)[1],i=t(0,-n.r)[1],s=t(-n.r,0)[0],r=t(n.r,0)[0];for(let a of document.querySelectorAll(".ink")){let o=a.getBoundingClientRect();a.style.clipPath=`ellipse(${((r-s)/2).toFixed(1)}px ${((i-e)/2).toFixed(1)}px at ${((s+r)/2-o.left).toFixed(1)}px ${((e+i)/2-o.top).toFixed(1)}px)`}}function ad(n){requestAnimationFrame(ad);let t=n-Ac;Ac=n;let e=Math.min(.05,t/1e3);if(F.mode==="load"||F.freeze)return;if(wx(t),pe.uTime.value+=e,ce.t+=e,F.mode==="title"){let s=ju?0:1;st.x=Math.sin(n*13e-5)*.32*s,st.yaw=-st.x*.02,st.tyaw=st.yaw;let r=[Ii.x/Ue-.5||0,Ii.y/Se-.5||0];F.px=Qn(F.px??0,r[0],2,e),st.x+=F.px*.7*s}dx(e),fx(),kn.position.set(st.x,st.y,st.z),kn.rotation.set(st.pitch,st.yaw,0,"YXZ"),kn.updateMatrixWorld();let i=F.leaving?1:Math.max(F.veilTo,F.near??0);if(F.veil=F.leaving?1:i>F.veil?i:Math.max(i,F.veil-e/1.5),F.mode!=="walk"&&(F.near=0),Rc(),F.hall&&F.mode!=="world"&&!(F.mode==="view"&&rn.classList.contains("solid"))&&F.mode!=="you"&&(Os.people(F.hall,st,e,F.mode==="title"),_x(e),pe.uYou.value.set(st.x,Ne[F.i].floorY,st.z,F.mode==="walk"?1:Math.max(0,F.you??1)),Os.draw(F.hall,kn,null,F.mirror??.5),F.mode==="title"&&Tx()),F.mode==="dolly"?F.you=Math.max(0,(F.you??1)-e*1.5):F.you=1,F.mode==="world"){F.film&&Re.active?.t>45&&Re.leave();let s=Re.update(e,Ue,Se);Re.active&&Re.draw(Ue,Se,Tc),s?gx(s):Ce&&(ce.dwell[Ce.id]=(ce.dwell[Ce.id]??0)+e)}if(F.mode==="view"&&(nd(e),ce.dwell[Ce.id]=(ce.dwell[Ce.id]??0)+e),F.mode==="walk"){F.log=(F.log??0)+e;let s=Pi()?Go(Ue/2,Se/2):ji||hi?{}:Go(Ii.x,Ii.y);if(s.print!==bc&&(bc=s.print,En.classList.toggle("hot",!!bc)),F.log>.25){F.log=0;let r=id(),a=Math.hypot(st.vx,st.vz);r&&r.id!==13&&(ce.dwell[r.id]=(ce.dwell[r.id]??0)+.15),(a>.1||Qe||ce.path.length<4)&&(ce.path.push({x:st.x/Ne[F.i].bounds[1],m:ce.metres,near:r&&r.id!==13?r.id:void 0,stop:a<1}),ce.path.length>2400&&ce.path.shift())}}!F.film&&!document.hidden&&(F.idle+=e,F.idle>(F.mode==="title"?60:150)&&ko.get("idle")!=="off"&&(F.mode==="title"||F.mode==="walk")&&(F.idle=0,Li(!0)))}rn.addEventListener("transitionend",n=>{n.target===rn&&n.propertyName==="opacity"&&rn.classList.toggle("solid",rn.classList.contains("on"))});async function Ax(){bx(),xn=new Io({canvas:Qi,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),xn.outputColorSpace=Vi,xn.toneMapping=wn,xn.autoClear=!1,xn.info.autoReset=!0,ko.has("scale")&&(F.scale=+ko.get("scale")),Ir(),addEventListener("resize",Ir),pe.uNoise.value=Gu(),await Promise.all([ux(),document.fonts.load('500 40px "Familjen Grotesk"'),document.fonts.load('400 40px "League Gothic"')]),pe.uYouMask.value=Ki.stranger,Os=new Fo(xn,Ki),Re=new Uo(xn,Ki,Vo,gn),F.hall=await Rr(0),Os.enter(F.hall),F.i=0,Ec(0,-62.2,0,.105),F.mode="title",En.classList.add("title","ready"),F.veilTo=0,Ac=performance.now(),requestAnimationFrame(ad),Rr(1),ko.has("film")&&Li(!0)}window.__s={S:F,V:ce,eye:st,world:()=>Re,film:An,open:n=>Lr(F.hall.prints.find(t=>t.id===n)),stepIn:zs,closePic:Bs,enterHall:Pr,begin:Li,perf:Fe,prepare:Rr,place:Ec,jump:n=>rd(Er.find(t=>t.id===n)),ORDER:Er,HALLS:Ne,go:ts,WORLDS:wr,pick:Go,tw:()=>Qe,resize:Ir,fit:es,need:n=>(Vo(n),Ar[n].ready)};Ax().catch(n=>{console.error(n),xn=null,En.classList.add("plain","ready"),Gt("#plain").hidden=!1,Cr(!0)});
/*! For license information please see app.js.LEGAL.txt */
