(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,R(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n){return(1-n)*e+n*t}function lt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ut(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dt(e,t){if(t.constructor===Float32Array)return e;let n=ut(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ft(e,t){if(t.constructor===Float32Array)return e;let n=ut(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ht.copy(this).projectOnVector(e),this.sub(ht)}reflect(e){return this.sub(ht.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ht=new B,gt=new mt,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_t.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_t.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_t.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_t=new V,vt=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yt=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bt(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:vt,fromXYZ:yt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:vt,fromXYZ:yt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var xt=bt();function St(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ct(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wt,Tt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wt===void 0&&(wt=qe(`canvas`)),wt.width=e.width,wt.height=e.height;let t=wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=St(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(St(t[e]/255)*255):t[e]=St(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Et=0,Dt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ot(r[t].image)):e.push(Ot(r[t]))}else e=Ot(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var kt=0,At=new B,jt=class r extends tt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kt++}),this.uuid=at(),this.name=``,this.source=new Dt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(At).x}get height(){return this.source.getSize(At).y}get depth(){return this.source.getSize(At).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=300,jt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nt=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Dt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pt=class extends Nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ft=class extends jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},It=class extends jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Lt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Rt.setFromMatrixColumn(e,0).length(),i=1/Rt.setFromMatrixColumn(e,1).length(),a=1/Rt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bt,e,Vt)}lookAt(e,t,n){let r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Ht.crossVectors(n,Wt),Ht.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Ht.crossVectors(n,Wt)),Ht.normalize(),Ut.crossVectors(Wt,Ht),r[0]=Ht.x,r[4]=Ut.x,r[8]=Wt.x,r[1]=Ht.y,r[5]=Ut.y,r[9]=Wt.y,r[2]=Ht.z,r[6]=Ut.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Rt.set(r[0],r[1],r[2]).length(),o=Rt.set(r[4],r[5],r[6]).length(),s=Rt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),zt.copy(this);let c=1/a,l=1/o,u=1/s;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=l,zt.elements[5]*=l,zt.elements[6]*=l,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,t.setFromRotationMatrix(zt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rt=new B,zt=new Lt,Bt=new B(0,0,0),Vt=new B(1,1,1),Ht=new B,Ut=new B,Wt=new B,Gt=new Lt,Kt=new mt,qt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ot(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kt.setFromEuler(this),this.setFromQuaternion(Kt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER=`XYZ`;var Jt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Yt=0,Xt=new B,Zt=new mt,Qt=new Lt,$t=new B,en=new B,tn=new B,nn=new mt,rn=new B(1,0,0),an=new B(0,1,0),on=new B(0,0,1),sn={type:`added`},cn={type:`removed`},ln={type:`childadded`,child:null},un={type:`childremoved`,child:null},dn=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new qt,r=new mt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new V}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.multiply(Zt),this}rotateOnWorldAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.premultiply(Zt),this}rotateX(e){return this.rotateOnAxis(rn,e)}rotateY(e){return this.rotateOnAxis(an,e)}rotateZ(e){return this.rotateOnAxis(on,e)}translateOnAxis(e,t){return Xt.copy(e).applyQuaternion(this.quaternion),this.position.add(Xt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rn,e)}translateY(e){return this.translateOnAxis(an,e)}translateZ(e){return this.translateOnAxis(on,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$t.copy(e):$t.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(en,$t,this.up):Qt.lookAt($t,en,this.up),this.quaternion.setFromRotationMatrix(Qt),r&&(Qt.extractRotation(r.matrixWorld),Zt.setFromRotationMatrix(Qt),this.quaternion.premultiply(Zt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,e,tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};dn.DEFAULT_UP=new B(0,1,0),dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pn={type:`move`},mn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gn={h:0,s:0,l:0},_n={h:0,s:0,l:0};function vn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=st(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vn(i,r,e+1/3),this.g=vn(i,r,e),this.b=vn(i,r,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=hn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}copyLinearToSRGB(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return xt.workingToColorSpace(yn.copy(this),e),Math.round(ot(yn.r*255,0,255))*65536+Math.round(ot(yn.g*255,0,255))*256+Math.round(ot(yn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(yn.copy(this),t);let n=yn.r,r=yn.g,i=yn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ze){xt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,r=yn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(_n);let n=ct(gn.h,_n.h,t),r=ct(gn.s,_n.s,t),i=ct(gn.l,_n.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new H;H.NAMES=hn;var bn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xn=class extends dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new B,Cn=new B,wn=new B,Tn=new B,En=new B,Dn=new B,On=new B,kn=new B,An=new B,jn=new B,Mn=new Mt,Nn=new Mt,Pn=new Mt,Fn=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Sn.subVectors(r,t),Cn.subVectors(n,t),wn.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Cn),s=Sn.dot(wn),c=Cn.dot(Cn),l=Cn.dot(wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tn)!==null&&Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Tn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Tn.x),s.addScaledVector(a,Tn.y),s.addScaledVector(o,Tn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Mn.setScalar(0),Nn.setScalar(0),Pn.setScalar(0),Mn.fromBufferAttribute(e,t),Nn.fromBufferAttribute(e,n),Pn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Mn,i.x),a.addScaledVector(Nn,i.y),a.addScaledVector(Pn,i.z),a}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),Cn.subVectors(e,t),Sn.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),Sn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;En.subVectors(r,n),Dn.subVectors(i,n),kn.subVectors(e,n);let s=En.dot(kn),c=Dn.dot(kn);if(s<=0&&c<=0)return t.copy(n);An.subVectors(e,r);let l=En.dot(An),u=Dn.dot(An);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(En,a);jn.subVectors(e,i);let f=En.dot(jn),p=Dn.dot(jn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Dn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return On.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(On,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(En,a).addScaledVector(Dn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Rn):Rn.fromBufferAttribute(r,t),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),zn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),zn.copy(e.boundingBox)),zn.applyMatrix4(e.matrixWorld),this.union(zn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kn),qn.subVectors(this.max,Kn),Bn.subVectors(e.a,Kn),Vn.subVectors(e.b,Kn),Hn.subVectors(e.c,Kn),Un.subVectors(Vn,Bn),Wn.subVectors(Hn,Vn),Gn.subVectors(Bn,Hn);let t=[0,-Un.z,Un.y,0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,Un.z,0,-Un.x,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,-Un.y,Un.x,0,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0];return!Xn(t,Bn,Vn,Hn,qn)||(t=[1,0,0,0,1,0,0,0,1],!Xn(t,Bn,Vn,Hn,qn))?!1:(Jn.crossVectors(Un,Wn),t=[Jn.x,Jn.y,Jn.z],Xn(t,Bn,Vn,Hn,qn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,zn=new In,Bn=new B,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B,Yn=new B;function Xn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Yn.fromArray(e,a);let o=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),s=t.dot(Yn),c=n.dot(Yn),l=r.dot(Yn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Zn=new B,Qn=new pt,$n=0,er=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$n++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ut(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXY(t,Qn.x,Qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix3(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.round(e*t)}},tr=class extends er{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nr=class extends er{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rr=class extends er{constructor(e,t,n){super(new Float32Array(e),t,n)}},ir=new In,ar=new B,or=new B,sr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ir.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ar,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(or)),this.expandByPoint(ar.copy(e.center).sub(or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cr=0,lr=new Lt,ur=new dn,dr=new B,fr=new In,pr=new In,mr=new B,hr=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?nr:tr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lr.makeRotationFromQuaternion(e),this.applyMatrix4(lr),this}rotateX(e){return lr.makeRotationX(e),this.applyMatrix4(lr),this}rotateY(e){return lr.makeRotationY(e),this.applyMatrix4(lr),this}rotateZ(e){return lr.makeRotationZ(e),this.applyMatrix4(lr),this}translate(e,t,n){return lr.makeTranslation(e,t,n),this.applyMatrix4(lr),this}scale(e,t,n){return lr.makeScale(e,t,n),this.applyMatrix4(lr),this}lookAt(e){return ur.lookAt(e),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,fr.min),this.boundingBox.expandByPoint(mr),mr.addVectors(this.boundingBox.max,fr.max),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(fr.min),this.boundingBox.expandByPoint(fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(fr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(mr.addVectors(fr.min,pr.min),fr.expandByPoint(mr),mr.addVectors(fr.max,pr.max),fr.expandByPoint(mr)):(fr.expandByPoint(pr.min),fr.expandByPoint(pr.max))}fr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mr.fromBufferAttribute(a,t),o&&(dr.fromBufferAttribute(e,t),mr.add(dr)),r=Math.max(r,n.distanceToSquared(mr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new er(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new pt,p=new pt,m=new pt,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new er(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mr.fromBufferAttribute(e,t),mr.normalize(),e.setXYZ(t,mr.x,mr.y,mr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new er(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _r(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=at()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vr=new B,yr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ut(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix4(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyNormalMatrix(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.transformDirection(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new er(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.data.array):Math.round(e*t)}},br=new B,xr=new B,Sr=new V,Cr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=br.subVectors(n,t).cross(xr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sr.getNormalMatrix(e),r=this.coplanarPoint(br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wr=0,Tr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Cr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new pt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends Tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dr,Or=new B,kr=new B,Ar=new B,jr=new pt,Mr=new pt,Nr=new Lt,Pr=new B,Fr=new B,Ir=new B,Lr=new pt,Rr=new pt,zr=new pt,Br=class extends dn{constructor(e=new Er){if(super(),this.isSprite=!0,this.type=`Sprite`,Dr===void 0){Dr=new hr;let e=new gr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute(`position`,new yr(e,3,0,!1)),Dr.setAttribute(`uv`,new yr(e,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),kr.setFromMatrixScale(this.matrixWorld),Nr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Ar.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Vr(Pr.set(-.5,-.5,0),Ar,a,kr,r,i),Vr(Fr.set(.5,-.5,0),Ar,a,kr,r,i),Vr(Ir.set(.5,.5,0),Ar,a,kr,r,i),Lr.set(0,0),Rr.set(1,0),zr.set(1,1);let o=e.ray.intersectTriangle(Pr,Fr,Ir,!1,Or);if(o===null&&(Vr(Fr.set(-.5,.5,0),Ar,a,kr,r,i),Rr.set(0,1),o=e.ray.intersectTriangle(Pr,Ir,Fr,!1,Or),o===null))return;let s=e.ray.origin.distanceTo(Or);s<e.near||s>e.far||t.push({distance:s,point:Or.clone(),uv:Fn.getInterpolation(Or,Pr,Fr,Ir,Lr,Rr,zr,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Vr(e,t,n,r,i,a){jr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Mr.copy(jr):(Mr.x=a*jr.x-i*jr.y,Mr.y=i*jr.x+a*jr.y),e.copy(t),e.x+=Mr.x,e.y+=Mr.y,e.applyMatrix4(Nr)}var Hr=new B,Ur=new B,Wr=new B,Gr=new B,Kr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new Lt,Yr=new Kr,Xr=new sr,Zr=new B,Qr=new B,$r=new B,ei=new B,ti=new B,ni=new B,ri=new B,ii=new B,ai=class extends dn{constructor(e=new hr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=oi(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new B;Fn.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=Fn.getInterpolatedAttribute(i,s,c,l,e,new pt)),a&&(u.uv1=Fn.getInterpolatedAttribute(a,s,c,l,e,new pt)),o&&(u.normal=Fn.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Fn.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var ci=class extends jt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},li=new sr,ui=new pt(.5,.5),di=new B,fi=class{constructor(e=new Cr,t=new Cr,n=new Cr,r=new Cr,i=new Cr,a=new Cr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476+ui.distanceTo(e.center),li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(di.x=r.normal.x>0?e.max.x:e.min.x,di.y=r.normal.y>0?e.max.y:e.min.y,di.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pi=new Lt,mi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fi),n[e].setFromProjectionMatrix(pi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hi=class extends Tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gi=new B,_i=new B,vi=new Lt,yi=new Kr,bi=new sr,xi=new B,Si=new B,Ci=class extends dn{constructor(e=new hr,t=new hi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gi.fromBufferAttribute(t,e-1),_i.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gi.distanceTo(_i);e.setAttribute(`lineDistance`,new rr(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bi.copy(n.boundingSphere),bi.applyMatrix4(r),bi.radius+=i,e.ray.intersectsSphere(bi)===!1)return;vi.copy(r).invert(),yi.copy(e.ray).applyMatrix4(vi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wi(this,e,yi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wi(this,e,yi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wi(this,e,yi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wi(this,e,yi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gi.fromBufferAttribute(s,i),_i.fromBufferAttribute(s,a),n.distanceSqToSegment(gi,_i,xi,Si)>r)return;xi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xi);if(!(c<t.near||c>t.far))return{distance:c,point:Si.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ti=new B,Ei=new B,Di=class extends Ci{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ti.fromBufferAttribute(t,e),Ei.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ti.distanceTo(Ei);e.setAttribute(`lineDistance`,new rr(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Oi=class extends Tr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ki=new Lt,Ai=new Kr,ji=new sr,Mi=new B,Ni=class extends dn{constructor(e=new hr,t=new Oi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ji.copy(n.boundingSphere),ji.applyMatrix4(r),ji.radius+=i,e.ray.intersectsSphere(ji)===!1)return;ki.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Mi.fromBufferAttribute(l,n),Pi(Mi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Mi.fromBufferAttribute(l,a),Pi(Mi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Pi(e,t,n,r,i,a,o){let s=Ai.distanceSqToPoint(e);if(s<n){let n=new B;Ai.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Fi=class extends jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ii=class extends jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class extends jt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ri=class extends Li{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zi=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bi=class e extends hr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rr(c,3)),this.setAttribute(`normal`,new rr(l,3)),this.setAttribute(`uv`,new rr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Vi=class e extends hr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new rr(o,3)),this.setAttribute(`normal`,new rr(s,3)),this.setAttribute(`uv`,new rr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hi=class e extends hr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new rr(u,3)),this.setAttribute(`normal`,new rr(d,3)),this.setAttribute(`uv`,new rr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new pt,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class e extends Hi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=new B,Gi=new B,Ki=new B,qi=new Fn,Ji=class extends hr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(rt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=qi;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),qi.getNormal(Ki),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=qi[c[e]],o=qi[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Ki.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Ki.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Wi.fromBufferAttribute(a,t),Gi.fromBufferAttribute(a,n),d.push(Wi.x,Wi.y,Wi.z),d.push(Gi.x,Gi.y,Gi.z)}this.setAttribute(`position`,new rr(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yi=class e extends hr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rr(p,3)),this.setAttribute(`normal`,new rr(m,3)),this.setAttribute(`uv`,new rr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Xi=class e extends hr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new rr(p,3)),this.setAttribute(`normal`,new rr(m,3)),this.setAttribute(`uv`,new rr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zi=class e extends hr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new rr(c,3)),this.setAttribute(`normal`,new rr(l,3)),this.setAttribute(`uv`,new rr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ea(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ea(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function $i(e){let t={};for(let n=0;n<e.length;n++){let r=Qi(e[n]);for(let e in r)t[e]=r[e]}return t}function ea(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ta(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function na(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xt.workingColorSpace}var ra={clone:Qi,merge:$i},ia=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oa=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ia,this.fragmentShader=aa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=ta(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new pt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends oa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ca=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},la=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function da(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ma=class extends pa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ha=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ga=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_a=class extends pa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ba(n,t,g,y,r);i[p]=va(x,o,_,b,m)}return i}};function va(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ya(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ba(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=va(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ya(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=da(t,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:da(e.times,Array),values:da(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fa(e.settings)&&(n.settings={inTangents:da(e.settings.inTangents,Array),outTangents:da(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fa(this.settings)&&(Sa(this.settings.inTangents,e),Sa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fa(this.settings)&&(Ca(this.settings.inTangents,e),Ca(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ca(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xa.prototype.ValueTypeName=``,xa.prototype.TimeBufferType=Float32Array,xa.prototype.ValueBufferType=Float32Array,xa.prototype.DefaultInterpolation=Pe;var wa=class extends xa{constructor(e,t,n){super(e,t,n)}};wa.prototype.ValueTypeName=`bool`,wa.prototype.ValueBufferType=Array,wa.prototype.DefaultInterpolation=Ne,wa.prototype.InterpolantFactoryMethodLinear=void 0,wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName=`color`;var Ea=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}};Ea.prototype.ValueTypeName=`number`;var Da=class extends pa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Oa=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName=`quaternion`,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends xa{constructor(e,t,n){super(e,t,n)}};ka.prototype.ValueTypeName=`string`,ka.prototype.ValueBufferType=Array,ka.prototype.DefaultInterpolation=Ne,ka.prototype.InterpolantFactoryMethodLinear=void 0,ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends xa{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName=`vector`;var ja=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ma=class extends ja{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Na=new Lt,Pa=new B,Fa=new B,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Pa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pa),Fa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Na,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},La=new B,Ra=new mt,za=new B,Ba=class extends dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Ra,za),za.x===1&&za.y===1&&za.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ra,za.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Ra,za),za.x===1&&za.y===1&&za.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ra,za.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Va=new B,Ha=new pt,Ua=new pt,Wa=class extends Ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Va.x,Va.y).multiplyScalar(-e/Va.z),Va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Va.x,Va.y).multiplyScalar(-e/Va.z)}getViewSize(e,t){return this.getViewBounds(e,Ha,Ua),t.subVectors(Ua,Ha)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ga=class extends Ba{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ka=class extends Ia{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Ka}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ja=-90,Ya=1,Xa=class extends dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Wa(Ja,Ya,e,t);r.layers=this.layers,this.add(r);let i=new Wa(Ja,Ya,e,t);i.layers=this.layers,this.add(i);let a=new Wa(Ja,Ya,e,t);a.layers=this.layers,this.add(a);let o=new Wa(Ja,Ya,e,t);o.layers=this.layers,this.add(o);let s=new Wa(Ja,Ya,e,t);s.layers=this.layers,this.add(s);let c=new Wa(Ja,Ya,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Za=class extends Wa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Qa=`\\[\\]\\.:\\/`,$a=RegExp(`[\\[\\]\\.:\\/]`,`g`),eo=`[^\\[\\]\\.:\\/]`,to=`[^`+Qa.replace(`\\.`,``)+`]`,no=`((?:WC+[\\/:])*)`.replace(`WC`,eo),ro=`(WCOD+)?`.replace(`WCOD`,to),io=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,eo),ao=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,eo),oo=RegExp(`^`+no+ro+io+ao+`$`),so=[`material`,`materials`,`bones`,`map`],co=class{constructor(e,t,n){let r=n||lo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace($a,``)}static parseTrackName(e){let t=oo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);so.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lo.Composite=co,lo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lo.prototype.GetterByBindingType=[lo.prototype._getValue_direct,lo.prototype._getValue_array,lo.prototype._getValue_arrayElement,lo.prototype._getValue_toArray],lo.prototype.SetterByBindingTypeAndVersioning=[[lo.prototype._setValue_direct,lo.prototype._setValue_direct_setNeedsUpdate,lo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lo.prototype._setValue_array,lo.prototype._setValue_array_setNeedsUpdate,lo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lo.prototype._setValue_arrayElement,lo.prototype._setValue_arrayElement_setNeedsUpdate,lo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lo.prototype._setValue_fromArray,lo.prototype._setValue_fromArray_setNeedsUpdate,lo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function uo(e,t,n,r){let i=fo(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function fo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function po(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ho={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},U={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},go={basic:{uniforms:$i([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:ho.meshbasic_vert,fragmentShader:ho.meshbasic_frag},lambert:{uniforms:$i([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:ho.meshlambert_vert,fragmentShader:ho.meshlambert_frag},phong:{uniforms:$i([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ho.meshphong_vert,fragmentShader:ho.meshphong_frag},standard:{uniforms:$i([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ho.meshphysical_vert,fragmentShader:ho.meshphysical_frag},toon:{uniforms:$i([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new H(0)}}]),vertexShader:ho.meshtoon_vert,fragmentShader:ho.meshtoon_frag},matcap:{uniforms:$i([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:ho.meshmatcap_vert,fragmentShader:ho.meshmatcap_frag},points:{uniforms:$i([U.points,U.fog]),vertexShader:ho.points_vert,fragmentShader:ho.points_frag},dashed:{uniforms:$i([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ho.linedashed_vert,fragmentShader:ho.linedashed_frag},depth:{uniforms:$i([U.common,U.displacementmap]),vertexShader:ho.depth_vert,fragmentShader:ho.depth_frag},normal:{uniforms:$i([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:ho.meshnormal_vert,fragmentShader:ho.meshnormal_frag},sprite:{uniforms:$i([U.sprite,U.fog]),vertexShader:ho.sprite_vert,fragmentShader:ho.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ho.background_vert,fragmentShader:ho.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:ho.backgroundCube_vert,fragmentShader:ho.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ho.cube_vert,fragmentShader:ho.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ho.equirect_vert,fragmentShader:ho.equirect_frag},distance:{uniforms:$i([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ho.distance_vert,fragmentShader:ho.distance_frag},shadow:{uniforms:$i([U.lights,U.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:ho.shadow_vert,fragmentShader:ho.shadow_frag}};go.physical={uniforms:$i([go.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:ho.meshphysical_vert,fragmentShader:ho.meshphysical_frag};var _o={r:0,b:0,g:0},vo=new Lt,yo=new V;yo.set(-1,0,0,0,1,0,0,0,1);function bo(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ai(new Bi(1,1,1),new oa({name:`BackgroundCubeMaterial`,uniforms:Qi(go.backgroundCube.uniforms),vertexShader:go.backgroundCube.vertexShader,fragmentShader:go.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yo),l.material.toneMapped=xt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ai(new Yi(2,2),new oa({name:`BackgroundMaterial`,uniforms:Qi(go.background.uniforms),vertexShader:go.background.vertexShader,fragmentShader:go.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(_o,na(e)),n.buffers.color.setClear(_o.r,_o.g,_o.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function xo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function So(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Co(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function wo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Cr,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var To=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bi(5,5,5),i=new oa({name:`CubemapFromEquirect`,uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ai(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Xa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Eo=256,Do=3,Oo=20,ko=256,Ao=16,jo=3,Mo=new B,No=new H,Po=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new ai(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Mo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(No));let h=new Xa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eo,lt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Eo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fo(e,!1,!1),n=Math.log2(e)-Do;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lo(),this._integrationMaterial=Ro());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ao);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-jo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ko*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Fo(e,t,n){return new To(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function Io(e,t,n){return new oa({name:e,uniforms:t,vertexShader:ho.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Lo(){return Io(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ko}u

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
	`)}function Ro(){return Io(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ao}},`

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
	`)}function zo(){return Io(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Oo}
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
	`)}function Bo(){return Io(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Vo(){return Io(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ho(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new To(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Po(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Po(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Uo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Wo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?nr:tr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Go(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ko(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function qo(e,t,n){let r=new WeakMap,i=new Mt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Ft(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new pt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Jo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Yo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Xo(e,t,n,r,i,a){let o=new Pt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hr;u.setAttribute(`position`,new rr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new rr([0,2,0,0,2,0],2));let d=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ai(u,d),p=new Ga(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Pt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Li(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Yo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Zo=new jt,Qo=new Li(1,1),$o=new Ri(1),es=new Ft,ts=new It,ns=new Fi,rs=[],is=[],as=new Float32Array(16),os=new Float32Array(9),ss=new Float32Array(4);function cs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rs[i];if(a===void 0&&(a=new Float32Array(i),rs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ls(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function us(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ds(e,t){let n=is[t];n===void 0&&(n=new Int32Array(t),is[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ls(n,t))return;e.uniform2fv(this.addr,t),us(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ls(n,t))return;e.uniform3fv(this.addr,t),us(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ls(n,t))return;e.uniform4fv(this.addr,t),us(n,t)}}function gs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ls(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),us(n,t)}else{if(ls(n,r))return;ss.set(r),e.uniformMatrix2fv(this.addr,!1,ss),us(n,r)}}function _s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ls(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),us(n,t)}else{if(ls(n,r))return;os.set(r),e.uniformMatrix3fv(this.addr,!1,os),us(n,r)}}function vs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ls(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),us(n,t)}else{if(ls(n,r))return;as.set(r),e.uniformMatrix4fv(this.addr,!1,as),us(n,r)}}function ys(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ls(n,t))return;e.uniform2iv(this.addr,t),us(n,t)}}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ls(n,t))return;e.uniform3iv(this.addr,t),us(n,t)}}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ls(n,t))return;e.uniform4iv(this.addr,t),us(n,t)}}function Cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ls(n,t))return;e.uniform2uiv(this.addr,t),us(n,t)}}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ls(n,t))return;e.uniform3uiv(this.addr,t),us(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ls(n,t))return;e.uniform4uiv(this.addr,t),us(n,t)}}function Ds(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Os(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ds(Qo):Zo,n.setTexture2D(t||a,i)}function ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ts,i)}function As(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ds($o):ns,n.setTextureCube(t||a,i)}function js(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||es,i)}function Ms(e){switch(e){case 5126:return fs;case 35664:return ps;case 35665:return ms;case 35666:return hs;case 35674:return gs;case 35675:return _s;case 35676:return vs;case 5124:case 35670:return ys;case 35667:case 35671:return bs;case 35668:case 35672:return xs;case 35669:case 35673:return Ss;case 5125:return Cs;case 36294:return ws;case 36295:return Ts;case 36296:return Es;case 35678:case 36198:case 36298:case 36306:case 35682:return Os;case 35679:case 36299:case 36307:return ks;case 35680:case 36300:case 36308:case 36293:return As;case 36289:case 36303:case 36311:case 36292:return js}}function Ns(e,t){e.uniform1fv(this.addr,t)}function Ps(e,t){let n=cs(t,this.size,2);e.uniform2fv(this.addr,n)}function Fs(e,t){let n=cs(t,this.size,3);e.uniform3fv(this.addr,n)}function Is(e,t){let n=cs(t,this.size,4);e.uniform4fv(this.addr,n)}function Ls(e,t){let n=cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Rs(e,t){let n=cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function zs(e,t){let n=cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Bs(e,t){e.uniform1iv(this.addr,t)}function Vs(e,t){e.uniform2iv(this.addr,t)}function Hs(e,t){e.uniform3iv(this.addr,t)}function Us(e,t){e.uniform4iv(this.addr,t)}function Ws(e,t){e.uniform1uiv(this.addr,t)}function Gs(e,t){e.uniform2uiv(this.addr,t)}function Ks(e,t){e.uniform3uiv(this.addr,t)}function qs(e,t){e.uniform4uiv(this.addr,t)}function Js(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ds(Qo):Zo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ys(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ts,a[e])}function Xs(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ds($o):ns;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Zs(e,t,n){let r=this.cache,i=t.length,a=ds(n,i);ls(r,a)||(e.uniform1iv(this.addr,a),us(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||es,a[e])}function Qs(e){switch(e){case 5126:return Ns;case 35664:return Ps;case 35665:return Fs;case 35666:return Is;case 35674:return Ls;case 35675:return Rs;case 35676:return zs;case 5124:case 35670:return Bs;case 35667:case 35671:return Vs;case 35668:case 35672:return Hs;case 35669:case 35673:return Us;case 5125:return Ws;case 36294:return Gs;case 36295:return Ks;case 36296:return qs;case 35678:case 36198:case 36298:case 36306:case 35682:return Js;case 35679:case 36299:case 36307:return Ys;case 35680:case 36300:case 36308:case 36293:return Xs;case 36289:case 36303:case 36311:case 36292:return Zs}}var $s=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ms(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qs(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function rc(e,t){e.seq.push(t),e.map[t.id]=t}function ic(e,t,n){let r=e.name,i=r.length;for(nc.lastIndex=0;;){let a=nc.exec(r),o=nc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rc(n,l===void 0?new $s(s,e,t):new ec(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new tc(s),rc(n,e)),n=e}}}var ac=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ic(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function oc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sc=37297,cc=0;function lc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var uc=new V;function dc(e){xt._getMatrix(uc,xt.workingColorSpace,e);let t=`mat3( ${uc.elements.map(e=>e.toFixed(4))} )`;switch(xt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function fc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+lc(e.getShaderSource(t),r)}return i}function pc(e,t){let n=dc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var mc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function hc(e,t){let n=mc[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var gc=new B;function _c(){return xt.getLuminanceCoefficients(gc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${gc.x.toFixed(4)}, ${gc.y.toFixed(4)}, ${gc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function vc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(xc).join(`
`)}function yc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function bc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function xc(e){return e!==``}function Sc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(e){return e.replace(wc,Ec)}function Ec(e,t){let n=ho[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Tc(n)}var Dc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(e){return e.replace(Dc,kc)}function kc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ac(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var jc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Mc(e){return jc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Nc={302:`ENVMAP_MODE_REFRACTION`};function Pc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Nc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Fc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ic(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Fc[e.combine]||`ENVMAP_BLENDING_NONE`}function Lc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Mc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Pc(n),d=Ic(n),f=vc(n),p=yc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(xc).join(`
`),g.length>0&&(g+=`
`)):(h=[Ac(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(xc).join(`
`),g=[Ac(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ho.tonemapping_pars_fragment,n.toneMapping===0?``:hc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ho.colorspace_pars_fragment,pc(`linearToOutputTexel`,n.outputColorSpace),_c(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(xc).join(`
`)),o=Tc(o),o=Sc(o,n),o=Cc(o,n),s=Tc(s),s=Sc(s,n),s=Cc(s,n),o=Oc(o),s=Oc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=oc(i,i.VERTEX_SHADER,v),x=oc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=fc(i,b,`vertex`),n=fc(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ac(i,m),w=bc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,sc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Rc=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bc(e),t.set(e,n)),n}},Bc=class{constructor(e){this.id=Rc++,this.code=e,this.usedTimes=0}};function Vc(e){return e===1030||e===37490||e===36285}function Hc(e,t,n,r,i,a){let o=new Jt,s=new zc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=go[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Vc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&xt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&xt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=go[t];n=ra.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Lc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Uc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Wc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Kc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Wc),r.length>1&&r.sort(t||Gc),i.length>1&&i.sort(t||Gc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function qc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Kc,e.set(t,[i])):n>=r.length?(i=new Kc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Jc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Xc=0;function Zc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Qc(e){let t=new Jc,n=Yc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new Lt,o=new Lt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Zc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Xc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function $c(e){let t=new Qc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function el(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new $c(e),t.set(n,[a])):r>=i.length?(a=new $c(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var tl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nl=`uniform sampler2D shadow_pass;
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
}`,rl=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],il=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],al=new Lt,ol=new B,sl=new B;function cl(e,t,n){let i=new fi,a=new pt,s=new pt,c=new Mt,l=new la,u=new ua,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:tl,fragmentShader:nl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new hr;y.setAttribute(`position`,new er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ai(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Pt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Li(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new To(a.x),p.map.depthTexture=new Ri(a.x,m)):(p.map=new Pt(a.x,a.y),p.map.depthTexture=new Li(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ol.setFromMatrixPosition(d.matrixWorld),e.position.copy(ol),sl.copy(e.position),sl.add(rl[t]),e.up.copy(il[t]),e.lookAt(sl),e.updateMatrixWorld(),n.makeTranslation(-ol.x,-ol.y,-ol.z),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Pt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ll(e,t){function n(){let t=!1,n=new Mt,r=null,i=new Mt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Mt().fromArray(ie),se=new Mt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function ul(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new pt,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:xt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=xt.getPrimaries(xt.workingColorSpace),n=t.colorSpace===``?null:xt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=uo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=uo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=xt.getPrimaries(xt.workingColorSpace),o=t.colorSpace===``?null:xt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function dl(e,t){function n(n,r=``){let i,a=xt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var fl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pl=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oa({vertexShader:fl,fragmentShader:pl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ai(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ml,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new pt,k=null,A=null,ee=new Wa;ee.viewport=new Mt;let j=new Wa;j.viewport=new Mt;let te=[ee,j],M=new Za,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Pt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Li(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Pt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Wa,o.layers.enable(n),o.viewport=new Mt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new zi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new po;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},gl=new Lt,_l=new V;_l.set(-1,0,0,0,1,0,0,0,1);function vl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,na(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(gl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_l),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function yl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var bl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xl=null;function Sl(){return xl===null&&(xl=new ci(bl,16,16,k,g),xl.name=`DFG_LUT`,xl.minFilter=o,xl.magFilter=o,xl.wrapS=t,xl.wrapT=t,xl.generateMipmaps=!1,xl.needsUpdate=!0),xl}var Cl=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Mt,pe=new Mt,me=null,he=new H(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Mt(0,0,_e,ve),Ce=new Mt(0,0,_e,ve),we=!1,Te=new fi,Ee=new mi,De=!1,Oe=!1,ke=new Lt,Ae=new B,je=new Mt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),z(`WebGLRenderer: `+e.message),e}function ct(){Ie=new Uo(F),Ie.init(),at=new dl(F,Ie),Le=new Co(F,Ie,e,at),I=new ll(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Ko(F),L=new Uc,Be=new ul(F,Ie,I,L,Le,at,Re),Ve=new Ho(N),He=new mo(F),ot=new xo(F,He),Ue=new Wo(F,He,Re,ot),Ge=new Jo(F,Ue,He,ot,Re),nt=new qo(F,Le,Be),Qe=new wo(L),Ke=new Hc(N,Ve,Ie,Le,ot,Qe),qe=new vl(N,L),Ye=new qc,Ze=new el(Ie),tt=new bo(N,Ve,I,Ge,x,s),et=new cl(N,Ge,Le),st=new yl(F,Re,Le,I),rt=new So(F,Ie,Re),it=new Go(F,Ie,Re),Re.programs=Ke.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Ye,N.shadowMap=et,N.state=I,N.info=Re}S!==1009&&(ne=new Xo(S,t.width,t.height,o,r,i));let lt=new hl(N,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){lt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),Ye.dispose(),Ze.dispose(),Be.dispose(),L.dispose(),Ve.dispose(),Ge.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),Ke.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,vt),lt.removeEventListener(`sessionend`,yt),bt.stop()};function ut(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),re=!0}function dt(){Xe(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),Re.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),L.remove(e)}function ht(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ze.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Qe.init(this.clippingPlanes,Oe),De===!0&&Qe.setGlobalState(this.clippingPlanes,t),ie!==null&&et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let V=null;function _t(e){V&&V(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new po;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){V=e,lt.setAnimationLoop(e),e===null?bt.stop():bt.start()},lt.addEventListener(`sessionstart`,vt),lt.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Ze.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,We,t.reversedDepth),Oe=this.localClippingEnabled,De=Qe.init(this.clippingPlanes,Oe),k=Ye.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,N.sortObjects)}St(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ne&&tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Qe.beginShadows();let i=j.state.shadowsArray;if(et.render(i,e,t),De===!0&&Qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Ne&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(k,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Ne&&tt.render(e),Ct(k,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ot.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),De===!0&&Qe.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ge.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Qe.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Pt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&tt.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Qe.setGlobalState(N.clippingPlanes,r),Tt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=Ke.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),jt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ac.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Be),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Sl()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Ft(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ac.upload(F,At(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ac.upload(F,At(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Rt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await $e(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function wl(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Tl(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t|0}function El(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x3c6ef35f)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296}function Dl(e,t,n,r){let i=Math.imul(e,374761393)+Math.imul(t,0x41c64e6d)+Math.imul(n,668265263)+Math.imul(r,0x3c6ef35f)|0;return i=Math.imul(i^i>>>13,0x4bf19f61),((i^i>>>16)>>>0)/4294967296}var Ol=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],kl=.3660254037844386,Al=.21132486540518713,jl=class{constructor(e){let t=wl(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=t()*(e+1)|0,i=n[e];n[e]=n[r],n[r]=i}this.perm=new Uint8Array(512),this.pm=new Uint8Array(512);for(let e=0;e<512;e++)this.perm[e]=n[e&255],this.pm[e]=this.perm[e]%12}n2(e,t){let n=this.perm,r=this.pm,i=(e+t)*kl,a=Math.floor(e+i),o=Math.floor(t+i),s=(a+o)*Al,c=e-(a-s),l=t-(o-s),u=+(c>l),d=1-u,f=c-u+Al,p=l-d+Al,m=c-1+2*Al,h=l-1+2*Al,g=a&255,_=o&255,v=0,y=.5-c*c-l*l;if(y>0){let e=Ol[r[g+n[_]]];y*=y,v+=y*y*(e[0]*c+e[1]*l)}if(y=.5-f*f-p*p,y>0){let e=Ol[r[g+u+n[_+d]]];y*=y,v+=y*y*(e[0]*f+e[1]*p)}if(y=.5-m*m-h*h,y>0){let e=Ol[r[g+1+n[_+1]]];y*=y,v+=y*y*(e[0]*m+e[1]*h)}return 70*v}n3(e,t,n){let r=this.perm,i=this.pm,a=(e+t+n)/3,o=Math.floor(e+a),s=Math.floor(t+a),c=Math.floor(n+a),l=(o+s+c)/6,u=e-(o-l),d=t-(s-l),f=n-(c-l),p,m,h,g,_,v;u>=d?d>=f?(p=1,m=0,h=0,g=1,_=1,v=0):u>=f?(p=1,m=0,h=0,g=1,_=0,v=1):(p=0,m=0,h=1,g=1,_=0,v=1):d<f?(p=0,m=0,h=1,g=0,_=1,v=1):u<f?(p=0,m=1,h=0,g=0,_=1,v=1):(p=0,m=1,h=0,g=1,_=1,v=0);let y=u-p+1/6,b=d-m+1/6,x=f-h+1/6,S=u-g+1/3,C=d-_+1/3,w=f-v+1/3,T=u-.5,E=d-.5,D=f-.5,O=o&255,k=s&255,A=c&255,ee=0,j=.6-u*u-d*d-f*f;if(j>0){let e=Ol[i[O+r[k+r[A]]]];j*=j,ee+=j*j*(e[0]*u+e[1]*d+e[2]*f)}if(j=.6-y*y-b*b-x*x,j>0){let e=Ol[i[O+p+r[k+m+r[A+h]]]];j*=j,ee+=j*j*(e[0]*y+e[1]*b+e[2]*x)}if(j=.6-S*S-C*C-w*w,j>0){let e=Ol[i[O+g+r[k+_+r[A+v]]]];j*=j,ee+=j*j*(e[0]*S+e[1]*C+e[2]*w)}if(j=.6-T*T-E*E-D*D,j>0){let e=Ol[i[O+1+r[k+1+r[A+1]]]];j*=j,ee+=j*j*(e[0]*T+e[1]*E+e[2]*D)}return 32*ee}};function Ml(e,t,n,r){let i=1,a=1,o=0,s=0;for(let c=0;c<r;c++)o+=i*e.n2(t*a,n*a),s+=i,i*=.5,a*=2;return o/s}var W=[{id:0,name:`air`,label:`Air`,shape:`none`,opaque:!1,solid:!1,pass:0,light:0,tex:[0,0,0],scale:[1,1,1],hard:0}],G={air:0},K={},Nl=[],Pl=[],Fl=[],Il={},Ll=()=>new Uint8Array(1024),Rl={OPAQUE:Ll(),SOLID:Ll(),OPACITY:Ll(),EMIT:Ll(),SHAPE:Ll(),PASS:Ll(),TARGET:Ll(),STONE:Ll(),CIRC:Ll(),ON:Ll(),TICK:Ll(),CONN:Ll(),LINK:Ll(),CLIMB:Ll(),FAM:new Uint16Array(1024)},zl=[[`white`,`White`,[240,240,240]],[`lightgray`,`Light Gray`,[160,160,160]],[`gray`,`Gray`,[84,84,90]],[`black`,`Black`,[30,30,34]],[`brown`,`Brown`,[112,72,42]],[`red`,`Red`,[192,42,42]],[`orange`,`Orange`,[236,126,32]],[`yellow`,`Yellow`,[246,206,52]],[`lime`,`Lime`,[122,202,42]],[`green`,`Green`,[62,122,42]],[`cyan`,`Cyan`,[32,152,162]],[`lightblue`,`Light Blue`,[92,172,232]],[`blue`,`Blue`,[46,72,192]],[`purple`,`Purple`,[126,56,186]],[`magenta`,`Magenta`,[202,72,182]],[`pink`,`Pink`,[242,152,182]]],Bl=[[`oak`,`Oak`],[`birch`,`Birch`],[`pine`,`Pine`],[`acacia`,`Acacia`],[`cherry`,`Cherry`],[`maple`,`Maple`]],Vl=[[`stone`,`Stone`],[`granite`,`Granite`],[`marble`,`Marble`],[`basalt`,`Basalt`],[`limestone`,`Limestone`],[`slate`,`Slate`],[`deepstone`,`Deepstone`],[`sandstone`,`Sandstone`]],Hl=[[`diamond`,`Diamond`,[90,230,225]],[`emerald`,`Emerald`,[40,210,110]],[`ruby`,`Ruby`,[225,40,70]],[`sapphire`,`Sapphire`,[50,100,235]],[`amethyst`,`Amethyst`,[170,90,230]],[`topaz`,`Topaz`,[250,170,40]]],Ul=[[`iron`,`Iron`,[215,215,220]],[`copper`,`Copper`,[205,120,70]],[`gold`,`Gold`,[250,205,60]]],Wl=[[`red`,`Poppy`,[220,40,40]],[`yellow`,`Buttercup`,[250,215,50]],[`blue`,`Bluebell`,[70,110,240]],[`white`,`Daisy`,[245,245,245]],[`pink`,`Tulip`,[245,130,180]],[`purple`,`Violet`,[150,80,220]]],Gl=[[`wood`,`Wooden`,[156,116,66],2,`#planks`],[`stone`,`Stone`,[132,132,134],3,`cobble`],[`copper`,`Copper`,[205,120,70],4,`copper_ingot`],[`iron`,`Iron`,[215,215,220],5,`iron_ingot`],[`gold`,`Golden`,[250,205,60],7,`gold_ingot`],[`diamond`,`Diamond`,[90,230,225],9,`diamond`],[`emerald`,`Emerald`,[40,210,110],10,`emerald`],[`ruby`,`Ruby`,[225,40,70],11,`ruby`],[`sapphire`,`Sapphire`,[50,100,235],11,`sapphire`],[`amethyst`,`Amethyst`,[170,90,230],12,`amethyst`],[`topaz`,`Topaz`,[250,170,40],12,`topaz`],[`obsidian`,`Obsidian`,[70,50,104],14,`obsidian`]],Kl=[[`pickaxe`,`Pickaxe`,`pick`,3,3],[`axe`,`Axe`,`axe`,3,4],[`shovel`,`Shovel`,`shovel`,1,2],[`sword`,`Sword`,`sword`,2,5]];function q(e,t,n,r={}){let i=typeof n==`string`?[n,n,n]:[n.top,n.bottom??n.top,n.side],a={id:W.length,name:e,label:t,texNames:i,tex:[0,0,0],shape:`cube`,opaque:!0,solid:!0,pass:0,light:0,hard:1,tool:null,tint:null,cat:`Building`,liquid:!1,tags:[],...r};return a.scale=Array.isArray(r.scale)?r.scale:[,,,].fill(r.scale??.5),a.shape===`cross`&&Object.assign(a,{opaque:!1,solid:!1,pass:2,scale:[1,1,1],hard:r.hard??.05}),a.shape===`model`&&(a.opaque=!1,a.solid=r.solid??!0),W.push(a),G[e]=a.id,a}var ql=(e,t,n,r={})=>q(e,t,n,{shape:`cross`,cat:`Plants`,...r}),Jl=`Nature`,Yl=`Stone`,Xl=`Wood`,Zl=`Ores & Gems`,Ql=`Colors`,$l=`Decor`;q(`grass`,`Grass`,{top:`grass_top`,bottom:`dirt`,side:`grass_side`},{hard:.6,tool:`shovel`,drop:`dirt`,scale:[.5,.5,1],cat:Jl}),q(`dirt`,`Dirt`,`dirt`,{hard:.5,tool:`shovel`,cat:Jl}),q(`drygrass`,`Dry Grass`,{top:`drygrass_top`,bottom:`dirt`,side:`drygrass_side`},{hard:.6,tool:`shovel`,drop:`dirt`,scale:[.5,.5,1],cat:Jl}),q(`snowgrass`,`Snowy Grass`,{top:`snow`,bottom:`dirt`,side:`snowgrass_side`},{hard:.6,tool:`shovel`,drop:`dirt`,scale:[.5,.5,1],cat:Jl}),q(`sand`,`Sand`,`sand`,{hard:.5,tool:`shovel`,cat:Jl}),q(`redsand`,`Red Sand`,`redsand`,{hard:.5,tool:`shovel`,cat:Jl}),q(`gravel`,`Gravel`,`gravel`,{hard:.6,tool:`shovel`,cat:Jl}),q(`clay`,`Clay`,`clay`,{hard:.6,tool:`shovel`,cat:Jl}),q(`mud`,`Mud`,`mud`,{hard:.5,tool:`shovel`,cat:Jl}),q(`moss`,`Moss`,`moss`,{hard:.4,tool:`shovel`,cat:Jl}),q(`snow`,`Snow`,`snow`,{hard:.3,tool:`shovel`,cat:Jl}),q(`ice`,`Ice`,`ice`,{hard:.5,tool:`pick`,opaque:!1,pass:1,cat:Jl}),q(`water`,`Water`,`water`,{hard:-1,opaque:!1,solid:!1,pass:1,liquid:!0,cat:Jl}),q(`lava`,`Lava`,`lava`,{hard:-1,opaque:!1,solid:!1,liquid:!0,light:15,cat:Jl});for(let[e,t]of Vl)q(e,t,e,{hard:e===`deepstone`?2.5:1.5,tool:`pick`,drop:e===`stone`?`cobble`:void 0,stonelike:e!==`sandstone`,cat:Yl}),q(e+`_bricks`,t+` Bricks`,e+`_bricks`,{hard:2,tool:`pick`,cat:Yl}),q(e+`_polished`,`Polished `+t,e+`_polished`,{hard:2,tool:`pick`,cat:Yl});q(`cobble`,`Cobblestone`,`cobble`,{hard:2,tool:`pick`,cat:Yl}),q(`mossy_cobble`,`Mossy Cobblestone`,`mossy_cobble`,{hard:2,tool:`pick`,cat:Yl}),q(`bricks`,`Clay Bricks`,`bricks`,{hard:2,tool:`pick`,cat:Yl}),q(`obsidian`,`Obsidian`,`obsidian`,{hard:20,tool:`pick`,cat:Yl}),q(`bedrock`,`Bedrock`,`bedrock`,{hard:-1,cat:Yl}),q(`coal_ore`,`Coal Ore`,`coal_ore`,{hard:3,tool:`pick`,drop:`coal`,cat:Zl});for(let[e,t]of Ul)q(e+`_ore`,t+` Ore`,e+`_ore`,{hard:3,tool:`pick`,cat:Zl});for(let[e,t]of Hl)q(e+`_ore`,t+` Ore`,e+`_ore`,{hard:3.5,tool:`pick`,drop:e,cat:Zl});q(`coal_block`,`Coal Block`,`coal_block`,{hard:3,tool:`pick`,cat:Zl});for(let[e,t]of Ul)q(e+`_block`,t+` Block`,e+`_block`,{hard:4,tool:`pick`,scale:1,cat:Zl});for(let[e,t]of Hl)q(e+`_block`,t+` Block`,e+`_block`,{hard:4,tool:`pick`,cat:Zl});for(let[e,t]of Bl)q(e+`_log`,t+` Log`,{top:e+`_top`,side:e+`_bark`},{hard:2,tool:`axe`,scale:[1,1,.5],tags:[`#log`],cat:Xl}),q(e+`_planks`,t+` Planks`,e+`_planks`,{hard:1.5,tool:`axe`,tags:[`#planks`],cat:Xl}),q(e+`_leaves`,t+` Leaves`,e+`_leaves`,{hard:.2,opaque:!1,cat:Xl});for(let[e,t,n]of[[`wool`,`Wool`,{hard:.8}],[`concrete`,`Concrete`,{hard:1.8,tool:`pick`}],[`terracotta`,`Terracotta`,{hard:1.5,tool:`pick`}],[`tiles`,`Tiles`,{hard:1.5,tool:`pick`,scale:1}],[`glass`,`Glass`,{hard:.3,opaque:!1,pass:1,scale:1}],[`lamp`,`Lamp`,{hard:.3,light:15,scale:1}]])for(let[r,i,a]of zl)q(e+`_`+r,i+` `+t,e,{...n,tint:a,cat:Ql});q(`workbench`,`Workbench`,{top:`bench_top`,bottom:`oak_planks`,side:`bench_side`},{hard:2,tool:`axe`,scale:1,use:`bench`,cat:$l}),q(`furnace`,`Furnace`,{top:`furnace_top`,side:`furnace_side`},{hard:3,tool:`pick`,scale:1,use:`furnace`,cat:$l}),q(`bookshelf`,`Bookshelf`,{top:`oak_planks`,side:`bookshelf`},{hard:1.5,tool:`axe`,scale:[.5,.5,1],cat:$l}),q(`boom`,`Boom Barrel`,{top:`boom_top`,side:`boom_side`},{hard:.2,scale:1,use:`boom`,cat:$l}),q(`hay`,`Hay Bale`,{top:`hay_top`,side:`hay_side`},{hard:.5,scale:1,cat:$l}),q(`sunstone`,`Sunstone`,`lamp`,{hard:.5,light:15,scale:1,tint:[255,214,120],cat:$l}),q(`cactus`,`Cactus`,{top:`cactus_top`,side:`cactus_side`},{hard:.4,scale:1,cat:Jl}),ql(`tallgrass`,`Tall Grass`,`tallgrass`,{drop:null}),ql(`fern`,`Fern`,`fern`);for(let[e,t]of Wl)ql(`flower_`+e,t,`flower_`+e);ql(`mushroom_red`,`Red Mushroom`,`mushroom_red`),ql(`mushroom_brown`,`Brown Mushroom`,`mushroom_brown`),ql(`glowshroom`,`Glowshroom`,`glowshroom`,{light:9}),ql(`deadbush`,`Dry Bush`,`deadbush`,{drop:`stick`}),ql(`torch`,`Torch`,`torch`,{light:14,cat:$l});var eu=1e3;function tu(e,t,n,r,i={}){let a=eu++;return Nl[a]={id:a,name:e,label:t,cat:n,icon:r,tags:[],...i},K[e]=a,a}tu(`stick`,`Stick`,`Items`,{k:`stick`}),tu(`coal`,`Coal`,`Items`,{k:`blob`,c:[36,36,40]});for(let[e,t,n]of Ul)tu(e+`_ingot`,t+` Ingot`,`Items`,{k:`ingot`,c:n});for(let[e,t,n]of Hl)tu(e,t,`Ores & Gems`,{k:`gem`,c:n});tu(`leather`,`Leather`,`Items`,{k:`blob`,c:[150,90,50]}),tu(`feather`,`Feather`,`Items`,{k:`feather`});for(let[e,t,n,r,i]of[[`apple`,`Apple`,4,[215,40,40],`round`],[`golden_apple`,`Golden Apple`,20,[250,205,60],`round`],[`berries`,`Berries`,2,[170,40,110],`berries`],[`bread`,`Bread`,6,[205,150,80],`loaf`],[`cookie`,`Cookie`,3,[190,130,70],`round`],[`raw_meat`,`Raw Meat`,2,[220,90,90],`meat`],[`cooked_meat`,`Steak`,9,[130,76,44],`meat`],[`raw_chicken`,`Raw Chicken`,2,[240,180,170],`meat`],[`cooked_chicken`,`Roast Chicken`,7,[200,140,70],`meat`]])tu(e,t,`Food`,{k:`food`,c:r,kind:i},{food:n});for(let[e,t,n,r]of Gl)for(let[i,a,o,,s]of Kl)tu(e+`_`+i,t+` `+a,`Tools`,{k:`tool`,type:o,c:n},{tool:{type:o,speed:r,dmg:s+Math.floor(r/2)},stack:1});var J=(e,t,n,r=null)=>Pl.push({out:e,n:t,ins:n,station:r});for(let[e]of Bl)J(e+`_planks`,4,[[e+`_log`,1]]);J(`stick`,4,[[`#planks`,2]]),J(`workbench`,1,[[`#planks`,4]]),J(`torch`,4,[[`coal`,1],[`stick`,1]]),J(`sandstone`,1,[[`sand`,4]]),J(`bread`,1,[[`hay`,1]]),J(`furnace`,1,[[`cobble`,8]],`bench`);for(let[e,,,,t]of Gl)for(let[n,,,r]of Kl)J(e+`_`+n,1,[[t,r],[`stick`,n===`sword`?1:2]],`bench`);for(let[e]of[...Hl,[`coal`]])J(e+`_block`,1,[[e,9]],`bench`),J(e,9,[[e+`_block`,1]]);for(let[e]of Ul)J(e+`_block`,1,[[e+`_ingot`,9]],`bench`),J(e+`_ingot`,9,[[e+`_block`,1]]),J(e+`_ingot`,1,[[e+`_ore`,1]],`furnace`);for(let[e]of Vl)J(e+`_bricks`,4,[[e,4]],`bench`),J(e+`_polished`,4,[[e+`_bricks`,4]],`bench`);J(`bookshelf`,1,[[`#planks`,6],[`leather`,1]],`bench`),J(`boom`,1,[[`sand`,4],[`coal`,4]],`bench`),J(`lamp_white`,1,[[`glass_white`,1],[`torch`,1]],`bench`),J(`wool_white`,1,[[`feather`,4]],`bench`),J(`golden_apple`,1,[[`apple`,1],[`gold_ingot`,4]],`bench`),J(`cookie`,4,[[`bread`,1],[`berries`,1]],`bench`),J(`stone`,1,[[`cobble`,1]],`furnace`),J(`glass_white`,1,[[`sand`,1]],`furnace`),J(`bricks`,1,[[`clay`,1]],`furnace`),J(`coal`,1,[[`#log`,1]],`furnace`),J(`cooked_meat`,1,[[`raw_meat`,1]],`furnace`),J(`cooked_chicken`,1,[[`raw_chicken`,1]],`furnace`);var nu=`Shapes`,ru=`Power`,iu=`Farming`;function au(e,t,n,r,i){let a=0;return i.map(([i,o],s)=>{let c=q(e+i,t,o.tex||n,{...r,...o,hidden:s>0});return a||=c.id,c.base=a,c.id})}var ou=[0];for(let e=1;e<=7;e++)ou[e]=q(`water_`+e,`Water`,`water`,{hard:-1,opaque:!1,solid:!1,pass:1,liquid:!0,fam:`water`,lvl:e,lh:e/8,hidden:!0,drop:null}).id;ou[8]=G.water,Object.assign(W[G.water],{fam:`water`,lvl:8,lh:.875}),W[G.lava].lh=.875;var su=[...Bl.map(([e,t])=>[e+`_planks`,t,e]),[`cobble`,`Cobblestone`],[`stone`,`Stone`],[`stone_bricks`,`Stone Brick`],[`sandstone`,`Sandstone`],[`bricks`,`Brick`],[`marble_polished`,`Marble`],[`basalt_bricks`,`Basalt Brick`],[`deepstone_bricks`,`Deepstone Brick`]],cu=[[.5,.5,0,1,1,1],[0,.5,0,.5,1,1],[0,.5,.5,1,1,1],[0,.5,0,1,1,.5]];function lu([e,t,n]){let r=W[G[e]],i=n||e,a={shape:`model`,hard:r.hard,tool:r.tool,scale:r.scale,shade:1,cat:nu},o={top:r.texNames[0],bottom:r.texNames[1],side:r.texNames[2]};au(i+`_slab`,t+` Slab`,o,{...a,place:`slab`},[[``,{boxes:[[0,0,0,1,.5,1]]}],[`_top`,{boxes:[[0,.5,0,1,1,1]]}]]),au(i+`_stairs`,t+` Stairs`,o,{...a,place:`stairs`},cu.map((e,t)=>[t?`_`+t:``,{boxes:[[0,0,0,1,.5,1],e]}])),J(i+`_slab`,6,[[e,3]],`bench`),J(i+`_stairs`,4,[[e,6]],`bench`)}su.forEach(lu);var uu=[[0,0,0,.19,1,1],[.81,0,0,1,1,1],[0,0,0,1,1,.19],[0,0,.81,1,1,1]],du=[2,3,1,0],fu={};function pu(e,t,n,r=e){let i=[],a=fu[e]=[[[],[]],[[],[]]];for(let t=0;t<2;t++)for(let n=0;n<2;n++)for(let a=0;a<4;a++)i.push([t||n||a?`_${t}${n}${a}`:``,{boxes:[uu[n?du[a]:a]],door:{type:e,half:t,open:n,f:a},tex:r+(t?`_top`:`_bottom`)}]);au(e,t,r+`_bottom`,{...n,shape:`model`,scale:1,use:`door`,place:`door`,flat:[r+`_top`,r+`_bottom`],circ:`use`,cat:$l},i).forEach((e,t)=>{a[t>>3][t>>2&1][t&3]=e})}pu(`oak_door`,`Oak Door`,{hard:1.5,tool:`axe`}),pu(`steel_door`,`Steel Door`,{hard:4,tool:`pick`,locked:!0}),q(`chest`,`Chest`,{top:`chest_top`,side:`chest_side`},{hard:2,tool:`axe`,scale:1,use:`chest`,cat:$l}),q(`farmland`,`Farmland`,{top:`farmland`,bottom:`dirt`,side:`dirt`},{hard:.5,tool:`shovel`,drop:`dirt`,cat:Jl});var mu={};for(let[e,t]of[[`wheat`,`Wheat`],[`carrot`,`Carrots`],[`potato`,`Potatoes`]])mu[e]=[0,1,2,3].map(n=>ql(e+`_crop_`+n,t,e+`_`+n,{hidden:!0,drop:null,crop:{t:e,s:n},tick:1}).id);for(let[e,t]of Bl)ql(e+`_sapling`,t+` Sapling`,e+`_sapling`,{sapling:e,tick:1});var hu={shape:`model`,solid:!1,scale:1,pass:2,hard:.1,cat:ru};au(`wire`,`Power Wire`,`wire`,{...hu,flat:!0,circ:`wire`,boxes:[[0,0,0,1,.04,1]]},[[``,{}],[`_on`,{tex:`wire_on`,on:1,light:4}]]);var gu=[.28,0,.25,.72,.14,.75];au(`lever`,`Lever`,`cobble`,{...hu,circ:`src`,use:`lever`},[[``,{boxes:[gu,[.44,.1,.2,.56,.55,.36]]}],[`_on`,{on:1,boxes:[gu,[.44,.1,.64,.56,.55,.8]]}]]),au(`button`,`Button`,`stone_polished`,{...hu,circ:`src`,use:`button`},[[``,{boxes:[[.32,0,.32,.68,.2,.68]]}],[`_on`,{on:1,boxes:[[.32,0,.32,.68,.08,.68]]}]]),au(`plate`,`Pressure Plate`,`oak_planks`,{...hu,circ:`src`},[[``,{boxes:[[.06,0,.06,.94,.08,.94]]}],[`_on`,{on:1,boxes:[[.06,0,.06,.94,.03,.94]]}]]),q(`battery`,`Battery Block`,{top:`battery_top`,side:`battery`},{hard:2,tool:`pick`,scale:1,circ:`src`,on:1,cat:ru}),au(`signal_lamp`,`Signal Lamp`,`signal_lamp`,{hard:.5,scale:1,circ:`use`,cat:ru},[[``,{}],[`_on`,{tex:`signal_lamp_on`,on:1,light:15}]]),W[G.boom].circ=`use`,q(`emberrock`,`Emberrock`,`emberrock`,{hard:1.2,tool:`pick`,stonelike:!0,cat:Yl}),q(`ashstone`,`Ashstone`,`ashstone`,{hard:1.5,tool:`pick`,stonelike:!0,cat:Yl}),q(`glowcrystal`,`Glow Crystal`,`glowcrystal`,{hard:1,tool:`pick`,light:14,cat:Zl}),q(`cloudstone`,`Cloudstone`,`cloudstone`,{hard:.6,tool:`pick`,cat:Yl}),q(`gateway_ember`,`Ember Gateway`,`gateway_ember`,{hard:3,tool:`pick`,scale:1,light:12,use:`gate`,gate:1,cat:$l}),q(`gateway_sky`,`Sky Gateway`,`gateway_sky`,{hard:3,tool:`pick`,scale:1,light:12,use:`gate`,gate:2,cat:$l});for(let[e,t,n,r]of Gl)tu(e+`_hoe`,t+` Hoe`,`Tools`,{k:`tool`,type:`hoe`,c:n},{tool:{type:`hoe`,speed:r,dmg:2},stack:1});tu(`wheat_seeds`,`Wheat Seeds`,iu,{k:`seeds`,c:[150,170,70]},{plant:`wheat`}),tu(`wheat`,`Wheat`,iu,{k:`wheat`}),tu(`carrot`,`Carrot`,iu,{k:`food`,c:[240,130,30],kind:`carrot`},{food:3,plant:`carrot`}),tu(`potato`,`Potato`,iu,{k:`food`,c:[200,160,90],kind:`round`},{food:1,plant:`potato`}),tu(`baked_potato`,`Baked Potato`,`Food`,{k:`food`,c:[225,180,100],kind:`round`},{food:6}),tu(`bucket`,`Bucket`,`Items`,{k:`bucket`},{stack:16}),tu(`water_bucket`,`Water Bucket`,`Items`,{k:`bucket`,c:[60,130,230]},{stack:1,pour:`water`}),tu(`lava_bucket`,`Lava Bucket`,`Items`,{k:`bucket`,c:[250,120,30]},{stack:1,pour:`lava`});for(let[e,,,,t]of Gl)J(e+`_hoe`,1,[[t,2],[`stick`,2]],`bench`);J(`oak_door`,1,[[`#planks`,6]],`bench`),J(`steel_door`,1,[[`iron_ingot`,6]],`bench`),J(`chest`,1,[[`#planks`,8]],`bench`),J(`bread`,1,[[`wheat`,3]]),J(`hay`,1,[[`wheat`,9]],`bench`),J(`wheat`,9,[[`hay`,1]]),J(`baked_potato`,1,[[`potato`,1]],`furnace`),J(`bucket`,1,[[`iron_ingot`,3]],`bench`),J(`wire`,8,[[`copper_ingot`,1]],`bench`),J(`lever`,1,[[`stick`,1],[`cobble`,1]],`bench`),J(`button`,1,[[`stone`,1]],`bench`),J(`plate`,1,[[`#planks`,2]],`bench`),J(`battery`,1,[[`copper_ingot`,4],[`coal`,1]],`bench`),J(`signal_lamp`,1,[[`glass_white`,1],[`copper_ingot`,1]],`bench`),J(`gateway_ember`,1,[[`basalt`,4],[`ruby`,1]],`bench`),J(`gateway_sky`,1,[[`marble`,4],[`sapphire`,1]],`bench`);var _u=[[`helmet`,`Helmet`,5,2],[`chestplate`,`Chestplate`,8,4],[`leggings`,`Leggings`,7,3],[`boots`,`Boots`,4,2]];Gl.forEach(([e,t,n],r)=>_u.forEach(([i,a,,o],s)=>{tu(e+`_`+i,t+` `+a,`Armor`,{k:`armor`,part:s,c:n},{armor:{slot:s,def:o*(.4+.6*(r+1)/Gl.length),hex:n[0]<<16|n[1]<<8|n[2]},stack:1})}));for(let[e,,,,t]of Gl)for(let[n,,r]of _u)J(e+`_`+n,1,[[t,r]],`bench`);var vu=`Pieces`,yu=[[`cobble`,`Cobblestone`],[`mossy_cobble`,`Mossy Cobblestone`],[`stone`,`Stone`],[`stone_bricks`,`Stone Brick`],[`granite`,`Granite`],[`limestone`,`Limestone`],[`slate`,`Slate`],[`sandstone`,`Sandstone`],[`bricks`,`Brick`],[`marble_polished`,`Marble`],[`basalt_bricks`,`Basalt Brick`],[`deepstone_bricks`,`Deepstone Brick`]],bu=e=>{let t=W[G[e]].texNames;return{top:t[0],bottom:t[1],side:t[2]}},xu=(e,t)=>e.map(([e,n,r,i,a,o])=>t===2?[e,n,r,i,a,o]:t===3?[e,n,1-o,i,a,1-r]:t===0?[r,n,e,o,a,i]:[1-o,n,e,1-r,a,i]),Su=(e,t)=>[0,1,2,3].map(n=>[n?`_`+n:``,{boxes:xu(e,n),side:n,...t&&{hit:xu(t,n)}}]),Cu=(e,t,n)=>[[e,0,e,t,n,t],[1-t,0,e,1-e,n,t],[e,0,1-t,t,n,1-e],[1-t,0,1-t,1-e,n,1-e]];function wu(e,t,n,r,i){let a=.5-e/2,o=.5+e/2,s=.5-t/2,c=.5+t/2;return Array.from({length:16},(e,t)=>{let l=[];if(i&&(t===3||t===12)){for(let[e,r]of n)l.push(t===3?[0,e,s,1,r,c]:[s,e,0,c,r,1]);return l}l.push([a,0,a,o,r,o]);for(let[e,r]of n)t&1&&l.push([o,e,s,1,r,c]),t&2&&l.push([0,e,s,a,r,c]),t&4&&l.push([s,e,o,c,r,1]),t&8&&l.push([s,e,0,c,r,a]);return l})}var Tu={cv:wu(.25,.125,[[.375,.5625],[.75,.9375]],1),cc:wu(.25,.25,[[0,1.5]],1.5)},Eu={cv:wu(.5,.375,[[0,.8125]],1,!0),cc:wu(.5,.375,[[0,1.5]],1.5)},Du={cv:wu(.125,.125,[[0,1]],1,!0)};Du.cv[0]=[...Du.cv[3],...Du.cv[12]],Du.cc=Du.cv;var Ou=(e,t,n,r,i,a)=>q(e,t,n,{shape:`model`,cat:vu,conn:i,link:i,cv:r.cv,cc:r.cc,boxes:r.cv[3],...a});[[`granite`,`Granite`],[`limestone`,`Limestone`],[`slate`,`Slate`],[`mossy_cobble`,`Mossy Cobblestone`]].forEach(lu);var ku=[[.12,0,.02,.22,1,.12],[.78,0,.02,.88,1,.12],...[.125,.375,.625,.875].map(e=>[.22,e-.04,.04,.78,e+.04,.1])],Au=[[.12,0,.02,.88,1,.12]],ju={shape:`model`,solid:!1,free:!0,climb:1,place:`wall`,ext:0,hard:.4,cat:vu},Mu=([e,t])=>{au(e+`_ladder`,t+` Ladder`,e+`_planks`,{...ju,tool:`axe`},Su(ku,Au)),J(e+`_ladder`,3,[[e+`_planks`,2],[`stick`,4]],`bench`)};Bl.forEach(Mu),au(`iron_ladder`,`Iron Ladder`,`iron_block`,{...ju,scale:1,tool:`pick`,tint:[150,154,162]},Su(ku,Au)),J(`iron_ladder`,3,[[`iron_ingot`,3]],`bench`);var Nu=([e,t])=>{Ou(e+`_fence`,t+` Fence`,e+`_planks`,Tu,1,{hard:1.5,tool:`axe`}),J(e+`_fence`,3,[[e+`_planks`,4],[`stick`,2]],`bench`)};Bl.forEach(Nu),Ou(`iron_fence`,`Iron Fence`,`iron_block`,Tu,1,{hard:3,tool:`pick`,scale:1,tint:[110,114,122]}),J(`iron_fence`,6,[[`iron_ingot`,3]],`bench`);var Pu=[[0,.3,.4375,.125,1,.5625],[.875,.3,.4375,1,1,.5625]],Fu=[...Pu,[.125,.375,.4375,.875,.5625,.5625],[.125,.75,.4375,.875,.9375,.5625],[.4375,.5625,.4375,.5625,.75,.5625]],Iu=[...Pu,...[0,.875].flatMap(e=>[[e,.375,.5625,e+.125,.5625,1],[e,.75,.5625,e+.125,.9375,1]])],Lu=([e,t])=>{au(e+`_gate`,t+` Gate`,e+`_planks`,{shape:`model`,free:!0,use:`fgate`,place:`gate`,link:3,hard:1.5,tool:`axe`,cat:vu},[0,1].flatMap(e=>[0,1].map(t=>[e||t?`_${e}${t}`:``,{boxes:xu(t?Iu:Fu,e?0:2),hit:xu(t?Iu:[[0,.3,.4375,1,1,.5625]],e?0:2),cboxes:xu([[0,0,.375,1,1.5,.625]],e?0:2),solid:!t}]))),J(e+`_gate`,1,[[e+`_planks`,2],[`stick`,4]],`bench`)};Bl.forEach(Lu);var Ru=([e,t])=>{let n=W[G[e]];Ou(e+`_wall`,t+` Wall`,bu(e),Eu,2,{hard:n.hard,tool:`pick`,scale:n.scale}),J(e+`_wall`,6,[[e,6]],`bench`)};yu.forEach(Ru);for(let[e,t,n]of zl)Ou(`pane_`+e,t+` Glass Pane`,`glass`,Du,4,{hard:.3,pass:1,scale:1,tint:n}),J(`pane_`+e,16,[[`glass_`+e,6]],`bench`),W[G[`glass_`+e]].link=4;Ou(`iron_bars`,`Iron Bars`,`bars`,Du,4,{hard:3,tool:`pick`,pass:2,scale:1,flat:!0}),J(`iron_bars`,16,[[`iron_ingot`,6]],`bench`);var zu=[0,1].flatMap(e=>[[[0,e?.8125:0,0,1,e?1:.1875,1]],...[0,1,2,3].map(e=>xu([[0,0,0,1,1,.1875]],e))].map((t,n)=>[e||n?`_${e}${n}`:``,{boxes:t}])),Bu={shape:`model`,free:!0,use:`trap`,place:`trap`,cat:vu},Vu=([e,t])=>{au(e+`_trapdoor`,t+` Trapdoor`,e+`_planks`,{...Bu,hard:1.5,tool:`axe`},zu),J(e+`_trapdoor`,2,[[e+`_planks`,6]],`bench`)};Bl.forEach(Vu),au(`iron_trapdoor`,`Iron Trapdoor`,`iron_block`,{...Bu,hard:4,tool:`pick`,scale:1,tint:[170,174,182]},zu),J(`iron_trapdoor`,1,[[`iron_ingot`,4]],`bench`);for(let[e,t,n]of zl)q(`carpet_`+e,t+` Carpet`,`wool`,{shape:`model`,solid:!1,boxes:[[0,0,0,1,.0625,1]],hard:.1,tint:n,cat:vu}),J(`carpet_`+e,3,[[`wool_`+e,2]],`bench`);var Hu=[[.25,.125,.25,.75,.875,.75],[.125,0,.125,.875,.125,.875],[.125,.875,.125,.875,1,.875]];for(let[e,t]of Vl)q(e+`_column`,t+` Column`,e+`_polished`,{shape:`model`,boxes:Hu,hard:2,tool:`pick`,cat:vu}),J(e+`_column`,2,[[e+`_polished`,3]],`bench`);var Uu=[[0,.8125,0,1,1,1],...Cu(.0625,.1875,.8125)],Wu=[[.1875,.4375,.1875,.8125,.5625,.8125],...Cu(.1875,.3125,.4375)],Gu=[...Wu,[.1875,.5625,.1875,.8125,1,.3125]],Ku={shape:`model`,free:!0,hard:1,tool:`axe`,cat:vu},qu=([e,t])=>{q(e+`_table`,t+` Table`,e+`_planks`,{...Ku,boxes:Uu}),J(e+`_table`,1,[[e+`_planks`,3],[`stick`,4]],`bench`),q(e+`_stool`,t+` Stool`,e+`_planks`,{...Ku,boxes:Wu}),J(e+`_stool`,1,[[e+`_planks`,1],[`stick`,4]],`bench`),au(e+`_chair`,t+` Chair`,e+`_planks`,{...Ku,place:`wall`},Su(Gu)),J(e+`_chair`,1,[[e+`_planks`,2],[`stick`,4]],`bench`)};Bl.forEach(qu);var Ju=[[.4375,0,.4375,.5625,1,.5625]],Yu={shape:`model`,solid:!1,free:!0,cat:vu};q(`scaffold`,`Scaffold`,`oak_planks`,{...Yu,climb:1,ext:1,hard:.3,tool:`axe`,boxes:[...Cu(0,.125,1),[.125,.875,0,.875,1,.125],[.125,.875,.875,.875,1,1],[0,.875,.125,.125,1,.875],[.875,.875,.125,1,1,.875],[.125,.4375,0,.875,.5625,.125],[.125,.4375,.875,.875,.5625,1]]}),q(`rope`,`Rope`,{top:`hay_top`,side:`hay_side`},{...Yu,climb:1,ext:-1,hard:.2,scale:1,tint:[200,170,120],boxes:Ju}),q(`chain`,`Chain`,`iron_block`,{...Yu,climb:1,ext:-1,hard:2,tool:`pick`,scale:1,tint:[96,100,110],boxes:[[.46,0,.46,.54,1,.54],...[.1,.35,.6,.85].map(e=>[.42,e,.42,.58,e+.1,.58])]}),au(`ivy`,`Climbing Ivy`,`oak_leaves`,{...Yu,climb:1,ext:0,place:`wall`,pass:2,hard:.2,flat:!0},Su([[0,0,.01,1,1,.06]])),q(`lantern`,`Lantern`,`lamp`,{...Yu,light:14,hard:.5,scale:1,tint:[255,196,104],boxes:[[.3125,0,.3125,.6875,.4375,.6875],[.375,.4375,.375,.625,.5625,.625]]}),J(`scaffold`,6,[[`stick`,6],[`#planks`,1]],`bench`),J(`rope`,4,[[`wheat`,3]],`bench`),J(`chain`,2,[[`iron_ingot`,1]],`bench`),J(`ivy`,2,[[`oak_leaves`,2]],`bench`),J(`lantern`,1,[[`torch`,1],[`iron_ingot`,1]],`bench`);var Xu=[[`walnut`,`Walnut`],[`redwood`,`Redwood`],[`ebony`,`Ebony`],[`frostwood`,`Frostwood`]],Zu={oak:[176,138,84],birch:[214,196,150],pine:[128,92,56],acacia:[190,106,60],cherry:[226,170,170],maple:[200,150,100],walnut:[104,70,46],redwood:[168,66,50],ebony:[62,56,62],frostwood:[176,208,222]};for(let e of Xu){let[t,n]=e;q(t+`_log`,n+` Log`,{top:t+`_top`,side:t+`_bark`},{hard:2,tool:`axe`,scale:[1,1,.5],tags:[`#log`],cat:Xl}),q(t+`_planks`,n+` Planks`,t+`_planks`,{hard:1.5,tool:`axe`,tags:[`#planks`],cat:Xl}),q(t+`_leaves`,n+` Leaves`,t+`_leaves`,{hard:.2,opaque:!1,cat:Xl}),ql(t+`_sapling`,n+` Sapling`,t+`_sapling`,{sapling:t,tick:1}),J(t+`_planks`,4,[[t+`_log`,1]]),lu([t+`_planks`,n,t]),Mu(e),Nu(e),Lu(e),Vu(e),qu(e)}for(let[e,t]of[...Bl,...Xu])e!==`oak`&&(pu(e+`_door`,t+` Door`,{hard:1.5,tool:`axe`,tint:Zu[e]},`door`),J(e+`_door`,1,[[e+`_planks`,6]],`bench`));q(`mossy_stone_bricks`,`Mossy Stone Bricks`,`mossy_stone_bricks`,{hard:2,tool:`pick`,cat:Yl}),J(`mossy_stone_bricks`,1,[[`stone_bricks`,1],[`moss`,1]],`bench`),q(`red_sandstone`,`Red Sandstone`,`red_sandstone`,{hard:1.5,tool:`pick`,cat:Yl}),J(`red_sandstone`,4,[[`sandstone`,4],[`flower_red`,1]],`bench`),q(`mud_bricks`,`Mud Bricks`,`mud_bricks`,{hard:2,tool:`pick`,cat:Yl}),J(`mud_bricks`,4,[[`mud`,4]],`bench`),q(`dark_bricks`,`Charcoal Bricks`,`dark_bricks`,{hard:2,tool:`pick`,cat:Yl}),J(`dark_bricks`,4,[[`bricks`,4],[`coal`,1]],`bench`);for(let e of[[`mossy_stone_bricks`,`Mossy Stone Brick`],[`red_sandstone`,`Red Sandstone`],[`mud_bricks`,`Mud Brick`],[`dark_bricks`,`Charcoal Brick`],[`granite_bricks`,`Granite Brick`],[`limestone_bricks`,`Limestone Brick`],[`slate_bricks`,`Slate Brick`]])lu(e),Ru(e);function Qu(e){let t=t=>{if(!(t in e))throw Error(`Missing texture: `+t);return e[t]};for(let e of W){if(!e.id)continue;e.tex=e.texNames.map(t),Array.isArray(e.flat)&&(e.flatTex=e.flat.map(t));let n=e.name.endsWith(`_leaves`),r=e.shape===`model`;if(e.base??=e.id,r){let t=e.cv?e.cv[15]:e.boxes;e.bounds=[0,1,2].map(e=>Math.min(...t.map(t=>t[e]))).concat([3,4,5].map(e=>Math.max(...t.map(t=>t[e]))))}Rl.OPAQUE[e.id]=e.opaque&&e.shape===`cube`?1:0,Rl.SOLID[e.id]=e.solid?r?2:1:0,Rl.OPACITY[e.id]=e.opaque||e.name===`lava`?15:e.liquid?2:n||e.shade?1:0,Rl.EMIT[e.id]=e.light,Rl.SHAPE[e.id]=e.shape===`cube`?1:r?3:2,Rl.PASS[e.id]=e.pass,Rl.TARGET[e.id]=+!e.liquid,Rl.STONE[e.id]=+!!e.stonelike,Rl.CIRC[e.id]=e.circ===`wire`?1:e.circ===`src`?2:e.circ===`use`?4:0,Rl.ON[e.id]=+!!e.on,Rl.TICK[e.id]=+!!e.tick,Rl.CONN[e.id]=e.conn||0,Rl.LINK[e.id]=e.link||(Rl.OPAQUE[e.id]?7:0),Rl.CLIMB[e.id]=+!!e.climb,Rl.FAM[e.id]=e.fam?G[e.fam]:e.id,Nl[e.id]={id:e.id,name:e.name,label:e.label,cat:e.cat,block:!0,tags:e.tags},K[e.name]=e.id,e.hidden||Fl.push(e.id)}for(let e of W)e.dropId=e.drop===null?0:e.drop?K[e.drop]:e.base;for(let e=1e3;e<eu;e++)Fl.push(e);for(let e of Fl)for(let t of Nl[e].tags)(Il[t]||=[]).push(e);let n=e=>{if(e[0]===`#`)return e;if(!(e in K))throw Error(`Unknown item: `+e);return K[e]};for(let e of Pl)e.out=n(e.out),e.ins=e.ins.map(([e,t])=>[n(e),t])}var $u=65536,Y={},ed,td=0,nd=(e,t,n)=>(n=(n-e)/(t-e),n=n<0?0:n>1?1:n,n*n*(3-2*n)),rd=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)},id=(e,t=1,n=255)=>{ed[td]=e[0]*t,ed[td+1]=e[1]*t,ed[td+2]=e[2]*t,ed[td+3]=n},ad=(e,t,n,r=1,i=255)=>{ed[td]=(e[0]+(t[0]-e[0])*n)*r,ed[td+1]=(e[1]+(t[1]-e[1])*n)*r,ed[td+2]=(e[2]+(t[2]-e[2])*n)*r,ed[td+3]=i},od=e=>{ed[td]*=e,ed[td+1]*=e,ed[td+2]*=e},sd=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function cd(e,t,n){let r=wl(n),i=new Float32Array(e*t),a=new Float32Array($u);for(let e=0;e<i.length;e++)i[e]=r();for(let n=0;n<256;n++){let r=n/256*t,o=Math.floor(r),s=r-o;s=s*s*(3-2*s);let c=o%t*e,l=(o+1)%t*e;for(let t=0;t<256;t++){let r=t/256*e,o=Math.floor(r),u=r-o;u=u*u*(3-2*u);let d=o%e,f=(o+1)%e;a[n*256+t]=(i[c+d]*(1-u)+i[c+f]*u)*(1-s)+(i[l+d]*(1-u)+i[l+f]*u)*s}}return a}function ld(e,t,n){let r=new Float32Array($u),i=1,a=0;for(let o=0;o<t;o++){let t=cd(e<<o,e<<o,n+o*17);for(let e=0;e<$u;e++)r[e]+=t[e]*i;a+=i,i*=.5}for(let e=0;e<$u;e++)r[e]/=a;return r}function ud(e,t){let n=wl(t),r=new Float32Array(e*e),i=new Float32Array(e*e),a=new Float32Array(e*e);for(let t=0;t<e*e;t++)r[t]=n(),i[t]=n(),a[t]=n();let o=new Float32Array($u),s=new Float32Array($u),c=new Float32Array($u);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let l=n/256*e,u=t/256*e,d=Math.floor(l),f=Math.floor(u),p=9,m=9,h=0;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let a=(f+t+e)%e*e+(d+n+e)%e,o=d+n+r[a]-l,s=f+t+i[a]-u,c=o*o+s*s;c<p?(m=p,p=c,h=a):c<m&&(m=c)}let g=t*256+n;o[g]=Math.sqrt(p),s[g]=Math.sqrt(m)-o[g],c[g]=a[h]}return{d:o,e:s,id:c}}var dd=(e,t,n=.6)=>r=>ad(e,t,Y.lo[r]*.55+Y.mid[r]*.45,(.8+.4*Y.hi[r])*(1-(1-nd(0,.03,Y.c8.e[r]))*.3*n*nd(.45,.6,Y.lo2[r]))),fd=(e,t)=>n=>{let r=Y.c8;ad(e,t,r.id[n],(.5+.5*nd(0,.13,r.e[n]))*(.78+.4*r.id[n])*(.88+.24*Y.hi[n]))},pd=(e,t)=>n=>ad(e,t,Y.mid[n],(.82+.36*Y.hi[n])*(Y.c16.d[n]<.16&&Y.c16.id[n]>.65?1.25:1)),md=(e,t)=>n=>ad(e,t,Y.mid[n]*.6+Y.hi[n]*.4,.68+.64*Y.fine[n]),hd=(e,t)=>(n,r,i)=>{let a=256*(.7+.25*Y.hi[r]);i>a?t(n,r,i):(e(n,r,i),i>a-10&&od(.72))},gd=(e,t)=>(n,r,i)=>ad(e,t,Y.lo[n],.88+.2*Y.fine[n]+.035*Math.sin((i/256*10+Y.lo2[n]*2.5)*6.2832)),_d=(e,t)=>n=>{let r=Y.c16;ad(e,t,r.id[n],(.55+.45*nd(0,.1,r.e[n]))*(.85+.3*Y.fine[n]))},vd=(e,t,n=4)=>(r,i,a)=>{let o=a*n/256,s=Math.floor(o),c=o-s,l=rd(s*7.31),u=(i+Math.floor(l*256))%256,d=c<.05||c>.96||u<3;ad(e,t,Y.grainX[r]*.7+Y.lo[r]*.3,(.84+.3*Y.grainX[r])*(.9+.2*l)*(d?.55:1))},yd=(e,t)=>n=>{let r=Y.grainY[n];ad(e,t,r,(.55+.75*r)*(.8+.4*Y.hi[n]))},bd=(e,t,n)=>(r,i,a)=>{let o=i/256-.5,s=a/256-.5,c=Math.sqrt(o*o+s*s)*2;if(c>.86+.06*Y.hi[r])return id(n,.6+.6*Y.hi[r]);ad(e,t,.5+.5*Math.sin((c*11+Y.lo[r]*1.5)*6.2832),.9+.16*Y.fine[r])},xd=(e,t)=>n=>{let r=Y.c16;ad(e,t,r.id[n],(.55+.6*(1-r.d[n]*1.4))*(.85+.3*Y.fine[n]),255*Math.max(0,Math.min(1,.5+(.52+.3*(Y.hi[n]-.5)-r.d[n])*4)))},Sd=(e,t,n,r=4,i=2)=>(a,o,s)=>{let c=s*r/256,l=Math.floor(c),u=c-l,d=o*i/256+(l&1)*.5,f=Math.floor(d)%i,p=d-Math.floor(d);if(u<.09||p<.09*i/r)return id(n,.85+.3*Y.fine[a]);ad(e,t,rd(l*31.7+f*12.9),(.82+.36*Y.hi[a])*(u>.86?.82:1))},Cd=(e,t)=>(n,r,i)=>ad(e,t,Y.lo[n],(.92+.1*Y.mid[n])*(r*2%256<4||i*2%256<4?.7:1)),wd=(e,t,n)=>(r,i,a)=>{e(r,i,a);let o=Y.c8;if((o.id[r]*7+n)%1>.52){let e=o.d[r];e<.3?id(t,1.2-e*1.8+Y.hi[r]*.25):e<.36&&od(.6)}},Td=(e,t)=>n=>{let r=Y.c5;ad(e,t,r.id[n],(.72+.5*r.id[n])*(r.e[n]<.03?1.35:1))},Ed=e=>(t,n,r)=>{let i=Math.min(n,255-n,r,255-r);id(e,(.86+.2*Y.grainX[t])*(i>=8?1:r>247||n<8?1.15:.75))},Dd=(e,t)=>(n,r,i)=>ad(e,t,.5+.5*Math.sin((i/256*6+Y.lo[n]*1.2)*6.2832),.9+.14*Y.fine[n]),Od=[],X=(e,t)=>Od.push([e,t]),kd=(e,t,n=!1)=>Od.push([e,{draw:t,flat:n}]),Ad=e=>`rgb(${e[0]|0},${e[1]|0},${e[2]|0})`;function jd(e,t,n,r){return i=>{let a=wl(e);i.lineCap=`round`;for(let e=0;e<n;e++){let e=24+a()*208,n=90+a()*150,o=(a()-.5)*100;i.strokeStyle=t(a),i.lineWidth=r+a()*r,i.beginPath(),i.moveTo(e,256),i.quadraticCurveTo(e,256-n*.6,e+o,256-n),i.stroke()}}}var Md=e=>t=>{t.lineCap=`round`,t.strokeStyle=`#3f8a34`,t.lineWidth=9,t.beginPath(),t.moveTo(128,256),t.quadraticCurveTo(118,180,128,100),t.stroke(),t.fillStyle=`#4c9a3c`,t.beginPath(),t.ellipse(100,196,30,11,-.6,0,7),t.fill(),t.beginPath(),t.ellipse(156,176,30,11,.6,0,7),t.fill(),t.fillStyle=Ad(e);for(let e=0;e<6;e++){let n=e/6*6.2832;t.beginPath(),t.ellipse(128+Math.cos(n)*30,84+Math.sin(n)*30,24,15,n,0,7),t.fill()}t.fillStyle=`#f6c83a`,t.beginPath(),t.arc(128,84,15,0,7),t.fill()},Nd=(e,t,n=`#eadfc8`)=>r=>{r.fillStyle=n,r.beginPath(),r.roundRect(108,150,40,106,12),r.fill(),r.fillStyle=Ad(e),r.beginPath(),r.ellipse(128,160,82,70,0,Math.PI,0),r.fill(),r.fillStyle=t;for(let[e,t,n]of[[96,130,11],[140,112,13],[170,142,9],[120,146,7]])r.beginPath(),r.arc(e,t,n,0,7),r.fill()};function Pd(){let e=pd([124,88,58],[92,64,42]),t=[96,150,58],n=[62,116,40],r=[186,170,84],i=[150,136,62],a=e=>ad([188,202,224],[232,238,246],Y.lo[e]*.6+Y.mid[e]*.4,.92+.1*Y.hi[e]);X(`grass_top`,md(t,n)),X(`grass_side`,hd(e,md(t,n))),X(`dirt`,e),X(`drygrass_top`,md(r,i)),X(`drygrass_side`,hd(e,md(r,i))),X(`snow`,a),X(`snowgrass_side`,hd(e,a)),X(`sand`,gd([226,208,160],[206,186,136])),X(`redsand`,gd([196,110,60],[170,88,46])),X(`gravel`,_d([150,146,142],[96,94,92])),X(`clay`,e=>ad([150,158,170],[128,136,150],Y.lo[e],.93+.1*Y.fine[e])),X(`mud`,pd([78,58,44],[52,38,30])),X(`moss`,md([84,124,44],[50,90,30])),X(`ice`,e=>ad([150,200,240],[200,230,250],Y.lo[e],Y.c5.e[e]<.02?1.15:1,205)),X(`water`,e=>ad([20,80,140],[70,150,200],(1-Math.abs(Y.lo2[e]*2-1))*.6+Y.mid[e]*.4,1,175)),X(`lava`,e=>ad([110,24,6],[255,190,50],(1-nd(0,.22,Y.c8.e[e]))*(.7+.3*Y.lo[e])));let o={stone:[[128,128,130],[98,98,102]],granite:[[168,116,98],[132,88,76]],marble:[[236,236,240],[200,202,212]],basalt:[[66,66,72],[44,44,50]],limestone:[[214,204,176],[186,176,150]],slate:[[84,96,112],[60,70,86]],deepstone:[[72,72,80],[48,48,56]],sandstone:[[222,200,146],[200,176,120]]};for(let[e]of Vl){let[t,n]=o[e];X(e,e===`sandstone`?Dd(t,n):dd(t,n)),X(e+`_bricks`,Sd(t,n,sd(n,.62))),X(e+`_polished`,Cd(t,n))}let s=fd([150,150,152],[96,96,100]);X(`cobble`,s),X(`mossy_cobble`,e=>{s(e),Y.lo2[e]>.52&&(ed[td]=ed[td]*.5+26,ed[td+1]=ed[td+1]*.6+52,ed[td+2]*=.45)}),X(`bricks`,Sd([170,84,64],[134,60,46],[196,190,180]));let c=Sd(o.stone[0],o.stone[1],sd(o.stone[1],.62));X(`mossy_stone_bricks`,(e,t,n)=>{c(e,t,n),Y.lo2[e]>.5&&(ed[td]=ed[td]*.5+26,ed[td+1]=ed[td+1]*.6+52,ed[td+2]*=.45)}),X(`red_sandstone`,Dd([204,110,62],[176,84,44])),X(`mud_bricks`,Sd([150,112,84],[124,90,66],[96,70,52])),X(`dark_bricks`,Sd([62,60,68],[42,40,48],[24,24,28])),X(`obsidian`,e=>ad([20,14,32],[58,42,84],Y.lo[e]*Y.hi[e]*2,.8+(Y.c5.e[e]<.025?.6:0))),X(`bedrock`,fd([70,70,74],[34,34,38]));let l=dd(o.stone[0],o.stone[1],.3);X(`coal_ore`,wd(l,[30,30,34],0)),Ul.forEach(([e,,t],n)=>{X(e+`_ore`,wd(l,t,.15+n*.15))}),Hl.forEach(([e,,t],n)=>{X(e+`_ore`,wd(l,t,(.6+n*.17)%1))}),X(`coal_block`,fd([44,44,48],[20,20,24]));for(let[e,,t]of Ul)X(e+`_block`,Ed(t));for(let[e,,t]of Hl)X(e+`_block`,Td(t,sd(t,.6)));let u={oak:[[176,138,84],[150,112,64],[92,70,44],[60,45,28],[58,120,40],[36,88,28]],birch:[[214,196,150],[190,170,124],[228,228,220],[190,190,182],[96,150,60],[70,120,44]],pine:[[128,92,56],[104,72,42],[70,48,32],[44,30,20],[38,84,52],[24,60,38]],acacia:[[190,106,60],[160,84,44],[110,100,90],[76,68,60],[110,140,50],[84,112,36]],cherry:[[226,170,170],[200,140,146],[80,50,56],[52,32,38],[246,170,200],[226,130,170]],maple:[[200,150,100],[176,124,78],[100,80,62],[70,54,40],[226,120,40],[196,70,30]],walnut:[[104,70,46],[80,52,34],[66,48,36],[40,28,20],[52,104,44],[30,74,30]],redwood:[[168,66,50],[136,46,36],[120,60,44],[84,38,28],[40,110,64],[22,78,46]],ebony:[[62,56,62],[40,36,42],[44,40,46],[22,20,24],[30,110,104],[16,76,78]],frostwood:[[176,208,222],[140,178,198],[206,220,228],[150,170,184],[190,232,244],[130,196,226]]};for(let[e]of[...Bl,...Xu]){let[t,n,r,i,a,o]=u[e];X(e+`_bark`,e===`birch`?e=>Y.grainX[e]>.66&&Y.hi[e]>.47?id([50,46,42]):ad(r,i,Y.lo[e],.9+.15*Y.fine[e]):yd(r,i)),X(e+`_top`,bd(t,n,e===`birch`?i:r)),X(e+`_planks`,vd(t,n)),X(e+`_leaves`,xd(a,o))}let d=[255,255,255];X(`wool`,(e,t,n)=>id(d,.76+.2*Y.fine[e]+.06*Math.sin(t/256*402.1)*Math.sin(n/256*402.1))),X(`concrete`,e=>id(d,.9+.07*Y.mid[e]+.04*Y.fine[e])),X(`terracotta`,e=>id(d,.7+.22*Y.lo[e]+.1*Y.hi[e])),X(`tiles`,(e,t,n)=>{let r=t*4%256/256,i=n*4%256/256;id(d,r<.05||i<.05?.5:.78+.16*rd((t*4/256|0)*5.3+(n*4/256|0)*9.1)+.06*(r+i))}),X(`glass`,(e,t,n)=>{Math.min(t,255-t,n,255-n)<9?id(d,.95,240):id(d,1,60+((t+n)%97<9?60:0))}),X(`lamp`,(e,t,n)=>{let r=Math.min(t,255-t,n,255-n);id(d,r<8?.55:.8+.5*(1-Y.c8.d[e]*1.5))}),X(`hay_side`,(e,t,n)=>ad([222,186,74],[176,138,40],Y.grainY[e],(.8+.35*Y.grainY[e])*(n*4/256%1<.06?.6:1))),X(`hay_top`,e=>ad([222,186,74],[176,138,40],Y.fine[e],.85+.3*Y.hi[e])),X(`cactus_side`,(e,t)=>Y.c16.d[e]<.08?id([230,230,200]):ad([40,110,50],[70,150,70],.5+.5*Math.cos(t/256*37.7),.85+.2*Y.hi[e])),X(`cactus_top`,(e,t,n)=>{let r=t/256-.5,i=n/256-.5;ad([70,150,70],[40,110,50],nd(.2,.5,Math.sqrt(r*r+i*i)),.9+.2*Y.hi[e])});let f=`#a98148`,p=`#6e5230`;kd(`bench_top`,e=>{e.fillStyle=f,e.fillRect(0,0,256,256),e.strokeStyle=p,e.lineWidth=16,e.strokeRect(8,8,240,240),e.lineWidth=5;for(let t of[92,164])e.beginPath(),e.moveTo(t,20),e.lineTo(t,236),e.moveTo(20,t),e.lineTo(236,t),e.stroke()}),kd(`bench_side`,e=>{e.fillStyle=f,e.fillRect(0,0,256,256),e.fillStyle=p,e.fillRect(0,0,256,34),e.fillRect(0,0,22,256),e.fillRect(234,0,22,256),e.fillStyle=`#8a6a3c`,e.fillRect(44,150,168,70),e.fillStyle=`#d8d0c0`,e.beginPath(),e.arc(128,185,9,0,7),e.fill(),e.fillStyle=`#5d5d63`,e.fillRect(58,62,64,26),e.fillStyle=p,e.fillRect(84,88,12,44),e.fillStyle=`#c9c9cf`,e.beginPath(),e.moveTo(150,60),e.lineTo(206,60),e.lineTo(206,76),e.lineTo(166,126),e.lineTo(150,126),e.fill()}),kd(`furnace_side`,e=>{e.fillStyle=`#7b7b80`,e.fillRect(0,0,256,256),e.strokeStyle=`#55555a`,e.lineWidth=6;for(let t=0;t<=256;t+=64)e.beginPath(),e.moveTo(0,t),e.lineTo(256,t),e.stroke();e.fillStyle=`#1b1b1f`,e.beginPath(),e.roundRect(56,112,144,110,[56,56,8,8]),e.fill();let t=e.createLinearGradient(0,150,0,222);t.addColorStop(0,`rgba(255,120,20,0)`),t.addColorStop(1,`rgba(255,170,40,1)`),e.fillStyle=t,e.beginPath(),e.roundRect(66,150,124,66,8),e.fill(),e.fillStyle=`#2a2a2e`;for(let t=70;t<190;t+=30)e.fillRect(t,44,18,34)}),kd(`furnace_top`,e=>{e.fillStyle=`#7b7b80`,e.fillRect(0,0,256,256),e.strokeStyle=`#55555a`,e.lineWidth=18,e.strokeRect(9,9,238,238),e.fillStyle=`#5c5c62`,e.fillRect(70,70,116,116)}),kd(`bookshelf`,e=>{e.fillStyle=p,e.fillRect(0,0,256,256);let t=wl(7);for(let n of[18,138]){e.fillStyle=`#2c2118`,e.fillRect(14,n,228,102);for(let r=18;r<232;){let i=14+t()*16,a=70+t()*28;e.fillStyle=`hsl(${t()*360|0},${45+t()*30|0}%,${32+t()*22|0}%)`,e.fillRect(r,n+102-a,Math.min(i,238-r),a),e.fillStyle=`rgba(255,255,255,.25)`,e.fillRect(r+2,n+112-a,Math.max(2,i-6),4),r+=i+2}}}),kd(`boom_side`,e=>{e.fillStyle=`#c63a2e`,e.fillRect(0,0,256,256),e.fillStyle=`#7d2018`,e.fillRect(0,0,256,30),e.fillRect(0,226,256,30),e.fillStyle=`#f2ead8`,e.fillRect(0,88,256,80),e.fillStyle=`#231b18`,e.beginPath();for(let t=0;t<16;t++){let n=t/16*6.2832,r=t%2?14:34;e.lineTo(128+Math.cos(n)*r,128+Math.sin(n)*r)}e.fill()}),kd(`boom_top`,e=>{e.fillStyle=`#c63a2e`,e.fillRect(0,0,256,256),e.fillStyle=`#7d2018`,e.beginPath(),e.arc(128,128,92,0,7),e.fill(),e.fillStyle=`#c63a2e`,e.beginPath(),e.arc(128,128,74,0,7),e.fill(),e.fillStyle=`#231b18`,e.beginPath(),e.arc(128,128,16,0,7),e.fill()}),kd(`tallgrass`,jd(11,e=>`rgb(${60+e()*50|0},${130+e()*60|0},${36+e()*30|0})`,44,5),!0),kd(`fern`,jd(23,e=>`rgb(${30+e()*30|0},${96+e()*50|0},${40+e()*30|0})`,26,11),!0);for(let[e,,t]of Wl)kd(`flower_`+e,Md(t),!0);kd(`mushroom_red`,Nd([206,44,40],`#f4ece0`),!0),kd(`mushroom_brown`,Nd([150,104,70],`#b98a60`),!0),kd(`glowshroom`,Nd([70,230,220],`#e8fffb`,`#bdeee8`),!0),kd(`deadbush`,jd(31,e=>`rgb(${120+e()*40|0},${84+e()*30|0},${44+e()*20|0})`,14,5),!0),kd(`torch`,e=>{e.fillStyle=`#7a5a34`,e.fillRect(114,112,28,144),e.fillStyle=`#5c4326`,e.fillRect(134,112,8,144),e.fillStyle=`#ff8a1c`,e.beginPath(),e.ellipse(128,84,26,40,0,0,7),e.fill(),e.fillStyle=`#ffe36a`,e.beginPath(),e.ellipse(128,94,14,24,0,0,7),e.fill()},!0);let m=e=>t=>{t.fillStyle=`#9a6a2c`,t.fillRect(0,0,256,256),t.fillStyle=`#7c5422`;for(let e=60;e<256;e+=64)t.fillRect(e,0,6,256);t.strokeStyle=`#3c2a14`,t.lineWidth=16,t.strokeRect(8,8,240,240),e||(t.fillStyle=`#3c2a14`,t.fillRect(0,92,256,12),t.fillStyle=`#d9c05a`,t.beginPath(),t.roundRect(106,78,44,54,7),t.fill(),t.fillStyle=`#5a4a1a`,t.fillRect(124,98,8,20))};kd(`chest_side`,m(!1)),kd(`chest_top`,m(!0));let h=(e,t,n)=>r=>i=>{i.fillStyle=e,i.fillRect(0,0,256,256),i.strokeStyle=t,i.lineWidth=18,i.strokeRect(9,r?9:-20,238,267),i.lineWidth=8,r?(i.clearRect(62,56,132,132),i.strokeRect(62,56,132,132),i.beginPath(),i.moveTo(128,56),i.lineTo(128,188),i.moveTo(62,122),i.lineTo(194,122),i.stroke()):(i.strokeRect(50,70,156,140),i.fillStyle=n,i.beginPath(),i.arc(206,30,13,0,7),i.fill())},g=h(`#a47a44`,`#6e5230`,`#e0c25a`),_=h(`#b9bcc4`,`#7d8088`,`#4a4c52`);kd(`oak_door_top`,g(!0)),kd(`oak_door_bottom`,g(!1)),kd(`steel_door_top`,_(!0)),kd(`steel_door_bottom`,_(!1));let v=h(`#e9e9e9`,`#a9a9a9`,`#fff1b0`);kd(`door_top`,v(!0)),kd(`door_bottom`,v(!1)),X(`farmland`,(e,t)=>ad([96,64,40],[62,40,26],Y.mid[e],(.8+.3*Y.hi[e])*(.8+.2*Math.sin(t/256*50.27))));let y=(e,t)=>n=>{let r=wl(900+t),i=56+t*56;n.lineCap=`round`;for(let a=0;a<9;a++){let o=20+a*27+r()*10,s=i*(.75+r()*.3),c=(r()-.5)*34;if(e===`wheat`)n.strokeStyle=t===3?`#c9a83a`:`rgb(${90+t*22},${158-t*6},52)`,n.lineWidth=6,n.beginPath(),n.moveTo(o,256),n.quadraticCurveTo(o,256-s*.6,o+c,256-s),n.stroke(),t>=2&&(n.fillStyle=t===3?`#e6c44c`:`#a9ba4c`,n.beginPath(),n.ellipse(o+c,256-s,8,24,c*.012,0,7),n.fill());else{n.strokeStyle=e===`carrot`?`#3f9a3a`:`#4d8a3e`,n.lineWidth=e===`carrot`?5:10;for(let e of[-1,1])n.beginPath(),n.moveTo(o,256),n.quadraticCurveTo(o+e*8,256-s*.7,o+e*22+c*.4,256-s),n.stroke();t===3&&(n.fillStyle=e===`carrot`?`#f08a24`:`#f4f0e0`,n.beginPath(),e===`carrot`?n.ellipse(o,248,10,14,0,0,7):n.arc(o+c*.4,256-s,9,0,7),n.fill())}}};for(let e of[`wheat`,`carrot`,`potato`])for(let t=0;t<4;t++)kd(e+`_`+t,y(e,t),!0);for(let[e]of[...Bl,...Xu])kd(e+`_sapling`,t=>{let n=u[e][4];t.strokeStyle=`#6e5230`,t.lineWidth=12,t.lineCap=`round`,t.beginPath(),t.moveTo(128,256),t.lineTo(128,150),t.stroke();for(let[e,r,i,a]of[[92,150,36,.8],[164,150,36,.8],[128,108,54,1],[112,92,26,1.25]])t.fillStyle=Ad(sd(n,a)),t.beginPath(),t.arc(e,r,i,0,7),t.fill()},!0);let b=(e,t)=>n=>{n.fillStyle=e,n.fillRect(104,0,48,256),n.fillRect(0,104,256,48),n.fillStyle=t,n.fillRect(120,0,16,256),n.fillRect(0,120,256,16),n.beginPath(),n.arc(128,128,34,0,7),n.fill()};kd(`wire`,b(`#5a2626`,`#7a3434`),!0),kd(`wire_on`,b(`#c8281e`,`#ff7a5a`),!0),kd(`battery`,e=>{e.fillStyle=`#353a46`,e.fillRect(0,0,256,256),e.fillStyle=`#c8783c`,e.fillRect(0,0,256,46),e.fillStyle=`#23262e`,e.fillRect(0,46,256,10),e.fillStyle=`#ffd84a`,e.beginPath();for(let[t,n]of[[146,76],[92,156],[126,156],[108,226],[170,136],[134,136]])e.lineTo(t,n);e.fill()}),kd(`battery_top`,e=>{e.fillStyle=`#c8783c`,e.fillRect(0,0,256,256),e.fillStyle=`#8a4e22`;for(let t of[84,172])e.beginPath(),e.arc(t,128,30,0,7),e.fill()});let x=(e,t)=>(n,r,i)=>{let a=Math.min(r,255-r,i,255-i);ad(e,t,1-Y.c8.d[n]*1.5,a<10?.5:1)};X(`signal_lamp`,x([70,62,54],[120,104,84])),X(`signal_lamp_on`,x([255,190,90],[255,244,190])),X(`emberrock`,dd([126,50,40],[72,26,26])),X(`ashstone`,dd([86,82,82],[52,50,54])),X(`glowcrystal`,Td([255,176,80],[226,84,30])),X(`cloudstone`,e=>ad([224,230,244],[250,252,255],Y.lo[e]*.6+Y.mid[e]*.4,.95+.06*Y.hi[e]));let S=(e,t,n)=>r=>{r.fillStyle=e,r.fillRect(0,0,256,256),r.strokeStyle=t,r.lineWidth=22,r.strokeRect(11,11,234,234),r.strokeStyle=n,r.lineCap=`round`,r.lineWidth=12;for(let e=0;e<5;e++)r.beginPath(),r.arc(128,128,18+e*17,e*1.3,e*1.3+3.6),r.stroke()};kd(`gateway_ember`,S(`#2a0f14`,`#5a1c1c`,`#ff6a30`)),kd(`gateway_sky`,S(`#dfeaff`,`#9fb6e0`,`#3f9cff`)),kd(`bars`,e=>{for(let t=16;t<256;t+=64)e.fillStyle=`#5d626c`,e.fillRect(t,0,32,256),e.fillStyle=`#8b919c`,e.fillRect(t+5,0,9,256),e.fillStyle=`#3e424a`,e.fillRect(t+25,0,7,256);for(let t of[20,212])e.fillStyle=`#5d626c`,e.fillRect(0,t,256,24),e.fillStyle=`#8b919c`,e.fillRect(0,t+3,256,6)})}function Fd(t=8){Y.lo=ld(3,5,1),Y.lo2=ld(4,5,50),Y.mid=ld(8,4,100),Y.hi=ld(32,3,200),Y.fine=ld(64,2,300),Y.grainX=cd(3,80,400),Y.grainY=cd(80,3,500),Y.c5=ud(5,600),Y.c8=ud(8,700),Y.c16=ud(16,800),Pd();let n=Od.length,r=new Uint8ClampedArray($u*4*n),i={};ed=r;let a=document.createElement(`canvas`);a.width=a.height=256;let s=a.getContext(`2d`,{willReadFrequently:!0});Od.forEach(([e,t],n)=>{i[e]=n;let a=n*$u*4;if(typeof t==`function`){for(let e=0,n=0;e<256;e++)for(let r=0;r<256;r++,n++)td=a+n*4,t(n,r,e);return}s.clearRect(0,0,256,256),s.save(),t.draw(s),s.restore();let o=s.getImageData(0,0,256,256).data,c=0,l=0,u=0,d=0;for(let e=0;e<256;e++)for(let n=0;n<256;n++){let i=((255-e)*256+n)*4,s=e*256+n,f=a+s*4,p=t.flat?.9+.2*Y.fine[s]:.82+.36*Y.hi[s],m=o[i+3]>128;r[f]=o[i]*p,r[f+1]=o[i+1]*p,r[f+2]=o[i+2]*p,r[f+3]=m?255:0,m&&(c+=o[i],l+=o[i+1],u+=o[i+2],d++)}if(d&&d<$u)for(let e=a;e<a+$u*4;e+=4)r[e+3]||(r[e]=c/d,r[e+1]=l/d,r[e+2]=u/d)});let u=new Ft(new Uint8Array(r.buffer),256,256,n);u.format=w,u.type=l,u.colorSpace=ze,u.wrapS=u.wrapT=e,u.minFilter=c,u.magFilter=o,u.generateMipmaps=!0,u.anisotropy=t,u.needsUpdate=!0;let d={},f=e=>{if(d[e])return d[e];let t=new ImageData(256,256),n=e*$u*4;for(let e=0;e<256;e++)t.data.set(r.subarray(n+(255-e)*256*4,n+(256-e)*256*4),e*256*4);s.putImageData(t,0,0);let i=document.createElement(`canvas`);return i.width=i.height=64,i.getContext(`2d`).drawImage(a,0,0,64,64),d[e]=i},p=new Uint8Array($u*4);for(let e=0;e<$u;e++){let t=(Y.lo[e]*.6+Y.mid[e]*.4)*255;p[e*4]=p[e*4+1]=p[e*4+2]=t,p[e*4+3]=255}let m=new ci(p,256,256);return m.wrapS=m.wrapT=e,m.minFilter=m.magFilter=o,m.needsUpdate=!0,{tex:u,index:i,thumb:f,cloud:m,count:n}}var Id=0,Ld=1,Rd=2,zd=3,Bd=4,Vd=5,Hd=6,Ud=7,Wd=8,Gd=9,Kd={walnut:`oak`,redwood:`pine`,ebony:`cherry`,frostwood:`pine`},qd=[`walnut`,`redwood`,`ebony`,`frostwood`,`cherry`,`maple`,`birch`,`oak`],Jd=[`Ocean`,`Beach`,`Plains`,`Forest`,`Desert`,`Snowfield`,`Savanna`,`Mountains`,`Cherry Grove`,`Maple Forest`],Yd=(e,t,n)=>(n=(n-e)/(t-e),n=n<0?0:n>1?1:n,n*n*(3-2*n)),Xd=[0,1,1,2,1,2,3,2,3,3],Zd=[[`coal_ore`,14,8,5,90],[`iron_ore`,10,6,5,64],[`copper_ore`,10,6,10,70],[`gold_ore`,4,5,5,34],[`diamond_ore`,3,4,3,20],[`emerald_ore`,5,4,4,60],[`ruby_ore`,2,3,3,26],[`sapphire_ore`,2,3,3,26],[`amethyst_ore`,2,4,3,32],[`topaz_ore`,2,3,3,40]],Qd=56,$d=288,ef=[`Farmer`,`Smith`,`Mason`,`Tinkerer`,`Explorer`],tf=class{constructor(e,t=0,n=!1){this.seed=(e|0)+t*7919,this.dim=t,this.flat=n,this.villages=new Map;let r=e=>new jl(this.seed+e*1013);this.nC=r(1),this.nH=r(2),this.nM=r(3),this.nT=r(4),this.nW=r(5),this.nR=r(6),this.nS=r(7),this.nD=r(8),this.c1=r(9),this.c2=r(10),this.c3=r(11),this.biome=0,this.temp=0,this.hs=new Int16Array(256),this.bs=new Uint8Array(256)}column(e,t){if(this.flat)return this.biome=Rd,this.temp=0,Qd;let n=Ml(this.nC,e*9e-4,t*9e-4,4),r=Ml(this.nH,e*.006,t*.006,4),i=Ml(this.nM,e*.0022,t*.0022,3);i=i>.12?(i-.12)/.88:0;let a=n*30+7,o=i*i*110,s=50+a+r*(4+11*Yd(-4,18,a))+o,c=Math.abs(this.nR.n2(e*.0011,t*.0011));c<.045&&s>47&&(s=47+(s-47)*Yd(.012,.045,c)),s=Math.max(3,Math.min(120,Math.floor(s)));let l=this.temp=Ml(this.nT,e*.0012,t*.0012,2),u=Ml(this.nW,e*.0015,t*.0015,2),d;if(s<49)d=Id;else if(s<=51)d=Ld;else if(o>26||s>98)d=Ud;else if(l<-.28)d=Vd;else if(l>.3&&u<0)d=Bd;else if(l>.18&&u<.22)d=Hd;else if(u>.1){let n=this.nD.n2(e*.004,t*.004);d=n>.45?Wd:n<-.45?Gd:zd}else d=Rd;return this.biome=d,s}findSpawn(){if(this.flat)return[.5,57,.5];for(let e=0;e<200;e++)for(let t=0;t<8;t++){let n=Math.round(Math.cos(t*.785)*e*24),r=Math.round(Math.sin(t*.785)*e*24),i=this.column(n,r);if(this.biome>=Rd&&this.biome!==Ud&&this.biome!==Bd&&i>51)return[n+.5,i+1,r+.5]}return[.5,100,.5]}putter(e){let t=e.blocks,n=e.cx*16,r=e.cz*16;return(e,i,a,o,s)=>{let c=e-n,l=a-r;if(c<0||c>15||l<0||l>15||i<1||i>=128)return;let u=c+(l<<4)+(i<<8);s&&t[u]!==0&&Rl.SHAPE[t[u]]!==2||(t[u]=o)}}findBiome(e){for(let t=0;t<260;t++)for(let n=0,r=Math.max(1,t*4);n<r;n++){let i=n/r*6.283,a=Math.round(Math.cos(i)*t*40),o=Math.round(Math.sin(i)*t*40),s=this.column(a,o);if(this.biome===e&&(s>50||e===0))return[a+.5,Math.max(s,50)+1,o+.5]}return null}findVillage(){for(let e=0;e<8;e++)for(let t=-e;t<=e;t++)for(let n=-e;n<=e;n++){if(Math.max(Math.abs(t),Math.abs(n))!==e)continue;let r=this.village(t,n);if(r)return[r.x+3.5,r.y+2,r.z+3.5]}return null}fillFlat(e){let t=e.blocks,{bedrock:n,stone:r,dirt:i,grass:a}=G;for(let e=0;e<256;e++)for(let o=0;o<=Qd;o++)t[e+(o<<8)]=o===0?n:o===Qd?a:o>52?i:r}fill(e){if(this.flat)return this.fillFlat(e);if(this.dim===1)return this.fillEmber(e);if(this.dim===2)return this.fillSky(e);let t=e.blocks,n=e.cx*16,r=e.cz*16,i=this.seed,a=this.hs,o=this.bs,s=this.putter(e),{stone:c,deepstone:l,granite:u,limestone:d,slate:f,basalt:p,marble:m,dirt:h,grass:g,sand:_,sandstone:v,gravel:y,clay:b,water:x,ice:S,lava:C,bedrock:w,snow:T,snowgrass:E,drygrass:D}=G;for(let e=0;e<16;e++)for(let s=0;s<16;s++){let O=n+s,k=r+e,A=this.column(O,k),ee=this.biome,j=s+(e<<4);a[j]=A,o[j]=ee;let te=this.nS.n2(O*.012,k*.012)*9,M=g,ne=h,N=3;ee===Id?M=ne=El(O>>2,k>>2,i)<.15?b:A<40?y:_:ee===Ld?M=ne=_:ee===Bd?(M=ne=_,N=4):ee===Vd?M=E:ee===Hd?M=D:ee===Ud&&(A>96+te*.6?M=ne=T:A>82+te*.5&&(M=ne=c));for(let e=0;e<=A;e++){let n;if(e===0||e<3&&Dl(O,e,k,i)<.5)n=w;else if(e===A)n=M;else if(e>A-N)n=ne;else if(ee===Bd&&e>A-9)n=v;else if(e<14+te*.4)n=l;else{let t=El(Math.floor((e+te)/6),7,i);n=t<.6?c:t<.7?u:t<.8?d:t<.88?f:t<.95?p:m}t[j+(e<<8)]=n}for(let e=A+1;e<=50;e++)t[j+(e<<8)]=e===50&&this.temp<-.28?S:x;let re=A<=51?A-5:A;for(let e=3;e<=re;e++){let n=this.c1.n3(O*.017,e*.026,k*.017),r=!1;if(n>-.085&&n<.085){let t=this.c2.n3(O*.017,e*.026,k*.017);r=t>-.085&&t<.085}!r&&e<44&&(r=this.c3.n3(O*.009,e*.016,k*.009)>.64),r&&(t[j+(e<<8)]=e<8?C:0)}}this.ores(e,Zd);let{tallgrass:O,fern:k,deadbush:A,glowshroom:ee,mushroom_brown:j,mushroom_red:te}=G;for(let e=0;e<16;e++)for(let s=0;s<16;s++){let c=s+(e<<4),l=a[c],u=o[c],d=n+s,f=r+e,p=c+(l<<8),m=t[p];if(l>=50&&t[p+256]===0){let e=El(d,f,i+5);m===g?e<.16?t[p+256]=O:e<.175?t[p+256]=k:e<.2?t[p+256]=G[`flower_`+Wl[(e*1e5|0)%6][0]]:e<.206&&u>=zd&&(t[p+256]=e<.203?te:j):m===D?e<.1?t[p+256]=O:e<.115&&(t[p+256]=A):m===E?e<.03&&(t[p+256]=k):m===_&&u===Bd&&e<.008&&(t[p+256]=A)}for(let e=4;e<l-6;e++){let n=c+(e<<8);t[n]===0&&Rl.SOLID[t[n-256]]&&Dl(d,e,f,i)<.012&&(t[n]=ee)}}for(let e=-3;e<19;e++)for(let c=-3;c<19;c++){let l=n+c,u=r+e,d=l>>2,f=u>>2;if((l&3)!=(El(d,f,i+9)*4|0)||(u&3)!=(El(d,f,i+10)*4|0))continue;let p=c>=0&&c<16&&e>=0&&e<16,m,h;if(p?(m=a[c+(e<<4)],h=o[c+(e<<4)]):(m=this.column(l,u),h=this.biome),m<=50)continue;let g=El(d,f,i+11),_=0,v=`oak`;h===zd?(_=.5,v=g<.25?`birch`:`oak`):h===Wd?(_=.36,v=`cherry`):h===Gd?(_=.5,v=`maple`):h===Rd?_=.03:h===Vd?(_=.2,v=`pine`):h===Hd?(_=.05,v=`acacia`):h===Bd?(_=.06,v=`cactus`):h===Ud&&m<84&&(_=.1,v=`pine`),this.wild&&v!==`cactus`&&(_&&=Math.max(_,.3),v=qd[(g*4096|0)%qd.length]),El(d,f,i+12)>=_||p&&!Rl.SOLID[t[c+(e<<4)+(m<<8)]]||this.villageNear(l,u,36)||this.tree(s,l,m+1,u,v,wl(g*4294967296|0))}this.stampVillages(e,s)}ores(e,t){let n=e.blocks,r=wl(El(e.cx,e.cz,this.seed)*4294967296|0);for(let[e,i,a,o,s]of t){let t=G[e];for(let e=0;e<i;e++){let e=r()*16|0,i=r()*16|0,c=o+r()*(s-o)|0;for(let o=0;o<a;o++){if(e>=0&&e<16&&i>=0&&i<16&&c>1&&c<128){let r=e+(i<<4)+(c<<8);Rl.STONE[n[r]]&&(n[r]=t)}e+=(r()*3|0)-1,c+=(r()*3|0)-1,i+=(r()*3|0)-1}}}}tree(e,t,n,r,i,a){if(i===`cactus`){let i=2+(a()*3|0);for(let a=0;a<i;a++)e(t,n+a,r,G.cactus);return}let o=G[i+`_log`],s=G[i+`_leaves`];i=Kd[i]||i;let c=(n,i,o,c)=>{for(let l=-i;l<=i;l++)for(let u=-i;u<=i;u++)(o?u*u+l*l>i*i+1:Math.abs(u)===i&&Math.abs(l)===i&&i>0&&(!c||a()<.5))||e(t+u,n,r+l,s,!0)},l;if(i===`pine`){l=7+(a()*5|0);for(let e=0;e<l-1;e++)c(n+l-e,Xd[Math.min(e,9)],!0)}else i===`acacia`?(l=4+(a()*3|0),c(n+l,3,!0),c(n+l+1,2,!0)):i===`cherry`||i===`maple`?(l=5+(a()*3|0),c(n+l-3,3,!0),c(n+l-2,3,!0),c(n+l-1,2,!0),c(n+l,2,!0),c(n+l+1,1,!0)):(l=(i===`birch`?5:4)+(a()*3|0),c(n+l-3,2,!1,!0),c(n+l-2,2,!1,!0),c(n+l-1,1,!1,!1),c(n+l,1,!1,!0));for(let i=0;i<l;i++)e(t,n+i,r,o)}village(e,t){if(this.flat)return null;let n=e+`,`+t,r=this.villages.get(n);if(r!==void 0)return r;r=null;let i=this.seed,a=this.biome,o=this.temp;if(this.dim===0&&El(e,t,i+40)<.65){let a=e*$d+60+Math.floor(El(e,t,i+41)*168),o=t*$d+60+Math.floor(El(e,t,i+42)*168),s=this.column(a,o),c=this.biome;if(s>51&&s<82&&c>=Rd&&c!==Bd&&c!==Ud){let l=wl(El(e,t,i+43)*4294967296|0),u=5+(l()*4|0),d=[{k:`well`,x:a,z:o,y:s}],f=c===Vd?`pine`:c===Hd?`acacia`:c===Wd?`cherry`:c===Gd?`maple`:l()<.5?`oak`:`birch`;for(let e=0;e<u;e++){let t=(e+l()*.4)/u*6.283,n=17+l()*9,r=Math.round(a+Math.cos(t)*n),i=Math.round(o+Math.sin(t)*n),c=this.column(r,i);if(c<=51||Math.abs(c-s)>7)continue;let p=a-r,m=o-i,h=Math.abs(p)>Math.abs(m)?p>0?0:1:m>0?2:3;d.push({k:e===2?`farm`:`house`,x:r,z:i,y:c,side:h,job:d.length%ef.length,wood:f})}d.length>2&&(r={x:a,z:o,y:s,parts:d,key:n})}}return this.villages.set(n,r),this.biome=a,this.temp=o,r}villageNear(e,t,n){if(this.dim)return null;let r=this.village(Math.floor(e/$d),Math.floor(t/$d));return r&&Math.abs(r.x-e)<=n&&Math.abs(r.z-t)<=n?r:null}stampVillages(e,t){let n=e.cx*16,r=e.cz*16,i=this.villageNear(n+8,r+8,46);if(!i)return;let a=e.blocks,o=this.hs,{gravel:s,grass:c,drygrass:l,snowgrass:u,dirt:d}=G;for(let e=0;e<16;e++)for(let t=0;t<16;t++){let f=n+t,p=r+e,m=t+(e<<4),h=m+(o[m]<<8),g=a[h];if(g===c||g===l||g===u||g===d)for(let e of i.parts){if(e.k===`well`)continue;let t=e.x-i.x,n=e.z-i.z,r=Math.max(0,Math.min(1,((f-i.x)*t+(p-i.z)*n)/(t*t+n*n)));if(Math.hypot(f-i.x-t*r,p-i.z-n*r)<1.3){a[h]=s,Rl.SHAPE[a[h+256]]===2&&(a[h+256]=0);break}}}for(let e of i.parts)Math.abs(e.x-n-8)<14&&Math.abs(e.z-r-8)<14&&this[e.k](t,e)}well(e,{x:t,z:n,y:r}){for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let o=!a&&!i,s=a&&i;for(let s=1;s<=4;s++)e(t+a,r-s,n+i,o&&s<3?G.water:G.cobble);e(t+a,r,n+i,o?G.water:G.cobble),e(t+a,r+1,n+i,o?0:G.cobble),e(t+a,r+2,n+i,s?G.oak_log:0),e(t+a,r+3,n+i,s?G.oak_log:0),e(t+a,r+4,n+i,G.oak_slab)}}farm(e,{x:t,z:n,y:r}){let i=[`wheat`,`carrot`,`wheat`,`potato`];for(let a=-4;a<=4;a++)for(let o=-3;o<=3;o++){let s=Math.abs(o)===3||Math.abs(a)===4,c=t+o,l=n+a;for(let t=1;t<=5;t++)e(c,r-t,l,G.dirt,!0);for(let t=1;t<=4;t++)e(c,r+t,l,0);e(c,r,l,s?G.oak_log:o===0?G.water:G.farmland),!s&&o&&e(c,r+1,l,mu[i[(o+3)%4]][1+(El(c,l,this.seed+50)*3|0)])}}house(e,{x:t,z:n,y:r,side:i,job:a,wood:o}){let s=G[o+`_planks`],c=G[o+`_log`],l=G[o+`_stairs`],u=G[o+`_slab`],d=G.cobble,f=[[3,0,1],[-3,0,0],[0,3,3],[0,-3,2]][i];for(let i=-4;i<=4;i++)for(let a=-4;a<=4;a++){let o=Math.abs(a),f=Math.abs(i),p=Math.max(o,f),m=t+a,h=n+i;if(p<=3){for(let t=1;t<=6;t++)e(m,r-t,h,d,!0);if(e(m,r,h,p===3?d:s),p<3)for(let t=1;t<=6-p;t++)e(m,r+t,h,0);else for(let t=1;t<=3;t++)e(m,r+t,h,o===3&&f===3?c:t===2&&(o===3?f:o)%2==0?G.glass_white:s)}e(m,r+7-p,h,p===0||o===f?u:o>f?l+ +(a>0):l+(i>0?3:2))}let[p,m,h]=f;e(t+p,r+1,n+m,fu.oak_door[0][0][h]),e(t+p,r+2,n+m,fu.oak_door[1][0][h]),e(t+p,r+3,n+m,s);let g=Math.sign(p),_=Math.sign(m);for(let i=0;i<=5;i++)e(t+p+g,r-i,n+m+_,i?d:G.gravel,i>0);e(t+p+g,r+1,n+m+_,0),e(t+p+g,r+2,n+m+_,0);let v=-g*2,y=-_*2,b=_?2:0,x=g?2:0;e(t+v+b,r+1,n+y+x,G.chest),e(t+v,r+1,n+y,G.torch),e(t+v-b,r+1,n+y-x,[G.hay,G.furnace,G.workbench,G.signal_lamp,G.bookshelf][a])}fillEmber(e){let t=e.blocks,n=e.cx*16,r=e.cz*16,i=this.seed,{emberrock:a,ashstone:o,basalt:s,lava:c,bedrock:l,glowcrystal:u,glowshroom:d,obsidian:f}=G;for(let e=0;e<16;e++)for(let i=0;i<16;i++){let u=n+i,d=r+e,p=i+(e<<4),m=27+Ml(this.nH,u*.01,d*.01,3)*9,h=94+Ml(this.nM,u*.008,d*.008,3)*14;for(let e=0;e<128;e++){let n=0;if(e===0||e>=126)n=l;else{let t=this.c1.n3(u*.022,e*.03,d*.022)+.45*this.c2.n3(u*.06,e*.07,d*.06),r=Math.min(e-m,h-e);if(r<0||t+(r<12?(12-r)*.07:0)>.5){let t=this.c3.n3(u*.04,e*.05,d*.04);n=t>.5?o:t<-.62?s:e<24&&t>.3?f:a}else e<=22&&(n=c)}t[p+(e<<8)]=n}}this.ores(e,[[`gold_ore`,14,6,5,110],[`ruby_ore`,10,5,5,110],[`topaz_ore`,8,5,5,110],[`diamond_ore`,6,4,5,60],[`coal_ore`,10,8,5,110]]);let p=wl(El(e.cx,e.cz,i+3)*4294967296|0);for(let e=0;e<26;e++){let e=p()*16|0,n=p()*16|0,r=24+(p()*86|0),i=e+(n<<4)+(r<<8);if(t[i]===0&&Rl.SOLID[t[i+256]]){let e=1+(p()*3|0);for(let n=0;n<e&&t[i-n*256]===0;n++)t[i-n*256]=u}else t[i]===0&&Rl.SOLID[t[i-256]]&&p()<.5&&(t[i]=d)}}skyColumn(e,t){let n=Ml(this.nC,e*.007,t*.007,4)-.14;return n<=0?null:[62+Math.floor(Ml(this.nM,e*.0025,t*.0025,2)*20)+Math.floor(Yd(0,.22,n)*5+Ml(this.nH,e*.03,t*.03,3)*3),1+Math.floor(Math.min(1,n*3.5)*(12+9*(.5+.5*this.nS.n2(e*.06,t*.06))))]}fillSky(e){let t=e.blocks,n=e.cx*16,r=e.cz*16,i=this.seed,a=this.hs,o=this.putter(e),{grass:s,dirt:c,stone:l,marble:u,cloudstone:d,tallgrass:f}=G;for(let e=0;e<16;e++)for(let o=0;o<16;o++){let p=n+o,m=r+e,h=o+(e<<4),g=this.skyColumn(p,m);if(a[h]=0,!g)continue;let[_,v]=g;a[h]=_;for(let e=Math.max(2,_-v);e<=_;e++)t[h+(e<<8)]=e===_?s:e>_-3?c:e<_-v+2?d:Dl(p>>1,e>>1,m>>1,i)<.12?u:l;if(v>2){let e=El(p,m,i+5);e<.2?t[h+(_+1<<8)]=f:e<.26&&(t[h+(_+1<<8)]=G[`flower_`+Wl[(e*1e5|0)%6][0]])}}this.ores(e,[[`diamond_ore`,8,5,36,84],[`sapphire_ore`,8,5,36,84],[`amethyst_ore`,8,5,36,84],[`emerald_ore`,6,4,36,84],[`gold_ore`,6,5,36,84],[`iron_ore`,8,6,36,84]]);for(let e=-3;e<19;e++)for(let t=-3;t<19;t++){let a=n+t,s=r+e,c=a>>2,l=s>>2;if((a&3)!=(El(c,l,i+9)*4|0)||(s&3)!=(El(c,l,i+10)*4|0)||El(c,l,i+12)>=.16)continue;let u=this.skyColumn(a,s);if(!u||u[1]<4)continue;let d=El(c,l,i+11);this.tree(o,a,u[0]+1,s,d<.4?`cherry`:d<.7?`birch`:`maple`,wl(d*4294967296|0))}}},{OPAQUE:nf,SOLID:rf,OPACITY:af,EMIT:of,SHAPE:sf,PASS:cf,TARGET:lf,FAM:uf,CONN:df,LINK:ff}=Rl,pf=(e,t)=>(e+32768)*65536+(t+32768),mf=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],hf=[255,255,255],gf={uTex:{value:null},uTime:{value:0},uWater:{value:-1},uBump:{value:.035},uSkyAmb:{value:new H(.4,.5,.6)},uBlockCol:{value:new H(1.5,1,.55)},uHorizon:{value:new H(.6,.75,.95)},uMinAmb:{value:new H(.012,.012,.012)}},_f=`varying vec3 vTint; varying float vLayer; varying vec3 vLt; varying vec2 vTuv; varying vec3 vWp;`;function vf(e,t){let n=new ca({roughness:e?.12:.9,metalness:0,transparent:e,depthWrite:!e,alphaTest:e?0:.5,alphaToCoverage:!e});return e&&(n.defines={...n.defines,FC_WATER:1}),t&&(n.defines={...n.defines,FC_PLANT:1}),n.onBeforeCompile=e=>{Object.assign(e.uniforms,gf),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute vec4 aTL; attribute vec4 aLight; attribute vec2 aUv; ${_f}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vTint = pow(aTL.rgb, vec3(2.2)); vLayer = aTL.a * 255.0; vLt = aLight.rgb; vTuv = aUv; vWp = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2DArray uTex; uniform float uTime; uniform float uWater; uniform float uBump; uniform vec3 uSkyAmb; uniform vec3 uBlockCol; uniform vec3 uHorizon; uniform vec3 uMinAmb; ${_f}
        float fcLuma; float fcW;
        float fcHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float fcNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(fcHash(i), fcHash(i + vec2(1.0, 0.0)), f.x), mix(fcHash(i + vec2(0.0, 1.0)), fcHash(i + vec2(1.0, 1.0)), f.x), f.y); }
        vec3 fcBump(vec3 sp, vec3 sn, vec2 dH) { vec3 sx = dFdx(sp), sy = dFdy(sp); vec3 r1 = cross(sy, sn), r2 = cross(sn, sx); float det = dot(sx, r1); vec3 g = sign(det) * (dH.x * r1 + dH.y * r2); return normalize((abs(det) + 1e-7) * sn - g); }`).replace(`#include <map_fragment>`,`
        float lay = floor(vLayer + 0.5); fcW = 1.0 - step(0.5, abs(lay - uWater));
        vec4 tx = texture(uTex, vec3(vTuv + fcW * uTime * vec2(0.021, 0.013), lay));
        fcLuma = dot(tx.rgb, vec3(0.3, 0.59, 0.11));
        #if !defined(FC_WATER) && !defined(FC_PLANT)
          tx.a = min(1.0, tx.a + smoothstep(9.0, 30.0, length(vViewPosition))); // the gaps between leaves close with distance, so far trees do not sparkle
        #endif
        float mac = 0.86 + 0.28 * fcNoise(vWp.xz * 0.06 + vWp.y * 0.11);
        #ifndef FC_WATER
          vec2 duv = fract(vTuv), dfw = fwidth(vTuv); float dnear = 1.0 - smoothstep(0.0008, 0.0032, dfw.x + dfw.y); // fine grain, only up close where the texture runs out of detail
          if (dnear > 0.0) mac *= 1.0 + dnear * (0.11 * (fcNoise(duv * 310.0 + lay) - 0.5) + 0.07 * (fcNoise(duv * 730.0 - lay) - 0.5));
        #endif
        diffuseColor *= vec4(tx.rgb * vTint * mac, tx.a);`).replace(`#include <normal_fragment_maps>`,`normal = fcBump(-vViewPosition, normal, vec2(dFdx(fcLuma), dFdy(fcLuma)) * uBump * (1.0 + 3.0 * fcW));`).replace(`#include <aomap_fragment>`,`
        float skyv = vLt.x, blk = vLt.y, aov = vLt.z, sunVis = smoothstep(0.3, 0.85, skyv);
        vec3 amb = uSkyAmb * skyv * skyv + uBlockCol * blk * blk + uMinAmb;
        reflectedLight.indirectDiffuse = diffuseColor.rgb * amb * aov;
        reflectedLight.directDiffuse *= sunVis * (0.55 + 0.45 * aov);
        reflectedLight.directSpecular *= sunVis;
        reflectedLight.indirectSpecular *= 0.0;
        #ifdef FC_WATER
          float fres = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.0);
          reflectedLight.indirectSpecular += uHorizon * fres * skyv * fcW * 0.7;
          diffuseColor.a = mix(diffuseColor.a, 1.0, fres * 0.6 * fcW);
        #endif`)},n}var yf=class{constructor(){this.n=0,this.ni=0,this.grow(8192)}grow(e){let t=(t,n,r)=>{let i=new t(e*n);return r&&i.set(r),i};this.pos=t(Float32Array,3,this.pos),this.uv=t(Float32Array,2,this.uv),this.nor=t(Int8Array,3,this.nor),this.tl=t(Uint8Array,4,this.tl),this.li=t(Uint8Array,4,this.li),this.idx=t(Uint32Array,1.5,this.idx),this.cap=e}reset(){this.n=this.ni=0}need(){this.n+4>this.cap&&this.grow(this.cap*2)}v(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=this.n++,m=p*3,h=p*4;this.pos[m]=e,this.pos[m+1]=t,this.pos[m+2]=n,this.nor[m]=a*127,this.nor[m+1]=o*127,this.nor[m+2]=s*127,this.uv[p*2]=r,this.uv[p*2+1]=i,this.tl[h]=c[0],this.tl[h+1]=c[1],this.tl[h+2]=c[2],this.tl[h+3]=l,this.li[h]=u,this.li[h+1]=d,this.li[h+2]=f}quad(e){let t=this.n-4,n=this.ni,r=this.idx;e?(r[n]=t+1,r[n+1]=t+2,r[n+2]=t+3,r[n+3]=t+1,r[n+4]=t+3,r[n+5]=t):(r[n]=t,r[n+1]=t+1,r[n+2]=t+2,r[n+3]=t,r[n+4]=t+2,r[n+5]=t+3),this.ni+=6}geometry(e){let t=new hr,n=this.n;return t.setAttribute(`position`,new er(this.pos.slice(0,n*3),3)),t.setAttribute(`normal`,new er(this.nor.slice(0,n*3),3,!0)),t.setAttribute(`aUv`,new er(this.uv.slice(0,n*2),2)),t.setAttribute(`aTL`,new er(this.tl.slice(0,n*4),4,!0)),t.setAttribute(`aLight`,new er(this.li.slice(0,n*4),4,!0)),t.setIndex(new er(this.idx.slice(0,this.ni),1)),t.boundingSphere=e,t}},bf=18,xf=324,Sf=130,Cf=new Uint16Array(xf*Sf),wf=new Uint8Array(xf*Sf),Tf=[1,xf,bf],Ef=[115,165,210,255],Df=[{n:[1,0,0],t:2,c:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]},{n:[-1,0,0],t:2,c:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]},{n:[0,1,0],t:0,c:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]},{n:[0,-1,0],t:1,c:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]},{n:[0,0,1],t:2,c:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]},{n:[0,0,-1],t:2,c:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]}];for(let e of Df){let t=e.n[0]?0:e.n[1]?1:2,n=(t+1)%3,r=(t+2)%3;e.off=e.n[0]*Tf[0]+e.n[1]*Tf[1]+e.n[2]*Tf[2],e.k=e.c.map(e=>{let t=(e[n]?1:-1)*Tf[n],i=(e[r]?1:-1)*Tf[r];return[t,i,t+i]}),e.ua=t===0?2:0,e.va=t===1?2:1,e.ax=t}var Of=new sr(new B(8,64,8),Math.hypot(8,64,8)),kf=[0,0,0],Af=[0,0,0];function jf(e,t,n,r,i,a,o,s,c){let l=i.tint||hf;kf[0]=t,kf[1]=n,kf[2]=r;for(let u of a)for(let a=0;a<6;a++){let d=Df[a],f=d.ax;if(c&&(d.n[f]>0?u[f+3]===1:u[f]===0)&&c(a))continue;let p=i.scale[d.t],m=i.tex[d.t];e.need();for(let i of d.c)Af[0]=u[i[0]?3:0],Af[1]=u[i[1]?4:1],Af[2]=u[i[2]?5:2],e.v(t+Af[0],n+Af[1],r+Af[2],(kf[d.ua]+Af[d.ua])*p,(kf[d.va]+Af[d.va])*p,d.n[0],d.n[1],d.n[2],l,m,o,s,240);e.quad(!1)}}function Mf(e,t,n,r,i,a,o){let s=null;for(let c of a){let a=0,l=o,u=-1,d=!0;for(let o=0;o<3;o++){let s=o===0?e.x-n:o===1?e.y-r:e.z-i,f=o===0?t.x:o===1?t.y:t.z;if(Math.abs(f)<1e-9){if(s<c[o]||s>c[o+3]){d=!1;break}continue}let p=(c[o]-s)/f,m=(c[o+3]-s)/f,h=0;if(p>m){let e=p;p=m,m=e,h=1}if(p>a&&(a=p,u=o*2+h),m<l&&(l=m),a>l){d=!1;break}}d&&(!s||a<s[0])&&(s=[a,0,0,0],u>=0?s[1+(u>>1)]=u&1?1:-1:s[2]=1)}return s}function Nf(e,t,n,r,i,a,o,s,c){let l=i.tex[2],u=i.tint||hf,d=.12,f=.88;for(let[i,p,m,h]of[[d,d,f,f],[f,f,d,d],[d,f,f,d],[f,d,d,f]])e.need(),e.v(t+i+s,n,r+p+c,0,0,0,1,0,u,l,a,o,255),e.v(t+m+s,n,r+h+c,1,0,0,1,0,u,l,a,o,255),e.v(t+m+s,n+1,r+h+c,1,1,0,1,0,u,l,a,o,255),e.v(t+i+s,n+1,r+p+c,0,1,0,1,0,u,l,a,o,255),e.quad(!1)}function Pf(e){let t=new yf,n=W[e],r=n.tint||hf;if(sf[e]===2)Nf(t,-.5,-.5,-.5,n,255,n.light*17,0,0);else if(sf[e]===3)jf(t,-.5,-.5,-.5,n,n.boxes,255,n.light*17,null);else for(let e of Df){t.need();for(let i of e.c)t.v(i[0]-.5,i[1]-.5,i[2]-.5,i[e.ua],i[e.va],e.n[0],e.n[1],e.n[2],r,n.tex[e.t],255,n.light*17,255);t.quad(!1)}return t.geometry(new sr(new B,1))}function Ff(e){let t=[],n=e[0],r=1;for(let i=1;i<e.length;i++)e[i]===n&&r<65535?r++:(t.push(n,r),n=e[i],r=1);return t.push(n,r),new Uint16Array(t)}function If(e,t){let n=0;for(let r=0;r<e.length;r+=2)t.fill(e[r],n,n+e[r+1]),n+=e[r+1]}var Lf=class{constructor(e,t){this.cx=e,this.cz=t,this.blocks=new Uint16Array(32768),this.light=new Uint8Array(32768),this.meshes=[null,null,null],this.dirty=!0,this.meshed=!1,this.lit=!1,this.edited=!1,this.unsaved=!1,this.maxY=0,this._d=0}},Rf=class{constructor(e,t,n,r,i=0,a=!1){this.dim=i,this.gen=new tf(t,i,a&&!i),this.edits=n,this.mats=r,this.onChange=this.onLoad=this.onUnload=null,this.chunks=new Map,this.group=new fn,e.add(this.group),this.scene=e,this.radius=8,this.pcx=1e9,this.pcz=1e9,this.pr=-1,this.queue=[],this.lc=null,this.pending=new Set,this.b=[new yf,new yf,new yf]}chunk(e,t){let n=this.lc;if(n&&n.cx===e&&n.cz===t)return n;let r=this.chunks.get(pf(e,t));return r&&(this.lc=r),r}get(e,t,n){if(t<0||t>=128)return 0;let r=this.chunk(e>>4,n>>4);return r?r.blocks[(e&15)+((n&15)<<4)+(t<<8)]:0}lightAt(e,t,n){if(t<0)return 0;if(t>=128)return 240;let r=this.chunk(e>>4,n>>4);return r?r.light[(e&15)+((n&15)<<4)+(t<<8)]:240}topY(e,t){for(let n=127;n>0;n--)if(rf[this.get(e,n,t)])return n;return 0}mark(e,t){let n=this.chunks.get(pf(e,t));n&&(n.dirty=!0)}touch(e,t,n){e.dirty=!0,t===0?this.mark(e.cx-1,e.cz):t===15&&this.mark(e.cx+1,e.cz),n===0?this.mark(e.cx,e.cz-1):n===15&&this.mark(e.cx,e.cz+1)}propagate(e,t){let n=t?4:0,r=t?15:240;for(let i=0;i<e.length;i+=3){let a=e[i],o=e[i+1],s=e[i+2],c=this.chunk(a>>4,s>>4);if(!c)continue;let l=c.light[(a&15)+((s&15)<<4)+(o<<8)]>>n&15;if(!(l<2))for(let i=0;i<6;i++){let u=mf[i],d=a+u[0],f=o+u[1],p=s+u[2];if(f<0||f>=128)continue;let m=d>>4===c.cx&&p>>4===c.cz?c:this.chunks.get(pf(d>>4,p>>4));if(!m)continue;let h=(d&15)+((p&15)<<4)+(f<<8),g=af[m.blocks[h]];if(g>=15)continue;let _=l-1-g;t&&i===3&&l===15&&g===0&&(_=15),_<=(m.light[h]>>n&15)||(m.light[h]=m.light[h]&r|_<<n,this.touch(m,d&15,p&15),e.push(d,f,p))}}}unlight(e,t,n,r){let i=r?4:0,a=r?15:240,o=this.chunk(e>>4,n>>4);if(!o)return;let s=(e&15)+((n&15)<<4)+(t<<8),c=[e,t,n,o.light[s]>>i&15],l=[];o.light[s]&=a,this.touch(o,e&15,n&15);for(let e=0;e<c.length;e+=4){let t=c[e+3];for(let n=0;n<6;n++){let o=mf[n],s=c[e]+o[0],u=c[e+1]+o[1],d=c[e+2]+o[2];if(u<0||u>=128)continue;let f=this.chunks.get(pf(s>>4,d>>4));if(!f)continue;let p=(s&15)+((d&15)<<4)+(u<<8),m=f.light[p]>>i&15;if(m){if(m<t||r&&n===3&&t===15){if(f.light[p]&=a,this.touch(f,s&15,d&15),c.push(s,u,d,m),!r){let e=of[f.blocks[p]];e&&(f.light[p]|=e,l.push(s,u,d))}}else l.push(s,u,d)}}}this.propagate(l,r)}initLight(e){let t=e.blocks,n=e.light,r=e.cx<<4,i=e.cz<<4,a=[],o=[],s=0;for(let e=0;e<256;e++){let a=15;for(let c=127;c>=0;c--){let l=e+(c<<8),u=t[l];if(u){c>s&&(s=c);let e=af[u];a=e>=15?0:Math.max(0,a-e)}let d=of[u];n[l]=a<<4|d,d&&o.push(r+(e&15),c,i+(e>>4))}}e.maxY=s;let c=[[-1,0],[1,0],[0,-1],[0,1]].map(([t,n])=>[t,n,this.chunks.get(pf(e.cx+t,e.cz+n))]),l=s;for(let[,,e]of c)e&&e.maxY>l&&(l=e.maxY);l=Math.min(127,l+1);for(let e=0;e<=l;e++)for(let t=0;t<256;t++)n[t+(e<<8)]>31&&a.push(r+(t&15),e,i+(t>>4));for(let[e,t,n]of c)if(n)for(let r=0;r<=l;r++)for(let i=0;i<16;i++){let s=e?e<0?15:0:i,c=t?t<0?15:0:i,l=n.light[s+(c<<4)+(r<<8)];l>31&&a.push((n.cx<<4)+s,r,(n.cz<<4)+c),(l&15)>1&&o.push((n.cx<<4)+s,r,(n.cz<<4)+c)}this.propagate(a,!0),this.propagate(o,!1),e.lit=!0}set(e,t,n,r){if(t<0||t>=128)return;let i=this.chunk(e>>4,n>>4);if(!i)return!1;let a=e&15,o=n&15,s=a+(o<<4)+(t<<8),c=i.blocks[s];if(c===r)return!0;i.blocks[s]=r,i.edited=i.unsaved=!0,r&&t>i.maxY&&(i.maxY=t),(af[c]!==af[r]||of[c]!==of[r])&&(this.unlight(e,t,n,!1),this.unlight(e,t,n,!0),of[r]&&(i.light[s]=i.light[s]&240|of[r],this.propagate([e,t,n],!1)));for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)t<0&&a>0||t>0&&a<15||e<0&&o>0||e>0&&o<15||this.mark(i.cx+t,i.cz+e);return i.dirty=!0,this.onChange&&this.onChange(e,t,n,c,r),!0}setOffline(e,t,n,r){if(t<0||t>=128)return;let i=e>>4,a=n>>4,o=i+`,`+a,s=new Lf(i,a),c=this.edits.get(o);c?If(c,s.blocks):this.gen.fill(s),s.blocks[(e&15)+((n&15)<<4)+(t<<8)]=r,this.edits.set(o,Ff(s.blocks)),this.pending.add(o)}load(e,t){let n=new Lf(e,t),r=this.edits.get(e+`,`+t);return r?(If(r,n.blocks),n.edited=!0):this.gen.fill(n),this.chunks.set(pf(e,t),n),this.initLight(n),this.onLoad&&this.onLoad(n),n}unload(e){if(this.onUnload&&this.onUnload(e),e.unsaved){let t=e.cx+`,`+e.cz;this.edits.set(t,Ff(e.blocks)),this.pending.add(t)}for(let t of e.meshes)t&&(this.group.remove(t),t.geometry.dispose());this.chunks.delete(pf(e.cx,e.cz)),this.lc===e&&(this.lc=null)}flush(){for(let e of this.chunks.values())if(e.unsaved){let t=e.cx+`,`+e.cz;this.edits.set(t,Ff(e.blocks)),this.pending.add(t),e.unsaved=!1}let e=[...this.pending].map(e=>[e,this.edits.get(e)]);return this.pending.clear(),e}dispose(){for(let e of this.chunks.values())for(let t of e.meshes)t&&t.geometry.dispose();this.scene.remove(this.group),this.chunks.clear(),this.lc=null}hasNeighbours(e){for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)if(!this.chunks.has(pf(e.cx+n,e.cz+t)))return!1;return!0}ready(e,t,n){let r=Math.floor(e/16),i=Math.floor(t/16),a=0,o=0;for(let e=-n;e<=n;e++)for(let t=-n;t<=n;t++){o++;let n=this.chunks.get(pf(r+t,i+e));n&&n.meshed&&a++}return a/o}update(e,t,n){let r=Math.floor(e/16),i=Math.floor(t/16),a=this.radius,o=performance.now();if(r!==this.pcx||i!==this.pcz||a!==this.pr){this.pcx=r,this.pcz=i,this.pr=a;let e=[],t=a+1;for(let n=-t;n<=t;n++)for(let a=-t;a<=t;a++){let o=a*a+n*n;o<=(t+.5)*(t+.5)&&!this.chunks.has(pf(r+a,i+n))&&e.push([o,r+a,i+n])}e.sort((e,t)=>t[0]-e[0]),this.queue=e;for(let e of this.chunks.values())(Math.abs(e.cx-r)>a+3||Math.abs(e.cz-i)>a+3)&&this.unload(e)}for(;this.queue.length&&performance.now()-o<n*.6;){let[,e,t]=this.queue.pop();this.chunks.has(pf(e,t))||this.load(e,t)}let s=[];for(let e of this.chunks.values()){if(!e.dirty)continue;let t=e.cx-r,n=e.cz-i,o=t*t+n*n;o<=(a+.5)*(a+.5)&&(e._d=o,s.push(e))}if(!s.length)return;s.sort((e,t)=>e._d-t._d);let c=0;for(let e of s){if(c>=2&&performance.now()-o>n)break;this.hasNeighbours(e)&&(this.mesh(e),c++)}}mesh(e){let t=Math.min(127,e.maxY+1);for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=this.chunks.get(pf(e.cx+r,e.cz+n)),a=r<0?15:0,o=r>0?0:15,s=n<0?15:0,c=n>0?0:15;for(let e=0;e<=t;e++)for(let t=s;t<=c;t++){let s=a+(t<<4)+(e<<8),c=a+r*16+1+(t+n*16+1)*bf+(e+1)*xf;for(let e=a;e<=o;e++,s++,c++)Cf[c]=i?i.blocks[s]:0,wf[c]=i?i.light[s]:240}}Cf.fill(0,(t+2)*xf,(t+3)*xf),wf.fill(240,(t+2)*xf,(t+3)*xf),Cf.fill(G.bedrock,0,xf),wf.fill(0,0,xf);let[n,r,i]=this.b;n.reset(),r.reset(),i.reset();let a=[0,0,0,0],o=[0,0,0,0],s=[0,0,0,0],c=Math.min(127,e.maxY);for(let e=0;e<=c;e++)for(let t=0;t<16;t++)for(let c=0;c<16;c++){let l=c+1+(t+1)*bf+(e+1)*xf,u=Cf[l];if(!u)continue;let d=W[u];if(sf[u]===2){let n=wf[l],r=(c*73+t*151+e*31)%16/16,a=d.light>12?0:.1;Nf(i,c,e,t,d,(n>>4)*17,Math.max(n&15,d.light)*17,(r-.5)*a*2,(r*7%1-.5)*a*2);continue}if(sf[u]===3){let a=wf[l],o=df[u],s=o?d.cv[(ff[Cf[l+1]]&o?1:0)|(ff[Cf[l-1]]&o?2:0)|(ff[Cf[l+bf]]&o?4:0)|(ff[Cf[l-bf]]&o?8:0)]:d.boxes;jf(cf[u]===2?i:cf[u]===1?r:n,c,e,t,d,s,(a>>4)*17,Math.max(a&15,d.light)*17,e=>{let t=Cf[l+Df[e].off];return nf[t]||o&&e!==2&&e!==3&&df[t]===o});continue}let f=cf[u]===1?r:n,p=!nf[u],m=d.tint||hf,h=d.light,g=uf[u],_=d.liquid&&uf[Cf[l+xf]]!==g?d.lh:1;kf[0]=c,kf[1]=e,kf[2]=t;for(let n=0;n<6;n++){let r=Df[n],i=l+r.off,u=Cf[i];if(nf[u]||p&&uf[u]===g)continue;let v=wf[i],y=d.scale[r.t],b=d.tex[r.t];for(let e=0;e<4;e++){let t=r.k[e],n=nf[Cf[i+t[0]]],c=nf[Cf[i+t[1]]],l=nf[Cf[i+t[2]]],u=v>>4,d=v&15,f=1,p;n||(p=wf[i+t[0]],u+=p>>4,d+=p&15,f++),c||(p=wf[i+t[1]],u+=p>>4,d+=p&15,f++),!(n&&c)&&!l&&(p=wf[i+t[2]],u+=p>>4,d+=p&15,f++),s[e]=n&&c?0:3-n-c-l,a[e]=u/f*17,o[e]=Math.max(d/f,h)*17}f.need();for(let n=0;n<4;n++){let i=r.c[n];f.v(c+i[0],e+(i[1]?_:0),t+i[2],(kf[r.ua]+i[r.ua])*y,(kf[r.va]+i[r.va])*y,r.n[0],r.n[1],r.n[2],m,b,a[n],o[n],Ef[s[n]])}f.quad((s[0]+s[2])*64+a[0]+a[2]>(s[1]+s[3])*64+a[1]+a[3])}}for(let t=0;t<3;t++){let n=this.b[t],r=e.meshes[t];if(!n.ni){r&&(this.group.remove(r),r.geometry.dispose(),e.meshes[t]=null);continue}let i=n.geometry(Of);r?(r.geometry.dispose(),r.geometry=i):(r=e.meshes[t]=new ai(i,this.mats[t]),r.position.set(e.cx*16,0,e.cz*16),r.matrixAutoUpdate=!1,r.updateMatrix(),r.castShadow=t===0,r.receiveShadow=!0,t===1&&(r.renderOrder=2),this.group.add(r))}e.dirty=!1,e.meshed=!0}boxesAt(e,t,n,r,i){let a=W[r],o=df[r];return o?(i?a.cc:a.cv)[(ff[this.get(e+1,t,n)]&o?1:0)|(ff[this.get(e-1,t,n)]&o?2:0)|(ff[this.get(e,t,n+1)]&o?4:0)|(ff[this.get(e,t,n-1)]&o?8:0)]:(i?a.cboxes:a.hit)||a.boxes}raycast(e,t,n,r=!1){let i=Math.floor(e.x),a=Math.floor(e.y),o=Math.floor(e.z),s=t.x>0?1:-1,c=t.y>0?1:-1,l=t.z>0?1:-1,u=t.x?Math.abs(1/t.x):1/0,d=t.y?Math.abs(1/t.y):1/0,f=t.z?Math.abs(1/t.z):1/0,p=t.x?(t.x>0?i+1-e.x:e.x-i)*u:1/0,m=t.y?(t.y>0?a+1-e.y:e.y-a)*d:1/0,h=t.z?(t.z>0?o+1-e.z:e.z-o)*f:1/0,g=0,_=0,v=0,y=0;for(;g<=n;){let b=this.get(i,a,o);if(b&&lf[b]){if(sf[b]!==3)return{x:i,y:a,z:o,id:b,nx:_,ny:v,nz:y,t:g};let r=Mf(e,t,i,a,o,this.boxesAt(i,a,o,b,!1),n);if(r)return{x:i,y:a,z:o,id:b,nx:r[1],ny:r[2],nz:r[3],t:r[0]}}else if(r&&b&&(W[b].lvl??8)===8)return{x:i,y:a,z:o,id:b,nx:_,ny:v,nz:y,t:g};p<m&&p<h?(i+=s,g=p,p+=u,_=-s,v=y=0):m<h?(a+=c,g=m,m+=d,v=-c,_=y=0):(o+=l,g=h,h+=f,y=-l,_=v=0)}return null}},zf=[[`Explorer`,[`hat`,`pack`],{top:`jacket`,shoes:`boots`}],[`Knight`,[`helmet`,`cape`],{top:`armor`,bottom:`armor`,shoes:`boots`}],[`Astronaut`,[`helmet`,`visor`,`pack`],{shoes:`boots`}],[`Ninja`,[`hood`,`mask`]],[`Pirate`,[`hat`,`scarf`],{head:`pirate`,face:`eyepatch`,top:`vest`,shoes:`boots`}],[`Wizard`,[`wizardhat`,`beard`,`cape`],{top:`robe`}],[`Robot`,[`helmet`,`visor`,`antenna`],{top:`armor`,bottom:`armor`}],[`Farmer`,[`hat`],{top:`overalls`,shoes:`boots`}],[`Diver`,[`visor`,`pack`],{shoes:`flippers`,face:`goggles`}],[`Racer`,[`helmet`,`visor`],{top:`jersey`,bottom:`stripe`}],[`Chef`,[`hat`],{head:`chef`,face:`moustache`}],[`Ranger`,[`hood`,`cape`],{shoes:`boots`}],[`Royal`,[`crown`,`cape`],{top:`robe`,neck:`necklace`}],[`Miner`,[`helmet`,`pack`],{top:`overalls`,shoes:`boots`}],[`Athlete`,[],{top:`jersey`,bottom:`shorts`,head:`headband`}],[`Scientist`,[`visor`],{top:`coat`,face:`glasses`}],[`Viking`,[`helmet`,`horns`,`beard`],{top:`armor`,shoes:`boots`}],[`Hero`,[`mask`,`cape`]],[`Builder`,[`helmet`],{top:`overalls`,shoes:`boots`}],[`Pilot`,[`hat`,`visor`,`scarf`],{top:`jacket`,face:`goggles`}],[`Skater`,[`scarf`],{head:`cap`,top:`hoodie`,bottom:`shorts`,shoes:`wheels`}],[`Rockstar`,[`visor`,`scarf`],{top:`jacket`,back:`guitar`,hair:`spiky`,face:`sunglasses`}],[`Samurai`,[`helmet`,`horns`,`mask`],{top:`armor`,bottom:`armor`,back:`sword`}],[`Elf`,[`hood`],{shoes:`boots`,back:`quiver`}],[`Mage`,[`crown`,`cape`,`beard`],{top:`robe`}],[`Cyborg`,[`visor`,`antenna`],{top:`armor`}],[`Camper`,[`pack`,`scarf`],{top:`stripes`,shoes:`boots`,head:`beanie`}],[`Guardian`,[`helmet`,`visor`,`cape`],{top:`armor`,bottom:`armor`}],[`Fairy`,[],{head:`flowers`,back:`butterfly`,top:`dress`,hair:`long`,neck:`lei`}],[`Dragon`,[],{head:`horns`,back:`dragon`,top:`armor`,bottom:`armor`}],[`Angel`,[],{head:`halo`,back:`wings`,top:`robe`,hair:`long`}],[`Clown`,[],{head:`party`,face:`nose`,hair:`curly`,top:`dotted`,neck:`bowtie`,bottom:`baggy`}],[`Cowboy`,[],{head:`cowboy`,top:`vest`,neck:`bandana`,shoes:`boots`}],[`Kitty`,[],{head:`cat`,face:`whiskers`,back:`tail`}],[`Bunny`,[],{head:`bunny`,face:`whiskers`,top:`hoodie`}],[`Rocketeer`,[],{head:`helmet`,face:`goggles`,back:`jetpack`,shoes:`rocket`}],[`DJ`,[],{head:`headphones`,face:`sunglasses`,top:`hoodie`,hair:`mohawk`}],[`Archer`,[],{head:`hood`,back:`quiver`,shoes:`boots`,top:`vest`}],[`Party`,[],{head:`party`,back:`balloon`,neck:`bowtie`,top:`suit`}],[`Champion`,[],{head:`headband`,neck:`medal`,top:`tank`,bottom:`shorts`,hair:`ponytail`}],[`Winter Holiday`,[],{head:`winter`,top:`sweater`,neck:`scarf`,shoes:`boots`}],[`Reindeer`,[],{head:`antlers`,headC:0xd9b98a,face:`nose`,faceC:0xe53935,top:`belly`,neck:`bell`}],[`Snowman`,[],{head:`tophat`,face:`carrot`,top:`buttons`,neck:`scarf`,hair:`bald`},{tone:0xf4f6fa,top:0xf4f6fa,bottom:0xe6ebf2,shoes:0xd5dce6}],[`Frost`,[],{head:`icecrown`,back:`crystals`,top:`armor`,neck:`scarf`,hair:`long`},{hair:0xe4f2ff}],[`Sweetheart`,[],{head:`bow`,face:`hearts`,faceC:0xec407a,top:`hearts`,bottom:`skirt`,hair:`pigtails`}],[`Denim`,[],{head:`cap`,face:`sunglasses`,top:`denim`,bottom:`jeans`}],[`Monkey`,[],{head:`monkey`,face:`snout`,faceC:0xf2dcc0,top:`belly`,back:`tail`}],[`Bear`,[],{head:`bear`,face:`snout`,faceC:0xf2e6d8,top:`belly`}],[`Dino`,[],{head:`dino`,top:`belly`,back:`dinotail`}],[`Shark`,[],{head:`shark`,back:`fin`,top:`belly`,shoes:`flippers`}],[`Frog`,[],{head:`frog`,top:`belly`,bottom:`shorts`,shoes:`flippers`}],[`Unicorn`,[],{head:`unicorn`,back:`tail`,neck:`lei`,top:`belly`}],[`Penguin`,[],{head:`hood`,face:`beak`,faceC:0xff9800,top:`belly`,shoes:`flippers`}],[`Lion`,[],{head:`lion`,face:`whiskers`,back:`tail`,top:`belly`}],[`Bee`,[],{head:`antennae`,top:`stripes`,back:`wings`,backC:0xffffff,hair:`bob`}],[`Turtle`,[],{head:`cap`,back:`shell`,top:`belly`,bottom:`shorts`}],[`Elf`,[],{head:`elf`,top:`vest`,bottom:`stripe`,neck:`bell`,shoes:`boots`}],[`Pumpkin`,[],{head:`pumpkin`,headC:0xff8a1e,top:`buttons`,back:`cape`}],[`Gingerbread`,[],{top:`icing`,neck:`bowtie`,hair:`bald`},{tone:0xb5763a,top:0xb5763a,bottom:0xa5682f,shoes:9065766}],[`Space Alien`,[],{head:`antennae`,top:`armor`,back:`jetpack`,hair:`bald`},{tone:9363562}]],Bf=new Set([`hood`,`bear`,`monkey`,`dino`,`shark`,`frog`,`unicorn`]),Vf=[[`Crimson`,350],[`Amber`,28],[`Golden`,48],[`Lime`,92],[`Emerald`,145],[`Teal`,175],[`Azure`,205],[`Cobalt`,228],[`Violet`,268],[`Magenta`,312],[`Snow`,-1],[`Shadow`,-2]],Hf=[0xf6d3b3,0xe9b98f,0xd29a6c,0xb07a4e,9067062,6241574],Uf=[2759698,4861723,8014370,0xb8862f,0xe0c060,0xc8482a,1710622,0xd8d8dc],Wf=0xf6c83a,Gf=0xf2ead8,Kf=1447967,qf=0xc9ccd4,Jf=[0xf2f4f8,12173e3,7041664,1974312,8014370,0xd9b98a,0xe53935,0xff7043,0xff9800,Wf,0xffeb3b,0xb4e04a,4431943,1800779,2541222,5099745,4367861,1991640,2635155,8280002,0xb388ff,0xec407a,0xf8a5c2,9315405],Yf=(e,t,n)=>new H().setHSL((e%360+360)%360/360,t,n).getHex();function Xf(e){if(e.w)return e.w;let t=new Set(e.acc||[]),n=e.accent,r={head:`none`,hair:[`short`,`long`,`bald`][e.hairStyle??0],face:`none`,top:`tee`,bottom:`pants`,shoes:`sneakers`,back:`none`,neck:`none`,headC:n,faceC:n,backC:n,neckC:n};return t.has(`helmet`)?r.head=t.has(`horns`)?`viking`:t.has(`antenna`)?`robot`:`helmet`:t.has(`hood`)?(r.head=`hood`,r.headC=e.top):t.has(`wizardhat`)?r.head=`wizard`:t.has(`hat`)?r.head=`hat`:t.has(`crown`)?(r.head=`crown`,r.headC=Wf):t.has(`antenna`)?r.head=`antenna`:t.has(`horns`)&&(r.head=`horns`,r.headC=Gf),t.has(`visor`)?r.face=`visor`:t.has(`mask`)?(r.face=`mask`,r.faceC=e.top):t.has(`beard`)&&(r.face=`beard`,r.faceC=0xeeeeee),t.has(`cape`)?r.back=`cape`:t.has(`pack`)&&(r.back=`pack`),t.has(`scarf`)&&(r.neck=`scarf`),r}var Zf=[],Qf=zf.map(([e],t)=>[e,t*Vf.length,Vf.length]);zf.forEach(([e,t,n,r],i)=>Vf.forEach(([a,o],s)=>{let c=wl(i*97+s*13+5),l=Hf[c()*6|0],u=Uf[c()*8|0],d=c()*3|0;d===2&&c()<.7&&(d=0);let f=c()*60-30,p=o===-1?{top:0xf2f4f8,bottom:0xc8d0dc,accent:6736127,shoes:8950952}:o===-2?{top:1974312,bottom:1316123,accent:0xff3a55,shoes:789520}:{top:Yf(o,.7,.45),bottom:Yf(o+30,.35,.25),accent:Yf(o+180+f,.75,.55),shoes:Yf(o,.3,.18)},m={name:a+` `+e,tone:l,hair:u,hairStyle:d,acc:t,...p,...r};m.w={...Xf(m),...n},Bf.has(m.w.head)&&!t.length&&(m.w.headC=m.top),m.w.top===`belly`&&n.backC==null&&(m.w.backC=m.top),m.w.head===`halo`&&(m.w.headC=Wf),Zf.push(m)}));var Z=(e,t=12,n=9,...r)=>new Xi(e,t,n,...r),$f=(e,t)=>Z(e,18,10,0,6.2832,0,Math.PI*t),ep=(e,t,n,r=14,i=!1)=>new Hi(e,t,n,r,1,i),tp=(e,t,n=10)=>new Ui(e,t,n),np=(e,t,n)=>new Bi(e,t,n),rp=(e,t)=>new Vi(e,t,4,8),ip=(e,t,n=6.2832)=>new Zi(e,t,6,18,n),ap=Math.PI/2,op=(e,t,n,r,i,a,o)=>{let s=e.add(ip(1,o/Math.max(i,a)),t,n,0,r,0);return s.rotation.x=ap,s.scale.set(i,a,Math.max(i,a)),s},sp=(e,t)=>{for(let n of[-1,1])e.add(tp(.045,.2,8),e.M(t),e.head,n*.22,.2,0).rotation.z=-n*.7},cp=(e,t)=>{e.add(ep(.012,.012,.2,6),e.shiny(t),e.head,0,.33,0),e.add(Z(.035,8,6),e.glow(t,1.5),e.head,0,.44,0)},lp=(e,t)=>{e.add($f(.24,.55),e.shiny(t),e.head,0,.02,0).rotation.x=-.2},up=(e,t)=>{e.add($f(.229,.5),e.M(t),e.head,0,.025,0).rotation.x=-.12,e.add(np(.26,.022,.2),e.M(t),e.head,0,.07,.27).rotation.x=.12},dp=e=>{e.add($f(.224,.5),e.hair,e.head,0,.03,-.015).rotation.x=-.25},fp=e=>{e.add($f(.224,.62),e.hair,e.head,0,.03,-.015).rotation.x=-.5},pp=(e,t)=>{e.add(Z(.125,10,8),e.shoe,t,0,-.73,.03).scale.set(1,.7,1.5)},mp=(e,t,n)=>{e.add(ep(.123,.118,.26),n,t,0,-.6,0)},hp=(e,t)=>{[e.legL,e.legR].forEach((e,n)=>t(e,n?1:-1))},gp=(e,t)=>{e.add($f(.245,.66),e.M(t),e.head,0,.02,-.01).rotation.x=-.45},_p=(e,t,n,r,i,a)=>{for(let o of[-1,1])e.add(Z(n,10,8),e.M(t),e.head,o*r,i,-.02).scale.z=.5,e.add(Z(n*.55,8,6),e.M(a),e.head,o*r,i,.02).scale.z=.4},vp=(e,t,n,r,i,a,o)=>{for(let s of[-1,1])e.add(Z(.03*o,8,6),t,n,r+s*.024*o,i+.018*o,a).scale.z=.4;let s=e.add(tp(.05*o,.07*o,4),t,n,r,i-.026*o,a);s.rotation.set(Math.PI,.785,0),s.scale.z=.4},yp=0xf2e6d8,bp=0xffffff,xp={head:{none:[`No hat`],cap:[`Cap`,up],hat:[`Explorer Hat`,(e,t)=>{e.add(ep(.34,.34,.03,20),e.M(t),e.head,0,.17,0),e.add(ep(.19,.21,.2,16),e.M(t),e.head,0,.28,0)}],tophat:[`Top Hat`,(e,t)=>{e.add(ep(.29,.29,.03,20),e.M(t),e.head,0,.18,0),e.add(ep(.17,.17,.3,16),e.M(t),e.head,0,.34,0),e.add(ep(.174,.174,.05,16),e.accent,e.head,0,.22,0)}],cowboy:[`Cowboy Hat`,(e,t)=>{e.add(ep(.4,.4,.025,22),e.M(t),e.head,0,.17,0).scale.z=.85,e.add(ep(.15,.2,.2,16),e.M(t),e.head,0,.28,0)}],wizard:[`Wizard Hat`,(e,t)=>{e.add(ep(.34,.34,.03,20),e.M(t),e.head,0,.16,0),e.add(tp(.2,.5,16),e.M(t),e.head,0,.42,0)}],party:[`Party Hat`,(e,t)=>{e.add(tp(.12,.34,14),e.M(t),e.head,0,.37,0),e.add(Z(.04,8,6),e.M(0xffffff),e.head,0,.55,0)}],fez:[`Fez`,(e,t)=>{e.add(ep(.12,.155,.17,16),e.M(t),e.head,0,.28,0),e.add(ep(.008,.008,.14,5),e.M(Wf),e.head,.09,.31,0).rotation.z=-.5}],crown:[`Crown`,(e,t)=>{e.add(ep(.19,.16,.11,8,!0),e.M(t,{roughness:.3,metalness:.8,side:2}),e.head,0,.24,0)}],helmet:[`Helmet`,lp],viking:[`Horned Helmet`,(e,t)=>{lp(e,t),sp(e,Gf)}],robot:[`Robot Helmet`,(e,t)=>{lp(e,t),cp(e,t)}],antenna:[`Antenna`,cp],horns:[`Horns`,sp],hood:[`Hood`,(e,t)=>{e.add($f(.245,.66),e.M(t),e.head,0,.02,-.01).rotation.x=-.45}],beanie:[`Beanie`,(e,t)=>{e.add($f(.233,.5),e.M(t),e.head,0,.035,0).rotation.x=-.2,e.add(Z(.06,8,6),e.M(0xffffff),e.head,0,.275,-.04)}],chef:[`Chef Hat`,(e,t)=>{e.add(ep(.2,.19,.14,16),e.M(t),e.head,0,.25,0),e.add(Z(.24,14,10),e.M(t),e.head,0,.38,0).scale.y=.55}],pirate:[`Pirate Hat`,(e,t)=>{e.add(ep(.4,.4,.05,3),e.M(t),e.head,0,.15,0),e.add($f(.2,.5),e.M(t),e.head,0,.14,0),e.add(Z(.035,8,6),e.M(0xffffff),e.head,0,.19,.2)}],halo:[`Halo`,(e,t)=>{e.add(ip(.15,.02),e.glow(t,1.6),e.head,0,.37,0).rotation.x=ap}],cat:[`Cat Ears`,(e,t)=>{for(let n of[-1,1])e.add(tp(.075,.15,4),e.M(t),e.head,n*.13,.23,0),e.add(tp(.04,.09,4),e.M(0xf8a5c2),e.head,n*.13,.225,.03)}],bunny:[`Bunny Ears`,(e,t)=>{for(let n of[-1,1])e.add(rp(.045,.26),e.M(t),e.head,n*.09,.38,0).rotation.z=-n*.18,e.add(rp(.022,.2),e.M(0xf8a5c2),e.head,n*.09,.38,.03).rotation.z=-n*.18}],headphones:[`Headphones`,(e,t)=>{e.add(ip(.235,.022,Math.PI),e.M(Kf),e.head,0,0,0);for(let n of[-1,1])e.add(ep(.075,.075,.06,14),e.M(t),e.head,n*.23,0,0).rotation.z=ap}],bow:[`Hair Bow`,(e,t)=>{for(let n of[-1,1])e.add(Z(.08,10,8),e.M(t),e.head,n*.08,.25,.04).scale.set(1,.7,.45);e.add(Z(.035,8,6),e.M(t),e.head,0,.25,.05)}],flowers:[`Flower Crown`,(e,t)=>{for(let n=0;n<10;n++){let r=n*.6283;e.add(Z(.048,8,6),e.M([t,0xffffff,0xffeb3b][n%3]),e.head,Math.cos(r)*.2,.13,Math.sin(r)*.2)}}],propeller:[`Propeller Cap`,(e,t)=>{up(e,t),e.add(ep(.012,.012,.08,6),e.M(Kf),e.head,0,.28,0),e.add(np(.3,.012,.05),e.accent,e.head,0,.32,0).rotation.y=.5}],bubble:[`Space Bubble`,(e,t)=>{e.add(Z(.31,20,14),e.M(0xcfe8ff,{transparent:!0,opacity:.25,roughness:.05}),e.head,0,.03,0).castShadow=!1,op(e,e.shiny(t),e.head,-.2,.2,.2,.035)}],headband:[`Headband`,(e,t)=>{op(e,e.M(t),e.head,.1,.214,.214,.026),e.add(np(.05,.12,.01),e.M(t),e.head,.05,.03,-.22).rotation.z=.3}],winter:[`Winter Hat`,(e,t)=>{e.add(tp(.2,.36,16),e.M(t),e.head,.03,.33,-.02).rotation.z=-.25,op(e,e.M(bp),e.head,.14,.225,.225,.045),e.add(Z(.055,8,6),e.M(bp),e.head,.09,.5,-.02)}],antlers:[`Antlers`,(e,t)=>{for(let n of[-1,1])e.add(ep(.018,.024,.26,6),e.M(t),e.head,n*.12,.3,0).rotation.z=-n*.35,e.add(ep(.014,.018,.13,6),e.M(t),e.head,n*.2,.36,0).rotation.z=-n*1.1,e.add(ep(.014,.018,.1,6),e.M(t),e.head,n*.1,.4,0).rotation.z=n*.5}],bear:[`Bear Hood`,(e,t)=>{gp(e,t),_p(e,t,.075,.16,.22,yp)}],monkey:[`Monkey Hood`,(e,t)=>{gp(e,t),_p(e,t,.085,.25,.02,0xe9c9a8)}],dino:[`Dino Hood`,(e,t)=>{gp(e,t);for(let t=0;t<5;t++){let n=-.3+t*.42;e.add(tp(.05,.13,4),e.accent,e.head,0,Math.cos(n)*.27,-Math.sin(n)*.27).rotation.x=-n}}],shark:[`Shark Hood`,(e,t)=>{gp(e,t),e.add(tp(.1,.22,3),e.M(t),e.head,0,.33,-.05).scale.x=.25;for(let t=-2;t<=2;t++)e.add(tp(.018,.05,4),e.M(bp),e.head,t*.05,.135,.19-Math.abs(t)*.012).rotation.x=Math.PI}],frog:[`Frog Hood`,(e,t)=>{gp(e,t);for(let n of[-1,1])e.add(Z(.065,10,8),e.M(t),e.head,n*.11,.25,.05),e.add(Z(.04,8,6),e.M(bp),e.head,n*.11,.26,.09),e.add(Z(.02,6,6),e.M(Kf),e.head,n*.11,.265,.123)}],unicorn:[`Unicorn Hood`,(e,t)=>{gp(e,t),e.add(tp(.04,.24,8),e.shiny(Wf),e.head,0,.33,.1).rotation.x=.35;for(let n of[-1,1])e.add(tp(.05,.11,4),e.M(t),e.head,n*.14,.26,-.02)}],lion:[`Lion Mane`,(e,t)=>{for(let n=0;n<12;n++){let r=n*.5236;e.add(Z(.09,8,6),e.M(t),e.head,Math.cos(r)*.21,Math.sin(r)*.22,-.05)}_p(e,t,.06,.15,.24,yp)}],antennae:[`Twin Antennae`,(e,t)=>{for(let n of[-1,1])e.add(ep(.01,.01,.2,5),e.M(Kf),e.head,n*.09,.3,.02).rotation.z=-n*.3,e.add(Z(.035,8,6),e.glow(t,1.2),e.head,n*.12,.4,.02)}],icecrown:[`Ice Crown`,(e,t)=>{let n=e.M(t,{roughness:.1,emissive:t,emissiveIntensity:.35,transparent:!0,opacity:.85});for(let t=0;t<7;t++){let r=t*.898;e.add(tp(.035,.16+t%2*.08,5),n,e.head,Math.cos(r)*.17,.27+t%2*.04,Math.sin(r)*.17)}}],elf:[`Elf Hat`,(e,t)=>{e.add(tp(.19,.4,14),e.M(t),e.head,-.03,.34,-.02).rotation.z=.3,op(e,e.accent,e.head,.14,.222,.222,.035),e.add(Z(.04,8,6),e.shiny(Wf),e.head,-.1,.53,-.02);for(let t of[-1,1])e.add(tp(.035,.13,6),e.tone,e.head,t*.23,.04,0).rotation.z=-t*1.1}],pumpkin:[`Pumpkin Hat`,(e,t)=>{e.add(Z(.21,14,10),e.M(t),e.head,0,.22,0).scale.y=.55,e.add(ep(.02,.03,.08,6),e.M(4431943),e.head,0,.36,0)}]},hair:{bald:[`Bald`],short:[`Short`,dp],long:[`Long`,fp],bob:[`Bob with Fringe`,e=>{fp(e),e.add(np(.3,.06,.04),e.hair,e.head,0,.14,.175)}],spiky:[`Spiky`,e=>{dp(e);for(let t=0;t<9;t++){let n=t*2.4,r=.05+t%3*.05;e.add(tp(.05,.17,6),e.hair,e.head,Math.cos(n)*r,.24,Math.sin(n)*r-.02).rotation.set(Math.sin(n)*.5-.2,0,-Math.cos(n)*.5)}}],ponytail:[`Ponytail`,e=>{dp(e),e.add(Z(.06,8,6),e.hair,e.head,0,.08,-.23),e.add(rp(.05,.22),e.hair,e.head,0,-.08,-.28).rotation.x=.35}],bun:[`Bun`,e=>{dp(e),e.add(Z(.1,10,8),e.hair,e.head,0,.22,-.12)}],curly:[`Curly`,e=>{for(let t=0;t<16;t++){let n=1-t/15*1.15,r=Math.sqrt(Math.max(0,1-n*n)),i=t*2.4,a=Math.sin(i)*r;n<.25&&a>.3||e.add(Z(.105,8,6),e.hair,e.head,Math.cos(i)*r*.2,.04+n*.2,a*.2-.02)}}],pigtails:[`Pigtails`,e=>{dp(e);for(let t of[-1,1])e.add(Z(.085,10,8),e.hair,e.head,t*.25,-.04,-.05).scale.y=1.3}],mohawk:[`Mohawk`,e=>{for(let t=0;t<7;t++){let n=-.5+t*.36;e.add(tp(.05,.2,6),e.hair,e.head,0,Math.cos(n)*.26,-Math.sin(n)*.26).rotation.x=-n}}]},face:{none:[`Nothing`],visor:[`Visor`,(e,t)=>{e.add(np(.3,.09,.08),e.M(1053724,{emissive:t,emissiveIntensity:.5,roughness:.2}),e.head,0,.03,.17)}],mask:[`Mask`,(e,t)=>{e.add(Z(.218,16,8,0,6.2832,Math.PI*.55,Math.PI*.3),e.M(t),e.head,0,0,.004)}],beard:[`Beard`,(e,t)=>{e.add(tp(.12,.3,10),e.M(t),e.head,0,-.25,.12).rotation.x=Math.PI}],moustache:[`Moustache`,(e,t)=>{for(let n of[-1,1])e.add(rp(.02,.07),e.M(t),e.head,n*.045,-.075,.2).rotation.z=n*1.15}],glasses:[`Glasses`,(e,t)=>{for(let n of[-1,1])e.add(ip(.045,.009),e.M(t),e.head,n*.075,.02,.2);e.add(np(.06,.012,.012),e.M(t),e.head,0,.03,.205)}],sunglasses:[`Sunglasses`,(e,t)=>{for(let t of[-1,1])e.add(np(.11,.065,.02),e.M(789520,{roughness:.12}),e.head,t*.075,.015,.2);e.add(np(.28,.015,.025),e.M(t),e.head,0,.05,.2)}],goggles:[`Goggles`,(e,t)=>{for(let n of[-1,1])e.add(ep(.058,.058,.05,12),e.shiny(t),e.head,n*.075,.03,.195).rotation.x=ap,e.add(ep(.042,.042,.055,12),e.M(0x9fe0ff,{roughness:.1}),e.head,n*.075,.03,.197).rotation.x=ap;op(e,e.M(Kf),e.head,.03,.214,.214,.014)}],eyepatch:[`Eye Patch`,e=>{e.add(ep(.05,.05,.02,10),e.M(Kf),e.head,.075,.02,.2).rotation.x=ap,op(e,e.M(Kf),e.head,.05,.214,.214,.008).rotation.y=.25}],nose:[`Clown Nose`,(e,t)=>{e.add(Z(.045,10,8),e.M(t,{roughness:.3}),e.head,0,-.03,.215)}],whiskers:[`Whiskers`,e=>{for(let t of[-1,1])for(let n of[-.02,.02])e.add(np(.13,.006,.006),e.M(0xffffff),e.head,t*.14,-.05+n,.17).rotation.z=t*n*8;e.add(Z(.02,6,6),e.M(0xf08aa8),e.head,0,-.03,.21)}],snout:[`Snout`,(e,t)=>{e.add(Z(.075,10,8),e.M(t),e.head,0,-.05,.185).scale.set(1.2,.8,.7),e.add(Z(.022,6,6),e.M(Kf),e.head,0,-.03,.24)}],beak:[`Beak`,(e,t)=>{e.add(tp(.055,.13,8),e.M(t),e.head,0,-.03,.25).rotation.x=ap}],carrot:[`Carrot Nose`,e=>{e.add(tp(.03,.2,8),e.M(0xff8a2a),e.head,0,-.02,.29).rotation.x=ap}],hearts:[`Heart Glasses`,(e,t)=>{for(let n of[-1,1])vp(e,e.M(t,{roughness:.25}),e.head,n*.078,.02,.2,1.15);e.add(np(.07,.012,.012),e.M(t),e.head,0,.035,.2)}]},top:{tee:[`T-Shirt`],stripes:[`Striped Shirt`,e=>{for(let t of[1,1.13,1.26])op(e,e.accent,e.g,t,.252,.164,.024)}],dotted:[`Dotted Shirt`,e=>{for(let t=0;t<12;t++){let n=t*2.4;e.add(Z(.03,6,6),e.accent,e.g,Math.cos(n)*.2,.95+t%4*.13,Math.sin(n)>0?.155:-.155)}}],hoodie:[`Hoodie`,e=>{e.add(Z(.13,10,8),e.top,e.g,0,1.47,-.13).scale.set(1.25,.7,.8),e.add(np(.22,.1,.02),e.accent,e.g,0,1,.158);for(let t of[-1,1])e.add(ep(.008,.008,.14,5),e.accent,e.g,t*.045,1.36,.16)}],jacket:[`Jacket`,e=>{e.add(np(.1,.52,.02),e.accent,e.g,0,1.14,.156),op(e,e.top,e.g,1.46,.15,.13,.035)}],vest:[`Vest`,e=>{for(let t of[-1,1])e.add(np(.13,.4,.03),e.accent,e.g,t*.135,1.15,.148);e.add(np(.4,.4,.03),e.accent,e.g,0,1.15,-.15)}],suit:[`Suit & Tie`,e=>{e.add(np(.09,.3,.02),e.M(0xffffff),e.g,0,1.27,.156),e.add(np(.04,.25,.025),e.accent,e.g,0,1.26,.162)}],coat:[`Long Coat`,e=>{e.add(ep(.21,.28,.42,16),e.top,e.g,0,.72,0).scale.z=.8,e.add(np(.016,.9,.02),e.M(Kf),e.g,0,1,.2).rotation.x=-.06}],overalls:[`Overalls`,e=>{e.add(np(.27,.26,.03),e.bot,e.g,0,1.08,.152);for(let t of[-1,1])e.add(np(.05,.3,.33),e.bot,e.g,t*.11,1.33,0);op(e,e.bot,e.g,.9,.25,.165,.035)}],robe:[`Robe`,e=>{e.add(ep(.2,.34,.76,16),e.top,e.g,0,.5,0).scale.z=.85,op(e,e.accent,e.g,.9,.24,.185,.03)}],dress:[`Dress`,e=>{e.add(ep(.2,.42,.46,18),e.top,e.g,0,.68,0).scale.z=.9,op(e,e.accent,e.g,.92,.23,.18,.025)}],jersey:[`Sports Jersey`,e=>{e.add(np(.17,.17,.02),e.M(0xffffff),e.g,0,1.17,.157),e.add(np(.17,.17,.02),e.M(0xffffff),e.g,0,1.17,-.157)}],tank:[`Tank Top`],armor:[`Armor`,e=>{for(let t of[-1,1])e.add(Z(.12,10,8),e.shiny(e.s.accent),e.g,t*.32,1.42,0);e.add(np(.14,.14,.03),e.shiny(e.s.accent),e.g,0,1.2,.152).rotation.z=.785}],hearts:[`Heart Shirt`,e=>{vp(e,e.accent,e.g,0,1.2,.163,2.6),vp(e,e.accent,e.g,0,1.2,-.163,1.6)}],denim:[`Denim Jacket`,e=>{e.add(np(.09,.5,.02),e.M(bp),e.g,0,1.14,.156),op(e,e.top,e.g,1.46,.15,.13,.035);for(let t of[-1,1])e.add(np(.1,.08,.02),e.accent,e.g,t*.135,1.25,.158);for(let t of[.98,1.1,1.22,1.34])e.add(Z(.014,6,6),e.shiny(Wf),e.g,.06,t,.166)}],sweater:[`Winter Sweater`,e=>{op(e,e.accent,e.g,1.2,.252,.164,.03),op(e,e.M(bp),e.g,.93,.25,.165,.03),op(e,e.M(bp),e.g,1.45,.15,.13,.035);for(let t=0;t<8;t++){let n=t*.785;e.add(tp(.03,.06,4),e.M(bp),e.g,Math.cos(n)*.245,1.08,Math.sin(n)*.158)}}],belly:[`Animal Suit`,e=>{e.add(Z(.17,12,10),e.M(yp),e.g,0,1.1,.1).scale.set(1,1.25,.5)}],buttons:[`Big Buttons`,e=>{for(let t of[1,1.14,1.28])e.add(Z(.03,8,6),e.M(Kf),e.g,0,t,.165)}],icing:[`Icing`,e=>{for(let t of[.96,1.32])op(e,e.M(bp),e.g,t,.252,.164,.018);for(let t of[1.08,1.2])e.add(Z(.03,8,6),e.accent,e.g,0,t,.165)}]},bottom:{pants:[`Trousers`],shorts:[`Shorts`,e=>hp(e,t=>e.add(ep(.118,.124,.3),e.bot,t,0,-.16,0))],skirt:[`Skirt`,e=>{e.add(ep(.2,.36,.32,18),e.bot,e.g,0,.67,0).scale.z=.9}],baggy:[`Baggy Trousers`,e=>hp(e,t=>e.add(ep(.135,.155,.56),e.bot,t,0,-.34,0))],stripe:[`Racing Stripes`,e=>hp(e,(t,n)=>e.add(np(.02,.68,.07),e.accent,t,n*.105,-.36,0))],armor:[`Armor Legs`,e=>hp(e,t=>e.add(Z(.075,8,6),e.shiny(e.s.accent),t,0,-.4,.08))],jeans:[`Jeans`,e=>{op(e,e.M(8014370),e.g,.88,.25,.165,.025),hp(e,t=>{e.add(ep(.122,.122,.07),e.M(0xdfe7f2),t,0,-.62,0),e.add(np(.09,.09,.02),e.accent,t,0,-.1,-.105)})}]},shoes:{sneakers:[`Sneakers`,e=>hp(e,t=>pp(e,t))],boots:[`Boots`,e=>hp(e,t=>{pp(e,t),mp(e,t,e.shoe)})],sandals:[`Sandals`,e=>hp(e,t=>{e.add(Z(.1,8,6),e.tone,t,0,-.74,.03).scale.set(1,.6,1.4),e.add(np(.2,.03,.33),e.shoe,t,0,-.785,.04),e.add(np(.21,.03,.05),e.shoe,t,0,-.72,.08)})],skates:[`Ice Skates`,e=>hp(e,t=>{pp(e,t),mp(e,t,e.shoe),e.add(np(.02,.035,.38),e.shiny(qf),t,0,-.795,.04)})],wheels:[`Roller Skates`,e=>hp(e,t=>{pp(e,t);for(let n of[-.07,.14])e.add(ep(.045,.045,.07,10),e.M(Kf),t,0,-.785,n).rotation.z=ap})],rocket:[`Rocket Boots`,e=>hp(e,t=>{e.add(Z(.125,10,8),e.shiny(e.s.shoes),t,0,-.73,.03).scale.set(1,.7,1.5),mp(e,t,e.shiny(e.s.shoes)),e.add(tp(.05,.14,8),e.glow(0xff8a2a,2),t,0,-.68,-.16).rotation.x=-ap})],flippers:[`Flippers`,e=>hp(e,t=>{e.add(Z(.11,8,6),e.shoe,t,0,-.74,.03).scale.set(1,.6,1.3),e.add(np(.22,.03,.5),e.shoe,t,0,-.785,.22)})]},back:{none:[`Nothing`],cape:[`Cape`,(e,t)=>{e.add(new Yi(.52,.85),e.M(t,{side:2}),e.g,0,.98,-.2).rotation.x=.12}],pack:[`Backpack`,(e,t)=>{e.add(np(.32,.4,.16),e.M(t),e.g,0,1.15,-.24),e.add(np(.2,.14,.04),e.M(Kf),e.g,0,1.07,-.33)}],wings:[`Angel Wings`,(e,t)=>{for(let n of[-1,1]){let r=e.add(Z(.2,12,8),e.M(t),e.g,n*.34,1.32,-.24);r.scale.set(1.4,2.3,.14),r.rotation.set(0,n*.3,-n*.5)}}],dragon:[`Dragon Wings`,(e,t)=>{for(let n of[-1,1]){let r=e.add(tp(.34,.66,3),e.M(t,{side:2}),e.g,n*.44,1.38,-.26);r.scale.z=.08,r.rotation.set(0,n*.35,+-n)}}],butterfly:[`Butterfly Wings`,(e,t)=>{for(let n of[-1,1]){let r=e.add(Z(.22,12,8),e.M(t),e.g,n*.32,1.42,-.22);r.scale.set(1.1,1.3,.07),r.rotation.y=n*.3;let i=e.add(Z(.15,10,8),e.accent,e.g,n*.25,1.06,-.22);i.scale.set(1.1,1.3,.07),i.rotation.y=n*.3}}],jetpack:[`Jetpack`,(e,t)=>{for(let n of[-1,1])e.add(ep(.085,.085,.42,12),e.shiny(t),e.g,n*.1,1.16,-.26),e.add(tp(.07,.2,8),e.glow(0xff8a2a,2),e.g,n*.1,.86,-.26).rotation.x=Math.PI}],quiver:[`Quiver`,(e,t)=>{e.add(ep(.07,.06,.46,10),e.M(t),e.g,.06,1.2,-.23).rotation.z=.4;for(let t of[-1,0,1])e.add(ep(.008,.008,.2,5),e.M(Gf),e.g,-.08+t*.03,1.5,-.23).rotation.z=.4}],shield:[`Shield`,(e,t)=>{e.add(ep(.27,.27,.04,20),e.shiny(t),e.g,0,1.15,-.22).rotation.x=ap,e.add(Z(.06,8,6),e.shiny(Wf),e.g,0,1.15,-.25)}],sword:[`Sword`,(e,t)=>{let n=e.add(np(.05,.72,.015),e.shiny(qf),e.g,0,1.2,-.2);n.rotation.z=.6;let r=e.add(np(.2,.035,.035),e.M(t),e.g,-.16,1.43,-.2);r.rotation.z=.6}],tail:[`Tail`,(e,t)=>{e.add(rp(.04,.4),e.M(t),e.g,0,.72,-.32).rotation.x=-.9,e.add(Z(.06,8,6),e.M(t),e.g,0,.9,-.52)}],guitar:[`Guitar`,(e,t)=>{e.add(Z(.17,12,8),e.M(t,{roughness:.3}),e.g,-.06,1,-.24).scale.set(1,1.2,.3),e.add(np(.05,.52,.03),e.M(Kf),e.g,.12,1.36,-.24).rotation.z=-.55}],balloon:[`Balloon`,(e,t)=>{e.add(ep(.004,.004,.95,4),e.M(0xffffff),e.g,.42,1.95,-.05),e.add(Z(.18,14,10),e.M(t,{roughness:.25,emissive:t,emissiveIntensity:.15}),e.g,.42,2.58,-.05).scale.y=1.2}],shell:[`Turtle Shell`,(e,t)=>{e.add(Z(.26,14,10),e.M(t),e.g,0,1.12,-.2).scale.set(1,1.15,.5),e.add(Z(.2,6,4),e.accent,e.g,0,1.12,-.27).scale.set(1,1.15,.3)}],fin:[`Shark Fin`,(e,t)=>{let n=e.add(tp(.13,.34,3),e.M(t),e.g,0,1.24,-.28);n.scale.x=.25,n.rotation.x=-.5}],crystals:[`Ice Crystals`,(e,t)=>{let n=e.M(t,{roughness:.1,emissive:t,emissiveIntensity:.35,transparent:!0,opacity:.85});for(let t=-2;t<=2;t++)e.add(tp(.05,.34-Math.abs(t)*.06,5),n,e.g,t*.11,1.42-Math.abs(t)*.07,-.22).rotation.set(-.6,0,-t*.3)}],dinotail:[`Dino Tail`,(e,t)=>{e.add(tp(.11,.55,8),e.M(t),e.g,0,.72,-.4).rotation.x=-1.95;for(let t of[0,1,2])e.add(tp(.04,.1,4),e.accent,e.g,0,.86-t*.07,-.3-t*.14).rotation.x=-.5}]},neck:{none:[`Nothing`],scarf:[`Scarf`,(e,t)=>{e.add(ip(.16,.05),e.M(t),e.g,0,1.46,0).rotation.x=ap,e.add(np(.08,.22,.03),e.M(t),e.g,.09,1.34,.16)}],tie:[`Tie`,(e,t)=>{e.add(np(.045,.27,.02),e.M(t),e.g,0,1.26,.163),e.add(np(.06,.05,.025),e.M(t),e.g,0,1.41,.155)}],bowtie:[`Bow Tie`,(e,t)=>{for(let n of[-1,1])e.add(tp(.045,.09,4),e.M(t),e.g,n*.05,1.42,.15).rotation.z=n*ap;e.add(Z(.022,6,6),e.M(t),e.g,0,1.42,.155)}],medal:[`Medal`,(e,t)=>{op(e,e.M(t),e.g,1.44,.15,.13,.012).rotation.x=ap+.35,e.add(ep(.055,.055,.015,14),e.shiny(Wf),e.g,0,1.27,.17).rotation.x=ap}],necklace:[`Necklace`,(e,t)=>{op(e,e.shiny(Wf),e.g,1.43,.16,.14,.01).rotation.x=ap+.3,e.add(Z(.032,8,6),e.M(t,{roughness:.15}),e.g,0,1.37,.16)}],bandana:[`Bandana`,(e,t)=>{op(e,e.M(t),e.g,1.46,.15,.13,.03),e.add(tp(.13,.17,3),e.M(t),e.g,0,1.36,.13).rotation.set(Math.PI,.52,0)}],lei:[`Flower Garland`,(e,t)=>{for(let n=0;n<12;n++){let r=n*.5236;e.add(Z(.04,6,6),e.M([t,0xffffff,0xffeb3b][n%3]),e.g,Math.cos(r)*.19,1.43-Math.sin(r)*.035,Math.sin(r)*.15)}}],bell:[`Bell Collar`,(e,t)=>{op(e,e.M(t),e.g,1.46,.15,.13,.025),e.add(Z(.04,8,6),e.shiny(Wf),e.g,0,1.4,.15)}]}},Sp=new Set([`helmet`,`viking`,`robot`,`hood`,`bear`,`monkey`,`dino`,`shark`,`frog`,`unicorn`]),Cp=[[`head`,`Hats`,`headC`],[`hair`,`Hair`,`hair`],[`face`,`Face`,`faceC`],[`top`,`Tops`,`top`],[`bottom`,`Bottoms`,`bottom`],[`shoes`,`Shoes`,`shoes`],[`back`,`Back`,`backC`],[`neck`,`Neck`,`neckC`]].map(([e,t,n])=>[e,t,n,Object.entries(xp[e]).map(([e,t])=>[e,t[0]])]),wp=Cp.reduce((e,t)=>e+t[3].length*Jf.length,0);function Tp(e){let t=Xf(e),n=new fn,r=e.armor||[],i=(e,t)=>new ca({color:e,roughness:.8,...t}),a=e=>i(e,{roughness:.35,metalness:.6}),o=(e,t)=>i(e,{emissive:e,emissiveIntensity:t}),s=i(e.tone),c=t.top===`armor`?a(e.top):i(e.top),l=t.bottom===`armor`?a(e.bottom):i(e.bottom),u=i(e.shoes),d=i(e.hair),f=i(e.accent),p=(e,t,n,r,i,a)=>{let o=new ai(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o},m=(e,t,r,i,a)=>{let o=new fn;return o.position.set(e,t,0),p(new Vi(i,r-2*i,4,10),a,o,0,-r/2,0),n.add(o),o},h=t.bottom===`shorts`||t.bottom===`skirt`?s:l,g=t.top===`tank`?s:t.top===`jersey`?f:c,_=m(-.12,.8,.8,.11,h),v=m(.12,.8,.8,.11,h);p(new Vi(.2,.3,6,14),c,n,0,1.12,0).scale.set(1.25,1,.8);let y=m(-.34,1.4,.66,.085,g),b=m(.34,1.4,.66,.085,g);for(let e of[y,b])p(Z(.09,10,8),s,e,0,-.62,0);let x=new fn;x.position.set(0,1.62,0),n.add(x),p(Z(.21,18,14),s,x,0,0,0).scale.set(1,1.08,1);let S=i(e.eyes??1776418,e.glow?{emissive:e.glow,emissiveIntensity:2}:{});e.glow&&(S.userData.em=e.glow);for(let e of[-1,1])p(Z(.03,8,6),S,x,e*.075,.02,.19);let C={s:e,g:n,head:x,armL:y,armR:b,legL:_,legR:v,add:p,M:i,shiny:a,glow:o,tone:s,top:c,bot:l,shoe:u,hair:d,accent:f};r[0]==null&&!Sp.has(t.head)&&xp.hair[t.hair]?.[1]?.(C);for(let[n,,i]of Cp)n!==`hair`&&(n!==`head`||r[0]==null)&&xp[n][t[n]]?.[1]?.(C,i.endsWith(`C`)?t[i]??e.accent:e[i]);if(r[0]!=null&&(lp(C,r[0]),p(np(.05,.16,.03),a(r[0]),x,0,.02,.215)),r[1]!=null){p(new Vi(.205,.3,6,14),a(r[1]),n,0,1.13,0).scale.set(1.3,1,.9);for(let e of[-1,1])p(Z(.115,10,8),a(r[1]),n,e*.34,1.41,0)}return r[2]!=null&&(op(C,a(r[2]),n,.86,.25,.17,.04),hp(C,e=>p(ep(.123,.118,.4),a(r[2]),e,0,-.24,0))),r[3]!=null&&hp(C,e=>{p(Z(.13,10,8),a(r[3]),e,0,-.73,.03).scale.set(1,.72,1.5),p(ep(.126,.121,.26),a(r[3]),e,0,-.6,0)}),{g:n,head:x,armL:y,armR:b,legL:_,legR:v}}function Ep(e){e.g.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.dispose())})}var Dp,Op,kp,Ap=.5;function jp(e){Ap=e,Op&&(Op.gain.value=e)}function Mp(){if(!Dp){Dp=new(window.AudioContext||window.webkitAudioContext),Op=Dp.createGain(),Op.gain.value=Ap,Op.connect(Dp.destination),kp=Dp.createBuffer(1,Dp.sampleRate,Dp.sampleRate);let e=kp.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}return Dp.state===`suspended`&&Dp.resume(),Dp}function Np(e,t,n,r,i=`bandpass`){let a=Mp(),o=a.createBufferSource(),s=a.createBiquadFilter(),c=a.createGain(),l=a.currentTime;o.buffer=kp,o.loop=!0,s.type=i,s.frequency.value=t,s.Q.value=n,c.gain.setValueAtTime(r,l),c.gain.exponentialRampToValueAtTime(.001,l+e),o.connect(s).connect(c).connect(Op),o.start(l,Math.random()*.5),o.stop(l+e)}function Pp(e,t,n,r,i=`sine`){let a=Mp(),o=a.createOscillator(),s=a.createGain(),c=a.currentTime;o.type=i,o.frequency.setValueAtTime(e,c),o.frequency.exponentialRampToValueAtTime(t,c+n),s.gain.setValueAtTime(r,c),s.gain.exponentialRampToValueAtTime(.001,c+n),o.connect(s).connect(Op),o.start(c),o.stop(c+n)}function Fp(e){try{e===`dig`?Np(.12,700+Math.random()*300,1.2,.5):e===`place`?(Np(.08,320,1,.6),Pp(180,120,.07,.2)):e===`step`?Np(.06,250+Math.random()*100,.8,.1):e===`pop`?Pp(500,900,.09,.2):e===`hurt`?Pp(220,90,.22,.35,`sawtooth`):e===`hit`?Np(.1,1200,.7,.4):e===`eat`?Np(.15,500,3,.4):e===`boom`?(Np(1.1,120,.5,1.6,`lowpass`),Pp(90,30,.8,.7)):e===`click`&&Pp(700,700,.03,.1)}catch{}}var{SOLID:Ip,SHAPE:Lp,PASS:Rp,CLIMB:zp}=Rl,Bp=e=>Lp[e]===2||Lp[e]===3&&!Ip[e]&&!W[e].free;function Vp(e,t,n,r,i,a){let o=Math.floor(t-i),s=Math.floor(t+i),c=Math.floor(n-.5),l=Math.floor(n+a),u=Math.floor(r-i),d=Math.floor(r+i);for(let f=c;f<=l;f++)for(let c=u;c<=d;c++)for(let l=o;l<=s;l++){let o=e.get(l,f,c),s=Ip[o];if(s===1){if(f+1>n)return!0}else if(s===2){for(let s of e.boxesAt(l,f,c,o,!0))if(t+i>l+s[0]&&t-i<l+s[3]&&n+a>f+s[1]&&n<f+s[4]&&r+i>c+s[2]&&r-i<c+s[5])return!0}}return!1}function Hp(e,t,n,r){let i=t.pos,a=i[n];if(i[n]=a+r,!Vp(e,i.x,i.y,i.z,t.hw,t.h))return!1;let o=0,s=1;for(let c=0;c<6;c++){let c=(o+s)/2;i[n]=a+r*c,Vp(e,i.x,i.y,i.z,t.hw,t.h)?s=c:o=c}return i[n]=a+r*o,!0}function Up(e,t,n,r){let i=t.pos,a=i.y,o=i[n];return i.y=a+.6,i[n]=o+r,Vp(e,i.x,i.y,i.z,t.hw,t.h)?(i.y=a,i[n]=o,!1):(Hp(e,t,`y`,-.6),!0)}function Wp(e,t,n,r,i){let a=Math.max(1,Math.ceil(Math.max(Math.abs(n),Math.abs(r),Math.abs(i))/.4)),o=t.pos,s=t.onGround;if(Vp(e,o.x,o.y,o.z,t.hw,t.h))return o.x+=n,o.z+=i,r>0?o.y+=r:t.vel.y=0,t.onGround=!0,!1;n/=a,r/=a,i/=a;let c=!1;t.onGround=!1;for(let o=0;o<a;o++)n&&Hp(e,t,`x`,n)&&!(s&&Up(e,t,`x`,n))&&(t.vel.x=0,n=0,c=!0),i&&Hp(e,t,`z`,i)&&!(s&&Up(e,t,`z`,i))&&(t.vel.z=0,i=0,c=!0),r&&Hp(e,t,`y`,r)&&(r<0&&(t.onGround=!0),t.vel.y=0,r=0);return c}var Gp=class{constructor(e){this.g=e,this.scene=new xn,this.cam=new Wa(55,1,.01,10),this.hemi=new Ma(0xffffff,0x99a0b0,1.3),this.scene.add(this.hemi);let t=this.dir=new qa(0xffffff,2.2);t.position.set(-1,2,1.5),this.scene.add(t),this.pivot=new fn,this.scene.add(this.pivot),this.id=-1,this.swing=0,this.mesh=null}set(e){if(e!==this.id&&(this.id=e,this.mesh&&=(this.pivot.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.map&&(this.mesh.material.map.dispose(),this.mesh.material.dispose()),null),e)){if(e<1e3)this.mesh=new ai(Pf(e),this.g.mats[Rp[e]]),this.mesh.scale.setScalar(.4),this.mesh.rotation.set(.15,.7,0);else{let t=new Ii(this.g.icons.big(e));t.colorSpace=ze,this.mesh=new ai(new Yi(.38,.38),new qr({map:t,transparent:!0,alphaTest:.3,side:2})),this.mesh.rotation.set(0,-.9,.1),this.mesh.position.set(-.05,.1,0)}this.pivot.add(this.mesh)}}update(e,t,n,r=1){this.hemi.intensity=1.3*r,this.dir.intensity=2.2*r,this.mesh&&this.mesh.material.isMeshBasicMaterial&&this.mesh.material.color.setScalar(.25+.75*r),this.swing=Math.max(0,this.swing-e*4.5);let i=Math.sin(this.swing*Math.PI);this.pivot.position.set(.52-i*.16,-.44-i*.1+n,-1-i*.12),this.pivot.rotation.set(-i*.9,0,0),this.cam.aspect!==t&&(this.cam.aspect=t,this.cam.updateProjectionMatrix())}dispose(){this.set(0)}},Kp=new B,qp=new B,Jp=class{constructor(e,t){this.g=e,this.pos=new B,this.vel=new B,this.yaw=0,this.pitch=0,this.hw=.3,this.h=1.8,this.onGround=!1,this.fly=!1,this.mode=`creative`,this.health=20,this.food=20,this.inv=Array(36).fill(null),this.armor=[null,null,null,null],this.sel=0,this.third=0,this.air=0,this.dj=!1,this.cool=0,this.rCool=0,this.bT=0,this.bKey=``,this.lPrev=!1,this.hitMob=!1,this.stepD=0,this.phase=0,this.lastSpace=0,this.tick=0,this.inWater=!1,this.headWater=!1,this.target=null,t&&(this.pos.fromArray(t.pos),this.yaw=t.yaw,this.pitch=t.pitch,this.sel=t.sel,this.mode=t.mode,this.fly=t.fly,this.health=t.health,this.food=t.food,this.inv=t.inv.map(e=>e&&Nl[e.id]?{id:e.id,n:e.n}:null),t.armor&&(this.armor=t.armor.map(e=>e&&Nl[e.id]?.armor?{id:e.id,n:1}:null))),this.hl=new Di(new Ji(new Bi(1.004,1.004,1.004)),new hi({color:0,transparent:!0,opacity:.7})),this.crack=new ai(new Bi(1.008,1.008,1.008),new qr({color:0,transparent:!0,opacity:0,depthWrite:!1})),this.hl.visible=this.crack.visible=!1,e.scene.add(this.hl,this.crack),this.hand=new Gp(e),this.setSkin(e.skin())}setSkin(e){this.avatar&&(this.g.scene.remove(this.avatar.g),Ep(this.avatar)),this.avatar=Tp(this.outfit(e)),this.avatar.g.visible=!1,this.g.scene.add(this.avatar.g)}dispose(){this.g.scene.remove(this.hl,this.crack,this.avatar.g),this.hand.dispose()}outfit(e=this.g.skin()){return{...e,armor:this.armor.map(e=>e?Nl[e.id].armor.hex:null)}}equip(e){let t=Nl[e.id].armor.slot,n=this.armor[t];return this.armor[t]={id:e.id,n:1},this.armorChanged(),n}armorChanged(){this.setSkin(this.g.skin())}defence(){let e=0;for(let t of this.armor)t&&(e+=Nl[t.id].armor.def);return e}starter(){(this.mode===`creative`?[`grass`,`cobble`,`oak_planks`,`oak_log`,`glass_white`,`torch`,`sunstone`,`emerald_block`,`emerald_pickaxe`]:[`emerald_pickaxe`,`emerald_sword`,`emerald_axe`,`emerald_shovel`,[`torch`,64],[`bread`,32],[`emerald`,64],[`oak_planks`,64],`workbench`]).forEach((e,t)=>{let[n,r]=Array.isArray(e)?e:[e,Nl[K[e]].tool?1:64];this.inv[t]={id:K[n],n:r}}),this.fly=!1}held(){return this.inv[this.sel]}matches(e,t){return e&&(typeof t==`string`?Nl[e.id].tags.includes(t):e.id===t)}count(e){let t=0;for(let n of this.inv)this.matches(n,e)&&(t+=n.n);return t}take(e,t){for(let n=0;n<36&&t>0;n++){let r=this.inv[n];if(!this.matches(r,e))continue;let i=Math.min(t,r.n);r.n-=i,t-=i,r.n||(this.inv[n]=null)}}give(e,t=1){let n=Nl[e].stack||64;for(let r of this.inv)if(r&&r.id===e&&r.n<n){let e=Math.min(t,n-r.n);if(r.n+=e,t-=e,!t)break}for(let r=0;r<36&&t>0;r++)if(!this.inv[r]){let i=Math.min(t,n);this.inv[r]={id:e,n:i},t-=i}return this.g.ui.hotbar(),t}select(e){this.sel=(e+9)%9,this.g.ui.hotbar(!0)}scroll(e){this.select(this.sel+e)}look(e,t){let n=.0022*this.g.settings.sens;this.yaw-=e*n,this.pitch=Math.max(-1.55,Math.min(1.55,this.pitch-t*n))}key(e){if(e.startsWith(`Digit`)){let t=+e[5];t>=1&&t<=9&&this.select(t-1)}else if(e===`KeyV`)this.third=(this.third+1)%3;else if(e===`KeyF`&&this.canFly())this.fly=!this.fly,this.vel.y=0;else if(e===`Space`){let e=performance.now(),t=this.g.ad;this.canFly()&&e-this.lastSpace<280?(this.fly=!this.fly,this.vel.y=0):!t.double||this.onGround||this.fly||this.inWater||this.dj||zp[this.g.world.get(Math.floor(this.pos.x),Math.floor(this.pos.y+.2),Math.floor(this.pos.z))]||(this.vel.y=t.moon?9.2:8.9,this.dj=!0,Fp(`pop`)),this.lastSpace=e}}canFly(){return this.mode===`creative`||!!this.g.ad.wings}pickBlock(){let e=this.target;if(!e)return;let t=W[e.id].base;if(W[t].hidden)return;let n=this.inv.findIndex((e,n)=>n<9&&e&&e.id===t);n>=0?this.select(n):this.mode===`creative`&&(this.inv[this.sel]={id:t,n:64},this.g.ui.hotbar(!0))}eye(){return qp.set(this.pos.x,this.pos.y+1.62,this.pos.z)}forward(){let e=Math.cos(this.pitch);return Kp.set(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e)}hurt(e){if(!(this.mode===`creative`||e<=0)&&(e=Math.max(1,Math.round(e*(1-Math.min(.8,this.defence()*.075))*(this.g.ad.tough?.5:1))),this.health-=e,Fp(`hurt`),this.g.ui.flash(),this.health<=0)){if(this.health=20,this.food=20,this.vel.set(0,0,0),this.g.ui.toast(`You fainted — back at your spawn point. Your things are safe.`),this.g.world.dim){this.g.travel(0,!0);return}let[e,,t]=this.g.meta.spawn;this.pos.set(e,this.g.world.topY(Math.floor(e),Math.floor(t))+1.01,t)}}update(e){let t=this.g,n=t.world,r=t.input.keys,i=t.ad,a=this.mode===`creative`,o=this.vel,s=this.pos,c=Math.floor(s.x),l=Math.floor(s.z),u=n.chunk(c>>4,l>>4);if(!u||!u.lit)return;let d=t.input.ax,f=(r.KeyW||r.ArrowUp?1:0)-(r.KeyS||r.ArrowDown?1:0)-d.y,p=(r.KeyD||r.ArrowRight?1:0)-(r.KeyA||r.ArrowLeft?1:0)+d.x,m=Math.sin(this.yaw),h=Math.cos(this.yaw),g=-m*f+h*p,_=-h*f-m*p,v=Math.hypot(g,_);v>1&&(g/=v,_/=v);let y=i.speed?1.6:1,b=i.moon?13:30,x=i.moon?9.2:8.9;this.canFly()||(this.fly=!1);let S=r.ControlLeft||r.KeyR,C=r.ShiftLeft||r.ShiftRight,w=r.Space,T=W[n.get(c,Math.floor(s.y+.2),l)],E=W[n.get(c,Math.floor(s.y+1.62),l)];this.inWater=!!T.liquid,this.headWater=E.fam===`water`;let D=zp[n.get(c,Math.floor(s.y),l)]||zp[n.get(c,Math.floor(s.y+1),l)],O=!this.fly&&(D||zp[n.get(c,Math.floor(s.y-.12),l)]);if(this.fly){let t=(S?26:11)*y,n=1-Math.exp(-10*e);o.x+=(g*t-o.x)*n,o.z+=(_*t-o.z)*n,o.y+=((!!w-+!!C)*t*.7-o.y)*n}else if(this.inWater){let t=1-Math.exp(-6*e),n=i.swim?2.5:1;o.x+=(g*3.2*y*y*n-o.x)*t,o.z+=(_*3.2*y*y*n-o.z)*t,o.y=Math.max(-3.5*n,Math.min(3.8*n,o.y-9*e+(w?24*n*e:0)))}else if(O){let t=1-Math.exp(-12*e),n=(C?1.2:3)*y;o.x+=(g*n-o.x)*t,o.z+=(_*n-o.z)*t,o.y=w||this.wall&&v>0?D?3.6:0:C||this.onGround?0:Math.max(-2.4,o.y-b*e)}else{let t=(C?1.6:S?7:4.6)*y,n=1-Math.exp(-(this.onGround?14:3)*e);o.x+=(g*t-o.x)*n,o.z+=(_*t-o.z)*n,o.y=Math.max(-55,o.y-b*e),w&&this.onGround?o.y=x:w&&i.jet&&this.air>.3&&o.y<9&&(o.y+=(b+26)*e)}let k=o.y,A=this.onGround,ee=s.x,j=s.z;(this.wall=Wp(n,this,o.x*e,o.y*e,o.z*e))&&this.onGround&&v>0&&!this.fly&&!C&&!O&&t.settings.autoJump&&!Vp(n,s.x+g*.5,s.y+1.05,s.z+_*.5,this.hw,this.h)&&(o.y=8.9);let te=i.bouncy&&!A&&this.onGround&&k<-5&&!C&&W[n.get(Math.floor(s.x),Math.floor(s.y-.1),Math.floor(s.z))].name.startsWith(`wool_`);if(!A&&this.onGround&&k<-15&&!this.inWater&&!this.noFall&&!i.feather&&!i.jet&&!te&&this.hurt(Math.floor((-k-13)*.9)),te&&(o.y=Math.min(17,-k*.85),this.onGround=!1,Fp(`pop`)),this.onGround||this.inWater||this.fly||O?(this.air=0,this.dj=!1):this.air+=e,(this.onGround||this.inWater)&&(this.noFall=!1),s.y<-30){if(n.dim===2){t.travel(0,!1,!0);return}s.y=133,o.y=0}let M=Math.hypot(s.x-ee,s.z-j);this.phase+=M*2.4,this.onGround&&!this.fly&&(this.stepD+=M,this.stepD>2.3&&(this.stepD=0,Fp(`step`))),a||(this.food=i.full?20:Math.max(0,this.food-e*(S&&v?.035:.012)),(this.tick+=e)>=1&&(this.tick=0,T.name===`lava`?this.hurt(4):this.food<=0?this.hurt(1):(this.food>14||i.heal)&&this.health<20&&(this.health=Math.min(20,this.health+(i.heal?4:1)))));let ne=t.input.mouse,N=this.eye(),re=this.forward(),ie=this.target=n.raycast(N,re,i.reach?14:a?7:5),ae=this.held(),oe=ae?Nl[ae.id]:null;if(this.cool-=e,ne.l){if(!this.lPrev){let e=t.mobs.pick(N,re,ie?Math.min(ie.t,4.5):4.5);this.hitMob=!!e,e&&(t.mobs.hurt(e,oe?.tool?.dmg??1,s.x,s.z),this.hand.swing=1,Fp(`hit`))}if(!this.hitMob&&ie&&this.cool<=0){let t=W[ie.id];if(a)this.dig(ie,!1,oe),this.cool=.22;else if(t.hard>=0){let n=ie.x+`,`+ie.y+`,`+ie.z;n!==this.bKey&&(this.bKey=n,this.bT=0);let r=oe?.tool;this.bT+=i.instant?1:e*(r&&r.type===t.tool?r.speed:1)/Math.max(.05,t.hard),this.hand.swing<.3&&(this.hand.swing=1),this.bT>=1&&(this.dig(ie,!0,oe),this.bT=0,this.bKey=``,this.cool=i.instant?.2:.08)}}}else this.bT=0,this.bKey=``;this.lPrev=ne.l,ne.r?(this.rCool-=e)<=0&&(this.rCool=.23,this.use(ie,ae,oe,C,N,re)):this.rCool=0;let se=this.target;if(this.hl.visible=this.crack.visible=!!se,se){let e=W[se.id].bounds;e?(this.hl.position.set(se.x+(e[0]+e[3])/2,se.y+(e[1]+e[4])/2,se.z+(e[2]+e[5])/2),this.hl.scale.set(e[3]-e[0]+.01,e[4]-e[1]+.01,e[5]-e[2]+.01)):(this.hl.position.set(se.x+.5,se.y+.5,se.z+.5),this.hl.scale.setScalar(1)),this.crack.position.copy(this.hl.position),this.crack.scale.copy(this.hl.scale),this.crack.material.opacity=this.bT*.55}this.hand.set(ae?ae.id:0)}dig(e,t,n){let r=this.g,i=r.world,a=r.ad,o=W[e.id],s=n?.tool?.type;this.breakBlock(e,t);let c=(e,n,r,a)=>{let o=i.get(e,n,r),s=W[o];return o&&s.hard>=0&&!s.liquid&&!s.use&&a(s)?(this.breakBlock({x:e,y:n,z:r,id:o},t),!0):!1};if(a.miner&&o.tool&&o.tool===s&&(s===`pick`||s===`shovel`))for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){if(!t&&!n)continue;let[r,i,a]=e.nx?[0,t,n]:e.ny?[t,0,n]:[t,n,0];c(e.x+r,e.y+i,e.z+a,e=>e.tool===s)}if(a.timber&&o.tags.includes(`#log`)){let t=[[e.x,e.y,e.z]],n=0;for(;t.length&&n<80;){let[e,r,i]=t.pop();for(let a=0;a<=1;a++)for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++)c(e+s,r+a,i+o,e=>e.tags.includes(`#log`))&&(n++,t.push([e+s,r+a,i+o]))}}}breakBlock(e,t){let n=this.g,r=n.world,i=W[e.id],a=Math.random();if(r.set(e.x,e.y,e.z,0),i.door){let t=e.y+(i.door.half?-1:1);W[r.get(e.x,t,e.z)].door&&r.set(e.x,t,e.z,0)}if(i.use===`chest`)for(let t of n.chestTake(e.x,e.y,e.z))t&&this.give(t.id,t.n);if(t){let e=i.dropId,t=1;if(i.name.endsWith(`_leaves`))e=a<.1?K.apple:a<.2?K.stick:a<.25?K.berries:a<.35?K[i.name.replace(`_leaves`,`_sapling`)]:0;else if(i.crop){let n=i.crop.s===3;i.crop.t===`wheat`?(n&&this.give(K.wheat,1),e=K.wheat_seeds,t=n?1+(a*3|0):1):(e=K[i.crop.t],t=n?2+(a*3|0):1)}else i.name===`tallgrass`?e=a<.2?K.wheat_seeds:0:i.name===`fern`?e=a<.15?K.carrot:a<.3?K.potato:i.id:i.name.endsWith(`_ore`)&&(n.ad.smelt&&K[i.name.replace(`_ore`,`_ingot`)]&&(e=K[i.name.replace(`_ore`,`_ingot`)]),n.ad.lucky&&(t=3));e&&this.give(e,t)}let o=r.get(e.x,e.y+1,e.z),s=W[o];o&&(Bp(o)||s.door&&!s.door.half)&&this.breakBlock({x:e.x,y:e.y+1,z:e.z,id:o},t),Fp(`dig`),this.hand.swing=1,this.target=null}spend(e){this.mode!==`creative`&&--e.n<=0&&(this.inv[this.sel]=null),this.g.ui.hotbar()}use(e,t,n,r,i,a){let o=this.g,s=o.world,c=this.mode===`creative`,l=o.mobs.pick(i,a,e?Math.min(e.t,4):4);if(l){let e=o.mobs.interact(l,n);if(e){e===2&&this.spend(t),this.hand.swing=1;return}}if(e&&!r){let t=W[e.id],n=t.use;if(n===`boom`)return o.boom(e.x,e.y,e.z,2.2);if(n===`door`)return t.locked?o.ui.toast(`A Steel Door only opens with power: try a lever, button or pressure plate.`):(Fp(`click`),o.sim.toggleDoor(e.x,e.y,e.z));if(n===`lever`)return Fp(`click`),s.set(e.x,e.y,e.z,t.on?K.lever:K.lever_on);if(n===`button`)return Fp(`click`),s.set(e.x,e.y,e.z,K.button_on);if(n===`chest`)return o.ui.openChest(e.x,e.y,e.z);if(n===`gate`)return o.useGate(t.gate);if(n===`fgate`)return Fp(`click`),s.set(e.x,e.y,e.z,t.base+(e.id-t.base^1));if(n===`trap`){let n=e.id-t.base,r=Math.abs(a.x)>Math.abs(a.z)?+(a.x>0):a.z>0?3:2;return Fp(`click`),s.set(e.x,e.y,e.z,t.base+(n%5?n-n%5:n+1+r))}if(n)return o.ui.openInv(n)}if(!t)return;if(n.armor){let e=this.equip(t);this.inv[this.sel]=e,Fp(`pop`),o.ui.hotbar();return}if(n.name===`bucket`){let e=s.raycast(i,a,5,!0);if(!e||!W[e.id].liquid)return;s.set(e.x,e.y,e.z,0),c||(this.spend(t),this.give(W[e.id].fam===`water`?K.water_bucket:K.lava_bucket,1)),Fp(`pop`),this.hand.swing=1;return}if(n.tool?.type===`hoe`&&e&&(e.id===G.grass||e.id===G.dirt||e.id===G.drygrass)){let t=s.get(e.x,e.y+1,e.z);if(t&&Lp[t]!==2)return;t&&s.set(e.x,e.y+1,e.z,0),s.set(e.x,e.y,e.z,G.farmland),Fp(`dig`),this.hand.swing=1;return}if(n.plant&&e&&e.id===G.farmland&&!s.get(e.x,e.y+1,e.z)){s.set(e.x,e.y+1,e.z,mu[n.plant][0]),this.spend(t),Fp(`place`),this.hand.swing=1;return}if(n.food){if(c||this.food>=20)return;this.food=Math.min(20,this.food+n.food),n.name===`golden_apple`&&(this.health=20),this.spend(t),Fp(`eat`),this.hand.swing=1;return}if(!e||!(n.block||n.pour))return;let u=n.pour?G[n.pour]:t.id,d=W[u],f=Lp[e.id]===2,p=W[e.id],m=f?e.x:e.x+e.nx,h=f?e.y:e.y+e.ny,g=f?e.z:e.z+e.nz,_=-1;if(d.ext!==void 0&&p.ext!==void 0&&d.place===p.place){let t=d.ext||(a.y<-.35?-1:1);m=e.x,h=e.y,g=e.z,_=p.side??-1;for(let e=0;e<64&&zp[s.get(m,h,g)];e++)h+=t}if(h<1||h>=128)return;let v=s.get(m,h,g);if(v&&!W[v].liquid&&Lp[v]!==2)return;let y=this.pos;if(Ip[u]&&m+1>y.x-this.hw&&m<y.x+this.hw&&h+1>y.y&&h<y.y+this.h&&g+1>y.z-this.hw&&g<y.z+this.hw)return;let b=Ip[s.get(m,h-1,g)];if(Bp(u)&&(Lp[u]===2?!b:b!==1))return;let x=Math.abs(a.x)>Math.abs(a.z)?a.x>0?0:1:a.z>0?2:3;if(d.place===`slab`){let t=i.y+a.y*e.t;(e.ny<0||e.ny===0&&t-Math.floor(t)>.5)&&u++}else if(d.place===`stairs`)u+=x;else if(d.place===`wall`)u+=_>=0?_:e.nx>0?0:e.nx<0?1:e.nz>0?2:e.nz<0?3:x^1;else if(d.place===`gate`)u+=x<2?2:0;else if(d.place===`trap`){let t=i.y+a.y*e.t;(e.ny<0||e.ny===0&&t-Math.floor(t)>.5)&&(u+=5)}else if(d.place===`door`){let e=s.get(m,h+1,g);if(!b||e&&Lp[e]!==2||h+1>=128)return;u=fu[d.name][0][0][x],s.set(m,h+1,g,fu[d.name][1][0][x])}s.set(m,h,g,u),d.use===`chest`&&o.chest(m,h,g,!0),n.pour?(c||(this.inv[this.sel]={id:K.bucket,n:1}),o.ui.hotbar()):this.spend(t),Fp(`place`),this.hand.swing=1}updateCamera(e){let t=this.g.camera,n=this.eye(),r=this.avatar;if(!this.third)t.position.copy(n),t.rotation.set(this.pitch,this.yaw,0,`YXZ`);else{let e=this.forward(),r=this.third===1?-1:1;Kp.multiplyScalar(r);let i=this.g.world.raycast(n,Kp,4.6),a=i?Math.max(.4,i.t-.3):4.6;t.position.copy(n).addScaledVector(e,a),r<0?t.rotation.set(this.pitch,this.yaw,0,`YXZ`):t.rotation.set(-this.pitch,this.yaw+Math.PI,0,`YXZ`)}if(r.g.visible=this.third>0,r.g.visible){r.g.position.copy(this.pos),r.g.rotation.y=this.yaw+Math.PI;let e=Math.sin(this.phase)*Math.min(1,Math.hypot(this.vel.x,this.vel.z)/3)*.8,t=Math.sin(this.hand.swing*Math.PI);r.legL.rotation.x=e,r.legR.rotation.x=-e,r.armL.rotation.x=-e,r.armR.rotation.x=e-t*1.4,r.head.rotation.x=-this.pitch*.6}let i=this.onGround&&!this.fly?Math.sin(this.phase)*.012*Math.min(1,Math.hypot(this.vel.x,this.vel.z)/3):0,a=this.g.world.lightAt(Math.floor(n.x),Math.max(0,Math.min(127,Math.floor(n.y))),Math.floor(n.z));this.hand.update(e,t.aspect,i,Math.max(.1,(a>>4)/15*(.12+.88*this.g.sky.day),(a&15)/15))}},Yp=(e,t)=>new ca({color:e,roughness:.85,...t}),Q=(e,t,n,r,i,a)=>{let o=new ai(e,t);return o.position.set(r,i,a),o.castShadow=!0,n.add(o),o},Xp=(e,t=12,n=10)=>new Xi(e,t,n),Zp=(e,t)=>new Ui(e,t,8);function Qp(e){let t=new fn,n=Yp(e.color),r=e.legL+e.r,i=e.len/2,a=Q(new Vi(e.r,Math.max(.01,e.len-2*e.r),6,14),n,t,0,r,0);a.rotation.x=Math.PI/2;let o=new fn;o.position.set(0,r+(e.hy??e.r*.5),i+e.hr*.45),t.add(o),Q(Xp(e.hr,14,10),Yp(e.hc??e.color),o,0,0,0).scale.set(.9,.9,1.2);let s=Yp(1118484,{roughness:.3});for(let t of[-1,1])Q(Xp(e.hr*.13,6,6),s,o,t*e.hr*.5,e.hr*.25,e.hr*.95);let c=[],l=Yp(e.lc??e.color),u=e.two?[0]:[i-e.r*.7,-(i-e.r*.7)];for(let n of u)for(let r of[-1,1]){let i=new fn;i.position.set(r*e.r*.55,e.legL+.02,n),Q(new Vi(e.legR,Math.max(.01,e.legL-2*e.legR),3,8),l,i,0,-e.legL/2,0),t.add(i),c.push(i)}return e.extra?.(t,o,r,i,n),{g:t,legs:c}}var $p=(e,t,n,r,i,a)=>({tone:e,hair:t,top:n,bottom:r,accent:i,shoes:3811868,w:{head:`none`,hair:`short`,face:`none`,top:`tee`,bottom:`pants`,shoes:`boots`,back:`none`,neck:`none`,headC:i,faceC:i,backC:i,neckC:i,...a}}),em=[$p(0xe9b98f,8014370,0xd9b98a,4020874,0xc8a24a,{head:`hat`,top:`overalls`}),$p(0xb07a4e,1710622,4869720,2763828,0xff7043,{top:`vest`,face:`beard`,faceC:1710622}),$p(0xf6d3b3,0xd8d8dc,0x9a9da6,5918792,0xf2f4f8,{head:`cap`,face:`moustache`,faceC:0xd8d8dc}),$p(0xd29a6c,0xc8482a,8280002,2763828,5099745,{face:`goggles`,top:`coat`,hair:`spiky`}),$p(9067062,2759698,4431943,5916208,0xf6c83a,{head:`cowboy`,back:`pack`,top:`jacket`})],tm=[[[[[`wheat`,12]],`emerald`,1],[[[`carrot`,10]],`emerald`,1],[[[`potato`,10]],`emerald`,1],[[[`emerald`,1]],`bread`,6],[[[`emerald`,1]],`wheat_seeds`,12],[[[`emerald`,2]],`oak_sapling`,4],[[[`emerald`,3]],`iron_hoe`,1],[[[`emerald`,2]],`hay`,4]],[[[[`coal`,12]],`emerald`,1],[[[`iron_ingot`,4]],`emerald`,1],[[[`emerald`,3]],`iron_pickaxe`,1],[[[`emerald`,3]],`iron_sword`,1],[[[`emerald`,8]],`diamond_pickaxe`,1],[[[`emerald`,2]],`bucket`,1],[[[`emerald`,4]],`steel_door`,1]],[[[[`cobble`,32]],`emerald`,1],[[[`emerald`,1]],`stone_bricks`,24],[[[`emerald`,1]],`marble_polished`,16],[[[`emerald`,1]],`glass_white`,12],[[[`emerald`,1]],`bricks`,16],[[[`emerald`,2]],`stone_bricks_stairs`,16],[[[`emerald`,1]],`stone_bricks_slab`,16]],[[[[`copper_ingot`,6]],`emerald`,1],[[[`emerald`,1]],`wire`,24],[[[`emerald`,1]],`lever`,4],[[[`emerald`,1]],`button`,4],[[[`emerald`,1]],`plate`,4],[[[`emerald`,2]],`signal_lamp`,4],[[[`emerald`,2]],`battery`,2],[[[`emerald`,3]],`boom`,4]],[[[[`emerald`,6]],`gateway_ember`,1],[[[`emerald`,6]],`gateway_sky`,1],[[[`emerald`,1]],`torch`,24],[[[`emerald`,2]],`water_bucket`,1],[[[`emerald`,4]],`golden_apple`,1],[[[`leather`,6]],`emerald`,1],[[[`emerald`,5]],`diamond`,1]]],nm=new Set([`wheat`,`carrot`,`wheat_seeds`,`apple`]),rm={trader:{hp:20,speed:.9,hw:.3,h:1.8,drops:[],trader:!0,build:e=>{let t=Tp(em[e]);return{g:t.g,legs:[t.legL,t.legR,t.armR,t.armL]}}},cow:{hp:10,speed:1.1,hw:.45,h:1.3,drops:[[`raw_meat`,2],[`leather`,1]],build:()=>Qp({len:1.5,r:.42,legL:.6,legR:.11,color:5978662,hr:.3,extra(e,t,n,r){let i=Yp(0xf2ede4);Q(Xp(.17),Yp(0xe9c9b8),t,0,-.08,.28).scale.set(1.1,.8,1);for(let e of[-1,1])Q(Zp(.045,.2),i,t,e*.2,.26,0).rotation.z=-e*.5;Q(Xp(.3),i,e,.2,n+.14,.2).scale.set(1,.6,1.2),Q(Xp(.26),i,e,-.22,n+.1,-.35).scale.set(1,.7,1.2),Q(new Vi(.03,.5,3,6),Yp(4861726),e,0,n-.1,-r-.02).rotation.x=.25}})},pig:{hp:8,speed:1.3,hw:.4,h:.9,drops:[[`raw_meat`,2]],build:()=>Qp({len:1.1,r:.36,legL:.3,legR:.1,color:0xf0a8a6,hr:.28,hy:.08,extra(e,t){Q(new Hi(.11,.11,.1,12),Yp(0xe58f90),t,0,-.04,.33).rotation.x=Math.PI/2;for(let e of[-1,1])Q(Zp(.07,.12),Yp(0xe58f90),t,e*.17,.24,0).rotation.z=-e*.6}})},sheep:{hp:8,speed:1.2,hw:.42,h:1.1,drops:[[`wool_white`,2],[`raw_meat`,1]],build:()=>Qp({len:1.1,r:.4,legL:.42,legR:.08,color:0xf3efe6,hc:3814448,lc:3814448,hr:.22,hy:.16,extra(e,t,n,r,i){for(let t=0;t<9;t++){let r=t*2.4;Q(Xp(.26,8,6),i,e,Math.cos(r)*.24,n+Math.sin(r*1.7)*.2,(t/8-.5)*.95)}Q(Xp(.2,8,6),i,t,0,.14,-.06)}})},chicken:{hp:4,speed:1.4,hw:.25,h:.6,drops:[[`raw_chicken`,1],[`feather`,2]],build:()=>Qp({len:.5,r:.2,legL:.22,legR:.03,color:0xf6f2ea,lc:0xe8a530,two:!0,hr:.12,hy:.24,extra(e,t,n,r,i){Q(Zp(.04,.1),Yp(0xe8952a),t,0,-.02,.17).rotation.x=Math.PI/2,Q(Xp(.05,6,6),Yp(0xd83a30),t,0,.12,.02),Q(Zp(.1,.26),i,e,0,n+.1,-r-.04).rotation.x=-2.2;for(let t of[-1,1])Q(Xp(.13,8,6),i,e,t*.19,n,0).scale.set(.4,.8,1.3)}})},deer:{hp:10,speed:1.8,hw:.4,h:1.5,drops:[[`raw_meat`,2],[`leather`,1]],build:()=>Qp({len:1.3,r:.3,legL:.78,legR:.06,color:0xb98556,hr:.2,hy:.52,extra(e,t,n,r,i){Q(new Vi(.11,.42,4,8),i,e,0,n+.26,r-.02).rotation.x=.45;let a=Yp(0xe8dcc0);for(let e of[-1,1]){let n=Q(new Hi(.018,.026,.42,6),a,t,e*.13,.32,-.04);n.rotation.z=-e*.4,Q(new Hi(.014,.018,.2,6),a,t,e*.24,.4,-.04).rotation.z=-e*1.1}Q(Xp(.09,8,6),Yp(0xf5efe2),e,0,n+.1,-r-.04)}})},fox:{hp:6,speed:2,hw:.3,h:.7,drops:[[`leather`,1]],build:()=>Qp({len:.9,r:.2,legL:.28,legR:.05,color:0xd9722a,lc:3877410,hr:.17,hy:.14,extra(e,t,n,r,i){for(let e of[-1,1])Q(Zp(.06,.14),i,t,e*.1,.17,-.02);Q(Zp(.08,.2),Yp(0xf4eee4),t,0,-.04,.2).rotation.x=Math.PI/2;let a=Q(new Vi(.11,.4,4,8),i,e,0,n+.08,-r-.24);a.rotation.x=1.15,Q(Xp(.1,8,6),Yp(0xf4eee4),e,0,n+.19,-r-.5)}})},stalker:{hp:16,speed:2.1,hw:.3,h:1.8,hostile:!0,dmg:3,drops:[[`coal`,2],[`emerald`,1]],build:()=>{let e=Tp({tone:1776936,hair:1052696,hairStyle:2,top:2303540,bottom:1645350,shoes:921366,accent:3729663,eyes:3729663,glow:3729663,acc:[]});return e.g.scale.set(.95,1.12,.95),{g:e.g,legs:[e.legL,e.legR,e.armR,e.armL]}}},gloop:{hp:8,speed:1.6,hw:.4,h:.75,hostile:!0,hop:!0,dmg:2,drops:[[`emerald`,1]],build:()=>{let e=new fn;Q(Xp(.45,18,14),Yp(6281322,{transparent:!0,opacity:.72,roughness:.2}),e,0,.38,0).scale.set(1,.82,1),Q(Xp(.2,10,8),Yp(3120200),e,0,.34,0);for(let t of[-1,1])Q(Xp(.06,8,6),Yp(1053724),e,t*.15,.48,.36);return{g:e,legs:null}}}};rm.buddy={hp:1e9,speed:2.4,hw:.3,h:.7,drops:[],friend:!0,build:()=>{let e=rm.fox.build(),t=Yp(0xd83a30),n=Q(new Zi(.2,.05,6,14),t,e.g,0,.56,.3);return n.rotation.x=1.1,Q(new Bi(.08,.2,.03),t,e.g,.1,.42,.4),e}},rm.buddy.say=`Buddy wags his tail. He likes you!`,rm.kitty={hp:1e9,speed:2.4,hw:.25,h:.6,drops:[],friend:!0,say:`Kitty purrs.`,build:()=>Qp({len:.75,r:.17,legL:.24,legR:.045,color:9277593,hr:.16,hy:.15,extra(e,t,n,r,i){for(let e of[-1,1])Q(Zp(.055,.12),i,t,e*.09,.16,-.01);Q(Xp(.03,6,6),Yp(0xf08aa8),t,0,-.02,.18),Q(new Vi(.035,.42,4,8),i,e,0,n+.2,-r-.1).rotation.x=-.5,Q(new Zi(.15,.035,6,14),Yp(3112416),e,0,n+.06,r-.02).rotation.x=1.3}})},rm.pup={hp:1e9,speed:2.5,hw:.3,h:.7,drops:[],friend:!0,say:`Pup barks happily. Woof!`,build:()=>Qp({len:.9,r:.22,legL:.3,legR:.06,color:0x9a6a3c,hr:.2,hy:.16,extra(e,t,n,r,i){for(let e of[-1,1])Q(Xp(.09,8,6),Yp(6964518),t,e*.17,.02,-.02).scale.set(.45,1.3,.8);Q(Xp(.1,8,6),Yp(0xf0e2cc),t,0,-.05,.19).scale.set(1,.75,1),Q(Xp(.03,6,6),Yp(1447967),t,0,-.02,.28),Q(new Vi(.04,.2,4,8),i,e,0,n+.22,-r-.05).rotation.x=-.9,Q(new Zi(.19,.04,6,14),Yp(0xd83a30),e,0,n+.08,r-.02).rotation.x=1.3}})},rm.robo={hp:1e9,speed:2.6,hw:.3,h:1.8,drops:[],friend:!0,say:`Robo Pal beeps: "Nice build!"`,build:()=>{let e=Tp($p(0xc9ccd4,1447967,5099745,7041664,0xffeb3b,{head:`robot`,face:`visor`,top:`armor`,bottom:`armor`,back:`pack`,hair:`bald`}));return{g:e.g,legs:[e.legL,e.legR,e.armR,e.armL]}}};var im=[`buddy`,`kitty`,`pup`,`robo`];Object.assign(rm,{panda:{hp:12,speed:.9,hw:.45,h:1.1,drops:[[`leather`,1]],build:()=>Qp({len:1.2,r:.42,legL:.36,legR:.12,color:0xf4f2ee,lc:1842208,hr:.3,hy:.12,extra(e,t,n){let r=Yp(1842208);for(let e of[-1,1])Q(Xp(.1,8,6),r,t,e*.2,.24,-.02),Q(Xp(.075,8,6),r,t,e*.13,.07,.24).scale.set(1,1.2,.4);Q(Xp(.3,10,8),r,e,0,n+.02,.36).scale.set(1.45,1.05,.7)}})},penguin:{hp:6,speed:.9,hw:.25,h:.9,drops:[[`feather`,2]],build:()=>Qp({len:.5,r:.24,legL:.12,legR:.04,color:2303534,lc:0xf0a030,two:!0,hr:.17,hy:.52,extra(e,t,n,r){Q(Xp(.26,12,10),Yp(2303534),e,0,n+.26,0).scale.set(1,1.5,.95),Q(Xp(.2,14,12),Yp(0xf6f4ee),e,0,n+.2,.17).scale.set(.85,1.35,.55),Q(Zp(.05,.12),Yp(0xf0a030),t,0,-.02,.2).rotation.x=Math.PI/2;for(let t of[-1,1])Q(Xp(.1,8,6),Yp(2303534),e,t*.27,n+.24,0).scale.set(.3,1.5,.8)}})},bunny:{hp:4,speed:2.2,hw:.2,h:.5,hop:!0,drops:[[`leather`,1]],build:()=>Qp({len:.5,r:.17,legL:.14,legR:.045,color:0xd9c4a6,hr:.14,hy:.14,extra(e,t,n,r){for(let e of[-1,1])Q(new Vi(.035,.2,4,8),Yp(0xd9c4a6),t,e*.06,.24,-.02).rotation.z=-e*.15;Q(Xp(.07,8,6),Yp(0xffffff),e,0,n+.04,-r-.04)}})},horse:{hp:14,speed:2.4,hw:.45,h:1.6,drops:[[`leather`,2]],build:()=>Qp({len:1.6,r:.36,legL:.9,legR:.07,color:9067062,lc:4861726,hr:.2,hy:.62,extra(e,t,n,r,i){Q(new Vi(.15,.5,4,8),i,e,0,n+.34,r-.02).rotation.x=.55,Q(Xp(.15,8,6),i,t,0,-.1,.2).scale.set(.85,.85,1.5);let a=Yp(2759698);for(let t=0;t<5;t++)Q(Xp(.08,6,6),a,e,0,n+.62-t*.11,r-.2-t*.07);for(let e of[-1,1])Q(Zp(.05,.12),i,t,e*.1,.2,-.04);Q(new Vi(.06,.5,4,8),a,e,0,n-.12,-r-.12).rotation.x=.3}})},duck:{hp:4,speed:1.3,hw:.22,h:.55,drops:[[`feather`,2]],build:()=>Qp({len:.5,r:.19,legL:.16,legR:.03,color:0xf2d24a,lc:0xf08a24,two:!0,hr:.12,hy:.24,extra(e,t,n,r,i){Q(Xp(.07,8,6),Yp(0xf08a24),t,0,-.03,.15).scale.set(1.1,.45,1.3),Q(Zp(.09,.2),i,e,0,n+.08,-r-.02).rotation.x=-2.2;for(let t of[-1,1])Q(Xp(.12,8,6),i,e,t*.18,n,0).scale.set(.4,.8,1.3)}})}});var am=[`cow`,`pig`,`sheep`,`chicken`,`chicken`,`deer`,`fox`],om=[`deer`,`fox`,`sheep`],sm=[`stalker`,`gloop`],cm=[`panda`,`bunny`,`bunny`,`horse`,`duck`,`duck`],lm=class{constructor(e){this.game=e,this.list=[],this.group=new fn,e.scene.add(this.group),this.timer=0}spawn(e,t,n,r,i=0){let a=rm[e],o=a.build(i),s={type:e,def:a,job:i,home:null,fed:0,baby:0,hw:a.hw,h:a.h,hp:a.hp,onGround:!1,t:0,dir:Math.random()*6.283,yaw:0,moving:!1,phase:0,flash:0,flee:0,atk:0,kx:0,kz:0,pos:new B(t,n,r),vel:new B,g:o.g,legs:o.legs,mats:[]};return o.g.traverse(e=>{e.material&&!s.mats.includes(e.material)&&s.mats.push(e.material)}),o.g.position.copy(s.pos),this.group.add(o.g),this.list.push(s),s}remove(e){this.group.remove(e.g),e.g.traverse(e=>{e.geometry&&(e.geometry.dispose(),e.material.dispose())}),this.list.splice(this.list.indexOf(e),1)}dispose(){for(let e of[...this.list])this.remove(e);this.game.scene.remove(this.group)}interact(e,t){let n=this.game;if(e.def.trader)return n.ui.openTrade(e.job),1;if(e.def.friend)return n.ui.toast(e.def.say),Fp(`pop`),1;if(e.def.hostile||!t||!nm.has(t.name)||e.baby>0)return 0;if(e.fed>0)return n.ui.toast(`This `+e.type+` is full for now.`),1;e.fed=40;let r=this.spawn(e.type,e.pos.x+.3,e.pos.y+.1,e.pos.z+.3);return r.baby=120,Fp(`pop`),n.ui.toast(`A baby `+e.type+` was born!`),2}hurt(e,t,n,r){if(e.def.trader||e.def.friend){e.flash=.25;return}e.hp-=t,e.flash=.25,e.def.hostile||(e.flee=4);let i=e.pos.x-n,a=e.pos.z-r,o=Math.hypot(i,a)||1;if(e.kx=i/o*6,e.kz=a/o*6,e.vel.y=5.5,e.hp>0)return;let s=this.game.player;for(let[t,n]of e.def.drops)s.give(K[t],1+(Math.random()*n|0));Fp(`pop`),this.remove(e)}pick(e,t,n){let r=null,i=n;for(let n of this.list){let a=0,o=i,s=!0;for(let[r,i,c]of[[`x`,n.pos.x-n.hw,n.pos.x+n.hw],[`y`,n.pos.y,n.pos.y+n.h],[`z`,n.pos.z-n.hw,n.pos.z+n.hw]]){if(Math.abs(t[r])<1e-8){if(e[r]<i||e[r]>c){s=!1;break}continue}let n=(i-e[r])/t[r],l=(c-e[r])/t[r];if(n>l&&([n,l]=[l,n]),a=Math.max(a,n),o=Math.min(o,l),a>o){s=!1;break}}s&&(r=n,i=a)}return r}trySpawn(){let{world:e,player:t,sky:n}=this.game,r=this.game.ad,i=n.day<.2||e.dim===1,a=t.mode===`survival`,o=e.gen.villageNear(t.pos.x,t.pos.z,70);if(o)for(let t of o.parts){if(t.k!==`house`||this.list.some(e=>e.home===t))continue;let[n,r]=[[4,0],[-4,0],[0,4],[0,-4]][t.side],i=t.x+n,a=t.z+r;if(e.chunk(i>>4,a>>4)?.lit){this.spawn(`trader`,i+.5,t.y+1.01,a+.5,t.job).home=t;return}}let s=a&&i&&!r.peace&&this.list.filter(e=>e.def.hostile).length<6&&Math.random()<.5;if(!s&&this.list.filter(e=>!e.def.hostile&&!e.def.trader).length>=(r.zoo?42:14))return;let c=Math.random()*6.283,l=22+Math.random()*34,u=Math.floor(t.pos.x+Math.cos(c)*l),d=Math.floor(t.pos.z+Math.sin(c)*l),f=e.chunk(u>>4,d>>4);if(!f||!f.lit)return;let p=e.topY(u,d);if(e.dim===1){p=0;for(let n=Math.min(124,Math.floor(t.pos.y)+8),r=Math.max(2,t.pos.y-12);n>r;n--)if(Rl.SOLID[e.get(u,n,d)]===1&&!e.get(u,n+1,d)&&!e.get(u,n+2,d)){p=n;break}}let m=e.get(u,p,d);if(p<2||e.get(u,p+1,d)||e.get(u,p+2,d))return;let h;if(s)h=sm[Math.random()*sm.length|0];else if(m===G.grass||m===G.drygrass){let e=r.safari?[...am,...cm]:am;h=e[Math.random()*e.length|0]}else if(m===G.snowgrass){let e=r.safari?[...om,`penguin`,`penguin`,`penguin`]:om;h=e[Math.random()*e.length|0]}else return;this.spawn(h,u+.5,p+1.01,d+.5)}update(e){let{world:t,player:n,sky:r}=this.game,i=this.game.ad,a=n.mode===`survival`;(this.timer+=e)>(i.zoo?.2:.6)&&(this.timer=0,this.trySpawn()),im.forEach((e,t)=>{let r=this.list.find(t=>t.type===e);i[e]&&!r?this.spawn(e,n.pos.x+1+t*.5,n.pos.y+.3,n.pos.z+1-t*.5):!i[e]&&r&&this.remove(r)});let o=i.giant?2:i.tiny?.4:1;for(let s=this.list.length-1;s>=0;s--){let c=this.list[s],l=c.def,u=n.pos.x-c.pos.x,d=n.pos.z-c.pos.z,f=Math.hypot(u,d),p=t.chunk(Math.floor(c.pos.x)>>4,Math.floor(c.pos.z)>>4);if(l.friend){if(!p||f>40||Math.abs(n.pos.y-c.pos.y)>14||c.pos.y<-10){c.pos.set(n.pos.x+1,n.pos.y+.4,n.pos.z+1),c.vel.set(0,0,0);continue}}else if(!p||f>96||c.pos.y<-10||l.hostile&&(r.day>.6||!a||i.peace)){this.remove(c);continue}if((c.t-=e)<=0&&(c.t=1+Math.random()*4,c.moving=Math.random()<.6,c.dir=Math.random()*6.283,c.home&&Math.hypot(c.home.x-c.pos.x,c.home.z-c.pos.z)>7&&(c.dir=Math.atan2(c.home.x-c.pos.x,c.home.z-c.pos.z),c.moving=!0),l.trader&&f<4&&(c.moving=!1,c.dir=Math.atan2(u,d))),c.fed>0&&(c.fed-=e),c.baby>0&&(c.baby-=e),!l.hostile&&!l.trader&&!l.friend){let e=o*(c.baby>0?.5:1);c.sc!==e&&(c.sc=e,c.g.scale.setScalar(e),c.hw=Math.min(.9,l.hw*e),c.h=l.h*e)}let m=l.speed;l.friend?(c.moving=f>2.2+im.indexOf(c.type)*.8,(c.moving||f<6)&&(c.dir=Math.atan2(u,d)),m*=f>9?3:1.3):c.flee>0?(c.flee-=e,c.dir=Math.atan2(-u,-d),c.moving=!0,m*=2.2):l.hostile&&f<24&&(c.dir=Math.atan2(u,d),c.moving=f>.9,m*=1.5,f<1.3&&Math.abs(n.pos.y-c.pos.y)<2&&(c.atk-=e)<=0&&(c.atk=1,n.hurt(l.dmg)));let h=W[t.get(Math.floor(c.pos.x),Math.floor(c.pos.y+.3),Math.floor(c.pos.z))].liquid,g=c.moving&&(!l.hop||!c.onGround)?m:0,_=Math.exp(-5*e);c.kx*=_,c.kz*=_,c.vel.x=Math.sin(c.dir)*g+c.kx,c.vel.z=Math.cos(c.dir)*g+c.kz,c.vel.y=h?Math.min(2,c.vel.y+20*e):Math.max(-50,c.vel.y-30*e);let v=Wp(t,c,c.vel.x*e,c.vel.y*e,c.vel.z*e);c.onGround&&(l.hop&&c.moving||v)&&(c.vel.y=l.hop?6.5:8);let y=c.dir-c.yaw;if(y=Math.atan2(Math.sin(y),Math.cos(y)),c.yaw+=y*Math.min(1,e*8),c.g.position.copy(c.pos),c.g.rotation.y=c.yaw,c.legs){c.phase+=g*e*5;let t=Math.sin(c.phase)*(g?.6:0);c.legs.forEach((e,n)=>{e.rotation.x=n%2^n>>1?-t:t})}else c.g.scale.y=c.onGround?.9:1.1;if(c.flash>0||c.flashOn){c.flash-=e,c.flashOn=c.flash>0;for(let e of c.mats)e.emissive.setHex(c.flashOn?8396832:e.userData.em||0)}}}},um=(e,t,n)=>(n=(n-e)/(t-e),n=n<0?0:n>1?1:n,n*n*(3-2*n)),dm=e=>new H(e),fm=dm(2781144),pm=dm(0xa9cdf2),mm=dm(197900),hm=dm(659748),gm=dm(0xff8a4a),_m=dm(801370),vm=dm(1704966),ym=dm(5904400),bm=dm(9056280),xm=dm().setRGB(.1,.035,.03),Sm=dm(4164848),Cm=dm(0xd8ecff),wm=dm(0xff9450),Tm=dm(0xfff2dc),Em=dm(9678335),Dm=dm().setRGB(.36,.44,.58),Om=dm().setRGB(.028,.038,.075),km=class{constructor(e,t){this.dir=new B(0,1,0),this.day=1,this.hor=new H,this.zen=new H,this.shadows=!0;let n=this.sun=new qa(0xffffff,3);n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.bias=-4e-4,n.shadow.normalBias=.06;let r=n.shadow.camera;r.left=r.bottom=-72,r.right=r.top=72,r.near=1,r.far=420,r.updateProjectionMatrix(),this.shadowSize=e=>{n.shadow.mapSize.x!==e&&(n.shadow.mapSize.set(e,e),n.shadow.map?.dispose(),n.shadow.map=null)},this.hemi=new Ma(0xcfe0ff,7035461,1),e.add(n,n.target,this.hemi),e.fog=new bn(0xa9cdf2,60,200),this.dome=new ai(new Xi(900,32,16),new oa({side:1,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uHor:{value:this.hor},uZen:{value:this.zen},uSun:{value:this.dir},uSunCol:{value:new H},uNight:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uHor, uZen, uSun, uSunCol; uniform float uNight; varying vec3 vD;
        void main(){ vec3 d = normalize(vD);
          vec3 col = mix(uHor, uZen, pow(max(d.y, 0.0), 0.55)); col = mix(col, uHor * 0.75, smoothstep(0.0, -0.4, d.y));
          float sd = max(dot(d, uSun), 0.0);
          col += uSunCol * (smoothstep(0.9993, 0.9996, sd) * 12.0 + pow(sd, 350.0) * 1.2 + pow(sd, 10.0) * 0.22);
          float md = dot(d, -uSun); col += vec3(0.85, 0.9, 1.0) * smoothstep(0.9991, 0.9994, md) * uNight * 1.4;
          vec3 ip = floor(d * 170.0); float h = fract(sin(dot(ip, vec3(127.1, 311.7, 74.7))) * 43758.5453);
          col += vec3(step(0.9972, h) * uNight * smoothstep(0.02, 0.3, d.y) * (0.4 + 0.6 * fract(h * 91.7)));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.clouds=new ai(new Yi(2600,2600).rotateX(-Math.PI/2),new oa({transparent:!0,depthWrite:!1,fog:!1,side:2,uniforms:{uT:{value:t},uOff:{value:new pt},uCol:{value:new H},uCam:{value:new B}},vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D uT; uniform vec2 uOff; uniform vec3 uCol, uCam; varying vec3 vW;
        void main(){ vec2 uv = (vW.xz + uOff) * 0.0011;
          float n = texture2D(uT, uv).r * 0.65 + texture2D(uT, uv * 3.1 + 0.37).r * 0.35;
          float a = smoothstep(0.5, 0.7, n) * (1.0 - smoothstep(450.0, 1200.0, length(vW.xz - uCam.xz)));
          gl_FragColor = vec4(uCol * (0.8 + 0.28 * smoothstep(0.5, 0.9, n)), a * 0.9);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})),this.clouds.position.y=215,this.clouds.frustumCulled=!1,this.clouds.renderOrder=1,e.add(this.dome,this.clouds),this.scene=e,this.drift=0}weather(e,t,n=0){let r=this.wx;if(!e){r&&(r.snow.visible=r.rain.visible=!1);return}if(!r){let e=new Float32Array(2700),t=new Float32Array(5400);for(let t=0;t<2700;t+=3)e[t]=(Math.random()*2-1)*18,e[t+1]=Math.random()*24,e[t+2]=(Math.random()*2-1)*18;let n=new hr;n.setAttribute(`position`,new er(new Float32Array(2700),3));let i=new hr;i.setAttribute(`position`,new er(t,3));let a=new Ni(n,new Oi({color:0xffffff,size:.14,transparent:!0,opacity:.9,depthWrite:!1,fog:!1})),o=new Di(i,new hi({color:8824536,transparent:!0,opacity:.8,depthWrite:!1,fog:!1}));a.frustumCulled=o.frustumCulled=!1,this.scene.add(a,o),r=this.wx={N:900,R:18,H:24,at:e,snow:a,rain:o,t:0}}let{N:i,R:a,H:o,at:s}=r,c=e===`snow`,l=(c?2.2:24)*n,u=t.position,d=(c?r.snow:r.rain).geometry.attributes.position,f=d.array;r.snow.visible=c,r.rain.visible=!c,r.t+=n;let p=(e,t)=>(e%t+t)%t;for(let e=0,t=0;e<i*3;e+=3){s[e+1]-=l*(.7+e%7*.1);let n=c?Math.sin(r.t*1.3+e)*.35:0,i=u.x+p(s[e]+n-u.x+a,2*a)-a,d=u.y-8+p(s[e+1]-u.y,o),m=u.z+p(s[e+2]-u.z+a,2*a)-a;c?(f[e]=i,f[e+1]=d,f[e+2]=m):(f[t++]=i,f[t++]=d,f[t++]=m,f[t++]=i+.06,f[t++]=d-1.1,f[t++]=m)}d.needsUpdate=!0}update(e,t,n,r,i,a,o=0){o===1&&(e=.78);let s=e*Math.PI*2,c=this.dir.set(Math.cos(s),Math.sin(s),.35).normalize(),l=c.y,u=this.day=um(-.12,.22,l),d=(1-um(0,.38,Math.abs(l)))*um(-.3,.02,l);this.zen.copy(mm).lerp(o===2?Sm:fm,u),this.hor.copy(hm).lerp(o===2?Cm:pm,u).lerp(gm,d*.7),o===1&&(this.zen.copy(vm),this.hor.copy(ym)),this.clouds.visible=o!==1,this.clouds.position.y=o===2?14:215;let f=this.dome.material.uniforms,p=this.sun;f.uNight.value=o===1?0:1-u,f.uSunCol.value.copy(wm).lerp(Tm,um(0,.35,l)).multiplyScalar(um(-.06,.04,l)),l>-.06?(p.color.copy(wm).lerp(Tm,um(0,.35,l)),p.intensity=3.4*um(-.06,.14,l),p.position.copy(c)):(p.color.copy(Em),p.intensity=.28*um(.06,.3,-l),p.position.copy(c).negate()),p.castShadow=this.shadows&&p.intensity>.05;let m=Math.round(n.x),h=Math.round(n.y),g=Math.round(n.z);p.position.multiplyScalar(200).add(p.target.position.set(m,h,g)),this.hemi.intensity=o===1?.6:.12+1*u,gf.uSkyAmb.value.copy(Om).lerp(Dm,u).lerp(gm,d*.12),o===1&&gf.uSkyAmb.value.copy(xm),gf.uMinAmb.value.setRGB(.012,.012,.012),o===1&&gf.uMinAmb.value.setRGB(1,.62,.48),gf.uHorizon.value.copy(this.hor);let _=this.scene.fog,v=i*16;a?(_.color.copy(_m).multiplyScalar(.25+.75*u),_.near=.5,_.far=26):o===1?(_.color.copy(bm),_.near=14,_.far=Math.min(v-4,110)):(_.color.copy(this.hor),_.near=v*.5,_.far=v-4,this.mist&&(_.near=1,_.far=Math.min(_.far,44))),this.dome.position.copy(t.position),this.clouds.position.x=t.position.x,this.clouds.position.z=t.position.z;let y=this.clouds.material.uniforms;this.drift+=r*6,y.uOff.value.set(this.drift,this.drift*.35),y.uCam.value.copy(t.position),y.uCol.value.setRGB(1,1,1).lerp(gm,d*.55).multiplyScalar(.06+.94*u)}},Am=(e,t=1)=>`rgb(${Math.min(255,e[0]*t)|0},${Math.min(255,e[1]*t)|0},${Math.min(255,e[2]*t)|0})`,jm=[255,255,255],Mm=class{constructor(e){this.T=e,this.cv=new Map,this.urls=new Map}face(e,t,n){let r=this.T.thumb(e),i=document.createElement(`canvas`);i.width=i.height=64;let a=i.getContext(`2d`);return a.drawImage(r,0,0),a.globalCompositeOperation=`multiply`,a.fillStyle=Am(t,n),a.fillRect(0,0,64,64),a.globalCompositeOperation=`destination-in`,a.drawImage(r,0,0),i}canvas(e){let t=this.cv.get(e);if(t)return t;t=document.createElement(`canvas`),t.width=t.height=96;let n=t.getContext(`2d`),r=(e,t,r,i,a,o)=>n.setTransform(e*2,t*2,r*2,i*2,a*2,o*2);if(r(1,0,0,1,0,0),e<1e3){let t=W[e],i=t.tint||jm;if(Rl.SHAPE[e]===2||t.flat===!0)n.drawImage(this.face(t.tex[2],i,1),4,4,40,40);else if(t.flatTex)n.drawImage(this.face(t.flatTex[0],i,1),13,2,22,22),n.drawImage(this.face(t.flatTex[1],i,1),13,24,22,22);else if(Rl.SHAPE[e]===3){let e=1/64,a=this.face(t.tex[0],i,1),o=this.face(t.tex[2],i,.78),s=this.face(t.tex[2],i,.58);for(let[i,c,l,u,d,f]of[...t.boxes].sort((e,t)=>t[0]-t[5]-t[4]-(e[0]-e[5]-e[4]))){let t=(u-i)*64,p=(d-c)*64,m=(f-l)*64,h=14+22*(1-d);r(20*e,-10*e,20*e,10*e,4,h),n.drawImage(a,i*64,l*64,t,m,i*64,l*64,t,m),r(20*e,10*e,0,22*e,4+20*i,14-10*i),n.drawImage(o,l*64,(1-d)*64,m,p,l*64,(1-d)*64,m,p),r(20*e,-10*e,0,22*e,4+20*f,14+10*f),n.drawImage(s,i*64,(1-d)*64,t,p,i*64,(1-d)*64,t,p)}r(1,0,0,1,0,0)}else{let e=1/64;r(20*e,-10*e,20*e,10*e,4,14),n.drawImage(this.face(t.tex[0],i,1),0,0),r(20*e,10*e,0,22*e,4,14),n.drawImage(this.face(t.tex[2],i,.78),0,0),r(20*e,-10*e,0,22*e,24,24),n.drawImage(this.face(t.tex[2],i,.58),0,0),r(1,0,0,1,0,0)}}else this.item(n,Nl[e].icon);return this.cv.set(e,t),t}big(e){let t=document.createElement(`canvas`);t.width=t.height=192;let n=t.getContext(`2d`);return n.scale(4,4),this.item(n,Nl[e].icon),t}url(e){let t=this.urls.get(e);return t||this.urls.set(e,t=this.canvas(e).toDataURL()),t}item(e,t){let n=t.c||jm,r=(t,n,r,i,a,o)=>{e.strokeStyle=o,e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()},i=(t,n)=>{e.fillStyle=n,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e.fill()};e.lineCap=`round`,e.lineJoin=`round`;let a=`#7a5a34`;if(t.k===`stick`)r(12,38,36,10,5,`#5c4326`),r(12,37,35,10,2.5,`#96703f`);else if(t.k===`tool`)t.type===`sword`?(r(15,33,40,8,7,Am(n,.7)),r(16,32,40,8,3.5,Am(n,1.15)),r(11,26,22,37,4.5,`#3a3a40`),r(8,40,14,34,4.5,a)):(r(10,40,32,16,4.5,a),t.type===`pick`?(e.strokeStyle=Am(n,.72),e.lineWidth=7.5,e.beginPath(),e.moveTo(15,13),e.quadraticCurveTo(35,6,41,30),e.stroke(),e.strokeStyle=Am(n,1.1),e.lineWidth=4,e.beginPath(),e.moveTo(16,13),e.quadraticCurveTo(34,8,40,29),e.stroke()):t.type===`hoe`?(i([[22,12],[40,9],[42,16],[36,15],[30,20]],Am(n,.72)),i([[25,13],[39,11],[40,14],[30,17]],Am(n,1.1))):t.type===`axe`?(i([[24,10],[40,10],[42,28],[31,23]],Am(n,.72)),i([[26,12],[38,12],[39,24],[32,21]],Am(n,1.1))):(e.fillStyle=Am(n,.72),e.beginPath(),e.ellipse(35,13,8,10.5,.78,0,7),e.fill(),e.fillStyle=Am(n,1.1),e.beginPath(),e.ellipse(35,13,5.5,8,.78,0,7),e.fill()));else if(t.k===`armor`){let r=Am(n,.68),a=Am(n,1),o=Am(n,1.25);if(t.part===0)e.fillStyle=r,e.beginPath(),e.arc(24,26,17,Math.PI,0),e.lineTo(41,38),e.lineTo(32,38),e.lineTo(32,30),e.lineTo(16,30),e.lineTo(16,38),e.lineTo(7,38),e.closePath(),e.fill(),e.fillStyle=a,e.beginPath(),e.arc(24,26,13,Math.PI,0),e.closePath(),e.fill(),i([[22,10],[26,10],[26,30],[22,30]],o);else if(t.part===1)i([[6,12],[16,7],[20,12],[28,12],[32,7],[42,12],[39,22],[34,20],[34,42],[14,42],[14,20],[9,22]],r),i([[17,15],[31,15],[31,39],[17,39]],a),i([[19,17],[24,17],[24,30],[19,30]],o);else if(t.part===2)i([[12,7],[36,7],[38,42],[27,42],[24,20],[21,42],[10,42]],r),i([[15,10],[33,10],[33,16],[15,16]],a),i([[14,19],[20,19],[18,39],[13,39]],o);else for(let e of[0,20])i([[5+e,10],[15+e,10],[15+e,30],[23+e,34],[23+e,41],[5+e,41]],r),i([[7+e,12],[12+e,12],[12+e,32],[7+e,32]],o),i([[5+e,37],[23+e,37],[23+e,41],[5+e,41]],a)}else if(t.k===`gem`)i([[24,5],[40,15],[40,32],[24,43],[8,32],[8,15]],Am(n,.62)),i([[24,5],[40,15],[24,23],[8,15]],Am(n,1.25)),i([[8,15],[24,23],[24,43],[8,32]],Am(n,.95)),i([[20,11],[27,11],[23,16]],`rgba(255,255,255,.75)`);else if(t.k===`ingot`)i([[6,30],[15,18],[42,18],[34,30]],Am(n,1.12)),i([[6,30],[34,30],[34,39],[6,39]],Am(n,.78)),i([[34,30],[42,18],[42,27],[34,39]],Am(n,.6));else if(t.k===`feather`)r(12,40,36,10,2,`#b9b9c0`),e.fillStyle=`#f4f4f6`,e.beginPath(),e.ellipse(26,22,6.5,17,.68,0,7),e.fill(),r(14,38,36,10,1.2,`#c9c9d0`);else if(t.k===`blob`)e.fillStyle=Am(n,.7),e.beginPath(),e.ellipse(24,26,15,13,.3,0,7),e.fill(),e.fillStyle=Am(n,1.15),e.beginPath(),e.ellipse(21,23,10,8,.3,0,7),e.fill(),e.fillStyle=`rgba(255,255,255,.3)`,e.beginPath(),e.ellipse(18,20,4,2.5,.3,0,7),e.fill();else if(t.k===`seeds`)for(let[t,r,i]of[[16,30,.4],[26,34,-.5],[31,24,.9],[20,20,-.2],[34,33,.2]])e.fillStyle=Am(n,.7),e.beginPath(),e.ellipse(t,r,5,3.2,i,0,7),e.fill(),e.fillStyle=Am(n,1.15),e.beginPath(),e.ellipse(t-1,r-1,3,1.8,i,0,7),e.fill();else if(t.k===`wheat`){for(let[t,n]of[[16,-6],[24,0],[32,6]])r(t,42,t+n,20,2.2,`#b08f32`),e.fillStyle=`#e6c44c`,e.beginPath(),e.ellipse(t+n,14,4,9,n*.04,0,7),e.fill(),e.fillStyle=`#c9a83a`,e.beginPath(),e.ellipse(t+n+1,15,1.6,7,n*.04,0,7),e.fill();r(13,33,35,33,3,`#8a5a2c`)}else if(t.k===`bucket`)i([[10,14],[38,14],[34,40],[14,40]],`#8d929c`),i([[13,16],[24,16],[22,38],[16,38]],`#c2c7d0`),e.fillStyle=t.c?Am(n):`#4a4e58`,e.beginPath(),e.ellipse(24,14,14,4.5,0,0,7),e.fill(),e.strokeStyle=`#6a6e78`,e.lineWidth=2,e.beginPath(),e.arc(24,14,14,Math.PI,0),e.stroke();else if(t.k===`food`&&t.kind===`carrot`){i([[30,12],[38,20],[10,42]],Am(n,.8)),i([[30,14],[35,19],[14,37]],Am(n,1.15));for(let[e,t]of[[40,6],[42,14],[34,4]])r(34,14,e,t,3,`#3f9a3a`)}else if(t.k===`food`){if(t.kind===`round`)e.fillStyle=Am(n,.8),e.beginPath(),e.arc(24,27,14,0,7),e.fill(),e.fillStyle=Am(n,1.1),e.beginPath(),e.arc(22,25,10.5,0,7),e.fill(),r(24,14,26,8,2.5,`#5c4326`),e.fillStyle=`#4c9a3c`,e.beginPath(),e.ellipse(31,10,5,2.5,-.5,0,7),e.fill();else if(t.kind===`berries`){for(let[t,r]of[[17,30],[30,31],[24,20]])e.fillStyle=Am(n,.8),e.beginPath(),e.arc(t,r,8,0,7),e.fill(),e.fillStyle=Am(n,1.2),e.beginPath(),e.arc(t-2,r-2,4.5,0,7),e.fill();r(24,12,28,6,2,`#3f8a34`)}else if(t.kind===`loaf`){e.fillStyle=Am(n,.75),e.beginPath(),e.roundRect(6,18,36,20,10),e.fill(),e.fillStyle=Am(n,1.1),e.beginPath(),e.roundRect(8,18,32,13,8),e.fill();for(let e of[16,24,32])r(e-2,21,e+1,27,2,Am(n,.7))}else r(30,18,40,9,4,`#f1ece2`),e.fillStyle=`#f1ece2`,e.beginPath(),e.arc(41,8,3.5,0,7),e.fill(),e.fillStyle=Am(n,.75),e.beginPath(),e.ellipse(21,28,15,11,-.5,0,7),e.fill(),e.fillStyle=Am(n,1.12),e.beginPath(),e.ellipse(19,26,10.5,7,-.5,0,7),e.fill()}}},Nm=25599,Pm=`wss://relay-production-fe25f10a.up.railway.app`,Fm=`texova.github.io/finecraft`,Im=e=>{let t=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),n=``;for(let e=0;e<t.length;e+=8192)n+=String.fromCharCode.apply(null,t.subarray(e,e+8192));return btoa(n)},Lm=e=>{let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return new Uint16Array(n.buffer)};function Rm(e){let t=document.createElement(`canvas`);t.width=256,t.height=64;let n=t.getContext(`2d`);n.font=`600 34px -apple-system, "Segoe UI", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`;let r=Math.min(240,n.measureText(e).width+28);n.fillStyle=`rgba(10,14,26,.6)`,n.beginPath(),n.roundRect(128-r/2,8,r,48,16),n.fill(),n.fillStyle=`#fff`,n.fillText(e,128,34,220);let i=new Ii(t);i.colorSpace=ze;let a=new Br(new Er({map:i,transparent:!0,depthWrite:!1}));return a.scale.set(1.5,.375,1),a.position.y=2.25,a}var zm=class{constructor(e){this.g=e,this.ws=null,this.id=0,this.guest=!1,this.ready=!1,this.applying=!1,this.players=new Map,this.queue=[],this.pT=0,this.tT=0,this.onWorld=null,this.group=new fn,e.scene.add(this.group)}connect(e){return new Promise((t,n)=>{let r;try{r=this.ws=new WebSocket(e)}catch{return n(Error(`That address does not look right.`))}r.onerror=()=>n(Error(`Could not reach that game.`)),r.onclose=()=>{this.id?this.g.lanClosed(this):n(Error(`Could not reach that game.`))},r.onmessage=e=>{let r;try{r=JSON.parse(e.data)}catch{return}r.t===`id`?(this.id=r.id,this.guest=!r.host,t(r)):r.t===`err`?n(Error(r.msg)):this.on(r)}})}send(e){this.ws&&this.ws.readyState===1&&this.ws.send(JSON.stringify(e))}me(){return{v:3,name:String(this.g.settings.name||`Player`).slice(0,16),skin:this.g.skin()}}join(){return new Promise((e,t)=>{let n=setTimeout(()=>t(Error(`The host did not answer.`)),1e4);this.onWorld=t=>{clearTimeout(n),e(t)},this.send({t:`hello`,...this.me()})})}on(e){let t=this.g;switch(e.t){case`hello`:if(e.v!==3){this.guest||t.ui.toast(`A friend with an older Finecraft tried to join. They need to close the game and open it again.`);break}this.add(e),this.send({t:`hi`,to:e.from,...this.me()}),this.guest||this.send({t:`world`,to:e.from,...t.snapshot()}),t.ui.toast(String(e.name).slice(0,16)+` joined the game`);break;case`hi`:this.add(e);break;case`world`:this.onWorld&&=(this.onWorld(e),null);break;case`p`:{let t=this.players.get(e.from);t&&(t.to.set(+e.x,+e.y,+e.z),t.tyaw=+e.yaw,t.pitch=+e.pitch,t.fresh&&(t.fresh=!1,t.pos.copy(t.to),t.yaw=t.tyaw));break}case`b`:this.ready?this.apply(e):this.queue.push(e);break;case`c`:if(!t.meta)break;e.v?t.meta.chests[e.k]=e.v:delete t.meta.chests[e.k],t.ui.chestChanged(e.k);break;case`time`:this.guest&&(t.time=+e.v);break;case`bye`:this.remove(e.from)}}apply(e){let t=this.g.world,n=e.x|0,r=e.y|0,i=e.z|0,a=e.id|0;!t||a<0||a>=1e3||(this.applying=!0,t.set(n,r,i,a)||t.setOffline(n,r,i,a),this.applying=!1)}start(){this.ready=!0;for(let e of this.queue)this.apply(e);this.queue=[]}block(e,t,n,r){this.applying||this.send({t:`b`,x:e,y:t,z:n,id:r})}chest(e,t){this.send({t:`c`,k:e,v:t})}add(e){this.remove(e.from);let t;try{t=Tp(e.skin)}catch{t=Tp(this.g.skin())}let n=String(e.name||`Player`).slice(0,16);t.g.add(Rm(n)),t.g.visible=!1,this.group.add(t.g),this.players.set(e.from,{name:n,av:t,pos:new B,to:new B,yaw:0,tyaw:0,pitch:0,phase:0,fresh:!0})}remove(e){let t=this.players.get(e);t&&(this.group.remove(t.av.g),Ep(t.av),this.players.delete(e),this.g.ui.toast(t.name+` left the game`))}update(e){let t=this.g,n=t.player;(this.pT+=e)>.1&&(this.pT=0,this.send({t:`p`,x:+n.pos.x.toFixed(2),y:+n.pos.y.toFixed(2),z:+n.pos.z.toFixed(2),yaw:+n.yaw.toFixed(2),pitch:+n.pitch.toFixed(2)})),!this.guest&&(this.tT+=e)>4&&(this.tT=0,this.send({t:`time`,v:t.time}));let r=1-Math.exp(-12*e);for(let t of this.players.values()){let n=t.av,i=t.pos.distanceTo(t.to);t.pos.lerp(t.to,r);let a=t.tyaw-t.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),t.yaw+=a*r,n.g.visible=!t.fresh,n.g.position.copy(t.pos),n.g.rotation.y=t.yaw+Math.PI,t.phase+=Math.min(i*12,6)*e*2.2;let o=Math.sin(t.phase)*Math.min(1,i*6)*.8;n.legL.rotation.x=o,n.legR.rotation.x=-o,n.armL.rotation.x=-o,n.armR.rotation.x=o,n.head.rotation.x=-t.pitch*.6}}dispose(){let e=this.ws;this.ws=null,this.id=0,e&&(e.onclose=e.onerror=e.onmessage=null,e.close());for(let e of this.players.values())Ep(e.av);this.players.clear(),this.g.scene.remove(this.group)}},Bm=null,Vm={worlds:new Map,chunks:new Map},Hm=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),Um=(e,t=`readonly`)=>Bm.transaction(e,t).objectStore(e),Wm=e=>IDBKeyRange.bound(e+`|`,e+`|￿`);async function Gm(){try{let e=indexedDB.open(`finecraft`,1);e.onupgradeneeded=()=>{e.result.createObjectStore(`worlds`,{keyPath:`id`}),e.result.createObjectStore(`chunks`)},Bm=await Hm(e)}catch(e){console.warn(`Saving to memory only:`,e),Bm=null}}async function Km(){return(Bm?await Hm(Um(`worlds`).getAll()):[...Vm.worlds.values()]).sort((e,t)=>(t.played||0)-(e.played||0))}async function qm(e){Bm?await Hm(Um(`worlds`,`readwrite`).put(e)):Vm.worlds.set(e.id,structuredClone(e))}async function Jm(e){if(Bm){await Hm(Um(`worlds`,`readwrite`).delete(e));for(let t of[e,e+`~1`,e+`~2`])await Hm(Um(`chunks`,`readwrite`).delete(Wm(t)))}else{Vm.worlds.delete(e);for(let t of Vm.chunks.keys())(t.startsWith(e+`|`)||t.startsWith(e+`~`))&&Vm.chunks.delete(t)}}async function Ym(e){let t=new Map,n=e.length+1;if(!Bm){for(let[r,i]of Vm.chunks)r.startsWith(e+`|`)&&t.set(r.slice(n),i);return t}let r=Um(`chunks`),[i,a]=await Promise.all([Hm(r.getAllKeys(Wm(e))),Hm(r.getAll(Wm(e)))]);return i.forEach((e,r)=>t.set(e.slice(n),a[r])),t}function Xm(e,t){if(!t.length)return;if(!Bm){for(let[n,r]of t)Vm.chunks.set(e+`|`+n,r);return}let n=Um(`chunks`,`readwrite`);for(let[r,i]of t)n.put(i,e+`|`+r)}var Zm=[[`moon`,`Moon Jump`,`Jump three blocks high and float back down.`,`Movement`,`cloudstone`],[`speed`,`Speed Boots`,`Walk, run and swim a lot faster.`,`Movement`,`gold_boots`],[`double`,`Double Jump`,`Jump one more time while you are in the air.`,`Movement`,`emerald_boots`],[`jet`,`Jetpack`,`Keep holding jump in the air to rocket upwards.`,`Movement`,`lava_bucket`],[`wings`,`Wings`,`Fly in Survival too: double-tap jump.`,`Movement`,`feather`],[`feather`,`Feather Fall`,`Falling never hurts.`,`Movement`,`wool_white`],[`reach`,`Long Arms`,`Reach blocks up to 14 blocks away.`,`Tools`,`stick`],[`miner`,`Mega Miner`,`Pickaxes and shovels dig a 3 × 3 hole.`,`Tools`,`obsidian_pickaxe`],[`timber`,`Timber!`,`Chop one log and the whole tree comes down.`,`Tools`,`emerald_axe`],[`instant`,`One-Tap Mining`,`Every block breaks instantly in Survival.`,`Tools`,`diamond_pickaxe`],[`smelt`,`Hot Pickaxe`,`Metal ores drop ready-made ingots.`,`Tools`,`gold_ingot`],[`lucky`,`Lucky Ores`,`Ores and gems drop three times as much.`,`Tools`,`diamond`],[`full`,`Never Hungry`,`Your food bar stays full.`,`Survival`,`bread`],[`tough`,`Iron Skin`,`All damage is cut in half.`,`Survival`,`iron_chestplate`],[`peace`,`Peaceful Nights`,`No Night Stalkers and no Gloops.`,`Survival`,`torch`],[`vision`,`Night Vision`,`See clearly in caves and at night.`,`Survival`,`glowcrystal`],[`zoo`,`Animal Party`,`Three times as many animals roam around.`,`World`,`hay`],[`grow`,`Green Thumb`,`Crops and saplings grow ten times faster.`,`World`,`wheat`],[`day`,`Endless Day`,`The sun never sets.`,`World`,`sunstone`],[`boom`,`Big Booms`,`Boom Barrels blast almost twice as far.`,`World`,`boom`],[`buddy`,`Buddy the Fox`,`A friendly fox with a red scarf follows you everywhere.`,`Fun`,`apple`],[`camera`,`Camera`,`Press P (or the Create button on a controller) to save a photo of your world.`,`Fun`,`glass_lightblue`],[`swim`,`Dolphin Fins`,`Swim more than twice as fast.`,`Movement`,`water_bucket`],[`home`,`Home Stone`,`Press H (controller: D-pad right) to zip straight back to your spawn point.`,`Movement`,`sunstone`],[`compass`,`Explorer HUD`,`Shows where you are, which way you face and the time of day.`,`Tools`,`copper_ingot`],[`heal`,`Quick Heal`,`Your health comes back much faster, even when you are hungry.`,`Survival`,`golden_apple`],[`night`,`Starry Night`,`It is always night, with the moon and stars out.`,`World`,`obsidian`],[`snow`,`Snowfall`,`Soft snow falls from the sky wherever you go.`,`World`,`snow`],[`rain`,`Rain Showers`,`A gentle rain falls wherever you go.`,`World`,`glass_blue`],[`mist`,`Morning Mist`,`A thick, mysterious fog rolls in.`,`World`,`wool_lightgray`],[`safari`,`Safari Animals`,`Pandas, penguins, bunnies, horses and ducks join the other animals.`,`World`,`carrot`],[`giant`,`Giant Animals`,`Every animal grows to twice its size.`,`Fun`,`hay`],[`tiny`,`Tiny Animals`,`Every animal shrinks to pocket size.`,`Fun`,`wheat_seeds`],[`bouncy`,`Bouncy Wool`,`Wool is a trampoline: land on it and bounce back up.`,`Fun`,`wool_pink`],[`kitty`,`Kitty the Cat`,`A grey cat with a blue collar follows you everywhere.`,`Fun`,`raw_chicken`],[`pup`,`Pup the Dog`,`A loyal brown puppy follows you everywhere.`,`Fun`,`raw_meat`],[`robo`,`Robo Pal`,`A friendly robot player walks along with you.`,`Fun`,`battery`],[`news`,`Village News`,`Funny headlines from the villagers pop up while you play.`,`Fun`,`bookshelf`]],Qm={day:`night`,night:`day`,snow:`rain`,rain:`snow`,giant:`tiny`,tiny:`giant`},$m=[`Farmer finds a carrot as tall as a house.`,`Sheep seen jumping over the moon. Twice.`,`Local chicken crosses road. Nobody knows why.`,`Weather today: sunny, with a small chance of falling sand.`,`Trader swears the emeralds are fresh.`,`Blacksmith forgets where the anvil is. It was under the hat.`,`New world record: 64 cookies eaten before lunch.`,`Fox borrows a scarf and will not give it back.`,`Miner digs straight down. Finds the sky.`,`Village votes: Fridays are now called Block Days.`,`Cow wins the hide-and-seek championship.`,`Lost: one pickaxe. Found: three pickaxes.`,`Baker invents the square loaf. Everyone is impressed.`,`Pig spotted practising for the long jump.`,`Librarian asks everyone to please stop shouting "timber".`,`Tonight: a very fine moon. Do not miss it.`],eh=[[`Builder Kit`,`Walls, windows, stairs and a door for your first house.`,[[`oak_planks`,64],[`stone_bricks`,64],[`glass_white`,64],[`oak_stairs`,64],[`oak_slab`,64],[`oak_door`,4],[`torch`,64],[`chest`,4]]],[`Knight Kit`,`Full diamond armour, a sword and golden apples.`,[[`diamond_helmet`,1],[`diamond_chestplate`,1],[`diamond_leggings`,1],[`diamond_boots`,1],[`diamond_sword`,1],[`golden_apple`,8]]],[`Farmer Kit`,`Everything for a farm.`,[[`iron_hoe`,1],[`wheat_seeds`,32],[`carrot`,16],[`potato`,16],[`water_bucket`,1],[`oak_sapling`,8],[`cherry_sapling`,8],[`wheat`,16]]],[`Inventor Kit`,`Wires, switches, lamps and doors for machines.`,[[`wire`,64],[`lever`,8],[`button`,8],[`plate`,8],[`signal_lamp`,16],[`battery`,8],[`steel_door`,4],[`boom`,8]]],[`Explorer Kit`,`Gateways to the other dimensions and supplies for the trip.`,[[`gateway_ember`,2],[`gateway_sky`,2],[`torch`,64],[`bread`,32],[`emerald_pickaxe`,1],[`water_bucket`,1],[`oak_door`,2]]],[`Miner Kit`,`The best tools for digging deep.`,[[`obsidian_pickaxe`,1],[`obsidian_shovel`,1],[`obsidian_axe`,1],[`torch`,64],[`cooked_meat`,16],[`iron_helmet`,1],[`bucket`,2]]],[`Treasure Kit`,`A pile of gems and gold for trading.`,[[`emerald`,64],[`diamond`,32],[`ruby`,32],[`sapphire`,32],[`amethyst`,32],[`topaz`,32],[`gold_ingot`,32]]],[`Decorator Kit`,`Lamps, colours and flowers.`,[[`lamp_white`,32],[`lamp_yellow`,32],[`wool_red`,64],[`wool_blue`,64],[`tiles_white`,64],[`bookshelf`,16],[`flower_red`,16],[`flower_blue`,16]]],[`Feast Kit`,`A table full of food.`,[[`bread`,32],[`cooked_meat`,32],[`cooked_chicken`,32],[`golden_apple`,8],[`cookie`,32],[`apple`,32],[`baked_potato`,32]]],[`Rainbow Kit`,`Concrete in eight bright colours.`,[[`concrete_red`,64],[`concrete_orange`,64],[`concrete_yellow`,64],[`concrete_lime`,64],[`concrete_cyan`,64],[`concrete_blue`,64],[`concrete_purple`,64],[`concrete_pink`,64]]],[`Gem Armour Kit`,`Emerald, ruby and sapphire armour to mix.`,[[`emerald_helmet`,1],[`emerald_chestplate`,1],[`ruby_leggings`,1],[`ruby_boots`,1],[`sapphire_helmet`,1],[`sapphire_chestplate`,1],[`amethyst_leggings`,1],[`topaz_boots`,1]]],[`Castle Kit`,`Stone, towers and banners for a fortress.`,[[`deepstone_bricks`,64],[`stone_bricks_stairs`,64],[`stone_bricks_slab`,64],[`basalt_bricks`,64],[`steel_door`,2],[`wool_red`,32],[`torch`,64],[`lever`,4]]],[`Lumberjack Kit`,`Logs and planks of the four new woods.`,[[`walnut_log`,64],[`redwood_log`,64],[`ebony_log`,64],[`frostwood_log`,64],[`walnut_planks`,64],[`redwood_planks`,64],[`ebony_planks`,64],[`frostwood_planks`,64]]],[`Climber Kit`,`Ladders, scaffolds, ropes and chains.`,[[`oak_ladder`,64],[`iron_ladder`,64],[`scaffold`,64],[`rope`,64],[`chain`,64],[`ivy`,64]]],[`Farmyard Kit`,`Fences, gates and hay for an animal pen.`,[[`oak_fence`,64],[`oak_gate`,8],[`hay`,32],[`wheat`,32],[`carrot`,16],[`lantern`,8],[`water_bucket`,1]]],[`Door Kit`,`Doors of many woods, and trapdoors too.`,[[`birch_door`,2],[`pine_door`,2],[`cherry_door`,2],[`walnut_door`,2],[`redwood_door`,2],[`ebony_door`,2],[`frostwood_door`,2],[`oak_trapdoor`,8]]],[`Furniture Kit`,`Tables, chairs, stools, carpets and lanterns.`,[[`oak_table`,8],[`oak_chair`,16],[`oak_stool`,16],[`walnut_table`,8],[`walnut_chair`,16],[`carpet_red`,32],[`lantern`,16],[`bookshelf`,16]]],[`Greenhouse Kit`,`Glass panes, new saplings and flowers.`,[[`pane_white`,64],[`glass_white`,64],[`walnut_sapling`,8],[`redwood_sapling`,8],[`ebony_sapling`,8],[`frostwood_sapling`,8],[`flower_pink`,16],[`moss`,32]]],[`Stonemason Kit`,`The new bricks with their walls and stairs.`,[[`mossy_stone_bricks`,64],[`red_sandstone`,64],[`mud_bricks`,64],[`dark_bricks`,64],[`dark_bricks_wall`,64],[`mud_bricks_stairs`,64],[`red_sandstone_slab`,64],[`mossy_stone_bricks_wall`,64]]],[`Animal Friend Kit`,`Treats to feed the animals.`,[[`wheat`,64],[`carrot`,64],[`apple`,32],[`wheat_seeds`,64],[`hay`,16]]]],th=[[`creative`,`Creative Playground`,`Fly around and build with every block, tool and gem.`,{mode:`creative`}],[`classic`,`Classic Adventure`,`Hills, forests and caves. Survival with a starter kit.`,{mode:`survival`}],[`flat`,`Flat Builder World`,`Perfectly flat grass as far as you can see — made for giant builds.`,{mode:`creative`,flat:!0}],[`village`,`Village Start`,`Wake up next to a village with traders and treasure chests.`,{mode:`survival`,village:!0}],[`cherry`,`Cherry Grove`,`Start among pink blossom trees.`,{mode:`creative`,biome:8}],[`maple`,`Maple Forest`,`Start in a red and orange autumn forest.`,{mode:`creative`,biome:9}],[`snow`,`Snowfield`,`Start in the frozen north.`,{mode:`survival`,biome:5}],[`desert`,`Desert`,`Sand, sandstone and cactus all around.`,{mode:`survival`,biome:4}],[`mountain`,`Mountain Peaks`,`Start high up between snowy summits.`,{mode:`creative`,biome:7}],[`savanna`,`Savanna`,`Golden grass and acacia trees.`,{mode:`survival`,biome:6}],[`beach`,`Beach Holiday`,`Start on the sand by the sea.`,{mode:`creative`,biome:1}],[`night`,`Spooky Night`,`Survival that begins at midnight. Bring a torch!`,{mode:`survival`,time:.6}],[`wonder`,`Wonder Woods`,`A forest of every tree there is: walnut, redwood, ebony, frostwood and more.`,{mode:`creative`,biome:3,wild:!0}],[`forest`,`Deep Forest`,`Start under tall oaks and birches.`,{mode:`survival`,biome:3}],[`plains`,`Sunny Plains`,`Wide open meadows full of animals.`,{mode:`creative`,biome:2}],[`flatsurvival`,`Flat Survival`,`Flat land and survival rules: build a base from nothing.`,{mode:`survival`,flat:!0}],[`villagecreative`,`Creative Village`,`Start in a village with every block in your bag.`,{mode:`creative`,village:!0}],[`sunset`,`Sunset Beach`,`Start on the sand as the sun goes down.`,{mode:`creative`,biome:1,time:.47}]],nh=[[`natural`,`Natural`,``,`#6fb7ff,#58b368`],[`vivid`,`Vivid`,`saturate(1.35) contrast(1.06)`,`#3aa0ff,#2fc24f`],[`soft`,`Soft Pastel`,`saturate(.8) brightness(1.08) contrast(.94)`,`#a9cdf0,#9ccea4`],[`gold`,`Golden Hour`,`sepia(.28) saturate(1.3)`,`#f3c27a,#9bb04f`],[`frost`,`Frosty`,`hue-rotate(-12deg) saturate(1.1) brightness(1.04)`,`#7fd0ff,#4fc79a`],[`candy`,`Candy`,`hue-rotate(18deg) saturate(1.6)`,`#7f8cff,#3fd08a`],[`comic`,`Comic Book`,`contrast(1.32) saturate(1.45)`,`#1f8fff,#1fb53a`],[`moon`,`Moonlight`,`brightness(.86) saturate(.7) hue-rotate(-18deg)`,`#5a7ea8,#4a7f78`],[`alien`,`Alien Planet`,`hue-rotate(95deg) saturate(1.2)`,`#b06bff,#4f8cff`],[`photo`,`Old Photo`,`sepia(.75) contrast(1.05)`,`#d8c29a,#a8925f`],[`mono`,`Black & White`,`grayscale(1) contrast(1.15)`,`#c8c8c8,#6f6f6f`],[`crisp`,`Crystal Clear`,`contrast(1.14) saturate(1.12) brightness(1.03)`,`#58b0ff,#3fae58`],[`sunset`,`Sunset Glow`,`sepia(.35) saturate(1.7) hue-rotate(-14deg)`,`#ff9a5a,#c9655a`],[`ocean`,`Deep Ocean`,`hue-rotate(-28deg) saturate(1.25) brightness(.96)`,`#3fb7d8,#2f8f9a`],[`neon`,`Neon Night`,`saturate(2.1) contrast(1.22) brightness(.92)`,`#00d0ff,#9b4dff`],[`autumn`,`Autumn`,`hue-rotate(-42deg) saturate(1.35) sepia(.15)`,`#f0b060,#d8742a`],[`dream`,`Dreamy`,`saturate(1.3) brightness(1.12) contrast(.88) hue-rotate(8deg)`,`#c8b8ff,#ffc8e8`],[`retro`,`Retro Game`,`contrast(1.5) saturate(.55) sepia(.3)`,`#9aa86a,#5a6a3a`],[`cosy`,`Cosy Evening`,`sepia(.22) brightness(.94) saturate(1.15)`,`#f2c890,#8a9a5a`],[`storm`,`Stormy`,`saturate(.55) brightness(.82) contrast(1.12)`,`#7a8798,#566a5a`]],rh=[[`a`,`wings`],[`p`,`Dragon`],[`a`,`buddy`],[`w`,`creative`],[`k`,`Knight Kit`],[`a`,`jet`],[`p`,`Ninja`],[`l`,`vivid`],[`a`,`miner`],[`w`,`village`]],ih=[[`p`,`Winter Holiday`],[`a`,`safari`],[`w`,`wonder`],[`p`,`Dino`],[`a`,`robo`],[`k`,`Door Kit`],[`p`,`Sweetheart`],[`a`,`snow`],[`l`,`crisp`],[`p`,`Denim`],[`a`,`kitty`],[`k`,`Lumberjack Kit`],[`p`,`Monkey`],[`a`,`bouncy`],[`w`,`sunset`],[`p`,`Frost`]],$=(e,t=document)=>t.querySelector(e),ah=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),oh={bench:`Workbench`,furnace:`Furnace`},sh=[[`dist`,`View distance`,4,16,1],[`fov`,`Field of view`,55,110,1],[`sens`,`Mouse sensitivity`,.3,2.5,.1],[`volume`,`Sound volume`,0,1,.05],[`padSens`,`Controller look speed`,.4,2.5,.1],[`scale`,`Menu size`,.8,1.3,.05]],ch=[[`tone`,`Skin`],[`hair`,`Hair`],[`top`,`Top`],[`bottom`,`Bottoms`],[`shoes`,`Shoes`],[`accent`,`Accent`]],lh=[`Building`,`Pieces`,`Equipment`,`Items`,`Nature`],uh={Building:`bricks`,Pieces:`oak_stairs`,Equipment:`diamond_pickaxe`,Items:`apple`,Nature:`oak_sapling`,All:`glass_white`},dh=[[`auto`,`Automatic`],[`sharp`,`Sharpest`],[`balanced`,`Balanced`],[`fast`,`Fastest`]],fh=e=>{let t=e.cat,n=e.name;return t===`Tools`||t===`Armor`?`Equipment`:t===`Pieces`?`Pieces`:t===`Items`||t===`Food`||t===`Power`||t===`Farming`||t===`Ores & Gems`&&!e.block?`Items`:t===`Nature`||t===`Plants`||/_(ore|leaves|log)$/.test(n)?`Nature`:`Building`},ph=[[/_stairs$/,`Stairs`],[/_slab$/,`Slabs`],[/^wool_/,`Wool`],[/^concrete_/,`Concrete`],[/^terracotta_/,`Terracotta`],[/^tiles_/,`Tiles`],[/^glass_/,`Glass`],[/^lamp_/,`Lamps`],[/_ladder$/,`Ladders`],[/_fence$/,`Fences`],[/_gate$/,`Gates`],[/_wall$/,`Walls`],[/^pane_/,`Glass Panes`],[/_trapdoor$/,`Trapdoors`],[/_door$/,`Doors`],[/^carpet_/,`Carpets`],[/_column$/,`Columns`],[/_table$/,`Tables`],[/_stool$/,`Stools`],[/_chair$/,`Chairs`],[/_planks$/,`Planks`],[/_log$/,`Logs`],[/_leaves$/,`Leaves`],[/_sapling$/,`Saplings`],[/^flower_/,`Flowers`],[/^mushroom_/,`Mushrooms`],[/_ore$/,`Ores`],[/_block$/,`Gem & Metal Blocks`],[/_bricks$/,`Bricks`],[/_polished$/,`Polished Stone`],[/_pickaxe$/,`Pickaxes`],[/_axe$/,`Axes`],[/_shovel$/,`Shovels`],[/_sword$/,`Swords`],[/_hoe$/,`Hoes`],[/_helmet$/,`Helmets`],[/_chestplate$/,`Chestplates`],[/_leggings$/,`Leggings`],[/_boots$/,`Boots`]],mh=e=>{for(let[t,n]of ph)if(t.test(e))return n;return null},hh=[[`home`,`Featured`],[`skins`,`Skin Packs`],[`addons`,`Add-Ons`],[`kits`,`Kits`],[`worlds`,`Worlds`],[`looks`,`Looks`],[`favs`,`♥ Favourites`]],gh={a:22,k:12,w:12,l:11},_h=[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`],vh={creative:`#4cc3ff,#7df0a8`,classic:`#5aa9e6,#3f8f4f`,flat:`#8fd0ff,#58b368`,village:`#f0c27a,#8a5a3a`,cherry:`#ffb7d5,#f48fb1`,maple:`#ffb347,#c0392b`,snow:`#dff3ff,#9fc4e8`,desert:`#ffe29a,#e0a85a`,mountain:`#b9c6d8,#6b7a90`,savanna:`#e8d27a,#9a8a3a`,beach:`#7fd8ff,#ffe9a8`,night:`#1a2148,#4a3a7a`,wonder:`#7fd0e8,#a8442e`,forest:`#6fb7ff,#2f6f3a`,plains:`#8fd0ff,#9ad05a`,flatsurvival:`#9ac0e0,#6a9a4a`,villagecreative:`#ffd89a,#6aa85a`,sunset:`#ff9a5a,#7a4a8a`},yh=`village`,bh=(e,t,n)=>`<i class="art pic" style="background:url(thumbs/${e}.jpg) center/cover,linear-gradient(160deg,${t})${n?`;filter:`+n:``}"></i>`,xh=(e,t=``)=>`<div class="top"><button class="backb" data-a="back">‹ Back</button><h2>${e}</h2><small>${t}</small></div>`,Sh=`<b>Left stick</b> move · <b>Right stick</b> look · <b>✕</b> jump (double-tap to fly) · <b>○</b> sneak / fly down · <b>L3</b> sprint<br><b>R2</b> break / hit · <b>L2</b> place / use · <b>L1 R1</b> choose item · <b>△</b> inventory · <b>□</b> crafting<br><b>D-pad ↑</b> camera · <b>←</b> pick block · <b>↓</b> fly · <b>OPTIONS</b> pause`,Ch=`
<div id="hud" class="hidden">
  <div id="cross"></div><div id="hint">Click to play</div><div id="dmg"></div>
  <div id="bars"><div class="bar hp"><i></i></div><div class="bar food"><i></i></div></div>
  <div id="hname"></div><div id="nav" class="hidden"></div><div id="hotbar"></div><div id="dbg" class="hidden"></div>
</div>
<div id="title" class="screen"><div class="panel hero">
  <h1 class="logo">Fine<b>craft</b></h1><p class="sub">Your world. Everything unlocked.</p>
  <div class="tiles">
    <button class="tile play" data-a="go" data-to="play"><i>▶</i><b>Play</b><small>Open or make a world</small></button>
    <button class="tile" data-a="go" data-to="dress"><i>👕</i><b>Dressing Room</b><small>Choose your character</small></button>
    <button class="tile" data-a="go" data-to="lib"><i>🎁</i><b>Library</b><small>Skins, add-ons, kits — all free</small></button>
    <button class="tile" data-a="go" data-to="settings"><i>⚙️</i><b>Settings</b><small>Sound, picture, controls</small></button>
  </div>
  <p id="a2hs" class="help hidden">To keep Finecraft on this device: tap <b>Share</b>, then <b>Add to Home Screen</b>. It then opens full screen and works without internet.</p>
</div></div>
<div id="play" class="screen hidden"><div class="panel">
  ${xh(`Play`)}
  <div id="worlds"></div>
  <button class="big" data-a="go" data-to="newworld">+ New World</button>
  <div class="row" id="joinrow"><input id="lanaddr" placeholder="Friend's game code, or Wi-Fi address" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false"><button data-a="join">Join friend</button></div>
</div></div>
<div id="newworld" class="screen hidden"><div class="panel wide">
  ${xh(`New World`,`Pick where to start`)}
  <div id="tpls" class="cards scroll"></div>
  <div class="row"><label class="grow">World name<input id="wname" maxlength="30"></label><label>Mode<select id="wmode"><option value="creative">Creative — fly, unlimited everything</option><option value="survival">Survival — gather, craft, explore</option></select></label><label>Seed (optional)<input id="wseed" maxlength="30" placeholder="surprise me"></label></div>
  <button class="big" data-a="create">Create &amp; Play</button>
</div></div>
<div id="loading" class="screen hidden"><div class="panel"><h2>Building your world…</h2><div class="pbar"><i></i></div></div></div>
<div id="pause" class="screen hidden"><div class="panel">
  <h2>Paused</h2>
  <button class="big" data-a="resume">Resume</button>
  <div class="row"><button data-a="go" data-to="dress">Dressing Room</button><button data-a="go" data-to="lib">Library</button><button data-a="go" data-to="settings">Settings</button></div>
  <button data-a="mode"></button>
  <div class="row"><button data-a="day">Set day</button><button data-a="night">Set night</button></div>
  <div class="row"><button data-a="online">Play together with a code</button><button data-a="lan">Play together on Wi-Fi</button></div><p id="laninfo" class="help hidden"></p>
  <button data-a="quit">Save &amp; quit</button>
  <p class="help kb"><b>WASD</b> move · <b>Space</b> jump (double-tap to fly) · <b>Shift</b> sneak / fly down · <b>Ctrl</b> or <b>R</b> sprint<br><b>Left click</b> break / hit · <b>Right click</b> place / use · <b>Middle click</b> pick block<br><b>1-9</b> / wheel select · <b>E</b> inventory · <b>V</b> camera · <b>F</b> fly · <b>P</b> photo · <b>F3</b> info · <b>F11</b> fullscreen</p>
  <p class="help gp">${Sh}</p>
</div></div>
<div id="settings" class="screen hidden"><div class="panel">
  ${xh(`Settings`)}
  ${sh.map(([e,t,n,r,i])=>`<label>${t} <output data-o="${e}"></output><input type="range" data-set="${e}" min="${n}" max="${r}" step="${i}"></label>`).join(``)}
  <label>Player name (shown to friends)<input id="pname" maxlength="16"></label>
  <button data-a="quality" id="qual"></button>
  <p class="help">Automatic draws the sharpest picture this device can show smoothly.</p>
  <label class="chk"><input type="checkbox" data-set="shadows"> Sun shadows</label>
  <label class="chk"><input type="checkbox" data-set="autoJump"> Auto-jump up single blocks</label>
  <p class="help"><b>PS5 controller:</b> plug it in with a USB-C cable (or pair it with Bluetooth), then press any button.<br>${Sh}</p>
  <button class="big" data-a="back">Done</button>
</div></div>
<div id="dress" class="screen hidden"><div class="panel wide">
  ${xh(`Dressing Room`,`5 characters · ${Zf.length} skins · ${wp} clothes to mix`)}
  <div class="split">
    <div class="col side"><div class="pvslot"></div><b class="skinname"></b><small id="skinfrom"></small></div>
    <div class="col grow">
      <div class="chars" id="chars"></div>
      <button class="big" data-a="costume">Change Skin</button>
      <div class="row"><button data-a="mix">Mix &amp; Match Clothes</button><button data-a="packs">Skin Packs</button><button class="danger" data-a="resetchar">Reset this character</button></div>
      <h3>Featured skins</h3><div class="grid skins flat" id="featskins"></div>
    </div>
  </div>
</div></div>
<div id="skins" class="screen hidden"><div class="panel wide">
  ${xh(`Wardrobe`,`${Zf.length} skins · ${wp} clothes &amp; accessories`)}
  <div class="split">
    <div class="col grow">
      <div class="tabs" id="wtabs"><button data-wtab="costumes">Skins</button>${Cp.map(([e,t])=>`<button data-wtab="${e}">${t}</button>`).join(``)}<input id="sq" placeholder="Search skins…"></div>
      <div id="skingrid" class="grid skins"></div>
      <div id="wpane" class="col hidden"><div id="wgrid" class="grid skins"></div><div id="wcols" class="swatches"></div></div>
    </div>
    <div class="col side"><div class="pvslot"><canvas id="pv" width="260" height="340"></canvas></div><b class="skinname"></b>
      <div class="cols">${ch.map(([e,t])=>`<label>${t}<input type="color" data-col="${e}"></label>`).join(``)}</div>
      <button class="big" data-a="back">Done</button></div>
  </div>
</div></div>
<div id="lib" class="screen hidden"><div class="panel wide">
  ${xh(`Library`,`${Zf.length} skins · ${Zm.length} add-ons · ${eh.length} kits · ${th.length} worlds · ${nh.length} looks — all free`)}
  <div class="tabs" id="ltabs">${hh.map(([e,t])=>`<button data-a="ltab" data-id="${e}">${t}</button>`).join(``)}<input id="lq" placeholder="Search the Library…"></div>
  <div id="libbody" class="scroll"></div>
</div></div>
<div id="inv" class="screen hidden"><div class="panel wide inv">
  <button class="backb invback" data-a="back">‹ Back</button>
  <div class="split"><div id="invtop" class="col grow"></div><div id="invside" class="col"></div></div>
  <div id="tip"></div><div id="invslots"></div>
</div></div>
<div id="padbar"></div>
<div id="cursor"></div><div id="toast"></div>
`,wh=class{constructor(e){this.g=e,this.open=`title`,this.prev=`title`,this.cursor=null,this.cat=`All`,this.q=``,this.station=null,this.sq=``,this.toastT=0,this.nameT=0,this.pv=null,this.box=null,this.trade=null,this.wtab=`costumes`,this.thumbQ=[],this.wQ=[],this.th=null,this.tc=new Map,this.cat=`Building`,this.exp=new Set,this.cg=Array(9).fill(null),this.ltab=`home`,this.lq=``,this.book=!1,this.half=!1,this.pack=null,this.lkey=``,this.tpl=`creative`,this.list=[];let t=$(`#ui`);t.innerHTML=Ch,t.addEventListener(`click`,e=>this.click(e,!1)),t.addEventListener(`contextmenu`,e=>{e.preventDefault(),this.click(e,!0)}),t.addEventListener(`input`,e=>this.input(e)),t.addEventListener(`change`,t=>{t.target.dataset.set===`scale`&&e.applySettings()}),t.addEventListener(`mouseover`,e=>this.hover(e.target)),addEventListener(`mousemove`,e=>this.hover(null,e.clientX,e.clientY)),this.syncSettings(),this.worlds(),location.protocol===`https:`&&($(`#lanaddr`).placeholder=`Friend's game code, e.g. KSGXK`,navigator.standalone===!1&&$(`#a2hs`).classList.remove(`hidden`)),location.port===`25599`&&($(`#lanaddr`).value=location.host,$(`[data-a=join]`).classList.add(`big`),this.show(`play`))}hover(e,t,n){if(e){let t=e.closest?.(`[data-tip]`);$(`#tip`).textContent=t?t.dataset.tip:``}if(t!=null){let e=this.g.settings.scale||1;$(`#cursor`).style.transform=`translate(${t/e-22}px,${n/e-22}px)`}}show(e){let t=this.g;this.open===`inv`&&e!==`inv`&&this.stash();for(let t of document.querySelectorAll(`.screen`))t.classList.toggle(`hidden`,t.id!==e);if(this.open=e,$(`#hud`).classList.toggle(`hidden`,!t.playing),e){document.exitPointerLock?.();let e=t.input;e.keys={},e.mouse.l=e.mouse.r=!1}e===`pause`?(this.lanInfo(),$(`[data-a=mode]`).textContent=t.player.mode===`creative`?`Mode: Creative — switch to Survival`:`Mode: Survival — switch to Creative`):e===`play`?this.worlds():e===`newworld`?($(`#wseed`).value=``,this.renderNew()):e===`skins`?this.openSkins():e===`dress`?this.openDress():e===`lib`&&this.renderLib();let n=e===`lib`||e===`skins`||e===`inv`?`<span><b>L1 R1</b>Tabs</span>`:e===`dress`?`<span><b>L1 R1</b>Character</span>`:``,r=t.player?.mode===`creative`&&!this.box&&this.trade===null;$(`#padbar`).innerHTML=!e||e===`loading`?``:e===`inv`?`<span><b>✕</b>Take</span><span><b>□</b>Take half</span><span><b>△</b>Quick move</span>${n}${r?`<span><b>L3</b>Recipe book</span>`:``}<span><b>○</b>Exit</span>`:`<span><b>D-pad</b>Move</span><span><b>✕</b>Select</span>${e===`lib`?`<span><b>□</b>Favourite</span>`:``}${n}${e===`title`?``:`<span><b>○</b>Back</span>`}`}stash(){let e=this.g.player;if(e)for(let t of[this.cursor,...this.cg])t&&e.mode!==`creative`&&e.give(t.id,t.n);this.cg.fill(null),this.setCursor(null)}close(){if(this.show(null),!this.g.touch.on&&!this.g.pad.active)try{this.g.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}}back(){let e=this.g,t=this.open,n=e.playing?`pause`:`title`;t===`lib`&&this.pack!=null?(this.pack=null,this.renderLib()):t===`skins`?this.show(`dress`):t===`newworld`?this.show(e.playing?`lib`:`play`):t===`settings`||t===`dress`||t===`lib`||t===`play`?this.show(n):e.playing&&(t===`pause`||t===`inv`)&&this.close()}progress(e){$(`#loading .pbar i`).style.width=Math.round(e*100)+`%`}toast(e){let t=$(`#toast`);t.textContent=e,t.classList.add(`on`),this.toastT=3.5}flash(){let e=$(`#dmg`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)}toggleDebug(){$(`#dbg`).classList.toggle(`hidden`)}tick(e,t){let n=this.g,r=n.player;if(this.toastT>0&&(this.toastT-=e)<=0&&$(`#toast`).classList.remove(`on`),this.nameT>0&&(this.nameT-=e)<=0&&$(`#hname`).classList.remove(`on`),n.playing){let e=r.mode===`survival`;$(`#bars`).classList.toggle(`hidden`,!e),e&&($(`.hp i`).style.width=r.health*5+`%`,$(`.food i`).style.width=r.food*5+`%`),$(`#hint`).classList.toggle(`hidden`,!!this.open||n.locked()),t&&($(`#dbg`).textContent=t);let i=$(`#nav`),a=!!n.ad.compass&&!this.open;if(i.classList.toggle(`hidden`,!a),a){let e=(n.time*24+6)%24,t=`${r.pos.x|0} · ${r.pos.y|0} · ${r.pos.z|0}  ·  facing ${_h[Math.round(Math.atan2(-Math.sin(r.yaw),Math.cos(r.yaw))/.7854)&7]}  ·  ${e|0}:${String(e%1*60|0).padStart(2,`0`)}`;i.textContent!==t&&(i.textContent=t)}}if((this.open===`skins`||this.open===`dress`||this.open===`lib`&&this.pack!=null)&&this.pv?.av&&(this.pv.av.g.rotation.y+=e*.9,this.pv.r.render(this.pv.scene,this.pv.cam)),this.open)for(let e=0;e<5;e++){let e=this.wQ.shift()||this.thumbQ.shift();if(!e)break;e[0].src=this.pic(e[1],e[2])}}async worlds(){let e=this.list=await Km();$(`#worlds`).innerHTML=e.length?e.map(e=>`<div class="world"><div><b>${ah(e.name)}</b><small>${e.mode===`creative`?`Creative`:`Survival`} · seed ${ah(e.seedText||e.seed)}</small></div><button class="big" data-a="play" data-id="${e.id}">Play</button><button class="danger" data-a="del" data-id="${e.id}">Delete</button></div>`).join(``):`<p class="sub">No worlds yet — make your first one.</p>`}renderNew(){let e=th.find(e=>e[0]===this.tpl)||th[0];this.tpl=e[0],$(`#tpls`).innerHTML=th.map(([t,n,r,i])=>`<div class="card ${t===e[0]?`sel`:``}" data-a="tpl" data-id="${t}">${bh(t,vh[t])}<b>${n}</b><small>${r}</small><em>${i.mode===`creative`?`Creative`:`Survival`}</em></div>`).join(``),$(`#wname`).value=e[1],$(`#wmode`).value=e[3].mode}async action(e,t,n){let r=this.g,i=r.settings;if(e===`go`)this.show(t.to);else if(e===`tpl`)this.tpl=t.id,this.open===`newworld`?this.renderNew():this.show(`newworld`),r.pad.active&&r.pad.setFocus($(`[data-a=create]`));else if(e===`create`){let e=th.find(e=>e[0]===this.tpl)||th[0],{mode:t,...n}=e[3],i=$(`#wseed`).value.trim(),a=$(`#wname`).value.trim()||e[1],o={id:`w`+Date.now().toString(36),name:a,seedText:i,seed:i?Tl(i):Math.random()*0x7fffffff|0,mode:$(`#wmode`).value||t,tpl:n,created:Date.now(),played:Date.now()};r.playing&&await r.quit(),await qm(o),r.start(o)}else if(e===`play`){let e=this.list.find(e=>e.id===t.id);r.playing&&await r.quit(),r.start(e)}else if(e===`del`)n.dataset.sure?(await Jm(t.id),this.worlds()):(n.dataset.sure=1,n.textContent=`Really delete?`);else if(e===`back`)this.back();else if(e===`resume`)this.close();else if(e===`mode`){let e=r.player;e.mode=e.mode===`creative`?`survival`:`creative`,e.mode===`survival`&&(e.fly=!1),r.meta.mode=e.mode,this.hotbar(),this.show(`pause`)}else if(e===`day`)r.time=.1,this.close();else if(e===`night`)r.time=.6,this.close();else if(e===`quit`)await r.quit();else if(e===`trash`)this.setCursor(null);else if(e===`join`){n.disabled=!0;try{await r.joinLan($(`#lanaddr`).value)}catch(e){this.show(`play`),this.toast(e.message)}n.disabled=!1}else if(e===`lan`||e===`online`){n.disabled=!0;try{r.net?r.stopLan():e===`lan`?await r.hostLan():await r.hostOnline()}catch(e){this.toast(e.message)}n.disabled=!1,this.lanInfo()}else if(e===`char`||e===`charprev`||e===`charnext`)r.setChar(e===`char`?+t.i:i.char+(e===`charprev`?-1:1)),this.syncSkin(),this.renderChars();else if(e===`costume`||e===`mix`)this.wtab=e===`mix`?Cp[0][0]:`costumes`,this.show(`skins`);else if(e===`packs`)this.ltab=`skins`,this.pack=null,this.lq=$(`#lq`).value=``,this.show(`lib`);else if(e===`resetchar`)i.skin=[0,37,100,220,345][i.char],i.custom=null,r.applySkin(),this.syncSkin(),this.renderChars(),this.toast(`Character ${i.char+1} wears the starter skin again.`);else if(e===`ltab`)this.ltab=t.id,this.pack=null,this.lq=$(`#lq`).value=``,this.renderLib();else if(e===`pack`)this.pack=+t.i,this.ltab=`skins`,this.lq=$(`#lq`).value=``,this.open===`lib`?this.renderLib():this.show(`lib`);else if(e===`addon`)r.ad[t.id]=!r.ad[t.id],r.ad[t.id]&&Qm[t.id]&&(r.ad[Qm[t.id]]=!1),r.saveSettings(),Fp(`pop`),this.renderLib();else if(e===`fav`){let e=i.favs,n=e.indexOf(t.k);n<0?e.push(t.k):e.splice(n,1),r.saveSettings(),Fp(`pop`),this.renderLib(),this.toast(n<0?`Added to your favourites.`:`Removed from your favourites.`)}else if(e===`book`)this.book=!this.book,this.renderInv(),this.show(`inv`);else if(e===`kit`){let e=+t.i,n=i.packed,a=n.indexOf(e);r.kit(e)?this.toast(eh[e][0]+` added to your bag!`):(a<0?n.push(e):n.splice(a,1),r.saveSettings(),Fp(`pop`),this.renderLib(),this.toast(a<0?eh[e][0]+` is packed. It will be in your bag in the next world you open.`:eh[e][0]+` unpacked.`))}else e===`quality`?(i.quality=dh[(dh.findIndex(e=>e[0]===i.quality)+1)%dh.length][0],r.autoPr=void 0,r.applySettings(),r.resize(),this.syncSettings()):e===`look`&&(i.look=t.id,r.applySettings(),this.renderLib())}lanInfo(){let e=this.g,t=$(`[data-a=online]`),n=$(`[data-a=lan]`),r=$(`#laninfo`),i=e.net&&!e.net.guest,a=i&&e.lan.room;t.classList.toggle(`hidden`,!!e.net?.guest||i&&!a),n.classList.toggle(`hidden`,!window.fcHost||!!e.net?.guest||!!a),t.textContent=a?`Stop playing together`:`Play together with a code`,n.textContent=i?`Stop playing together`:`Play together on Wi-Fi`,r.classList.toggle(`hidden`,!e.net);let o=e.net?e.net.players.size:0,s=`${o} friend${o===1?``:`s`} connected.`;a?r.innerHTML=`Game code: <b class="code">${ah(a)}</b><br>Your friend opens Finecraft (on a computer: <b>${Fm}</b>), picks <b>Play</b> and types this code.<br>${s}`:i?r.innerHTML=`Friends on the same Wi-Fi open this address in a web browser:<br>${e.lan.addresses.map(t=>`<b>http://${ah(t)}:${e.lan.port}</b>`).join(` or `)||`<b>no network found</b>`}<br>${s}`:e.net&&(r.textContent=`You are playing in a friend's world with ${o} other player(s). It is saved on the host's device.`)}click(e,t){let n=e.target.closest(`[data-a],[data-slot],[data-item],[data-r],[data-t],[data-skin],[data-cat],[data-wtab],[data-style],[data-sw],[data-grp],[data-out]`);if(!n)return;Fp(`click`);let r=n.dataset;if(t&&this.open===`lib`&&r.k)return this.action(`fav`,r,n);if(r.slot!==void 0)this.clickSlot(+r.slot,t||e.shiftKey,this.half);else if(r.out)this.takeOut(t||e.shiftKey);else if(r.grp)this.exp.delete(r.grp)||this.exp.add(r.grp),this.renderGrid();else if(r.t)this.doTrade(+r.t,e.shiftKey);else if(r.wtab)this.wtab=r.wtab,this.renderWardrobe();else if(r.style)this.wear({[this.wtab]:r.style});else if(r.sw){let e=Cp.find(e=>e[0]===this.wtab)[2],t=+r.sw;e.endsWith(`C`)?this.wear({[e]:t}):this.wear({},{[e]:t})}else r.item?this.clickItem(+r.item,t||e.shiftKey,this.half):r.r?this.craft(+r.r,e.shiftKey):r.skin?this.pickSkin(+r.skin):r.cat?(this.cat=r.cat,this.renderInv()):t||this.action(r.a,r,n)}input(e){let t=e.target,n=this.g,r=n.settings;if(t.dataset.set)r[t.dataset.set]=t.type===`checkbox`?t.checked:+t.value,t.dataset.set!==`scale`&&n.applySettings(),this.syncSettings();else if(t.id===`q`)this.q=t.value,this.renderGrid();else if(t.id===`lq`)this.lq=t.value.trim().toLowerCase(),this.pack=null,this.renderLib();else if(t.id===`pname`)r.name=t.value.trim()||`Player`,n.saveSettings();else if(t.id===`sq`){this.sq=t.value.toLowerCase();for(let e of $(`#skingrid`).children)e.classList.toggle(`hidden`,!!this.sq&&!e.dataset.tip.toLowerCase().includes(this.sq))}else t.dataset.col&&(r.custom={...n.skin(),name:`My outfit`,[t.dataset.col]:parseInt(t.value.slice(1),16)},n.applySkin(),this.syncSkin())}syncSettings(){let e=this.g.settings;for(let t of document.querySelectorAll(`[data-set]`)){let n=t.dataset.set;t.type===`checkbox`?t.checked=e[n]:(t.value=e[n],$(`[data-o=${n}]`).textContent=n===`dist`?e[n]+` chunks`:n===`volume`||n===`scale`?Math.round(e[n]*100)+`%`:e[n])}jp(e.volume),$(`#pname`).value=e.name,$(`#qual`).textContent=`Picture quality: `+(dh.find(t=>t[0]===e.quality)||dh[0])[1]}slot(e,t,n=``,r=``){let i=this.g.player.mode===`creative`;return`<div class="slot ${n}" data-slot="${t}" data-tip="${ah(e?Nl[e.id].label:r)}">${e?`<img src="${this.g.icons.url(e.id)}" draggable="false">${e.n>1&&!i?`<span>${e.n}</span>`:``}`:``}</div>`}hotbar(e){let t=this.g.player;if(t){if($(`#hotbar`).innerHTML=t.inv.slice(0,9).map((e,n)=>this.slot(e,n,n===t.sel?`sel`:``)).join(``),e){let e=t.held(),n=$(`#hname`);n.textContent=e?Nl[e.id].label:``,n.classList.add(`on`),this.nameT=1.6}this.open===`inv`&&this.renderSlots()}}setCursor(e){this.cursor=e,$(`#cursor`).innerHTML=e?`<img src="${this.g.icons.url(e.id)}">${e.n>1&&this.g.player.mode!==`creative`?`<span>${e.n}</span>`:``}`:``}openInv(e){this.stash(),this.station=e,this.box=this.trade=null,this.renderInv(),this.show(`inv`)}openChest(e,t,n){let r=this.g;this.box={k:r.chestKey(e,t,n),inv:r.chest(e,t,n,!1)},this.trade=null,this.station=null,this.renderInv(),this.show(`inv`)}openTrade(e){this.station=null,this.trade=e,this.box=null,this.renderInv(),this.show(`inv`)}chestChanged(e){if(this.open!==`inv`||this.box?.k!==e)return;let t=this.g.meta.chests[e];t?(this.box.inv=t,this.renderInv()):this.close()}renderInv(){let e=this.g.player;this.box?$(`#invtop`).innerHTML=`<div class="row"><h2>Chest</h2><small><span class="for-mouse">Click an item, then a slot · Shift-click moves a whole stack</span><span class="for-touch">Tap an item, then tap a slot</span></small></div><div class="grid inv">${this.box.inv.map((e,t)=>this.slot(e,100+t)).join(``)}</div>`:this.trade===null?e.mode===`creative`&&!this.book?($(`#invtop`).innerHTML=`<div class="tabs">${[...lh,`All`].map(e=>`<button data-cat="${e}" class="${e===this.cat?`on`:``}"><img src="${this.g.icons.url(K[uh[e]])}">${e===`All`?`All items`:e}</button>`).join(``)}<button data-a="book">📖 Recipes</button><input id="q" placeholder="Search ${Fl.length} items…" value="${ah(this.q)}"></div><div id="grid" class="grid"></div><p class="help"><span class="for-mouse">Click an item, then a slot · right-click puts it straight in your hand · </span><span class="for-touch">Tap an item, then tap a slot · </span><b>+</b> opens a group</p>`,this.renderGrid()):this.renderRecipes():this.renderTrades(),this.renderSide(),this.renderSlots()}renderGrid(){let e=this.q.toLowerCase(),t=this.g.icons,n=(e,n=``)=>`<div class="slot ${n}" data-item="${e}" data-tip="${ah(Nl[e].label)}"><img src="${t.url(e)}" draggable="false" loading="lazy"></div>`,r=Fl.filter(t=>e?Nl[t].label.toLowerCase().includes(e):this.cat===`All`||fh(Nl[t])===this.cat),i=new Map,a=new Set;if(!e)for(let e of r){let t=mh(Nl[e].name);t&&(i.has(t)||i.set(t,[]),i.get(t).push(e))}let o=``;for(let s of r){let r=e?null:mh(Nl[s].name),c=r&&i.get(r);if(!c||c.length<3){o+=n(s);continue}if(a.has(r))continue;a.add(r);let l=this.exp.has(r);o+=`<div class="slot grp ${l?`open`:``}" data-grp="${r}" data-tip="${r} (${c.length}) — ${l?`close`:`open`} this group"><img src="${t.url(c[0])}" draggable="false"><em>${l?`–`:`+`}</em></div>`,l&&(o+=c.map(e=>n(e,`sub`)).join(``))}$(`#grid`).innerHTML=o}renderSide(){let e=this.g,t=e.player,n=this.station===`bench`?9:4,r=this.match(),i=e.skin(),a=t.armor.map(e=>e?.id).join();(this.avSkin!==i||this.avArm!==a)&&(this.avSkin=i,this.avArm=a,this.avUrl=this.thumb(t.outfit())),$(`#invside`).innerHTML=`<div class="row eq"><div class="col arm">${t.armor.map((e,t)=>this.slot(e,200+t,`ghost`,_u[t][1]+` slot`)).join(``)}</div><img id="invav" src="${this.avUrl}" width="108" height="144"></div>
      <small>${this.station?oh[this.station]:`Crafting`}</small>
      <div class="row craft"><div class="grid cg ${n===9?`n3`:``}">${this.cg.slice(0,n).map((e,t)=>this.slot(e,300+t,``,`Put ingredients here`)).join(``)}</div><b>→</b><div class="slot out ${r?`ok`:``}" data-out="1" data-tip="${r?ah(Nl[r.out].label)+` — click to take it`:`What you craft appears here`}">${r?`<img src="${e.icons.url(r.out)}" draggable="false">${r.n>1?`<span>${r.n}</span>`:``}`:``}</div></div>`}match(){let e=this.station,t=this.cg.filter(Boolean).length,n=null;if(t)for(let r of Pl){if((e===`furnace`?r.station!==`furnace`:r.station&&r.station!==e)||r.ins.reduce((e,t)=>e+t[1],0)!==t)continue;let i=new Set;if([...r.ins].sort((e,t)=>(typeof e[0]==`string`)-(typeof t[0]==`string`)).every(([e,t])=>(this.cg.forEach((n,r)=>{t&&n&&!i.has(r)&&(typeof e==`string`?Il[e].includes(n.id):n.id===e)&&(i.add(r),t--)}),!t))){if(r.ins.every(e=>typeof e[0]!=`string`))return r;n||=r}}return n}takeOut(e){let t=this.g.player,n=e=>Nl[e].stack||64;for(let r=0;r<(e?64:1);r++){let i=this.match(),a=this.cursor;if(!i)break;if(e){let e=t.give(i.out,i.n);e&&(a||this.setCursor({id:i.out,n:e}),r=64)}else if(!a)this.setCursor({id:i.out,n:i.n});else if(a.id===i.out&&a.n+i.n<=n(a.id))this.setCursor({id:a.id,n:a.n+i.n});else break;this.cg.forEach((e,t)=>{e&&--e.n<=0&&(this.cg[t]=null)}),Fp(`pop`)}t.mode!==`creative`&&!this.box&&this.trade===null&&this.renderRecipes(),this.renderSide(),this.hotbar()}renderRecipes(){let e=this.g.player,t=this.g.icons,n=this.station,r=Pl.map((t,n)=>[t,n,e.mode===`creative`||t.ins.every(([t,n])=>e.count(t)>=n)]).filter(([t])=>e.mode===`creative`&&!n||(n===`furnace`?t.station===`furnace`:!t.station||t.station===n)).sort((e,t)=>t[2]-e[2]),i=e.mode===`creative`;$(`#invtop`).innerHTML=`<div class="row">${i?`<button data-a="book">‹ All items</button>`:``}<h2>${n?oh[n]:i?`Recipe book`:`Crafting`}</h2><small>${i?`In Creative every recipe is free: click one to get it`:n?``:`Place a Workbench for tools and more · a Furnace to smelt and cook`}</small></div><div class="recipes">${r.map(([e,n,r])=>`<div class="recipe ${r?`ok`:``}" data-r="${n}" data-tip="${ah(Nl[e.out].label)}${r?` — click to craft (Shift: x8)`:` — missing ingredients`}"><img src="${t.url(e.out)}"><b>${e.n>1?e.n+`× `:``}${ah(Nl[e.out].label)}</b><span>${e.ins.map(([e,n])=>`<i><img src="${t.url(typeof e==`string`?Il[e][0]:e)}">${n}</i>`).join(``)}</span></div>`).join(``)}</div>`}renderSlots(){let e=this.g.player;$(`#invslots`).innerHTML=`<div class="grid inv">${e.inv.slice(9).map((e,t)=>this.slot(e,t+9)).join(``)}</div><div class="row"><div class="grid inv hot">${e.inv.slice(0,9).map((t,n)=>this.slot(t,n,n===e.sel?`sel`:``)).join(``)}</div><button class="danger" data-a="trash" data-tip="Click with an item to throw it away">Trash</button></div>`}renderTrades(){let e=this.g.player,t=this.g.icons,n=e.mode===`creative`;$(`#invtop`).innerHTML=`<div class="row"><h2>${ef[this.trade]}</h2><small>Villagers trade for emeralds — sell them crops, ores and stone to earn more</small></div><div class="recipes">${tm[this.trade].map(([r,i,a],o)=>{let s=n||r.every(([t,n])=>e.count(K[t])>=n),c=K[i];return`<div class="recipe ${s?`ok`:``}" data-t="${o}" data-tip="${ah(Nl[c].label)}${s?` — click to trade (Shift: x8)`:` — you need more to trade`}"><img src="${t.url(c)}"><b>${a>1?a+`× `:``}${ah(Nl[c].label)}</b><span>${r.map(([e,n])=>`<i><img src="${t.url(K[e])}">${n}</i>`).join(``)}</span></div>`}).join(``)}</div>`}doTrade(e,t){let n=this.g.player,[r,i,a]=tm[this.trade][e],o=n.mode===`creative`;for(let e=0;e<(t?8:1)&&(o||r.every(([e,t])=>n.count(K[e])>=t));e++){if(!o)for(let[e,t]of r)n.take(K[e],t);n.give(K[i],a),Fp(`pop`)}this.renderTrades(),this.hotbar()}clickSlot(e,t,n){let r=this.g,i=r.player;if(this.open!==`inv`){e<9&&!this.open&&i.select(e);return}let a=e>=300?3:e>=200?2:+(e>=100),o=[i.inv,this.box?.inv,i.armor,this.cg][a],s=e-[0,100,200,300][a],c=o[s],l=this.cursor,u=e=>Nl[e].stack||64;if(n&&a!==2){if(!l&&c){let e=Math.ceil(c.n/2);this.setCursor({id:c.id,n:e}),(c.n-=e)<=0&&(o[s]=null)}else l&&(!c||c.id===l.id&&c.n<u(l.id))&&(c?c.n++:o[s]={id:l.id,n:1},this.setCursor(l.n>1?{id:l.id,n:l.n-1}:null))}else if(t&&c&&!l&&(a>1||this.box||Nl[c.id].armor)){if(a>1||a===1){o[s]=null;let e=i.give(c.id,c.n);e&&(o[s]={id:c.id,n:e})}else if(this.box){let e=this.box.inv.findIndex(e=>!e);e>=0&&(this.box.inv[e]=c,o[s]=null)}else o[s]=i.equip(c)}else if(a===2){if(l&&Nl[l.id].armor?.slot!==s)return this.toast(`Only ${[`a helmet`,`a chestplate`,`leggings`,`boots`][s]} can go here.`);o[s]=l?{id:l.id,n:1}:null,this.setCursor(c)}else if(l&&c&&l.id===c.id&&u(c.id)>1){let e=c.n+l.n;c.n=Math.min(u(c.id),e),this.setCursor(e>u(c.id)&&i.mode!==`creative`?{id:l.id,n:e-u(c.id)}:null)}else o[s]=l,this.setCursor(c);a===2&&i.armorChanged(),this.box?(r.net?.chest(this.box.k,this.box.inv),this.renderInv()):this.renderSide(),this.hotbar()}clickItem(e,t,n){let r=this.g.player,i={id:e,n:n?1:Nl[e].stack||64};t?(r.inv[r.sel]=i,this.hotbar()):this.setCursor(i)}craft(e,t){let n=this.g.player,r=Pl[e];for(let e=0;e<(t?8:1);e++){if(n.mode!==`creative`){if(!r.ins.every(([e,t])=>n.count(e)>=t))break;for(let[e,t]of r.ins)n.take(e,t)}n.give(r.out,r.n),Fp(`pop`)}this.renderRecipes(),this.hotbar()}preview(e){this.pv||={...this.stage($(`#pv`),4.1),av:null},$(`#${e} .pvslot`).append($(`#pv`)),this.syncSkin()}openDress(){this.preview(`dress`),this.renderChars()}renderChars(){let e=this.g,t=e.settings;$(`#chars`).innerHTML=`<button class="arrow" data-a="charprev">‹</button>${t.chars.map((n,r)=>`<div class="char ${r===t.char?`sel`:``}" data-a="char" data-i="${r}"><img width="72" height="96"><small>${ah(e.charSkin(r).name)}</small></div>`).join(``)}<button class="arrow" data-a="charnext">›</button>`,this.wQ=[],$(`#chars`).querySelectorAll(`img`).forEach((n,r)=>this.need(n,e.charSkin(r),t.chars[r].custom?null:t.chars[r].skin));let n=this.featured(),[r,i,a]=Qf[n],o=[0,2,4,6,8].map(e=>i+e),s=t.custom?-1:Qf.findIndex(e=>t.skin>=e[1]&&t.skin<e[1]+e[2]);$(`#skinfrom`).textContent=`This is the skin of character ${t.char+1}`+(s<0?` · your own mix`:` · from the ${Qf[s][0]} Pack`),$(`#featskins`).innerHTML=o.map(e=>`<div class="skin ${!t.custom&&t.skin===e?`sel`:``}" data-skin="${e}"><img width="72" height="96"><small>${ah(Zf[e].name)}</small></div>`).join(``)+`<div class="skin more" data-a="pack" data-i="${n}" title="Open the ${ah(r)} Pack"><b>+${a-o.length}</b><small>${ah(r)} Pack</small></div>`,$(`#featskins`).querySelectorAll(`img`).forEach((e,t)=>this.need(e,Zf[o[t]],o[t]))}need(e,t,n,r){n!=null&&this.tc.has(n)?e.src=this.tc.get(n):(r?this.thumbQ:this.wQ).push([e,t,n])}pic(e,t){if(t!=null&&this.tc.has(t))return this.tc.get(t);let n=this.thumb(e);return t!=null&&this.tc.set(t,n),n}featured(){return Math.floor(Date.now()/864e5)%Qf.length}libCard(e,t){let n=this.g,r=n.settings,i=n.icons,a=e+`:`+t,o=``,s,c,l,u,d,f;if(e===`p`){let e=Qf[t];if(!e)return``;o=`pack`,s=`data-a="pack" data-i="${t}"`,c=`<span class="fan" data-p="${t}"><img><img><img></span>`,l=e[0]+` Pack`,u=e[2]+` skins`,d=`FREE`,f=t>=40}else if(e===`a`){let e=Zm.findIndex(e=>e[0]===t),r=Zm[e];if(!r)return``;o=n.ad[t]?`sel`:``,s=`data-a="addon" data-id="${t}"`,c=`<img src="${i.url(K[r[4]])}">`,l=r[1],u=r[2],d=n.ad[t]?`ON`:`OFF`,f=e>=gh.a}else if(e===`k`){let e=eh[t];if(!e)return``;let a=!n.playing&&r.packed.includes(t);o=a?`sel`:``,s=`data-a="kit" data-i="${t}"`,c=`<span class="icons">${e[2].map(([e])=>`<img src="${i.url(K[e])}">`).join(``)}</span>`,l=e[0],u=e[1],d=a?`PACKED`:`GET`,f=t>=gh.k}else if(e===`w`){let e=th.findIndex(e=>e[0]===t),n=th[e];if(!n)return``;s=`data-a="tpl" data-id="${t}"`,c=bh(t,vh[t]),l=n[1],u=n[2],d=n[3].mode===`creative`?`Creative`:`Survival`,f=e>=gh.w}else{let e=nh.findIndex(e=>e[0]===t),n=nh[e];if(!n)return``;o=r.look===t?`sel`:``,s=`data-a="look" data-id="${t}"`,c=bh(yh,n[3],n[2]),l=n[1],u=t===`natural`?`The world as it is.`:`The same view with this look switched on.`,d=r.look===t?`ON`:`USE`,f=e>=gh.l}return`<div class="card ${o}" ${s} data-k="${a}">${c}<b>${ah(l)}</b><small>${ah(u)}</small><em>${d}</em>${f?`<u>NEW</u>`:``}<span class="heart ${r.favs.includes(a)?`on`:``}" data-a="fav" data-k="${a}" title="Favourite">♥</span></div>`}renderLib(){let e=this.g.settings,t=this.ltab,n=$(`#libbody`),r=this.lq,i=t+this.pack+r,a=i===this.lkey?n.scrollTop:0;this.lkey=i,this.wQ=[],n.contains($(`#pv`))&&$(`#skins .pvslot`).append($(`#pv`));for(let e of $(`#ltabs`).children)e.classList.toggle(`on`,!r&&e.dataset.id===t);let o=([e,t])=>e===`p`?[e,Qf.findIndex(e=>e[0]===t)]:e===`k`?[e,eh.findIndex(e=>e[0]===t)]:[e,t],s=e=>`<div class="cards">${e.map(([e,t])=>this.libCard(e,t)).join(``)}</div>`,c=t=>`<div class="skin ${!e.custom&&e.skin===t?`sel`:``}" data-skin="${t}"><img width="72" height="96" data-s="${t}"><small>${ah(Zf[t].name)}</small></div>`,l={p:Qf.map((e,t)=>[`p`,t]),a:Zm.map(e=>[`a`,e[0]]),k:eh.map((e,t)=>[`k`,t]),w:th.map(e=>[`w`,e[0]]),l:nh.map(e=>[`l`,e[0]])},u;if(r){let e=([e,t])=>(e===`p`?Qf[t][0]+` skin pack`:e===`a`?Zm.find(e=>e[0]===t).slice(1,4).join(` `)+` add-on`:e===`k`?eh[t][0]+` `+eh[t][1]:e===`w`?th.find(e=>e[0]===t).slice(1,3).join(` `)+` world`:nh.find(e=>e[0]===t)[1]+` look`).toLowerCase(),t=Object.values(l).flat().filter(t=>e(t).includes(r)),n=Zf.map((e,t)=>t).filter(e=>Zf[e].name.toLowerCase().includes(r)).slice(0,24);u=t.length||n.length?`${t.length?s(t):``}${n.length?`<h3>Skins</h3><div class="grid skins flat">${n.map(c).join(``)}</div>`:``}`:`<p class="sub">Nothing found. Try another word, like "dragon", "jump" or "castle".</p>`}else if(t===`skins`&&this.pack!=null){let[t,n,r]=Qf[this.pack],i=`p:`+this.pack;u=`<div class="split"><div class="col grow"><div class="row"><h2>${ah(t)} Pack</h2><small>${r} skins · pick one for character ${e.char+1}</small><span class="heart big ${e.favs.includes(i)?`on`:``}" data-a="fav" data-k="${i}" title="Favourite">♥</span></div><div class="grid skins flat">${Array.from({length:r},(e,t)=>c(n+t)).join(``)}</div></div>
        <div class="col side"><div class="pvslot"></div><b class="skinname"></b><p class="help">Pick a skin on the left to see how it looks on your character!</p><button data-a="go" data-to="dress">Go to Dressing Room</button></div></div>`}else if(t===`home`){let t=this.featured(),n=e.favs.map(e=>e.split(`:`)).map(([e,t])=>[e,e===`p`||e===`k`?+t:t]);u=`<div class="card hero" data-a="pack" data-i="${t}"><span class="fan" data-p="${t}"><img><img><img><img><img></span><div class="col"><small>FEATURED TODAY</small><h2>${ah(Qf[t][0])} Pack</h2><small>${Qf[t][2]} skins to wear · a new pack is featured every day</small></div><em>OPEN</em></div>
        <h3>New</h3>${s(ih.slice(0,8).map(o))}<h3>Most popular</h3>${s(rh.slice(0,8).map(o))}${n.length?`<h3>Your favourites</h3>${s(n)}`:``}
        <h3>Browse</h3><div class="row wrap"><button data-a="ltab" data-id="skins">${Qf.length} Skin Packs</button><button data-a="ltab" data-id="addons">${Zm.length} Add-Ons</button><button data-a="ltab" data-id="kits">${eh.length} Kits</button><button data-a="ltab" data-id="worlds">${th.length} Worlds</button><button data-a="ltab" data-id="looks">${nh.length} Looks</button><button data-a="go" data-to="dress">Go to Dressing Room</button></div>`}else if(t===`favs`){let t=e.favs.map(e=>e.split(`:`)).map(([e,t])=>[e,e===`p`||e===`k`?+t:t]);u=t.length?s(t):`<p class="sub">Nothing here yet. Tap the ♥ on anything in the Library (controller: □) to keep it here.</p>`}else u=t===`skins`?`<h3>New skin packs</h3>${s(l.p.slice(40))}<h3>All skin packs</h3>${s(l.p.slice(0,40))}`:t===`addons`?[...new Set(Zm.map(e=>e[3]))].map(e=>`<h3>${e}</h3>${s(l.a.filter(t=>Zm.find(e=>e[0]===t[1])[3]===e))}`).join(``):s(l[{kits:`k`,worlds:`w`,looks:`l`}[t]]);n.innerHTML=u,n.scrollTop=a,n.querySelectorAll(`.fan`).forEach(e=>[...e.children].forEach((t,n,r)=>{let i=Qf[+e.dataset.p][1]+(r.length>3?[1,3,5,7,9]:[1,5,9])[n];this.need(t,Zf[i],i)})),n.querySelectorAll(`img[data-s]`).forEach(e=>this.need(e,Zf[+e.dataset.s],+e.dataset.s)),!r&&t===`skins`&&this.pack!=null&&this.preview(`lib`)}openSkins(){let e=$(`#skingrid`);e.children.length||(e.innerHTML=Zf.map((e,t)=>`<div class="skin" data-skin="${t}" data-tip="${ah(e.name)}" title="${ah(e.name)}"><img width="72" height="96"></div>`).join(``),[...e.children].forEach((e,t)=>this.need(e.firstChild,Zf[t],t,!0))),this.preview(`skins`),this.renderWardrobe()}stage(e,t,n){let r=new Cl({canvas:e,antialias:!0,alpha:!0,preserveDrawingBuffer:!!n});r.setPixelRatio(n?1:Math.min(devicePixelRatio,2)),r.toneMapping=4;let i=new xn,a=new Wa(32,e.width/e.height,.1,20);a.position.set(0,1.05,t),a.lookAt(0,.95,0),i.add(new Ma(0xffffff,5595248,.9));let o=new qa(0xffffff,1.7);return o.position.set(2,3,4),i.add(o),{r,scene:i,cam:a}}thumb(e){if(!this.th){let e=document.createElement(`canvas`);e.width=144,e.height=192,this.th={...this.stage(e,4.25,!0),c:e}}let t=this.th,n=Tp(e);n.g.rotation.y=.45,t.scene.add(n.g),t.r.render(t.scene,t.cam);let r=t.c.toDataURL();return t.scene.remove(n.g),Ep(n),r}renderWardrobe(){let e=this.wtab,t=e===`costumes`;for(let t of $(`#wtabs`).querySelectorAll(`button`))t.classList.toggle(`on`,t.dataset.wtab===e);if($(`#skingrid`).classList.toggle(`hidden`,!t),$(`#wpane`).classList.toggle(`hidden`,t),$(`#sq`).classList.toggle(`hidden`,!t),this.wQ=[],t)return;let n=this.g.skin(),r=Xf(n),[,,i,a]=Cp.find(t=>t[0]===e),o=i.endsWith(`C`)?r[i]:n[i];$(`#wgrid`).innerHTML=a.map(([t,n])=>`<div class="skin ${r[e]===t?`sel`:``}" data-style="${t}" title="${n}"><img width="72" height="96"><small>${n}</small></div>`).join(``),[...$(`#wgrid`).children].forEach((t,i)=>this.need(t.firstChild,{...n,w:{...r,[e]:a[i][0]}},null)),$(`#wcols`).innerHTML=Jf.map(e=>`<i data-sw="${e}" class="${e===o?`on`:``}" style="background:#${e.toString(16).padStart(6,`0`)}"></i>`).join(``)}wear(e,t){let n=this.g,r=n.skin();n.settings.custom={...r,...t,name:`My outfit`,acc:void 0,w:{...Xf(r),...e}},n.applySkin(),this.syncSkin(),this.renderWardrobe()}syncSkin(){let e=this.g,t=e.skin(),n=this.pv;if(!n)return;let r=n.av?n.av.g.rotation.y:.5;n.av&&(n.scene.remove(n.av.g),Ep(n.av)),n.av=Tp(t),n.av.g.rotation.y=r,n.scene.add(n.av.g);for(let e of document.querySelectorAll(`.skinname`))e.textContent=t.name;for(let e of document.querySelectorAll(`[data-col]`))e.value=`#`+t[e.dataset.col].toString(16).padStart(6,`0`);for(let t of $(`#skingrid`).children)t.classList.toggle(`sel`,!e.settings.custom&&+t.dataset.skin===e.settings.skin)}pickSkin(e){let t=this.g.settings;t.skin=e,t.custom=null,this.g.applySkin(),this.syncSkin(),this.open===`lib`?(this.renderLib(),this.toast(`Character ${t.char+1} now wears ${Zf[e].name}.`)):this.open===`dress`&&this.renderChars()}},{SOLID:Th,SHAPE:Eh,CIRC:Dh,ON:Oh,TICK:kh,FAM:Ah}=Rl,jh=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],Mh=[...jh,[0,1,0],[0,-1,0]],Nh=[...Mh,...jh.flatMap(([e,,t])=>[[e,1,t],[e,-1,t]])],Ph=(e,t,n)=>e+`,`+t+`,`+n,Fh=class{constructor(e,t){this.g=e,this.w=t,this.water=new Map,this.wT=0,this.ticks=new Map,this.gT=0,this.circ=[],this.busy=!1,this.timers=[],this.plates=new Map,this.pT=0,t.onChange=(e,t,n,r,i)=>this.changed(e,t,n,r,i),t.onLoad=e=>this.scan(e),t.onUnload=e=>this.ticks.delete(e)}scan(e){let t=e.blocks,n=Math.min(t.length,e.maxY+1<<8),r=null;for(let e=0;e<n;e++)kh[t[e]]&&(r||=new Set).add(e);r&&this.ticks.set(e,r)}changed(e,t,n,r,i){let a=this.w,o=this.g.net;if(o&&o.block(e,t,n,i),kh[r]!==kh[i]){let r=a.chunk(e>>4,n>>4),o=(e&15)+((n&15)<<4)+(t<<8),s=this.ticks.get(r);kh[i]?(s||this.ticks.set(r,s=new Set),s.add(o)):s&&s.delete(o)}let s=Ah[r]===G.water||Ah[i]===G.water;if(!s){for(let[r,i,o]of Mh)if(Ah[a.get(e+r,t+i,n+o)]===G.water){s=!0;break}}if(s){this.water.set(Ph(e,t,n),[e,t,n]);for(let[r,i,a]of Mh)this.water.set(Ph(e+r,t+i,n+a),[e+r,t+i,n+a])}!this.busy&&((Dh[r]|Dh[i])&3||Dh[i]&4&&!(Dh[r]&4))&&this.circ.push(e,t,n),i===K.button_on&&this.timers.push({t:1.2,x:e,y:t,z:n})}update(e){if(this.g.net?.guest)return;let t=this.w;(this.wT+=e)>=.2&&(this.wT=0,this.flow()),(this.gT+=e)>=.5&&(this.gT=0,this.grow()),this.circ.length&&this.power();for(let n=this.timers.length-1;n>=0;n--){let r=this.timers[n];(r.t-=e)<=0&&(this.timers.splice(n,1),t.get(r.x,r.y,r.z)===K.button_on&&t.set(r.x,r.y,r.z,K.button))}(this.pT+=e)>=.1&&(this.pT=0,this.pressure())}flow(){if(!this.water.size)return;let e=this.w,t=[];for(let[e,n]of this.water)if(t.push(n),this.water.delete(e),t.length>=600)break;for(let[n,r,i]of t){if(r<1||!e.chunk(n>>4,i>>4))continue;let t=e.get(n,r,i),a=t?W[t].lvl:0,o=Ah[e.get(n,r+1,i)]===G.water;if(t===G.lava){(o||jh.some(([t,,a])=>Ah[e.get(n+t,r,i+a)]===G.water))&&e.set(n,r,i,G.obsidian);continue}if(a===8||t&&a===void 0&&Eh[t]!==2)continue;let s=o?7:0;if(!s)for(let[t,,a]of jh){let o=W[e.get(n+t,r,i+a)].lvl;if(!o||o-1<=s)continue;let c=e.get(n+t,r-1,i+a);(Th[c]||o===8&&Ah[c]===G.water)&&(s=o-1)}s===(a||0)||!s&&a===void 0||e.set(n,r,i,s?ou[s]:0)}}wet(e,t,n){let r=this.w;for(let i=-4;i<=4;i++)for(let a=-4;a<=4;a++)if(Ah[r.get(e+a,t,n+i)]===G.water)return!0;return!1}grow(){let e=this.w;for(let[t,n]of this.ticks)for(let r of n){if(Math.random()>(this.g.ad.grow?.3:.03))continue;let i=t.blocks[r],a=W[i];if(!kh[i]){n.delete(r);continue}let o=(t.cx<<4)+(r&15),s=(t.cz<<4)+(r>>4&15),c=r>>8,l=e.lightAt(o,c,s);Math.max(l>>4,l&15)<8||(a.crop?a.crop.s<3&&(this.wet(o,c-1,s)||Math.random()<.5)&&e.set(o,c,s,mu[a.crop.t][a.crop.s+1]):a.sapling&&Math.random()<.4&&this.tree(o,c,s,a.sapling))}}tree(e,t,n,r){let i=this.w;i.set(e,t,n,0),i.gen.tree((e,t,n,r,a)=>{let o=i.get(e,t,n);a&&o&&Eh[o]!==2||i.set(e,t,n,r)},e,t,n,r,wl(e*73856093^n*19349663^t))}toggleDoor(e,t,n){let r=this.w,i=W[r.get(e,t,n)].door;if(!i)return;let a=i.half?t-1:t,o=fu[i.type],s=+!i.open;W[r.get(e,a,n)].door&&r.set(e,a,n,o[0][s][i.f]),W[r.get(e,a+1,n)].door&&r.set(e,a+1,n,o[1][s][i.f])}power(){let e=this.w,t=this.circ,n=new Map,r=new Set;this.circ=[],this.busy=!0;let i=(t,r,i)=>{let a=W[e.get(t,r,i)];a.circ&&a.circ===`use`&&(a.door?.half&&r--,n.set(Ph(t,r,i),[t,r,i]))};for(let n=0;n<t.length;n+=3){let a=t[n],o=t[n+1],s=t[n+2];i(a,o,s);for(let[e,t,n]of Mh)i(a+e,o+t,s+n);for(let[t,n,c]of[[0,0,0],...Nh]){let l=a+t,u=o+n,d=s+c;if(!(Dh[e.get(l,u,d)]&1)||r.has(Ph(l,u,d)))continue;let f=[[l,u,d]],p=new Map,m=[];r.add(Ph(l,u,d));for(let t=0;t<f.length&&f.length<4e3;t++){let[n,a,o]=f[t],s=!1;for(let[t,r,c]of Mh){let l=e.get(n+t,a+r,o+c);Dh[l]&2&&Oh[l]&&(s=!0),i(n+t,a+r,o+c)}for(let[t,i,s]of Nh){let c=Ph(n+t,a+i,o+s);!r.has(c)&&Dh[e.get(n+t,a+i,o+s)]&1&&(r.add(c),f.push([n+t,a+i,o+s]))}s&&(p.set(Ph(n,a,o),15),m.push(f[t]))}for(let t=0;t<m.length;t++){let[n,r,i]=m[t],a=p.get(Ph(n,r,i));if(a>1)for(let[t,o,s]of Nh){let c=Ph(n+t,r+o,i+s);Dh[e.get(n+t,r+o,i+s)]&1&&(p.get(c)||0)<a-1&&(p.set(c,a-1),m.push([n+t,r+o,i+s]))}}for(let[t,n,r]of f){let i=p.has(Ph(t,n,r));!!Oh[e.get(t,n,r)]!==i&&e.set(t,n,r,i?K.wire_on:K.wire)}}}for(let[t,r,i]of n.values()){let n=e.get(t,r,i),a=W[n],o=n=>Mh.some(([r,a,o])=>{let s=e.get(t+r,n+a,i+o);return Dh[s]&3&&Oh[s]});if(a.door)(o(r)||o(r+1))!==!!a.door.open&&this.toggleDoor(t,r,i);else if(n===G.boom)o(r)&&this.g.boom(t,r,i,2.2);else if(a.base===K.signal_lamp){let a=o(r);a!==!!Oh[n]&&e.set(t,r,i,a?K.signal_lamp_on:K.signal_lamp)}}this.busy=!1}pressure(){let e=this.w,t=this.g,n=new Set,r=t=>{let r=Math.floor(t.x),i=Math.floor(t.y+.05),a=Math.floor(t.z);if(W[e.get(r,i,a)].base===K.plate){let t=Ph(r,i,a);n.add(t),this.plates.has(t)||(this.plates.set(t,[r,i,a]),e.set(r,i,a,K.plate_on))}};r(t.player.pos);for(let e of t.mobs.list)r(e.pos);if(t.net)for(let e of t.net.players.values())r(e.pos);for(let[t,[r,i,a]]of this.plates)n.has(t)||(this.plates.delete(t),e.get(r,i,a)===K.plate_on&&e.set(r,i,a,K.plate))}},Ih=class{constructor(e){this.g=e,this.on=!1,this.joy=null,this.look=null,matchMedia(`(pointer: coarse)`).matches||/[?&]touch=1/.test(location.search)?this.enable():addEventListener(`touchstart`,()=>this.enable(),{once:!0,passive:!0})}enable(){if(this.on)return;this.on=!0,document.body.classList.add(`touch`);let e=this.g,t=e.canvas,n={passive:!1};document.getElementById(`hud`).insertAdjacentHTML(`beforeend`,`<div id="tc"><div id="joy"><i></i></div><button data-tb="jump">Jump</button><button data-tb="down">Down</button><button data-tb="bag">Bag</button><button data-tb="cam">View</button><button data-tb="pause">II</button></div>`);let r=document.getElementById(`tc`),i=document.getElementById(`joy`),a=i.firstChild,o=(e,t)=>{let n=e.target.closest(`[data-tb]`);n&&(e.preventDefault(),this.button(n.dataset.tb,t))};r.addEventListener(`touchstart`,e=>o(e,!0),n),r.addEventListener(`touchend`,e=>o(e,!1),n),r.addEventListener(`touchcancel`,e=>o(e,!1),n),t.addEventListener(`touchstart`,t=>{if(t.preventDefault(),e.playing&&!e.ui.open){for(let n of t.changedTouches)if(!this.joy&&n.clientX<innerWidth*.4&&n.clientY>innerHeight*.3)this.joy={id:n.identifier,x:n.clientX,y:n.clientY},i.style.display=`block`,i.style.transform=`translate(${n.clientX}px,${n.clientY}px)`,a.style.transform=``;else if(!this.look){let t=this.look={id:n.identifier,x:n.clientX,y:n.clientY,moved:0,t:performance.now(),breaking:!1};t.timer=setTimeout(()=>{this.look===t&&t.moved<14&&(t.breaking=!0,e.input.mouse.l=!0)},320)}}},n),t.addEventListener(`touchmove`,t=>{t.preventDefault();let n=e.input.keys;for(let r of t.changedTouches){let t=this.joy,i=this.look;if(t&&r.identifier===t.id){let e=(r.clientX-t.x)/46,i=(r.clientY-t.y)/46,o=Math.hypot(e,i);n.KeyW=i<-.35,n.KeyS=i>.35,n.KeyA=e<-.35,n.KeyD=e>.35,n.KeyR=o>1.7,o>1&&(e/=o,i/=o),a.style.transform=`translate(${e*38}px,${i*38}px)`}else if(i&&r.identifier===i.id){let t=r.clientX-i.x,n=r.clientY-i.y;i.x=r.clientX,i.y=r.clientY,i.moved+=Math.abs(t)+Math.abs(n),e.playing&&!e.ui.open&&e.player.look(t*2.6,n*2.6)}}},n);let s=t=>{let n=e.input.keys,r=e.input.mouse;for(let a of t.changedTouches){let t=this.look;this.joy&&a.identifier===this.joy.id?(this.joy=null,i.style.display=`none`,n.KeyW=n.KeyS=n.KeyA=n.KeyD=n.KeyR=!1):t&&a.identifier===t.id&&(clearTimeout(t.timer),this.look=null,t.breaking?r.l=!1:t.moved<14&&performance.now()-t.t<300&&e.playing&&!e.ui.open&&(r.r=!0,setTimeout(()=>{r.r=!1},90)))}};t.addEventListener(`touchend`,s,n),t.addEventListener(`touchcancel`,s,n)}button(e,t){let n=this.g,r=n.input.keys;if(n.playing&&!n.ui.open){if(e===`jump`)r.Space=t,t&&n.player.key(`Space`);else if(e===`down`)r.ShiftLeft=t;else if(t)e===`bag`?n.ui.openInv(null):e===`cam`?n.player.key(`KeyV`):e===`pause`&&n.ui.show(`pause`);else return}}},Lh=0,Rh=1,zh=2,Bh=3,Vh=4,Hh=5,Uh=6,Wh=7,Gh=8,Kh=9,qh=10,Jh=11,Yh=12,Xh=13,Zh=14,Qh=15,$h=17,eg=`button, .slot, .skin, .recipe, .card, .char, input, select, .swatches i`,tg=`.grid, .recipes, #worlds, .scroll`,ng=e=>Math.abs(e)<.18?0:(e-Math.sign(e)*.18)/.82,rg=(e,t)=>e.dispatchEvent(new MouseEvent(t,{bubbles:!0,cancelable:!0})),ig=class{constructor(e){this.g=e,this.active=!1,this.prev=[],this.focus=null,this.fc=null,this.scr=null,this.dir=``,this.rep=0,this.sprint=!1,addEventListener(`gamepadconnected`,()=>e.ui.toast(`Controller connected. Press any button to use it.`)),addEventListener(`gamepaddisconnected`,()=>{this.pad()||(this.use(!1),e.ui.toast(`Controller disconnected.`),e.playing&&!e.ui.open&&e.ui.show(`pause`))}),addEventListener(`keydown`,()=>this.use(!1)),addEventListener(`mousedown`,()=>this.use(!1))}pad(){let e=null;for(let t of navigator.getGamepads?.()||[])if(t&&t.connected&&t.buttons.length>=16){if(t.mapping===`standard`)return t;e||=t}return e}use(e){if(this.active===e)return;this.active=e,document.body.classList.toggle(`pad`,e);let t=this.g.input;t.ax.x=t.ax.y=0,e||(t.keys.Space=t.keys.ShiftLeft=t.keys.KeyR=!1,t.mouse.l=t.mouse.r=!1,this.setFocus(null),this.scr=null)}update(e){let t=this.pad();if(!t){this.active&&this.use(!1);return}let n=t.buttons.map(e=>e.pressed||e.value>.35),r=e=>n[e]&&!this.prev[e],i=ng(t.axes[0]||0),a=ng(t.axes[1]||0),o=ng(t.axes[2]||0),s=ng(t.axes[3]||0);if(!this.active&&(n.some(Boolean)||Math.max(Math.abs(i),Math.abs(a),Math.abs(o),Math.abs(s))>.5))this.use(!0),this.prev=n;else{if(this.active){let t=this.g;t.playing&&!t.ui.open?this.play(e,n,r,i,a,o,s):this.menu(e,n,r,i,a,s)}this.prev=n}}play(e,t,n,r,i,a,o){let s=this.g,c=s.player,l=s.input,u=l.keys,d=s.settings.padSens;l.ax.x=r,l.ax.y=i,c.yaw-=a*Math.abs(a)*3.1*d*e,c.pitch=Math.max(-1.55,Math.min(1.55,c.pitch-o*Math.abs(o)*2.3*d*e)),u.Space=t[Lh],n(Lh)&&c.key(`Space`),u.ShiftLeft=t[Rh]||t[Jh],n(qh)&&(this.sprint=!this.sprint),!r&&!i&&(this.sprint=!1),u.KeyR=this.sprint,l.mouse.l=t[Wh],l.mouse.r=t[Uh],n(Vh)&&c.scroll(-1),n(Hh)&&c.scroll(1),n(Yh)&&c.key(`KeyV`),n(Xh)&&c.key(`KeyF`),n(Zh)&&c.pickBlock(),n(Qh)&&s.goHome(),(n(Gh)||n($h))&&s.photo(),n(Bh)||n(zh)?s.ui.openInv(null):n(Kh)&&s.ui.show(`pause`)}menu(e,t,n,r,i,a){let o=this.g,s=o.ui,c=s.open,l=c&&document.getElementById(c);if(o.input.ax.x=o.input.ax.y=0,!l||c===`loading`)return;let u=t[Yh]||i<-.55?`u`:t[Xh]||i>.55?`d`:t[Zh]||r<-.55?`l`:t[Qh]||r>.55?`r`:``,d=!1;if(u===this.dir?u&&(this.rep-=e)<=0&&(this.rep=.1,d=!0):(this.dir=u,this.rep=.34,d=!!u),this.fix(l),d&&this.move(u,l),a){let t=this.focus?.closest(tg)||l.querySelector(tg);t&&(t.scrollTop+=a*1100*e)}let f=c===`inv`;n(Lh)?this.press(!1):n(zh)?f?(s.half=!0,this.press(!1),s.half=!1):this.press(!0):n(Rh)?s.back():n(Bh)?f&&this.press(!0):n(qh)?f&&o.player.mode===`creative`&&!s.box&&s.trade===null&&s.action(`book`,{}):n(Kh)?o.playing&&s.close():n(Vh)?this.tab(-1,l):n(Hh)&&this.tab(1,l)}list(e){return[...e.querySelectorAll(eg)].filter(e=>e.offsetParent!==null&&!e.disabled)}fix(e){this.scr!==e&&(this.scr=e,this.setFocus(null),this.fc=null);let t=this.focus;if(t&&t.isConnected&&t.offsetParent!==null&&e.contains(t))return;let n=this.list(e),r=null;if(this.fc){let e=1e9;for(let t of n){let n=t.getBoundingClientRect(),i=Math.hypot(n.left+n.width/2-this.fc[0],n.top+n.height/2-this.fc[1]);i<e&&(e=i,r=t)}}else r=n.find(e=>e.matches(`.tile, .char.sel, .card.sel, .skin.sel`))||n.find(e=>e.matches(`button.big`))||n.find(e=>e.matches(`.card, .slot[data-item], .slot.grp, .recipe.ok`))||n.find(e=>!e.matches(`.backb`))||n[0];this.setFocus(r||null)}setFocus(e){if(this.focus&&this.focus.classList.remove(`pf`),this.focus=e,!e)return;this.scr=e.closest(`.screen`)||this.scr,e.classList.add(`pf`),e.scrollIntoView({block:`nearest`,inline:`nearest`});let t=e.getBoundingClientRect();this.fc=[t.left+t.width/2,t.top+t.height/2],this.g.ui.hover(e,this.fc[0],this.fc[1])}move(e,t){let n=this.list(t),r=this.focus;if(!r)return this.setFocus(n[0]||null);let i=e===`l`||e===`r`;if(i&&r.tagName===`INPUT`&&r.type===`range`){e===`l`?r.stepDown():r.stepUp(),r.dispatchEvent(new Event(`input`,{bubbles:!0})),r.dispatchEvent(new Event(`change`,{bubbles:!0}));return}if(i&&r.tagName===`SELECT`){r.selectedIndex=(r.selectedIndex+(e===`r`?1:r.length-1))%r.length,r.dispatchEvent(new Event(`input`,{bubbles:!0}));return}let a=e===`l`?-1:+(e===`r`),o=e===`u`?-1:+(e===`d`),s=r.getBoundingClientRect(),c=s.left+s.width/2,l=s.top+s.height/2,u=null,d=1e9;for(let e of n){if(e===r)continue;let t=e.getBoundingClientRect(),n=t.left+t.width/2-c,i=t.top+t.height/2-l,f=n*a+i*o;if(f<3)continue;let p=f+((a?t.bottom>s.top+3&&t.top<s.bottom-3:t.right>s.left+3&&t.left<s.right-3)?0:600+Math.abs(n*o-i*a)*2.5);p<d&&(d=p,u=e)}u&&this.setFocus(u)}press(e){let t=this.focus;if(t){if(t.tagName===`INPUT`||t.tagName===`SELECT`){if(e)return;t.type===`checkbox`||t.type===`color`?t.click():(t.focus(),t.select?.())}else rg(t,e?`contextmenu`:`click`)}}tab(e,t){let n=this.g.ui;if(n.open===`dress`)return n.action(e<0?`charprev`:`charnext`,{});let r=[...t.querySelectorAll(`.tabs > button:not([data-a=book])`)].filter(e=>e.offsetParent!==null);r.length&&rg(r[(Math.max(0,r.findIndex(e=>e.classList.contains(`on`)))+e+r.length)%r.length],`click`)}},ag=1200,og={dist:8,fov:75,sens:1,volume:.5,shadows:!0,autoJump:!0,skin:0,custom:null,name:`Player`,chars:null,char:0,addons:{},look:`natural`,scale:1,padSens:1,quality:`auto`,favs:[],packed:[]},sg=[`the Overworld`,`the Ember Depths`,`the Sky Isles`],cg=[[`bread`,6],[`wheat`,12],[`carrot`,8],[`apple`,4],[`emerald`,5],[`iron_ingot`,6],[`gold_ingot`,3],[`wheat_seeds`,10],[`torch`,16],[`coal`,12],[`oak_sapling`,3],[`bucket`,1],[`diamond`,2],[`copper_ingot`,6]],lg=class{constructor(){this.canvas=document.getElementById(`c`);let e=this.settings={...og,...JSON.parse(localStorage.getItem(`fc_settings`)||`{}`)};!localStorage.getItem(`fc_settings`)&&matchMedia(`(pointer: coarse)`).matches&&(e.dist=6),Array.isArray(e.chars)&&e.chars.length===5||(e.chars=[{skin:e.skin,custom:e.custom},...[37,100,220,345].map(e=>({skin:e,custom:null}))],e.char=0),this.ad=e.addons||={},e.packed=Array.isArray(e.packed)?e.packed.filter(e=>eh[e]):[],e.favs=Array.isArray(e.favs)?[...e.favs]:[];let t=this.renderer=new Cl({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`});t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.autoClear=!1,this.scene=new xn,this.camera=new Wa(75,1,.1,1700),this.camera.position.set(0,120,0);let n=this.textures=Fd(Math.min(8,t.capabilities.getMaxAnisotropy()));Qu(n.index),gf.uTex.value=n.tex,gf.uWater.value=n.index.water,this.mats=[vf(!1),vf(!0),vf(!1,!0)],this.icons=new Mm(n),this.sky=new km(this.scene,n.cloud),this.playing=!1,this.world=null,this.player=null,this.mobs=null,this.meta=null,this.sim=null,this.net=null,this.lan=null,this.busy=!1,this.time=.12,this.booms=[],this.last=performance.now(),this.saveT=0,this.fps=60,this.titleT=0,this.input={keys:{},mouse:{l:!1,r:!1},ax:{x:0,y:0}},this.shot=!1,this.ui=new wh(this),this.touch=new Ih(this),this.pad=new ig(this),this.bind(),this.applySettings(),this.resize(),requestAnimationFrame(e=>this.frame(e))}skin(){return this.settings.custom||Zf[this.settings.skin]||Zf[0]}applySkin(){let e=this.settings;e.chars[e.char]={skin:e.skin,custom:e.custom},this.saveSettings(),this.player?.setSkin(this.skin())}charSkin(e){let t=this.settings.chars[e];return t.custom||Zf[t.skin]||Zf[0]}setChar(e){let t=this.settings;t.char=(e+5)%5,{skin:t.skin,custom:t.custom}=t.chars[t.char],this.applySkin()}saveSettings(){localStorage.setItem(`fc_settings`,JSON.stringify(this.settings))}applySettings(){let e=this.settings;this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.sky.shadows=e.shadows,this.applyQuality(),this.world&&(this.world.radius=e.dist),this.canvas.style.filter=nh.find(t=>t[0]===e.look)?.[2]||``;let t=document.getElementById(`ui`);t.style.zoom=e.scale,t.style.setProperty(`--z`,e.scale),this.saveSettings()}ptr(){return document.pointerLockElement===this.canvas}locked(){return this.touch.on||this.pad?.active?this.playing&&!this.ui.open:this.ptr()}applyQuality(){let e=this.settings.quality,t=devicePixelRatio||1,n=this.renderer,r=e===`fast`?1:e===`balanced`?Math.min(t,1.5):Math.min(Math.max(t,1.5),2);e===`auto`&&(r=Math.min(r,this.autoPr??9)),r=Math.max(1,Math.min(r,Math.sqrt(83e5/(innerWidth*innerHeight)))),Math.abs(r-n.getPixelRatio())>.01&&n.setPixelRatio(r),this.sky.shadowSize(e===`fast`?1024:e===`balanced`||r<1.5||matchMedia(`(pointer: coarse)`).matches?2048:4096)}resize(){this.applyQuality(),this.renderer.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()}bind(){let e=this.input,t=this.canvas;addEventListener(`resize`,()=>this.resize()),addEventListener(`keydown`,t=>{t.target.tagName===`INPUT`||t.target.tagName===`SELECT`?t.code===`Escape`&&t.target.blur():(([`Space`,`Tab`,`F3`,`F11`].includes(t.code)||t.ctrlKey&&this.playing)&&t.preventDefault(),e.keys[t.code]=!0,t.repeat||this.onKey(t.code))}),addEventListener(`keyup`,t=>{e.keys[t.code]=!1}),addEventListener(`blur`,()=>{e.keys={},e.mouse.l=e.mouse.r=!1}),t.addEventListener(`mousedown`,n=>{if(!(!this.playing||this.ui.open||this.touch.on)){if(this.ptr())n.button===0?e.mouse.l=!0:n.button===2?e.mouse.r=!0:n.button===1&&(n.preventDefault(),this.player.pickBlock());else try{t.requestPointerLock()?.catch?.(()=>{})}catch{}}}),addEventListener(`mouseup`,t=>{t.button===0?e.mouse.l=!1:t.button===2&&(e.mouse.r=!1)}),addEventListener(`mousemove`,e=>{this.playing&&!this.touch.on&&!this.ui.open&&this.ptr()&&this.player.look(e.movementX,e.movementY)}),addEventListener(`wheel`,e=>{this.playing&&!this.ui.open&&this.player.scroll(Math.sign(e.deltaY))},{passive:!0}),addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{this.ptr()||this.touch.on||this.pad.active||(e.keys={},e.mouse.l=e.mouse.r=!1,this.playing&&!this.ui.open&&this.ui.show(`pause`))}),addEventListener(`beforeunload`,()=>{this.save()})}onKey(e){let t=this.ui;e===`F11`?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.():e===`Escape`?t.open?t.back():this.playing&&t.show(`pause`):this.playing&&(e===`KeyE`?t.open===`inv`?t.close():t.open||t.openInv(null):t.open||(e===`F3`?t.toggleDebug():e===`KeyP`?this.photo():e===`KeyH`?this.goHome():this.player.key(e)))}dimId(e){return e?this.meta.id+`~`+e:this.meta.id}async enter(e,t){let n=this.world=new Rf(this.scene,this.meta.seed,t||await Ym(this.dimId(e)),this.mats,e,!!this.meta.tpl?.flat);return n.gen.wild=!!this.meta.tpl?.wild&&!e,n.radius=this.settings.dist,this.sim=new Fh(this,n),this.mobs=new lm(this),n}settle(){let e=this.player,t=this.world,n=this.ui;return new Promise(r=>{let i=()=>{t.update(e.pos.x,e.pos.z,30);let a=t.ready(e.pos.x,e.pos.z,3);n.progress(a),a>=1?r():setTimeout(i,0)};i()})}leave(){this.mobs.dispose(),this.world.dispose();for(let e of this.booms)this.scene.remove(e.m);this.booms=[]}async start(e,t){let n=this.ui;n.show(`loading`),n.progress(0),this.meta=e,e.chests||={};let r=await this.enter(e.player?.dim||0,t),i=!e.player,a=e.tpl||{};e.spawn||=a.village&&r.gen.findVillage()||a.biome!=null&&r.gen.findBiome(a.biome)||r.gen.findSpawn();let o=this.player=new Jp(this,e.player);i&&(o.mode=e.mode,o.pos.fromArray(e.spawn),o.starter()),this.time=e.time??a.time??.1,await this.settle(),i&&(o.pos.y=r.topY(Math.floor(o.pos.x),Math.floor(o.pos.z))+1.01),this.playing=!0,this.last=performance.now(),n.show(null),n.hotbar(),this.slowT=-15,n.toast(e.guest?`You joined the game. Have fun together!`:i?this.pad.active?o.mode===`creative`?`Welcome! Press △ for every block, tool and gem. Double-tap ✕ to fly.`:`Welcome! You start with emerald tools. Press △ to craft.`:o.mode===`creative`?`Welcome! Press E for every block, tool and gem. Double-tap Space to fly.`:`Welcome! You start with emerald tools. Press E to craft.`:`Welcome back to `+e.name);let s=this.settings.packed;if(s.length){for(let e of s)this.kit(e);n.toast((s.length===1?eh[s[0]][0]+` is`:s.length+` kits are`)+` in your bag!`),s.length=0,this.saveSettings()}}async save(){if(!this.world||!this.playing||this.meta?.guest)return;let e=this.player;Object.assign(this.meta,{player:{pos:e.pos.toArray(),yaw:e.yaw,pitch:e.pitch,sel:e.sel,mode:e.mode,fly:e.fly,health:e.health,food:e.food,inv:e.inv,armor:e.armor,dim:this.world.dim},time:this.time,mode:e.mode,played:Date.now()}),Xm(this.dimId(this.world.dim),this.world.flush()),await qm(this.meta)}async quit(){await this.save(),this.playing=!1,this.stopLan(),this.leave(),this.player.dispose(),this.world=this.player=this.mobs=this.sim=null,this.ui.show(`title`)}kit(e){if(!this.playing)return!1;for(let[t,n]of eh[e][2])this.player.give(K[t],n);return Fp(`pop`),!0}goHome(){if(!this.playing||!this.ad.home)return;if(this.world.dim)return this.travel(0,!0);let e=this.player,[t,,n]=this.meta.spawn;e.pos.set(t,this.world.topY(Math.floor(t),Math.floor(n))+1.01,n),e.vel.set(0,0,0),e.noFall=!0,Fp(`pop`),this.ui.toast(`Home sweet home!`)}photo(){this.playing&&this.ad.camera&&(this.shot=!0)}chestKey(e,t,n){return this.world.dim+`:`+e+`,`+t+`,`+n}chest(e,t,n,r){let i=this.meta.chests,a=this.chestKey(e,t,n);if(!i[a]){let o=i[a]=Array(27).fill(null);if(!r){let r=wl(e*73856093^t*83492791^n*19349663^this.meta.seed);for(let e=4+(r()*5|0);e>0;e--){let[e,t]=cg[r()*cg.length|0];o[r()*27|0]={id:K[e],n:1+(r()*t|0)}}}this.net?.chest(a,o)}return i[a]}chestTake(e,t,n){let r=this.chest(e,t,n,!1),i=this.chestKey(e,t,n);return delete this.meta.chests[i],this.net?.chest(i,null),r}useGate(e){this.travel(this.world.dim===e?0:e)}async travel(e,t=!1,n=!1){if(this.busy)return;if(this.net){this.ui.toast(`Gateways rest while you play together on the network.`);return}let r=this.player,i=this.meta,a=this.ui,o=this.world.dim;this.busy=!0,await this.save(),this.playing=!1,!t&&!n&&((i.back||={})[o]=r.pos.toArray()),a.show(`loading`),a.progress(0),this.leave();let s=await this.enter(e);r.vel.set(0,0,0),r.target=null,r.fly=!1;let c=Math.floor(r.pos.x),l=Math.floor(r.pos.z),u=null;if(e===0)n?(u=168,r.noFall=!0):!t&&i.back?.[0]?[c,u,l]=i.back[0]:[c,,l]=i.spawn;else if(e===2)e:for(let e=0;e<80;e++)for(let t=0,n=Math.max(1,e*6);t<n;t++){let r=t/n*6.283,i=c+Math.round(Math.cos(r)*e*8),a=l+Math.round(Math.sin(r)*e*8),o=s.gen.skyColumn(i,a);if(o&&o[1]>=5){c=i,l=a;break e}}r.pos.set(Math.floor(c)+.5,u??100,Math.floor(l)+.5),await this.settle(),e?r.pos.y=this.arrive(e,Math.floor(c),Math.floor(l))+.01:u??(r.pos.y=s.topY(Math.floor(c),Math.floor(l))+1.01),this.playing=!0,this.busy=!1,this.last=performance.now(),a.show(null),a.hotbar(),t||a.toast(n?`You fell out of the Sky Isles… and landed softly at home.`:`Welcome to `+sg[e]+(e?`. Use the gateway beside you to go back.`:`.`));try{this.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}this.save()}arrive(e,t,n){let r=this.world,i=this.player,a=-1;if(e===2)a=(r.gen.skyColumn(t,n)?.[0]??r.topY(t,n))+1,r.set(t,a,n,0),r.set(t,a+1,n,0);else{e:for(let e=0;e<=14;e++)for(let i=-e;i<=e;i++)for(let o=-e;o<=e;o++)if(Math.max(Math.abs(o),Math.abs(i))===e){for(let e=30;e<100;e++)if(Rl.SOLID[r.get(t+o,e-1,n+i)]===1&&!r.get(t+o,e,n+i)&&!r.get(t+o,e+1,n+i)){t+=o,n+=i,a=e;break e}}if(a<0){a=60;for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){r.set(t+i,a-1,n+e,G.emberrock);for(let o=0;o<3;o++)r.set(t+i,a+o,n+e,0)}}}return r.set(t+1,a,n,e===1?G.gateway_ember:G.gateway_sky),Rl.SOLID[r.get(t+1,a-1,n)]||r.set(t+1,a-1,n,e===1?G.emberrock:G.cloudstone),i.pos.x=t+.5,i.pos.z=n+.5,a}snapshot(){let e=this.world,t=this.meta;for(let t of e.chunks.values())t.edited&&e.edits.set(t.cx+`,`+t.cz,Ff(t.blocks));return{v:3,seed:t.seed,time:this.time,mode:t.mode,spawn:t.spawn,tpl:{flat:!!t.tpl?.flat,wild:!!t.tpl?.wild},chests:t.chests,edits:[...e.edits].map(([e,t])=>[e,Im(t)])}}async hostLan(){if(this.net)return this.lan;if(!window.fcHost)throw Error(`Hosting needs the Finecraft desktop app.`);if(!this.playing||this.world.dim)throw Error(`Go back to the Overworld before inviting friends.`);let e=await window.fcHost.start(),t=new zm(this);try{if(await t.connect(`ws://127.0.0.1:${e.port}/?host=1`),t.guest)throw Error(`Another game is already being hosted on this computer.`)}catch(e){throw t.dispose(),window.fcHost.stop(),e}return t.start(),this.net=t,this.lan=e,e}async hostOnline(){if(this.net)return this.lan;if(!this.playing||this.world.dim)throw Error(`Go back to the Overworld before inviting friends.`);let e=new zm(this),t;try{t=await e.connect(Pm+`/?host=1`)}catch(t){throw e.dispose(),Error(/reach/.test(t.message)?`Could not start. Playing together with a code needs the internet.`:t.message)}return e.start(),this.net=e,this.lan={room:t.room},this.lan}async joinLan(e){e=String(e||``).trim();let t=e.replace(/[\s-]/g,``),n=/^[a-z]{5}$/i.test(t),r=location.protocol===`https:`;if(!n){if(r||!e)throw Error(r?`Type the 5-letter game code from the host.`:`Type the game code or the address shown on the host computer.`);e=e.replace(/^\w+:\/\//,``).replace(/\/.*$/,``),/:\d+$/.test(e)||(e+=`:`+Nm)}let i=new zm(this);try{await i.connect(n?Pm+`/?room=`+t.toUpperCase():`ws://`+e+`/`);let r=await i.join();if(r.v!==3)throw Error(`The host has an older Finecraft. Close the game on both devices and open it again.`);this.net=i,await this.start({id:`lan`,name:`LAN game`,seed:r.seed|0,mode:r.mode===`survival`?`survival`:`creative`,time:+r.time||.1,spawn:r.spawn,tpl:{flat:!!r.tpl?.flat,wild:!!r.tpl?.wild},chests:r.chests||{},guest:!0},new Map((r.edits||[]).map(([e,t])=>[e,Lm(t)]))),i.start()}catch(e){throw i.dispose(),this.net===i&&(this.net=null),e}}stopLan(){if(!this.net)return;let e=!this.net.guest;this.net.dispose(),this.net=null,this.lan=null,e&&window.fcHost?.stop()}async lanClosed(e){if(e!==this.net)return;let t=e.guest;this.stopLan(),t&&this.playing&&(await this.quit(),this.ui.worlds()),this.ui.toast(t?`The host closed the game.`:`Playing together has stopped.`)}boom(e,t,n,r){if(this.world.get(e,t,n)!==G.boom)return;this.world.set(e,t,n,0);let i=new ai(new Bi(1,1,1),new qr({color:0xffffff}));i.position.set(e+.5,t+.5,n+.5),this.scene.add(i),this.booms.push({x:e,y:t,z:n,t:r,m:i}),Fp(`click`)}explode(e){let t=this.world,n=this.ad.boom?7:4,r=this.player;this.scene.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose();for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)for(let a=-n;a<=n;a++){if(a*a+r*r+i*i>n*n+2)continue;let o=e.x+a,s=e.y+r,c=e.z+i,l=t.get(o,s,c);l===G.boom?this.boom(o,s,c,.15+Math.random()*.4):l&&l!==G.bedrock&&s>0&&!W[l].liquid&&t.set(o,s,c,0)}Fp(`boom`);let i=r.pos.distanceTo(e.m.position);i<n+3&&(r.hurt(Math.round((n+3-i)*3)),r.vel.y+=6);for(let t of[...this.mobs.list])t.pos.distanceTo(e.m.position)<n+3&&this.mobs.hurt(t,20,e.x+.5,e.z+.5)}frame(e){requestAnimationFrame(e=>this.frame(e));let t=(e-this.last)/1e3,n=Math.min(.05,Math.max(0,t));if(this.last=e,this.fps+=(1/Math.max(t,.001)-this.fps)*.05,this.settings.quality===`auto`&&this.playing&&!this.ui.open&&t<.5){this.slowT=this.fps<27?(this.slowT||0)+t:Math.min(this.slowT||0,0);let e=this.renderer.getPixelRatio();this.slowT>5&&e>1&&(this.autoPr=Math.max(1,e-(e>1.5?.5:.25)),this.slowT=-5,this.resize())}let r=this.renderer,i=this.camera,a=this.ui,o=null;if(this.pad.update(n),this.playing){let e=this.player,t=this.world,r=!a.open,s=r||!!this.net;if(t.update(e.pos.x,e.pos.z,8),r&&e.update(n),s&&this.playing){this.time=this.ad.day?.2:this.ad.night?.62:(this.time+n/ag)%1,this.ad.news&&(this.newsT=(this.newsT||0)+n)>75&&(this.newsT=0,a.toast(`Village News: `+$m[Math.random()*$m.length|0])),this.mobs.update(n),this.sim.update(n),this.net?.update(n);for(let e=this.booms.length-1;e>=0;e--){let t=this.booms[e];t.t-=n,t.m.material.color.setHex(Math.sin(t.t*22)>0?0xffffff:0xd83a2e),t.m.scale.setScalar(1.02+.06*Math.sin(t.t*22)),t.t<=0&&(this.booms.splice(e,1),this.explode(t))}gf.uTime.value+=n,(this.saveT+=n)>20&&(this.saveT=0,this.save())}e.updateCamera(n),this.sky.mist=!!this.ad.mist,this.sky.update(this.time,i,e.pos,s?n:0,this.settings.dist,e.headWater&&!e.third,t.dim);let c=this.ad.snow?`snow`:this.ad.rain?`rain`:null,l=Math.floor(i.position.x),u=Math.floor(i.position.z);if(this.sky.weather(c&&t.dim!==1&&!e.headWater&&i.position.y>t.topY(l,u)?c:null,i,s?n:0),this.ad.vision&&gf.uMinAmb.value.setRGB(.5,.5,.56),!document.getElementById(`dbg`).classList.contains(`hidden`)){t.gen.column(Math.floor(e.pos.x),Math.floor(e.pos.z));let n=t.lightAt(Math.floor(e.pos.x),Math.min(127,Math.floor(e.pos.y+1)),Math.floor(e.pos.z));o=`${this.fps|0} fps · ${t.chunks.size} chunks · ${this.mobs.list.length} creatures\nxyz ${e.pos.x.toFixed(1)} ${e.pos.y.toFixed(1)} ${e.pos.z.toFixed(1)} · ${t.dim?sg[t.dim]:Jd[t.gen.biome]}\nlight sky ${n>>4} block ${n&15} · time ${(this.time*24+6)%24|0}h · ${e.mode}${e.fly?` (flying)`:``}`}}else this.titleT+=n,i.position.set(0,120,0),i.rotation.set(.32,this.titleT*.02,0,`YXZ`),this.sky.mist=!1,this.sky.weather(null),this.sky.update(.14,i,i.position,n,12,!1);if(a.tick(n,o),r.clear(),r.render(this.scene,i),this.playing&&!this.player.third&&(r.clearDepth(),r.render(this.player.hand.scene,this.player.hand.cam)),this.shot){this.shot=!1;let e=document.createElement(`canvas`);e.width=this.canvas.width,e.height=this.canvas.height;let t=e.getContext(`2d`);t.filter=this.canvas.style.filter||`none`,t.drawImage(this.canvas,0,0),e.toBlob(e=>{let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`finecraft-`+new Date().toISOString().slice(0,19).replace(/[:T]/g,`-`)+`.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}),Fp(`click`),a.toast(window.fcHost?`Photo saved in Pictures › Finecraft.`:`Photo saved!`)}}};`serviceWorker`in navigator&&(location.protocol===`https:`||location.protocol===`http:`&&location.hostname===`localhost`)&&(navigator.serviceWorker.register(`./sw.js`).catch(()=>{}),navigator.storage?.persist?.().catch(()=>{})),Gm().then(()=>{window.game=new lg}).catch(e=>{document.body.innerHTML=`<pre style="color:#fff;padding:24px">Finecraft failed to start:\n${e.stack||e}</pre>`});